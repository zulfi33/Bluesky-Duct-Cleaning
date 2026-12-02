import { useState } from 'react';
import { ArrowRight, ClipboardCheck, ShieldCheck, Wrench } from 'lucide-react';
import {
  INSTALLATION_SERVICES,
  type InstallationServiceItem,
} from '../data/services';

interface InstallationServicesSectionProps {
  onRequestInstallationEstimate: (serviceOption: string) => void;
}

export function InstallationServicesSection({
  onRequestInstallationEstimate,
}: InstallationServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="installation"
      aria-labelledby="installation-heading"
      className="py-7 bg-[#F0F6FF] md:py-14 md:bg-[#071426] md:border-b md:border-[#203B59] motion-safe:animate-[sectionFadeUp_360ms_ease-out]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Kicker, Heading & Description */}
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 md:mb-10">
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#0057FF] md:text-[#35B9F5] mb-1.5 md:mb-2">
            PROFESSIONAL INSTALLATION SERVICES
          </p>

          <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-2 md:mb-3">
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2
              id="installation-heading"
              className="text-[24px] md:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] [text-wrap:balance] leading-tight"
            >
              Installation Services &amp;{' '}
              <span className="text-[#0057FF] md:text-[#35B9F5]">Estimates</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>

          <p className="text-sm md:text-base font-medium leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
            Every property is different. Our installation pricing is based on your
            property&apos;s specific requirements, materials, accessibility, and
            installation scope.
          </p>
        </div>

        {/* 3 Installation Service Cards (Single Column Mobile / 3-Column Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {INSTALLATION_SERVICES.map((service: InstallationServiceItem) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-[22px] md:rounded-2xl overflow-hidden transition-transform duration-200 md:hover:-translate-y-0.5 p-3.5 md:p-0 bg-white border border-[#DCE8F8] shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:bg-[#102944] md:border md:border-[#203B59] md:shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
            >
              {/* Installation Photography */}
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
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EAF2FF] to-[#DCE8F8] md:from-[#0B1E35] md:to-[#102944] p-6 text-center">
                    <Wrench
                      className="h-7 w-7 text-[#0057FF] md:text-[#35B9F5]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-[#071426] md:text-[#F4F8FC]">
                      {service.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102944]/80 via-transparent to-transparent"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col pt-3.5 px-0.5 pb-0.5 md:p-5">
                <h3 className="text-[19px] md:text-lg font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] leading-snug">
                  {service.title}
                </h3>

                {/* On-Site Estimate Pricing Label (no fixed/starting/discount prices) */}
                <div className="mt-2 md:mt-2.5 pb-2.5 md:pb-3 border-b border-[#DCE8F8] md:border-[#203B59] flex items-center gap-2">
                  <ClipboardCheck
                    className="h-4 w-4 shrink-0 text-[#0057FF] md:text-[#35B9F5]"
                    aria-hidden="true"
                  />
                  <span className="text-base md:text-[17px] font-extrabold tracking-tight text-[#0057FF] md:text-[#35B9F5]">
                    {service.pricingLabel}
                  </span>
                </div>

                <p className="mt-2.5 md:mt-3 text-[13.5px] md:text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC] flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-4 md:mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestInstallationEstimate(service.defaultServiceOption)
                    }
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all whitespace-nowrap cursor-pointer bg-gradient-to-r from-[#0057FF] to-[#0038D9] text-white shadow-[0_8px_20px_rgba(0,87,255,0.28)] md:bg-none md:bg-[#147DEB] md:text-[#F4F8FC] md:hover:bg-[#106BC8] md:shadow-[0_6px_18px_rgba(20,125,235,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
                  >
                    <span>Request Estimate</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Prominent On-Site Pricing Disclosure Panel */}
        <div className="mt-6 md:mt-8 rounded-[22px] md:rounded-2xl bg-white border border-[#DCE8F8] md:bg-gradient-to-r md:from-[#102944] md:via-[#133356] md:to-[#102944] md:border-[#35B9F5]/45 p-5 sm:p-6 md:p-7 shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:shadow-[0_12px_32px_rgba(0,0,0,0.28)]">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-2xl md:rounded-xl bg-[#EAF2FF] text-[#0057FF] md:bg-[#147DEB]/20 md:border md:border-[#35B9F5]/40 md:text-[#35B9F5]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
                Transparent On-Site Pricing
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
                Installation estimates are provided on the spot following an on-site
                inspection. Our technician will assess your property&apos;s
                requirements and explain the recommended installation work and pricing
                before proceeding. No installation work begins without your approval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
