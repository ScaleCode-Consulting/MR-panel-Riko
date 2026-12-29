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
 */
export function ContactSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section section-py ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="motif-bg" style={{ left: -64, bottom: 48, opacity: 0.06 }}>
        <MoleculeLineArt style={{ width: 256, height: 224 }} />
      </div>

      <div className="container-riko">
        <div className="contact-grid">
          <div className="contact-info-col">
            <p className="section-eyebrow">Contact Us</p>
            <h2 className="text-scale-40 section-title">Connect With RIKO Labs</h2>
            <p
              className="text-scale-16"
              style={{ marginTop: 16, maxWidth: '52ch', color: 'var(--color-text-body)' }}
            >
              Reach out for product inquiries, distribution partnerships, or community healthcare collaborations.
            </p>

            <div className="contact-list">
              {CONTACT_DETAILS.map(({ label, value, href, Icon }) => (
                <div key={label} className="contact-item">
                  <div className="contact-icon-well">
                    <Icon style={{ width: 20, height: 20 }} />
                  </div>
                  <div>
                    <p className="contact-item-label">{label}</p>
                    {href ? (
                      <a href={href} className="contact-item-value">
                        {value}
                      </a>
                    ) : (
                      <p className="contact-item-value">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-card-col">
            <div className="riko-card contact-message-card">
              <div className="contact-message-header">
                <h3 className="font-display text-scale-28" style={{ fontWeight: 700 }}>
                  Send a Message
                </h3>
                <span className="coming-soon-pill">Coming Soon</span>
              </div>
              <p style={{ marginTop: 8, fontSize: 15, color: 'var(--color-text-body)' }}>
                Online messaging is coming soon. Please reach out directly via email or phone.
              </p>

              <div className="notice-box">
                <p
                  className="font-display"
                  style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-navy-primary)' }}
                >
                  Direct Contact Available
                </p>
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: 'var(--color-text-body)',
                  }}
                >
                  Write to us at{' '}
                  <a
                    href="mailto:info@rikolabsandresearch.in"
                    className="inline-link-accent"
                  >
                    info@rikolabsandresearch.in
                  </a>{' '}
                  or call{' '}
                  <a href="tel:+918984030821" className="inline-link-accent">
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
