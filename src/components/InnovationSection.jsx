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
 */
export function InnovationSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="innovation"
      ref={ref}
      className={`reveal-section section-py ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="motif-bg" style={{ left: 24, top: 64, opacity: 0.06 }}>
        <FlaskMotif style={{ width: 192, height: 208 }} />
      </div>
      <div className="motif-bg" style={{ right: -48, bottom: 40, opacity: 0.06 }}>
        <MoleculeLineArt style={{ width: 256, height: 224 }} />
      </div>

      <div className="container-riko">
        <div className="section-intro-center">
          <p className="section-eyebrow">Research &amp; Development</p>
          <h2 className="text-scale-40 section-title">
            Innovating Today for a{' '}
            <span style={{ color: 'var(--color-gold-accessible)' }}>
              Healthier Tomorrow.
            </span>
          </h2>
          <p className="text-scale-16 section-intro-copy">
            Where molecules become miracles — combining modern formulation science with dependable access for clinicians and patients.
          </p>
        </div>

        <div className="innovation-grid">
          <div className="innovation-media">
            <div className="innovation-image-box">
              <img
                src="/images/innovation-lab.jpg"
                alt="Precision borosilicate flasks and sterile analytical glass vials in natural laboratory daylight"
                loading="lazy"
              />
            </div>
          </div>

          <div className="innovation-list">
            {INNOVATION_HIGHLIGHTS.map(({ title, body, Icon }) => (
              <div key={title} className="riko-card innovation-item">
                <div className="innovation-icon-well">
                  <Icon style={{ width: 24, height: 24 }} />
                </div>
                <div>
                  <h3
                    className="font-display"
                    style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-heading)' }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      marginTop: 4,
                      maxWidth: '54ch',
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: 'var(--color-text-body)',
                    }}
                  >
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
