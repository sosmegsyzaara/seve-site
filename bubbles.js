/* Bulles animées des pages 1 et 2 du cahier SÈVE.
   Les coordonnées sont en pixels de l'image source (3840 px de large). */
(function () {
  const SCENES = {
    couverture: {
      W: 3840, H: 2160,
      fill: '#eff2df', fillOpacity: 0.88, stroke: '#a5e3c4', shine: '#ffffff',
      spawnY: 2160,          // les bulles naissent derrière les vagues
      bubbles: [
        [658, 502, 59], [3612, 582, 91], [2748, 650, 73], [338, 824, 106],
        [3354, 978, 175], [3118, 1412, 90], [432, 1470, 218], [902, 1582, 64],
        [2652, 1698, 141],
        // bulles supplémentaires, cachées sous les vagues au départ
        [1500, 2000, 70], [3300, 2050, 110], [700, 2100, 85]
      ]
    },
    table: {
      W: 3840, H: 2040,
      fill: '#477177', fillOpacity: 0.85, stroke: '#7db4a5', shine: '#e0e0d4',
      spawnY: null,          // naissent sous le bas de la page
      bubbles: [
        [3038, 310, 110], [524, 414, 79], [3484, 878, 164], [448, 1196, 151],
        [2150, 1436, 87],
        [1300, 2250, 95], [2800, 2400, 70], [3700, 2600, 120]
      ]
    }
  };

  const NS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  function makeBubble(svg, s, x, y, R) {
    const g = document.createElementNS(NS, 'g');
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', R - R * 0.045);
    c.setAttribute('fill', s.fill);
    c.setAttribute('fill-opacity', s.fillOpacity);
    c.setAttribute('stroke', s.stroke);
    c.setAttribute('stroke-width', R * 0.09);
    const h = document.createElementNS(NS, 'circle');
    h.setAttribute('cx', -R * 0.48);
    h.setAttribute('cy', -R * 0.48);
    h.setAttribute('r', R * 0.15);
    h.setAttribute('fill', s.shine);
    g.append(c, h);
    svg.appendChild(g);
    return {
      g, R, baseX: x, y,
      v: 24 + R * 0.14 + rand(-5, 5),            // vitesse de montée (px/s)
      a1: rand(18, 45), f1: rand(0.18, 0.32), p1: rand(0, 6.28),
      a2: rand(6, 16),  f2: rand(0.5, 0.9),   p2: rand(0, 6.28)
    };
  }

  function respawn(b, s) {
    b.baseX = rand(b.R + 40, s.W - b.R - 40);
    b.y = (s.spawnY ?? s.H) + b.R + rand(0, s.H * 0.25);
  }

  function setup(section) {
    const s = SCENES[section.dataset.bubbles];
    if (!s) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'bubbles-layer');
    svg.setAttribute('viewBox', `0 0 ${s.W} ${s.H}`);
    svg.setAttribute('aria-hidden', 'true');
    const waves = section.querySelector('.waves-layer');
    section.insertBefore(svg, waves || section.children[1] || null);

    const list = s.bubbles.map(([x, y, R]) => makeBubble(svg, s, x, y, R));
    let t = 0, last = null, running = false;

    function draw() {
      for (const b of list) {
        const x = b.baseX + b.a1 * Math.sin(b.f1 * t * 6.283 + b.p1)
                          + b.a2 * Math.sin(b.f2 * t * 6.283 + b.p2);
        const fade = Math.min(1, Math.max(0, (b.y + b.R) / (s.H * 0.14)));
        b.g.setAttribute('transform', `translate(${x.toFixed(1)} ${b.y.toFixed(1)})`);
        b.g.setAttribute('opacity', fade.toFixed(3));
      }
    }

    function frame(now) {
      if (!running) return;
      const dt = last == null ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      for (const b of list) {
        b.y -= b.v * dt;
        if (b.y < -b.R) respawn(b, s);
      }
      draw();
      requestAnimationFrame(frame);
    }

    draw();
    if (reduce) return;

    // n'anime que lorsque la page est visible à l'écran
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; last = null; requestAnimationFrame(frame); }
      else if (!e.isIntersecting) running = false;
    }).observe(section);
  }

  document.querySelectorAll('[data-bubbles]').forEach(setup);
})();
