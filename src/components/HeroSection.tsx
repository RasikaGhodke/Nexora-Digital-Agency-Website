import { ArrowRight } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './SocialIcons';

interface HeroSectionProps {
  onOpenQuote: () => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080808] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural background texture & restrained warm vignette */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#D6AD55]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Headline, Value Prop & Actions */}
          <div className="lg:col-span-6">
            <p className="animate-fade-up mb-5 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              {BRAND.name} · {BRAND.location}
            </p>

            <h1 className="animate-fade-up-delay-1 font-serif text-[clamp(2.25rem,4.1vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white">
              Your Business Deserves a{' '}
              <span className="italic text-[#D6AD55]">Powerful</span> Digital Presence.
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
              Creative Websites. Powerful Digital Experiences. Better Business Opportunities.
            </p>

            <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-sm leading-[1.75] text-white/68 sm:text-[15px]">
              At NEXORA Digital Agency, we transform business ideas into beautiful websites,
              impactful landing pages and creative digital solutions. We help businesses establish
              a strong online identity and connect with their ideal customers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D6AD55] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A]"
              >
                <span>Let&apos;s Build Your Website</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#D6AD55]/50 px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-[#D6AD55] hover:bg-[#D6AD55]/10"
              >
                Explore Our Portfolio
              </a>
            </div>

            {/* Direct WhatsApp Option */}
            <div className="animate-fade-up-delay-3 mt-6 flex flex-wrap items-center gap-4 text-xs text-white/60">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#D6AD55] transition-colors hover:text-[#E4C57A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp: {BRAND.whatsappNumberDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                |
              </span>
              <span>&ldquo;{BRAND.altHeroStatement}&rdquo;</span>
            </div>
          </div>

          {/* Right Column: Prominent Uploaded NEXORA Hero Visual */}
          <div className="animate-fade-up-delay-2 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
              {/* Restrained champagne-gold ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[#D6AD55]/10 blur-3xl"
              />

              {/* Subtle offset gold editorial frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 hidden h-full w-full rounded-sm border border-[#D6AD55]/30 sm:block"
              />

              <figure className="relative overflow-hidden rounded-sm border border-[#D6AD55]/35 bg-[#080808] shadow-2xl shadow-black/80">
                <img
                  src="/assets/aistudio/NEXORA_Digital_Workspace_8a4476d5.png"
                  alt="NEXORA Digital Agency workspace featuring responsive laptop and mobile website showcase in black and champagne gold"
                  className="block aspect-square w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </figure>
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Value Strip (Strictly factual, zero invented metrics) */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Core Focus', value: 'Websites & Landing Pages' },
            { label: 'Design Discipline', value: 'Branding & Graphic Design' },
            { label: 'Compatibility', value: 'Desktop, Tablet & Mobile' },
            { label: 'Location', value: 'Thane, Maharashtra · Serving Worldwide' },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#D6AD55] uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white/90">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
