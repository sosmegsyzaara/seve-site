/* Page « Palette de couleurs » : les cartes glissent et se posent
   comme si on les lançait doucement sur une table. */
(function () {
  const section = document.querySelector('[data-cards]');
  if (!section || !section.animate) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // point de départ de chaque carte (fraction de la largeur / hauteur de la page)
  // et rotation supplémentaire au départ
  const THROWS = {
    ardoise: { dx: -0.42, dy: 0.38, rot: -26, delay: 0 },
    menthe:  { dx: -0.12, dy: 0.62, rot: 20,  delay: 360 },
    creme:   { dx: 0.22,  dy: -0.55, rot: -18, delay: 720 },
    corail:  { dx: 0.44,  dy: 0.40, rot: 28,  delay: 1080 }
  };

  const cards = [...section.querySelectorAll('.card')];
  section.classList.add('cards-waiting');
  let played = false;

  function play() {
    played = true;
    section.classList.remove('cards-waiting');
    const W = section.clientWidth, H = section.clientHeight;
    for (const card of cards) {
      const t = THROWS[card.dataset.card];
      const x = t.dx * W, y = t.dy * H;
      card.animate([
        { transform: `translate(${x}px, ${y}px) rotate(${t.rot}deg) scale(1.06)`,
          opacity: 0, filter: 'drop-shadow(0 40px 40px rgba(20,40,50,.35))', offset: 0 },
        { opacity: 1, offset: 0.12 },
        { transform: `translate(${-x * 0.012}px, ${-y * 0.012}px) rotate(${-t.rot * 0.035}deg) scale(1)`,
          filter: 'drop-shadow(0 6px 8px rgba(20,40,50,.15))', offset: 0.82 },
        { transform: 'none', opacity: 1, filter: 'drop-shadow(0 0 0 rgba(20,40,50,0))', offset: 1 }
      ], {
        duration: 2900, delay: t.delay,
        easing: 'cubic-bezier(.22,.75,.28,1)', fill: 'backwards'
      });
    }
  }

  function reset() {
    played = false;
    cards.forEach(c => c.getAnimations().forEach(a => a.cancel()));
    section.classList.add('cards-waiting');
  }

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting && e.intersectionRatio >= 0.35 && !played) play();
      else if (!e.isIntersecting && played) reset();   // rejoue à la prochaine visite
    }
  }, { threshold: [0, 0.35] }).observe(section);
})();
