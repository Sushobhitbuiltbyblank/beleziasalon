import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Store,
  MapPin,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase, formatINR } from '../lib/supabase';
import { BRAND_INFO } from '../data/salonData';

export default function CartDrawer({ onOrderPlaced }) {
  const {
    items,
    totalCount,
    totalAmount,
    totalSavings,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    pickupDatetime: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isDrawerOpen) return null;

  const handleClose = () => {
    setError('');
    setConfirmedOrder(null);
    closeDrawer();
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (!formData.customerName.trim() || !formData.customerPhone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    if (!supabase) {
      setError('Online order reservation is temporarily unavailable. Please message us on WhatsApp.');
      return;
    }

    setSubmitting(true);
    try {
      const payloadItems = items.map((i) => ({
        product_id: i.product_id,
        quantity: i.quantity,
      }));

      const { data, error: rpcError } = await supabase.rpc('place_pickup_order', {
        p_customer_name: formData.customerName.trim(),
        p_customer_phone: formData.customerPhone.trim(),
        p_pickup_datetime: formData.pickupDatetime.trim(),
        p_notes: formData.notes.trim(),
        p_items: payloadItems,
      });

      if (rpcError) throw rpcError;

      // Fire-and-forget automatic email & WhatsApp Cloud API order alerts
      if (data?.order_code && data?.customer_phone) {
        const notifyPayload = JSON.stringify({
          order_code: data.order_code,
          customer_phone: data.customer_phone,
        });
        fetch('/api/send-order-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: notifyPayload,
        }).catch(() => {});
        fetch('/api/send-order-whatsapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: notifyPayload,
        }).catch(() => {});
      }

      setConfirmedOrder(data);
      clearCart();
      setFormData({ customerName: '', customerPhone: '', pickupDatetime: '', notes: '' });
      if (onOrderPlaced) onOrderPlaced();
    } catch (err) {
      setError(err.message || 'Could not place your pickup reservation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppUrl = (order) => {
    const lines = (order.items || []).map((i) => {
      const unit = i.unit_price ?? i.mrp;
      const saleNote = i.is_on_sale && i.mrp > unit ? ` (MRP ${formatINR(i.mrp)} → ${formatINR(unit)})` : '';
      return `• ${i.full_item_name} × ${i.quantity}${saleNote} = ${formatINR(i.subtotal)}`;
    });
    const msg =
      `🛍️ *BELEZIA SALON — STORE PICKUP ORDER*\n` +
      `Order ID: *${order.order_code}*\n\n` +
      `*Items:*\n${lines.join('\n')}\n\n` +
      `*Total Payable (Pay on Pickup): ${formatINR(order.total_amount)}*\n\n` +
      `• *Name:* ${order.customer_name}\n` +
      `• *Phone:* ${order.customer_phone}\n` +
      `• *Preferred Pickup:* ${order.pickup_datetime || 'To be confirmed'}\n` +
      (order.notes ? `• *Notes:* ${order.notes}\n` : '') +
      `\n📍 Pickup Address: Shop No. G-56, Near Laxmi Nagar Metro Station, Vikas Marg, Laxmi Nagar, Delhi - 110092\nPlease confirm my order!`;
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 sm:backdrop-blur-sm"
        onClick={handleClose}
      ></div>

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-dark-950 border-l border-gold-500/30 shadow-2xl flex flex-col h-full animate-fadeIn">
        {/* Header */}
        <div className="px-5 py-4 bg-dark-900 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-gold-400" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white leading-tight">
                {confirmedOrder ? 'Order Reserved!' : 'Your Pickup Cart'}
              </h2>
              {!confirmedOrder && (
                <p className="text-[11px] text-neutral-400">
                  {totalCount} item{totalCount === 1 ? '' : 's'} selected
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-lg bg-dark-850 text-neutral-400 hover:text-white border border-neutral-800 cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Store Pickup Notice Banner */}
        <div className="px-5 py-3 bg-gradient-to-r from-amber-500/15 via-gold-500/10 to-amber-500/15 border-b border-gold-500/25 flex items-start gap-2.5">
          <Store className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs text-gold-200 leading-snug">
            <strong>Store Pickup Only</strong> — No online payment required. Pay directly at Belezia Salon when you collect your order.
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {confirmedOrder ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-dark-900 border border-emerald-500/40 p-5 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <div className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                  Reservation Confirmed
                </div>
                <div className="text-3xl font-cinzel font-black text-gold-gradient">
                  {confirmedOrder.order_code}
                </div>
                <p className="text-xs text-neutral-400">
                  Stock has been reserved for you. Pay at the salon when picking up your order.
                </p>
              </div>

              <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4 space-y-2 text-xs">
                <div className="font-semibold text-neutral-200 uppercase tracking-wider text-[11px] mb-2">
                  Order Summary
                </div>
                {(confirmedOrder.items || []).map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-3 text-neutral-300">
                    <span>
                      {item.full_item_name} <strong className="text-neutral-400">× {item.quantity}</strong>
                    </span>
                    <span className="font-semibold text-gold-300 shrink-0">
                      {formatINR(item.subtotal)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 mt-2 border-t border-neutral-800 flex justify-between text-sm font-bold text-white">
                  <span>Total (Pay on Pickup)</span>
                  <span className="text-gold-400 font-serif">{formatINR(confirmedOrder.total_amount)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4 text-xs text-neutral-300 space-y-1.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>Shop No. G-56, Near Laxmi Nagar Metro Station, Vikas Marg, Laxmi Nagar, Delhi - 110092</span>
                </div>
                <div>
                  <strong className="text-white">Preferred Pickup:</strong>{' '}
                  {confirmedOrder.pickup_datetime || 'To be confirmed'}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(confirmedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={handleClose}
                className="w-full py-2.5 rounded-xl bg-dark-850 border border-neutral-700 text-neutral-300 hover:text-white text-xs font-semibold cursor-pointer"
              >
                Continue Browsing Products
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-dark-900 border border-neutral-800 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-neutral-500" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">Your cart is empty</h3>
              <p className="text-xs text-neutral-400 max-w-[240px]">
                Add authentic L'Oréal, Ozone, Kanpeki, Lotus & Godrej retail products to reserve for store pickup.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => {
                  const unitPrice = item.unit_price ?? item.mrp;
                  const onSale = Boolean(item.is_on_sale && item.mrp > unitPrice);
                  return (
                  <div
                    key={item.product_id}
                    className="rounded-xl bg-dark-900 border border-neutral-800 p-3 flex items-center gap-3"
                  >
                    <div className="w-14 h-14 rounded-lg bg-[#F7F4EE] border border-gold-500/20 flex items-center justify-center shrink-0 overflow-hidden">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.full_item_name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain p-1"
                        />
                      ) : (
                        <Sparkles className="w-5 h-5 text-amber-700/70" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start gap-1.5">
                        <div className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2 flex-1">
                          {item.full_item_name}
                        </div>
                        {onSale && (
                          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[9px] font-black uppercase shrink-0">
                            {item.discount_percent}% OFF
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-neutral-400 mt-0.5 flex flex-wrap items-center gap-1.5">
                        {onSale ? (
                          <>
                            <span className="line-through text-neutral-500">{formatINR(item.mrp)}</span>
                            <strong className="text-emerald-300">{formatINR(unitPrice)}</strong>
                          </>
                        ) : (
                          <span>{formatINR(unitPrice)}</span>
                        )}
                        <span>each • Subtotal:</span>
                        <strong className="text-gold-300">{formatINR(unitPrice * item.quantity)}</strong>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-lg bg-dark-950 border border-neutral-700">
                          <button
                            type="button"
                            onClick={() => updateQty(item.product_id, item.quantity - 1)}
                            className="px-2 py-1 text-neutral-300 hover:text-gold-300 cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= item.max_stock}
                            onClick={() => updateQty(item.product_id, item.quantity + 1)}
                            className="px-2 py-1 text-neutral-300 hover:text-gold-300 disabled:opacity-40 cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.product_id)}
                          className="p-1.5 text-neutral-500 hover:text-rose-400 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="rounded-xl bg-dark-900 border border-gold-500/30 p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    Grand Total (Pay on Pickup)
                  </div>
                  {totalSavings > 0 ? (
                    <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                      You save {formatINR(totalSavings)} on sale items!
                    </div>
                  ) : (
                    <div className="text-[11px] text-neutral-500">Zero online payment today</div>
                  )}
                </div>
                <div className="text-2xl font-serif font-black text-gold-400">
                  {formatINR(totalAmount)}
                </div>
              </div>

              {/* Pickup Reservation Checkout Form */}
              <form id="pickup-checkout-form" onSubmit={handlePlaceOrder} className="space-y-3 pt-2 border-t border-neutral-800">
                <h3 className="font-serif font-bold text-base text-white">
                  Store Pickup Details
                </h3>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Customer Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="e.g. Riya Kapoor"
                    className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    placeholder="e.g. 98100 XXXXX"
                    className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">
                    Preferred Pickup Date & Time <span className="text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.pickupDatetime}
                    onChange={(e) => setFormData({ ...formData, pickupDatetime: e.target.value })}
                    className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Optional Notes</label>
                  <textarea
                    rows="2"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Will pick up after my haircut appointment"
                    className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl px-3.5 py-2 text-sm text-white outline-none"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-4 rounded-xl bg-gold-metallic hover:brightness-110 text-dark-950 font-bold text-sm shadow-gold-sm disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Reserving Order...' : `Reserve Order for Store Pickup (${formatINR(totalAmount)})`}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
