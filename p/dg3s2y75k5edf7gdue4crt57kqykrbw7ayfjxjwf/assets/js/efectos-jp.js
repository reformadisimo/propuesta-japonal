/* Efectos japoneses pausados: sello que estampa el logo, pétalos de cerezo en la portada, pincelada bajo los títulos y ruta que se dibuja. Una sola vez cada uno; quietos con «Reducir movimiento» salvo ?mov=1. */
const quieto = () => !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
const iniciar = () => {
  const q = quieto(); if (q) document.documentElement.classList.add('ef-quieto');

  /* 1) Sello: el logo cae con un golpe y deja un aro rojo (solo en la portada). */
  const sello = () => {
    const m = document.querySelector('.cab .marca'); if (!m || !document.querySelector('.hero-foto') || m.dataset.sello) return; m.dataset.sello = '1';
    if (!q) setTimeout(() => m.classList.add('sello-on'), 1400);
  };

  /* Pincelada bajo «Desde 3.000 € por persona»: se dibuja al cargar la portada. */
  const precio = () => { const e = document.querySelector('.hero-foto .precio-hero'); if (!e || e.dataset.pin) return; e.dataset.pin = '1'; setTimeout(() => e.classList.add('pin-hero'), q ? 0 : 2200); };

  /* 2) Pétalos: nueve, muy lentos, se posan abajo del primer pantallazo. */
  const petalos = () => {
    if (q) return;
    const h = document.querySelector('.hero-foto'); if (!h || h.dataset.pet) return; h.dataset.pet = '1';
    const c = document.createElement('div'); c.className = 'petalos'; c.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('span'); p.className = 'petalo';
      p.style.left = `${6 + i * 10.5}%`;
      p.style.setProperty('--x', `${(i % 2 ? 1 : -1) * (20 + (i * 13) % 50)}px`);
      p.style.setProperty('--t', `${11 + (i * 7) % 6}s`);
      p.style.setProperty('--d', `${3 + i * 1.1}s`);
      c.appendChild(p);
    }
    h.appendChild(c);
  };

  /* 3) Pincelada bajo cada h2 y 4) ruta que se dibuja: al llegar a la pantalla. */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('pin-on', 'rt-on'); } }), { rootMargin: '0px 0px -10% 0px', threshold: 0.35 });
    const marcar = (raiz) => {
      raiz.querySelectorAll('main h2:not(.sr), .sec h2').forEach((h) => { if (h.dataset.pin || h.closest('dialog, .hero, .hero-foto')) return; h.dataset.pin = '1'; h.classList.add('pin'); io.observe(h); });
      raiz.querySelectorAll('.mapa svg').forEach((s) => {
        if (s.dataset.rt) return; s.dataset.rt = '1'; s.classList.add('rt');
        const l = s.querySelector('polyline'); if (l) l.classList.add('rt-l');
        const cs = s.querySelectorAll('circle'); const tt = (i) => `${(0.3 + (cs.length > 1 ? i / (cs.length - 1) : 0) * 3.5).toFixed(2)}s`;
        cs.forEach((c, i) => { c.classList.add('rt-p'); c.style.setProperty('--dl', tt(i)); });
        let ci = -1; s.querySelectorAll('text').forEach((t) => { if (!t.hasAttribute('aria-hidden')) ci++; t.classList.add('rt-t'); t.style.setProperty('--dl', tt(Math.max(ci, 0))); });
        const g = document.createElementNS(NS, 'path'); const w = 560, H = 230; let d = '';
        for (let x = 0; x < w; x += 28) d += `M${x} ${H - 8} a14 14 0 0 1 28 0 `;
        g.setAttribute('d', d); g.setAttribute('fill', 'none'); g.setAttribute('stroke', '#A83A2A'); g.setAttribute('stroke-width', '1'); g.setAttribute('opacity', '.12'); s.appendChild(g);
        io.observe(s);
      });
    };
    marcar(document.body);
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { marcar(n); sello(); petalos(); precio(); } }))).observe(document.body, { childList: true, subtree: true });
  }
  sello(); petalos(); precio();
};
try { if (/[?&]mov=1/.test(location.search)) sessionStorage.setItem('jp-mov', '1'); if (/[?&]mov=0/.test(location.search)) sessionStorage.removeItem('jp-mov'); if (sessionStorage.getItem('jp-mov')) document.documentElement.classList.add('mov'); } catch (_) { /* sin almacenamiento */ }
if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
