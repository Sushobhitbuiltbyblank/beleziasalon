import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Sparkles, Check, Store, Eye, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, getProductPricing } from '../lib/supabase';

export default function ProductCard({ product, onViewDetails }) {
  const { addItem, updateQty, getItemQty } = useCart();
  const [imgError, setImgError] = useState(false);

  const qtyInCart = getItemQty(product.id);
  const inStock = product.quantity > 0;
  const showImage = Boolean(product.image_url) && !imgError;
  const pricing = getProductPricing(product);

  return (
    <div
      className={`group rounded-2xl bg-dark-900 border overflow-hidden flex flex-col justify-between transition-all duration-300 ${
        pricing.isOnSale && inStock
          ? 'border-gold-400/60 shadow-lg shadow-gold-500/10 hover:border-gold-300'
          : inStock
          ? 'border-neutral-800 hover:border-gold-500/50 hover:shadow-xl hover:shadow-black/50'
          : 'border-neutral-800/60 opacity-80'
      }`}
    >
      {/* Top: Contrast Cream Image Frame (Click to view details) */}
      <button
        type="button"
        onClick={() => onViewDetails && onViewDetails(product)}
        className="relative aspect-[4/3] w-full bg-[#F7F4EE] flex items-center justify-center overflow-hidden border-b border-gold-500/20 cursor-pointer text-left"
        aria-label={`View details for ${product.full_item_name}`}
      >
        {showImage ? (
          <img
            src={product.image_url}
            alt={product.full_item_name}
            onError={() => setImgError(true)}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#FBF8F1] to-[#EDE5D4] flex flex-col items-center justify-center p-5 text-center border-4 border-double border-gold-500/25">
            <div className="w-12 h-12 rounded-full bg-dark-950/90 border border-gold-500/50 flex items-center justify-center mb-2.5 shadow-md">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <span className="font-cinzel text-xs font-extrabold tracking-[0.2em] text-dark-950 uppercase leading-tight">
              {product.brand || 'BELEZIA'}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800/80 mt-1">
              {product.category}
            </span>
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 left-3">
          {inStock ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-dark-950/90 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wide sm:backdrop-blur-sm">
              <Check className="w-3 h-3" />
              In Stock ({product.quantity} left)
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-dark-950/90 text-rose-300 border border-rose-500/40 text-[10px] font-bold uppercase tracking-wide sm:backdrop-blur-sm">
              Out of Stock
            </span>
          )}
        </div>

        {/* ON SALE Badge */}
        {pricing.isOnSale && (
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
              <Flame className="w-3 h-3 fill-amber-300 text-amber-300" />
              On Sale
            </span>
            <span className="px-2 py-0.5 rounded-full bg-gold-metallic text-dark-950 text-[10px] font-black uppercase tracking-wide shadow">
              {pricing.discountPercent}% OFF
            </span>
          </div>
        )}

        {/* Store Pickup Mini Badge */}
        <div className="absolute bottom-2.5 right-2.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-dark-950/85 text-gold-300 text-[9px] font-semibold uppercase tracking-wider sm:backdrop-blur-sm">
            <Store className="w-2.5 h-2.5" />
            Pickup Only
          </span>
        </div>
      </button>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {product.brand && (
              <span className="px-2 py-0.5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-300 text-[10px] font-bold uppercase tracking-wider">
                {product.brand}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-md bg-dark-850 border border-neutral-700/80 text-neutral-300 text-[10px] font-medium">
              {product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails && onViewDetails(product)}
            className="text-left w-full cursor-pointer"
          >
            <h3 className="font-serif font-bold text-base text-white leading-snug line-clamp-2 group-hover:text-gold-200 transition-colors">
              {product.full_item_name}
            </h3>
          </button>

          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-400 hover:text-gold-300 cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              <span>View Details</span>
            </button>
          )}
        </div>

        {/* Price + Cart Control */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-3">
          <div>
            {pricing.isOnSale ? (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-neutral-500 line-through font-medium">
                    {formatINR(pricing.mrp)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-black uppercase">
                    -{pricing.discountPercent}%
                  </span>
                </div>
                <span className="font-serif font-black text-xl text-gold-400 leading-tight block">
                  {formatINR(pricing.effectivePrice)}
                </span>
              </>
            ) : (
              <>
                <span className="block text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                  MRP
                </span>
                <span className="font-serif font-black text-xl text-gold-400">
                  {formatINR(pricing.mrp)}
                </span>
              </>
            )}
          </div>

          {!inStock ? (
            <button
              disabled
              className="px-3.5 py-2 rounded-xl bg-dark-850 border border-neutral-800 text-neutral-500 text-xs font-semibold cursor-not-allowed"
            >
              Out of Stock
            </button>
          ) : qtyInCart > 0 ? (
            <div className="inline-flex items-center rounded-xl bg-dark-950 border border-gold-500/50 overflow-hidden shadow-gold-sm">
              <button
                type="button"
                onClick={() => updateQty(product.id, qtyInCart - 1)}
                className="px-2.5 py-2 text-gold-300 hover:bg-gold-500/15 transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-3 py-1.5 text-sm font-bold text-white min-w-[32px] text-center">
                {qtyInCart}
              </span>
              <button
                type="button"
                disabled={qtyInCart >= product.quantity}
                onClick={() => updateQty(product.id, qtyInCart + 1)}
                className="px-2.5 py-2 text-gold-300 hover:bg-gold-500/15 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
