import { ExternalLink, Instagram, Mail } from 'lucide-react';
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  INSTAGRAM_CHAT_URL,
} from '../data/contact';

export function HelpCenterSection() {
  return (
    <section
      id="help-center"
      className="py-8 bg-[#F0F6FF] md:py-14 md:bg-[#0B1E35] md:border-b md:border-[#203B59]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 md:mb-10">
          <div className="flex items-center md:justify-center gap-3 sm:gap-5 mb-1.5 md:mb-2">
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#35B9F5]"
            />
            <h2 className="text-[24px] md:text-4xl font-extrabold tracking-tight text-[#071426] md:text-[#F4F8FC]">
              Help <span className="text-[#0057FF] md:text-[#35B9F5]">Center</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden md:block h-[2px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#35B9F5]"
            />
          </div>
          <p className="text-sm md:text-base font-medium text-[#64748B] md:text-[#A9B9CC]">
            Have questions about our cleaning &amp; installation services before
            scheduling? Reach our team through Instagram Direct Chat or Email Support.
          </p>
        </div>

        {/* Two Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Option 1: Instagram Direct Chat */}
          <article className="flex flex-col justify-between rounded-[22px] md:rounded-2xl bg-white border border-[#DCE8F8] md:bg-[#102944] md:border-[#203B59] p-5 md:p-6 shadow-[0_8px_24px_rgba(7,20,38,0.05)] md:shadow-[0_12px_32px_rgba(0,0,0,0.28)]">
            <div>
              <div className="flex items-center gap-3 mb-3.5 md:mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] text-[#0057FF] md:bg-[#147DEB]/20 md:border-[#35B9F5]/40 md:text-[#35B9F5]">
                  <Instagram className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0057FF] md:text-[#35B9F5]">
                    Option 1
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071426] md:text-[#F4F8FC]">
                    Instagram Direct Chat
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
                Message BlueSky Duct Cleaning directly on Instagram for questions on
                our cleaning &amp; installation services, scheduling availability, or
                photo inquiries.
              </p>
            </div>

            <div className="mt-5 md:mt-6">
              <a
                href={INSTAGRAM_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#0038D9] md:bg-none md:bg-[#147DEB] px-5 py-3 text-sm sm:text-base font-bold text-white md:text-[#F4F8FC] shadow-[0_8px_22px_rgba(0,87,255,0.28)] md:shadow-[0_8px_22px_rgba(20,125,235,0.32)] md:hover:bg-[#106BC8] transition-colors whitespace-nowrap"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>DM Us on Instagram</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Option 2: Email Support (Official Business Email) */}
          <article className="flex flex-col justify-between rounded-[22px] md:rounded-2xl bg-white border border-[#DCE8F8] md:bg-[#102944] md:border-[#203B59] p-5 md:p-6 shadow-[0_8px_24px_rgba(7,20,38,0.05)] md:shadow-[0_12px_32px_rgba(0,0,0,0.28)] min-w-0">
            <div className="min-w-0">
              <div className="flex items-center gap-3 mb-3.5 md:mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] text-[#0057FF] md:bg-[#0B1E35] md:border-[#203B59] md:text-[#35B9F5]">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0057FF] md:text-[#35B9F5]">
                    Option 2
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071426] md:text-[#F4F8FC]">
                    Email Support
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#64748B] md:text-[#A9B9CC]">
                Send your cleaning or installation questions directly to our official
                email at{' '}
                <a
                  href={BUSINESS_EMAIL_MAILTO}
                  className="font-bold text-[#0057FF] md:text-[#35B9F5] underline hover:text-[#0038D9] md:hover:text-[#F4F8FC] break-all"
                >
                  {BUSINESS_EMAIL}
                </a>
                .
              </p>
            </div>

            <div className="mt-5 md:mt-6">
              <a
                href={BUSINESS_EMAIL_MAILTO}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#EAF2FF] border border-[#DCE8F8] text-[#071426] md:bg-[#0B1E35] md:border-[#35B9F5] px-5 py-3 text-sm sm:text-base font-bold md:text-[#F4F8FC] hover:border-[#0057FF] md:hover:bg-[#147DEB] md:hover:border-[#147DEB] transition-colors whitespace-nowrap"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#0057FF] md:text-current"
                  aria-hidden="true"
                />
                <span>Email Support</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
