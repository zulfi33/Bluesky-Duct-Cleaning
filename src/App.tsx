import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingCtaSection } from './components/BookingCtaSection';
import { BookingModal } from './components/BookingModal';
import { CleaningProcessSection } from './components/CleaningProcessSection';
import {
  FloatingBottomNav,
  type MobileNavSection,
} from './components/FloatingBottomNav';
import { FloatingInstagramButton } from './components/FloatingInstagramButton';
import { Footer } from './components/Footer';
import { FreeInspectionBanner } from './components/FreeInspectionBanner';
import { Header, type PageRoute } from './components/Header';
import { HelpCenterSection } from './components/HelpCenterSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { InstallationServicesSection } from './components/InstallationServicesSection';
import { PrivacyPage, TermsPage } from './components/LegalPages';
import { ReviewsPage } from './components/ReviewsPage';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesPricingSection } from './components/ServicesPricingSection';
import { UsaCoverageBanner } from './components/UsaCoverageBanner';
import { WhyChooseSection } from './components/WhyChooseSection';
import { FREE_INSPECTION_OPTION } from './data/services';

const PAGE_METADATA: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'BlueSky Duct Cleaning | Cleaning & Installation Services',
    description:
      'Professional Air Duct, Dryer Vent & Chimney Cleaning and Installation Services across the USA. Schedule a free visual inspection and view listed cleaning rates.',
  },
  reviews: {
    title: 'Customer Reviews | BlueSky Duct Cleaning',
    description:
      'Read display-only sample customer testimonials for BlueSky Duct Cleaning residential cleaning & installation services.',
  },
  terms: {
    title: 'Terms & Conditions | BlueSky Duct Cleaning',
    description:
      'Editable Terms and Conditions covering service inquiries, inspections, pricing, scheduling, and website usage for our cleaning & installation services.',
  },
  privacy: {
    title: 'Privacy Policy | BlueSky Duct Cleaning',
    description:
      'Editable Privacy Policy explaining how contact form information is collected and used for requested cleaning & installation services.',
  },
};

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'page-reviews') return 'reviews';
  if (hash === 'page-terms') return 'terms';
  if (hash === 'page-privacy') return 'privacy';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isServiceScopeModalOpen, setIsServiceScopeModalOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<'general' | 'installation'>('general');
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectionVersion, setSelectionVersion] = useState(0);
  const restoreFocusElRef = useRef<HTMLElement | null>(null);

  const isAnyModalOpen = isBookingModalOpen || isServiceScopeModalOpen;

  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateToPage = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'home') {
      window.history.replaceState(null, '', '#top');
    } else {
      window.history.replaceState(null, '', `#page-${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBookingModal = useCallback(
    (serviceOption?: string, context: 'general' | 'installation' = 'general') => {
      const activeEl = document.activeElement;
      restoreFocusElRef.current =
        activeEl instanceof HTMLElement ? activeEl : null;

      setBookingContext(context);
      if (typeof serviceOption === 'string') {
        setSelectedService(serviceOption);
        setSelectionVersion((prev) => prev + 1);
      }
      setIsBookingModalOpen(true);
    },
    []
  );

  const closeBookingModal = useCallback(() => {
    setIsBookingModalOpen(false);
  }, []);

  const handleMobileNavSection = useCallback(
    (sectionId: MobileNavSection) => {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.history.replaceState(null, '', `#${sectionId}`);
        window.setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        scrollToSection(sectionId);
      }
    },
    [currentPage, scrollToSection]
  );

  return (
    <div className="min-h-dvh overflow-x-clip flex flex-col bg-[#F0F6FF] md:bg-[#071426] text-[#071426] md:text-[#F4F8FC]">
      {/* 1. Header and Navigation (Desktop & Tablet only; hidden < 768px) */}
      <Header
        currentPage={currentPage}
        onNavigateSection={scrollToSection}
        onNavigatePage={navigateToPage}
        onBookNow={() => openBookingModal()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            {/* 2. Hero Section */}
            <HeroSection
              onViewServicesPricing={() => scrollToSection('services')}
              onBookService={() => openBookingModal()}
            />

            {/* 3. Free Inspection Banner */}
            <FreeInspectionBanner
              onScheduleInspection={() => openBookingModal(FREE_INSPECTION_OPTION)}
            />

            {/* 4. Our Services & Pricing */}
            <ServicesPricingSection
              onSelectServiceForQuote={(serviceOption) =>
                openBookingModal(serviceOption)
              }
              onScopeModalChange={setIsServiceScopeModalOpen}
            />

            {/* 5. Our Professional Cleaning Process */}
            <CleaningProcessSection />

            {/* 5b. Installation Services & Estimates */}
            <InstallationServicesSection
              onRequestInstallationEstimate={(serviceOption) =>
                openBookingModal(serviceOption, 'installation')
              }
            />

            {/* 6. Why Choose BlueSky */}
            <WhyChooseSection />

            {/* 7. Customer Reviews */}
            <ReviewsSection onOpenReviewsPage={() => navigateToPage('reviews')} />

            {/* 8. How It Works */}
            <HowItWorksSection />

            {/* 9. USA Service Areas */}
            <UsaCoverageBanner />

            {/* 10. Compact Booking CTA Card (opens Global Booking Modal) */}
            <BookingCtaSection
              onOpenGeneralBooking={() => openBookingModal()}
              onSelectServiceForBooking={(serviceOption) =>
                openBookingModal(serviceOption)
              }
            />

            {/* 11. Help Center */}
            <HelpCenterSection />
          </>
        )}

        {currentPage === 'reviews' && (
          <ReviewsPage
            onBackHome={() => navigateToPage('home')}
            onBookService={() => openBookingModal()}
          />
        )}

        {currentPage === 'terms' && (
          <TermsPage onBackHome={() => navigateToPage('home')} />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPage onBackHome={() => navigateToPage('home')} />
        )}
      </main>

      {/* 12. Footer */}
      <Footer
        currentPage={currentPage}
        onNavigateSection={scrollToSection}
        onNavigatePage={navigateToPage}
        onSelectService={(serviceOption) => openBookingModal(serviceOption)}
        onOpenBooking={() => openBookingModal()}
      />

      {/* Mobile Floating Bottom Navigation (< 768px) */}
      <FloatingBottomNav
        currentPage={currentPage}
        hiddenByModal={isAnyModalOpen}
        onNavigateSection={handleMobileNavSection}
        onOpenBookingModal={() => openBookingModal()}
      />

      {/* Global Floating Instagram Button (All Pages, Mobile & Desktop) */}
      <FloatingInstagramButton hiddenByModal={isAnyModalOpen} />

      {/* Single Reusable Global Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        bookingContext={bookingContext}
        selectedService={selectedService}
        selectionVersion={selectionVersion}
        onServiceChange={setSelectedService}
        onClose={closeBookingModal}
        restoreFocusElRef={restoreFocusElRef}
      />
    </div>
  );
}
