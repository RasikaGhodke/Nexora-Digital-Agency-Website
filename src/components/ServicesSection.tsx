import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Globe,
  Layout,
  Megaphone,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceItem, getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './SocialIcons';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Globe> = {
  Globe,
  Layout,
  Palette,
  Sparkles,
  Megaphone,
  Briefcase,
};

const SERVICE_IMAGES: Record<string, string> = {
  'website-design': '/src/assets/images/service_web_design_1798629858957.jpg',
  'landing-page': '/src/assets/images/service_landing_page_1798629858984.jpg',
  'graphic-design': '/src/assets/images/service_graphic_design_1798629859444.jpg',
  'branding-solutions': '/src/assets/images/service_branding_1798629859446.jpg',
  'digital-ad-creatives': '/src/assets/images/service_advertising_1798629858644.jpg',
  'portfolio-websites': '/src/assets/images/service_portfolio_1798629858965.jpg',
};

function mapServiceToDropdown(title: string): string {
  if (title.includes('Landing Page')) return 'Landing Page Creation';
  if (title.includes('Graphic')) return 'Graphic Designing';
  if (title.includes('Branding')) return 'Branding';
  if (title.includes('Website')) return 'Website Design & Development';
  return 'Other';
}

export function ServicesSection({ onSelectServiceQuote }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="services"
      className="relative bg-[#171717] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              What We Offer
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Our Creative{' '}
              <span className="italic text-[#D6AD55]">Digital Services</span>
            </h2>
          </div>

          <a
            href={getWhatsAppUrl(
              'Hello NEXORA Digital Agency! I would like to discuss which digital service best fits my business.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#D6AD55]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors duration-200 hover:bg-[#D6AD55] hover:text-[#080808]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>

        {/* 6 Service Cards with Editorial Showcase Pictures */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const imageUrl = SERVICE_IMAGES[service.id];
            const imageFailed = failedImages[service.id];

            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#0E0E0E] transition-colors duration-200 hover:border-[#D6AD55]/55"
              >
                {/* Service Showcase Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141414]">
                  {imageUrl && !imageFailed ? (
                    <img
                      src={imageUrl}
                      alt={`${service.title} visual showcase`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#141414] text-[#D6AD55]">
                      <Icon className="h-10 w-10" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/45 to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D6AD55]/30 bg-[#D6AD55]/10 text-[#D6AD55] transition-colors duration-200 group-hover:bg-[#D6AD55] group-hover:text-[#080808]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#D6AD55]/85 tabular-nums">
                        Service {service.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-white/68">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/85 transition-colors hover:text-[#D6AD55]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(mapServiceToDropdown(service.title))}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-sm bg-[#D6AD55]/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors hover:bg-[#D6AD55] hover:text-[#080808]"
                    >
                      Get a Quote
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Details Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#D6AD55]/40 bg-[#121212] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Preview Banner */}
            {SERVICE_IMAGES[activeService.id] && !failedImages[activeService.id] && (
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#0E0E0E]">
                <img
                  src={SERVICE_IMAGES[activeService.id]}
                  alt={`${activeService.title} preview`}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/35"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveService(null)}
              className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm bg-black/60 text-white/85 backdrop-blur-sm transition-colors hover:bg-black/85 hover:text-white"
              aria-label="Close service details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D6AD55] uppercase">
                Service {activeService.index}
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl"
              >
                {activeService.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-white/78">
                {activeService.details}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D6AD55] uppercase">
                  What&apos;s Included
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6AD55]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const mapped = mapServiceToDropdown(activeService.title);
                    setActiveService(null);
                    onSelectServiceQuote(mapped);
                  }}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D6AD55] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors hover:bg-[#E4C57A]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={getWhatsAppUrl(
                    `Hello NEXORA Digital Agency! I would like to know more about ${activeService.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#D6AD55]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors hover:bg-[#D6AD55]/10"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
