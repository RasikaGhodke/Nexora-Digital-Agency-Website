import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#F7F3EA] py-20 text-[#080808] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#9A7426] uppercase">
            Client Feedback
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#080808]">
            What Our <span className="italic text-[#9A7426]">Clients Say</span>
          </h2>
          <p className="mt-3 text-sm text-[#171717]/70 sm:text-base">
            Trusted by Businesses. Driven by Creativity.
          </p>
        </div>

        {/* 3 Luxury Black & Champagne Gold Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-sm border border-[#D6AD55]/30 bg-[#080808] p-7 text-white transition-transform duration-200 hover:-translate-y-1 hover:border-[#D6AD55] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-[#D6AD55]" aria-hidden="true" />
                  {item.ratingConfirmed && (
                    <div
                      className="flex items-center gap-0.5 text-[#D6AD55]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star key={starIdx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  )}
                </div>

                {/* Exact verbatim client review */}
                <blockquote className="mt-6 text-[14.5px] leading-[1.82] text-white/86">
                  &ldquo;{item.review}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-8 border-t border-white/12 pt-5">
                <p className="text-base font-bold text-white">
                  {item.clientName}
                  {item.business && (
                    <span className="font-normal text-[#D6AD55]"> · {item.business}</span>
                  )}
                </p>
                <p className="mt-1 text-xs font-medium text-white/60">
                  {item.projectCategory}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
