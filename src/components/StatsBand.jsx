import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, GoldRingMotif, MoleculeLineArt } from './IconsAndMotifs';

const STATS = [
  { value: 20, suffix: '+', label: 'Manufacturing Units' },
  { value: 1000, suffix: '+', label: 'Upcoming Products' },
  { value: 200, suffix: '+', label: 'Upcoming Employments' },
  { value: 100, suffix: '+', label: 'Distributors' },
];

/**
 * Animated Count-Up Number
 * Counts from 0 to target over 1.5s when scrolled into view.
 * Respects prefers-reduced-motion by jumping straight to the final number.
 */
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
      // Cubic ease-out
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
    <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[40px]">
      {shownValue}
      <span className="text-[#E6CF8E]">{suffix}</span>
    </span>
  );
}

/**
 * Dark Rounded "Real Impact" Stats Band (AgriNova Reference)
 * - Gestalt Figure/Ground: Deep navy (#082A57 / #0B3A75) rounded container stands out against #FAF8F3.
 * - Miller's Law: Strictly 4 high-impact metrics separated by thin dividers.
 * - WCAG AA Contrast: White text & light gold (#E6CF8E) numerals on deep navy.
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
    <section ref={sectionRef} aria-label="Growth and Impact Metrics" className="px-4 py-6 sm:px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#082A57] via-[#0B3A75] to-[#082A57] px-6 py-10 shadow-[0_24px_60px_-14px_rgba(8,42,87,0.35)] sm:px-10 sm:py-12 lg:px-12">
        {/* Subtle Decorative Motifs (< 8% opacity) */}
        <div className="pointer-events-none absolute -right-14 -top-16 opacity-[0.07]">
          <GoldRingMotif className="h-72 w-72" strokeColor="#E6CF8E" />
        </div>
        <div className="pointer-events-none absolute -left-10 -bottom-12 opacity-[0.06]">
          <MoleculeLineArt className="h-52 w-60" strokeColor="#E6CF8E" />
        </div>

        <div className="relative z-10 flex flex-col gap-10 xl:flex-row xl:items-center xl:justify-between">
          {/* Heading */}
          <div className="max-w-xs shrink-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E6CF8E]">
              Growing Footprint
            </p>
            <h2 className="font-display text-scale-28 mt-2 font-extrabold tracking-tight text-white">
              Real Impact.
              <br />
              Across India.
            </h2>
          </div>

          {/* 4 Stats with thin vertical dividers */}
          <div className="grid flex-1 grid-cols-2 gap-y-8 divide-y divide-white/12 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-center ${
                  idx === 0 ? 'sm:pl-0 sm:pr-5' : 'sm:px-5'
                } ${idx >= 2 ? 'pt-6 sm:pt-0' : 'pt-0'} ${idx % 2 === 1 ? 'pl-4 sm:pl-5' : 'pr-4 sm:pr-5'}`}
              >
                <AnimatedStat value={stat.value} suffix={stat.suffix} active={triggered} />
                <p className="mt-1.5 text-sm font-medium text-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Single Primary Action (Hick's Law) — >= 48px high (Fitts's Law) */}
          <div className="shrink-0">
            <a
              href="#contact"
              className="btn-riko inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#0B3A75] shadow-md hover:bg-[#FAF8F3] sm:w-auto"
            >
              <span>Partner With Us</span>
              <ArrowRightIcon className="btn-arrow h-4 w-4 text-[#9B7420]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
