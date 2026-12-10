import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, GoldRingMotif, QualityIcon } from './IconsAndMotifs';

/**
 * Split "About / The RIKO Story" Section (AgriNova Split Layout)
 * - Gestalt Continuity: Consistent left-aligned text grid with generous white space.
 * - Cognitive Load: 1 core idea, short paragraphs (60-70 ch), single primary/secondary action.
 */
export function AboutSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Faint decorative gold arc motif (< 8% opacity) */}
      <div className="pointer-events-none absolute -right-24 top-12 opacity-[0.06]">
        <GoldRingMotif className="h-80 w-80" />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative + Mission */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B3A75]">
              About RIKO Labs
            </p>
            <h2 className="text-scale-40 mt-3 font-extrabold tracking-tight text-[#12233D]">
              The RIKO Story
            </h2>

            <p className="text-scale-16 mt-5 max-w-[62ch] text-[#5B6B80]">
              Founded by two brothers, <strong className="font-semibold text-[#12233D]">Dr. Rittik Paul</strong> and{' '}
              <strong className="font-semibold text-[#12233D]">Koushik Paul</strong>, RIKO Labs and Research Private Limited began with a shared vision of a healthier tomorrow through innovation, quality, and trust.
            </p>

            <p className="text-scale-16 mt-4 max-w-[62ch] text-[#5B6B80]">
              Starting in <strong className="font-semibold text-[#12233D]">West Bengal</strong>, our ambition is to grow across India and make quality medicines more accessible to every community we serve.
            </p>

            {/* Mission Callout Card (Gestalt Common Region) */}
            <div className="mt-7 rounded-[20px] border border-[#0B3A75]/12 bg-white p-5 shadow-[0_10px_28px_-10px_rgba(11,58,117,0.1)] sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#C9A24B]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0B3A75]">
                  Our Mission
                </span>
              </div>
              <p className="font-display text-scale-20 mt-2 font-bold text-[#12233D]">
                &ldquo;Better Healthcare, Stronger Trust, Healthier Lives.&rdquo;
              </p>
            </div>

            {/* Hick's Law: Single clear section action; Fitts's Law: >= 48px touch target */}
            <div className="mt-8">
              <a
                href="#leadership"
                className="btn-riko inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#0B3A75]/20 bg-white px-6 py-3 text-[15px] font-semibold text-[#0B3A75] shadow-xs hover:border-[#C9A24B] hover:bg-[#EAF1FA]/50"
              >
                <span>Meet Our Founders</span>
                <ArrowRightIcon className="btn-arrow h-4 w-4 text-[#9B7420]" />
              </a>
            </div>
          </div>

          {/* Right Column: Large Rounded Image + Floating Translucent Glass UI Card */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[26px] border border-[#0B3A75]/10 bg-[#EAF1FA] shadow-[0_24px_60px_-14px_rgba(8,42,87,0.16)]">
              <img
                src="/images/about-research.jpg"
                alt="Pharmaceutical researchers inspecting sterile vials and tablet formulations in a bright RIKO laboratory"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />

              {/* Floating Glass UI Card (AgriNova Visual Reference) */}
              <div className="absolute bottom-4 right-4 left-4 rounded-[20px] border border-white/60 bg-white/85 p-4 shadow-lg backdrop-blur-md sm:left-auto sm:bottom-6 sm:right-6 sm:w-[270px] sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B3A75] text-[#E6CF8E]">
                    <QualityIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B80]">
                      Origin &amp; Vision
                    </p>
                    <p className="font-display text-sm font-bold text-[#12233D]">
                      West Bengal to Pan-India
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[#0B3A75]/10 pt-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#5B6B80]">Focus</p>
                    <p className="text-xs font-bold text-[#0B3A75]">Accessible Care</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#5B6B80]">Standard</p>
                    <p className="text-xs font-bold text-[#0B3A75]">Research-Driven</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
