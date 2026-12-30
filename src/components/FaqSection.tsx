import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/agencyData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-[#F7F3EA] py-20 text-[#080808] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#9A7426] uppercase">
            Questions &amp; Answers
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#080808]">
            Frequently Asked <span className="italic text-[#9A7426]">Questions</span>
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#080808]/12 border-y border-[#080808]/12">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const triggerId = `faq-trigger-${idx}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-[15px] font-semibold text-[#080808] transition-colors hover:text-[#9A7426] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9A7426] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="pb-6 pr-8 text-sm leading-[1.8] text-[#171717]/80 sm:text-[15px]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
