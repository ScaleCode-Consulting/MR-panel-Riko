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
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container-riko navbar-inner">
        <RikoBrandLogo darkText />

        <nav aria-label="Primary Navigation" className="navbar-desktop-nav">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link-gold">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            onClick={onOpenMrLogin}
            className="btn-riko mr-login-btn"
          >
            MR Login
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <CloseIcon style={{ width: 20, height: 20 }} />
            ) : (
              <MenuIcon style={{ width: 20, height: 20 }} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <nav aria-label="Mobile Navigation" className="mobile-drawer-nav">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="mobile-drawer-link"
              >
                <span>{item.label}</span>
                <span className="gold-dot" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
