import React, { useState } from 'react';
import {
  Sparkles,
  Gift,
  ShieldCheck,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  Share2,
  Award,
  Droplets,
  Calendar,
  ArrowLeft,
  Star,
  Users,
  Check
} from 'lucide-react';
import { BRAND_INFO } from '../data/salonData';

export default function KanpekiDayPage({ onNavigateHome }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    timeSlot: '12:00 PM - 02:00 PM',
    gender: 'Female',
    notes: ''
  });
  const [copied, setCopied] = useState(false);

  const inclusions = [
    {
      num: 1,
      title: "Free Skin Health Check-up & Detailed Diagnosis",
      worth: "₹399",
      badge: "Complimentary",
      icon: ShieldCheck,
      description: "Professional dermato-cosmetic evaluation of hydration, pore congestion, pigmentation, and skin barrier health before treatment."
    },
    {
      num: 2,
      title: "One Premium Service of Kanpeki Facial",
      worth: "₹2,499",
      badge: "Signature Treatment",
      icon: Sparkles,
      description: "Authentic Japanese botanical skincare ritual engineered with precious plant extracts for deep cellular nourishment, glass glow & rejuvenation."
    },
    {
      num: 3,
      title: "Complimentary L'Oréal Professionnel Hair Spa",
      worth: "₹1,499",
      badge: "Luxury Hair Care",
      icon: Droplets,
      description: "Deep conditioning steam spa with authentic L'Oréal masque to restore hair vitality, tame frizz, and deeply relax your scalp."
    },
    {
      num: 4,
      title: "Surprise Free Wheel Gifts & Services",
      worth: "Up to ₹499",
      badge: "Guaranteed Surprise",
      icon: Gift,
      description: "Spin the lucky wheel at the salon to unlock complimentary premium beauty add-ons, take-home treats, or styling perks!"
    },
    {
      num: 5,
      title: "Free Upgrade to Hydra Facial",
      worth: "+₹1,000",
      badge: "Early-Bird Privilege",
      icon: Award,
      description: "Hydro-dermabrasion deep pore suction, blackhead extraction & antioxidant infusion (subject to early slot booking availability)."
    }
  ];

  const timeSlots = [
    '10:00 AM - 12:00 PM (Morning Glory)',
    '12:00 PM - 02:00 PM (Afternoon Prime)',
    '02:00 PM - 04:00 PM (Midday Relax)',
    '04:00 PM - 06:00 PM (Evening Glow)',
    '06:00 PM - 08:00 PM (Twilight Pamper)'
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter your name and contact phone number.");
      return;
    }

    const message = encodeURIComponent(
      `✨ *BOOKING REQUEST: KANPEKI DAY (5th December)* ✨\n` +
      `Hello Belezia Salon! I want to confirm my slot for the Kanpeki Day Special Package @ *₹2,500/-* (Total Worth ₹5,900/-).\n\n` +
      `• *Client Name:* ${formData.name}\n` +
      `• *Phone:* ${formData.phone}\n` +
      `• *Gender:* ${formData.gender}\n` +
      `• *Preferred Slot:* ${formData.timeSlot}\n` +
      (formData.notes ? `• *Special Notes:* ${formData.notes}\n` : '') +
      `\n📍 Salon: G-56, Laxmi Nagar (Near Metro Gate 1)\nPlease confirm slot availability and lock my early-bird Hydra Facial upgrade!`
    );

    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  const directWhatsAppLink = () => {
    const msg = encodeURIComponent(
      `Hi Belezia Salon! ✨ I want to book a slot for *KANPEKI DAY* on *5th December* @ *Rs. 2500/-* only (Total worth Rs. 5900/-). Please share available slots!`
    );
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${msg}`;
  };

  const handleShare = () => {
    const shareUrl = window.location.origin + '/kanpeki-day';
    const text = encodeURIComponent(
      `✨ *KANPEKI DAY AT BELEZIA SALON (5th Dec)* ✨\n` +
      `Get ₹5,900/- worth of luxury beauty treatments for just *₹2,500/- ONLY*!\n` +
      `• Free Skin Health Checkup (₹399)\n` +
      `• Kanpeki Japanese Botanical Facial (₹2499)\n` +
      `• Complimentary L'Oreal Hair Spa (₹1499)\n` +
      `• Free Wheel Surprise Gifts (₹499)\n` +
      `• Free Hydra Facial Upgrade (+₹1000)\n` +
      `For Men & Women | Limited slots!\n` +
      `Check details & book here: ${shareUrl}`
    );

    if (navigator.share) {
      navigator.share({
        title: 'Kanpeki Day at Belezia Salon',
        text: 'Join us this 5th December at Belezia Salon x Kanpeki! Worth Rs. 5900 at just Rs. 2500/-',
        url: shareUrl
      }).catch(() => {});
    } else {
      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    }
  };

  const handleCopyLink = () => {
    const shareUrl = window.location.origin + '/kanpeki-day';
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-100 flex flex-col font-sans selection:bg-gold-500 selection:text-black">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-gold-500/25 px-4 sm:px-6 py-3 shadow-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-gold-300 transition-colors p-1.5 rounded-lg hover:bg-dark-800"
              title="Return to Belezia Salon Home"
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
                SALON × KANPEKI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${BRAND_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-700 bg-dark-800 text-xs font-semibold text-neutral-200 hover:text-white hover:border-gold-500/40"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>
            <a
              href={directWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Book Slot @ ₹2,500</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Banner Section */}
        <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-hidden">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gold-500/10 blur-[130px] pointer-events-none"></div>
          <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-500/5 blur-[120px] pointer-events-none"></div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            {/* Top Collaboration Badge */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5 text-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                Exclusive One-Day Luxury Event
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-850 border border-neutral-800 text-neutral-300 text-xs">
                <Users className="w-3.5 h-3.5 text-gold-400" />
                For Men & Women
              </span>
            </div>

            {/* Event Title */}
            <div className="text-center max-w-3xl mx-auto mb-8">
              <p className="text-sm sm:text-base font-serif italic text-gold-300 mb-2 tracking-wide">
                We are celebrating
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-gold-gradient tracking-tight leading-tight mb-3">
                KANPEKI DAY
              </h1>
              <p className="text-lg sm:text-2xl font-serif text-white tracking-wide">
                This <span className="text-gold-400 font-bold underline decoration-gold-500/50 underline-offset-4">5th December</span> at Belezia Salon
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 mt-2">
                Authentic Japanese Botanical Skincare × Premium L'Oréal Hair Care
              </p>
            </div>

            {/* Creative Poster + Value Highlight Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto mb-10">
              {/* Official Creative Poster Visual */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[380px] rounded-2xl overflow-hidden border-2 border-gold-500/40 shadow-2xl shadow-gold-500/10 bg-dark-900">
                  <img
                    src="/images/kanpeki-day-poster.jpg"
                    alt="Kanpeki Day at Belezia Salon - 5th December Special Offer Rs. 2500 only"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-dark-950/90 border border-gold-500/50 text-[11px] font-bold text-gold-300 backdrop-blur-md">
                      Official Event Creative • 5th Dec
                    </span>
                  </div>
                </div>
              </div>

              {/* Offer Callout & Key Details */}
              <div className="lg:col-span-7 space-y-6">
                {/* Gold Highlighted Pricing Card */}
                <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-dark-850 via-dark-900 to-dark-950 border-2 border-gold-500/50 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 transform translate-x-7 -translate-y-2 rotate-12 bg-gold-metallic text-dark-950 font-black text-[10px] tracking-wider uppercase py-1 px-8 shadow-md">
                    58% OFF
                  </div>

                  <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
                    Exclusive One-Day Package Price
                  </p>
                  
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
                      ₹2,500/-
                    </span>
                    <span className="text-xs sm:text-sm font-semibold uppercase text-gold-300">
                      ONLY
                    </span>
                    <span className="text-base sm:text-lg text-neutral-500 line-through">
                      ₹5,900/-
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 mb-5">
                    Total Value: <span className="line-through text-neutral-400">₹5,900/-</span> • You Save <strong className="text-gold-400 font-bold">₹3,400/- instantly!</strong>
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs text-neutral-300 pt-2 border-t border-neutral-800">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                      <span><strong>Date:</strong> 5th December</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gold-400 shrink-0" />
                      <span><strong>For:</strong> Men & Women</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                      <span><strong>Venue:</strong> G-56 Laxmi Nagar</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
                      <span><strong>Slots:</strong> First-Booked Basis</span>
                    </div>
                  </div>
                </div>

                {/* Primary WhatsApp Action Buttons */}
                <div className="space-y-3">
                  <a
                    href={directWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-xl bg-gold-metallic hover:brightness-110 text-dark-950 font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-gold transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>💬 Book Your Slot on WhatsApp @ ₹2500</span>
                  </a>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={handleShare}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-dark-850 hover:bg-dark-800 border border-neutral-700 text-xs sm:text-sm font-semibold text-neutral-200 hover:text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 text-gold-400" />
                      <span>Share on WhatsApp</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="py-2.5 px-3 rounded-lg bg-dark-850 hover:bg-dark-800 border border-neutral-700 text-xs sm:text-sm font-semibold text-neutral-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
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
                    <a
                      href={`tel:${BRAND_INFO.phoneRaw}`}
                      className="py-2.5 px-3 rounded-lg bg-dark-850 hover:bg-dark-800 border border-neutral-700 text-xs sm:text-sm font-semibold text-neutral-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                      title="Direct Call"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold-400" />
                      <span className="hidden sm:inline">Call Salon</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 Inclusions Detailed Breakdown */}
        <section className="py-14 bg-dark-900 border-y border-neutral-800 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                Complete Value Breakdown
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mt-1 mb-3">
                What You Get in This ₹2,500 Package
              </h2>
              <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3"></div>
              <p className="text-xs sm:text-sm text-neutral-400">
                5 individual high-end services and privileges combined into one seamless pampering day.
              </p>
            </div>

            <div className="space-y-4">
              {inclusions.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.num}
                    className="p-4 sm:p-5 rounded-xl bg-dark-950/80 border border-neutral-800 hover:border-gold-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400 font-bold text-sm group-hover:scale-105 group-hover:bg-gold-500/20 transition-all">
                        {item.num}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-gold-200 transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-800/80 flex items-center sm:flex-col justify-between">
                      <span className="text-[11px] text-neutral-500 uppercase tracking-wider block">
                        Individual Value
                      </span>
                      <span className="text-base sm:text-lg font-bold font-serif text-gold-300">
                        {item.worth}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Math Summary Card */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-dark-850 via-dark-800 to-dark-850 border border-gold-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <p className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                  Official Event Value Calculation
                </p>
                <p className="text-sm sm:text-base text-neutral-200 mt-0.5">
                  Checkup (₹399) + Kanpeki Facial (₹2499) + L'Oréal Hair Spa (₹1499) + Surprise Gifts (₹499) + Hydra Upgrade (+₹1000)
                </p>
              </div>
              <div className="text-center sm:text-right shrink-0">
                <span className="text-xs text-neutral-400 block">Total Worth ₹5,900/-</span>
                <span className="text-2xl sm:text-3xl font-black font-serif text-gold-gradient">
                  You Pay: ₹2,500/-
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Slot Booking Form Section */}
        <section id="book-slot" className="py-14 max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-dark-900 border border-gold-500/35 p-6 sm:p-8 shadow-2xl relative">
            <div className="text-center mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-semibold mb-2">
                <Calendar className="w-3.5 h-3.5" />
                Reserve In Advance
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                Lock Your 5th December Slot
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400">
                Limited slots available strictly on a first-booked basis. Fill below to send pre-filled details to Belezia Salon WhatsApp.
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
                    placeholder="e.g. Priya Sharma / Rohit Verma"
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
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
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Preferred Time Slot (5th Dec)
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none transition-colors"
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
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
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
                  Special Skin / Hair Notes (Optional)
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Dry skin, colored hair, sensitive scalp"
                  className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gold-metallic hover:brightness-110 text-dark-950 font-bold text-base shadow-gold flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
              >
                <span>Confirm & Send to WhatsApp</span>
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

        {/* Location & Trust Highlights */}
        <section className="py-12 bg-dark-900 border-t border-neutral-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
                <MapPin className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <h4 className="text-white font-serif font-bold text-sm mb-1">Easy Landmark Location</h4>
                <p className="text-neutral-400 text-xs">
                  Shop G-56, Main Vikas Marg, Laxmi Nagar (Right next to Metro Gate No. 1)
                </p>
              </div>

              <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
                <Phone className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <h4 className="text-white font-serif font-bold text-sm mb-1">Direct Inquiries</h4>
                <p className="text-neutral-400 text-xs">
                  Call / WhatsApp: <a href={`tel:${BRAND_INFO.phoneRaw}`} className="text-gold-300 font-semibold">{BRAND_INFO.phoneDisplay}</a>
                </p>
              </div>

              <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800">
                <Star className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <h4 className="text-white font-serif font-bold text-sm mb-1">11+ Years of Trust</h4>
                <p className="text-neutral-400 text-xs">
                  4.9★ Google Rating (650+ verified reviews) • 100% Genuine Products
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <button
                onClick={onNavigateHome}
                className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-gold-300 underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Belezia Salon full service menu & academy
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky Mobile WhatsApp Floating Action */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
        <a
          href={directWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm shadow-2xl flex items-center justify-center gap-2 text-center"
        >
          <span>💬 Book Kanpeki Day @ ₹2500 (WhatsApp)</span>
        </a>
      </div>

      {/* Footer Legal Note */}
      <footer className="bg-dark-950 border-t border-neutral-900 py-6 text-center text-xs text-neutral-500">
        <p>
          © 2026 Belezia Salon. Operated by Blade Salon and Wellness Private Limited (CIN: U24246DL2022PTC394650).
        </p>
        <p className="text-[11px] text-neutral-600 mt-1">
          * Offer valid exclusively on 5th December. Free Hydra Facial upgrade subject to early booking slot availability.
        </p>
      </footer>
    </div>
  );
}
