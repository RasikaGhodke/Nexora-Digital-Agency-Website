import { INDUSTRIES } from '../data/agencyData';
import { IndustryMiniPicture } from './IndustryIllustrations';

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative bg-[#171717] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
            Industries We Serve
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
            We Create Digital Experiences{' '}
            <span className="italic text-[#D6AD55]">for Every Business.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.name}
              className="group flex items-center gap-4 rounded-sm border border-white/10 bg-[#0E0E0E] p-4 transition-colors duration-200 hover:border-[#D6AD55]/55 sm:p-5"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg shadow-md shadow-black/40 transition-transform duration-200 group-hover:scale-105">
                <IndustryMiniPicture iconName={industry.iconName} />
              </div>
              <span className="text-sm font-medium leading-snug text-white/92">
                {industry.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
