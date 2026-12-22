import React, { useState, useEffect, Suspense, lazy } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustHighlights from './components/TrustHighlights';
import ServicesMenu from './components/ServicesMenu';
import SignatureCombos from './components/SignatureCombos';
import RetailProductsSection from './components/RetailProductsSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import SeasonalDecorations, { SeasonalBanner } from './components/SeasonalDecorations';
import SaleSpotlightBanner, { SaleHighlightStrip } from './components/SaleSpotlightBanner';
import { CartProvider, useCart } from './context/CartContext';
import { useCatalogData } from './hooks/useCatalogData';
import { getBrandSeoBySlug, updatePageMeta, updateProductSchema } from './lib/seo';

// Route-level code splitting (keeps admin & sub-page bundles off initial mobile load)
const AdminPage = lazy(() => import('./components/AdminPage'));
const CampaignPage = lazy(() => import('./components/CampaignPage'));
const ShopPage = lazy(() => import('./components/ShopPage'));

// Below-the-fold sections (deferred so above-the-fold paints fast on mobile)
const AcademySection = lazy(() => import('./components/AcademySection'));
const BeforeAfterGallery = lazy(() => import('./components/BeforeAfterGallery'));
const Reviews = lazy(() => import('./components/Reviews'));
const BookingSection = lazy(() => import('./components/BookingSection'));
const ContactMap = lazy(() => import('./components/ContactMap'));
const FaqSection = lazy(() => import('./components/FaqSection'));

// Modals & drawers (downloaded only when opened)
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const DemoClassModal = lazy(() => import('./components/DemoClassModal'));
const PrivacyLegalModal = lazy(() => import('./components/PrivacyLegalModal'));

function RouteLoader() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
        <span className="text-xs uppercase tracking-[0.2em] text-gold-300 font-semibold">
          Loading Belezia...
        </span>
      </div>
    </div>
  );
}

function LazyCartDrawer({ onOrderPlaced }) {
  const { isDrawerOpen } = useCart();
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (isDrawerOpen) setHasOpened(true);
  }, [isDrawerOpen]);

  if (!isDrawerOpen && !hasOpened) return null;

  return (
    <Suspense fallback={null}>
      <CartDrawer onOrderPlaced={onOrderPlaced} />
    </Suspense>
  );
}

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
  if (lower.startsWith('/shop/')) {
    const brandSlug = lower.replace('/shop/', '').split('/')[0];
    return { view: 'shop', initialTab: null, slug: brandSlug || null };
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

  // Inject live Schema.org Product + Offer JSON-LD for Google Rich Results
  useEffect(() => {
    if (route.view !== 'admin') {
      updateProductSchema(products);
    }
  }, [products, route.view]);

  useEffect(() => {
    if (route.view === 'admin') {
      updatePageMeta({
        title:
          route.initialTab === 'products'
            ? 'Inventory Admin | Belezia Salon'
            : 'Admin Portal | Belezia Salon',
        description: 'Belezia Salon Admin Portal',
        canonicalPath: route.initialTab === 'products' ? '/admin/products' : '/admin',
      });
    } else if (route.view === 'shop') {
      const brandSeo = getBrandSeoBySlug(route.slug);
      if (brandSeo) {
        updatePageMeta({
          title: brandSeo.title,
          description: brandSeo.description,
          canonicalPath: `/shop/${brandSeo.slug}`,
        });
      } else {
        updatePageMeta({
          title: "Retail Products Shop | 72 Hair, L'Oréal, Kanpeki, Ozone & Godrej | Belezia Salon Delhi",
          description:
            "Shop 100% original salon retail products in Laxmi Nagar, East Delhi — 72 Hair Shampoo/Mask/Conditioner/Serum, L'Oréal Professionnel, Godrej Keracare, Krone, Kanpeki, Ozone & Lotus Water Burst. Store pickup only, pay at salon.",
          canonicalPath: '/shop',
        });
      }
    } else if (route.view === 'campaign') {
      const match = campaigns.find((c) => c.slug === route.slug);
      updatePageMeta({
        title: match ? `${match.title} | Belezia Salon` : 'Campaign | Belezia Salon',
        description: match?.description || match?.subtitle || 'Special offer at Belezia Salon, Laxmi Nagar, Delhi.',
        canonicalPath: `/campaign/${route.slug}`,
      });
    } else {
      updatePageMeta({
        title: "Belezia Salon | Luxury Salon & 72 Hair, L'Oréal, Kanpeki Products in Laxmi Nagar, Delhi",
        description:
          "11+ Years of Excellence in Laxmi Nagar, Delhi. Luxury hair, skin & bridal services plus 100% original retail products: 72 Hair (Shampoo, Mask, Conditioner, Serum), L'Oréal Professionnel, Godrej Keracare, Krone, Kanpeki, Ozone & Lotus Water Burst.",
        canonicalPath: '/',
      });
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
        <Suspense fallback={<RouteLoader />}>
          <AdminPage
            initialTab={route.initialTab || 'services'}
            onNavigateHome={() => navigate('/')}
            onNavigateCampaign={(slug) => navigate(`/campaign/${slug}`)}
            onCatalogUpdated={refresh}
          />
        </Suspense>
      ) : route.view === 'shop' ? (
        <>
          <SeasonalDecorations settings={siteSettings} particleCount={10} />
          <Suspense fallback={<RouteLoader />}>
            <ShopPage
              products={products}
              initialBrandSlug={route.slug}
              onNavigateHome={() => navigate('/')}
            />
          </Suspense>
        </>
      ) : route.view === 'campaign' ? (
        <>
          <SeasonalDecorations settings={siteSettings} particleCount={10} />
          <Suspense fallback={<RouteLoader />}>
            <CampaignPage
              campaign={campaigns.find((c) => c.slug === route.slug) || null}
              loading={loading}
              onNavigateHome={() => navigate('/')}
            />
          </Suspense>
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
              onOpenShopSale={() => navigate('/shop')}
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
            <Suspense fallback={<div className="min-h-[200px]" />}>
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
            </Suspense>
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

          {/* Universal Booking Modal (lazy-loaded on open) */}
          {isBookingModalOpen && (
            <Suspense fallback={null}>
              <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                initialService={selectedService}
                categories={categories}
                services={services}
                packages={packages}
              />
            </Suspense>
          )}

          {/* Academy Free Demo Class Modal (lazy-loaded on open) */}
          {isDemoModalOpen && (
            <Suspense fallback={null}>
              <DemoClassModal
                isOpen={isDemoModalOpen}
                onClose={() => setIsDemoModalOpen(false)}
              />
            </Suspense>
          )}

          {/* Corporate Legal Entity & Privacy Modal (lazy-loaded on open) */}
          {isLegalModalOpen && (
            <Suspense fallback={null}>
              <PrivacyLegalModal
                isOpen={isLegalModalOpen}
                onClose={() => setIsLegalModalOpen(false)}
              />
            </Suspense>
          )}

          {/* Landing Retail Sale Spotlight Popup (shows once per session when sale items exist) */}
          <SaleSpotlightBanner
            products={products}
            onOpenShopSale={() => navigate('/shop')}
          />
        </div>
      )}

      {/* Global Slide-Over Pickup Cart Drawer (lazy-loaded on first open) */}
      <LazyCartDrawer onOrderPlaced={refresh} />
    </CartProvider>
  );
}

export default function App() {
  return <AppContent />;
}
