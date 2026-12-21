import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  Search,
  Store,
  MapPin,
  Sparkles,
  Check,
  ShieldCheck,
  Phone,
  Flame,
} from 'lucide-react';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import { useCart } from '../context/CartContext';
import { BRAND_INFO } from '../data/salonData';
import { PRODUCT_BRAND_FILTERS } from '../data/products';
import { getProductPricing, sortProductsSaleFirst } from '../lib/supabase';

export default function ShopPage({ products = [], onNavigateHome }) {
  const { totalCount, openDrawer } = useCart();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Only show items that are currently in stock on the public website, ON SALE first
  const availableProducts = useMemo(
    () => sortProductsSaleFirst(products.filter((p) => p.quantity > 0)),
    [products]
  );

  const onSaleCount = useMemo(
    () => availableProducts.filter((p) => getProductPricing(p).isOnSale).length,
    [availableProducts]
  );

  const brandOptions = useMemo(() => {
    const present = new Set(availableProducts.map((p) => p.brand).filter(Boolean));
    const ordered = PRODUCT_BRAND_FILTERS.filter((b) => present.has(b));
    present.forEach((b) => {
      if (!ordered.includes(b)) ordered.push(b);
    });
    return ordered;
  }, [availableProducts]);

  const categoryOptions = useMemo(() => {
    const set = new Set(availableProducts.map((p) => p.category).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [availableProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableProducts.filter((p) => {
      if (onSaleOnly && !getProductPricing(p).isOnSale) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (q) {
        return (
          p.full_item_name.toLowerCase().includes(q) ||
          p.product_name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [availableProducts, onSaleOnly, selectedBrand, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedCategory('all');
    setOnSaleOnly(false);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-200 flex flex-col">
      {/* Sticky Shop Header */}
      <header className="sticky top-0 z-40 bg-dark-900/95 backdrop-blur-md border-b border-gold-500/25 px-4 sm:px-6 py-3 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-gold-300 px-2.5 py-1.5 rounded-lg bg-dark-850 border border-neutral-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <div className="flex flex-col">
              <span className="font-cinzel text-base sm:text-xl font-black tracking-[0.2em] text-gold-gradient leading-tight">
                BELEZIA
              </span>
              <span className="text-[9px] font-sans font-bold tracking-[0.28em] text-gold-300 uppercase -mt-0.5">
                RETAIL SHOP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${BRAND_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-gold-300"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <button
              onClick={openDrawer}
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              <span className="px-1.5 py-0.5 rounded-full bg-dark-950 text-gold-300 text-[10px] font-black min-w-[20px] text-center">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Store Pickup Only Notice Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-gold-400 to-amber-500 text-dark-950 py-2.5 px-4 text-center text-xs sm:text-sm font-bold shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 bg-dark-950/15 px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider font-black">
            <Store className="w-3.5 h-3.5" />
            Store Pickup Only
          </span>
          <span>
            No online payment required — reserve online & pay directly when you pick up at Belezia Salon, Laxmi Nagar!
          </span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Hero Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-dark-850 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            100% Authentic Salon Retail
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-3">
            Retail Products Store
          </h1>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3"></div>
          <p className="text-neutral-400 text-sm sm:text-base">
            Browse professional haircare & skincare stocked at Belezia Salon. Reserve items into your cart and pay upon collection.
          </p>
          <div className="flex items-center justify-center flex-wrap gap-4 text-xs text-neutral-300 mt-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              Shop No. G-56, Near Laxmi Nagar Metro Station
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              {availableProducts.length} items ready for pickup
            </span>
          </div>
        </div>

        {/* Search + Stock Toggle */}
        <div className="rounded-2xl bg-dark-900 border border-neutral-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products (e.g. L'Oréal, Shampoo, Mask, Ozone, Kanpeki, Serum)..."
                className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl pl-11 pr-16 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-300 hover:text-white bg-dark-800 px-2 py-0.5 rounded cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onSaleCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnSaleOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    onSaleOnly
                      ? 'bg-rose-600 text-white border-rose-500 shadow-lg'
                      : 'bg-rose-500/15 text-rose-300 border-rose-500/40 hover:bg-rose-500/25'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>On Sale ({onSaleCount})</span>
                </button>
              )}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 shrink-0">
                <Check className="w-3.5 h-3.5" />
                <span>{availableProducts.length} In Stock</span>
              </div>
            </div>
          </div>

          {/* Brand Filter Chips */}
          <div>
            <div className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2">
              Filter by Brand / Line
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedBrand('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selectedBrand === 'all'
                    ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                    : 'bg-dark-950 text-neutral-400 border-neutral-800 hover:text-white'
                }`}
              >
                All Brands
              </button>
              {brandOptions.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    selectedBrand === brand
                      ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                      : 'bg-dark-950 text-neutral-400 border-neutral-800 hover:text-white'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Category / Type Filter Chips */}
          <div>
            <div className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2">
              Filter by Category / Type
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                    : 'bg-dark-950 text-neutral-400 border-neutral-800 hover:text-white'
                }`}
              >
                All Types
              </button>
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                      : 'bg-dark-950 text-neutral-400 border-neutral-800 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span>
            Showing <strong className="text-white">{filteredProducts.length}</strong> product
            {filteredProducts.length === 1 ? '' : 's'}
          </span>
          {(searchQuery || selectedBrand !== 'all' || selectedCategory !== 'all' || onSaleOnly) && (
            <button
              onClick={resetFilters}
              className="text-gold-400 hover:text-gold-300 font-semibold underline cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-dark-900 border border-neutral-800 py-14 px-6 text-center space-y-3">
            <p className="text-neutral-300 font-medium">No products match your current filters.</p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Mobile Cart Bar */}
      {totalCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-30 sm:hidden">
          <button
            onClick={openDrawer}
            className="w-full py-3.5 px-5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm shadow-2xl flex items-center justify-between cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              {totalCount} item{totalCount === 1 ? '' : 's'} in cart
            </span>
            <span>Reserve Pickup →</span>
          </button>
        </div>
      )}

      <footer className="bg-dark-950 border-t border-neutral-900 py-6 text-center text-xs text-neutral-500 px-4 mt-10">
        <p>© {new Date().getFullYear()} Belezia Salon • Store Pickup Only at G-56, Vikas Marg, Laxmi Nagar, Delhi - 110092</p>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
