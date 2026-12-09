import React, { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import PaintingBackdrop from './PaintingBackdrop';
import './WorkShowcase.css';

const FILTERS = [
  { id: 'all', label: 'All Works (06)' },
  { id: 'ai', label: 'AI / RAG & Vision' },
  { id: 'fullstack', label: 'Full-Stack & Backend' }
];

export default function WorkShowcase({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    if (filter === 'ai') {
      return PROJECTS.filter((p) =>
        ['chef-guru', 'vigilens', 'cosmex', 'medical-ocr', 'nethra'].includes(p.id)
      );
    }
    return PROJECTS.filter((p) =>
      ['chef-guru', 'cosmex', 'virtual-vidhya', 'vigilens'].includes(p.id)
    );
  }, [filter]);

  return (
    <section id="work" className="work-section">
      <PaintingBackdrop
        src="/paintings/work-aqueduct.jpg"
        credit="HUBERT ROBERT — AQUEDUCT IN RUINS"
        tone="dark"
        opacity={0.45}
        position="center 35%"
      />
      <div className="container">
        <div className="chapter-header">
          <div>
            <span className="chapter-index">CH. 02 — SELECTED WORK</span>
            <h2 className="work-section__title">
              Engineered <span className="display-serif">Case Studies</span>
            </h2>
          </div>

          <div className="work-section__filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`work-filter mono-label ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="case-study-list">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`case-study ${idx % 2 === 1 ? 'case-study--reversed' : ''}`}
            >
              <div className="case-study__visual-col">
                <button
                  type="button"
                  className="case-study__visual-btn"
                  onClick={() => onSelectProject(project)}
                  data-cursor="VIEW CASE"
                  aria-label={`Inspect ${project.name} case study`}
                >
                  <ProjectVisual type={project.visualType} title={project.name} />
                </button>
                <div className="case-study__metrics-bar">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="case-study__metric">
                      <span className="mono-label case-study__metric-label">{m.label}</span>
                      <span className="case-study__metric-val">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="case-study__body-col">
                <div className="case-study__meta-row">
                  <span className="mono-label case-study__num">INDEX // {project.number}</span>
                  <span className="mono-label case-study__cat">{project.category}</span>
                </div>

                <h3 className="case-study__name">{project.name}</h3>
                <p className="case-study__subtitle">{project.subtitle}</p>
                <p className="case-study__summary">{project.summary}</p>

                <div className="case-study__block">
                  <span className="mono-label case-study__block-label">Contribution</span>
                  <p className="case-study__text">{project.contribution}</p>
                </div>

                <ul className="case-study__achievements">
                  {project.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="case-study__tech-row">
                  {project.technologies.slice(0, 7).map((tech) => (
                    <span key={tech} className="tech-tag mono-label">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 7 && (
                    <span className="tech-tag tech-tag--more mono-label">
                      +{project.technologies.length - 7} more
                    </span>
                  )}
                </div>

                <div className="case-study__actions">
                  <button
                    type="button"
                    className="case-study__inspect-btn"
                    onClick={() => onSelectProject(project)}
                    data-cursor="DOSSIER"
                  >
                    <span>Open Technical Dossier</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="case-study__ext-link mono-label"
                    data-cursor="GITHUB"
                  >
                    GitHub Profile ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
