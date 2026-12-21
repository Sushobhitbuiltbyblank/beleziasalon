import React, { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Droplets,
  Sparkles,
  Search,
  MessageCircle,
  Crown,
  CheckCircle2,
  Calendar,
  Tag,
} from 'lucide-react';
import {
  RETAIL_CATEGORIES,
  RETAIL_PRODUCTS,
  MEMBERSHIP_PLANS,
  BRAND_INFO,
} from '../data/salonData';

export default function RetailProductsSection({ onSelectServiceForBooking }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    const map = { all: RETAIL_PRODUCTS.length };
    RETAIL_PRODUCTS.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return RETAIL_PRODUCTS.filter((p) => {
      if (trimmedQuery) {
        return (
          p.name.toLowerCase().includes(trimmedQuery) ||
          (p.sku && p.sku.toLowerCase().includes(trimmedQuery)) ||
          p.price.toLowerCase().includes(trimmedQuery)
        );
      }
      if (activeCategory === 'all') return true;
      return p.category === activeCategory;
    });
  }, [activeCategory, trimmedQuery]);

  const groupedProducts = useMemo(() => {
    const groups = [];
    RETAIL_CATEGORIES.forEach((cat) => {
      const items = filteredProducts.filter((p) => p.category === cat.id);
      if (items.length > 0) groups.push({ category: cat, items });
    });
    return groups;
  }, [filteredProducts]);

  const productWhatsAppUrl = (product) => {
    const skuText = product.sku ? ` (SKU: ${product.sku})` : '';
    const msg = encodeURIComponent(
      `Hi Belezia Salon! I would like to check availability / order the retail product: *${product.name}*${skuText} — ${product.price}.`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${msg}`;
  };

  const membershipWhatsAppUrl = (plan) => {
    const msg = encodeURIComponent(
      `Hi Belezia Salon! I would like to join the *${plan.name}* (${plan.code}) — ${plan.price} for ${plan.validity}. Please share details.`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${msg}`;
  };

  return (
    <>
      {/* Retail Products Section */}
      <section id="products" className="py-20 bg-dark-950 relative border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-850 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              Authentic Retail Store
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Retail Product List
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4"></div>
            <p className="text-neutral-400 text-sm sm:text-base">
              Take salon-grade care home with all {RETAIL_PRODUCTS.length} genuine haircare and skincare products available at our Laxmi Nagar salon.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto mb-8 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products (e.g. L'Oréal, Xtenso, Ozone, Kanpeki, Serum)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-850 border border-neutral-700/80 focus:border-gold-500 text-white pl-11 pr-16 py-3 rounded-xl text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-300 hover:text-white bg-dark-750 px-2.5 py-1 rounded cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          {!trimmedQuery && (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              <button
                onClick={() => setActiveCategory('all')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-gold-metallic text-dark-950 font-bold shadow-gold-sm'
                    : 'bg-dark-850 text-neutral-300 hover:text-white hover:bg-dark-800 border border-neutral-800'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>All Products</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    activeCategory === 'all'
                      ? 'bg-dark-950/20 text-dark-950'
                      : 'bg-dark-900 text-gold-400'
                  }`}
                >
                  {counts.all}
                </span>
              </button>

              {RETAIL_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                const Icon = cat.id === 'haircare' ? Droplets : Sparkles;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gold-metallic text-dark-950 font-bold shadow-gold-sm'
                        : 'bg-dark-850 text-neutral-300 hover:text-white hover:bg-dark-800 border border-neutral-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.name}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-dark-950/20 text-dark-950'
                          : 'bg-dark-900 text-gold-400'
                      }`}
                    >
                      {counts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {trimmedQuery && (
            <div className="text-center text-sm text-neutral-400 mb-8">
              Showing results for "<span className="text-gold-300 font-medium">{searchQuery}</span>" ({filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} found)
            </div>
          )}

          {groupedProducts.length === 0 && (
            <div className="text-center py-12 rounded-2xl bg-dark-900 border border-neutral-800">
              <p className="text-neutral-300 font-medium mb-2">No products matched "{searchQuery}".</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-gold-400 hover:text-gold-300 underline cursor-pointer"
              >
                Reset search
              </button>
            </div>
          )}

          <div className="space-y-10">
            {groupedProducts.map(({ category, items }) => {
              const Icon = category.id === 'haircare' ? Droplets : Sparkles;
              return (
                <div
                  key={category.id}
                  className="rounded-2xl bg-dark-900/70 border border-neutral-800/90 overflow-hidden"
                >
                  <div className="px-5 sm:px-6 py-4 bg-dark-850/90 border-b border-gold-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-neutral-400">{category.tagline}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 bg-gold-500/10 border border-gold-500/25 px-2.5 py-1 rounded-full self-start sm:self-center">
                      {items.length} Products
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y divide-neutral-800/60 md:divide-y-0">
                    {items.map((product) => (
                      <div
                        key={product.id}
                        className="px-5 py-3.5 flex items-center justify-between gap-3 border-b border-neutral-800/60 md:border-r md:border-r-neutral-800/40 hover:bg-dark-850/70 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium text-neutral-100 leading-snug">
                            {product.name}
                          </div>
                          {product.sku && (
                            <div className="inline-flex items-center gap-1 text-[10px] text-neutral-500 font-mono mt-1">
                              <Tag className="w-2.5 h-2.5 text-gold-500/70" />
                              <span>{product.sku}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-serif font-bold text-base text-gold-400 whitespace-nowrap">
                            {product.price}
                          </span>
                          <a
                            href={productWhatsAppUrl(product)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Inquire about ${product.name}`}
                            className="p-2 rounded-lg bg-dark-800 hover:bg-green-500/20 text-green-400 border border-neutral-700/80 hover:border-green-500/40 transition-colors"
                            aria-label={`Order ${product.name} on WhatsApp`}
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Salon Membership Section */}
      <section id="membership" className="py-16 bg-dark-900 relative overflow-hidden border-b border-gold-500/15">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="rounded-3xl bg-gradient-to-br from-dark-850 via-dark-900 to-dark-950 border-2 border-gold-500/50 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300 text-xs font-bold uppercase tracking-widest">
                    <Crown className="w-3.5 h-3.5 text-gold-400" />
                    <span>Salon Membership • {plan.code}</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                    {plan.name}
                  </h2>

                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-start gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span><strong>Validity:</strong> {plan.validity}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span><strong>Member Benefits:</strong> {plan.benefits}</span>
                    </div>
                  </div>
                </div>

                <div className="md:text-right shrink-0 flex flex-col items-start md:items-end gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-800">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
                      Annual Plan Price
                    </div>
                    <div className="text-4xl sm:text-5xl font-serif font-black text-gold-gradient leading-tight">
                      {plan.price}
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">Valid for {plan.validity}</div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <a
                      href={membershipWhatsAppUrl(plan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial bg-gold-metallic text-dark-950 font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-gold-sm hover:shadow-gold-md hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 fill-dark-950 text-gold-400" />
                      <span>Get Membership</span>
                    </a>
                    <button
                      onClick={() =>
                        onSelectServiceForBooking({
                          name: `${plan.name} (${plan.code})`,
                          price: plan.price,
                        })
                      }
                      className="bg-dark-800 hover:bg-dark-750 text-neutral-200 border border-neutral-700 px-3.5 py-3.5 rounded-xl text-xs font-medium transition-colors cursor-pointer"
                      title="Reserve via Form"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
