import React from 'react';
import { TIMELINE } from '../data/portfolioData';
import PaintingBackdrop from './PaintingBackdrop';
import './TimelineSection.css';

export default function TimelineSection() {
  return (
    <section id="experience" className="timeline-section">
      <PaintingBackdrop
        src="/paintings/timeline-sunrise.jpg"
        credit="CLAUDE LORRAIN — SUNRISE (CA. 1646)"
        tone="dark"
        opacity={0.48}
        position="center 40%"
      />
      <div className="container">
        <div className="chapter-header">
          <div>
            <span className="chapter-index">CH. 04 — EXPERIENCE & EDUCATION</span>
            <h2 className="timeline-section__title">
              Chronology & <span className="display-serif">Milestones</span>
            </h2>
          </div>
          <span className="mono-label timeline-section__note">
            INDUSTRY · ACADEMIA · RECOGNITION
          </span>
        </div>

        <div className="timeline-list">
          {TIMELINE.map((entry, idx) => (
            <article key={entry.id} className="timeline-row">
              <div className="timeline-row__left">
                <span className="mono-label timeline-row__type">
                  {String(idx + 1).padStart(2, '0')} / {entry.type}
                </span>
                <div className="timeline-row__period">{entry.period}</div>
                <div className="mono-label timeline-row__subperiod">{entry.subPeriod}</div>
                <div className="mono-label timeline-row__loc">{entry.location}</div>
              </div>

              <div className="timeline-row__right">
                <h3 className="timeline-row__org">{entry.organization}</h3>
                <p className="timeline-row__role">{entry.role}</p>

                <ul className="timeline-row__highlights">
                  {entry.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="timeline-row__tags">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="tech-tag mono-label">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
