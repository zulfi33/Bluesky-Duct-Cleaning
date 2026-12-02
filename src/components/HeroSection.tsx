import { useState } from 'react';
import { ArrowRight, Calendar, Home, ShieldCheck, Tag, Wind } from 'lucide-react';
import {
  HERO_FLAG_BG_SRC,
  HERO_IMAGE_SRC,
  MOBILE_HERO_IMAGE_SRC,
} from '../data/services';

interface HeroSectionProps {
  onViewServicesPricing: () => void;
  onBookService: () => void;
}

const HERO_PILLARS = [
  { label: 'Cleaner Air', icon: Wind },
  { label: 'Safer Home', icon: ShieldCheck },
  { label: 'Better Comfort', icon: Home },
];

export function HeroSection({
  onViewServicesPricing,
  onBookService,
}: HeroSectionProps) {
  const [flagError, setFlagError] = useState(false);
  const [mobileTechError, setMobileTechError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#071426] md:bg-gradient-to-br md:from-[#071426] md:via-[#0B1E35] md:to-[#0D2745] md:border-b md:border-[#203B59]"
    >
      {/* ============================================================
          MOBILE HERO (< 768px) — Electric Blue + Waving Flag Sky
          ============================================================ */}
      <div className="md:hidden relative min-h-[600px] flex flex-col justify-end overflow-hidden bg-gradient-to-b from-[#071426] via-[#0038D9] to-[#071426] px-4 pt-12 pb-6">
        {/* Layer 1: Atmospheric softly waving American flag in upper sky */}
        {!flagError && (
          <img
            src={HERO_FLAG_BG_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setFlagError(true)}
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[58%] w-full object-cover object-left-top opacity-45 motion-safe:animate-[flagSway_14s_ease-in-out_infinite] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.95)_28%,transparent_100%)]"
          />
        )}

        {/* Layer 2: BlueSky-branded HVAC technician anchored right with smooth sky/bottom fade */}
        {!mobileTechError && (
          <img
            src={MOBILE_HERO_IMAGE_SRC}
            alt="BlueSky Duct Cleaning specialist wearing official uniform"
            referrerPolicy="no-referrer"
            onError={() => setMobileTechError(true)}
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[84%] w-full object-cover object-[84%_10%] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.28)_28%,rgba(0,0,0,0.95)_48%,black_100%)]"
          />
        )}

        {/* Subtle top-sky flag continuity blend above technician */}
        {!flagError && (
          <img
            src={HERO_FLAG_BG_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[34%] w-full object-cover object-left-top opacity-25 mix-blend-screen [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.9)_15%,transparent_100%)]"
          />
        )}

        {/* Layer 3: Contrast & Electric-Blue depth scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071426]/90 via-[#071426]/48 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/82 via-[38%] to-transparent"
        />

        {/* Foreground Content */}
        <div className="relative z-10 mt-20">
          <h1 className="max-w-[66%] text-[2.15rem] font-extrabold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_12px_rgba(7,20,38,0.65)] [text-wrap:balance]">
            Breathe Cleaner. Live Better.
          </h1>

          <p className="mt-3 max-w-[68%] text-[14.5px] font-medium leading-snug text-[#F0F6FF]/95 drop-shadow-[0_1px_8px_rgba(7,20,38,0.65)]">
            Professional Air Duct, Dryer Vent &amp; Chimney Cleaning and Installation Services.
          </p>

          {/* Stacked Full-Width Pill Buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onBookService}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-extrabold text-[#071426] shadow-[0_12px_28px_rgba(0,0,0,0.3)] active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
            >
              <span>Book Your Service</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onViewServicesPricing}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1E35]/65 backdrop-blur-md border border-white/25 px-6 py-3 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(0,0,0,0.22)] active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
            >
              <span>View Services &amp; Pricing</span>
            </button>
          </div>

          {/* 3 Compact Feature Cards */}
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="rounded-2xl bg-[#0B1E35]/72 backdrop-blur-md border border-white/15 px-2 py-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
                >
                  <Icon
                    className="h-5 w-5 text-[#00B4FF] shrink-0"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold text-white leading-tight">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ============================================================
          TABLET & DESKTOP HERO (md+ >= 768px) — Dark Luxury Unchanged
          ============================================================ */}
      <div className="hidden md:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#147DEB]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#35B9F5]/10 blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-10 py-8 sm:py-12 lg:py-16">
            {/* Headline & CTA Column */}
            <div className="relative z-10 lg:col-span-6 text-left">
              <h1 className="text-[2.2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[#F4F8FC] [text-wrap:balance]">
                Breathe Cleaner.{' '}
                <span className="relative inline-block text-[#35B9F5]">
                  Live Better.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 16"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#147DEB]"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 11.5C68 3.5 162 2.5 237 9.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#A9B9CC]">
                Professional Air Duct, Dryer Vent &amp; Chimney Cleaning and Installation Services.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onViewServicesPricing}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#147DEB] to-[#2495F5] px-6 py-3 text-sm sm:text-base font-bold text-[#F4F8FC] shadow-[0_10px_28px_rgba(20,125,235,0.4)] hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
                >
                  <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View Services &amp; Pricing</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onBookService}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#102944] border border-[#203B59] px-6 py-3 text-sm sm:text-base font-bold text-[#F4F8FC] hover:border-[#35B9F5] hover:text-[#35B9F5] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35B9F5]"
                >
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book Your Service</span>
                </button>
              </div>
            </div>

            {/* HVAC Technician Image */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#102944] border border-[#203B59] shadow-[0_20px_50px_rgba(0,0,0,0.45)] aspect-[16/10] lg:aspect-[4/3]">
                <img
                  src={HERO_IMAGE_SRC}
                  alt="BlueSky Duct Cleaning HVAC specialist inspecting a residential air duct vent"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071426]/45 via-transparent to-[#35B9F5]/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
