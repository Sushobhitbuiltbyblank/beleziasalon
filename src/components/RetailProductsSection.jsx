import React, { useMemo, useState } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Store,
  Crown,
  CheckCircle2,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import { MEMBERSHIP_PLANS, BRAND_INFO } from '../data/salonData';
import { useCart } from '../context/CartContext';
import { sortProductsSaleFirst } from '../lib/supabase';

export default function RetailProductsSection({
  products = [],
  onOpenShop,
  onSelectServiceForBooking,
}) {
  const { totalCount, openDrawer } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const availableProducts = useMemo(
    () => sortProductsSaleFirst(products.filter((p) => p.quantity > 0)),
    [products]
  );

  const featuredProducts = useMemo(() => {
    return availableProducts.slice(0, 8);
  }, [availableProducts]);

  const membershipWhatsAppUrl = (plan) => {
    const msg = encodeURIComponent(
      `Hi Belezia Salon! I would like to join the *${plan.name}* (${plan.code}) — ${plan.price} for ${plan.validity}. Please share details.`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${msg}`;
  };

  return (
    <>
      {/* Compact Retail Products Highlight Section linking to /shop */}
      <section id="products" className="py-20 bg-dark-950 relative border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-850 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
                <Store className="w-3.5 h-3.5" />
                Store Pickup Only • Pay at Salon
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-3">
                Retail Products Shop
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base">
                Reserve authentic L'Oréal, Godrej, Krone, Ozone, Kanpeki & Lotus products online — pay only when you collect at Belezia Salon, Laxmi Nagar.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {totalCount > 0 && (
                <button
                  onClick={openDrawer}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-dark-850 border border-gold-500/40 text-gold-300 text-xs sm:text-sm font-semibold hover:bg-gold-500/10 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cart ({totalCount})</span>
                </button>
              )}
              <a
                href="/shop"
                onClick={(e) => {
                  if (onOpenShop) {
                    e.preventDefault();
                    onOpenShop();
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Browse All {availableProducts.length} In-Stock Products</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, idx) => (
              <div key={product.id} className={idx >= 4 ? 'hidden sm:block' : ''}>
                <ProductCard
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Membership Section */}
      <section id="membership" className="py-16 bg-dark-900 relative overflow-hidden border-b border-gold-500/15">
        <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none"></div>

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

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
