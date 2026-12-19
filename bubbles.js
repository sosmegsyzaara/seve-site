/* Bulles animées des pages 1 et 2 du cahier SÈVE.
   Les coordonnées sont en pixels de l'image source (3840 px de large). */
(function () {
  const SCENES = {
    apropos: {          // bulles fixes de la page 4 : éclatent au clic puis réapparaissent
      W: 3840, H: 2160, static: true,
      fill: '#eff2df', fillOpacity: 0.88, stroke: '#a5e3c4', shine: '#ffffff',
      bubbles: [[3302, 1278, 134], [3338, 550, 139], [2187, 1659, 111], [267, 1883, 78], [2702, 816, 68]]
    },
    mission: {          // bulles fixes de la page 5 : éclatent au clic puis réapparaissent
      W: 3840, H: 2160, static: true,
      fill: '#477177', fillOpacity: 0.85, stroke: '#7db4a5', shine: '#e0e0d4',
      bubbles: [[853, 1032, 134], [357, 438, 139], [1450, 697, 102], [1092, 1474, 73], [3423, 1952, 71], [201, 1246, 71]],
      mask: 'images/page-05-bubble-mask.png'
    },
    typo: {          // page 14 (Typographie) : les bulles montent doucement en ondulant, comme sur la couverture
      W: 3840, H: 2160, spawnY: null,
      ext: 300, autoPopY: -40,   // éclatent toutes seules en franchissant le haut de la page
      fill: '#eff2df', fillOpacity: 0.8, stroke: '#a5e3c4', shine: '#ffffff',
      bubbles: [[1749, 476, 114], [3380, 725, 122], [2420, 1507, 97], [168, 171, 69], [2314, 842, 53], [524, 1353, 51], [428, 720, 51], [1784, 1169, 38], [900, 2350, 60], [2900, 2500, 85], [3600, 2700, 50]]
    },
    illustration: {          // bulles fixes de la page 17 : éclatent au clic puis réapparaissent
      W: 3840, H: 2160, static: true,
      fill: '#477177', fillOpacity: 0.85, stroke: '#7db4a5', shine: '#e0e0d4',
      bubbles: [[1286, 714, 225], [1026, 1677, 179], [812, 1097, 159], [1225, 1289, 98], [403, 859, 118], [748, 422, 105], [487, 1379, 85]]
    },
    couverture: {
      W: 3840, H: 2160,
      fill: '#eff2df', fillOpacity: 0.88, stroke: '#a5e3c4', shine: '#ffffff',
      spawnY: 2160,          // les bulles naissent derrière les vagues
      front: [1412, 1393, 1381, 1372, 1366, 1362, 1359, 1358, 1360, 1364, 1372, 1385, 1402, 1423, 1443, 1459, 1474, 1486, 1495, 1501, 1506, 1510, 1512, 1512, 1512, 1510, 1507, 1505, 1503, 1502, 1503, 1505, 1508, 1513, 1519, 1527, 1536, 1547, 1559, 1574, 1591, 1609, 1629, 1652, 1676, 1703, 1733, 1746, 1743, 1740, 1738, 1736, 1735, 1734, 1734, 1734, 1735, 1736, 1737, 1739, 1742, 1744, 1748, 1752, 1757, 1762, 1768, 1774, 1780, 1788, 1796, 1804, 1814, 1824, 1835, 1846, 1859, 1873, 1887, 1886, 1876, 1865, 1855, 1846, 1837, 1829, 1822, 1814, 1808, 1801, 1795, 1790, 1785, 1780, 1776, 1772, 1769, 1766, 1763, 1761, 1760, 1758, 1757, 1757, 1756, 1756, 1757, 1758, 1759, 1760, 1762, 1764, 1767, 1770, 1774, 1777, 1782, 1786, 1791, 1796, 1802, 1808, 1815, 1822, 1829, 1837, 1845, 1854, 1856, 1840, 1825, 1811, 1797, 1785, 1773, 1762, 1752, 1741, 1732, 1724, 1716, 1708, 1701, 1695, 1689, 1684, 1680, 1675, 1672, 1668, 1666, 1664, 1662, 1661, 1661, 1661, 1662, 1663, 1664, 1666, 1668, 1672, 1675, 1680, 1684, 1690, 1695, 1702, 1709, 1716, 1725, 1707, 1688, 1671, 1654, 1640, 1627, 1614, 1602, 1592, 1583, 1575, 1567, 1560, 1554, 1549, 1545, 1541, 1538, 1536, 1535, 1534, 1534, 1535, 1537, 1539, 1542, 1546, 1550, 1555, 1561, 1568, 1576, 1584, 1593, 1602, 1573, 1549, 1527, 1509, 1492, 1479, 1467, 1458, 1452, 1447, 1444, 1444, 1444, 1444, 1447, 1450, 1453, 1458, 1463, 1469, 1475, 1483, 1449, 1421, 1398, 1379, 1363, 1349, 1337, 1327, 1319, 1311, 1305, 1300], frontStep: 16,   // haut des vagues (devant les bulles)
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
      // continuent de monter dans la mer bleue de la couverture et éclatent à sa surface
      ext: 417, step: 16,
      surface: [-391, -393, -392, -390, -385, -379, -372, -362, -349, -330, -297, -219, -224, -228, -231, -234, -236, -237, -237, -237, -236, -234, -231, -228, -224, -219, -213, -206, -199, -190, -181, -169, -157, -143, -127, -109, -90, -67, -41, -35, -44, -52, -59, -65, -72, -77, -82, -87, -90, -94, -97, -100, -102, -103, -105, -105, -106, -105, -105, -104, -102, -100, -97, -94, -91, -87, -83, -78, -73, -67, -61, -54, -46, -48, -55, -62, -67, -73, -79, -84, -90, -94, -99, -103, -107, -111, -114, -118, -121, -123, -126, -128, -131, -133, -134, -136, -137, -138, -138, -138, -139, -139, -139, -138, -138, -137, -136, -135, -133, -131, -129, -127, -124, -122, -119, -116, -112, -108, -105, -100, -96, -91, -87, -81, -76, -70, -64, -58, -51, -45, -53, -64, -74, -83, -92, -101, -109, -118, -125, -133, -139, -146, -152, -157, -163, -168, -173, -178, -182, -185, -189, -192, -195, -197, -199, -200, -202, -203, -203, -204, -204, -203, -202, -201, -199, -198, -196, -193, -190, -186, -183, -178, -173, -168, -162, -157, -151, -143, -136, -129, -125, -141, -157, -171, -185, -198, -210, -220, -230, -240, -248, -256, -263, -270, -275, -280, -285, -289, -292, -295, -297, -299, -299, -300, -299, -298, -296, -294, -290, -286, -281, -276, -269, -262, -254, -244, -234, -222, -209, -196, -180, -162, -185, -219, -250, -274, -296, -317, -335, -350, -365, -377, -387, -395, -401, -406, -407, -407, -404, -398],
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
    const hit = document.createElementNS(NS, 'circle');   // zone de clic invisible, plus grande
    hit.setAttribute('r', R * 1.3);
    hit.setAttribute('fill', 'transparent');
    hit.classList.add('bubble-hit');
    g.append(c, h, hit);
    g.classList.add('bubble');
    svg.appendChild(g);
    return {
      g, R, baseX: x, y, pop: null, drops: null,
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
    const ext = s.ext || 0;
    svg.setAttribute('viewBox', `0 ${-ext} ${s.W} ${s.H + ext}`);
    if (ext) {
      svg.classList.add('bubbles-extended');
      svg.style.top = `${-ext / s.H * 100}%`;
      svg.style.height = `${(s.H + ext) / s.H * 100}%`;
    }
    svg.setAttribute('aria-hidden', 'true');
    const waves = section.querySelector('.waves-layer');
    section.insertBefore(svg, waves || section.children[1] || null);

    const list = s.bubbles.map(([x, y, R]) => makeBubble(svg, s, x, y, R));
    if (s.static) list.forEach(b => { b.a1 = 0; b.a2 = 0; b.v = 0; });
    if (s.mask) { svg.style.webkitMaskImage = svg.style.maskImage = `url("${s.mask}")`;
                  svg.style.webkitMaskSize = svg.style.maskSize = '100% 100%'; }
    let t = 0, last = null, running = false;

    // Un clic (ou un toucher) fait éclater la bulle
    const POP = 0.38;   // durée de l'éclatement (s)
    let popLoop = false;
    function popTick(now) {          // fait avancer l'éclatement même si l'animation est en pause
      if (running) { popLoop = false; return; }
      const dt = last == null ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      for (const b of list) if (b.popDone) finishPop(b);
      draw();
      if (list.some(b => b.pop != null)) requestAnimationFrame(popTick); else popLoop = false;
    }
    function pop(b) {
      if (b.pop != null) return;
      if (!running && !popLoop) { popLoop = true; last = null; requestAnimationFrame(popTick); }
      b.pop = t;
      b.drops = [];
      const n = 7;
      for (let i = 0; i < n; i++) {
        const d = document.createElementNS(NS, 'circle');
        d.setAttribute('fill', s.stroke);
        b.g.appendChild(d);
        const ang = (i / n) * Math.PI * 2 + rand(-0.3, 0.3);
        b.drops.push({ el: d, ang, dist: b.R * rand(1.1, 1.5), r: b.R * rand(0.06, 0.1) });
      }
    }
    for (const b of list) {
      const onHit = (e) => {
        if (s.front) {   // la bulle est-elle cachée derrière les vagues à cet endroit ?
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
          const i = Math.max(0, Math.min(s.front.length - 1, Math.round(p.x / s.frontStep)));
          if (p.y >= s.front[i]) return;
        }
        e.stopPropagation(); pop(b);
      };
      b.g.addEventListener('pointerdown', (e) => { e.preventDefault(); onHit(e); });
      b.g.addEventListener('click', onHit);   // secours
    }
    // zone de clic : au moins ~24 px à l'écran, même quand la page est affichée petite
    function sizeHits() {
      const k = s.W / Math.max(1, svg.getBoundingClientRect().width);
      for (const b of list) b.g.querySelector('.bubble-hit').setAttribute('r', Math.max(b.R * 1.3, 24 * k));
    }
    sizeHits(); window.addEventListener('resize', sizeHits);

    function draw() {
      for (const b of list) {
        const x = b.baseX + b.a1 * Math.sin(b.f1 * t * 6.283 + b.p1)
                          + b.a2 * Math.sin(b.f2 * t * 6.283 + b.p2);
        let fade, scale = 1;
        if (s.surface) {
          // distance entre le haut de la bulle et la surface de la vague bleue
          const i = Math.max(0, Math.min(s.surface.length - 1, Math.round(x / s.step)));
          const d = (b.y - b.R) - s.surface[i];
          fade = Math.min(1, Math.max(0, d / 70));
          scale = 1 + (1 - fade) * 0.18;        // petit « pop » en éclatant
          b.popped = d <= 0;
        } else if (s.static) {
          fade = b.grow != null ? b.grow : 1;
          if (b.grow != null) scale = 0.4 + 0.6 * b.grow;
        } else if (s.autoPopY != null) {
          fade = 1;
        } else {
          fade = Math.min(1, Math.max(0, (b.y + b.R) / (s.H * 0.14)));
        }
        if (b.pop != null) {
          const p = Math.min(1, (t - b.pop) / POP);
          const e = 1 - Math.pow(1 - p, 3);
          scale *= 1 + 0.35 * e;                      // la bulle gonfle…
          b.g.children[0].setAttribute('opacity', (1 - p * 1.6).toFixed(3));   // …et disparaît
          b.g.children[1].setAttribute('opacity', (1 - p * 2).toFixed(3));
          for (const d of b.drops) {                  // petites gouttelettes projetées
            d.el.setAttribute('cx', (Math.cos(d.ang) * d.dist * (0.75 + 0.5 * e)).toFixed(1));
            d.el.setAttribute('cy', (Math.sin(d.ang) * d.dist * (0.75 + 0.5 * e) + 40 * p * p).toFixed(1));
            d.el.setAttribute('r', (d.r * (1 - p * 0.6)).toFixed(1));
            d.el.setAttribute('opacity', (1 - p).toFixed(3));
          }
          if (p >= 1) b.popDone = true;
        }
        b.g.setAttribute('transform', `translate(${x.toFixed(1)} ${b.y.toFixed(1)}) scale(${scale.toFixed(3)})`);
        b.g.setAttribute('opacity', fade.toFixed(3));
      }
    }

    function finishPop(b) {
      b.drops.forEach(d => d.el.remove());
      b.drops = null; b.pop = null; b.popDone = false;
      b.g.children[0].removeAttribute('opacity'); b.g.children[1].removeAttribute('opacity');
      if (s.static || reduce) {
        b.g.setAttribute('visibility', 'hidden');
        setTimeout(() => {
          b.grow = 0; b.g.removeAttribute('visibility');
          const t0 = performance.now();
          (function g(now) {
            const p = Math.min(1, (now - t0) / 700);
            b.grow = 1 - Math.pow(1 - p, 3); draw();
            if (p < 1) requestAnimationFrame(g); else { b.grow = null; draw(); }
          })(t0);
        }, 3500);
      }
      else respawn(b, s);
    }

    function frame(now) {
      if (!running) return;
      const dt = last == null ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      for (const b of list) {
        if (b.pop == null) b.y -= b.v * dt;
        if (b.pop == null && s.autoPopY != null && b.y - b.R < s.autoPopY) pop(b);
        if (b.popDone) finishPop(b);
        else if (b.pop == null && (b.y < -b.R - (s.ext || 0) || b.popped)) { b.popped = false; respawn(b, s); }
      }
      draw();
      requestAnimationFrame(frame);
    }

    draw();
    if (reduce || s.static) return;

    // n'anime que lorsque la page est visible à l'écran
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; last = null; requestAnimationFrame(frame); }
      else if (!e.isIntersecting) running = false;
    }).observe(section);
  }

  document.querySelectorAll('[data-bubbles]').forEach(setup);
})();
