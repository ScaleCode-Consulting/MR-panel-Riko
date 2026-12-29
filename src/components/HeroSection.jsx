import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  DnaHelixMotif,
  GoldRingMotif,
  MoleculeLineArt,
} from './IconsAndMotifs';

const SLIDE_DURATION_MS = 6000;

const SLIDES = [
  {
    id: 'research',
    eyebrow: 'Driven by Innovation. Guided by Trust.',
    headlineLine1: 'Rooted in Research.',
    headlineLine2Prefix: 'Built for ',
    headlineAccent: 'Better Health.',
    subtext:
      'Where molecules become miracles — advancing modern pharmaceutical formulations to rewrite the future of human healing.',
    primaryCta: { label: 'Explore Our Story', href: '#about' },
    secondaryCta: { label: 'Contact Us', href: '#contact' },
    image: '/images/hero-lab.jpg',
    imagePositionClass: 'hero-slide-img--right',
    theme: 'light',
    badge: {
      eyebrow: 'Research & Development',
      title: 'Precision Formulation Lab',
      detail: 'Advancing Therapies. Elevating Lives.',
    },
  },
  {
    id: 'innovation',
    eyebrow: 'Next-Generation Therapeutics',
    headlineLine1: 'Reimagining Cure',
    headlineLine2Prefix: 'Through ',
    headlineAccent: 'Innovation.',
    subtext:
      'Combining clinical rigor with patient-first formulation science to deliver safer, more effective medicines across India.',
    primaryCta: { label: 'Explore Innovation', href: '#innovation' },
    secondaryCta: { label: 'Meet Our Founders', href: '#leadership' },
    image: '/images/innovation-lab.jpg',
    imagePositionClass: 'hero-slide-img--center',
    theme: 'dark',
    badge: {
      eyebrow: 'Therapeutic Focus',
      title: 'Evidence-Led Science',
      detail: 'Modern delivery & clinical reliability.',
    },
  },
  {
    id: 'quality',
    eyebrow: 'Uncompromising Standards',
    headlineLine1: 'Every Formulation.',
    headlineLine2Prefix: 'Tested for ',
    headlineAccent: 'Purity.',
    subtext:
      'Strict quality assurance and sterile manufacturing partnerships ensure every dose meets the highest standards of safety and efficacy.',
    primaryCta: { label: 'Our Quality Promise', href: '#about' },
    secondaryCta: { label: 'Partner With Us', href: '#contact' },
    image: '/images/about-research.jpg',
    imagePositionClass: 'hero-slide-img--center',
    theme: 'light',
    badge: {
      eyebrow: 'Quality Assurance',
      title: 'Rigorous Batch Testing',
      detail: 'Consistent safety in every unit.',
    },
  },
  {
    id: 'foundation',
    eyebrow: 'NEXT GEN CARE FOUNDATION',
    headlineLine1: 'Together for Care.',
    headlineLine2Prefix: 'Healthier ',
    headlineAccent: 'Communities.',
    subtext:
      'Extending preventive health screenings, medical awareness, and essential medicine access to underserved communities across India.',
    primaryCta: { label: 'Support the Foundation', href: '#donate' },
    secondaryCta: { label: 'Learn More', href: '#donate' },
    image: '/images/hero-lab.jpg',
    imagePositionClass: 'hero-slide-img--offset',
    theme: 'dark',
    badge: {
      eyebrow: 'Social Commitment',
      title: 'Preventive Care Drives',
      detail: 'Together for a Better Society.',
    },
  },
  {
    id: 'careers',
    eyebrow: 'West Bengal to Pan-India',
    headlineLine1: '200+ New Roles.',
    headlineLine2Prefix: 'Building ',
    headlineAccent: 'Tomorrow.',
    subtext:
      'Join a purpose-driven pharmaceutical team expanding from West Bengal across India in R&D, quality assurance, and distribution.',
    primaryCta: { label: 'Join Our Team', href: '#careers' },
    secondaryCta: { label: 'Connect With Us', href: '#contact' },
    image: '/images/innovation-lab.jpg',
    imagePositionClass: 'hero-slide-img--left',
    theme: 'dark',
    badge: {
      eyebrow: 'Expanding Footprint',
      title: 'Pan-India Healthcare Access',
      detail: 'R&D, QA & Field Leadership.',
    },
  },
];

function ChevronIcon({ direction = 'left' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="20"
      height="20"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <path d="M15 18l-6-6 6-6" />
      ) : (
        <path d="M9 18l6-6-6-6" />
      )}
    </svg>
  );
}

/**
 * Interactive 5-Slide Hero Banner (Pure React + CSS)
 */
export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = SLIDES.length;
  const activeSlide = SLIDES[activeIndex];
  const isDark = activeSlide.theme === 'dark';

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext, activeIndex]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="RIKO Labs Featured Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className={`hero-section ${isDark ? 'hero-section--dark' : 'hero-section--light'}`}
    >
      <div className="hero-bg-layer">
        {SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden="true"
              className={`hero-slide-bg ${active ? 'is-active' : ''}`}
            >
              <img
                src={slide.image}
                alt=""
                className={`hero-slide-img ${slide.imagePositionClass}`}
              />
              <div
                className="hero-gradient"
                style={{
                  background:
                    slide.theme === 'dark'
                      ? 'linear-gradient(95deg, rgba(8,42,87,0.96) 0%, rgba(11,58,117,0.88) 46%, rgba(8,42,87,0.58) 76%, rgba(8,42,87,0.34) 100%)'
                      : 'linear-gradient(90deg, #FAF8F3 0%, rgba(250,248,243,0.96) 44%, rgba(250,248,243,0.72) 72%, rgba(250,248,243,0.24) 100%)',
                }}
              />
            </div>
          );
        })}

        <div
          className="hero-bottom-fade"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(8,42,87,0) 0%, rgba(8,42,87,0.92) 100%)'
              : 'linear-gradient(180deg, rgba(250,248,243,0) 0%, #FAF8F3 100%)',
          }}
        />
      </div>

      <div
        className="hero-motif hero-motif--dna"
        style={{ opacity: isDark ? 0.12 : 0.075 }}
      >
        <div className="motif-float">
          <DnaHelixMotif style={{ height: 400, width: 210 }} animated />
        </div>
      </div>
      <div
        className="hero-motif hero-motif--molecule"
        style={{ opacity: isDark ? 0.1 : 0.07 }}
      >
        <div className="motif-float">
          <MoleculeLineArt style={{ height: 192, width: 224 }} animated />
        </div>
      </div>
      <div
        className="hero-motif hero-motif--ring"
        style={{ opacity: isDark ? 0.1 : 0.06 }}
      >
        <GoldRingMotif style={{ height: 256, width: 256 }} />
      </div>

      <div className="container-riko hero-foreground">
        <div className="hero-grid">
          <div key={activeSlide.id} className="hero-copy-col">
            <div className="hero-copy-inner">
              <div
                className={`hero-stagger hero-stagger-1 hero-eyebrow ${
                  isDark ? 'hero-eyebrow--dark' : ''
                }`}
              >
                <span className="gold-dot gold-dot--md" aria-hidden="true" />
                <span>{activeSlide.eyebrow}</span>
              </div>

              <h1
                className={`hero-stagger hero-stagger-2 text-scale-64 hero-h1 ${
                  isDark ? 'hero-h1--dark' : ''
                }`}
              >
                {activeSlide.headlineLine1}
                <br />
                {activeSlide.headlineLine2Prefix}
                <span className={`hero-accent ${isDark ? 'hero-accent--dark' : ''}`}>
                  {activeSlide.headlineAccent}
                  <svg
                    viewBox="0 0 260 12"
                    fill="none"
                    className="hero-accent-underline"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8.5C68 3 185 2.5 258 7.5"
                      stroke="#C9A24B"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                  </svg>
                </span>
              </h1>

              <p
                className={`hero-stagger hero-stagger-3 text-scale-16 hero-subtext ${
                  isDark ? 'hero-subtext--dark' : ''
                }`}
              >
                {activeSlide.subtext}
              </p>

              <div className="hero-stagger hero-stagger-4 hero-cta-row">
                <a
                  href={activeSlide.primaryCta.href}
                  className={`btn-riko ${isDark ? 'btn-gold' : 'btn-primary'}`}
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRightIcon className="btn-arrow" />
                </a>

                <a
                  href={activeSlide.secondaryCta.href}
                  className={`btn-riko ${
                    isDark ? 'btn-secondary-dark' : 'btn-secondary-light'
                  }`}
                >
                  <span>{activeSlide.secondaryCta.label}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-badge-col">
            <div
              key={`${activeSlide.id}-badge`}
              className={`hero-stagger hero-stagger-3 hero-badge-card ${
                isDark ? 'hero-badge-card--dark' : ''
              }`}
            >
              <div className="hero-badge-top">
                <span
                  className={`hero-badge-eyebrow ${
                    isDark ? 'hero-badge-eyebrow--dark' : ''
                  }`}
                >
                  {activeSlide.badge.eyebrow}
                </span>
                <span className="gold-dot gold-dot--md" aria-hidden="true" />
              </div>
              <p className="font-display hero-badge-title">{activeSlide.badge.title}</p>
              <p
                className={`hero-badge-detail ${
                  isDark ? 'hero-badge-detail--dark' : ''
                }`}
              >
                {activeSlide.badge.detail}
              </p>
            </div>
          </div>
        </div>

        <div className={`hero-controls ${isDark ? 'hero-controls--dark' : ''}`}>
          <div
            className="hero-tabs"
            role="tablist"
            aria-label="Choose banner slide"
          >
            {SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`hero-tab-btn ${selected ? 'is-selected' : ''} ${
                    isDark ? 'hero-tab-btn--dark' : ''
                  }`}
                >
                  {selected && (
                    <span
                      key={`${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                      className={`hero-tab-fill ${
                        isDark ? 'hero-tab-fill--dark' : ''
                      } ${isPaused ? '' : 'slide-progress-bar'}`}
                    />
                  )}
                </button>
              );
            })}
            <span
              className={`hero-slide-counter ${
                isDark ? 'hero-slide-counter--dark' : ''
              }`}
            >
              0{activeIndex + 1} / 0{slideCount}
            </span>
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className={`hero-arrow-btn ${isDark ? 'hero-arrow-btn--dark' : ''}`}
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className={`hero-arrow-btn ${isDark ? 'hero-arrow-btn--dark' : ''}`}
            >
              <ChevronIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
