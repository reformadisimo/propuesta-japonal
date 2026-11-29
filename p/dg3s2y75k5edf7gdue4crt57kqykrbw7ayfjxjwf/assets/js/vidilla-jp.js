/* Vidilla en las tarjetas planas: franja de color que se dibuja, kanji grande y tenue en la esquina, aparición escalonada y levantarse al pasar el ratón. Solo decoración (aria-hidden); con «Reducir movimiento» se ve todo quieto y ya colocado. */
const quieto = () => !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const sin = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const KANJI = [
  [/ceremonia del te|ceremonia/, '茶'],
  [/luna de miel/, '愛'], [/familia/, '家'], [/encuentra tu ruta/, '道'], [/preparamos/, '備'], [/disena tu viaje|disena/, '描'], [/esencias/, '和'], [/imprescindible/, '要'], [/completo/, '全'], [/alpes/, '山'], [/buceo|okinawa|playa/, '海'], [/esquiar|nieve/, '雪'], [/kyudo|tiro con arco/, '弓'], [/parques/, '遊'], [/todas las guias|guias|blog/, '本'], [/que ver|tokio, a tu gusto|tokio/, '東'], [/samurai/, '侍'], [/onsen|ryokan/, '湯'], [/anime|manga/, '漫'],
  [/antes de salir/, '発'], [/todo a mano/, '手'], [/ya en japon/, '着'], [/ayuda|apoyo|equipo/, '縁'],
  [/kimono|yukata/, '着'], [/fuji|monte|volcan/, '山'], [/templo|santuario|budis/, '寺'], [/un dia en|dia corriente/, '日'], [/objetos|museo/, '物'],
  [/comer|comida|restaur|mercado|ramen|sushi/, '食'], [/epoca|estacion|cuando|flor|otono|primavera/, '季'], [/excursion|ruta|recorrido/, '道'],
  [/zona|dormir|alojamiento|ryokan|hotel/, '宿'], [/bolsillo|problemas|herramienta/, '袋'], [/japones|frases|costumbres|hablar/, '話'], [/60 segundos|segundos|descubre tu/, '秒'],
  [/dias dedicar|ciudad|barrio|tokio|kioto|osaka/, '街'], [/descubre japon|experiencias interactivas/, '発'], [/kintsugi|sumo|ceremonia|te\b/, '茶'],
  [/planifica|presupuesto|duracion|transporte/, '計'], [/ciudades y barrios/, '街'], [/rutas y excursiones/, '道'], [/cuando viajar/, '季'], [/experiencias/, '験'], [/comer en japon/, '食'],
  [/bodas/, '婚'], [/google|resena|opinion/, '評'], [/viajeros|\+5\.000/, '旅'],
];
const RESERVA = ['旅', '和', '桜', '福', '縁', '波', '月', '花'];
const COLORES = ['#A83A2A', '#2F4A6B', '#5F7F4F', '#B8892D'];
const pilla = (txt, i) => { const t = sin(txt); for (const [r, k] of KANJI) if (r.test(t)) return k; return RESERVA[i % RESERVA.length]; };

/* Kanji gigante y tenue detrás del titular de la portada y de algunas secciones; sube un poco al bajar. */
const GIGANTES = [['.hero-foto .hero-txt', '旅'], ['#experiencias-home', '験'], ['#descubre-home', '発'], ['#lugares', '街'], ['#cuando', '季'], ['#cambio', '縁']];
const gigantes = (q) => {
  const hechos = [];
  GIGANTES.forEach(([sel, k]) => {
    const e = document.querySelector(sel); if (!e || e.dataset.gk) return; e.dataset.gk = '1';
    const host = sel.startsWith('.hero') ? e : e; host.classList.add('gk-host');
    const g = document.createElement('span'); g.className = `gk${sel.startsWith('.hero') ? ' gk-hero' : ''}`; g.setAttribute('aria-hidden', 'true'); g.setAttribute('lang', 'ja'); g.textContent = k; host.prepend(g); hechos.push([host, g]);
  });
  if (q || !hechos.length) return hechos;
  let espera = false;
  const mover = () => { espera = false; const h = innerHeight; hechos.forEach(([host, g]) => { const r = host.getBoundingClientRect(); if (r.bottom < -100 || r.top > h + 100) return; g.style.setProperty('--gy', `${(((r.top + r.height / 2) - h / 2) * -0.12).toFixed(1)}px`); }); };
  addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(mover); } }, { passive: true }); mover();
  return hechos;
};

/* Números que cuentan: solo las cifras de opiniones (nunca el precio). */
const cuenta = (b) => {
  const txt = b.textContent.trim(); const m = txt.match(/^(\+?)([\d.,]+)(.*)$/); if (!m) return;
  const dec = m[2].includes(',') ? m[2].split(',')[1].length : 0; const fin = parseFloat(m[2].replace(/\./g, '').replace(',', '.')); if (!isFinite(fin)) return;
  b.setAttribute('aria-label', txt); const t0 = performance.now(), dur = 1600;
  const f = (n) => n.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: fin >= 1000 });
  const paso = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); b.textContent = `${m[1]}${f(fin * e)}${m[3]}`; if (k < 1) requestAnimationFrame(paso); else b.textContent = txt; };
  b.textContent = `${m[1]}${f(0)}${m[3]}`; requestAnimationFrame(paso);
};

const MSEL = '.cab .sub a:not(.mega-todo), nav[aria-label="Principal (móvil)"] li li a';
const iniciar = () => {
  const q = quieto(); if (q) document.documentElement.classList.add('vd-quieto');
  const gk = () => gigantes(q); gk();
  const io = !q && 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vd-on'); io.unobserve(e.target); const b = e.target.matches('.opi-mini li') && e.target.querySelector('b'); if (b) setTimeout(() => cuenta(b), 400); } }), { threshold: 0.35 }) : null;
  const SEL = '.tarj:not(:has(.img)):not(.ayuda), .gfam-a:not(.gfam-f), .opi-mini li, .panel:has(> h3:first-child):not(:has(ul, ol, table, pre, details, input, button, select, textarea, img, svg, canvas, form, a.btn))';
  /* Menús desplegables: insignia con kanji a la izquierda de cada enlace. */
  const menus = (raiz) => {
    const l = [...(raiz.matches && raiz.matches(MSEL) ? [raiz] : []), ...(raiz.querySelectorAll ? raiz.querySelectorAll(MSEL) : [])];
    l.forEach((a, i) => {
      if (a.dataset.mn) return; a.dataset.mn = '1';
      const k = document.createElement('span'); k.className = 'mn-k'; k.setAttribute('aria-hidden', 'true'); k.setAttribute('lang', 'ja'); k.textContent = pilla(a.firstChild ? a.firstChild.textContent : a.textContent, i);
      const idx = [...a.parentElement.children].filter((x) => x.tagName === 'A').indexOf(a); a.style.setProperty('--mc', COLORES[(idx < 0 ? i : idx) % COLORES.length]); a.style.setProperty('--mi', `${Math.max(idx, 0) * 0.05}s`);
      a.classList.add('mn'); a.prepend(k);
    });
  };
  menus(document.body);
  const marcar = (raiz) => {
    menus(raiz);
    const lista = [...(raiz.matches && raiz.matches(SEL) ? [raiz] : []), ...raiz.querySelectorAll(SEL)];
    lista.forEach((c) => {
      if (c.dataset.vd) return; c.dataset.vd = '1';
      const hermanos = [...(c.parentElement ? c.parentElement.children : [])]; const i = Math.max(0, hermanos.indexOf(c));
      c.classList.add('vd'); c.style.setProperty('--vc', COLORES[i % COLORES.length]); c.style.setProperty('--vd', `${Math.min(i, 7) * 0.12}s`);
      const k = document.createElement('span'); k.className = 'vd-k'; k.setAttribute('aria-hidden', 'true'); k.setAttribute('lang', 'ja'); k.textContent = pilla((c.matches('.opi-mini li') ? (c.querySelector('span') || c) : (c.querySelector('h3, b') || c)).textContent || '', i);
      c.appendChild(k);
      if (io) { c.classList.add('vd-pre'); io.observe(c); } else c.classList.add('vd-on');
    });
  };
  marcar(document.body);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { marcar(n); gk(); } }))).observe(document.body, { childList: true, subtree: true });
};
if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
