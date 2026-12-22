import React, { useState, useMemo } from 'react';
import {
  User,
  Sun,
  Palette,
  Droplets,
  Scissors,
  Sparkles,
  Flower2,
  Gem,
  Crown,
  Clock,
  MessageCircle,
  Search,
  Calendar,
  ShieldCheck,
  LayoutGrid,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES as DEFAULT_CATEGORIES,
  SERVICES as DEFAULT_SERVICES,
  BRAND_INFO,
} from '../data/salonData';

const ICON_MAP = {
  User,
  Sun,
  Palette,
  Droplets,
  Scissors,
  Sparkles,
  Flower2,
  Gem,
  Crown,
};

export default function ServicesMenu({
  onSelectServiceForBooking,
  categories = DEFAULT_CATEGORIES,
  services = DEFAULT_SERVICES,
}) {
  const SERVICE_CATEGORIES = categories;
  const SERVICES = services;
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllServices, setShowAllServices] = useState(false);

  const categoryMap = useMemo(() => {
    const map = {};
    SERVICE_CATEGORIES.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [SERVICE_CATEGORIES]);

  const countsByCategory = useMemo(() => {
    const counts = {};
    SERVICES.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, [SERVICES]);

  const getCategoryIcon = (iconName, className = 'w-4 h-4') => {
    const Icon = ICON_MAP[iconName] || Sparkles;
    return <Icon className={className} />;
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Filter services by search query or active category
  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const catName = categoryMap[service.category]?.name || '';
      if (trimmedQuery) {
        return (
          service.name.toLowerCase().includes(trimmedQuery) ||
          catName.toLowerCase().includes(trimmedQuery) ||
          service.price.toLowerCase().includes(trimmedQuery)
        );
      }
      if (activeCategory === 'all') return true;
      return service.category === activeCategory;
    });
  }, [trimmedQuery, activeCategory, categoryMap, SERVICES]);

  // Group displayed services by category in official order
  const groupedServices = useMemo(() => {
    const groups = [];
    SERVICE_CATEGORIES.forEach((cat) => {
      const items = filteredServices.filter((s) => s.category === cat.id);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    });
    return groups;
  }, [filteredServices, SERVICE_CATEGORIES]);

  // On initial load under "All Services" without search, show a compact preview
  // so mobile doesn't mount 173 service rows (~2,600+ DOM nodes) immediately.
  const isCollapsedPreview =
    !trimmedQuery && activeCategory === 'all' && !showAllServices && groupedServices.length > 0;
  const visibleGroups = useMemo(() => {
    if (!isCollapsedPreview) return groupedServices;
    const first = groupedServices[0];
    return [{ category: first.category, items: first.items.slice(0, 12) }];
  }, [isCollapsedPreview, groupedServices]);
  const hiddenServicesCount = useMemo(() => {
    if (!isCollapsedPreview) return 0;
    const shown = visibleGroups.reduce((sum, g) => sum + g.items.length, 0);
    return Math.max(0, filteredServices.length - shown);
  }, [isCollapsedPreview, visibleGroups, filteredServices.length]);

  const generateWhatsAppLink = (serviceName, price) => {
    const message = encodeURIComponent(
      `Hi Belezia Salon! I would like to book an appointment for: *${serviceName}* (${price}) at your Laxmi Nagar salon. Please let me know available slots.`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`;
  };

  return (
    <section id="services" className="py-20 bg-dark-950 relative">
      {/* Decorative top border line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-850 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Official Price List
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
            Salon Service Menu
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4"></div>
          <p className="text-neutral-400 text-sm sm:text-base">
            Transparent pricing across all {SERVICES.length} official salon services in {SERVICE_CATEGORIES.length} categories.
            Browse by category or search any treatment below.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-lg mx-auto mb-8 relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search services (e.g. Haircut, Inoa, Keratin, Kanpeki, Hydra, Wax)..."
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

        {/* Category Filter Tabs */}
        {!trimmedQuery && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-gold-metallic text-dark-950 font-bold shadow-gold-sm'
                  : 'bg-dark-850 text-neutral-300 hover:text-white hover:bg-dark-800 border border-neutral-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>All Services</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activeCategory === 'all'
                    ? 'bg-dark-950/20 text-dark-950'
                    : 'bg-dark-900 text-gold-400'
                }`}
              >
                {SERVICES.length}
              </span>
            </button>

            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gold-metallic text-dark-950 font-bold shadow-gold-sm'
                      : 'bg-dark-850 text-neutral-300 hover:text-white hover:bg-dark-800 border border-neutral-800'
                  }`}
                >
                  {getCategoryIcon(cat.icon, 'w-3.5 h-3.5')}
                  <span>{cat.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-dark-950/20 text-dark-950'
                        : 'bg-dark-900 text-gold-400'
                    }`}
                  >
                    {countsByCategory[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Search feedback */}
        {trimmedQuery && (
          <div className="text-center text-sm text-neutral-400 mb-8">
            Showing results for "<span className="text-gold-300 font-medium">{searchQuery}</span>" ({filteredServices.length} service{filteredServices.length === 1 ? '' : 's'} found)
          </div>
        )}

        {/* Empty State */}
        {groupedServices.length === 0 && (
          <div className="text-center py-14 rounded-2xl bg-dark-900 border border-neutral-800">
            <p className="text-neutral-300 font-medium mb-2">No services matched "{searchQuery}".</p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-gold-400 hover:text-gold-300 underline cursor-pointer"
            >
              Reset search and view all services
            </button>
          </div>
        )}

        {/* Grouped Service Price List */}
        <div className="space-y-10">
          {visibleGroups.map(({ category, items }) => (
            <div
              key={category.id}
              className="rounded-2xl bg-dark-900/70 border border-neutral-800/90 overflow-hidden"
            >
              {/* Category Header */}
              <div className="px-5 sm:px-6 py-4 bg-dark-850/90 border-b border-gold-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    {getCategoryIcon(category.icon, 'w-4 h-4')}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                      {category.name}
                    </h3>
                    <p className="text-xs text-neutral-400">{category.tagline}</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 bg-gold-500/10 border border-gold-500/25 px-2.5 py-1 rounded-full self-start sm:self-center">
                  {items.length} Service{items.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* 2-Column Compact Menu Rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-neutral-800/70 md:divide-y-0">
                {items.map((service, idx) => (
                  <div
                    key={service.id}
                    className={`px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 hover:bg-dark-850/70 transition-colors border-b border-neutral-800/60 ${
                      idx % 2 === 0 ? 'md:border-r md:border-r-neutral-800/60' : ''
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-neutral-100 leading-snug">
                        {service.name}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 mt-0.5">
                        <Clock className="w-3 h-3 text-gold-500/80 shrink-0" />
                        <span>{service.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                      <span className="font-serif font-bold text-base sm:text-lg text-gold-400 whitespace-nowrap">
                        {service.price}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={generateWhatsAppLink(service.name, service.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Book ${service.name} on WhatsApp`}
                          className="p-2 rounded-lg bg-dark-800 hover:bg-green-500/20 text-green-400 border border-neutral-700/80 hover:border-green-500/40 transition-colors"
                          aria-label={`Book ${service.name} on WhatsApp`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => onSelectServiceForBooking(service)}
                          title={`Reserve ${service.name} via form`}
                          className="p-2 rounded-lg bg-dark-800 hover:bg-gold-500 hover:text-dark-950 text-gold-300 border border-gold-500/30 hover:border-gold-500 transition-colors cursor-pointer"
                          aria-label={`Reserve ${service.name}`}
                        >
                          <Calendar className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Expand Full Menu Button */}
        {isCollapsedPreview && hiddenServicesCount > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllServices(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-dark-850 hover:bg-dark-800 border border-gold-500/45 text-gold-300 font-bold text-sm shadow-gold-sm transition-all cursor-pointer"
            >
              <span>View Full Menu ({SERVICES.length} Services)</span>
              <span className="px-2 py-0.5 rounded-full bg-gold-500/15 text-[11px] text-gold-400">
                +{hiddenServicesCount} more
              </span>
            </button>
          </div>
        )}

        {/* Bottom Menu Guarantee Note */}
        <div className="mt-12 p-6 rounded-2xl bg-dark-850/80 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Need Help Choosing a Service or Treatment?</div>
              <div className="text-xs text-neutral-400">Our stylists and skincare experts are happy to guide you before your appointment.</div>
            </div>
          </div>
          <a
            href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Belezia Salon, I would like to consult with your team regarding salon services.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-bold text-dark-950 bg-gold-metallic px-5 py-2.5 rounded-lg hover:brightness-110 transition-all shrink-0"
          >
            Chat with Stylist on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
