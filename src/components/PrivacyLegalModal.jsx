import React from 'react';
import { X, ShieldCheck, Building2, MapPin, Phone, Mail, Globe, FileText, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO } from '../data/salonData';

export default function PrivacyLegalModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-dark-900 border border-gold-500/40 rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-lg bg-dark-850 border border-neutral-700/80 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Building2 className="w-3.5 h-3.5" />
            Official Corporate & Legal Information
          </div>
          <h3 className="text-2xl font-serif font-bold text-white">
            Legal Entity & Ownership Disclosure
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            Official commercial association details for Belezia Salon and beleziasalon.in.
          </p>
        </div>

        {/* Legal Ownership Box */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-xl bg-dark-850 border border-gold-500/30 text-xs text-neutral-200">
            <div className="flex items-center gap-2 text-gold-400 font-bold text-sm mb-2">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Official Ownership Declaration</span>
            </div>
            <p className="leading-relaxed text-neutral-300">
              The salon, hairdressing studio, beauty academy, and official website (<strong>https://beleziasalon.in</strong>) operated under the trade name <strong>Belezia Salon</strong> and <strong>Belezia Salon & Academy</strong> are legally owned and operated by:
            </p>
            <div className="mt-3 p-3 rounded-lg bg-dark-950 border border-neutral-800 space-y-1">
              <div>
                <span className="text-neutral-400">Legal Company Name: </span>
                <strong className="text-white font-semibold">BLADE SALON AND WELLNESS PRIVATE LIMITED</strong>
              </div>
              <div>
                <span className="text-neutral-400">Operating / Trade Enterprise: </span>
                <strong className="text-gold-400 font-semibold">BELEZIA SALON (Belezia Salon & Academy)</strong>
              </div>
              <div>
                <span className="text-neutral-400">Corporate Identity Number (CIN): </span>
                <span className="text-neutral-200 font-mono">U24246DL2022PTC394650</span>
              </div>
              <div>
                <span className="text-neutral-400">MSME Udyam Registration No.: </span>
                <span className="text-neutral-200 font-mono">UDYAM-DL-04-0027496</span>
              </div>
              <div>
                <span className="text-neutral-400">Salon Commercial Premises: </span>
                <span className="text-neutral-200">Shop No. G-56, Near Laxmi Nagar Metro Station (Gate No. 1), Vikas Marg, Laxmi Nagar, Delhi - 110092, India</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="p-4 rounded-xl bg-dark-850 border border-neutral-800 text-xs">
            <h4 className="text-white font-semibold mb-2">Customer & Business Inquiries</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-neutral-300">
              <div>
                <span className="text-neutral-400 block text-[11px]">Appointments & Front Desk:</span>
                <span className="font-semibold text-white">072908 28680 / +91 72908 28680</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[11px]">Official Business Email:</span>
                <a href="mailto:experts@beleziasalon.in" className="font-semibold text-gold-400 block hover:underline">experts@beleziasalon.in</a>
                <a href="mailto:expertsatbelezia@gmail.com" className="text-neutral-300 text-[11px] block hover:underline">expertsatbelezia@gmail.com</a>
              </div>
              <div>
                <span className="text-neutral-400 block text-[11px]">Official Domain:</span>
                <span className="font-mono text-neutral-200">https://beleziasalon.in</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[11px]">Industry Classification:</span>
                <span className="text-neutral-200">Hairdressing, Beauty & Wellness (NIC 96020)</span>
              </div>
            </div>
          </div>

          {/* Privacy Statement */}
          <div className="p-4 rounded-xl bg-dark-950 border border-neutral-800 text-xs text-neutral-300 space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Privacy & Data Protection Policy</span>
            </div>
            <p className="text-neutral-400 leading-relaxed text-[11px]">
              <strong>Blade Salon and Wellness Private Limited</strong> (trading as <strong>Belezia Salon & Academy</strong>) is committed to safeguarding customer data. Information collected via appointment scheduling or academy demo requests is solely used to deliver beauty services, provide appointment confirmations via WhatsApp/call, and manage student enrollments. We never sell, transfer, or distribute client information to third parties.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-gold-metallic text-dark-950 font-bold px-6 py-2.5 rounded-xl text-xs shadow-gold-sm hover:brightness-110 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
