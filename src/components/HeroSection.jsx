import React from 'react';
import {
  ArrowRightIcon,
  DnaHelixMotif,
  GoldRingMotif,
  MoleculeLineArt,
} from './IconsAndMotifs';

/**
 * Hero Section (AgriNova-inspired airy minimal layout)
 * - Visual Hierarchy: Single H1 (64px scale), clear size & weight steps, max 2 font families.
 * - Hick's Law: Maximum 2 buttons visible (1 primary pill + 1 secondary ghost pill).
 * - Fitts's Law: Primary CTA >= 48px height with generous horizontal padding and 16px gap.
 * - Cognitive Load: Headline <= 8 words, subtext under 3 lines at 60-70 characters per line.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF8F3] pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-36 lg:pt-20"
    >
      {/* Background Editorial Photography anchored on the right with warm off-white fade */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/hero-lab.jpg"
          alt=""
          className="h-full w-full object-cover object-right opacity-90"
        />
        {/* Gradient mask ensures crisp WCAG AA text legibility across mobile and desktop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FAF8F3 0%, rgba(250,248,243,0.96) 44%, rgba(250,248,243,0.68) 70%, rgba(250,248,243,0.22) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(180deg, rgba(250,248,243,0) 0%, #FAF8F3 100%)',
          }}
        />
      </div>

      {/* Subtle Logo Motifs (< 8% opacity): animated self-drawing DNA helix & molecule art */}
      <div className="pointer-events-none absolute -right-10 top-6 z-0 hidden opacity-[0.075] lg:block">
        <div className="motif-float">
          <DnaHelixMotif className="h-[400px] w-[210px]" animated />
        </div>
      </div>
      <div className="pointer-events-none absolute left-[46%] top-10 z-0 hidden opacity-[0.07] xl:block">
        <div className="motif-float">
          <MoleculeLineArt className="h-48 w-56" animated />
        </div>
      </div>
      <div className="pointer-events-none absolute -left-24 bottom-8 z-0 opacity-[0.06]">
        <GoldRingMotif className="h-64 w-64" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[660px]">
          {/* Eyebrow Tag */}
          <div className="hero-stagger hero-stagger-1 inline-flex items-center gap-2.5 rounded-full border border-[#0B3A75]/12 bg-[#EAF1FA]/90 px-4 py-2 shadow-xs backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#C9A24B]" aria-hidden="true" />
            <span className="text-[13px] font-semibold tracking-wide text-[#0B3A75] sm:text-sm">
              Driven by Innovation. Guided by Trust.
            </span>
          </div>

          {/* Primary H1: Two-tone headline with gold accent on "Better Health" */}
          <h1 className="hero-stagger hero-stagger-2 text-scale-64 mt-6 font-extrabold tracking-tight text-[#12233D]">
            Rooted in Research.
            <br />
            Built for{' '}
            <span className="relative inline-block text-[#9B7420]">
              Better Health.
              <svg
                viewBox="0 0 260 12"
                fill="none"
                className="absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C68 3 185 2.5 258 7.5"
                  stroke="#C9A24B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </svg>
            </span>
          </h1>

          {/* Concise Supporting Copy (<= 3 lines, 60-70 ch) */}
          <p className="hero-stagger hero-stagger-3 text-scale-16 mt-6 max-w-[54ch] text-[#5B6B80] sm:text-lg">
            Where molecules become miracles. Rewriting the future of human healing.
          </p>

          {/* Hick's Law: Max 2 actions; Fitts's Law: >= 48px high touch targets */}
          <div className="hero-stagger hero-stagger-4 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#about"
              className="btn-riko inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#0B3A75] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(11,58,117,0.45)] hover:bg-[#082A57]"
            >
              <span>Explore Our Story</span>
              <ArrowRightIcon className="btn-arrow h-4 w-4 text-[#E6CF8E]" />
            </a>

            <a
              href="#contact"
              className="btn-riko inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#0B3A75]/25 bg-white/85 px-7 py-3 text-[15px] font-semibold text-[#0B3A75] backdrop-blur-xs hover:border-[#C9A24B] hover:bg-white"
            >
              <span>Contact Us</span>
            </a>
          </div>

          {/* Second Hero Message */}
          <div className="hero-stagger hero-stagger-5 mt-10 inline-flex items-start gap-3 rounded-2xl border border-[#0B3A75]/10 bg-white/80 px-5 py-3.5 shadow-xs backdrop-blur-md">
            <span
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C9A24B]"
              aria-hidden="true"
            />
            <p className="text-scale-14 font-medium text-[#12233D]">
              Reimagining Cure Through Innovation. Advancing Therapies. Elevating Lives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
