import { Check } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/agencyData';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#080808] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              Why Choose Us
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Why Choose{' '}
              <span className="italic text-[#D6AD55]">NEXORA</span> Digital Agency?
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-white/72 sm:text-[15px]">
              We believe every business deserves a professional digital identity. We focus on
              understanding your requirements and creating digital solutions that reflect your
              business vision.
            </p>
          </div>

          {/* Right 6 Feature Grid (Clean Hairline Separation, Zero Nesting Clutter) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-white/12 pt-8 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
              {WHY_CHOOSE_FEATURES.map((feature) => (
                <div
                  key={feature.index}
                  className="border-b border-white/10 pb-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#D6AD55]/15 text-[#D6AD55]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#D6AD55]/85 tabular-nums">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] text-white/68">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
