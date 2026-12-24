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
  SlidersHorizontal,
  ArrowUpDown,
  X,
} from 'lucide-react';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import { useCart } from '../context/CartContext';
import { BRAND_INFO } from '../data/salonData';
import { PRODUCT_BRAND_FILTERS } from '../data/products';
import { getProductPricing, sortProductsSaleFirst } from '../lib/supabase';
import { getBrandSeoBySlug, getBrandSlugFromName, updatePageMeta } from '../lib/seo';

export default function ShopPage({ products = [], initialBrandSlug = null, onNavigateHome }) {
  const { totalCount, openDrawer } = useCart();

  const initialBrand = getBrandSeoBySlug(initialBrandSlug)?.brand || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState('all');

  React.useEffect(() => {
    const nextBrand = getBrandSeoBySlug(initialBrandSlug)?.brand || 'all';
    setSelectedBrand(nextBrand);
  }, [initialBrandSlug]);

  // Keep URL + page SEO meta synced when customer switches brand filter
  const selectBrandWithSeo = (brandName) => {
    setSelectedBrand(brandName);
    if (brandName === 'all') {
      window.history.replaceState({}, '', `/shop${onSaleOnly ? '?sale=1' : ''}`);
      updatePageMeta({
        title: "Retail Products Shop | 72 Hair, L'Oréal, Kanpeki, Ozone & Godrej | Belezia Salon Delhi",
        description:
          "Shop 100% original salon retail products in Laxmi Nagar, East Delhi — 72 Hair, L'Oréal Professionnel, Godrej Keracare, Krone, Kanpeki, Ozone & Lotus Water Burst. Store pickup only.",
        canonicalPath: '/shop',
      });
      return;
    }
    const slug = getBrandSlugFromName(brandName);
    if (slug) {
      const seo = getBrandSeoBySlug(slug);
      window.history.replaceState({}, '', `/shop/${slug}${onSaleOnly ? '?sale=1' : ''}`);
      if (seo) {
        updatePageMeta({
          title: seo.title,
          description: seo.description,
          canonicalPath: `/shop/${seo.slug}`,
        });
      }
    }
  };

  const activeBrandSeo =
    selectedBrand !== 'all' ? getBrandSeoBySlug(getBrandSlugFromName(selectedBrand)) : null;
  const [onSaleOnly, setOnSaleOnly] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('sale') === '1';
    } catch {
      return false;
    }
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState('discount-desc');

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

  const activeFilterCount =
    (selectedBrand !== 'all' ? 1 : 0) + (selectedCategory !== 'all' ? 1 : 0);

  const hasAnyFilter =
    Boolean(searchQuery) || selectedBrand !== 'all' || selectedCategory !== 'all' || onSaleOnly;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = availableProducts.filter((p) => {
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

    if (sortBy === 'price-asc') {
      return [...filtered].sort(
        (a, b) => getProductPricing(a).effectivePrice - getProductPricing(b).effectivePrice
      );
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort(
        (a, b) => getProductPricing(b).effectivePrice - getProductPricing(a).effectivePrice
      );
    }
    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) =>
        String(a.full_item_name || '').localeCompare(String(b.full_item_name || ''))
      );
    }
    // Default: 'discount-desc' (highest discount % first, then sortOrder & name)
    return sortProductsSaleFirst(filtered);
  }, [availableProducts, onSaleOnly, selectedBrand, selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setOnSaleOnly(false);
    selectBrandWithSeo('all');
  };

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-200 flex flex-col">
      {/* Sticky Shop Header */}
      <header className="sticky top-0 z-40 bg-dark-900/95 sm:backdrop-blur-md border-b border-gold-500/25 px-3 sm:px-6 py-2.5 sm:py-3 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-gold-300 p-2 sm:px-2.5 sm:py-1.5 rounded-lg bg-dark-850 border border-neutral-800 cursor-pointer"
              aria-label="Back to Home"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <div className="flex flex-col">
              <span className="font-cinzel text-base sm:text-xl font-black tracking-[0.2em] text-gold-gradient leading-tight">
                BELEZIA
              </span>
              <span className="text-[8px] sm:text-[9px] font-sans font-bold tracking-[0.28em] text-gold-300 uppercase -mt-0.5">
                RETAIL SHOP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${BRAND_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-gold-300"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <button
              onClick={openDrawer}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              <span className="px-1.5 py-0.5 rounded-full bg-dark-950 text-gold-300 text-[10px] font-black min-w-[18px] text-center">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact Store Pickup Only Notice Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-gold-400 to-amber-500 text-dark-950 py-1.5 sm:py-2 px-3 text-center text-[11px] sm:text-sm font-bold shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-dark-950/15 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider font-black">
            <Store className="w-3 h-3" />
            Store Pickup Only
          </span>
          <span className="sm:hidden">Pay at salon on pickup</span>
          <span className="hidden sm:inline">
            No online payment required — reserve online & pay directly when you pick up at Belezia Salon, Laxmi Nagar!
          </span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-8 pb-10 space-y-3 sm:space-y-6">
        {/* Desktop Full Hero Heading (hidden on mobile so products start immediately!) */}
        <div className="hidden sm:block text-center max-w-3xl mx-auto pb-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-dark-850 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            100% Authentic Salon Retail
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-3">
            {activeBrandSeo ? activeBrandSeo.heading : 'Retail Products Store'}
          </h1>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3"></div>
          <p className="text-neutral-400 text-base">
            {activeBrandSeo
              ? activeBrandSeo.description
              : 'Browse authentic 72 Hair, L\'Oréal, Godrej Keracare, Krone, Kanpeki, Ozone & Lotus products stocked at Belezia Salon. Reserve online and pay upon pickup.'}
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

        {/* Search + Filter Icon (Mobile-First Top Bar) */}
        <div className="space-y-2.5 sm:rounded-2xl sm:bg-dark-900 sm:border sm:border-neutral-800 sm:p-5 sm:space-y-4">
          <div className="flex items-center gap-2">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brand, type..."
                className="w-full bg-dark-900 sm:bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl pl-10 pr-12 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-neutral-300 hover:text-white bg-dark-800 p-1 rounded cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Filter Icon Button */}
            <button
              type="button"
              onClick={() => setIsFilterOpen(true)}
              className={`sm:hidden relative inline-flex items-center justify-center p-2.5 rounded-xl border transition-all cursor-pointer shrink-0 ${
                activeFilterCount > 0
                  ? 'bg-gold-500/20 text-gold-300 border-gold-500/60'
                  : 'bg-dark-900 text-neutral-200 border-neutral-700'
              }`}
              aria-label="Open brand and category filters"
            >
              <SlidersHorizontal className="w-5 h-5" />
              {activeFilterCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gold-metallic text-dark-950 text-[10px] font-black flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Desktop Sale & Stock Pills */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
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

          {/* Mobile Compact Single-Line Quick Row */}
          <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {onSaleCount > 0 && (
              <button
                type="button"
                onClick={() => setOnSaleOnly((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer ${
                  onSaleOnly
                    ? 'bg-rose-600 text-white border-rose-500'
                    : 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                }`}
              >
                <Flame className="w-3 h-3" />
                <span>Sale ({onSaleCount})</span>
              </button>
            )}

            {selectedBrand !== 'all' && (
              <button
                type="button"
                onClick={() => selectBrandWithSeo('all')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{selectedBrand}</span>
                <X className="w-3 h-3" />
              </button>
            )}

            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{selectedCategory}</span>
                <X className="w-3 h-3" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsFilterOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-dark-900 text-neutral-300 border border-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Filters</span>
            </button>

            <label className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium bg-dark-900 text-neutral-200 border border-neutral-800 whitespace-nowrap shrink-0">
              <ArrowUpDown className="w-3 h-3 text-gold-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent text-neutral-200 text-[11px] font-medium focus:outline-none cursor-pointer"
              >
                <option value="discount-desc" className="bg-dark-900 text-white">Discount: High to Low</option>
                <option value="price-asc" className="bg-dark-900 text-white">Price: Low to High</option>
                <option value="price-desc" className="bg-dark-900 text-white">Price: High to Low</option>
                <option value="name-asc" className="bg-dark-900 text-white">Name: A to Z</option>
              </select>
            </label>

            <span className="ml-auto pl-2 text-[11px] text-neutral-400 whitespace-nowrap shrink-0">
              <strong className="text-white">{filteredProducts.length}</strong> items
            </span>
          </div>

          {/* Desktop Brand & Category Filter Chips */}
          <div className="hidden sm:block space-y-4">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2">
                Filter by Brand / Line
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => selectBrandWithSeo('all')}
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
                    onClick={() => selectBrandWithSeo(brand)}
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
        </div>

        {/* Desktop Results Count & Sort Control */}
        <div className="hidden sm:flex items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-3">
            <span>
              Showing <strong className="text-white">{filteredProducts.length}</strong> product
              {filteredProducts.length === 1 ? '' : 's'}
            </span>
            {hasAnyFilter && (
              <button
                onClick={resetFilters}
                className="text-gold-400 hover:text-gold-300 font-semibold underline cursor-pointer"
              >
                Reset all filters
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-dark-900 border border-neutral-800 text-neutral-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
              Sort by
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="discount-desc" className="bg-dark-900 text-white">Discount: High to Low</option>
              <option value="price-asc" className="bg-dark-900 text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-dark-900 text-white">Price: High to Low</option>
              <option value="name-asc" className="bg-dark-900 text-white">Name: A to Z</option>
            </select>
          </label>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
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

      {/* Mobile Filter Drawer (Bottom Sheet) */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[65] sm:hidden flex items-end">
          <div
            className="absolute inset-0 bg-black/80 sm:backdrop-blur-sm"
            onClick={() => setIsFilterOpen(false)}
          ></div>
          <div className="relative z-10 w-full max-h-[82vh] bg-dark-950 border-t border-gold-500/40 rounded-t-3xl flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold-400" />
                <h2 className="font-serif font-bold text-lg text-white">Filters</h2>
              </div>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-1.5 rounded-lg bg-dark-900 border border-neutral-800 text-neutral-300 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {onSaleCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnSaleOnly((v) => !v)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    onSaleOnly
                      ? 'bg-rose-600 text-white border-rose-500'
                      : 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>{onSaleOnly ? 'Showing On Sale Only' : `Filter On Sale Only (${onSaleCount})`}</span>
                </button>
              )}

              <div>
                <div className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
                  Brand / Line
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => selectBrandWithSeo('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                      selectedBrand === 'all'
                        ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                        : 'bg-dark-900 text-neutral-300 border-neutral-800'
                    }`}
                  >
                    All Brands
                  </button>
                  {brandOptions.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => selectBrandWithSeo(brand)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                        selectedBrand === brand
                          ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                          : 'bg-dark-900 text-neutral-300 border-neutral-800'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
                  Category / Type
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                        : 'bg-dark-900 text-neutral-300 border-neutral-800'
                    }`}
                  >
                    All Types
                  </button>
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                          : 'bg-dark-900 text-neutral-300 border-neutral-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-neutral-800 bg-dark-900 flex items-center gap-2.5">
              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2.5 rounded-xl bg-dark-850 border border-neutral-700 text-xs font-semibold text-neutral-300 cursor-pointer"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm cursor-pointer"
              >
                Show {filteredProducts.length} Product{filteredProducts.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        </div>
      )}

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
