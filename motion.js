/* Sensation « easy ease » sur tout le site :
   1) défilement doux (Lenis) à la molette / au trackpad
   2) chaque page se pose doucement en entrant à l'écran */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1) Défilement doux
  if (window.Lenis) {
    const bar = document.querySelector('.topbar');
    const lenis = new Lenis({
      lerp: 0.075,              // plus petit = plus doux
      wheelMultiplier: 0.9,
      anchors: { offset: -(bar ? bar.offsetHeight : 56), duration: 1.6 }
    });
    document.documentElement.style.scrollBehavior = 'auto';
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    window.__lenis = lenis;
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
