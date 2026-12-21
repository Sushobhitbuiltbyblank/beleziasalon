import React, { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustHighlights from './components/TrustHighlights';
import ServicesMenu from './components/ServicesMenu';
import SignatureCombos from './components/SignatureCombos';
import RetailProductsSection from './components/RetailProductsSection';
import AcademySection from './components/AcademySection';
import BeforeAfterGallery from './components/BeforeAfterGallery';
import Reviews from './components/Reviews';
import BookingSection from './components/BookingSection';
import ContactMap from './components/ContactMap';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import BookingModal from './components/BookingModal';
import DemoClassModal from './components/DemoClassModal';
import PrivacyLegalModal from './components/PrivacyLegalModal';
import AdminPage from './components/AdminPage';
import CampaignPage from './components/CampaignPage';
import { useCatalogData } from './hooks/useCatalogData';

function parseRoute(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const lower = clean.toLowerCase();

  if (lower === '/admin') {
    return { view: 'admin', slug: null };
  }
  if (lower.startsWith('/campaign/')) {
    return { view: 'campaign', slug: lower.replace('/campaign/', '') };
  }
  if (lower === '/kanpeki-day' || lower === '/kanpeki') {
    return { view: 'campaign', slug: 'kanpeki-day' };
  }
  return { view: 'home', slug: null };
}

export default function App() {
  const { categories, services, packages, campaigns, loading, refresh } = useCatalogData();
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (route.view === 'admin') {
      document.title = 'Admin Portal | Belezia Salon';
    } else if (route.view === 'campaign') {
      const match = campaigns.find((c) => c.slug === route.slug);
      document.title = match
        ? `${match.title} | Belezia Salon`
        : 'Campaign | Belezia Salon';
    } else {
      document.title = 'Belezia Salon | Luxury Beauty, Hair Studio & Skincare in Laxmi Nagar, Delhi';
    }
  }, [route, campaigns]);

  const handleOpenBookingModal = (service = null) => {
    setSelectedService(service);
    setIsBookingModalOpen(true);
  };

  const handleOpenDemoModal = () => {
    setIsDemoModalOpen(true);
  };

  const handleSelectServiceForInlineBooking = (service) => {
    setSelectedService(service);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsBookingModalOpen(true);
    }
  };

  // Hidden Admin Section
  if (route.view === 'admin') {
    return (
      <AdminPage
        onNavigateHome={() => navigate('/')}
        onNavigateCampaign={(slug) => navigate(`/campaign/${slug}`)}
        onCatalogUpdated={refresh}
      />
    );
  }

  // Dynamic Campaign Landing Page (only active campaigns are returned to public visitors)
  if (route.view === 'campaign') {
    const activeCampaign = campaigns.find((c) => c.slug === route.slug) || null;
    return (
      <CampaignPage
        campaign={activeCampaign}
        loading={loading}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  const bannerCampaign = campaigns.find((c) => c.isActive && c.showBanner) || null;

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-200 font-sans selection:bg-gold-500 selection:text-dark-950">
      {/* Top Active Campaign Ribbon (if ON) & Contact Bar */}
      <TopBar
        activeCampaign={bannerCampaign}
        onOpenCampaign={(slug) => navigate(`/campaign/${slug}`)}
      />

      {/* Sticky Navigation Header */}
      <Navbar
        onOpenBooking={() => handleOpenBookingModal()}
        onOpenDemo={handleOpenDemoModal}
      />

      <main>
        <Hero
          onOpenBooking={() => handleOpenBookingModal()}
          onOpenDemo={handleOpenDemoModal}
        />

        {/* 11-Year Trust Highlights & Authenticity */}
        <TrustHighlights
          onOpenBooking={() => handleOpenBookingModal()}
          onOpenDemo={handleOpenDemoModal}
        />

        {/* Official Salon Service Menu & Price List (live from Supabase) */}
        <ServicesMenu
          categories={categories}
          services={services}
          onSelectServiceForBooking={handleSelectServiceForInlineBooking}
        />

        {/* Official Packages & Combos (live from Supabase) */}
        <SignatureCombos
          packages={packages}
          onSelectServiceForBooking={handleSelectServiceForInlineBooking}
        />

        {/* Retail Product List & Salon Membership */}
        <RetailProductsSection
          onSelectServiceForBooking={handleSelectServiceForInlineBooking}
        />

        {/* Dedicated Belezia Academy View */}
        <AcademySection
          onOpenDemoModal={handleOpenDemoModal}
        />

        {/* Visual Transformations & Before/After Gallery */}
        <BeforeAfterGallery />

        {/* Verified Dual-Tab Reviews & Google Trust */}
        <Reviews />

        {/* Interactive VIP Appointment Booking Widget */}
        <BookingSection
          preselectedService={selectedService}
          categories={categories}
          services={services}
          packages={packages}
        />

        {/* Location, Google Map & Transit Guidance */}
        <ContactMap />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer with subtle /admin link */}
      <Footer
        onOpenLegal={() => setIsLegalModalOpen(true)}
        onOpenAdmin={() => navigate('/admin')}
      />

      {/* Floating Bottom-Right WhatsApp Quick Chat */}
      <WhatsAppFloat />

      {/* Universal Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialService={selectedService}
        categories={categories}
        services={services}
        packages={packages}
      />

      {/* Academy Free Demo Class Modal */}
      <DemoClassModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />

      {/* Corporate Legal Entity & Privacy Modal */}
      <PrivacyLegalModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
      />
    </div>
  );
}
