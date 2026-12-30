import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/agencyData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F7F3EA] py-20 text-[#080808] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Brand Visual Composition (Original NEXORA Logo + Brand Sheet) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[480px]">
              {/* Primary Original Logo Framed in Deep Obsidian */}
              <div className="overflow-hidden rounded-sm border border-[#080808]/12 bg-[#080808] p-8 shadow-xl shadow-black/10 sm:p-10">
                <img
                  src={BRAND.logoUrl}
                  alt="Original NEXORA Digital Agency Logo"
                  className="mx-auto w-full max-w-[340px] object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="mt-6 border-t border-[#D6AD55]/30 pt-4 text-center">
                  <p className="font-serif text-sm italic text-[#D6AD55]">
                    &ldquo;{BRAND.tagline}&rdquo;
                  </p>
                </div>
              </div>

              {/* Clean Brand Identity Reference Caption */}
              <div className="mt-4 flex items-center justify-between text-xs text-[#080808]/65">
                <span className="font-medium tracking-wide uppercase">Official Brand Mark</span>
                <span>Thane, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Agency Narrative */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#9A7426] uppercase">
              About NEXORA Digital Agency
            </p>

            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#080808]">
              Creative Thinking.{' '}
              <span className="italic text-[#9A7426]">Digital Excellence.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-[#171717]/85 sm:text-base">
              <p>
                NEXORA Digital Agency is a creative digital solutions agency dedicated to helping
                businesses establish a strong and professional online presence.
              </p>
              <p>
                We specialise in landing page creation, website design and development, graphic
                designing and creative branding solutions.
              </p>
              <p>
                From beauty professionals and interior designers to restaurants, coaching
                academies and entrepreneurs, we create digital experiences tailored to different
                business requirements.
              </p>
              <p>
                Our approach combines creativity, professional design, user-friendly experiences
                and a clear understanding of every client&apos;s business vision.
              </p>
            </div>

            {/* Agency Pillars (Clean hairlines, zero pill boxes) */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#080808]/12 pt-8 sm:grid-cols-3">
              {[
                {
                  title: 'Website Creation',
                  text: 'Responsive websites and conversion-focused landing pages.',
                },
                {
                  title: 'Visual Branding',
                  text: 'Logos, colour systems and cohesive digital brand assets.',
                },
                {
                  title: 'Client-First Care',
                  text: 'Personalised attention shaped around each business goal.',
                },
              ].map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-sm font-semibold text-[#080808]">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/70">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition-colors hover:text-[#9A7426]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 text-[#9A7426]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
