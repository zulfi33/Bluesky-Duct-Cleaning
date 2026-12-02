import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, HelpCircle, Home, LayoutGrid } from 'lucide-react';
import type { PageRoute } from './Header';

export type MobileNavSection = 'top' | 'services' | 'booking' | 'help-center';

interface FloatingBottomNavProps {
  currentPage: PageRoute;
  hiddenByModal?: boolean;
  onNavigateSection: (sectionId: MobileNavSection) => void;
  onOpenBookingModal: () => void;
}

export function FloatingBottomNav({
  currentPage,
  hiddenByModal = false,
  onNavigateSection,
  onOpenBookingModal,
}: FloatingBottomNavProps) {
  const [activeSection, setActiveSection] = useState<MobileNavSection>('top');
  const [inputFocused, setInputFocused] = useState(false);
  const [viewportKeyboardOpen, setViewportKeyboardOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navRootRef = useRef<HTMLElement | null>(null);
  const navBarRef = useRef<HTMLDivElement | null>(null);
  const bookButtonRef = useRef<HTMLButtonElement | null>(null);

  const isNavHidden = inputFocused || viewportKeyboardOpen || hiddenByModal;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Measure only the intrinsic visual height of the nav bar (including raised Book Now button)
  // so FloatingInstagramButton stays consistently 12px above the nav's highest visible edge.
  useEffect(() => {
    if (!mounted) return;

    const updateNavHeight = () => {
      const barEl = navBarRef.current;
      if (!barEl) return;

      const barRect = barEl.getBoundingClientRect();
      if (barRect.height > 0) {
        const bookRect = bookButtonRef.current?.getBoundingClientRect();
        const topMost = bookRect ? Math.min(barRect.top, bookRect.top) : barRect.top;
        const visualHeight = Math.max(60, Math.ceil(barRect.bottom - topMost));
        document.documentElement.style.setProperty(
          '--mobile-bottom-nav-height',
          `${visualHeight}px`
        );
      }
    };

    updateNavHeight();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateNavHeight)
        : null;
    if (resizeObserver && navBarRef.current) {
      resizeObserver.observe(navBarRef.current);
      if (bookButtonRef.current) {
        resizeObserver.observe(bookButtonRef.current);
      }
    }

    window.addEventListener('resize', updateNavHeight);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateNavHeight);
    };
  }, [mounted]);

  useEffect(() => {
    if (currentPage !== 'home') {
      return;
    }

    const sectionIds: MobileNavSection[] = ['top', 'services', 'booking', 'help-center'];
    const visibilityMap = new Map<MobileNavSection, number>();

    const updateActive = () => {
      if (window.scrollY < 120) {
        setActiveSection('top');
        return;
      }

      let bestSection: MobileNavSection = 'top';
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibilityMap.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestSection = id;
        }
      }

      if (bestRatio > 0) {
        setActiveSection(bestSection);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as MobileNavSection;
          visibilityMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        updateActive();
      },
      {
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    const handleScrollTop = () => {
      if (window.scrollY < 120) {
        setActiveSection('top');
      }
    };

    window.addEventListener('scroll', handleScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [currentPage]);

  useEffect(() => {
    const isEditableTarget = (el: HTMLElement | null) =>
      Boolean(
        el &&
          (el.tagName === 'INPUT' ||
            el.tagName === 'TEXTAREA' ||
            el.tagName === 'SELECT' ||
            el.isContentEditable)
      );

    const handleFocusIn = (e: FocusEvent) => {
      if (isEditableTarget(e.target as HTMLElement | null)) {
        setInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        if (!isEditableTarget(document.activeElement as HTMLElement | null)) {
          setInputFocused(false);
        }
      }, 60);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const handleViewportResize = () => {
      const isCompact = window.innerWidth < 768;
      const active = document.activeElement as HTMLElement | null;
      const hasEditableFocus = Boolean(
        active &&
          (active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.tagName === 'SELECT' ||
            active.isContentEditable)
      );
      setViewportKeyboardOpen(
        isCompact && hasEditableFocus && vv.height < window.innerHeight * 0.8
      );
    };

    vv.addEventListener('resize', handleViewportResize);
    return () => vv.removeEventListener('resize', handleViewportResize);
  }, []);

  const handleTap = (section: MobileNavSection) => {
    setActiveSection(section);
    onNavigateSection(section);
  };

  if (!mounted) {
    return null;
  }

  const isHomeActive = currentPage === 'home' && activeSection === 'top';
  const isServicesActive = currentPage === 'home' && activeSection === 'services';
  const isBookingActive =
    hiddenByModal || (currentPage === 'home' && activeSection === 'booking');
  const isHelpActive = currentPage === 'home' && activeSection === 'help-center';

  return createPortal(
    <nav
      ref={navRootRef}
      aria-label="Mobile Bottom Navigation"
      aria-hidden={isNavHidden}
      className={`md:hidden floating-bottom-nav z-[9999] overflow-visible pointer-events-none transition-opacity duration-200 ${
        isNavHidden ? 'opacity-0 invisible' : 'opacity-100 visible'
      }`}
    >
      <div
        ref={navBarRef}
        className="pointer-events-auto mx-auto max-w-md rounded-[26px] bg-white/95 backdrop-blur-lg border border-[#DCE8F8] shadow-[0_12px_34px_rgba(7,20,38,0.18)] px-1.5 sm:px-2 py-1.5 grid grid-cols-4 items-center gap-1 overflow-visible"
      >
        {/* Home */}
        <button
          type="button"
          onClick={() => handleTap('top')}
          tabIndex={isNavHidden ? -1 : 0}
          aria-current={isHomeActive ? 'page' : undefined}
          className={`min-h-[48px] rounded-2xl flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
            isHomeActive
              ? 'text-[#0057FF]'
              : 'text-[#64748B] hover:text-[#071426]'
          }`}
        >
          <Home className="h-5 w-5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
          <span>Home</span>
        </button>

        {/* Services */}
        <button
          type="button"
          onClick={() => handleTap('services')}
          tabIndex={isNavHidden ? -1 : 0}
          aria-current={isServicesActive ? 'page' : undefined}
          className={`min-h-[48px] rounded-2xl flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
            isServicesActive
              ? 'text-[#0057FF]'
              : 'text-[#64748B] hover:text-[#071426]'
          }`}
        >
          <LayoutGrid className="h-5 w-5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
          <span>Services</span>
        </button>

        {/* Book Now (Raised Electric Blue Pill Button -> Opens Global Booking Popup) */}
        <button
          ref={bookButtonRef}
          type="button"
          onClick={onOpenBookingModal}
          tabIndex={isNavHidden ? -1 : 0}
          className={`-mt-4 min-h-[56px] rounded-[20px] bg-gradient-to-b from-[#0057FF] to-[#0038D9] text-white shadow-[0_10px_24px_rgba(0,87,255,0.42)] border-2 border-white flex flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10.5px] sm:text-[11px] font-extrabold active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
            isBookingActive ? 'ring-2 ring-[#00B4FF]/60' : ''
          }`}
        >
          <Calendar className="h-5 w-5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
          <span className="whitespace-nowrap">Book Now</span>
        </button>

        {/* Help */}
        <button
          type="button"
          onClick={() => handleTap('help-center')}
          tabIndex={isNavHidden ? -1 : 0}
          aria-current={isHelpActive ? 'page' : undefined}
          className={`min-h-[48px] rounded-2xl flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] ${
            isHelpActive
              ? 'text-[#0057FF]'
              : 'text-[#64748B] hover:text-[#071426]'
          }`}
        >
          <HelpCircle className="h-5 w-5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
          <span>Help</span>
        </button>
      </div>
    </nav>,
    document.body
  );
}
