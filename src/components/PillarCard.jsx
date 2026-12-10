import React from 'react';
import {
  InnovationIcon,
  QualityIcon,
  TrustIcon,
  HumanityIcon,
} from './IconsAndMotifs';

const PILLARS = [
  {
    title: 'Innovation',
    description: 'Advancing therapies where molecules become miracles.',
    Icon: InnovationIcon,
    tint: 'bg-[#EAF1FA] text-[#0B3A75]',
  },
  {
    title: 'Quality',
    description: 'Rigorous standards across every formulation and unit.',
    Icon: QualityIcon,
    tint: 'bg-[#FAF3E0] text-[#9B7420]',
  },
  {
    title: 'Trust',
    description: 'Guided by scientific integrity and reliable care.',
    Icon: TrustIcon,
    tint: 'bg-[#EAF1FA] text-[#0B3A75]',
  },
  {
    title: 'Humanity',
    description: 'Making quality medicines accessible across India.',
    Icon: HumanityIcon,
    tint: 'bg-[#FAF3E0] text-[#9B7420]',
  },
];

/**
 * Floating 4-Pillar Card (Overlapping Hero Bottom — AgriNova Structural Match)
 * - Miller's Law: Strictly 4 concise pillars.
 * - Gestalt Common Region & Similarity: Enclosed in one rounded 24px white card
 *   with uniform icon-title-description geometry and thin dividers.
 */
export function PillarCard() {
  return (
    <section aria-label="Core Pillars" className="relative z-20 -mt-12 px-4 sm:-mt-16 sm:px-6 lg:px-10">
      <div className="pillar-enter mx-auto max-w-[1200px] rounded-[24px] border border-[#0B3A75]/10 bg-white shadow-[0_24px_60px_-12px_rgba(8,42,87,0.12),0_4px_16px_-4px_rgba(11,58,117,0.06)]">
        <div className="grid grid-cols-1 divide-y divide-[#0B3A75]/10 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {PILLARS.map(({ title, description, Icon, tint }, idx) => (
            <div
              key={title}
              className={`group flex items-start gap-4 p-6 transition-colors duration-200 hover:bg-[#FAF8F3]/70 sm:p-7 ${
                idx === 0 ? 'rounded-t-[24px] lg:rounded-l-[24px] lg:rounded-tr-none' : ''
              } ${idx === PILLARS.length - 1 ? 'rounded-b-[24px] lg:rounded-r-[24px] lg:rounded-bl-none' : ''} ${
                idx >= 2 ? 'md:border-t md:border-[#0B3A75]/10 lg:border-t-0' : ''
              }`}
            >
              {/* Gestalt Proximity: icon tightly paired with its title & one-line copy */}
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${tint}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-[17px] font-bold tracking-tight text-[#12233D]">
                  {title}
                </h2>
                <p className="mt-1 text-[14px] leading-snug text-[#5B6B80]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
