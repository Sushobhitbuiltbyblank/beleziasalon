import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Flame,
  ShoppingBag,
  ArrowRight,
  Store,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { formatINR, getProductPricing } from '../lib/supabase';

const SESSION_DISMISS_KEY = 'belezia_sale_spotlight_dismissed_v1';

function useSaleSummary(products = []) {
  return useMemo(() => {
    const onSale = [];
    let maxDiscount = 0;
    for (const p of products) {
      if (p.quantity <= 0) continue;
      const pricing = getProductPricing(p);
      if (pricing.isOnSale) {
        onSale.push({ product: p, pricing });
        if (pricing.discountPercent > maxDiscount) {
          maxDiscount = pricing.discountPercent;
        }
      }
    }
    onSale.sort((a, b) => b.pricing.discountPercent - a.pricing.discountPercent);
    return { onSale, count: onSale.length, maxDiscount };
  }, [products]);
}

function MiniSaleProduct({ entry, onClick }) {
  const { product, pricing } = entry;
  const [imgErr, setImgErr] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left rounded-xl bg-dark-900 border border-neutral-800 hover:border-gold-400/70 overflow-hidden transition-all flex flex-col cursor-pointer"
    >
      <div className="relative aspect-square bg-[#F7F4EE] flex items-center justify-center overflow-hidden p-2">
        {product.image_url && !imgErr ? (
          <img
            src={product.image_url}
            alt={product.full_item_name}
            loading="lazy"
            decoding="async"
            onError={() => setImgErr(true)}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-2">
            <Sparkles className="w-5 h-5 text-amber-700/70 mb-1" />
            <span className="font-cinzel text-[9px] font-black tracking-widest text-dark-950 uppercase">
              {product.brand || 'BELEZIA'}
            </span>
          </div>
        )}
        <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black uppercase shadow">
          -{pricing.discountPercent}%
        </span>
      </div>

      <div className="p-2.5 flex-1 flex flex-col justify-between gap-1.5">
        <div className="text-[11px] font-semibold text-white leading-tight line-clamp-2 group-hover:text-gold-200">
          {product.full_item_name}
        </div>
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-[10px] text-neutral-500 line-through">
            {formatINR(pricing.mrp)}
          </span>
          <span className="text-sm font-serif font-black text-gold-400">
            {formatINR(pricing.effectivePrice)}
          </span>
        </div>
      </div>
    </button>
  );
}

// Persistent in-page visual banner card right below Hero (visible even after closing popup)
export function SaleHighlightStrip({ products = [], onOpenShopSale }) {
  const { onSale, count, maxDiscount } = useSaleSummary(products);
  if (count === 0) return null;

  const previewItems = onSale.slice(0, 4);

  return (
    <section className="relative bg-dark-950 pt-8 pb-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-gold-500/45 bg-gradient-to-br from-[#231015] via-dark-900 to-[#1f190c] p-5 sm:p-7 lg:p-8 shadow-2xl">
          {/* Ambient glow (desktop only) */}
          <div className="hidden sm:block absolute -top-20 -right-20 w-72 h-72 rounded-full bg-rose-500/15 blur-[90px] pointer-events-none"></div>
          <div className="hidden sm:block absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-gold-500/15 blur-[90px] pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left copy & CTA */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/20 border border-rose-500/50 text-rose-200 text-[11px] font-black uppercase tracking-widest">
                <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300 animate-pulse" />
                Retail Sale Is Live • Limited Stock
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white leading-tight">
                  Up to <span className="text-gold-gradient">{maxDiscount}% OFF</span>
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 mt-1.5 leading-relaxed">
                  Save big on <strong className="text-white">{count} authentic salon product{count === 1 ? '' : 's'}</strong> — L&apos;Oréal, 72 Hair, Ozone, Kanpeki &amp; more.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-gold-400" />
                  Store Pickup Only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Pay at Salon
                </span>
              </div>

              <div>
                <a
                  href="/shop"
                  onClick={(e) => {
                    if (onOpenShopSale) {
                      e.preventDefault();
                      onOpenShopSale();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 via-amber-500 to-gold-400 text-dark-950 font-black text-sm shadow-lg hover:brightness-110 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop All Products &amp; Offers</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right mini sale preview grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {previewItems.map((entry) => (
                <MiniSaleProduct
                  key={entry.product.id}
                  entry={entry}
                  onClick={() => onOpenShopSale && onOpenShopSale()}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Auto-opening landing spotlight modal (shown once per session when sale items exist)
export default function SaleSpotlightBanner({ products = [], onOpenShopSale }) {
  const { onSale, count, maxDiscount } = useSaleSummary(products);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (count === 0) return;
    try {
      if (sessionStorage.getItem(SESSION_DISMISS_KEY) === '1') return;
    } catch {
      // ignore storage access errors
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const timer = setTimeout(() => setIsOpen(true), isMobile ? 1400 : 600);
    return () => clearTimeout(timer);
  }, [count]);

  const dismiss = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleShopClick = () => {
    dismiss();
    if (onOpenShopSale) onOpenShopSale();
  };

  if (!isOpen || count === 0) return null;

  const previewItems = onSale.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6 bg-black/85 sm:backdrop-blur-sm animate-fadeIn"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="Retail Product Sale Offers"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-dark-950 border-2 border-gold-400/60 shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glowing Sale Bar */}
        <div className="bg-gradient-to-r from-rose-700 via-amber-500 to-gold-400 px-4 py-2 text-center text-[11px] font-black uppercase tracking-[0.2em] text-dark-950 flex items-center justify-center gap-2">
          <Flame className="w-3.5 h-3.5 fill-dark-950 text-dark-950 animate-pulse" />
          <span>Sale Is Live • Limited Stock</span>
          <Flame className="w-3.5 h-3.5 fill-dark-950 text-dark-950 animate-pulse" />
        </div>

        {/* Close Button */}
        <button
          onClick={dismiss}
          className="absolute top-11 right-4 z-10 p-2 rounded-full bg-dark-900/90 border border-neutral-700 text-neutral-300 hover:text-white hover:border-gold-400/60 transition-colors cursor-pointer"
          aria-label="Close sale banner"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-5 relative overflow-hidden">
          <div className="hidden sm:block absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-gold-500/10 blur-[80px] pointer-events-none"></div>

          <div className="relative z-10 text-center space-y-2 pr-6 sm:pr-0">
            <div className="text-[11px] uppercase tracking-[0.25em] text-gold-400 font-bold">
              Belezia Salon Retail Offer
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black text-white leading-tight">
              Up to <span className="text-gold-gradient">{maxDiscount}% OFF</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
              Exclusive discounts on <strong className="text-white">{count} authentic haircare &amp; skincare product{count === 1 ? '' : 's'}</strong>. Reserve online in seconds!
            </p>
          </div>

          {/* Real Live Sale Product Previews */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {previewItems.map((entry) => (
              <MiniSaleProduct
                key={entry.product.id}
                entry={entry}
                onClick={handleShopClick}
              />
            ))}
          </div>

          {/* Trust & Pickup Reassurance */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-neutral-300 bg-dark-900 border border-neutral-800 rounded-xl py-2.5 px-3">
            <span className="inline-flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-gold-400" />
              Store Pickup Only
            </span>
            <span className="text-neutral-700">•</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              No Online Payment
            </span>
            <span className="text-neutral-700">•</span>
            <span>Pay at G-56, Laxmi Nagar</span>
          </div>

          {/* CTAs */}
          <div className="relative z-10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleShopClick}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 via-amber-500 to-gold-400 text-dark-950 font-black text-sm sm:text-base shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Shop All Products &amp; Offers</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={dismiss}
              className="w-full py-2 text-xs text-neutral-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              Continue to Salon Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
