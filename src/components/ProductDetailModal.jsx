import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  Check,
  CheckCircle2,
  Store,
  Droplets,
  UserCheck,
  BookOpen,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, getProductPricing } from '../lib/supabase';

export default function ProductDetailModal({ product, onClose }) {
  const { addItem, updateQty, getItemQty, openDrawer } = useCart();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const qtyInCart = getItemQty(product.id);
  const inStock = product.quantity > 0;
  const showImage = Boolean(product.image_url) && !imgError;
  const pricing = getProductPricing(product);
  const benefits = Array.isArray(product.benefits) ? product.benefits.filter(Boolean) : [];
  const safeSourceUrl =
    product.source_url && /^https?:\/\//i.test(product.source_url.trim())
      ? product.source_url.trim()
      : null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.full_item_name}
    >
      <div
        className="relative bg-dark-950 border border-gold-500/40 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-dark-900/90 border border-neutral-700 text-neutral-300 hover:text-white hover:border-gold-500/50 transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Contrast Cream Image Panel */}
          <div className="md:col-span-5 bg-[#F7F4EE] border-b md:border-b-0 md:border-r border-gold-500/25 relative flex items-center justify-center min-h-[260px] md:min-h-[420px] p-6">
            {showImage ? (
              <img
                src={product.image_url}
                alt={product.full_item_name}
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full max-h-[340px] object-contain"
              />
            ) : (
              <div className="w-full h-full min-h-[220px] rounded-2xl bg-gradient-to-br from-[#FBF8F1] to-[#EDE5D4] border-4 border-double border-gold-500/30 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-dark-950 border border-gold-500/50 flex items-center justify-center mb-3 shadow-lg">
                  <Sparkles className="w-7 h-7 text-gold-400" />
                </div>
                <span className="font-cinzel text-base font-extrabold tracking-[0.22em] text-dark-950 uppercase">
                  {product.brand || 'BELEZIA'}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-800/80 mt-1">
                  {product.category}
                </span>
              </div>
            )}

            {/* Stock badge */}
            <div className="absolute top-4 left-4">
              {inStock ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-dark-950/90 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold uppercase tracking-wide">
                  <Check className="w-3.5 h-3.5" />
                  In Stock ({product.quantity} left)
                </span>
              ) : (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-dark-950/90 text-rose-300 border border-rose-500/40 text-[11px] font-bold uppercase tracking-wide">
                  Out of Stock
                </span>
              )}
            </div>
            {/* On Sale Badge */}
            {pricing.isOnSale && (
              <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider shadow-lg">
                  <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  On Sale
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gold-metallic text-dark-950 text-[11px] font-black uppercase shadow">
                  {pricing.discountPercent}% OFF
                </span>
              </div>
            )}
          </div>

          {/* Right: Full Product Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Brand & Category Pills */}
              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  {product.brand && (
                    <span className="px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300 text-[11px] font-bold uppercase tracking-wider">
                      {product.brand}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-dark-850 border border-neutral-700 text-neutral-300 text-[11px] font-medium">
                    {product.category}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
                  {product.full_item_name}
                </h2>
                {product.product_name && product.product_name !== product.full_item_name && (
                  <p className="text-xs text-neutral-400 mt-1">Line: {product.product_name}</p>
                )}
              </div>

              {/* Price & Store Pickup Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-dark-900 border border-gold-500/25">
                <div>
                  {pricing.isOnSale ? (
                    <>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm text-neutral-500 line-through font-medium">
                          {formatINR(pricing.mrp)}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-black uppercase">
                          {pricing.discountPercent}% OFF
                        </span>
                      </div>
                      <div className="text-3xl font-serif font-black text-gold-400 leading-tight">
                        {formatINR(pricing.effectivePrice)}
                      </div>
                      <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                        You save {formatINR(pricing.discountAmount)}!
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                        Official MRP
                      </div>
                      <div className="text-3xl font-serif font-black text-gold-400 leading-tight">
                        {formatINR(pricing.mrp)}
                      </div>
                    </>
                  )}
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-gold-500/30 text-gold-200 text-xs font-semibold">
                  <Store className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>Store Pickup Only • Pay at Salon</span>
                </div>
              </div>

              {/* About / Description */}
              {product.description ? (
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-1.5">
                    About This Product
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">{product.description}</p>
                </div>
              ) : (
                <p className="text-xs text-neutral-400 italic">
                  100% authentic salon retail product stocked at Belezia Salon, Laxmi Nagar. Ask our team in-store for personalized usage guidance.
                </p>
              )}

              {/* Key Benefits */}
              {benefits.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-2">
                    Key Benefits
                  </h3>
                  <ul className="space-y-1.5">
                    {benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suitable For & Key Ingredients */}
              {(product.suitable_for || product.ingredients) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.suitable_for && (
                    <div className="p-3.5 rounded-xl bg-dark-900 border border-neutral-800">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold-400 font-bold mb-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Suitable For</span>
                      </div>
                      <p className="text-xs text-neutral-200 leading-relaxed">
                        {product.suitable_for}
                      </p>
                    </div>
                  )}
                  {product.ingredients && (
                    <div className="p-3.5 rounded-xl bg-dark-900 border border-neutral-800">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold-400 font-bold mb-1">
                        <Droplets className="w-3.5 h-3.5" />
                        <span>Key Ingredients</span>
                      </div>
                      <p className="text-xs text-neutral-200 leading-relaxed">
                        {product.ingredients}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* How to Use */}
              {product.how_to_use && (
                <div className="p-4 rounded-xl bg-dark-900 border border-neutral-800">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold-400 font-bold mb-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>How to Use</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {product.how_to_use}
                  </p>
                </div>
              )}

              {/* Optional Official / Retailer Reference Link */}
              {safeSourceUrl && (
                <a
                  href={safeSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-gold-300 hover:text-gold-200 underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View official / retailer listing</span>
                </a>
              )}
            </div>

            {/* Bottom Cart Action Bar */}
            <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center gap-3">
              {!inStock ? (
                <button
                  disabled
                  className="flex-1 py-3.5 px-5 rounded-xl bg-dark-850 border border-neutral-800 text-neutral-500 text-sm font-semibold cursor-not-allowed"
                >
                  Currently Out of Stock
                </button>
              ) : qtyInCart > 0 ? (
                <>
                  <div className="inline-flex items-center rounded-xl bg-dark-900 border border-gold-500/50 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, qtyInCart - 1)}
                      className="px-3.5 py-3 text-gold-300 hover:bg-gold-500/15 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-2 text-base font-bold text-white min-w-[44px] text-center">
                      {qtyInCart}
                    </span>
                    <button
                      type="button"
                      disabled={qtyInCart >= product.quantity}
                      onClick={() => updateQty(product.id, qtyInCart + 1)}
                      className="px-3.5 py-3 text-gold-300 hover:bg-gold-500/15 disabled:opacity-40 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openDrawer();
                    }}
                    className="flex-1 py-3 px-5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
                  >
                    View Cart & Reserve Pickup →
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => addItem(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart ({formatINR(pricing.effectivePrice)})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
