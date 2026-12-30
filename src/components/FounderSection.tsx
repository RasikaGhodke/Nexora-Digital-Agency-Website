import { BRAND, getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './SocialIcons';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#080808] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Original Unaltered Founder Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-sm border border-[#D6AD55]/35"
              />
              <div className="relative aspect-square overflow-hidden rounded-sm border border-white/15 bg-[#171717]">
                <img
                  src={BRAND.founderPhotoUrl}
                  alt="Rasika Ghodke, Founder & Creative Director of NEXORA Digital Agency"
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                <span className="font-medium text-[#D6AD55]">{BRAND.founder}</span>
                <span>{BRAND.designation}</span>
              </div>
            </div>
          </div>

          {/* Right: Founder Message & Signature Presentation */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              Leadership
            </p>

            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Meet the Creative Mind{' '}
              <span className="italic text-[#D6AD55]">Behind NEXORA</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.82] text-white/78 sm:text-base">
              <p>
                Hello! I&apos;m <strong className="font-semibold text-white">Rasika Ghodke</strong>,
                Founder and Creative Director of NEXORA Digital Agency.
              </p>
              <p>
                I am passionate about creativity, website creation, digital design and helping
                businesses establish their online identity.
              </p>
              <p>
                My vision is to transform business ideas into attractive, professional and
                functional digital experiences.
              </p>
              <p>
                At NEXORA, every project receives creative attention, personalised communication
                and a commitment to delivering quality digital solutions.
              </p>
            </div>

            {/* Signature-Style Name Presentation */}
            <div className="mt-10 border-t border-white/12 pt-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-serif text-3xl italic tracking-wide text-[#D6AD55] sm:text-4xl">
                    {BRAND.founder}
                  </p>
                  <p className="mt-1.5 text-xs font-medium tracking-[0.16em] text-white/70 uppercase">
                    {BRAND.designation}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    'Hello Rasika! I visited the NEXORA Digital Agency website and would love to discuss my project with you.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#D6AD55]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors duration-200 hover:bg-[#D6AD55] hover:text-[#080808]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Connect With Rasika</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
