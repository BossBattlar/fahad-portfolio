import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import PaintingBackdrop from './PaintingBackdrop';
import './ContactFooter.css';

export default function ContactFooter({ onOpenResume, onBackToTop }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="contact-footer">
      <PaintingBackdrop
        src="/paintings/contact-portico.jpg"
        credit="HUBERT ROBERT — PORTICO OF A COUNTRY MANSION (1773)"
        tone="dark"
        opacity={0.5}
        position="center 35%"
      />
      <div className="container">
        <div className="chapter-header">
          <div>
            <span className="chapter-index">CH. 06 — CONTACT & ARCHIVE</span>
            <h2 className="contact-footer__title">
              Ready for <span className="display-serif">What Comes Next</span>
            </h2>
          </div>
          <span className="mono-label contact-footer__coord">{PROFILE.coordinates}</span>
        </div>

        <div className="contact-grid">
          <div className="contact-grid__statement">
            <p className="contact-closing">
              Open to software engineering, backend systems, and applied AI/ML roles—as well as
              collaborations where reliable infrastructure meets real-world machine intelligence.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary"
                data-cursor="EMAIL"
              >
                <span>{PROFILE.email}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className="btn-secondary mono-label"
                onClick={handleCopyEmail}
                data-cursor="COPY"
              >
                {copied ? 'Email Copied ✓' : 'Copy Email'}
              </button>

              <button
                type="button"
                className="btn-secondary mono-label"
                onClick={onOpenResume}
                data-cursor="RESUME"
              >
                Download / Print Resume ↗
              </button>
            </div>
          </div>

          <div className="contact-grid__channels">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="channel-row"
              data-cursor="OPEN"
            >
              <span className="mono-label channel-row__label">LinkedIn</span>
              <span className="channel-row__val">{PROFILE.linkedinLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="channel-row"
              data-cursor="OPEN"
            >
              <span className="mono-label channel-row__label">GitHub</span>
              <span className="channel-row__val">{PROFILE.githubLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="channel-row"
              data-cursor="CALL"
            >
              <span className="mono-label channel-row__label">Direct Line</span>
              <span className="channel-row__val">{PROFILE.phone}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <div className="channel-row channel-row--static">
              <span className="mono-label channel-row__label">Base</span>
              <span className="channel-row__val">{PROFILE.location}</span>
              <span className="mono-label">IST</span>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Signature */}
        <div className="footer-signature" aria-hidden="true">
          <span>MOHD FAHAD AHMED</span>
        </div>

        <div className="footer-colophon">
          <div className="footer-palette">
            <span className="mono-label">GOLDEN RATIO PALETTE (φ = 1.618)</span>
            <div className="footer-swatches">
              <span className="swatch swatch--forest" title="Primary: Deep Forest #111C17" />
              <span className="swatch swatch--olive" title="Secondary: Muted Olive #687352" />
              <span className="swatch swatch--stone" title="Tertiary: Warm Stone & Brass #EAE4D3 / #C2B280" />
            </div>
          </div>

          <button
            type="button"
            className="footer-top-btn mono-label"
            onClick={onBackToTop}
            data-cursor="TOP"
          >
            Back to Index ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
