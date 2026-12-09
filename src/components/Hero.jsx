import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import HeroCanvas from './HeroCanvas';
import PaintingBackdrop from './PaintingBackdrop';
import './Hero.css';

export default function Hero({ ready, onExploreWork, onOpenResume }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero__reveal', {
        y: 54,
        opacity: 0,
        duration: 1.0,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform'
      });

      gsap.from('.hero__hud-item', {
        y: 16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.3,
        ease: 'power2.out',
        clearProps: 'transform'
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={heroRef} className="hero" aria-label="Introduction">
      {/* Layer 0: Full Last Supper background painting */}
      <PaintingBackdrop
        src="/paintings/hero-last-supper.jpg"
        tone="dark"
        opacity={0.58}
        position="center 54%"
      />

      {/* Layer 1: Untouched Three.js 3D Golden Ratio model */}
      <HeroCanvas />

      {/* Layer 2: Giant Warm Stone name sitting behind the figures' heads */}
      <div className="hero__masthead" aria-hidden="true">
        <div className="hero__masthead-inner container">
          <div className="hero__masthead-meta hero__reveal">
            <span className="mono-label">MOHD</span>
            <span className="mono-label">AHMED</span>
          </div>
          <div className="hero__masthead-word hero__reveal">FAHAD</div>
        </div>
      </div>

      {/* Layer 3: Foreground figures & heads overlapping in front of the name */}
      <img
        src="/paintings/hero-last-supper-fg.png"
        alt=""
        aria-hidden="true"
        className="hero__fg-painting"
      />

      {/* Subtle bottom/edge vignette for CTA readability */}
      <div className="hero__vignette" aria-hidden="true" />

      {/* Accessible heading for screen readers */}
      <h1 className="sr-only">
        {PROFILE.name} — {PROFILE.roles.join(', ')}
      </h1>

      {/* Layer 4: Foreground HUD & bottom CTAs */}
      <div className="hero__content container">
        <div className="hero__hud">
          <div className="hero__hud-item mono-label">
            <span className="hero__dot" aria-hidden="true" />
            CH. 01 / 06 — PORTFOLIO EDITION
          </div>
          <div className="hero__hud-item mono-label">{PROFILE.coordinates}</div>
          <div className="hero__hud-item mono-label">NGIT · OSMANIA TOP 11%</div>
        </div>

        <div className="hero__bottom">
          <div className="hero__bottom-left hero__reveal">
            <p className="hero__roles mono-label">
              {PROFILE.roles.join('  /  ')} · TECH LEAD @ ASTRA
            </p>
            <p className="hero__summary">{PROFILE.summary}</p>
          </div>

          <div className="hero__cta-group hero__reveal">
            <button
              type="button"
              className="btn-primary"
              onClick={onExploreWork}
              data-cursor="EXPLORE"
            >
              <span>Explore Selected Work</span>
              <span className="btn-primary__arrow" aria-hidden="true">↓</span>
            </button>

            <button
              type="button"
              className="btn-secondary mono-label"
              onClick={onOpenResume}
              data-cursor="OPEN"
            >
              View Resume Sheet ↗
            </button>
          </div>
        </div>
      </div>

      <div className="hero__scroll-strip container" aria-hidden="true">
        <span className="mono-label">LEONARDO DA VINCI — THE LAST SUPPER (CA. 1495–1498)</span>
        <span className="mono-label">φ = 1.618 GOLDEN HARMONY</span>
      </div>
    </section>
  );
}
