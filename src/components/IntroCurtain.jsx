import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './IntroCurtain.css';

export default function IntroCurtain({ onComplete }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    let rafId;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-curtain no-print"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] }
          }}
          aria-label="Portfolio introduction"
        >
          <div className="intro-curtain__top">
            <span className="mono-label">MOHD FAHAD AHMED — PORTFOLIO INDEX</span>
            <button
              type="button"
              className="intro-curtain__skip mono-label"
              onClick={handleSkip}
              data-cursor="SKIP"
            >
              Skip Intro →
            </button>
          </div>

          <div className="intro-curtain__center">
            <div className="intro-curtain__eyebrow mono-label">
              17.3850° N · 78.4867° E — HYDERABAD, IN
            </div>
            <div className="intro-curtain__counter" aria-hidden="true">
              {String(count).padStart(3, '0')}
            </div>
            <div className="intro-curtain__bar-track">
              <div
                className="intro-curtain__bar-fill"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>

          <div className="intro-curtain__bottom">
            <span className="mono-label">BACKEND ARCHITECTURE · APPLIED AI/ML</span>
            <span className="mono-label">φ = 1.618</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
