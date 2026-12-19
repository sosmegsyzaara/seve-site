/* Page « Zone de protection » : le gabarit se trace, les « e » apparaissent,
   le logo se pose, puis la flèche s'allonge vers le logo. */
(function () {
  const section = document.querySelector('[data-zone]');
  if (!section) return;
  // La page arrive déjà « en attente » (classe dans le HTML) : rien ne clignote avant l'animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    section.classList.remove('zone-wait');
    return;
  }
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting && e.intersectionRatio >= 0.35) section.classList.add('zone-in');
      else if (!e.isIntersecting) section.classList.remove('zone-in');   // rejoue à la prochaine visite
    }
  }, { threshold: [0, 0.35] }).observe(section);
})();
