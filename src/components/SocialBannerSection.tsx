import { ArrowUpRight } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/agencyData';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function SocialBannerSection() {
  return (
    <section
      id="connect"
      className="relative bg-[#171717] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Official Social Channels */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              Stay Connected
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Follow NEXORA.{' '}
              <span className="italic text-[#D6AD55]">Stay Connected.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-[1.8] text-white/70 sm:text-[15px]">
              Explore our latest website launches, creative designs and digital branding showcases
              across social media — or start a quick conversation on WhatsApp.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D6AD55]/45 bg-[#0E0E0E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-[#D6AD55] hover:bg-[#D6AD55] hover:text-[#080808]"
              >
                <InstagramIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D6AD55]/45 bg-[#0E0E0E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-[#D6AD55] hover:bg-[#D6AD55] hover:text-[#080808]"
              >
                <FacebookIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Connect on Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm bg-[#D6AD55] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right: Uploaded Meet NEXORA Brand Promotional Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[400px] overflow-hidden rounded-sm border border-[#D6AD55]/30 bg-[#080808] shadow-xl">
              <img
                src={BRAND.promoCardUrl}
                alt="Meet NEXORA Digital Agency promotional branding creative featuring Rasika Ghodke"
                className="h-auto w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
