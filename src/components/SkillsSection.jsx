import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import './SkillsSection.css';

export default function SkillsSection() {
  const [queue, setQueue] = useState(() => SKILL_GROUPS.map((_, idx) => idx));
  const [pushingIdx, setPushingIdx] = useState(null);
  const [pushDir, setPushDir] = useState(1);

  const pushFrontToBack = useCallback(
    (dir = 1) => {
      if (pushingIdx !== null) return;
      const frontIdx = queue[0];
      setPushDir(dir);
      setPushingIdx(frontIdx);

      setTimeout(() => {
        setQueue((prev) => [...prev.slice(1), prev[0]]);
        setPushingIdx(null);
      }, 210);
    },
    [pushingIdx, queue]
  );

  const bringBackToFront = useCallback(() => {
    if (pushingIdx !== null) return;
    setQueue((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }, [pushingIdx]);

  const jumpToDomain = useCallback(
    (targetIdx) => {
      if (pushingIdx !== null) return;
      const pos = queue.indexOf(targetIdx);
      if (pos <= 0) return;
      setQueue((prev) => [...prev.slice(pos), ...prev.slice(0, pos)]);
    },
    [pushingIdx, queue]
  );

  const activeGroup = SKILL_GROUPS[queue[0]];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="chapter-header">
          <div>
            <span className="chapter-index">CH. 05 — CAPABILITIES</span>
            <h2 className="skills-section__title">
              Technical <span className="display-serif">Architecture</span>
            </h2>
          </div>
          <span className="mono-label skills-section__note">
            QUEUE STACK · DRAG OR PUSH TO CYCLE
          </span>
        </div>

        <div className="skills-queue-layout">
          {/* Left Column: Live Queue Index & Controls */}
          <div className="skills-queue-sidebar">
            <div className="skills-queue-controls">
              <button
                type="button"
                className="queue-btn mono-label"
                onClick={bringBackToFront}
                aria-label="Bring previous skill domain forward"
              >
                ← Prev
              </button>
              <span className="mono-label queue-counter">
                {activeGroup.index} / {String(SKILL_GROUPS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="queue-btn queue-btn--primary mono-label"
                onClick={() => pushFrontToBack(1)}
                aria-label="Push current card to back of queue"
              >
                Push to Back →
              </button>
            </div>

            <ol className="skills-queue-rail" aria-label="Skill domains in queue order">
              {queue.map((origIdx, pos) => {
                const group = SKILL_GROUPS[origIdx];
                const isFront = pos === 0;
                return (
                  <li key={group.category}>
                    <button
                      type="button"
                      className={`queue-rail-item ${isFront ? 'is-front' : ''}`}
                      onClick={() => (isFront ? pushFrontToBack(1) : jumpToDomain(origIdx))}
                    >
                      <span className="mono-label queue-rail-item__pos">
                        {isFront ? 'ACTIVE' : `Q+${pos}`}
                      </span>
                      <span className="queue-rail-item__name">{group.category}</span>
                      <span className="mono-label queue-rail-item__count">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Column: Interactive Push-Card Queue Deck */}
          <div className="skills-deck-stage" aria-live="polite">
            {SKILL_GROUPS.map((group, origIdx) => {
              const pos = queue.indexOf(origIdx);
              const isFront = pos === 0;
              const isExiting = pushingIdx === origIdx;

              const animateState = isExiting
                ? {
                    x: pushDir * 260,
                    y: 26,
                    rotate: pushDir * 5,
                    scale: 0.9,
                    opacity: 0
                  }
                : {
                    x: 0,
                    y: pos * 14,
                    rotate: 0,
                    scale: 1 - pos * 0.032,
                    opacity: Math.max(0.26, 1 - pos * 0.13)
                  };

              return (
                <motion.article
                  key={group.category}
                  className={`skill-card ${isFront ? 'is-front' : ''}`}
                  style={{
                    zIndex: isExiting ? SKILL_GROUPS.length + 2 : SKILL_GROUPS.length - pos,
                    pointerEvents: isFront ? 'auto' : 'none'
                  }}
                  initial={false}
                  animate={animateState}
                  transition={{
                    type: 'spring',
                    stiffness: 290,
                    damping: 26,
                    mass: 0.85
                  }}
                  drag={isFront ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.55}
                  onDragEnd={(_, info) => {
                    if (!isFront) return;
                    if (Math.abs(info.offset.x) > 85 || Math.abs(info.velocity.x) > 350) {
                      pushFrontToBack(info.offset.x >= 0 ? 1 : -1);
                    }
                  }}
                  whileDrag={{ scale: 0.98, rotate: 1.5 }}
                >
                  <div className="skill-card__top">
                    <span className="mono-label skill-card__idx">
                      DOMAIN // {group.index}
                    </span>
                    <span className="mono-label skill-card__drag-hint">
                      {isFront ? 'DRAG OR PUSH →' : `QUEUED #${pos + 1}`}
                    </span>
                  </div>

                  <h3 className="skill-card__title">{group.category}</h3>

                  <div className="skill-card__chips">
                    {group.items.map((item) => (
                      <span key={item} className="skill-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="skill-card__footer">
                    <span className="mono-label skill-card__meta">
                      {group.items.length} VERIFIED CAPABILITIES
                    </span>
                    <button
                      type="button"
                      className="skill-card__push-btn mono-label"
                      onClick={() => pushFrontToBack(1)}
                    >
                      Push to Back ↻
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
