import {
  useEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type FormEvent,
  type RefObject,
} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Home,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
  Wrench,
  X,
} from 'lucide-react';
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  INSTAGRAM_CHAT_URL,
} from '../data/contact';
import { sendBookingContactEmail } from '../data/emailjs';
import {
  FREE_INSPECTION_OPTION,
  getBookingServicePriceLabel,
  INSTALLATION_FORM_OPTIONS,
  isInstallationServiceOption,
  SERVICE_FORM_OPTIONS,
  SERVICES,
} from '../data/services';

interface BookingModalProps {
  isOpen: boolean;
  bookingContext: 'general' | 'installation';
  selectedService: string;
  selectionVersion: number;
  onServiceChange: (service: string) => void;
  onClose: () => void;
  restoreFocusElRef: RefObject<HTMLElement | null>;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface SubmissionReceipt {
  customerName: string;
  email: string;
  phone: string;
  service: string;
  priceLabel: string;
  preferredDateFormatted: string;
  preferredTime: string;
}

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
  'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia',
  'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const TIME_OPTIONS_12H: string[] = Array.from({ length: 27 }, (_, index) => {
  const totalMinutes = 7 * 60 + index * 30;
  const hour24 = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60 === 0 ? '00' : '30';
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minute} ${period}`;
});

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableUsDate(isoDate: string): string {
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function extractUsNationalDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

function formatUsPhoneInput(raw: string): string {
  const digits = extractUsNationalDigits(raw);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}

function validateUsPhone(raw: string): {
  valid: boolean;
  formatted: string;
  errorMessage?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      formatted: '',
      errorMessage: 'Please enter your US phone number.',
    };
  }

  let digits = trimmed.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }

  if (digits.length !== 10) {
    return {
      valid: false,
      formatted: '',
      errorMessage: 'Please enter a valid 10-digit US phone number.',
    };
  }

  if (digits[0] === '0' || digits[0] === '1' || /^(\d)\1{9}$/.test(digits)) {
    return {
      valid: false,
      formatted: '',
      errorMessage: 'Please enter a valid US area code and phone number.',
    };
  }

  return {
    valid: true,
    formatted: `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`,
  };
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

export function BookingModal({
  isOpen,
  bookingContext,
  selectedService,
  selectionVersion,
  onServiceChange,
  onClose,
  restoreFocusElRef,
}: BookingModalProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    serviceRequired: selectedService || '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [honeypot, setHoneypot] = useState('');

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const backdropMouseDownRef = useRef(false);
  const wasOpenRef = useRef(false);
  const inFlightSubmitRef = useRef(false);
  const lastSubmitAtRef = useRef(0);

  // Sync incoming preselected service when triggered from a specific CTA
  useEffect(() => {
    if (selectionVersion === 0) return;
    if (selectedService) {
      setValues((prev) => ({ ...prev, serviceRequired: selectedService }));
      setErrors((prev) => {
        if (!prev.serviceRequired) return prev;
        const next = { ...prev };
        delete next.serviceRequired;
        return next;
      });
      // If a prior submission receipt was left open and customer triggers a new service booking, reveal form
      setReceipt(null);
    }
  }, [selectedService, selectionVersion]);

  // iOS-safe scroll locking and exact scroll-position restoration
  useEffect(() => {
    if (!isOpen) return;

    const savedScrollY = window.scrollY;
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    const prevBodyPosition = bodyEl.style.position;
    const prevBodyTop = bodyEl.style.top;
    const prevBodyLeft = bodyEl.style.left;
    const prevBodyRight = bodyEl.style.right;
    const prevBodyWidth = bodyEl.style.width;
    const prevBodyOverflow = bodyEl.style.overflow;

    bodyEl.style.position = 'fixed';
    bodyEl.style.top = `-${savedScrollY}px`;
    bodyEl.style.left = '0';
    bodyEl.style.right = '0';
    bodyEl.style.width = '100%';
    bodyEl.style.overflow = 'hidden';

    return () => {
      bodyEl.style.position = prevBodyPosition;
      bodyEl.style.top = prevBodyTop;
      bodyEl.style.left = prevBodyLeft;
      bodyEl.style.right = prevBodyRight;
      bodyEl.style.width = prevBodyWidth;
      bodyEl.style.overflow = prevBodyOverflow;

      const prevScrollBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollY);
      htmlEl.style.scrollBehavior = prevScrollBehavior;
    };
  }, [isOpen]);

  // Focus entry, focus trap, Escape dismissal, and focus restoration
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const focusTimer = window.requestAnimationFrame(() => {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus({ preventScroll: true });
        } else {
          dialogRef.current?.focus({ preventScroll: true });
        }
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = getFocusableElements(dialogRef.current);
          if (focusables.length === 0) {
            e.preventDefault();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;

          if (e.shiftKey) {
            if (!active || active === first || !dialogRef.current.contains(active)) {
              e.preventDefault();
              last.focus();
            }
          } else if (!active || active === last || !dialogRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        window.cancelAnimationFrame(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const triggerEl = restoreFocusElRef.current;
      window.requestAnimationFrame(() => {
        if (triggerEl && triggerEl.isConnected) {
          triggerEl.focus({ preventScroll: true });
        }
      });
    }
  }, [isOpen, onClose, restoreFocusElRef]);

  if (!isOpen) {
    return null;
  }

  const todayIso = getTodayIsoDate();

  const activeServiceCard = SERVICES.find(
    (item) => item.serviceOption === values.serviceRequired
  );
  const isFreeInspection = values.serviceRequired === FREE_INSPECTION_OPTION;
  const isInstallationRequest =
    isInstallationServiceOption(values.serviceRequired) ||
    (bookingContext === 'installation' && !values.serviceRequired);

  const validateClient = (data: FormValues): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneValidation = validateUsPhone(data.phone);
    if (!phoneValidation.valid) {
      nextErrors.phone =
        phoneValidation.errorMessage ?? 'Please enter a valid 10-digit US phone number.';
    }

    if (data.address.trim().length < 4) {
      nextErrors.address = 'Please enter your street address.';
    }

    if (data.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }

    if (!data.state.trim()) {
      nextErrors.state = 'Please select your state.';
    }

    if (!/^\d{5}(-\d{4})?$/.test(data.zipCode.trim())) {
      nextErrors.zipCode = 'Enter a valid 5-digit US ZIP code.';
    }

    if (!data.serviceRequired) {
      nextErrors.serviceRequired = 'Please select a service.';
    }

    if (!data.preferredDate.trim()) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (data.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    if (!data.preferredTime.trim()) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValue = field === 'phone' ? formatUsPhoneInput(value) : value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field === 'serviceRequired') {
      onServiceChange(nextValue);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleFieldFocusCapture = (e: ReactFocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'SELECT' ||
      target.tagName === 'TEXTAREA'
    ) {
      window.setTimeout(() => {
        target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }, 180);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || inFlightSubmitRef.current) return;
    setSubmitError('');

    // Basic bot protection via hidden honeypot field
    if (honeypot.trim().length > 0) {
      setSubmitError(
        "We couldn't submit your request at this time. Please try again or contact us through Instagram or email."
      );
      return;
    }

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    // In-memory submission throttling (8s cooldown, no localStorage PII)
    const now = Date.now();
    if (now - lastSubmitAtRef.current < 8000) {
      setSubmitError(
        'Please wait a few seconds before submitting another booking request.'
      );
      return;
    }

    inFlightSubmitRef.current = true;
    setIsSubmitting(true);

    try {
      const formattedPhone =
        validateUsPhone(values.phone).formatted || values.phone.trim();
      const priceLabel = getBookingServicePriceLabel(values.serviceRequired);
      const readableDate = formatReadableUsDate(values.preferredDate);
      const sanitizedMessage =
        values.message.trim() || 'No additional message provided.';

      // Trigger ONLY the Contact Us template (Auto Reply is linked in EmailJS dashboard)
      await sendBookingContactEmail({
        full_name: values.fullName.trim(),
        email: values.email.trim(),
        phone: formattedPhone,
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        zip_code: values.zipCode.trim(),
        service: values.serviceRequired,
        price: priceLabel,
        preferred_date: readableDate,
        preferred_time: values.preferredTime,
        message: sanitizedMessage,
      });

      lastSubmitAtRef.current = Date.now();

      // Best-effort local session storage on backend (contains no outbound email logic)
      void fetch('/api/inspection-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          phone: formattedPhone,
          message: sanitizedMessage,
        }),
      }).catch(() => {});

      setReceipt({
        customerName: values.fullName.trim(),
        email: values.email.trim(),
        phone: formattedPhone,
        service: values.serviceRequired,
        priceLabel,
        preferredDateFormatted: readableDate,
        preferredTime: values.preferredTime,
      });
    } catch {
      setSubmitError(
        "We couldn't submit your request at this time. Please try again or contact us through Instagram or email."
      );
    } finally {
      inFlightSubmitRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setReceipt(null);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      serviceRequired: selectedService || '',
      preferredDate: '',
      preferredTime: '',
      message: '',
    });
    setErrors({});
    setSubmitError('');
    setHoneypot('');
  };

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center bg-[#071426]/65 md:bg-[#071426]/78 backdrop-blur-md p-0 md:p-5"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        aria-describedby="booking-modal-subtitle"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full md:max-w-[720px] max-h-[92dvh] md:max-h-[90dvh] flex flex-col rounded-t-[28px] md:rounded-3xl bg-white md:bg-[#102944] text-[#071426] md:text-[#F4F8FC] border-t border-x border-[#DCE8F8] md:border md:border-[#203B59] shadow-[0_-14px_45px_rgba(7,20,38,0.28)] md:shadow-[0_28px_75px_rgba(0,0,0,0.65)] overflow-hidden motion-safe:animate-[sheetSlideUp_260ms_cubic-bezier(0.22,1,0.36,1)] md:motion-safe:animate-[modalFadeIn_200ms_ease-out] focus:outline-none"
      >
        {/* Mobile iOS-style Drag Handle */}
        <div
          aria-hidden="true"
          className="md:hidden shrink-0 pt-2.5 pb-1 flex justify-center bg-white"
        >
          <span className="h-1.5 w-11 rounded-full bg-[#DCE8F8]" />
        </div>

        {/* Sticky Modal Header displaying Selected Service & Price */}
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-[#DCE8F8] md:border-[#203B59] bg-white md:bg-gradient-to-r md:from-[#0B1E35] md:to-[#123254] px-4 py-3 md:px-7 md:py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-2xl md:rounded-xl bg-[#EAF2FF] text-[#0057FF] md:bg-[#147DEB]/20 md:border md:border-[#35B9F5]/40 md:text-[#35B9F5]">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <h2
                  id="booking-modal-title"
                  className="text-[17px] md:text-xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC] truncate"
                >
                  {isInstallationRequest
                    ? 'Request an Installation Estimate'
                    : activeServiceCard
                      ? activeServiceCard.title
                      : isFreeInspection
                        ? 'Free Visual Inspection'
                        : 'Book Your Service'}
                </h2>

                {isInstallationRequest ? (
                  <span className="inline-flex items-center rounded-full bg-[#EAF2FF] md:bg-[#071426] border border-[#DCE8F8] md:border-[#35B9F5]/45 px-2.5 py-0.5 text-xs font-extrabold text-[#0057FF] md:text-[#35B9F5]">
                    On-Site Estimate
                  </span>
                ) : (
                  <>
                    {activeServiceCard && (
                      <span className="inline-flex items-baseline gap-1.5 rounded-full bg-[#EAF2FF] md:bg-[#071426] border border-[#DCE8F8] md:border-[#35B9F5]/45 px-2.5 py-0.5 tabular-nums">
                        {activeServiceCard.originalPrice && (
                          <span className="text-[11px] font-semibold text-[#64748B] md:text-[#A9B9CC] line-through">
                            {activeServiceCard.originalPrice}
                          </span>
                        )}
                        <span className="text-xs md:text-sm font-extrabold text-[#0057FF] md:text-[#35B9F5]">
                          {activeServiceCard.promoPrice}
                        </span>
                      </span>
                    )}

                    {isFreeInspection && (
                      <span className="inline-flex items-center rounded-full bg-[#EAF2FF] md:bg-[#071426] border border-[#DCE8F8] md:border-[#35B9F5]/45 px-2.5 py-0.5 text-xs font-extrabold text-[#0057FF] md:text-[#35B9F5]">
                        Free
                      </span>
                    )}
                  </>
                )}
              </div>

              <p
                id="booking-modal-subtitle"
                className="text-xs text-[#64748B] md:text-[#A9B9CC] truncate"
              >
                {isInstallationRequest
                  ? 'Installation pricing is provided during your on-site inspection before work begins.'
                  : activeServiceCard
                    ? `${activeServiceCard.discountLabel} · ${activeServiceCard.typicalVisit}`
                    : isFreeInspection
                      ? 'HVAC, Dryer Vent & Chimney (cleaning & installation billed separately)'
                      : 'Request cleaning & installation services or a free visual inspection'}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close booking popup"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0F6FF] border border-[#DCE8F8] text-[#071426] hover:bg-[#EAF2FF] md:bg-[#071426]/90 md:border-[#203B59] md:text-[#F4F8FC] md:hover:bg-[#147DEB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body: Success Confirmation Screen or Scrollable Form + Sticky Submit Footer */}
        {receipt ? (
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5 pb-[max(20px,env(safe-area-inset-bottom))] md:p-7">
            <div className="rounded-2xl bg-[#F0F6FF] border border-[#DCE8F8] md:bg-[#0B1E35] md:border-[#203B59] p-5 sm:p-7">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-600 md:text-emerald-400 shadow-[0_10px_28px_rgba(16,185,129,0.2)] motion-safe:animate-[successCheckPop_420ms_cubic-bezier(0.22,1,0.36,1)_both]">
                  <CheckCircle2 className="h-9 w-9" strokeWidth={2.2} aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
                  Booking Request Received!
                </h3>

                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
                  Thank you for choosing BlueSky Duct Cleaning. Your service request has
                  been successfully submitted.
                </p>

                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
                  Our team will contact you shortly to confirm your appointment details.
                </p>

                <p className="mt-2.5 text-sm font-bold text-[#071426] md:text-[#F4F8FC]">
                  Please check your email for your booking request acknowledgment.
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-2xl bg-white border border-[#DCE8F8] md:bg-[#071426] md:border-[#203B59] p-4 sm:p-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Customer Name
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC]">
                    {receipt.customerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Selected Service
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0057FF] md:text-[#35B9F5]">
                    {receipt.service}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Price / Estimate
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC]">
                    {receipt.priceLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Preferred Date
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC] tabular-nums">
                    {receipt.preferredDateFormatted}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Preferred Time
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC] tabular-nums">
                    {receipt.preferredTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Email Address
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC] break-all">
                    {receipt.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B] md:text-[#A9B9CC]">
                    Phone Number
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#071426] md:text-[#F4F8FC] tabular-nums">
                    {receipt.phone}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center rounded-full md:rounded-xl bg-gradient-to-r from-[#0057FF] to-[#0038D9] md:from-[#147DEB] md:to-[#2495F5] px-6 py-3 text-sm sm:text-base font-extrabold text-white md:text-[#F4F8FC] shadow-[0_10px_24px_rgba(0,87,255,0.28)] md:shadow-[0_10px_28px_rgba(20,125,235,0.38)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
                >
                  Done
                </button>

                <a
                  href={INSTAGRAM_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full md:rounded-xl bg-white border border-[#DCE8F8] text-[#071426] md:bg-[#071426] md:border-[#35B9F5]/60 md:text-[#F4F8FC] px-5 py-3 text-sm font-bold hover:border-[#0057FF] md:hover:bg-[#147DEB]/20 transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#0057FF] md:text-[#35B9F5]" aria-hidden="true" />
                  <span>Contact Us on Instagram</span>
                </a>
              </div>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#071426] md:text-[#A9B9CC] md:hover:text-[#F4F8FC] underline underline-offset-4 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            id="global-booking-form"
            onSubmit={handleSubmit}
            noValidate
            className="relative flex flex-col flex-1 min-h-0"
          >
            {/* Hidden Honeypot Field for Bot Protection */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0 pointer-events-none"
            >
              <label htmlFor="booking-company-website">Leave this field blank</label>
              <input
                id="booking-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Scrollable Form Fields */}
            <div
              onFocusCapture={handleFieldFocusCapture}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 md:px-7 md:py-5 space-y-4"
            >
              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 text-red-700 md:bg-red-950/70 md:border-red-400/50 px-4 py-3 text-sm font-medium md:text-red-200 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="h-4 w-4 shrink-0 mt-0.5 text-red-600 md:text-red-300"
                      aria-hidden="true"
                    />
                    <span>{submitError}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pl-6 text-xs font-bold">
                    <a
                      href={INSTAGRAM_CHAT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0057FF] md:text-[#35B9F5] underline"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Contact Us on Instagram</span>
                    </a>
                    <a
                      href={BUSINESS_EMAIL_MAILTO}
                      className="inline-flex items-center gap-1.5 text-[#0057FF] md:text-[#35B9F5] underline break-all"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{BUSINESS_EMAIL}</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Row 1: Full Name & Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4">
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                  >
                    Full Name <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-4 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                        errors.fullName
                          ? 'border-red-500 md:border-red-400'
                          : 'border-[#DCE8F8] md:border-[#203B59]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                  >
                    Email Address <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-4 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                        errors.email
                          ? 'border-red-500 md:border-red-400'
                          : 'border-[#DCE8F8] md:border-[#203B59]'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Row 1b: Phone Number (US +1 default, directly after Email Address) */}
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                >
                  Phone Number <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                </label>
                <div
                  className={`flex items-center w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] transition-colors focus-within:ring-2 focus-within:ring-[#0057FF] md:focus-within:ring-[#35B9F5] ${
                    errors.phone
                      ? 'border-red-500 md:border-red-400'
                      : 'border-[#DCE8F8] md:border-[#203B59]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 pl-3.5 pr-2.5 py-2 border-r border-[#DCE8F8] md:border-slate-300 shrink-0 select-none">
                    <Phone
                      className="h-4 w-4 text-[#0057FF] md:text-[#147DEB] shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      aria-label="United States country code +1"
                      className="text-sm font-bold text-[#071426] tabular-nums"
                    >
                      +1
                    </span>
                  </div>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 tabular-nums focus:outline-none"
                  />
                </div>
                {errors.phone && (
                  <p
                    id="error-phone"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Row 2: Street Address (Full Width) */}
              <div>
                <label
                  htmlFor="booking-address"
                  className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                >
                  Street Address <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                </label>
                <div className="relative">
                  <Home
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={values.address}
                    onChange={(e) => handleFieldChange('address', e.target.value)}
                    placeholder="Street Address"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'error-address' : undefined}
                    className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-4 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                      errors.address
                        ? 'border-red-500 md:border-red-400'
                        : 'border-[#DCE8F8] md:border-[#203B59]'
                    }`}
                  />
                </div>
                {errors.address && (
                  <p
                    id="error-address"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.address}</span>
                  </p>
                )}
              </div>

              {/* Row 3: City, State & ZIP Code */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 md:gap-4">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="booking-city"
                    className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                  >
                    City <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                  </label>
                  <input
                    id="booking-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="City"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'error-city' : undefined}
                    className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] px-4 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                      errors.city
                        ? 'border-red-500 md:border-red-400'
                        : 'border-[#DCE8F8] md:border-[#203B59]'
                    }`}
                  />
                  {errors.city && (
                    <p
                      id="error-city"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="booking-state"
                    className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                  >
                    State <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                  </label>
                  <select
                    id="booking-state"
                    name="state"
                    autoComplete="address-level1"
                    required
                    value={values.state}
                    onChange={(e) => handleFieldChange('state', e.target.value)}
                    aria-invalid={Boolean(errors.state)}
                    aria-describedby={errors.state ? 'error-state' : undefined}
                    className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] px-3.5 py-2.5 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                      values.state
                        ? 'text-[#071426]'
                        : 'text-[#64748B] md:text-slate-500'
                    } ${
                      errors.state
                        ? 'border-red-500 md:border-red-400'
                        : 'border-[#DCE8F8] md:border-[#203B59]'
                    }`}
                  >
                    <option value="" disabled>
                      State
                    </option>
                    {US_STATES.map((st) => (
                      <option key={st} value={st} className="text-[#071426]">
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p
                      id="error-state"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.state}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="booking-zip"
                    className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                  >
                    ZIP Code <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-zip"
                      name="zipCode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={10}
                      required
                      value={values.zipCode}
                      onChange={(e) => handleFieldChange('zipCode', e.target.value)}
                      placeholder="ZIP"
                      aria-invalid={Boolean(errors.zipCode)}
                      aria-describedby={errors.zipCode ? 'error-zipCode' : undefined}
                      className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-9 pr-3 py-2.5 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                        errors.zipCode
                          ? 'border-red-500 md:border-red-400'
                          : 'border-[#DCE8F8] md:border-[#203B59]'
                      }`}
                    />
                  </div>
                  {errors.zipCode && (
                    <p
                      id="error-zipCode"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.zipCode}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Row 4: Service Required */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                >
                  Service Required <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                </label>
                <div className="relative">
                  <Wrench
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                    aria-hidden="true"
                  />
                  <select
                    id="booking-service"
                    name="serviceRequired"
                    required
                    value={values.serviceRequired}
                    onChange={(e) =>
                      handleFieldChange('serviceRequired', e.target.value)
                    }
                    aria-invalid={Boolean(errors.serviceRequired)}
                    aria-describedby={
                      errors.serviceRequired
                        ? 'error-serviceRequired'
                        : isInstallationRequest
                          ? 'installation-estimate-notice'
                          : undefined
                    }
                    className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-8 py-2.5 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                      values.serviceRequired
                        ? 'text-[#071426]'
                        : 'text-[#64748B] md:text-slate-500'
                    } ${
                      errors.serviceRequired
                        ? 'border-red-500 md:border-red-400'
                        : 'border-[#DCE8F8] md:border-[#203B59]'
                    }`}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {bookingContext === 'installation' ? (
                      <>
                        <optgroup
                          label="Installation & Replacement Services"
                          className="text-[#071426]"
                        >
                          {INSTALLATION_FORM_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="text-[#071426]"
                            >
                              {option}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup
                          label="Cleaning Services & Visual Inspection"
                          className="text-[#071426]"
                        >
                          {SERVICE_FORM_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="text-[#071426]"
                            >
                              {option}
                            </option>
                          ))}
                        </optgroup>
                      </>
                    ) : (
                      <>
                        <optgroup
                          label="Cleaning Services & Visual Inspection"
                          className="text-[#071426]"
                        >
                          {SERVICE_FORM_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="text-[#071426]"
                            >
                              {option}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup
                          label="Installation & Replacement Services"
                          className="text-[#071426]"
                        >
                          {INSTALLATION_FORM_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="text-[#071426]"
                            >
                              {option}
                            </option>
                          ))}
                        </optgroup>
                      </>
                    )}
                  </select>
                </div>
                {isInstallationRequest && (
                  <div
                    id="installation-estimate-notice"
                    className="mt-2.5 flex items-start gap-2.5 rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] md:bg-[#0B1E35] md:border-[#35B9F5]/45 px-3.5 py-2.5 text-xs leading-relaxed text-[#071426] md:text-[#A9B9CC]"
                  >
                    <ClipboardCheck
                      className="h-4 w-4 shrink-0 mt-0.5 text-[#0057FF] md:text-[#35B9F5]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-[#071426] md:text-[#F4F8FC]">
                        On-Site Estimate:
                      </strong>{' '}
                      Installation pricing will be provided on the spot during your
                      on-site inspection before any work begins.
                    </span>
                  </div>
                )}
                {errors.serviceRequired && (
                  <p
                    id="error-serviceRequired"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.serviceRequired}</span>
                  </p>
                )}
              </div>

              {/* Row 5: Preferred Date & Preferred Time */}
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4">
                  <div className="min-w-0">
                    <label
                      htmlFor="booking-date"
                      className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                    >
                      Preferred Date <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                    </label>
                    <div className="relative min-w-0">
                      <Calendar
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        required
                        min={todayIso}
                        value={values.preferredDate}
                        onChange={(e) =>
                          handleFieldChange('preferredDate', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate
                            ? 'error-preferredDate'
                            : 'schedule-preference-note'
                        }
                        className={`w-full min-w-0 min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-4 py-2.5 text-base tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                          values.preferredDate
                            ? 'text-[#071426]'
                            : 'text-[#64748B] md:text-slate-500'
                        } ${
                          errors.preferredDate
                            ? 'border-red-500 md:border-red-400'
                            : 'border-[#DCE8F8] md:border-[#203B59]'
                        }`}
                      />
                    </div>
                    {errors.preferredDate && (
                      <p
                        id="error-preferredDate"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-time"
                      className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                    >
                      Preferred Time <span className="text-[#0057FF] md:text-[#35B9F5]">*</span>
                    </label>
                    <div className="relative">
                      <Clock
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                        aria-hidden="true"
                      />
                      <select
                        id="booking-time"
                        name="preferredTime"
                        required
                        value={values.preferredTime}
                        onChange={(e) =>
                          handleFieldChange('preferredTime', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={
                          errors.preferredTime
                            ? 'error-preferredTime'
                            : 'schedule-preference-note'
                        }
                        className={`w-full min-h-[48px] rounded-2xl md:rounded-xl border bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-8 py-2.5 text-base tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5] ${
                          values.preferredTime
                            ? 'text-[#071426]'
                            : 'text-[#64748B] md:text-slate-500'
                        } ${
                          errors.preferredTime
                            ? 'border-red-500 md:border-red-400'
                            : 'border-[#DCE8F8] md:border-[#203B59]'
                        }`}
                      >
                        <option value="" disabled>
                          Select time (AM / PM)
                        </option>
                        {TIME_OPTIONS_12H.map((timeOption) => (
                          <option
                            key={timeOption}
                            value={timeOption}
                            className="text-[#071426]"
                          >
                            {timeOption}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.preferredTime && (
                      <p
                        id="error-preferredTime"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 md:text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    )}
                  </div>
                </div>

                <p
                  id="schedule-preference-note"
                  className="mt-2 text-xs leading-relaxed text-[#64748B] md:text-[#A9B9CC]"
                >
                  Times are interpreted in your local service-address time zone and
                  represent your scheduling preference, not a confirmed appointment until
                  availability is verified with you.
                </p>
              </div>

              {/* Row 6: Additional Message (Optional) */}
              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-[13px] md:text-xs font-bold text-[#071426] md:text-[#F4F8FC] mb-1.5"
                >
                  Additional Message{' '}
                  <span className="font-normal text-[#64748B] md:text-[#A9B9CC]">
                    (Optional)
                  </span>
                </label>
                <div className="relative">
                  <MessageSquare
                    className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#0057FF] md:text-[#147DEB]"
                    aria-hidden="true"
                  />
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={
                      isInstallationRequest
                        ? 'Tell us about your installation requirements, existing system, or replacement needs.'
                        : 'Tell us anything about your cleaning or installation request or preferred time window.'
                    }
                    className="w-full rounded-2xl md:rounded-xl border border-[#DCE8F8] md:border-[#203B59] bg-[#F0F6FF] md:bg-[#F4F8FC] pl-10 pr-4 py-3 text-base text-[#071426] placeholder:text-[#64748B] md:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057FF] md:focus:ring-[#35B9F5]"
                  />
                </div>
              </div>

              {/* Direct Contact Info inside Booking Popup */}
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] md:text-[#A9B9CC]">
                <span>Direct email:</span>
                <a
                  href={BUSINESS_EMAIL_MAILTO}
                  className="font-bold text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC] break-all"
                >
                  {BUSINESS_EMAIL}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={INSTAGRAM_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC]"
                >
                  Instagram Direct Chat
                </a>
              </div>
            </div>

            {/* Sticky Submit Button Footer inside Popup */}
            <div className="shrink-0 border-t border-[#DCE8F8] md:border-[#203B59] bg-white/95 md:bg-[#0B1E35]/95 backdrop-blur-sm px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] md:px-7 md:py-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[50px] md:min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full md:rounded-xl bg-gradient-to-r from-[#0057FF] to-[#0038D9] md:from-[#147DEB] md:to-[#2495F5] px-6 py-3 text-base font-extrabold text-white md:text-[#F4F8FC] shadow-[0_10px_24px_rgba(0,87,255,0.3)] md:shadow-[0_10px_28px_rgba(20,125,235,0.38)] hover:brightness-110 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] md:focus-visible:ring-[#35B9F5]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>Submitting Your Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="hidden md:inline-block h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isInstallationRequest
                        ? 'Request Installation Estimate'
                        : 'Submit Request'}
                    </span>
                    <ArrowRight className="md:hidden h-4 w-4 shrink-0" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
