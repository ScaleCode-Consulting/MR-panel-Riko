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
 */
export function LeadershipSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="leadership"
      ref={ref}
      className={`reveal-section leadership-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-riko">
        <div className="section-intro-center" style={{ maxWidth: 640 }}>
          <p className="section-eyebrow">Leadership</p>
          <h2 className="text-scale-40 section-title">Guided by Founders Who Care</h2>
          <p
            className="text-scale-16 section-intro-copy"
            style={{ maxWidth: '56ch' }}
          >
            Two brothers united by scientific discipline and a deep commitment to accessible healthcare across India.
          </p>
        </div>

        <div className="leadership-grid">
          {LEADERS.map((leader) => (
            <article key={leader.name} className="riko-card leader-card">
              {leader.image ? (
                <div className="leader-portrait-frame">
                  <img
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    loading="lazy"
                    className="leader-portrait-img"
                  />
                </div>
              ) : (
                <div
                  className="leader-portrait-frame leader-portrait-frame--placeholder"
                  role="img"
                  aria-label={`Portrait placeholder for ${leader.name}, ${leader.role}`}
                >
                  <div
                    className="motif-bg"
                    style={{ right: -40, bottom: -40, opacity: 0.2 }}
                  >
                    <GoldRingMotif style={{ width: 176, height: 176 }} />
                  </div>
                  <span className="font-display" style={{ fontSize: 24, fontWeight: 700, color: 'var(--color-navy-primary)' }}>
                    {leader.initials}
                  </span>
                </div>
              )}

              <div>
                <h3 className="font-display text-scale-28 leader-name">{leader.name}</h3>
                <p className="leader-role">{leader.role}</p>
                <p className="leader-focus">{leader.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
