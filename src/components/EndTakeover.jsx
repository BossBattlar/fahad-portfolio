import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './EndTakeover.css';

export default function EndTakeover({ onReturnUp }) {
  const [open, setOpen] = useState(false);
  const cooldownUntilRef = useRef(0);
  const touchStartYRef = useRef(null);

  const closeAndScrollUp = useCallback(() => {
    cooldownUntilRef.current = Date.now() + 750;
    setOpen(false);
    onReturnUp?.();
  }, [onReturnUp]);

  // Open when user scrolls all the way to the bottom
  useEffect(() => {
    const checkBottom = () => {
      if (Date.now() < cooldownUntilRef.current) return;
      const doc = document.documentElement;
      const distanceFromBottom = doc.scrollHeight - (window.scrollY + window.innerHeight);

      if (distanceFromBottom <= 36 && window.scrollY > 400) {
        setOpen(true);
      } else if (distanceFromBottom > 140 && open) {
        setOpen(false);
      }
    };

    window.addEventListener('scroll', checkBottom, { passive: true });
    return () => window.removeEventListener('scroll', checkBottom);
  }, [open]);

  // When open, any upward scroll / swipe / key cleanly transitions back
  useEffect(() => {
    if (!open) return;

    const onWheel = (e) => {
      if (e.deltaY < -4) {
        e.preventDefault();
        closeAndScrollUp();
      }
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      // Swiping finger down = scrolling page up
      if (currentY - touchStartYRef.current > 24) {
        touchStartYRef.current = null;
        closeAndScrollUp();
      }
    };

    const onKeyDown = (e) => {
      if (['ArrowUp', 'PageUp', 'Home', 'Escape'].includes(e.key)) {
        e.preventDefault();
        closeAndScrollUp();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeAndScrollUp]);

  return (
    <>
      <div className="end-runway no-print" aria-hidden="true">
        <span className="end-runway__cue mono-label">
          SCROLL TO THE VERY END ↓
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="end-takeover no-print"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="This is the end — touch some grass"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="end-takeover__card"
              initial={{
                clipPath: 'inset(36% 28% 36% 28%)',
                scale: 0.88
              }}
              animate={{
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1
              }}
              exit={{
                clipPath: 'inset(36% 28% 36% 28%)',
                scale: 0.88
              }}
              transition={{
                duration: 0.82,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <div className="end-takeover__sky" aria-hidden="true">
                <span className="end-takeover__sun" />
                <span className="end-takeover__field-line end-takeover__field-line--one" />
                <span className="end-takeover__field-line end-takeover__field-line--two" />
                <span className="end-takeover__field-line end-takeover__field-line--three" />
              </div>

              <div className="end-takeover__topline mono-label" aria-hidden="true">
                <span>END / 06</span>
                <span>17.3850° N · 78.4867° E</span>
              </div>

              <div className="end-takeover__side-index mono-label" aria-hidden="true">
                <span>PAGE END</span>
                <span className="end-takeover__side-line" />
              </div>

              <motion.div
                className="end-takeover__copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.58, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="end-takeover__eyebrow mono-label">THIS IS THE END</span>
                <h2 className="end-takeover__headline">
                  <span>touch some</span>
                  <span className="display-serif">grass</span>
                </h2>
                <p className="end-takeover__hint mono-label">
                  Scroll up or use the button below
                </p>
                <button
                  type="button"
                  className="end-takeover__btn mono-label"
                  onClick={closeAndScrollUp}
                >
                  <span aria-hidden="true">↑</span>
                  <span>Return to contact</span>
                </button>
              </motion.div>

              <div className="end-takeover__meadow" aria-hidden="true">
                {Array.from({ length: 28 }, (_, index) => (
                  <span
                    key={index}
                    className="end-takeover__blade"
                    style={{
                      '--blade-x': `${index * (100 / 27)}%`,
                      '--blade-height': `${42 + (index * 17) % 48}px`,
                      '--blade-delay': `${(index * 0.07) % 1.2}s`
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
