import { CalendarCheck, Home, ShieldCheck, Users } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Professional Service',
    icon: ShieldCheck,
  },
  {
    title: 'Customer-Focused Approach',
    icon: Users,
  },
  {
    title: 'Reliable Scheduling',
    icon: CalendarCheck,
  },
  {
    title: 'Residential Cleaning & Installation Services',
    icon: Home,
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-bluesky"
      className="py-7 bg-[#F0F6FF] md:py-12 md:bg-[#071426] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            MOBILE 2x2 BENTO GRID (< 768px) — Electric Blue & White
            ============================================================ */}
        <div className="md:hidden">
          <div className="text-center mb-5">
            <h2 className="text-[24px] font-extrabold tracking-tight text-[#071426]">
              Why Choose BlueSky?
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#64748B]">
              Reliable, professional, and customer-focused cleaning &amp; installation services you can trust.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-[20px] bg-white border border-[#DCE8F8] px-3.5 py-5 shadow-[0_10px_24px_rgba(7,20,38,0.05)] flex flex-col items-center justify-center text-center gap-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#0057FF]">
                    <Icon
                      className="h-7 w-7"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[13px] font-extrabold leading-snug text-[#071426] max-w-[20ch]">
                    {benefit.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            TABLET & DESKTOP (md+ >= 768px) — Dark Luxury Unchanged
            ============================================================ */}
        <div className="hidden md:block rounded-2xl sm:rounded-3xl bg-[#0B1E35] border border-[#203B59] px-5 py-8 sm:px-8 sm:py-10 shadow-[0_14px_38px_rgba(0,0,0,0.35)]">
          {/* Heading */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-7 sm:mb-8">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F8FC] text-center">
              Why Choose <span className="text-[#35B9F5]">BlueSky?</span>
            </h2>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>

          {/* 4 Features with crisp hairline dividers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#203B59]">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className={`flex flex-col items-center text-center px-3 py-5 sm:px-5 sm:py-4 ${
                    index % 2 === 1 ? 'border-l border-[#203B59] lg:border-l-0' : ''
                  } ${index < 2 ? 'border-t-0' : ''}`}
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#102944] border border-[#203B59] shadow-sm">
                    <Icon
                      className="h-6 w-6 text-[#35B9F5]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm sm:text-base font-semibold leading-snug tracking-wide text-[#F4F8FC] max-w-[22ch]">
                    {benefit.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
