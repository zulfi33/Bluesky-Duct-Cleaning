import { ArrowRight, CalendarCheck, SearchCheck } from 'lucide-react';

interface FreeInspectionBannerProps {
  onScheduleInspection: () => void;
}

export function FreeInspectionBanner({
  onScheduleInspection,
}: FreeInspectionBannerProps) {
  return (
    <section
      id="free-inspection"
      aria-labelledby="free-inspection-heading"
      className="pt-5 pb-3 bg-[#F0F6FF] md:py-8 md:bg-[#0B1E35] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Mobile Electric Blue Card (< 768px) */}
        <div className="md:hidden rounded-[24px] bg-gradient-to-br from-[#0057FF] via-[#004AE6] to-[#0038D9] p-5 text-white shadow-[0_16px_36px_rgba(0,87,255,0.28)]">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 border border-white/20 text-white">
              <SearchCheck className="h-7 w-7" strokeWidth={1.85} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[26px] font-extrabold leading-none tracking-tight text-white">
                FREE
              </p>
              <h2 className="mt-0.5 text-[18px] font-bold leading-snug text-white">
                Visual Inspection
              </h2>
            </div>
          </div>

          <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#E6F0FF]">
            The initial visual inspection is free of charge so you know what your
            system needs before scheduling work. Cleaning &amp; installation services
            are paid services, with standard cleaning rates listed below.
          </p>

          <button
            type="button"
            onClick={onScheduleInspection}
            className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-extrabold text-[#071426] shadow-[0_8px_20px_rgba(0,0,0,0.16)] active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
          >
            <span>Schedule Free Inspection</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Tablet & Desktop Dark Luxury Card (md+ >= 768px) */}
        <div className="hidden md:flex rounded-2xl bg-gradient-to-r from-[#102944] via-[#133356] to-[#102944] border border-[#35B9F5]/45 p-5 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.28)] flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#147DEB]/20 border border-[#35B9F5]/40 text-[#35B9F5]">
              <SearchCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="free-inspection-heading"
                className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#F4F8FC] [text-wrap:balance]"
              >
                Free Inspection for HVAC, Dryer Vent &amp; Chimney Services
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A9B9CC]">
                The initial visual inspection is free of charge so you know what your
                system needs before scheduling work. Cleaning &amp; installation services
                are paid services, with standard cleaning rates listed below.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onScheduleInspection}
            className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#35B9F5] px-6 py-3 text-sm sm:text-base font-extrabold text-[#071426] shadow-[0_8px_22px_rgba(53,185,245,0.3)] hover:bg-[#5CC8F7] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F8FC]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Schedule Free Inspection</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
