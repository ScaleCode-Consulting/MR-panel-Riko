import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, GoldRingMotif, MoleculeLineArt } from './IconsAndMotifs';

const STATS = [
  { value: 20, suffix: '+', label: 'Manufacturing Units' },
  { value: 1000, suffix: '+', label: 'Upcoming Products' },
  { value: 200, suffix: '+', label: 'Upcoming Employments' },
  { value: 100, suffix: '+', label: 'Distributors' },
];

function AnimatedStat({ value, suffix, active }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || prefersReduced) return;

    const duration = 1500;
    let start = null;
    let frameId;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, prefersReduced, value]);

  const shownValue = prefersReduced ? value : display;

  return (
    <span className="stat-number">
      {shownValue}
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
}

/**
 * Dark Rounded "Real Impact" Stats Band
 */
export function StatsBand() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTriggered(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Growth and Impact Metrics"
      className="stats-section"
    >
      <div className="stats-band">
        <div
          className="motif-bg"
          style={{ right: -56, top: -64, opacity: 0.07 }}
        >
          <GoldRingMotif style={{ width: 288, height: 288 }} strokeColor="#E6CF8E" />
        </div>
        <div
          className="motif-bg"
          style={{ left: -40, bottom: -48, opacity: 0.06 }}
        >
          <MoleculeLineArt style={{ width: 240, height: 208 }} strokeColor="#E6CF8E" />
        </div>

        <div className="stats-inner">
          <div className="stats-heading-block">
            <p className="stats-eyebrow">Growing Footprint</p>
            <h2 className="font-display text-scale-28 stats-title">
              Real Impact.
              <br />
              Across India.
            </h2>
          </div>

          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-item">
                <AnimatedStat value={stat.value} suffix={stat.suffix} active={triggered} />
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div style={{ flexShrink: 0 }}>
            <a href="#contact" className="btn-riko btn-white">
              <span>Partner With Us</span>
              <ArrowRightIcon className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
