import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/agencyData';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <footer className="border-t border-[#D6AD55]/25 bg-[#050505] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={BRAND.logoUrl}
                alt="NEXORA Digital Agency Logo"
                className="h-16 w-16 shrink-0 object-contain mix-blend-lighten"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-serif text-lg font-semibold tracking-wider text-white">
                  NEXORA
                </p>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
                  Digital Agency
                </p>
              </div>
            </a>

            <p className="mt-4 font-serif text-sm italic text-[#D6AD55]">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-xs leading-[1.8] text-white/62">
              Creative website design, landing page development and digital solutions for modern
              businesses.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D6AD55] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#D6AD55]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D6AD55] uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              {[
                'Website Development',
                'Landing Page Creation',
                'Graphic Design',
                'Branding',
              ].map((item) => (
                <li key={item}>
                  <a href="#services" className="transition-colors hover:text-[#D6AD55]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Founder & Location */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D6AD55] uppercase">
              Agency Details
            </h3>
            <div className="mt-5 space-y-4 text-sm text-white/72">
              <div>
                <p className="font-semibold text-white">{BRAND.founder}</p>
                <p className="text-xs text-[#D6AD55]">{BRAND.designation}</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-white/45 uppercase">Location</p>
                <p className="mt-0.5 text-white/80">{BRAND.location}.</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-white/45 uppercase">WhatsApp</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-white/80 transition-colors hover:text-[#D6AD55]"
                >
                  {BRAND.whatsappNumberDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>{BRAND.copyright}</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="cursor-pointer transition-colors hover:text-[#D6AD55]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="cursor-pointer transition-colors hover:text-[#D6AD55]"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="relative max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#D6AD55]/35 bg-[#121212] p-7 text-white shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close legal policy"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 id="legal-modal-title" className="pr-8 font-serif text-2xl font-semibold text-[#D6AD55]">
              {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>

            {legalDoc === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/78">
                <p>
                  NEXORA Digital Agency respects your privacy. Information submitted through our
                  contact and enquiry form (such as your name, business name, phone number, email
                  address and project details) is used solely to respond to your enquiry and
                  discuss requested digital services.
                </p>
                <p>
                  We do not sell or share your contact details with unrelated third parties. For
                  questions about your submitted enquiry details, please contact us directly on
                  WhatsApp at {BRAND.whatsappNumberDisplay}.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/78">
                <p>
                  All project scopes, timelines, revisions, deliverables and quotations from
                  NEXORA Digital Agency are mutually discussed and agreed upon before project
                  commencement.
                </p>
                <p>
                  Portfolio items shown on this website link to live projects delivered for
                  respective clients. Original brand names, logos and uploaded project visuals
                  remain the property of their respective owners.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
