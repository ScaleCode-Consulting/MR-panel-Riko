import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, HumanityIcon, DnaHelixMotif } from './IconsAndMotifs';

/**
 * Social Commitment & Donate Section
 * - Partnership with NEXT GEN CARE FOUNDATION
 * - Exact copy: "Together for Better Healthcare. Together for a Better Society."
 * - Single high-contrast "Donate" CTA (Hick's Law & Fitts's Law).
 */
export function SocialCommitmentSection({ onOpenDonate }) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="donate"
      ref={ref}
      className={`reveal-section relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="pointer-events-none absolute left-4 top-10 opacity-[0.05]">
        <DnaHelixMotif className="h-72 w-40" />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="riko-card relative overflow-hidden p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[660px]">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF3E0] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#9B7420]">
                <HumanityIcon className="h-4 w-4" />
                <span>Social Commitment</span>
              </div>

              <h2 className="text-scale-40 mt-4 font-extrabold tracking-tight text-[#12233D]">
                Together for Better Healthcare.
                <br />
                <span className="text-[#0B3A75]">Together for a Better Society.</span>
              </h2>

              <p className="text-scale-16 mt-4 max-w-[62ch] text-[#5B6B80]">
                In partnership with{' '}
                <strong className="font-semibold text-[#12233D]">
                  NEXT GEN CARE FOUNDATION
                </strong>
                , we extend essential health awareness, preventive screenings, and medicine access to underserved communities.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
              <button
                type="button"
                onClick={onOpenDonate}
                className="btn-riko inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0B3A75] px-8 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_-8px_rgba(11,58,117,0.4)] hover:bg-[#082A57]"
              >
                <span>Donate</span>
                <ArrowRightIcon className="btn-arrow h-4 w-4 text-[#E6CF8E]" />
              </button>
              <span className="text-xs font-medium text-[#5B6B80]">
                Supporting NEXT GEN CARE FOUNDATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
