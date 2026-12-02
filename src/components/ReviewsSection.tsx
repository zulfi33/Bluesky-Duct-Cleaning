import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, type CustomerReviewItem } from '../data/reviews';

interface ReviewsSectionProps {
  onOpenReviewsPage?: () => void;
  showPageHeaderLink?: boolean;
}

export function ReviewCard({ review }: { review: CustomerReviewItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[20px] md:rounded-2xl bg-white border border-[#DCE8F8] md:bg-[#102944] md:border-[#203B59] p-5 sm:p-6 shadow-[0_8px_24px_rgba(7,20,38,0.06)] md:shadow-[0_10px_28px_rgba(0,0,0,0.24)]">
      <div>
        <div
          className="flex items-center gap-1 mb-3 text-[#0057FF] md:text-[#35B9F5]"
          aria-label={`Rated ${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`h-4 w-4 ${
                idx < review.rating
                  ? 'fill-current'
                  : 'text-[#DCE8F8] md:text-[#203B59]'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#071426]/85 md:text-[#F4F8FC]/90">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DCE8F8] md:border-[#203B59] flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-[#071426] md:text-[#F4F8FC]">
          {review.customerName}
        </span>
        <span className="text-[#64748B] md:text-[#A9B9CC] truncate">
          {review.serviceLabel}
        </span>
      </div>
    </article>
  );
}

export function ReviewsSection({
  onOpenReviewsPage,
  showPageHeaderLink = true,
}: ReviewsSectionProps) {
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollToSlide = (idx: number) => {
    setActiveMobileIndex(idx);
    const container = carouselRef.current;
    if (!container) return;
    const targetCard = container.children[idx] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handlePrev = () => {
    const next =
      activeMobileIndex === 0
        ? CUSTOMER_REVIEWS.length - 1
        : activeMobileIndex - 1;
    scrollToSlide(next);
  };

  const handleNext = () => {
    const next =
      activeMobileIndex === CUSTOMER_REVIEWS.length - 1
        ? 0
        : activeMobileIndex + 1;
    scrollToSlide(next);
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeMobileIndex) {
      setActiveMobileIndex(closestIdx);
    }
  };

  return (
    <section
      id="reviews"
      className="py-7 bg-[#F0F6FF] md:py-14 md:bg-[#0B1E35] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 md:mb-10">
          <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-1.5 md:mb-2.5">
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2 className="text-[24px] md:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
              Customer{' '}
              <span className="text-[#0057FF] md:text-[#35B9F5]">Reviews</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#64748B] md:text-[#A9B9CC]">
            Read how homeowners experience our air duct, dryer vent, HVAC, and
            chimney cleaning &amp; installation services.
          </p>
        </div>

        {/* Mobile Swipe Carousel (< md) — Electric Blue Theme */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar -mx-4 px-4"
          >
            {CUSTOMER_REVIEWS.map((item) => (
              <div key={item.id} className="w-[86%] shrink-0 snap-center">
                <ReviewCard review={item} />
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#DCE8F8] text-[#071426] shadow-xs hover:border-[#0057FF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Customer review slides"
            >
              {CUSTOMER_REVIEWS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeMobileIndex}
                  aria-label={`View review ${idx + 1} by ${item.customerName}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeMobileIndex
                      ? 'w-7 bg-[#0057FF]'
                      : 'w-2.5 bg-[#DCE8F8] hover:bg-[#0057FF]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#DCE8F8] text-[#071426] shadow-xs hover:border-[#0057FF] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop 3-Column Grid (md+ >= 768px) — Dark Luxury Theme */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {showPageHeaderLink && onOpenReviewsPage && (
          <div className="mt-6 md:mt-8 text-center">
            <button
              type="button"
              onClick={onOpenReviewsPage}
              className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-[#DCE8F8] text-[#071426] md:bg-[#102944] md:border-[#203B59] px-5 py-2.5 text-sm font-bold md:text-[#F4F8FC] hover:border-[#0057FF] md:hover:border-[#35B9F5] md:hover:text-[#35B9F5] transition-colors cursor-pointer shadow-xs md:shadow-none"
            >
              <span>View All Reviews</span>
              <ArrowRight
                className="h-4 w-4 text-[#0057FF] md:text-current"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
