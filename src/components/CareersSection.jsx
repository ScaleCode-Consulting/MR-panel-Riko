import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, GoldRingMotif } from './IconsAndMotifs';

/**
 * Careers Section
 * - Hick's Law: Single clear primary CTA ("Explore Opportunities").
 * - Cognitive Load: Headline under 10 words, short supportive paragraph, breathable surface.
 */
export function CareersSection({ onOpenCareers }) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="careers"
      ref={ref}
      className={`reveal-section px-4 py-8 sm:px-6 lg:px-10 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-[#0B3A75]/10 bg-[#EAF1FA]/65 px-6 py-12 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-16 -bottom-20 opacity-[0.08]">
          <GoldRingMotif className="h-72 w-72" />
        </div>

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[650px]">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B3A75]">
              Careers at RIKO Labs
            </p>
            <h2 className="text-scale-28 sm:text-scale-40 mt-3 font-extrabold tracking-tight text-[#12233D]">
              Grow With Us. Innovate With Purpose. Build a Healthier Tomorrow.
            </h2>
            <p className="text-scale-16 mt-4 max-w-[60ch] text-[#5B6B80]">
              With 200+ upcoming roles across research, quality assurance, and distribution, join a purpose-led team expanding from West Bengal across India.
            </p>
          </div>

          {/* Fitts's Law: Large >= 50px tall pill CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenCareers}
              className="btn-riko inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0B3A75] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(11,58,117,0.35)] hover:bg-[#082A57]"
            >
              <span>Join Our Team</span>
              <ArrowRightIcon className="btn-arrow h-4 w-4 text-[#E6CF8E]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
