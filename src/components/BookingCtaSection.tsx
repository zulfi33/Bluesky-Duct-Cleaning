import { ArrowRight, Calendar, SearchCheck, ShieldCheck } from 'lucide-react';
import { FREE_INSPECTION_OPTION, SERVICES } from '../data/services';

interface BookingCtaSectionProps {
  onOpenGeneralBooking: () => void;
  onSelectServiceForBooking: (serviceOption: string) => void;
}

export function BookingCtaSection({
  onOpenGeneralBooking,
  onSelectServiceForBooking,
}: BookingCtaSectionProps) {
  return (
    <section
      id="booking"
      className="py-8 bg-[#F0F6FF] md:py-14 md:bg-[#071426] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Booking CTA Card */}
        <div className="rounded-[24px] md:rounded-3xl bg-white border border-[#DCE8F8] md:bg-gradient-to-br md:from-[#0B1E35] md:via-[#102944] md:to-[#0B1E35] md:border-[#203B59] p-5 sm:p-8 shadow-[0_12px_32px_rgba(7,20,38,0.06)] md:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy & Primary CTAs */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl md:rounded-xl bg-[#EAF2FF] text-[#0057FF] md:bg-[#147DEB]/20 md:border md:border-[#35B9F5]/40 md:text-[#35B9F5]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-[22px] sm:text-3xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] leading-tight">
                  Ready to Schedule Your{' '}
                  <span className="text-[#0057FF] md:text-[#35B9F5]">
                    Service or Free Inspection?
                  </span>
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC] max-w-2xl">
                Choose a listed cleaning package or request a free initial visual
                inspection for your HVAC, dryer vent, or chimney cleaning &amp;
                installation needs. Visual inspections are free; listed rates apply to
                standard cleaning services.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenGeneralBooking}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full md:rounded-xl bg-gradient-to-r from-[#0057FF] to-[#0038D9] md:from-[#147DEB] md:to-[#2495F5] px-6 py-3 text-sm sm:text-base font-extrabold text-white md:text-[#F4F8FC] shadow-[0_10px_24px_rgba(0,87,255,0.28)] md:shadow-[0_10px_28px_rgba(20,125,235,0.38)] hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
                >
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book Your Service</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(FREE_INSPECTION_OPTION)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full md:rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] text-[#071426] md:bg-[#071426] md:border-[#35B9F5]/60 md:text-[#F4F8FC] px-6 py-3 text-sm sm:text-base font-bold hover:border-[#0057FF] md:hover:bg-[#147DEB]/20 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
                >
                  <SearchCheck
                    className="h-4 w-4 shrink-0 text-[#0057FF] md:text-[#35B9F5]"
                    aria-hidden="true"
                  />
                  <span>Schedule Free Inspection</span>
                </button>
              </div>
            </div>

            {/* Right Quick-Select Service Launchers */}
            <div className="lg:col-span-5 rounded-2xl bg-[#F0F6FF] border border-[#DCE8F8] md:bg-[#071426]/75 md:border-[#203B59] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2 pb-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] md:text-[#A9B9CC]">
                  Quick Book by Service
                </span>
                <ShieldCheck
                  className="h-4 w-4 text-[#0057FF] md:text-[#35B9F5]"
                  aria-hidden="true"
                />
              </div>

              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.serviceOption)}
                  className="w-full min-h-[44px] rounded-xl bg-white border border-[#DCE8F8] md:bg-[#102944] md:border-[#203B59] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:border-[#0057FF] md:hover:border-[#35B9F5] transition-colors cursor-pointer group"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#071426] md:text-[#F4F8FC] truncate">
                    {service.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 shrink-0 tabular-nums">
                    <span className="text-sm font-extrabold text-[#0057FF] md:text-[#35B9F5]">
                      {service.promoPrice}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#64748B] md:text-[#A9B9CC] group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
