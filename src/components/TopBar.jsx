import React from 'react';
import { Phone, MapPin, Clock, Instagram, Sparkles, Mail, ChevronRight } from 'lucide-react';
import { BRAND_INFO } from '../data/salonData';

export default function TopBar({ onNavigateKanpeki }) {
  return (
    <div className="relative z-50">
      {/* Kanpeki Day Exclusive Event Announcement Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-gold-400 to-amber-500 text-dark-950 font-sans py-1.5 px-3 text-center text-xs font-bold shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 bg-dark-950/20 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-dark-950" />
            Event • 5th Dec
          </span>
          <span className="hidden sm:inline">
            ✨ <strong>KANPEKI DAY AT BELEZIA SALON:</strong> Total worth ₹5,900/- at just <strong>₹2,500/- only</strong> (Japanese Botanical Facial + L'Oréal Hair Spa + Hydra Upgrade)!
          </span>
          <span className="sm:hidden text-[11px]">
            ✨ <strong>KANPEKI DAY:</strong> ₹5,900 worth package at <strong>₹2,500/- only</strong>!
          </span>
          <a
            href="/kanpeki-day"
            onClick={(e) => {
              if (onNavigateKanpeki) {
                e.preventDefault();
                onNavigateKanpeki();
              }
            }}
            className="inline-flex items-center gap-0.5 bg-dark-950 text-gold-300 hover:text-white px-2 py-0.5 rounded text-[11px] font-bold transition-colors ml-1 cursor-pointer"
          >
            <span>See Offer Details</span>
            <ChevronRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Contact & Location Info Bar */}
      <div className="bg-dark-950 text-neutral-300 text-xs border-b border-gold-500/15 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Left: Location & Timings */}
          <div className="flex items-center flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span>Near Laxmi Nagar Metro (Gate 1), Vikas Marg, Delhi</span>
            </div>
            <span className="hidden sm:inline text-neutral-600">•</span>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Clock className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span>Mon – Sun: 10:00 AM – 9:00 PM</span>
            </div>
          </div>

          {/* Right: Guarantee & Contacts */}
          <div className="flex items-center gap-4 text-xs">
            <div className="hidden lg:flex items-center gap-1.5 text-gold-400 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span>100% Original Products Guaranteed</span>
            </div>
            <span className="hidden lg:inline text-neutral-600">•</span>
            <a
              href={`tel:${BRAND_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 text-white hover:text-gold-400 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>Call: {BRAND_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-neutral-600">•</span>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 text-neutral-300 hover:text-gold-400 transition-colors"
              title={`Contact: ${BRAND_INFO.email} / ${BRAND_INFO.alternateEmail}`}
            >
              <Mail className="w-3.5 h-3.5 text-gold-500" />
              <span>{BRAND_INFO.email}</span>
            </a>
            <span className="text-neutral-600">•</span>
            <a
              href={BRAND_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-neutral-300 hover:text-gold-400 transition-colors"
              title="Follow us on Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-gold-500" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
