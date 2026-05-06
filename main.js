/* =============================================
   BR SOMMERFEST 2025 — MAIN.JS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ---- STICKY NAV ----
  const nav  = document.querySelector('.site-nav');
  const hero = document.querySelector('#hero');

  if (nav && hero) {
    const navObserver = new IntersectionObserver(
      ([entry]) => nav.classList.toggle('nav--sticky', !entry.isIntersecting),
      { threshold: 0.05 }
    );
    navObserver.observe(hero);
  }

  // ---- MOBILE NAV TOGGLE ----
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu   = document.querySelector('.nav__menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('nav__menu--open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav__menu--open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- SCROLL REVEAL ----
  const revealClasses = ['.reveal', '.reveal-left', '.reveal-right'];
  const revealEls = document.querySelectorAll(revealClasses.join(', '));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach(el => revealObserver.observe(el));

  // ---- TIMELINE STAGGER ----
  document.querySelectorAll('.timeline__item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.1}s`;
  });

  // ---- ACTIVITY CARDS STAGGER ----
  document.querySelectorAll('.activity-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
  });

  // ---- COUNTER ANIMATION ----
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix   || '';
    const prefix   = el.dataset.prefix   || '';
    const duration = 1800;
    const startTs  = performance.now();

    function tick(now) {
      const elapsed  = now - startTs;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = Math.floor(eased * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll('.counter-number').forEach(el => counterObserver.observe(el));

});
