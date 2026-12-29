import React from 'react';
import { GoldRingMotif, RikoBrandLogo } from './IconsAndMotifs';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Footer
 */
export function Footer({ onOpenMrLogin }) {
  return (
    <footer className="site-footer">
      <div
        className="motif-bg"
        style={{ right: -96, top: -96, opacity: 0.06 }}
      >
        <GoldRingMotif style={{ width: 320, height: 320 }} strokeColor="#E6CF8E" />
      </div>

      <div className="container-riko footer-inner">
        <div className="footer-top">
          <div>
            <RikoBrandLogo darkText={false} />
            <p className="footer-tagline">
              Driven by Innovation. Guided by Trust. Better Healthcare, Stronger Trust, Healthier Lives.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="footer-nav">
            <a href="#about" className="footer-link">
              About Us
            </a>
            <a href="#innovation" className="footer-link">
              Innovation
            </a>
            <a href="#leadership" className="footer-link">
              Leadership
            </a>
            <a href="#donate" className="footer-link">
              Donate
            </a>
            <a href="#contact" className="footer-link">
              Contact Us
            </a>
            <button
              type="button"
              onClick={onOpenMrLogin}
              className="footer-mr-btn"
            >
              MR Login
            </button>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {CURRENT_YEAR} RIKO Labs and Research Private Limited. All rights reserved.
          </p>
          <p>West Bengal &bull; Expanding Across India</p>
        </div>
      </div>
    </footer>
  );
}
