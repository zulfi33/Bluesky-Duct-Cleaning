import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Info, Star, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';

interface ServicesPricingSectionProps {
  onSelectServiceForQuote: (serviceOption: string) => void;
  onScopeModalChange?: (isOpen: boolean) => void;
}

export function ServicesPricingSection({
  onSelectServiceForQuote,
  onScopeModalChange,
}: ServicesPricingSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    onScopeModalChange?.(Boolean(activeService));
  }, [activeService, onScopeModalChange]);

  const handleBookService = (serviceOption: string) => {
    if (activeService) {
      setActiveService(null);
      window.requestAnimationFrame(() => {
        onSelectServiceForQuote(serviceOption);
      });
      return;
    }
    onSelectServiceForQuote(serviceOption);
  };

  return (
    <section
      id="services"
      className="py-6 bg-[#F0F6FF] md:py-14 md:bg-[#071426] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 md:mb-10">
          <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-1.5 md:mb-2">
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2 className="text-[24px] md:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
              Our Services &amp;{' '}
              <span className="text-[#071426] md:text-[#35B9F5]">Pricing</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>
          <p className="text-sm md:text-base font-medium text-[#64748B] md:text-[#A9B9CC]">
            <span className="md:hidden">
              Professional Cleaning &amp; Installation Services for a cleaner, safer, and more comfortable home.
            </span>
            <span className="hidden md:inline">
              Transparent residential cleaning pricing across Air Duct, Dryer Vent, Chimney, and Bundle packages—alongside tailored installation services
            </span>
          </p>
        </div>

        {/* 4 Service & Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`group flex flex-col rounded-[22px] md:rounded-2xl overflow-hidden transition-transform duration-200 md:hover:-translate-y-0.5 p-3.5 md:p-0 ${
                service.isSpecialBundle
                  ? 'bg-white border border-[#DCE8F8] shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:bg-gradient-to-b md:from-[#13355A] md:to-[#102944] md:border-2 md:border-[#35B9F5] md:shadow-[0_16px_40px_rgba(20,125,235,0.28)]'
                  : 'bg-white border border-[#DCE8F8] shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:bg-[#102944] md:border md:border-[#203B59] md:shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
              }`}
            >
              {/* Service Photography + Discount Label */}
              <div className="relative aspect-[16/9] md:aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-none bg-[#DCE8F8] md:bg-[#0B1E35]">
                {!failedImages[service.id] ? (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#DCE8F8] md:bg-[#0B1E35] p-6 text-center">
                    <span className="text-sm font-bold text-[#071426] md:text-[#F4F8FC]">
                      {service.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102944]/85 via-transparent to-transparent"
                />

                {service.discountLabel && (
                  <span
                    className={`absolute top-2.5 right-2.5 md:top-3 md:left-3 md:right-auto inline-flex items-center gap-1 rounded-full md:rounded-lg px-3 py-1 md:px-2.5 text-xs font-extrabold tracking-wide shadow-md ${
                      service.isSpecialBundle
                        ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white md:bg-none md:bg-[#35B9F5] md:text-[#071426]'
                        : 'bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white md:bg-none md:bg-[#147DEB] md:text-[#F4F8FC]'
                    }`}
                  >
                    {service.isSpecialBundle && (
                      <Star
                        className="hidden md:inline-block h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    )}
                    <span>{service.discountLabel}</span>
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col pt-3.5 px-0.5 pb-0.5 md:p-5">
                <h3 className="text-[19px] md:text-lg font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] leading-snug">
                  {service.title}
                </h3>

                {/* Exact Pricing Display: Mobile shows strikethrough first then #0057FF; md+ shows promo first then strikethrough */}
                <div className="mt-1.5 md:mt-3 pb-2.5 md:pb-3 md:border-b md:border-[#203B59] flex items-baseline gap-2.5 tabular-nums">
                  <span className="order-2 md:order-1 text-[28px] md:text-3xl font-extrabold tracking-tight text-[#0057FF] md:text-[#35B9F5] leading-none">
                    {service.promoPrice}
                  </span>
                  {service.originalPrice && (
                    <span className="order-1 md:order-2 text-lg md:text-base font-bold md:font-semibold text-[#64748B] md:text-[#A9B9CC]/75 line-through">
                      {service.originalPrice}
                    </span>
                  )}
                </div>

                <p className="mt-1 md:mt-3 text-[13px] md:text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC] flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-4 md:mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleBookService(service.serviceOption)}
                    className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5] ${
                      service.isSpecialBundle
                        ? 'bg-gradient-to-r from-[#0057FF] to-[#0038D9] text-white shadow-[0_8px_20px_rgba(0,87,255,0.28)] md:bg-none md:bg-[#35B9F5] md:text-[#071426] md:hover:bg-[#5CC8F7] md:shadow-[0_6px_20px_rgba(53,185,245,0.28)]'
                        : 'bg-gradient-to-r from-[#0057FF] to-[#0038D9] text-white shadow-[0_8px_20px_rgba(0,87,255,0.28)] md:bg-none md:bg-[#147DEB] md:text-[#F4F8FC] md:hover:bg-[#106BC8] md:shadow-[0_6px_18px_rgba(20,125,235,0.28)]'
                    }`}
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="w-full min-h-[42px] md:min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] text-[#071426] md:bg-[#0B1E35] md:border-[#203B59] px-4 py-2 text-[13px] md:text-xs font-bold md:font-semibold md:text-[#A9B9CC] hover:border-[#0057FF]/50 md:hover:text-[#F4F8FC] md:hover:border-[#35B9F5]/60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Info className="hidden md:inline-block h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>View Service Scope</span>
                    <ChevronDown className="md:hidden h-4 w-4 shrink-0 text-[#0057FF]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Service Scope Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-[#071426]/80 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white text-[#071426] border-[#DCE8F8] md:bg-[#102944] md:text-[#F4F8FC] shadow-2xl border md:border-[#203B59] overflow-hidden max-h-[90dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 w-full bg-[#071426]">
              {!failedImages[activeService.id] && (
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#071426] border border-[#DCE8F8] md:bg-[#071426]/90 md:text-[#F4F8FC] md:border-[#203B59] shadow-md hover:bg-[#0057FF] hover:text-white md:hover:bg-[#147DEB] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  id="service-modal-title"
                  className="text-xl font-extrabold text-[#071426] md:text-[#F4F8FC]"
                >
                  {activeService.title}
                </h3>
                <div className="flex items-baseline gap-2 tabular-nums shrink-0">
                  {activeService.originalPrice && (
                    <span className="text-sm text-[#64748B] md:text-[#A9B9CC] line-through">
                      {activeService.originalPrice}
                    </span>
                  )}
                  <span className="text-2xl font-extrabold text-[#0057FF] md:text-[#35B9F5]">
                    {activeService.promoPrice}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs font-medium text-[#64748B] md:text-[#A9B9CC]">
                {activeService.discountLabel} · {activeService.typicalVisit}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#071426]/85 md:text-[#F4F8FC]/90">
                {activeService.overview}
              </p>

              <div className="mt-5 border-t border-[#DCE8F8] md:border-[#203B59] pt-4">
                <h4 className="text-sm font-bold text-[#071426] md:text-[#F4F8FC] mb-3">
                  What This Service Includes
                </h4>
                <ul className="space-y-2.5">
                  {activeService.scopePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#64748B] md:text-[#A9B9CC]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#0057FF] md:text-[#35B9F5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleBookService(activeService.serviceOption)}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#0038D9] md:bg-none md:bg-[#147DEB] px-5 py-3 text-sm font-bold text-white md:text-[#F4F8FC] shadow-sm md:hover:bg-[#106BC8] transition-colors cursor-pointer"
                >
                  <span>Book This Service ({activeService.promoPrice})</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="min-h-[48px] inline-flex items-center justify-center rounded-xl border border-[#DCE8F8] bg-[#F0F6FF] text-[#071426] md:border-[#203B59] md:bg-[#0B1E35] px-5 py-3 text-sm font-semibold md:text-[#F4F8FC] md:hover:border-[#35B9F5] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
