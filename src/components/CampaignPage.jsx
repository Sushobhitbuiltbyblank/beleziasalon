import React, { useState } from 'react';
import {
  Sparkles,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  Share2,
  Calendar,
  ArrowLeft,
  Users,
  Check,
  ShieldCheck,
  Star,
  AlertCircle,
} from 'lucide-react';
import { BRAND_INFO } from '../data/salonData';
import { formatINR } from '../lib/supabase';

export default function CampaignPage({ campaign, loading, onNavigateHome }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    timeSlot: '12:00 PM - 02:00 PM',
    gender: 'Female',
    notes: '',
  });
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-neutral-400">Loading campaign details...</p>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md rounded-2xl bg-dark-900 border border-neutral-800 p-8 space-y-4">
          <AlertCircle className="w-10 h-10 text-gold-400 mx-auto" />
          <h1 className="text-2xl font-serif font-bold text-white">Campaign Unavailable</h1>
          <p className="text-sm text-neutral-400">
            This promotional campaign is currently inactive or has ended. Explore our live service menu and packages instead.
          </p>
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm hover:brightness-110 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Belezia Salon</span>
          </button>
        </div>
      </div>
    );
  }

  const discountPct =
    campaign.originalPrice && campaign.offerPrice && campaign.originalPrice > campaign.offerPrice
      ? Math.round(((campaign.originalPrice - campaign.offerPrice) / campaign.originalPrice) * 100)
      : 0;

  const shareUrl = `${window.location.origin}/campaign/${campaign.slug}`;

  const directWhatsAppLink = () => {
    const baseMsg =
      campaign.whatsappCta ||
      `Hi Belezia Salon! I want to book a slot for *${campaign.title}*` +
        (campaign.eventDate ? ` (${campaign.eventDate})` : '') +
        (campaign.offerPrice != null ? ` @ ${formatINR(campaign.offerPrice)}` : '') +
        `. Please share available slots!`;
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(baseMsg)}`;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please enter your name and contact phone number.');
      return;
    }

    const msg =
      `✨ *BOOKING REQUEST: ${campaign.title}*` +
      (campaign.eventDate ? ` (${campaign.eventDate})` : '') +
      ` ✨\n` +
      `Hello Belezia Salon! I want to confirm my slot` +
      (campaign.offerPrice != null ? ` @ *${formatINR(campaign.offerPrice)}*` : '') +
      (campaign.originalPrice ? ` (Worth ${formatINR(campaign.originalPrice)})` : '') +
      `.\n\n` +
      `• *Client Name:* ${formData.name}\n` +
      `• *Phone:* ${formData.phone}\n` +
      `• *Gender:* ${formData.gender}\n` +
      `• *Preferred Slot:* ${formData.timeSlot}\n` +
      (formData.notes ? `• *Special Notes:* ${formData.notes}\n` : '') +
      `\nPlease confirm slot availability!`;

    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleShare = () => {
    const shareText =
      `✨ *${campaign.title} AT BELEZIA SALON*` +
      (campaign.eventDate ? ` (${campaign.eventDate})` : '') +
      ` ✨\n` +
      (campaign.offerPrice != null ? `Special Offer: *${formatINR(campaign.offerPrice)}*` : '') +
      (campaign.originalPrice ? ` (Worth ${formatINR(campaign.originalPrice)})` : '') +
      `\nCheck details & book here: ${shareUrl}`;

    if (navigator.share) {
      navigator
        .share({
          title: `${campaign.title} — Belezia Salon`,
          text: campaign.bannerText || campaign.subtitle,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const timeSlots = [
    '10:00 AM - 12:00 PM (Morning)',
    '12:00 PM - 02:00 PM (Afternoon)',
    '02:00 PM - 04:00 PM (Midday)',
    '04:00 PM - 06:00 PM (Evening)',
    '06:00 PM - 08:00 PM (Twilight)',
  ];

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-100 flex flex-col font-sans selection:bg-gold-500 selection:text-black">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-gold-500/25 px-4 sm:px-6 py-3 shadow-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-gold-300 transition-colors p-1.5 rounded-lg hover:bg-dark-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <div className="h-5 w-[1px] bg-neutral-800 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="font-cinzel text-base sm:text-lg font-black tracking-[0.2em] text-gold-gradient leading-tight">
                BELEZIA
              </span>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.3em] text-gold-400 uppercase -mt-0.5">
                SALON
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${BRAND_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-700 bg-dark-800 text-xs font-semibold text-neutral-200 hover:text-white"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>
            <a
              href={directWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm shadow-gold-sm hover:brightness-110 transition-all"
            >
              <span>
                Book Slot{campaign.offerPrice != null ? ` @ ${formatINR(campaign.offerPrice)}` : ''}
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-hidden">
          <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gold-500/10 blur-[130px] pointer-events-none"></div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5">
              {campaign.bannerBadge && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  {campaign.bannerBadge}
                </span>
              )}
              {campaign.audience && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-850 border border-neutral-800 text-neutral-300 text-xs">
                  <Users className="w-3.5 h-3.5 text-gold-400" />
                  {campaign.audience}
                </span>
              )}
            </div>

            <div className="text-center max-w-3xl mx-auto mb-8">
              {campaign.subtitle && (
                <p className="text-sm sm:text-base font-serif italic text-gold-300 mb-2">
                  {campaign.subtitle}
                </p>
              )}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-gold-gradient tracking-tight leading-tight mb-3">
                {campaign.title}
              </h1>
              {campaign.eventDate && (
                <p className="text-lg sm:text-2xl font-serif text-white">
                  {campaign.eventDate} at Belezia Salon
                </p>
              )}
              {campaign.description && (
                <p className="text-xs sm:text-sm text-neutral-400 mt-3 max-w-2xl mx-auto leading-relaxed">
                  {campaign.description}
                </p>
              )}
            </div>

            <div className={`grid grid-cols-1 ${campaign.imageUrl ? 'lg:grid-cols-12' : 'max-w-2xl mx-auto'} gap-8 items-center max-w-5xl mx-auto mb-10`}>
              {campaign.imageUrl && (
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[380px] rounded-2xl overflow-hidden border-2 border-gold-500/40 shadow-2xl bg-dark-900">
                    <img
                      src={campaign.imageUrl}
                      alt={campaign.title}
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              )}

              <div className={campaign.imageUrl ? 'lg:col-span-7 space-y-6' : 'space-y-6'}>
                {campaign.offerPrice != null && (
                  <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-dark-850 via-dark-900 to-dark-950 border-2 border-gold-500/50 shadow-2xl relative overflow-hidden">
                    {discountPct > 0 && (
                      <div className="absolute top-0 right-0 transform translate-x-7 -translate-y-2 rotate-12 bg-gold-metallic text-dark-950 font-black text-[10px] tracking-wider uppercase py-1 px-8 shadow-md">
                        {discountPct}% OFF
                      </div>
                    )}

                    <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
                      Exclusive Campaign Price
                    </p>
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-3xl sm:text-5xl font-black text-white font-serif">
                        {formatINR(campaign.offerPrice)}/-
                      </span>
                      <span className="text-xs sm:text-sm font-semibold uppercase text-gold-300">
                        ONLY
                      </span>
                      {campaign.originalPrice != null && campaign.originalPrice > campaign.offerPrice && (
                        <span className="text-base sm:text-lg text-neutral-500 line-through">
                          {formatINR(campaign.originalPrice)}/-
                        </span>
                      )}
                    </div>

                    {campaign.savings > 0 && (
                      <p className="text-xs sm:text-sm text-neutral-300 mb-5">
                        Total Value: <span className="line-through text-neutral-400">{formatINR(campaign.originalPrice)}/-</span> • You Save{' '}
                        <strong className="text-gold-400 font-bold">{formatINR(campaign.savings)}/-</strong>
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-3 text-xs text-neutral-300 pt-3 border-t border-neutral-800">
                      {campaign.eventDate && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                          <span><strong>Date:</strong> {campaign.eventDate}</span>
                        </div>
                      )}
                      {campaign.audience && (
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gold-400 shrink-0" />
                          <span>{campaign.audience}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                        <span>G-56, Laxmi Nagar</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
                        <span>Limited Slots</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <a
                    href={directWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-xl bg-gold-metallic hover:brightness-110 text-dark-950 font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-gold transition-all"
                  >
                    <span>
                      Book Your Slot on WhatsApp{campaign.offerPrice != null ? ` @ ${formatINR(campaign.offerPrice)}` : ''}
                    </span>
                  </a>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={handleShare}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-dark-850 hover:bg-dark-800 border border-neutral-700 text-xs sm:text-sm font-semibold text-neutral-200 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 text-gold-400" />
                      <span>Share on WhatsApp</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="py-2.5 px-3 rounded-lg bg-dark-850 hover:bg-dark-800 border border-neutral-700 text-xs sm:text-sm font-semibold text-neutral-300 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-green-400">Copied!</span>
                        </>
                      ) : (
                        <span>Copy Link</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inclusions */}
        {campaign.inclusions.length > 0 && (
          <section className="py-14 bg-dark-900 border-y border-neutral-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                  Complete Value Breakdown
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mt-1 mb-3">
                  What You Get
                </h2>
                <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto"></div>
              </div>

              <div className="space-y-4">
                {campaign.inclusions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-dark-950/80 border border-neutral-800 hover:border-gold-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400 font-bold text-sm">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="text-xs text-neutral-400 max-w-2xl mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                    {item.worth && (
                      <div className="sm:text-right shrink-0">
                        <span className="text-[11px] text-neutral-500 uppercase tracking-wider block">
                          Value
                        </span>
                        <span className="text-base sm:text-lg font-bold font-serif text-gold-300">
                          {item.worth}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quick Booking Form */}
        <section className="py-14 max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-dark-900 border border-gold-500/35 p-6 sm:p-8 shadow-2xl">
            <div className="text-center mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-semibold mb-2">
                <Calendar className="w-3.5 h-3.5" />
                Reserve In Advance
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                Lock Your Slot
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400">
                Fill below to send pre-filled details to Belezia Salon WhatsApp.
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 98100 XXXXX"
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Service For
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Female', 'Male'].map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          formData.gender === g
                            ? 'bg-gold-500/20 border-gold-500 text-gold-300'
                            : 'bg-dark-950 border-neutral-700 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {g === 'Female' ? 'Women' : 'Men'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Notes (Optional)
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any skin/hair preferences"
                  className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gold-metallic hover:brightness-110 text-dark-950 font-bold text-base shadow-gold cursor-pointer"
              >
                Confirm & Send to WhatsApp
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-neutral-400 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> No Advance Fee Online
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> Pay At Salon
                </span>
              </div>
            </form>
          </div>
        </section>

        {/* Location & Trust */}
        <section className="py-12 bg-dark-900 border-t border-neutral-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
              <MapPin className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <h4 className="text-white font-serif font-bold text-sm mb-1">Location</h4>
              <p className="text-neutral-400 text-xs">{BRAND_INFO.address}</p>
            </div>
            <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
              <Phone className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <h4 className="text-white font-serif font-bold text-sm mb-1">Direct Inquiries</h4>
              <p className="text-neutral-400 text-xs">
                <a href={`tel:${BRAND_INFO.phoneRaw}`} className="text-gold-300 font-semibold">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </p>
            </div>
            <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
              <Star className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <h4 className="text-white font-serif font-bold text-sm mb-1">11+ Years of Trust</h4>
              <p className="text-neutral-400 text-xs">4.9★ Google Rating • 100% Genuine Products</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-dark-950 border-t border-neutral-900 py-6 text-center text-xs text-neutral-500 px-4">
        <p>© {new Date().getFullYear()} Belezia Salon. Operated by Blade Salon and Wellness Private Limited.</p>
        {campaign.terms && <p className="text-[11px] text-neutral-600 mt-1">* {campaign.terms}</p>}
      </footer>
    </div>
  );
}
