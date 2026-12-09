import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from './data/portfolioData';
import IntroCurtain from './components/IntroCurtain';
import Navbar from './components/Navbar';
import { PaintingFilters } from './components/PaintingBackdrop';
import Hero from './components/Hero';
import WorkShowcase from './components/WorkShowcase';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';
import EndTakeover from './components/EndTakeover';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeChapter, setActiveChapter] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const lenisRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Smooth scrolling (Lenis synced with GSAP ScrollTrigger)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => Boolean(node?.closest?.('[data-lenis-prevent]'))
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

  return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scroll and lock background scroll when modals are open
  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || resumeOpen);
    document.body.style.overflow = isModalOpen ? 'hidden' : '';

    if (lenisRef.current) {
      if (isModalOpen) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }

  return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, resumeOpen]);

  // Active chapter observer
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
  }, []);

  // Scroll-triggered reveals for case studies and timeline entries
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.case-study').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.timeline-row').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });
    });

  return () => ctx.revert();
  }, []);

  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollUpFromEnd = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  return (
    <>
      <PaintingFilters />
      <div className="grain-overlay no-print" aria-hidden="true" />
      <IntroCurtain onComplete={handleIntroComplete} />

      <Navbar
        activeChapter={activeChapter}
        onOpenResume={() => setResumeOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className={resumeOpen ? 'no-print' : ''}>
        <Hero
          ready={introDone}
          onExploreWork={() => scrollToSection('work')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <WorkShowcase onSelectProject={setSelectedProject} />
        <AboutSection />
        <TimelineSection />
        <SkillsSection />
      </main>

      <div className={resumeOpen ? 'no-print' : ''}>
        <ContactFooter
          onOpenResume={() => setResumeOpen(true)}
          onBackToTop={() => scrollToSection('hero')}
        />
        <EndTakeover onReturnUp={scrollUpFromEnd} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </>
  );
}
