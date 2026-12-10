import React, { useEffect, useState } from 'react';
import { RikoBrandLogo, MenuIcon, CloseIcon } from './IconsAndMotifs';

const NAV_ITEMS = [
  { label: 'Leadership', href: '#leadership' },
  { label: 'About Us', href: '#about' },
  { label: 'Donate', href: '#donate' },
  { label: 'Contact Us', href: '#contact' },
];

/**
 * Sticky Header Navigation
 * - Jakob's Law: Familiar top bar with logo left, centered/right nav links, distinct CTA right.
 * - Miller's Law: Strictly 4 navigation links to prevent cognitive overload.
 * - Fitts's Law: MR Login stays anchored at the fixed top-right position with >= 44px touch target.
 */
export function Navbar({ onOpenMrLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0B3A75]/10 bg-[#FAF8F3]/88 backdrop-blur-md shadow-[0_8px_30px_-10px_rgba(8,42,87,0.1)]'
          : 'border-b border-transparent bg-[#FAF8F3]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <RikoBrandLogo darkText />

        {/* Center/Right: Desktop Navigation (4 items — Miller's Law) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-gold inline-flex min-h-[44px] items-center px-1 text-[15px] font-medium text-[#12233D] transition-colors duration-200 hover:text-[#0B3A75]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Fixed Top-Right: MR Login + Mobile Toggle (Fitts's Law: >= 44px height) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenMrLogin}
            className="btn-riko inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#0B3A75] bg-[#0B3A75] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:border-[#082A57] hover:bg-[#082A57] sm:px-5"
          >
            MR Login
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0B3A75]/15 bg-white text-[#0B3A75] transition-colors hover:border-[#C9A24B] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#0B3A75]/10 bg-[#FAF8F3]/98 px-4 pb-6 pt-3 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium text-[#12233D] transition-colors hover:bg-[#EAF1FA] hover:text-[#0B3A75]"
              >
                <span>{item.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24B]" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
