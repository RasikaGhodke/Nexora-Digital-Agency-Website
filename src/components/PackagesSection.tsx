import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES } from '../data/agencyData';

interface PackagesSectionProps {
  onSelectPackage: (packageBudgetLabel: string, servicePreset?: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="relative bg-[#080808] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
            Packages &amp; Solutions
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
            Choose the Right Digital Solution{' '}
            <span className="italic text-[#D6AD55]">for Your Business.</span>
          </h2>
          <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#D6AD55]/90 uppercase">
            Contact Us for a Personalised Quotation.
          </p>
        </div>

        {/* 3 Luxury Package Cards — Zero Invented Prices */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const budgetChoice =
              pkg.id === 'starter'
                ? 'Starter (Landing Page)'
                : pkg.id === 'professional'
                ? 'Professional (Business Website)'
                : 'Premium (Custom Website & Branding)';
            const servicePreset =
              pkg.id === 'starter'
                ? 'Landing Page Creation'
                : 'Website Design & Development';

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-sm p-8 transition-colors duration-200 sm:p-9 ${
                  pkg.featured
                    ? 'border border-[#D6AD55] bg-[#171717]'
                    : 'border border-white/12 bg-[#111111] hover:border-[#D6AD55]/55'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#D6AD55] uppercase">
                      {pkg.label}
                    </span>
                    {pkg.featured && (
                      <span className="text-[11px] font-semibold tracking-[0.12em] text-[#D6AD55] uppercase">
                        Popular Choice
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-semibold text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-white/75">{pkg.subtitle}</p>

                  <div className="my-6 border-y border-white/10 py-4">
                    <p className="text-xs font-medium tracking-[0.12em] text-[#D6AD55] uppercase">
                      Custom Quotation
                    </p>
                    <p className="mt-1 text-xs text-white/55">
                      Tailored to your exact project requirements.
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {pkg.includes.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-white/82">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6AD55]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(budgetChoice, servicePreset)}
                    className={`inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                      pkg.featured
                        ? 'bg-[#D6AD55] text-[#080808] hover:bg-[#E4C57A]'
                        : 'border border-[#D6AD55]/50 text-[#D6AD55] hover:bg-[#D6AD55] hover:text-[#080808]'
                    }`}
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
