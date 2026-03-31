/* ============================================================
   reveal.js — Scroll-Triggered Reveal Animations
   Adds .visible to any .reveal element that enters viewport
============================================================ */

(function () {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
