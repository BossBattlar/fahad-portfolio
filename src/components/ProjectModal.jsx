import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectVisual from './ProjectVisual';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="dossier-backdrop no-print"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} technical dossier`}
        >
          <motion.div
            className="dossier-panel"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dossier-panel__header">
              <span className="mono-label dossier-panel__id">
                CASE DOSSIER // {project.number} — {project.category}
              </span>
              <button
                type="button"
                className="dossier-panel__close mono-label"
                onClick={onClose}
                data-cursor="CLOSE"
              >
                Close [ESC]
              </button>
            </div>

            <div className="dossier-panel__body">
              <h2 className="dossier-panel__title">{project.name}</h2>
              <p className="dossier-panel__subtitle">{project.subtitle}</p>

              <div className="dossier-panel__visual">
                <ProjectVisual type={project.visualType} title={project.name} />
              </div>

              <div className="dossier-panel__metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="dossier-panel__metric">
                    <span className="mono-label">{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                ))}
              </div>

              <section className="dossier-panel__section">
                <h3 className="mono-label">01 / Overview</h3>
                <p>{project.summary}</p>
              </section>

              <section className="dossier-panel__section">
                <h3 className="mono-label">02 / Engineering Contribution</h3>
                <p>{project.contribution}</p>
              </section>

              <section className="dossier-panel__section">
                <h3 className="mono-label">03 / Verified Technical Achievements</h3>
                <ul>
                  {project.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="dossier-panel__section">
                <h3 className="mono-label">04 / Full Technology Stack</h3>
                <div className="dossier-panel__tags">
                  {project.technologies.map((t) => (
                    <span key={t} className="tech-tag mono-label">
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              <div className="dossier-panel__footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  View GitHub Profile ↗
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
