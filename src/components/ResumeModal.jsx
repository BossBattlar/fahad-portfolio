import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE } from '../data/portfolioData';
import './ResumeModal.css';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="resume-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Mohd Fahad Ahmed Resume Sheet"
        >
          <motion.div
            className="resume-sheet"
            data-lenis-prevent
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-sheet__toolbar no-print">
              <span className="mono-label">VERIFIED RESUME SHEET — PRINT READY</span>
              <div className="resume-sheet__actions">
                <button
                  type="button"
                  className="resume-btn-print mono-label"
                  onClick={handlePrint}
                >
                  Save / Print PDF ↗
                </button>
                <button
                  type="button"
                  className="resume-btn-close mono-label"
                  onClick={onClose}
                >
                  Close [ESC]
                </button>
              </div>
            </div>

            <div className="resume-document">
              <header className="resume-doc__header">
                <h1>{PROFILE.name.toUpperCase()}</h1>
                <p className="resume-doc__contact">
                  {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
                </p>
                <p className="resume-doc__links">
                  {PROFILE.linkedinLabel} · {PROFILE.githubLabel}
                </p>
              </header>

              <section className="resume-doc__section">
                <h2>Professional Summary</h2>
                <p>{PROFILE.summary}</p>
              </section>

              <section className="resume-doc__section">
                <h2>Experience &amp; Education</h2>
                {TIMELINE.map((item) => (
                  <div key={item.id} className="resume-doc__entry">
                    <div className="resume-doc__entry-head">
                      <div>
                        <strong>{item.organization}</strong> — <em>{item.role}</em>
                      </div>
                      <span>{item.period}</span>
                    </div>
                    <ul>
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="resume-doc__section">
                <h2>Technical Skills</h2>
                <div className="resume-doc__skills">
                  {SKILL_GROUPS.map((g) => (
                    <div key={g.category}>
                      <strong>{g.category}:</strong> {g.items.join(', ')}
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-doc__section">
                <h2>Selected Projects</h2>
                {PROJECTS.map((p) => (
                  <div key={p.id} className="resume-doc__entry">
                    <div className="resume-doc__entry-head">
                      <strong>
                        {p.name} — {p.subtitle}
                      </strong>
                    </div>
                    <p className="resume-doc__tech">{p.technologies.join(', ')}</p>
                    <ul>
                      {p.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
