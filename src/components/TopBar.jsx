import React from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Sparkles,
  Mail,
  ChevronRight,
} from 'lucide-react';
import { BRAND_INFO } from '../data/salonData';
import { formatINR } from '../lib/supabase';

export default function TopBar({ activeCampaign, onOpenCampaign }) {
  return (
    <div className="relative z-50">

      {/* Dynamic Active Campaign Banner (only shown when a campaign is ON with show_banner = true) */}
      {activeCampaign && (
        <div className="bg-dark-900 border-b border-gold-500/30 text-gold-200 font-sans py-1.5 px-3 text-center text-xs font-semibold">
          <div className="max-w-7xl mx-auto flex items-center justify-center flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 bg-gold-500/15 border border-gold-500/35 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-gold-300">
              <Sparkles className="w-3 h-3 text-gold-400" />
              {activeCampaign.bannerBadge || 'Special Event'}
            </span>
            <span>
              {activeCampaign.bannerText ||
                `${activeCampaign.title}${
                  activeCampaign.offerPrice != null
                    ? `: Special price ${formatINR(activeCampaign.offerPrice)}`
                    : ''
                }`}
            </span>
            <a
              href={`/campaign/${activeCampaign.slug}`}
              onClick={(e) => {
                if (onOpenCampaign) {
                  e.preventDefault();
                  onOpenCampaign(activeCampaign.slug);
                }
              }}
              className="inline-flex items-center gap-0.5 bg-gold-metallic text-dark-950 px-2 py-0.5 rounded text-[11px] font-bold transition-colors ml-1 cursor-pointer"
            >
              <span>View Details</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Main Contact & Location Info Bar */}
      <div className="bg-dark-950 text-neutral-300 text-xs border-b border-gold-500/15 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Left: Location & Timings */}
          <div className="flex items-center flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span>Pillar No- 41, G-56, Vikas Marg, Laxmi Nagar, Delhi</span>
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
