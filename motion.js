/* Sensation « easy ease » sur tout le site :
   1) défilement doux (Lenis) à la molette / au trackpad
   2) chaque page se pose doucement en entrant à l'écran */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1) Défilement doux : réactif, mais avec une petite glisse à l'arrêt
  if (window.Lenis) {
    const lenis = new Lenis({
      lerp: 0.22,               // plus grand = plus vif / plus de contrôle
      wheelMultiplier: 1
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
      const duration = Math.min(2.1, Math.max(0.9, 0.8 + dist / 5000));
      lenis.scrollTo(target, { duration, easing: easeInOutCubic });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  }

  // 2) Pages de chapitre : seuls les mots arrivent en douceur (les pages ne bougent pas)
  const vh = window.innerHeight;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('words-in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  document.querySelectorAll('.page[data-words]').forEach(p => {
    if (p.getBoundingClientRect().top < vh * 0.8) return;   // déjà visible au chargement
    p.classList.add('words-wait');
    io.observe(p);
  });
})();
