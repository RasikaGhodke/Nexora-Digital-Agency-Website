import { useState } from 'react';
import {
  Compass,
  Code2,
  Eye,
  MessageSquareText,
  PenTool,
  Rocket,
} from 'lucide-react';
import { WORKING_PROCESS } from '../data/agencyData';

const STEP_IMAGES = [
  '/src/assets/images/process_understand_1798629635995.jpg',
  '/src/assets/images/process_plan_1798629636735.jpg',
  '/src/assets/images/process_design_1798629636095.jpg',
  '/src/assets/images/process_develop_1798629636893.jpg',
  '/src/assets/images/process_review_1798629635315.jpg',
  '/src/assets/images/process_launch_1798629637345.jpg',
];

const STEP_FALLBACK_ICONS = [
  MessageSquareText,
  Compass,
  PenTool,
  Code2,
  Eye,
  Rocket,
];

export function ProcessSection() {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section
      id="process"
      className="relative bg-[#F7F3EA] py-20 text-[#080808] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#9A7426] uppercase">
            How We Work
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#080808]">
            Our Working <span className="italic text-[#9A7426]">Process</span>
          </h2>
          <p className="mt-3 text-sm text-[#171717]/70 sm:text-base">
            A clear six-step journey from your initial idea to a launched digital presence.
          </p>
        </div>

        {/* 6-Step Editorial Timeline with Colourful Miniature Pictures */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKING_PROCESS.map((item, idx) => {
            const FallbackIcon = STEP_FALLBACK_ICONS[idx];
            const imageFailed = failedImages[idx];

            return (
              <div
                key={item.step}
                className="group relative flex flex-col justify-between rounded-sm border border-[#080808]/12 bg-white p-7 transition-colors duration-200 hover:border-[#D6AD55]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-3xl font-semibold text-[#9A7426] tabular-nums">
                      {item.step}
                    </span>

                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#080808]/10 bg-[#F7F3EA] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {!imageFailed ? (
                        <img
                          src={STEP_IMAGES[idx]}
                          alt={`${item.title} step illustration`}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [idx]: true }))
                          }
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#080808] text-[#D6AD55]">
                          <FallbackIcon className="h-7 w-7" />
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-[0.08em] text-[#080808] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#171717]/75">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 h-[2px] w-12 bg-[#D6AD55]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
