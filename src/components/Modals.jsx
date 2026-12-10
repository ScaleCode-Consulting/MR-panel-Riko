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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#082A57]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-[24px] border border-[#0B3A75]/12 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#5B6B80] transition-colors hover:bg-[#EAF1FA] hover:text-[#0B3A75]"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B7420]">
            {eyebrow}
          </p>
        )}
        <h3 id="modal-title" className="font-display text-scale-28 mt-1.5 font-bold text-[#12233D]">
          {title}
        </h3>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

function ComingSoonNotice({ message, icon }) {
  return (
    <div className="mt-5 rounded-2xl border border-[#C9A24B]/40 bg-[#FAF3E0]/60 p-5">
      <div className="flex items-center gap-2">
        {icon}
        <span className="inline-flex items-center rounded-full bg-[#0B3A75] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E6CF8E]">
          Coming Soon
        </span>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-[#5B6B80]">{message}</p>
    </div>
  );
}

/**
 * MR Login Modal (Public Customer Panel boundary)
 * Clearly separates the Medical Representative portal from the public customer site.
 */
export function MrLoginModal({ onClose }) {
  return (
    <ModalShell
      onClose={onClose}
      eyebrow="Field Force Portal"
      title="MR Login"
    >
      <p className="text-[15px] leading-relaxed text-[#5B6B80]">
        You are currently viewing the public customer website for{' '}
        <strong className="font-semibold text-[#12233D]">RIKO Labs</strong>.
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
      <p className="text-[15px] leading-relaxed text-[#5B6B80]">
        Together for Better Healthcare. Together for a Better Society.
      </p>

      <ComingSoonNotice
        icon={<HumanityIcon className="h-5 w-5 text-[#9B7420]" />}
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
      <p className="text-[15px] leading-relaxed text-[#5B6B80]">
        We are expanding across West Bengal and India with opportunities in R&amp;D, Quality Assurance, and Distribution.
      </p>

      <ComingSoonNotice message="Our online careers portal is coming soon. In the meantime, please send your resume or inquiry to info@rikolabsandresearch.in." />
    </ModalShell>
  );
}
