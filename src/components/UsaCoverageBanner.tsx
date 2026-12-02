import { useState } from 'react';
import { USA_BANNER_IMAGE_SRC } from '../data/services';

function UsFlagCircleIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="h-10 w-10 rounded-full ring-2 ring-white/85 shadow-md shrink-0"
    >
      <clipPath id="us-flag-circle">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#us-flag-circle)">
        <rect width="36" height="36" fill="#FFFFFF" />
        <rect y="0" width="36" height="2.77" fill="#DC2626" />
        <rect y="5.54" width="36" height="2.77" fill="#DC2626" />
        <rect y="11.08" width="36" height="2.77" fill="#DC2626" />
        <rect y="16.62" width="36" height="2.77" fill="#DC2626" />
        <rect y="22.15" width="36" height="2.77" fill="#DC2626" />
        <rect y="27.69" width="36" height="2.77" fill="#DC2626" />
        <rect y="33.23" width="36" height="2.77" fill="#DC2626" />
        <rect width="17" height="19.38" fill="#0038D9" />
        <circle cx="4.5" cy="4.5" r="1.1" fill="#FFFFFF" />
        <circle cx="8.5" cy="4.5" r="1.1" fill="#FFFFFF" />
        <circle cx="12.5" cy="4.5" r="1.1" fill="#FFFFFF" />
        <circle cx="6.5" cy="8.5" r="1.1" fill="#FFFFFF" />
        <circle cx="10.5" cy="8.5" r="1.1" fill="#FFFFFF" />
        <circle cx="4.5" cy="12.5" r="1.1" fill="#FFFFFF" />
        <circle cx="8.5" cy="12.5" r="1.1" fill="#FFFFFF" />
        <circle cx="12.5" cy="12.5" r="1.1" fill="#FFFFFF" />
        <circle cx="6.5" cy="16" r="1.1" fill="#FFFFFF" />
        <circle cx="10.5" cy="16" r="1.1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function UsaCoverageBanner() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="National Coverage Across the USA"
      className="relative overflow-hidden bg-[#F0F6FF] py-5 md:py-0 md:bg-[#071426] md:border-b md:border-[#203B59]"
    >
      {/* ============================================================
          MOBILE USA COVERAGE CARD (< 768px)
          ============================================================ */}
      <div className="md:hidden px-4">
        <div className="relative overflow-hidden rounded-[24px] min-h-[210px] bg-gradient-to-br from-[#0057FF] via-[#0038D9] to-[#071426] shadow-[0_16px_36px_rgba(0,56,217,0.24)] flex flex-col items-center justify-center text-center px-5 py-8">
          {!imageError && (
            <img
              src={USA_BANNER_IMAGE_SRC}
              alt="American flag and USA city skyline"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover object-bottom opacity-40"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0057FF]/85 via-[#0038D9]/72 to-[#071426]/88"
          />

          <div className="relative z-10 flex flex-col items-center gap-3">
            <UsFlagCircleIcon />
            <h2 className="text-[22px] font-extrabold tracking-tight leading-tight text-white [text-wrap:balance] drop-shadow-xs">
              Serving Customers Across the USA
            </h2>
          </div>
        </div>
      </div>

      {/* ============================================================
          TABLET & DESKTOP BANNER (md+ >= 768px) — Dark Luxury Unchanged
          ============================================================ */}
      <div className="hidden md:flex relative mx-auto max-w-7xl min-h-[190px] sm:min-h-[240px] lg:min-h-[270px] items-center justify-center">
        {!imageError && (
          <img
            src={USA_BANNER_IMAGE_SRC}
            alt="American flag and USA city skyline"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
        )}

        {/* Deep navy contrast scrim for dark-luxury aesthetic */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071426]/90 via-[#0B1E35]/78 to-[#071426]/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071426] to-transparent"
        />

        <div className="relative z-10 px-4 py-10 sm:py-12 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F4F8FC] [text-wrap:balance]">
            Serving Customers{' '}
            <span className="text-[#35B9F5] block sm:inline">Across the USA</span>
          </h2>
          <div className="mt-2.5 flex justify-center" aria-hidden="true">
            <svg viewBox="0 0 220 14" fill="none" className="w-44 sm:w-56 h-3 text-[#147DEB]">
              <path
                d="M4 9.5C64 3 152 2.5 216 8.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
