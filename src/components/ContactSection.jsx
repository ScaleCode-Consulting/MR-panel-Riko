import React from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  MailIcon,
  MapPinIcon,
  MoleculeLineArt,
  PhoneIcon,
} from './IconsAndMotifs';

const CONTACT_DETAILS = [
  {
    label: 'Location',
    value: 'Gholui, Balichak, Kharagpur, Paschim Medinipur, West Bengal, India',
    Icon: MapPinIcon,
  },
  {
    label: 'Email',
    value: 'info@rikolabsandresearch.in',
    href: 'mailto:info@rikolabsandresearch.in',
    Icon: MailIcon,
  },
  {
    label: 'Phone',
    value: '+91 8984030821',
    href: 'tel:+918984030821',
    Icon: PhoneIcon,
  },
];

/**
 * Contact Section
 * - Cognitive Load: 3 concise contact info items + simple 3-field inquiry form.
 * - Fitts's Law: Form inputs >= 48px high; submit CTA >= 50px high.
 */
export function ContactSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="pointer-events-none absolute -left-16 bottom-12 opacity-[0.06]">
        <MoleculeLineArt className="h-56 w-64" />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Contact Information */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B3A75]">
              Contact Us
            </p>
            <h2 className="text-scale-40 mt-3 font-extrabold tracking-tight text-[#12233D]">
              Connect With RIKO Labs
            </h2>
            <p className="text-scale-16 mt-4 max-w-[52ch] text-[#5B6B80]">
              Reach out for product inquiries, distribution partnerships, or community healthcare collaborations.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {CONTACT_DETAILS.map(({ label, value, href, Icon }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-[20px] border border-[#0B3A75]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1FA] text-[#0B3A75]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B6B80]">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 inline-block text-[15px] font-semibold text-[#12233D] transition-colors hover:text-[#0B3A75]"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[15px] font-semibold text-[#12233D]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Inquiry Card */}
          <div className="lg:col-span-7">
            <div className="riko-card p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-scale-28 font-bold text-[#12233D]">
                  Send a Message
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#0B3A75] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E6CF8E]">
                  Coming Soon
                </span>
              </div>
              <p className="mt-2 text-[15px] text-[#5B6B80]">
                Online messaging is coming soon. Please reach out directly via email or phone.
              </p>

              <div className="mt-6 rounded-[20px] border border-[#C9A24B]/40 bg-[#FAF3E0]/60 p-6 text-[#12233D]">
                <p className="font-display text-lg font-bold text-[#0B3A75]">
                  Direct Contact Available
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5B6B80]">
                  Write to us at{' '}
                  <a
                    href="mailto:info@rikolabsandresearch.in"
                    className="font-semibold text-[#0B3A75] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#082A57]"
                  >
                    info@rikolabsandresearch.in
                  </a>{' '}
                  or call{' '}
                  <a
                    href="tel:+918984030821"
                    className="font-semibold text-[#0B3A75] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#082A57]"
                  >
                    +91 8984030821
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
