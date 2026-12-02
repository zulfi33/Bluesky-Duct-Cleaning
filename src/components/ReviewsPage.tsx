import { ArrowLeft, Calendar } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/reviews';
import { ReviewCard } from './ReviewsSection';

interface ReviewsPageProps {
  onBackHome: () => void;
  onBookService: () => void;
}

export function ReviewsPage({ onBackHome, onBookService }: ReviewsPageProps) {
  return (
    <div className="py-8 md:py-14 bg-[#F0F6FF] md:bg-[#071426] min-h-[70vh]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#0057FF] hover:text-[#0038D9] md:font-semibold md:text-[#35B9F5] md:hover:text-[#F4F8FC] transition-colors mb-5 md:mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="rounded-[24px] md:rounded-3xl bg-white border border-[#DCE8F8] md:bg-[#0B1E35] md:border-[#203B59] p-6 sm:p-8 mb-6 md:mb-8 shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:shadow-none">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
            Customer{' '}
            <span className="text-[#0057FF] md:text-[#35B9F5]">Reviews</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC] max-w-3xl">
            Read customer impressions across our residential cleaning &amp;
            installation services, including air duct, dryer vent, HVAC, chimney,
            and bundle appointments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="mt-8 md:mt-10 rounded-[24px] md:rounded-2xl bg-gradient-to-br from-[#0057FF] to-[#0038D9] text-white md:bg-none md:bg-[#102944] md:border md:border-[#203B59] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_14px_32px_rgba(0,87,255,0.25)] md:shadow-none">
          <div>
            <h2 className="text-xl font-extrabold text-white md:text-[#F4F8FC]">
              Ready to schedule a service or free inspection?
            </h2>
            <p className="mt-1 text-sm text-[#E6F0FF] md:text-[#A9B9CC]">
              View our listed service rates or submit your booking request online.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookService}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full md:rounded-xl bg-white text-[#071426] md:bg-[#147DEB] px-6 py-3 text-sm font-extrabold md:font-bold md:text-[#F4F8FC] md:hover:bg-[#106BC8] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Your Service</span>
          </button>
        </div>
      </div>
    </div>
  );
}
