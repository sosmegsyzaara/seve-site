/* Sensation « easy ease » sur tout le site :
   1) défilement doux (Lenis) à la molette / au trackpad
   2) chaque page se pose doucement en entrant à l'écran */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1) Défilement doux : réactif, mais avec une petite glisse à l'arrêt
  if (window.Lenis) {
    const lenis = new Lenis({
      lerp: 0.14,               // plus grand = plus vif (0.075 avant)
      wheelMultiplier: 1.15
    });
    document.documentElement.style.scrollBehavior = 'auto';
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    window.__lenis = lenis;

    // Liens vers une section (menu, table des matières, retour en haut) :
    // départ et arrivée en douceur, durée selon la distance à parcourir
    const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const dist = Math.abs(target.getBoundingClientRect().top);
      const duration = Math.min(3.2, Math.max(1.4, 1.1 + dist / 3500));
      lenis.scrollTo(target, { duration, easing: easeInOutCubic });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  }

  // 2) Arrivée douce de chaque page
  const pages = [...document.querySelectorAll('main .page')];
  const vh = window.innerHeight;
  for (const page of pages) {
    const inner = document.createElement('div');
    inner.className = 'page-inner';
    while (page.firstChild) inner.appendChild(page.firstChild);
    page.appendChild(inner);
    // les pages déjà visibles au chargement ne s'animent pas
    if (page.getBoundingClientRect().top < vh * 0.9) continue;
    page.classList.add('reveal');
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
  document.querySelectorAll('.page.reveal').forEach(p => io.observe(p));
})();
