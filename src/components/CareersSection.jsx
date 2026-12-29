import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, GoldRingMotif } from './IconsAndMotifs';

/**
 * Careers Section
 */
export function CareersSection({ onOpenCareers }) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="careers"
      ref={ref}
      className={`reveal-section careers-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="careers-banner">
        <div
          className="motif-bg"
          style={{ right: -64, bottom: -80, opacity: 0.08 }}
        >
          <GoldRingMotif style={{ width: 288, height: 288 }} />
        </div>

        <div className="careers-inner">
          <div style={{ maxWidth: 650 }}>
            <p className="section-eyebrow">Careers at RIKO Labs</p>
            <h2 className="text-scale-40 section-title">
              Grow With Us. Innovate With Purpose. Build a Healthier Tomorrow.
            </h2>
            <p
              className="text-scale-16"
              style={{ marginTop: 16, maxWidth: '60ch', color: 'var(--color-text-body)' }}
            >
              With 200+ upcoming roles across research, quality assurance, and distribution, join a purpose-led team expanding from West Bengal across India.
            </p>
          </div>

          <div style={{ flexShrink: 0 }}>
            <button
              type="button"
              onClick={onOpenCareers}
              className="btn-riko btn-primary"
            >
              <span>Join Our Team</span>
              <ArrowRightIcon className="btn-arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
