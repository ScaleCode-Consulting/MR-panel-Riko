import React from 'react';
import { GoldRingMotif, RikoBrandLogo } from './IconsAndMotifs';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Footer
 * - Jakob's Law: Standard familiar footer layout with brand mark, concise anchor links,
 *   and legal entity notice.
 * - WCAG AA: High-contrast white and pale-gold text over deep #082A57 navy.
 */
export function Footer({ onOpenMrLogin }) {
  return (
    <footer className="relative overflow-hidden bg-[#082A57] text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.06]">
        <GoldRingMotif className="h-80 w-80" strokeColor="#E6CF8E" />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-sm">
            <RikoBrandLogo darkText={false} />
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Driven by Innovation. Guided by Trust. Better Healthcare, Stronger Trust, Healthier Lives.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href="#about"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-[#E6CF8E]"
            >
              About Us
            </a>
            <a
              href="#innovation"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-[#E6CF8E]"
            >
              Innovation
            </a>
            <a
              href="#leadership"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-[#E6CF8E]"
            >
              Leadership
            </a>
            <a
              href="#donate"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-[#E6CF8E]"
            >
              Donate
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 transition-colors hover:text-[#E6CF8E]"
            >
              Contact Us
            </a>
            <button
              type="button"
              onClick={onOpenMrLogin}
              className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-[#E6CF8E] transition-colors hover:text-white"
            >
              MR Login
            </button>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} RIKO Labs and Research Private Limited. All rights reserved.
          </p>
          <p>West Bengal &bull; Expanding Across India</p>
        </div>
      </div>
    </footer>
  );
}
