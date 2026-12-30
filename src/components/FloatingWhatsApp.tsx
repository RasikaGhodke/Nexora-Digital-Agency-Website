import { getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NEXORA Digital Agency on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#D6AD55]/70 bg-[#080808] text-[#D6AD55] shadow-xl shadow-black/50 transition-transform duration-200 hover:scale-105 hover:bg-[#D6AD55] hover:text-[#080808] focus-visible:outline-[#D6AD55] sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-6.5 sm:w-6.5" />
    </a>
  );
}
