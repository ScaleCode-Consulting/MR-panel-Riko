import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { GoldRingMotif } from './IconsAndMotifs';

const LEADERS = [
  {
    name: 'Dr. Rittik Paul',
    role: 'Co-Founder and Director',
    initials: 'RP',
    image: '/images/rittik-paul.png',
    focus: 'Driving pharmaceutical research, formulation integrity, and medical excellence.',
  },
  {
    name: 'Koushik Paul',
    role: 'Co-Founder and Director',
    initials: 'KP',
    image: '/images/koushik-paul.png',
    focus: 'Leading pan-India operations, manufacturing partnerships, and healthcare access.',
  },
];

/**
 * Leadership Section
 * - Miller's Law: Strictly 2 leadership cards for effortless scanning.
 * - Gestalt Similarity & Proximity: Identical card geometry, portrait placeholders,
 *   and tightly grouped name/title/bio typography.
 */
export function LeadershipSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="leadership"
      ref={ref}
      className={`reveal-section relative overflow-hidden py-16 sm:py-20 lg:py-24 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B3A75]">
            Leadership
          </p>
          <h2 className="text-scale-40 mt-3 font-extrabold tracking-tight text-[#12233D]">
            Guided by Founders Who Care
          </h2>
          <p className="text-scale-16 mx-auto mt-4 max-w-[56ch] text-[#5B6B80]">
            Two brothers united by scientific discipline and a deep commitment to accessible healthcare across India.
          </p>
        </div>

        {/* 2 Symmetrical Cards */}
        <div className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 gap-8 md:grid-cols-2">
          {LEADERS.map((leader) => (
            <article
              key={leader.name}
              className="riko-card group flex flex-col overflow-hidden p-6 sm:p-8"
            >
              {/* Portrait Frame */}
              {leader.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#0B3A75]/10 bg-[#FAF8F3]">
                  <img
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#0B3A75]/10 bg-gradient-to-br from-[#EAF1FA] via-[#F4F7FB] to-[#FAF8F3]"
                  role="img"
                  aria-label={`Portrait placeholder for ${leader.name}, ${leader.role}`}
                >
                  <div className="pointer-events-none absolute -right-10 -bottom-10 opacity-20">
                    <GoldRingMotif className="h-44 w-44" />
                  </div>

                  <div className="relative flex flex-col items-center gap-3">
                    {/* Minimal Portrait Silhouette + Monogram */}
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#C9A24B]/60 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <span className="font-display text-2xl font-bold text-[#0B3A75]">
                        {leader.initials}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#0B3A75]/12 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5B6B80]">
                      Photo Placeholder
                    </span>
                  </div>
                </div>
              )}

              {/* Leader Details */}
              <div className="mt-6">
                <h3 className="font-display text-scale-28 font-bold tracking-tight text-[#12233D]">
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#9B7420]">
                  {leader.role}
                </p>
                <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-[#5B6B80]">
                  {leader.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
