/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FounderSection } from './components/FounderSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProcessSection } from './components/ProcessSection';
import { PackagesSection } from './components/PackagesSection';
import { SocialBannerSection } from './components/SocialBannerSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [presetService, setPresetService] = useState<string | undefined>(undefined);
  const [presetBudget, setPresetBudget] = useState<string | undefined>(undefined);
  const [presetVersion, setPresetVersion] = useState(0);

  const scrollToContact = (service?: string, budget?: string) => {
    if (service) setPresetService(service);
    if (budget) setPresetBudget(budget);
    setPresetVersion((v) => v + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Header onOpenQuote={() => scrollToContact()} />

      <main>
        <HeroSection onOpenQuote={() => scrollToContact()} />
        <AboutSection />
        <FounderSection />
        <ServicesSection
          onSelectServiceQuote={(serviceName) => scrollToContact(serviceName)}
        />
        <PortfolioSection />
        <TestimonialsSection />
        <IndustriesSection />
        <WhyChooseSection />
        <ProcessSection />
        <PackagesSection
          onSelectPackage={(budgetChoice, servicePreset) =>
            scrollToContact(servicePreset, budgetChoice)
          }
        />
        <SocialBannerSection />
        <ContactSection
          presetService={presetService}
          presetBudget={presetBudget}
          presetVersion={presetVersion}
        />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
