import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0';
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const gmailUser = (process.env.GMAIL_USER || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const notifyTo = (process.env.ORDER_NOTIFY_EMAIL || 'expertsatbelezia@gmail.com').trim();
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
  const supabaseKey = (
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  if (!gmailUser || !gmailPass) {
    return res.status(503).json({ error: 'Email service not configured' });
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

  // Atomically claim the order once in Postgres (verifies exact order_code + phone)
  let order = null;
  try {
    const rpcRes = await fetch(`${supabaseUrl}/rest/v1/rpc/claim_pickup_order_email`, {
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
      console.error('claim_pickup_order_email failed:', rpcRes.status, errText);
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
  const itemRowsHtml = items
    .map((item) => {
      const unit = item.unit_price ?? item.mrp;
      const onSale = Boolean(item.is_on_sale && Number(item.mrp) > Number(unit));
      const priceHtml = onSale
        ? `<span style="text-decoration:line-through;color:#888;font-size:12px;">${escapeHtml(
            formatINR(item.mrp)
          )}</span> <strong style="color:#D4AF37;">${escapeHtml(formatINR(unit))}</strong>`
        : escapeHtml(formatINR(unit));
      return `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #2a2a2a;color:#f5f5f5;">${escapeHtml(
            item.full_item_name
          )}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #2a2a2a;text-align:center;color:#e5e5e5;">${escapeHtml(
            item.quantity
          )}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #2a2a2a;text-align:right;color:#e5e5e5;">${priceHtml}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #2a2a2a;text-align:right;font-weight:bold;color:#D4AF37;">${escapeHtml(
            formatINR(item.subtotal)
          )}</td>
        </tr>`;
    })
    .join('');

  const itemLinesText = items
    .map((item) => {
      const unit = item.unit_price ?? item.mrp;
      const saleNote =
        item.is_on_sale && Number(item.mrp) > Number(unit)
          ? ` (MRP ${formatINR(item.mrp)} → ${formatINR(unit)})`
          : '';
      return `- ${item.full_item_name} x ${item.quantity}${saleNote} = ${formatINR(item.subtotal)}`;
    })
    .join('\n');

  const pickupText = order.pickup_datetime || 'To be confirmed';
  const notesText = order.notes || 'None';
  const subject = `New Store Pickup Order ${order.order_code} — ${formatINR(order.total_amount)} (${order.customer_name})`;

  const textBody =
    `NEW STORE PICKUP ORDER — BELEZIA SALON\n\n` +
    `Order ID: ${order.order_code}\n` +
    `Customer: ${order.customer_name}\n` +
    `Phone: ${order.customer_phone}\n` +
    `Preferred Pickup: ${pickupText}\n` +
    `Notes: ${notesText}\n\n` +
    `Items:\n${itemLinesText}\n\n` +
    `Total Payable on Pickup: ${formatINR(order.total_amount)}\n\n` +
    `Manage order: https://beleziasalon.in/admin/products`;

  const htmlBody = `
    <div style="background:#0B0B0B;padding:24px;font-family:Arial,sans-serif;color:#e5e5e5;">
      <div style="max-width:600px;margin:0 auto;background:#141414;border:1px solid #D4AF37;border-radius:12px;overflow:hidden;">
        <div style="background:#1c1a14;padding:20px 24px;border-bottom:1px solid #3a3118;">
          <div style="font-size:11px;letter-spacing:3px;color:#D4AF37;text-transform:uppercase;font-weight:bold;">Belezia Salon • Store Pickup Order</div>
          <h1 style="margin:6px 0 0;font-size:24px;color:#ffffff;">Order ${escapeHtml(order.order_code)}</h1>
        </div>
        <div style="padding:24px;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
            <tr><td style="padding:4px 0;color:#9ca3af;width:150px;">Customer Name</td><td style="padding:4px 0;color:#fff;font-weight:bold;">${escapeHtml(order.customer_name)}</td></tr>
            <tr><td style="padding:4px 0;color:#9ca3af;">Phone Number</td><td style="padding:4px 0;"><a href="tel:${escapeHtml(order.customer_phone)}" style="color:#D4AF37;text-decoration:none;font-weight:bold;">${escapeHtml(order.customer_phone)}</a></td></tr>
            <tr><td style="padding:4px 0;color:#9ca3af;">Preferred Pickup</td><td style="padding:4px 0;color:#fff;">${escapeHtml(pickupText)}</td></tr>
            <tr><td style="padding:4px 0;color:#9ca3af;">Notes</td><td style="padding:4px 0;color:#d4d4d4;">${escapeHtml(notesText)}</td></tr>
          </table>

          <table style="width:100%;border-collapse:collapse;font-size:13px;background:#0e0e0e;border-radius:8px;overflow:hidden;">
            <thead>
              <tr style="background:#1f1f1f;color:#D4AF37;text-transform:uppercase;font-size:11px;">
                <th style="padding:10px 8px;text-align:left;">Product</th>
                <th style="padding:10px 8px;text-align:center;">Qty</th>
                <th style="padding:10px 8px;text-align:right;">Price</th>
                <th style="padding:10px 8px;text-align:right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>${itemRowsHtml}</tbody>
          </table>

          <div style="margin-top:18px;padding:14px 16px;background:#1c1a14;border:1px solid #4a3d1c;border-radius:8px;display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#d4d4d4;font-size:13px;">Total Payable on Pickup:</span>
            <strong style="color:#D4AF37;font-size:20px;margin-left:12px;">${escapeHtml(formatINR(order.total_amount))}</strong>
          </div>

          <div style="margin-top:20px;text-align:center;">
            <a href="https://beleziasalon.in/admin/products" style="display:inline-block;padding:12px 24px;background:#D4AF37;color:#0B0B0B;font-weight:bold;text-decoration:none;border-radius:8px;font-size:13px;">
              Open Orders in Admin Panel
            </a>
          </div>
        </div>
      </div>
    </div>`;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Belezia Salon Orders" <${gmailUser}>`,
      to: notifyTo,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return res.status(200).json({ sent: true, order_code: order.order_code });
  } catch (err) {
    console.error('Gmail SMTP send failed:', err);
    return res.status(500).json({ error: 'Failed to send notification email' });
  }
}
