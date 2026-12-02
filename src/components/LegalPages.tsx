import { ArrowLeft } from 'lucide-react';
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  INSTAGRAM_CHAT_URL,
} from '../data/contact';

interface LegalPageProps {
  onBackHome: () => void;
}

export function TermsPage({ onBackHome }: LegalPageProps) {
  return (
    <div className="py-8 md:py-14 bg-[#F0F6FF] md:bg-[#071426] min-h-[70vh]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#0057FF] hover:text-[#0038D9] md:font-semibold md:text-[#35B9F5] md:hover:text-[#F4F8FC] transition-colors mb-5 md:mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <article className="rounded-[24px] md:rounded-3xl bg-white border border-[#DCE8F8] md:bg-[#0B1E35] md:border-[#203B59] p-6 sm:p-10 space-y-6 shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:shadow-none">
          <header className="border-b border-[#DCE8F8] md:border-[#203B59] pb-5">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
              Terms &amp; <span className="text-[#0057FF] md:text-[#35B9F5]">Conditions</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#64748B] md:text-[#A9B9CC]">
              Editable Template · Customize with your business details prior to final
              commercial launch.
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              1. Service Inquiries
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              Submitting the online form constitutes a request for a free initial visual
              inspection or residential cleaning &amp; installation services appointment. An
              inquiry does not form a service agreement until appointment details are
              confirmed directly with you.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              2. Inspections &amp; Pricing Presentation
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              Initial visual inspections for HVAC, dryer vent, and chimney systems are
              provided at no charge. Cleaning &amp; installation services themselves are
              paid services billed at the listed promotional cleaning prices or quoted
              scope confirmed prior to starting work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              3. Appointment Scheduling
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              Preferred dates entered on the website indicate requested availability. Final
              arrival windows are arranged directly with the homeowner before service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              4. Cancellations &amp; Rescheduling
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              If you need to reschedule or cancel an appointment, please notify our team in
              advance via{' '}
              <a
                href={INSTAGRAM_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC]"
              >
                Instagram Direct Chat
              </a>{' '}
              or email{' '}
              <a
                href={BUSINESS_EMAIL_MAILTO}
                className="text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC] break-all"
              >
                {BUSINESS_EMAIL}
              </a>
              . Business-specific cancellation notice windows may be added to this
              section as needed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              5. Website Usage
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              This website is provided for residential customers inquiring about our
              cleaning &amp; installation services. Automated scraping, spam submissions,
              or unauthorized reuse of site content is prohibited.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

export function PrivacyPage({ onBackHome }: LegalPageProps) {
  return (
    <div className="py-8 md:py-14 bg-[#F0F6FF] md:bg-[#071426] min-h-[70vh]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#0057FF] hover:text-[#0038D9] md:font-semibold md:text-[#35B9F5] md:hover:text-[#F4F8FC] transition-colors mb-5 md:mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <article className="rounded-[24px] md:rounded-3xl bg-white border border-[#DCE8F8] md:bg-[#0B1E35] md:border-[#203B59] p-6 sm:p-10 space-y-6 shadow-[0_10px_28px_rgba(7,20,38,0.06)] md:shadow-none">
          <header className="border-b border-[#DCE8F8] md:border-[#203B59] pb-5">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
              Privacy <span className="text-[#0057FF] md:text-[#35B9F5]">Policy</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#64748B] md:text-[#A9B9CC]">
              Editable Template · Review and update to match your live business data
              handling practices.
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              1. Information Submitted Through Contact Forms
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              When you submit a booking request on this site, we collect only the details
              you voluntarily provide: your full name, email address, street address, city,
              state, ZIP code, selected service, preferred date, preferred time, and any
              optional message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              2. Intended Use of Information
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              Submitted information is used solely to review your service inquiry, verify
              appointment scheduling, and communicate with you regarding the cleaning &amp;
              installation services you requested.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              3. Data Protection
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              We aim to handle submitted inquiry details responsibly and restrict access to
              authorized scheduling staff. Please do not submit payment card numbers or
              unrelated sensitive personal numbers inside message fields.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071426] md:text-[#F4F8FC]">
              4. Contact Requests
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
              To request updates or deletion of information submitted through this website,
              reach us via{' '}
              <a
                href={INSTAGRAM_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC]"
              >
                Instagram Direct Chat
              </a>{' '}
              or{' '}
              <a
                href={BUSINESS_EMAIL_MAILTO}
                className="text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC] break-all"
              >
                {BUSINESS_EMAIL}
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
