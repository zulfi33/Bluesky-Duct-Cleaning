import { Instagram, Mail } from 'lucide-react';
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  INSTAGRAM_CHAT_URL,
} from '../data/contact';
import { OFFICIAL_LOGO_SRC, SERVICES } from '../data/services';
import type { PageRoute } from './Header';

interface FooterProps {
  currentPage: PageRoute;
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: PageRoute) => void;
  onSelectService: (serviceOption: string) => void;
  onOpenBooking: () => void;
}

export function Footer({
  currentPage,
  onNavigateSection,
  onNavigatePage,
  onSelectService,
  onOpenBooking,
}: FooterProps) {
  const handleSectionLink = (sectionId: string) => {
    if (currentPage !== 'home') {
      onNavigatePage('home');
      window.setTimeout(() => onNavigateSection(sectionId), 60);
      return;
    }
    onNavigateSection(sectionId);
  };

  return (
    <footer className="bg-[#071426] md:bg-[#0B1E35] text-[#F4F8FC] pt-10 md:pt-12 pb-[calc(176px+env(safe-area-inset-bottom,0px))] md:pb-10 border-t border-[#203B59]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-[#203B59]">
          {/* Official Logo & Description */}
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('top');
              }}
              className="inline-block rounded-xl bg-[#F4F8FC] p-2 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
              aria-label="BlueSky Duct Cleaning Back to Top"
            >
              <img
                src={OFFICIAL_LOGO_SRC}
                alt="BlueSky Duct Cleaning Official Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#A9B9CC] max-w-xs">
              Residential cleaning &amp; installation services for air ducts, dryer
              vents, and chimneys, serving homeowners across the USA.
            </p>
          </div>

          {/* Navigation & Legal */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-[#F4F8FC] border-b border-[#203B59] pb-2 mb-3 inline-block">
              Navigation &amp; Legal
            </h3>
            <ul className="space-y-1.5 text-sm text-[#A9B9CC]">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('top')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('services')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Services &amp; Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('process')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Cleaning Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Book Your Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('reviews')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('terms')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('privacy')}
                  className="hover:text-[#35B9F5] transition-colors inline-flex items-center min-h-[32px] cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-[#F4F8FC] border-b border-[#203B59] pb-2 mb-3 inline-block">
              Services
            </h3>
            <ul className="space-y-1.5 text-sm text-[#A9B9CC]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.serviceOption)}
                    className="hover:text-[#35B9F5] transition-colors inline-flex items-center justify-between gap-3 min-h-[32px] text-left cursor-pointer"
                  >
                    <span>{service.title}</span>
                    <span className="text-xs font-bold text-[#35B9F5] tabular-nums">
                      {service.promoPrice}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Center Links (Instagram + Official Email — No Phone Numbers) */}
          <div className="min-w-0">
            <h3 className="text-sm font-bold tracking-wide text-[#F4F8FC] border-b border-[#203B59] pb-2 mb-3 inline-block">
              Help Center
            </h3>
            <ul className="space-y-3 text-sm text-[#A9B9CC]">
              <li>
                <a
                  href={INSTAGRAM_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#147DEB] px-4 py-2.5 text-sm font-bold text-[#F4F8FC] hover:bg-[#106BC8] transition-colors"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>DM Us on Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_EMAIL_MAILTO}
                  className="inline-flex items-start gap-2 hover:text-[#35B9F5] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#35B9F5] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BUSINESS_EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#A9B9CC]">
          <p>&copy; {new Date().getFullYear()} BlueSky Duct Cleaning. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigatePage('terms')}
              className="hover:text-[#35B9F5] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigatePage('privacy')}
              className="hover:text-[#35B9F5] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
