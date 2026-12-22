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
import ShopPage from './components/ShopPage';
import CartDrawer from './components/CartDrawer';
import SeasonalDecorations, { SeasonalBanner } from './components/SeasonalDecorations';
import SaleSpotlightBanner, { SaleHighlightStrip } from './components/SaleSpotlightBanner';
import { CartProvider } from './context/CartContext';
import { useCatalogData } from './hooks/useCatalogData';

function parseRoute(pathname) {
  const pathOnly = String(pathname || '/').split('?')[0].split('#')[0];
  const clean = pathOnly.replace(/\/+$/, '') || '/';
  const lower = clean.toLowerCase();

  if (lower === '/admin/themes') {
    return { view: 'admin', initialTab: 'themes', slug: null };
  }
  if (lower === '/admin/products') {
    return { view: 'admin', initialTab: 'products', slug: null };
  }
  if (lower === '/admin') {
    return { view: 'admin', initialTab: 'services', slug: null };
  }
  if (lower === '/shop' || lower === '/products') {
    return { view: 'shop', initialTab: null, slug: null };
  }
  if (lower.startsWith('/campaign/')) {
    return { view: 'campaign', initialTab: null, slug: lower.replace('/campaign/', '') };
  }
  if (lower === '/kanpeki-day' || lower === '/kanpeki') {
    return { view: 'campaign', initialTab: null, slug: 'kanpeki-day' };
  }
  return { view: 'home', initialTab: null, slug: null };
}

function AppContent() {
  const { categories, services, packages, products, campaigns, siteSettings, loading, refresh } = useCatalogData();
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
      document.title =
        route.initialTab === 'products'
          ? 'Inventory Admin | Belezia Salon'
          : 'Admin Portal | Belezia Salon';
    } else if (route.view === 'shop') {
      document.title = 'Retail Products Shop (Store Pickup Only) | Belezia Salon';
    } else if (route.view === 'campaign') {
      const match = campaigns.find((c) => c.slug === route.slug);
      document.title = match ? `${match.title} | Belezia Salon` : 'Campaign | Belezia Salon';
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

  return (
    <CartProvider products={products}>
      {route.view === 'admin' ? (
        <AdminPage
          initialTab={route.initialTab || 'services'}
          onNavigateHome={() => navigate('/')}
          onNavigateCampaign={(slug) => navigate(`/campaign/${slug}`)}
          onCatalogUpdated={refresh}
        />
      ) : route.view === 'shop' ? (
        <>
          <SeasonalDecorations settings={siteSettings} particleCount={12} />
          <ShopPage
            products={products}
            onNavigateHome={() => navigate('/')}
          />
        </>
      ) : route.view === 'campaign' ? (
        <>
          <SeasonalDecorations settings={siteSettings} particleCount={14} />
          <CampaignPage
            campaign={campaigns.find((c) => c.slug === route.slug) || null}
            loading={loading}
            onNavigateHome={() => navigate('/')}
          />
        </>
      ) : (
        <div className="min-h-screen bg-dark-950 text-neutral-200 font-sans selection:bg-gold-500 selection:text-dark-950 relative">
          {/* Active Seasonal Theme Overlay (Christmas & New Year / Winter / Holi / Summer / Diwali / Festive) */}
          <SeasonalDecorations settings={siteSettings} />

          {/* Seasonal Greeting Strip */}
          <SeasonalBanner settings={siteSettings} />

          {/* Top Retail Sale Is Live Ribbon, Active Campaign Banner & Contact Bar */}
          <TopBar
            activeCampaign={campaigns.find((c) => c.isActive && c.showBanner) || null}
            onOpenCampaign={(slug) => navigate(`/campaign/${slug}`)}
            products={products}
            onOpenShop={() => navigate('/shop')}
          />

          {/* Sticky Navigation Header with Shop Link & Cart Badge */}
          <Navbar
            onOpenBooking={() => handleOpenBookingModal()}
            onOpenDemo={handleOpenDemoModal}
            onOpenShop={() => navigate('/shop')}
            products={products}
          />

          <main>
            <Hero
              onOpenBooking={() => handleOpenBookingModal()}
              onOpenDemo={handleOpenDemoModal}
              onOpenShop={() => navigate('/shop')}
              products={products}
            />

            {/* Prominent Retail Sale Visual Banner (always visible below hero when sale items exist) */}
            <SaleHighlightStrip
              products={products}
              onOpenShopSale={() => navigate('/shop?sale=1')}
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

            {/* Retail Products Highlight Showcase (links to /shop) & Salon Membership */}
            <RetailProductsSection
              products={products}
              onOpenShop={() => navigate('/shop')}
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

          {/* Footer with subtle /admin & /admin/products links */}
          <Footer
            onOpenLegal={() => setIsLegalModalOpen(true)}
            onOpenAdmin={() => navigate('/admin')}
            onOpenAdminProducts={() => navigate('/admin/products')}
            onOpenShop={() => navigate('/shop')}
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

          {/* Landing Retail Sale Spotlight Popup (shows once per session when sale items exist) */}
          <SaleSpotlightBanner
            products={products}
            onOpenShopSale={() => navigate('/shop?sale=1')}
          />
        </div>
      )}

      {/* Global Slide-Over Pickup Cart Drawer */}
      <CartDrawer onOrderPlaced={refresh} />
    </CartProvider>
  );
}

export default function App() {
  return <AppContent />;
}
