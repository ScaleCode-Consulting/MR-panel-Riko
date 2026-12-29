import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, GoldRingMotif, QualityIcon } from './IconsAndMotifs';

/**
 * Split "About / The RIKO Story" Section
 */
export function AboutSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section section-py ${isVisible ? 'is-visible' : ''}`}
    >
      <div
        className="motif-bg"
        style={{ right: -96, top: 48, opacity: 0.06 }}
      >
        <GoldRingMotif style={{ width: 320, height: 320 }} />
      </div>

      <div className="container-riko">
        <div className="about-grid">
          <div className="about-left">
            <p className="section-eyebrow">About RIKO Labs</p>
            <h2 className="text-scale-40 section-title">The RIKO Story</h2>

            <p className="text-scale-16 about-copy">
              Founded by two brothers,{' '}
              <strong style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>
                Dr. Rittik Paul
              </strong>{' '}
              and{' '}
              <strong style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>
                Koushik Paul
              </strong>
              , RIKO Labs and Research Private Limited began with a shared vision of a
              healthier tomorrow through innovation, quality, and trust.
            </p>

            <p className="text-scale-16 about-copy">
              Starting in{' '}
              <strong style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>
                West Bengal
              </strong>
              , our ambition is to grow across India and make quality medicines more
              accessible to every community we serve.
            </p>

            <div className="mission-callout">
              <div className="mission-callout__label">
                <span className="gold-dot gold-dot--md" aria-hidden="true" />
                <span>Our Mission</span>
              </div>
              <p className="font-display text-scale-20 mission-callout__quote">
                &ldquo;Better Healthcare, Stronger Trust, Healthier Lives.&rdquo;
              </p>
            </div>

            <div className="about-cta-wrap">
              <a href="#leadership" className="btn-riko btn-secondary-light">
                <span>Meet Our Founders</span>
                <ArrowRightIcon
                  className="btn-arrow"
                  style={{ color: 'var(--color-gold-accessible)' }}
                />
              </a>
            </div>
          </div>

          <div className="about-right">
            <div className="about-image-frame">
              <img
                src="/images/about-research.jpg"
                alt="Pharmaceutical researchers inspecting sterile vials and tablet formulations in a bright RIKO laboratory"
                loading="lazy"
              />

              <div className="about-glass-card">
                <div className="about-glass-top">
                  <div className="about-glass-icon">
                    <QualityIcon style={{ width: 20, height: 20 }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--color-text-body)',
                      }}
                    >
                      Origin &amp; Vision
                    </p>
                    <p
                      className="font-display"
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'var(--color-text-heading)',
                      }}
                    >
                      West Bengal to Pan-India
                    </p>
                  </div>
                </div>

                <div className="about-glass-meta">
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-text-body)' }}>
                      Focus
                    </p>
                    <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-navy-primary)' }}>
                      Accessible Care
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-text-body)' }}>
                      Standard
                    </p>
                    <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-navy-primary)' }}>
                      Research-Driven
                    </p>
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
