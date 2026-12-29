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
    tintClass: 'pillar-icon-well--blue',
  },
  {
    title: 'Quality',
    description: 'Rigorous standards across every formulation and unit.',
    Icon: QualityIcon,
    tintClass: 'pillar-icon-well--gold',
  },
  {
    title: 'Trust',
    description: 'Guided by scientific integrity and reliable care.',
    Icon: TrustIcon,
    tintClass: 'pillar-icon-well--blue',
  },
  {
    title: 'Humanity',
    description: 'Making quality medicines accessible across India.',
    Icon: HumanityIcon,
    tintClass: 'pillar-icon-well--gold',
  },
];

/**
 * Floating 4-Pillar Card
 */
export function PillarCard() {
  return (
    <section aria-label="Core Pillars" className="pillar-section">
      <div className="pillar-enter pillar-card">
        <div className="pillar-grid">
          {PILLARS.map(({ title, description, Icon, tintClass }) => (
            <div key={title} className="pillar-item">
              <div className={`pillar-icon-well ${tintClass}`}>
                <Icon style={{ width: 24, height: 24 }} />
              </div>
              <div>
                <h2 className="font-display pillar-title">{title}</h2>
                <p className="pillar-desc">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
