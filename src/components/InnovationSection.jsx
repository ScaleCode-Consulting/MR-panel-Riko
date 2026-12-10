import React from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  FlaskMotif,
  InnovationIcon,
  MoleculeLineArt,
  QualityIcon,
  TrustIcon,
} from './IconsAndMotifs';

const INNOVATION_HIGHLIGHTS = [
  {
    title: 'Targeted Formulations',
    body: 'Developing stable, patient-friendly therapies designed for consistent efficacy.',
    Icon: InnovationIcon,
  },
  {
    title: 'Verified Precision',
    body: 'Every batch is backed by stringent analytical testing and quality controls.',
    Icon: QualityIcon,
  },
  {
    title: 'Clinical Integrity',
    body: 'Research guided by healthcare professionals and transparent standards.',
    Icon: TrustIcon,
  },
];

/**
 * Innovation Section
 * - Cognitive Load: 1 focused theme, concise 2-line cards, generous whitespace.
 * - Gestalt Similarity: Uniform icon wells (#EAF1FA) and 24px card radius.
 */
export function InnovationSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="innovation"
      ref={ref}
      className={`reveal-section relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Faint Logo Motifs (< 8% opacity) */}
      <div className="pointer-events-none absolute left-6 top-16 opacity-[0.06]">
        <FlaskMotif className="h-52 w-48" />
      </div>
      <div className="pointer-events-none absolute -right-12 bottom-10 opacity-[0.06]">
        <MoleculeLineArt className="h-56 w-64" />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Intro */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B3A75]">
            Research &amp; Development
          </p>
          <h2 className="text-scale-40 mt-3 font-extrabold tracking-tight text-[#12233D]">
            Innovating Today for a{' '}
            <span className="text-[#9B7420]">Healthier Tomorrow.</span>
          </h2>
          <p className="text-scale-16 mx-auto mt-4 max-w-[60ch] text-[#5B6B80]">
            Where molecules become miracles — combining modern formulation science with dependable access for clinicians and patients.
          </p>
        </div>

        {/* Visual + 3 Focus Pillars */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#0B3A75]/10 bg-white shadow-[0_20px_50px_-14px_rgba(11,58,117,0.12)]">
              <img
                src="/images/innovation-lab.jpg"
                alt="Precision borosilicate flasks and sterile analytical glass vials in natural laboratory daylight"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            {INNOVATION_HIGHLIGHTS.map(({ title, body, Icon }) => (
              <div key={title} className="riko-card flex items-start gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1FA] text-[#0B3A75]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#12233D]">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-[54ch] text-[15px] leading-relaxed text-[#5B6B80]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
