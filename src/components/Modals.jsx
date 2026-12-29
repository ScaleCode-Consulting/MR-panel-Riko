import React, { useEffect } from 'react';
import { CloseIcon, HumanityIcon } from './IconsAndMotifs';

function ModalShell({ onClose, title, eyebrow, children }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="modal-close-btn"
        >
          <CloseIcon style={{ width: 20, height: 20 }} />
        </button>

        {eyebrow && <p className="modal-eyebrow">{eyebrow}</p>}
        <h3 id="modal-title" className="font-display text-scale-28 modal-title">
          {title}
        </h3>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function ComingSoonNotice({ message, icon }) {
  return (
    <div className="modal-notice">
      <div className="modal-notice-header">
        {icon}
        <span className="coming-soon-pill">Coming Soon</span>
      </div>
      <p
        style={{
          marginTop: 12,
          fontSize: 15,
          lineHeight: 1.65,
          color: 'var(--color-text-body)',
        }}
      >
        {message}
      </p>
    </div>
  );
}

/**
 * MR Login Modal
 */
export function MrLoginModal({ onClose }) {
  return (
    <ModalShell onClose={onClose} eyebrow="Field Force Portal" title="MR Login">
      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--color-text-body)' }}>
        You are currently viewing the public customer website for{' '}
        <strong style={{ fontWeight: 600, color: 'var(--color-text-heading)' }}>
          RIKO Labs
        </strong>
        .
      </p>

      <ComingSoonNotice message="The Medical Representative (MR) Dashboard is coming soon. Dedicated field force portal access will be available here shortly." />
    </ModalShell>
  );
}

/**
 * Donate Modal — NEXT GEN CARE FOUNDATION
 */
export function DonateModal({ onClose }) {
  return (
    <ModalShell
      onClose={onClose}
      eyebrow="NEXT GEN CARE FOUNDATION"
      title="Support Community Care"
    >
      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--color-text-body)' }}>
        Together for Better Healthcare. Together for a Better Society.
      </p>

      <ComingSoonNotice
        icon={<HumanityIcon style={{ width: 20, height: 20, color: 'var(--color-gold-accessible)' }} />}
        message="Online donations are coming soon. In the meantime, please contact us at info@rikolabsandresearch.in or +91 8984030821 to support NEXT GEN CARE FOUNDATION."
      />
    </ModalShell>
  );
}

/**
 * Careers Inquiry Modal
 */
export function CareersModal({ onClose }) {
  return (
    <ModalShell
      onClose={onClose}
      eyebrow="200+ Upcoming Employments"
      title="Grow With RIKO Labs"
    >
      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--color-text-body)' }}>
        We are expanding across West Bengal and India with opportunities in R&amp;D, Quality Assurance, and Distribution.
      </p>

      <ComingSoonNotice message="Our online careers portal is coming soon. In the meantime, please send your resume or inquiry to info@rikolabsandresearch.in." />
    </ModalShell>
  );
}
