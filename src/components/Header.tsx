import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/agencyData';

interface HeaderProps {
  onOpenQuote: (servicePreset?: string) => void;
}

export function Header({ onOpenQuote }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#D6AD55]/25'
          : 'bg-[#080808] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Original NEXORA Logo (preserved proportions, seamless black integration) */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-[#D6AD55]"
          aria-label="NEXORA Digital Agency — Home"
        >
          <img
            src={BRAND.logoUrl}
            alt="NEXORA Digital Agency Logo"
            className="h-12 w-12 shrink-0 object-contain mix-blend-lighten sm:h-13 sm:w-13"
            referrerPolicy="no-referrer"
          />
          <span className="hidden whitespace-nowrap font-serif text-lg font-semibold tracking-wider text-white sm:inline-block xl:text-xl">
            NEXORA
          </span>
        </a>

        {/* Center: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                title={item.fullLabel}
                onClick={() => handleNavClick(item.href)}
                className={`relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D6AD55]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D6AD55] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-sm bg-[#D6AD55] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A] lg:inline-flex"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#D6AD55]/30 text-white transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#D6AD55]/20 bg-[#0D0D0D] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#D6AD55]' : 'text-white/85 hover:text-[#D6AD55]'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                  <span aria-hidden="true" className="text-xs text-[#D6AD55]/60">
                    →
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#D6AD55] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition-colors hover:bg-[#E4C57A]"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
