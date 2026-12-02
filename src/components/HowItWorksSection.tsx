import { Calendar, ChevronRight, Home, MessageSquare } from 'lucide-react';

const STEPS = [
  {
    step: 1,
    title: 'Contact Our Team',
    icon: MessageSquare,
  },
  {
    step: 2,
    title: 'Schedule Your Service',
    icon: Calendar,
  },
  {
    step: 3,
    title: 'Enjoy Cleaner Air',
    icon: Home,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-7 bg-[#F0F6FF] md:py-12 md:bg-[#071426] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-5 md:mb-8">
          <span
            aria-hidden="true"
            className="hidden md:block h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
          />
          <h2 className="text-[24px] md:text-3xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] text-left md:text-center">
            How It{' '}
            <span className="text-[#0057FF] md:text-[#35B9F5]">Works</span>
          </h2>
          <span
            aria-hidden="true"
            className="hidden md:block h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
          />
        </div>

        {/* Mobile Clean White Cards (< 768px) */}
        <div className="md:hidden space-y-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-center gap-3.5 rounded-[20px] bg-white border border-[#DCE8F8] px-4 py-3.5 shadow-[0_8px_20px_rgba(7,20,38,0.05)]"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0057FF] text-xs font-extrabold text-white tabular-nums shadow-[0_4px_10px_rgba(0,87,255,0.28)]">
                  {item.step}
                </span>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#0057FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-[15px] font-extrabold text-[#071426] leading-snug">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop Dark Luxury Box (md+ >= 768px) — Unchanged */}
        <div className="hidden md:block rounded-2xl sm:rounded-3xl bg-[#0B1E35] border border-[#203B59] px-4 py-7 sm:px-8 sm:py-9 shadow-[0_12px_32px_rgba(0,0,0,0.3)]">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-5 md:gap-3">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="contents">
                  <div className="relative flex flex-col items-center text-center px-4 py-4 rounded-xl bg-[#102944] md:bg-transparent border border-[#203B59] md:border-0">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#147DEB] text-xs font-extrabold text-[#F4F8FC] shadow-sm mb-3 tabular-nums">
                      {item.step}
                    </span>
                    <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#102944] border border-[#203B59] text-[#35B9F5]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F4F8FC] leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  {idx < STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center text-[#35B9F5]"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
