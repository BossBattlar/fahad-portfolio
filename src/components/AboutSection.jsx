import React from 'react';
import { PROFILE } from '../data/portfolioData';
import PaintingBackdrop from './PaintingBackdrop';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <PaintingBackdrop
        src="/paintings/about-campagna.jpg"
        credit="CLAUDE LORRAIN — THE ROMAN CAMPAGNA (CA. 1639)"
        tone="light"
        opacity={0.42}
        position="center center"
      />
      <div className="container">
        <div className="chapter-header chapter-header--light">
          <div>
            <span className="chapter-index">CH. 03 — PERSPECTIVE</span>
            <h2 className="about-section__title">
              From Model Weights <span className="display-serif">to Production APIs</span>
            </h2>
          </div>
          <span className="mono-label about-section__loc">{PROFILE.location}</span>
        </div>

        <div className="about-grid">
          <div className="about-grid__lead">
            <p className="about-manifesto">
              Scalable backend engineering paired with applied machine learning—built to ship,
              explain its decisions, and stay observable in production.
            </p>

            <div className="about-highlights">
              {PROFILE.aboutHighlights.map((item) => (
                <div key={item.label} className="about-highlight">
                  <span className="mono-label about-highlight__label">{item.label}</span>
                  <strong className="about-highlight__val">{item.value}</strong>
                  <span className="about-highlight__detail">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-grid__story">
            {PROFILE.aboutNarrative.map((para, index) => (
              <p key={index} className="about-story__para">
                {para}
              </p>
            ))}

            <div className="about-principle">
              <span className="mono-label about-principle__tag">ENGINEERING APPROACH</span>
              <p>
                Whether fine-tuning Phi-3 with QLoRA for edge deployment on a Raspberry Pi 5,
                explaining XGBoost stock signals with SHAP, or reducing false positives across
                live CCTV feeds, the goal stays consistent: measurable reliability from research
                prototype to deployed service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
