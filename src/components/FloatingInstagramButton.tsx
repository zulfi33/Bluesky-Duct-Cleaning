import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Instagram } from 'lucide-react';
import { INSTAGRAM_CHAT_URL } from '../data/contact';

interface FloatingInstagramButtonProps {
  hiddenByModal?: boolean;
}

export function FloatingInstagramButton({
  hiddenByModal = false,
}: FloatingInstagramButtonProps) {
  const [inputFocused, setInputFocused] = useState(false);
  const [viewportKeyboardOpen, setViewportKeyboardOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        setInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (
          !active ||
          (active.tagName !== 'INPUT' &&
            active.tagName !== 'TEXTAREA' &&
            active.tagName !== 'SELECT')
        ) {
          setInputFocused(false);
        }
      }, 60);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const handleViewportResize = () => {
      const isCompactViewport = window.innerWidth < 768;
      const active = document.activeElement as HTMLElement | null;
      const hasEditableFocus = Boolean(
        active &&
          (active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.tagName === 'SELECT' ||
            active.isContentEditable)
      );
      setViewportKeyboardOpen(
        isCompactViewport && hasEditableFocus && vv.height < window.innerHeight * 0.8
      );
    };

    vv.addEventListener('resize', handleViewportResize);
    return () => vv.removeEventListener('resize', handleViewportResize);
  }, []);

  if (!mounted) {
    return null;
  }

  const isHidden = hiddenByModal || inputFocused || viewportKeyboardOpen;

  return createPortal(
    <div
      aria-hidden={isHidden}
      className={`floating-instagram-btn z-[9998] md:z-40 transition-opacity duration-200 ${
        isHidden
          ? 'opacity-0 pointer-events-none invisible'
          : 'opacity-100 visible'
      }`}
    >
      <div className="group relative flex items-center">
        {/* Desktop Hover Tooltip (Dark Luxury) */}
        <span
          role="tooltip"
          className="hidden md:block pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 rounded-xl bg-[#0B1E35] border border-[#203B59] px-3 py-1.5 text-xs font-bold text-[#F4F8FC] shadow-[0_10px_26px_rgba(0,0,0,0.45)] whitespace-nowrap"
        >
          Chat on Instagram
        </span>

        {/* Occasional Gentle Pulse Ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E1306C]/70 motion-safe:animate-[instagramGentlePulse_9s_ease-out_infinite] motion-reduce:hidden"
        />

        {/* Circular Instagram Floating Button */}
        <a
          href={INSTAGRAM_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isHidden ? -1 : 0}
          aria-label="Contact us on Instagram"
          className="relative flex h-[48px] w-[48px] md:h-[60px] md:w-[60px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#833AB4_0%,#E1306C_50%,#F77737_100%)] text-white shadow-[0_10px_26px_rgba(225,48,108,0.36)] md:shadow-[0_14px_34px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.14)] transition-transform duration-200 hover:scale-[1.06] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F6FF] md:focus-visible:ring-offset-[#071426]"
        >
          <Instagram
            className="h-[22px] w-[22px] md:h-7 md:w-7 text-white"
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </a>
      </div>
    </div>,
    document.body
  );
}
