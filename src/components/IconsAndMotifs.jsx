import React from 'react';

/**
 * RIKO Brand Logo Lockup
 * Combines the official RIKO Labs circular crest with a crisp typographic mark
 * for high legibility across sticky navigation and footer surfaces.
 */
export function RikoBrandLogo({ darkText = true }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3 rounded-full py-1 pr-2 focus-visible:outline-[#C9A24B]"
      aria-label="RIKO Labs and Research Private Limited — Home"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A24B]/70 bg-white shadow-sm transition-transform duration-200 group-hover:scale-105">
        <img
          src="/images/riko-logo.jpg"
          alt="RIKO Labs and Research Private Limited crest"
          className="h-full w-full scale-[1.18] object-cover"
          width="44"
          height="44"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            darkText ? 'text-[#0B3A75]' : 'text-white'
          }`}
        >
          RIKO <span className={darkText ? 'text-[#9B7420]' : 'text-[#E6CF8E]'}>Labs</span>
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide ${
            darkText ? 'text-[#5B6B80]' : 'text-white/75'
          }`}
        >
          &amp; Research Pvt. Ltd.
        </span>
      </span>
    </a>
  );
}

/* ============================================================================
 * THIN-LINE SVG ICONS (1.5px stroke, Gestalt similarity across all cards)
 * ============================================================================ */

export function ArrowRightIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function InnovationIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 3h6" />
      <path d="M10 3v5.4a2 2 0 0 1-.45 1.26L4.6 15.8A2.5 2.5 0 0 0 6.53 20h10.94a2.5 2.5 0 0 0 1.93-4.2l-4.95-6.14A2 2 0 0 1 14 8.4V3" />
      <path d="M7.5 15.5h9" />
    </svg>
  );
}

export function QualityIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5.3 7.5-9.9V6.2L12 3Z" />
      <path d="m9 12.2 2 2 4-4.2" />
    </svg>
  );
}

export function TrustIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="5.5" cy="7.5" r="1.8" />
      <circle cx="18.5" cy="7.5" r="1.8" />
      <circle cx="12" cy="19.5" r="1.8" />
      <path d="m7.1 8.5 3.1 2.2" />
      <path d="m16.9 8.5-3.1 2.2" />
      <path d="M12 14.2v3.5" />
    </svg>
  );
}

export function HumanityIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20.5s-7-4.4-7-10.2A4.3 4.3 0 0 1 9.3 6c1.2 0 2.1.6 2.7 1.4.6-.8 1.5-1.4 2.7-1.4A4.3 4.3 0 0 1 19 10.3c0 5.8-7 10.2-7 10.2Z" />
      <path d="M12 10.5v4" />
      <path d="M10 12.5h4" />
    </svg>
  );
}

export function MapPinIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.7-6-10.5a6 6 0 1 1 12 0C18 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  );
}

export function MailIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.6 3.8h3.1l1.4 4.2-2.1 1.6a13 13 0 0 0 5.4 5.4l1.6-2.1 4.2 1.4v3.1a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function MenuIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h12" />
    </svg>
  );
}

export function CloseIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

/* ============================================================================
 * LOGO-INSPIRED SCIENTIFIC BACKGROUND MOTIFS (Strictly < 8% opacity)
 * Reuses: DNA helix line, molecule line-art, flask icon, thin gold ring/arc
 * ============================================================================ */

export function DnaHelixMotif({ className = '', animated = false }) {
  return (
    <svg
      viewBox="0 0 220 420"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M55 20 C 165 75, 165 135, 55 190 C -5 220, 165 290, 55 360 C 30 378, 42 395, 55 405"
        stroke="#0B3A75"
        strokeWidth="2"
        strokeLinecap="round"
        className={animated ? 'motif-draw' : ''}
      />
      <path
        d="M165 20 C 55 75, 55 135, 165 190 C 225 220, 55 290, 165 360 C 190 378, 178 395, 165 405"
        stroke="#C9A24B"
        strokeWidth="2"
        strokeLinecap="round"
        className={animated ? 'motif-draw' : ''}
      />
      {/* Base-pair rungs */}
      <g stroke="#0B3A75" strokeWidth="1.5" strokeLinecap="round" opacity="0.65">
        <line x1="78" y1="54" x2="142" y2="54" />
        <line x1="94" y1="104" x2="126" y2="104" />
        <line x1="74" y1="154" x2="146" y2="154" />
        <line x1="88" y1="234" x2="132" y2="234" />
        <line x1="74" y1="286" x2="146" y2="286" />
        <line x1="84" y1="336" x2="136" y2="336" />
      </g>
    </svg>
  );
}

export function MoleculeLineArt({ className = '', strokeColor = '#0B3A75', animated = false }) {
  return (
    <svg viewBox="0 0 260 220" fill="none" className={className} aria-hidden="true">
      <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Hexagonal aromatic ring */}
        <polygon
          points="95,48 135,71 135,117 95,140 55,117 55,71"
          className={animated ? 'motif-draw' : ''}
        />
        <polygon
          points="95,62 123,78 123,110 95,126 67,110 67,78"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        {/* Attached bonds */}
        <path d="M135 71 L175 48 L210 68" className={animated ? 'motif-draw' : ''} />
        <path d="M135 117 L175 140 L175 182" className={animated ? 'motif-draw' : ''} />
        <path d="M55 71 L24 53" />
        <circle cx="175" cy="48" r="5" fill="none" />
        <circle cx="210" cy="68" r="7" fill="none" stroke="#C9A24B" />
        <circle cx="175" cy="182" r="5" fill="none" />
        <circle cx="24" cy="53" r="4" fill="none" />
      </g>
    </svg>
  );
}

export function FlaskMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 180 200" fill="none" className={className} aria-hidden="true">
      <g stroke="#0B3A75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M68 24h44" />
        <path d="M76 24v42L36 146a16 16 0 0 0 14.3 23h79.4a16 16 0 0 0 14.3-23L104 66V24" />
        <path d="M51 124h78" stroke="#C9A24B" />
        <circle cx="78" cy="144" r="4" />
        <circle cx="102" cy="136" r="3" />
        <circle cx="94" cy="152" r="2.5" />
      </g>
    </svg>
  );
}

export function GoldRingMotif({ className = '', strokeColor = '#C9A24B' }) {
  return (
    <svg viewBox="0 0 320 320" fill="none" className={className} aria-hidden="true">
      <circle cx="160" cy="160" r="142" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="10 8" />
      <path
        d="M36 160 A124 124 0 0 1 258 84"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M284 160 A124 124 0 0 1 78 250"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
