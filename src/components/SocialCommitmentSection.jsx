import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, HumanityIcon, DnaHelixMotif } from './IconsAndMotifs';

/**
 * Social Commitment & Donate Section
 */
export function SocialCommitmentSection({ onOpenDonate }) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="donate"
      ref={ref}
      className={`reveal-section section-py ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="motif-bg" style={{ left: 16, top: 40, opacity: 0.05 }}>
        <DnaHelixMotif style={{ width: 160, height: 288 }} />
      </div>

      <div className="container-riko">
        <div className="riko-card donate-card">
          <div className="donate-inner">
            <div style={{ maxWidth: 660 }}>
              <div className="donate-pill">
                <HumanityIcon style={{ width: 16, height: 16 }} />
                <span>Social Commitment</span>
              </div>

              <h2 className="text-scale-40 section-title" style={{ marginTop: 16 }}>
                Together for Better Healthcare.
                <br />
                <span style={{ color: 'var(--color-navy-primary)' }}>
                  Together for a Better Society.
                </span>
              </h2>

              <p
                className="text-scale-16"
                style={{ marginTop: 16, maxWidth: '62ch', color: 'var(--color-text-body)' }}
              >
                In partnership with{' '}
                <strong style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>
                  NEXT GEN CARE FOUNDATION
                </strong>
                , we extend essential health awareness, preventive screenings, and medicine access to underserved communities.
              </p>
            </div>

            <div className="donate-actions">
              <button
                type="button"
                onClick={onOpenDonate}
                className="btn-riko btn-primary"
                style={{ minHeight: 52, paddingLeft: 32, paddingRight: 32, fontSize: 16 }}
              >
                <span>Donate</span>
                <ArrowRightIcon className="btn-arrow" />
              </button>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-body)' }}>
                Supporting NEXT GEN CARE FOUNDATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
