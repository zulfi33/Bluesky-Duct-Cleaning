import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Search,
  Settings,
  Wind,
} from 'lucide-react';
import { CLEANING_PROCESSES } from '../data/services';

function ProcessIcon({ id }: { id: string }) {
  switch (id) {
    case 'process-hvac':
      return <Wind className="h-5 w-5 text-[#35B9F5]" aria-hidden="true" />;
    case 'process-dryer':
      return <Flame className="h-5 w-5 text-[#35B9F5]" aria-hidden="true" />;
    default:
      return <ClipboardCheck className="h-5 w-5 text-[#35B9F5]" aria-hidden="true" />;
  }
}

function getMobileStepMeta(stepIndex: number) {
  switch (stepIndex) {
    case 0:
      return Search;
    case 1:
      return Settings;
    case 2:
      return Wind;
    default:
      return CheckCircle2;
  }
}

function getShortTabLabel(id: string): string {
  if (id === 'process-hvac') return 'HVAC / Air Duct';
  if (id === 'process-dryer') return 'Dryer Vent';
  return 'Chimney';
}

export function CleaningProcessSection() {
  const [selectedTab, setSelectedTab] = useState<string>(CLEANING_PROCESSES[0].id);

  const activeProcess =
    CLEANING_PROCESSES.find((p) => p.id === selectedTab) ?? CLEANING_PROCESSES[0];

  return (
    <section
      id="process"
      className="py-7 bg-[#F0F6FF] md:py-14 md:bg-[#0B1E35] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 md:mb-10">
          <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-1.5 md:mb-2">
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2 className="text-[24px] md:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] [text-wrap:balance] leading-tight">
              <span className="md:hidden">Professional Cleaning Process</span>
              <span className="hidden md:inline">
                Our Professional <span className="text-[#35B9F5]">Cleaning Process</span>
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>
          <p className="text-sm md:text-base font-medium text-[#64748B] md:text-[#A9B9CC]">
            Step-by-step workflow for each residential service we provide
          </p>
        </div>

        {/* ============================================================
            MOBILE PROCESS SCREEN (< 768px) — Pill Tabs + Vertical Timeline
            ============================================================ */}
        <div className="md:hidden">
          <div
            role="tablist"
            aria-label="Cleaning process by service"
            className="grid grid-cols-3 gap-1 p-1 rounded-full bg-white border border-[#DCE8F8] shadow-xs"
          >
            {CLEANING_PROCESSES.map((process) => {
              const isActive = process.id === selectedTab;
              return (
                <button
                  key={process.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedTab(process.id)}
                  className={`min-h-[42px] rounded-full px-2 py-2 text-[12px] font-bold transition-all cursor-pointer truncate ${
                    isActive
                      ? 'bg-[#0057FF] text-white shadow-[0_4px_14px_rgba(0,87,255,0.3)]'
                      : 'text-[#071426] hover:text-[#0057FF]'
                  }`}
                >
                  {getShortTabLabel(process.id)}
                </button>
              );
            })}
          </div>

          <div className="mt-5 relative pl-10 space-y-3">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute left-[13px] top-5 bottom-5 w-0.5 bg-[#DCE8F8]"
            />

            {activeProcess.steps.map((step, index) => {
              const StepIcon = getMobileStepMeta(index);
              return (
                <div key={`${activeProcess.id}-${step}`} className="relative">
                  {/* Numbered Circle Badge */}
                  <span className="absolute -left-10 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0057FF] text-xs font-extrabold text-white shadow-[0_4px_10px_rgba(0,87,255,0.3)] ring-4 ring-[#F0F6FF] tabular-nums">
                    {index + 1}
                  </span>

                  {/* White Step Card */}
                  <div className="rounded-2xl bg-white border border-[#DCE8F8] px-4 py-3.5 shadow-[0_8px_20px_rgba(7,20,38,0.05)] flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#0057FF]">
                      <StepIcon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-extrabold text-[#071426] leading-snug">
                        {step}
                      </h3>
                      <p className="text-xs text-[#64748B] truncate">
                        {activeProcess.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            TABLET TAB VIEW (768px - 1023px) — Dark Luxury Unchanged
            ============================================================ */}
        <div className="hidden md:block lg:hidden mb-5">
          <div
            role="tablist"
            aria-label="Cleaning process by service"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#071426] border border-[#203B59]"
          >
            {CLEANING_PROCESSES.map((process) => {
              const isActive = process.id === selectedTab;
              return (
                <button
                  key={process.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedTab(process.id)}
                  className={`min-h-[44px] flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#147DEB] text-[#F4F8FC] shadow-sm'
                      : 'text-[#A9B9CC] hover:text-[#F4F8FC]'
                  }`}
                >
                  <ProcessIcon id={process.id} />
                  <span className="truncate">{process.title}</span>
                </button>
              );
            })}
          </div>

          <article className="mt-4 rounded-2xl bg-[#102944] border border-[#203B59] overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#071426]">
              <img
                src={activeProcess.image}
                alt={activeProcess.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-extrabold text-[#F4F8FC]">
                {activeProcess.title}
              </h3>
              <p className="mt-1 text-sm text-[#A9B9CC]">{activeProcess.subtitle}</p>
              <ol className="mt-4 space-y-3">
                {activeProcess.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl bg-[#0B1E35] border border-[#203B59] px-4 py-3"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#147DEB] text-xs font-extrabold text-[#F4F8FC] tabular-nums">
                      {index + 1}
                    </span>
                    <span className="text-sm font-bold text-[#F4F8FC]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>

        {/* ============================================================
            DESKTOP 3-COLUMN PROCESS CARDS (lg+) — Dark Luxury Unchanged
            ============================================================ */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {CLEANING_PROCESSES.map((process) => (
            <article
              key={process.id}
              className="flex flex-col rounded-2xl bg-[#102944] border border-[#203B59] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071426]">
                <img
                  src={process.image}
                  alt={process.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102944]/85 via-transparent to-transparent"
                />
              </div>

              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1E35] border border-[#203B59]">
                    <ProcessIcon id={process.id} />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#F4F8FC] leading-snug">
                    {process.title}
                  </h3>
                </div>
                <p className="text-xs text-[#A9B9CC] mb-4">{process.subtitle}</p>

                <ol className="space-y-2.5 mt-auto">
                  {process.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 rounded-xl bg-[#0B1E35] border border-[#203B59] px-3.5 py-2.5"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#147DEB] text-xs font-extrabold text-[#F4F8FC] tabular-nums">
                        {index + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#F4F8FC]">{step}</span>
                      <CheckCircle2
                        className="h-4 w-4 text-[#35B9F5]/75 ml-auto shrink-0"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
