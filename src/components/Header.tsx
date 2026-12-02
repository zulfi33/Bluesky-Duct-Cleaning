import { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { OFFICIAL_LOGO_SRC } from '../data/services';

export type PageRoute = 'home' | 'reviews' | 'terms' | 'privacy';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: PageRoute) => void;
  onBookNow: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', target: 'top' },
  { label: 'Services', target: 'services' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'Reviews', target: 'reviews' },
  { label: 'Contact', target: 'booking' },
  { label: 'Help Center', target: 'help-center' },
];

export function Header({
  currentPage,
  onNavigateSection,
  onNavigatePage,
  onBookNow,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleItemClick = (target: string) => {
    setMobileMenuOpen(false);
    const resolvedTarget = target === 'pricing' ? 'services' : target;
    if (currentPage !== 'home') {
      onNavigatePage('home');
      window.setTimeout(() => onNavigateSection(resolvedTarget), 60);
      return;
    }
    onNavigateSection(resolvedTarget);
  };

  const handleBookNowClick = () => {
    setMobileMenuOpen(false);
    onBookNow();
  };

  return (
    <header className="hidden md:block sticky top-0 z-40 bg-[#071426]/95 backdrop-blur-md border-b border-[#203B59]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official BlueSky Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleItemClick('top');
          }}
          className="inline-flex items-center shrink-0 rounded-xl bg-[#F4F8FC] px-2 py-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
          aria-label="BlueSky Duct Cleaning Home"
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="BlueSky Duct Cleaning Official Logo"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#F4F8FC]/90"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleItemClick(item.target);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#35B9F5] transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#35B9F5] after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop Book Now + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookNowClick}
            className="hidden lg:inline-flex items-center gap-2 rounded-xl bg-[#147DEB] px-5 py-2.5 text-sm font-bold text-[#F4F8FC] shadow-[0_6px_20px_rgba(20,125,235,0.35)] hover:bg-[#106BC8] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-[#147DEB] text-[#F4F8FC] shadow-sm hover:bg-[#106BC8] active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#203B59] bg-[#0B1E35] shadow-2xl"
        >
          <nav
            aria-label="Mobile Navigation"
            className="px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item.target);
                }}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-semibold text-[#F4F8FC] hover:bg-[#102944] hover:text-[#35B9F5] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#203B59]">
              <button
                type="button"
                onClick={handleBookNowClick}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#147DEB] px-5 py-3 text-base font-bold text-[#F4F8FC] shadow-sm hover:bg-[#106BC8] transition-colors cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Now</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
