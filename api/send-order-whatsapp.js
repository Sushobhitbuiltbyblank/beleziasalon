// Serverless endpoint: sends an automatic WhatsApp alert to the salon owner
// via the official Meta WhatsApp Cloud API whenever a store pickup order is placed.

function formatINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0';
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

// Meta template parameters forbid newlines, tabs, and 4+ consecutive spaces
function sanitizeParam(value, maxLen = 400) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen) || '-';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const accessToken = (process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const phoneNumberId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const notifyTo = (process.env.WHATSAPP_NOTIFY_TO || '917290828680').replace(/\D/g, '');
  const templateName = (process.env.WHATSAPP_TEMPLATE_NAME || 'new_pickup_order').trim();
  const templateLang = (process.env.WHATSAPP_TEMPLATE_LANG || 'en_US').trim();
  const usePlainText = String(process.env.WHATSAPP_USE_TEXT || '').toLowerCase() === 'true';

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
  const supabaseKey = (
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  if (!accessToken || !phoneNumberId || !notifyTo) {
    return res.status(503).json({ error: 'WhatsApp Cloud API not configured' });
  }
  if (!supabaseUrl || !supabaseKey) {
    return res.status(503).json({ error: 'Database not configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const orderCode = String(body?.order_code || '').trim();
  const customerPhone = String(body?.customer_phone || '').trim();

  if (!/^BZ-[0-9]+$/.test(orderCode) || customerPhone.length < 7) {
    return res.status(400).json({ error: 'Valid order_code and customer_phone required' });
  }

  // Atomically claim the order once so duplicate POSTs cannot spam WhatsApp
  let order = null;
  try {
    const rpcRes = await fetch(`${supabaseUrl}/rest/v1/rpc/claim_pickup_order_whatsapp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({
        p_order_code: orderCode,
        p_customer_phone: customerPhone,
      }),
    });

    if (!rpcRes.ok) {
      const errText = await rpcRes.text();
      console.error('claim_pickup_order_whatsapp failed:', rpcRes.status, errText);
      return res.status(502).json({ error: 'Could not verify order' });
    }
    order = await rpcRes.json();
  } catch (err) {
    console.error('Failed to contact Supabase RPC:', err);
    return res.status(502).json({ error: 'Database lookup failed' });
  }

  if (!order || !order.order_code) {
    return res.status(200).json({ skipped: true, reason: 'Already notified or order mismatch' });
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const itemsOneLine = items
    .map((item) => `${item.full_item_name} x${item.quantity}`)
    .join(', ');
  const pickupText = order.pickup_datetime || 'To be confirmed';
  const totalFormatted = formatINR(order.total_amount);

  const metaPayload = usePlainText
    ? {
        messaging_product: 'whatsapp',
        to: notifyTo,
        type: 'text',
        text: {
          preview_url: false,
          body:
            `🛍️ *New Store Pickup Order: ${order.order_code}*\n` +
            `Customer: ${order.customer_name}\n` +
            `Phone: ${order.customer_phone}\n` +
            `Pickup: ${pickupText}\n` +
            `Items: ${items
              .map((i) => `${i.full_item_name} × ${i.quantity} (${formatINR(i.subtotal)})`)
              .join('\n')}\n` +
            `*Total Payable: ${totalFormatted}*\n` +
            (order.notes ? `Notes: ${order.notes}\n` : '') +
            `Manage: https://beleziasalon.in/admin/products`,
        },
      }
    : {
        messaging_product: 'whatsapp',
        to: notifyTo,
        type: 'template',
        template: {
          name: templateName,
          language: { code: templateLang },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: sanitizeParam(order.order_code, 40) },
                { type: 'text', text: sanitizeParam(order.customer_name, 80) },
                { type: 'text', text: sanitizeParam(order.customer_phone, 30) },
                { type: 'text', text: sanitizeParam(itemsOneLine, 500) },
                { type: 'text', text: sanitizeParam(totalFormatted, 30) },
              ],
            },
          ],
        },
      };

  try {
    const graphRes = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(metaPayload),
      }
    );

    const graphData = await graphRes.json().catch(() => ({}));
    if (!graphRes.ok) {
      console.error('Meta WhatsApp Cloud API error:', graphRes.status, JSON.stringify(graphData));
      return res.status(502).json({
        error: 'Meta WhatsApp API rejected the message',
        details: graphData?.error?.message || graphRes.statusText,
      });
    }

    return res.status(200).json({
      sent: true,
      order_code: order.order_code,
      message_id: graphData?.messages?.[0]?.id || null,
    });
  } catch (err) {
    console.error('WhatsApp Cloud API request failed:', err);
    return res.status(500).json({ error: 'Failed to send WhatsApp notification' });
  }
}
