import React, { useEffect, useState } from 'react';
import { CHAPTERS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ activeChapter, onOpenResume, onNavigate }) {
  const [istTime, setIstTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('HYD // IN');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = CHAPTERS.filter((c) => c.id !== 'hero');

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <>
      <header className={`navbar no-print ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar__inner container">
          <a
            href="#hero"
            className="navbar__brand"
            onClick={(e) => handleLinkClick(e, 'hero')}
            data-cursor="HOME"
          >
            <span className="navbar__mark">{PROFILE.shortMark}</span>
            <span className="navbar__meta">
              <span className="navbar__name">{PROFILE.name}</span>
              <span className="navbar__time mono-label">HYD · {istTime}</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${activeChapter === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span className="navbar__link-idx">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__resume-btn mono-label"
              onClick={onOpenResume}
              data-cursor="RESUME"
            >
              Resume ↗
            </button>
            <button
              type="button"
              className="navbar__burger mono-label"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-drawer no-print" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer__list">
            {CHAPTERS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-drawer__link ${activeChapter === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span className="mono-label">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="mobile-drawer__footer mono-label">
            <span>{PROFILE.email}</span>
            <span>{PROFILE.coordinates}</span>
          </div>
        </div>
      )}

      {/* Editorial Right-Rail Chapter Indicator */}
      <aside className="chapter-rail no-print" aria-label="Section indicator">
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`chapter-rail__item ${activeChapter === ch.id ? 'is-active' : ''}`}
            onClick={(e) => handleLinkClick(e, ch.id)}
            title={`${ch.index} ${ch.label}`}
          >
            <span className="chapter-rail__tick" />
            <span className="chapter-rail__code mono-label">{ch.index}</span>
          </a>
        ))}
      </aside>
    </>
  );
}
