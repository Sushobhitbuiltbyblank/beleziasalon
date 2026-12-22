import React from 'react';
import { Flame, MessageCircle, Gift, CheckCircle, Sparkles } from 'lucide-react';
import { PACKAGES_COMBOS as DEFAULT_PACKAGES, BRAND_INFO } from '../data/salonData';

export default function SignatureCombos({
  onSelectServiceForBooking,
  packages = DEFAULT_PACKAGES,
}) {
  const specialOffers = packages.filter((p) => p.isOffer);
  const groomingCombos = packages.filter((p) => !p.isOffer);

  const generateWhatsAppComboLink = (comboName, price) => {
    const message = encodeURIComponent(
      `Hi Belezia Salon! I would like to book the package: *${comboName}* at ${price}. Please confirm my slot at your Laxmi Nagar salon.`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`;
  };

  return (
    <section id="combos" className="py-20 bg-dark-900 relative overflow-hidden border-t border-b border-gold-500/15">
      {/* Decorative Golden Ambient Glow (desktop only) */}
      <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Official Packages & Combos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
            Packages & Combos
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4"></div>
          <p className="text-neutral-300 text-sm sm:text-base">
            Curated service bundles and special value offers straight from our official Belezia Salon menu.
          </p>
        </div>

        {/* Highlighted Special Offers (Savings) */}
        {specialOffers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="relative rounded-2xl bg-gradient-to-b from-dark-850 to-dark-950 border border-gold-500/50 p-6 sm:p-8 shadow-xl shadow-black/60 hover:border-gold-400 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Savings Badge */}
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-gold-metallic text-dark-950 font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-gold-sm">
                  Save {offer.savings}
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs text-gold-400 font-semibold mb-2 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-gold-400" />
                    <span>Special Value Offer</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-4 group-hover:text-gold-300 transition-colors leading-snug">
                    {offer.name}
                  </h3>

                  {/* Included Services */}
                  <div className="space-y-2 mb-6 bg-dark-900/80 p-4 rounded-xl border border-neutral-800">
                    <div className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1">
                      Included Services:
                    </div>
                    {offer.includedItems.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200">
                        <CheckCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom: Price & Booking */}
                <div className="pt-4 border-t border-neutral-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl sm:text-3xl font-serif font-black text-gold-400">
                        {offer.price}
                      </span>
                      <span className="text-sm text-neutral-500 line-through">
                        {offer.regularValue}
                      </span>
                    </div>
                    <div className="text-xs text-green-400 font-medium mt-0.5">
                      Regular Value {offer.regularValue} • You Save {offer.savings}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={generateWhatsAppComboLink(offer.name, offer.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial bg-gold-metallic text-dark-950 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-gold-sm hover:shadow-gold-md hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-dark-950 text-gold-400" />
                      <span>Book Offer</span>
                    </a>

                    <button
                      onClick={() => onSelectServiceForBooking(offer)}
                      className="bg-dark-800 hover:bg-dark-750 text-neutral-200 border border-neutral-700 px-3.5 py-3 rounded-xl text-xs font-medium transition-colors cursor-pointer"
                      title="Reserve via Form"
                    >
                      Form
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Standard Grooming Combos Grid */}
        {groomingCombos.length > 0 && (
          <div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-5 flex items-center gap-2">
              <Gift className="w-5 h-5 text-gold-400" />
              <span>Grooming & Haircut Combos</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {groomingCombos.map((combo) => (
                <div
                  key={combo.id}
                  className="rounded-2xl bg-dark-950/90 border border-neutral-800 hover:border-gold-500/40 p-5 flex flex-col justify-between transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="font-serif font-bold text-base sm:text-lg text-white leading-snug">
                        {combo.name}
                      </h4>
                      <span className="font-serif font-black text-xl text-gold-400 shrink-0">
                        {combo.price}
                      </span>
                    </div>

                    <div className="space-y-1.5 mb-5 pt-3 border-t border-neutral-800/80">
                      {combo.includedItems.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                          <CheckCircle className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-neutral-800/60">
                    <a
                      href={generateWhatsAppComboLink(combo.name, combo.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-dark-850 hover:bg-gold-500 hover:text-dark-950 text-gold-300 border border-gold-500/30 hover:border-gold-500 font-semibold py-2 px-3 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Book on WhatsApp</span>
                    </a>
                    <button
                      onClick={() => onSelectServiceForBooking(combo)}
                      className="bg-dark-850 hover:bg-dark-800 text-neutral-300 hover:text-white border border-neutral-700 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
