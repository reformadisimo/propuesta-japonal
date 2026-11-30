/* Vidilla en toda la web, sin ir página por página: cualquier caja (borde + esquinas redondeadas + texto) recibe franja de color, kanji tenue, aparición escalonada y levantarse al pasar el ratón; las secciones de fondo, un kanji gigante que sube al bajar; los menús, insignias con kanji; las cifras de opiniones cuentan. Todo decorativo (aria-hidden); con «Reducir movimiento» se ve quieto y colocado. */
const quieto = () => !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const sin = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const KANJI = [
  [/ceremonia del te|ceremonia/, '茶'], [/ikigai/, '生'], [/omotenashi|hospitalidad/, '心'], [/kaizen|mejora continua/, '改'], [/luna de miel/, '愛'], [/familia/, '家'], [/encuentra tu ruta/, '道'], [/preparamos|preparacion/, '備'], [/disena tu viaje|disena/, '描'],
  [/esencias/, '和'], [/imprescindible/, '要'], [/completo/, '全'], [/alpes/, '山'], [/buceo|okinawa|playa/, '海'], [/esquiar|nieve/, '雪'], [/kyudo|tiro con arco/, '弓'], [/parques/, '遊'], [/cuaderno|diario/, '記'], [/todas las guias|guias|blog/, '本'],
  [/samurai/, '侍'], [/onsen|ryokan/, '湯'], [/anime|manga/, '漫'], [/kimono|yukata/, '着'], [/fuji|monte|volcan/, '山'], [/templo|santuario|budis/, '寺'], [/un dia en|dia corriente/, '日'], [/objetos|museo/, '物'],
  [/casa japonesa|genkan|casa/, '家'], [/supermercado|tienda|compras/, '店'], [/maquinas/, '機'], [/doce meses|meses/, '月'], [/universo|estrellas/, '星'], [/reaccionar|etiqueta|modales/, '礼'], [/celebra|festival|fiesta/, '祭'],
  [/comer|comida|restaur|mercado|ramen|sushi/, '食'], [/epoca|estacion|cuando|flor|otono|primavera/, '季'], [/excursion|ruta|recorrido/, '道'], [/zona|dormir|alojamiento|hotel/, '宿'], [/bolsillo|problemas|herramienta/, '袋'],
  [/japones|frases|costumbres|hablar/, '話'], [/60 segundos|segundos|descubre tu/, '秒'], [/dias dedicar|ciudad|barrio|tokio|kioto|osaka/, '街'], [/descubre japon|experiencias interactivas/, '発'], [/kintsugi|sumo/, '茶'],
  [/planifica|presupuesto|duracion|transporte/, '計'], [/experiencias/, '験'], [/antes de salir/, '発'], [/todo a mano/, '手'], [/ya en japon/, '着'], [/tu propuesta|propuesta/, '案'], [/tu kit|kit/, '袋'], [/tu app|app\b/, '携'],
  [/equipo|personas/, '人'], [/valoracion|google|resena|opinion/, '評'], [/bodas/, '婚'], [/viajes a medida|viajeros|viaje/, '旅'], [/fundad|historia|empez/, '始'], [/pregunta|dudas|faq/, '問'], [/contacto|hablamos|escribe/, '話'], [/precio|coste|cuanto/, '価'],
  [/libertad|apoyo/, '縁'], [/seguro|seguridad/, '安'], [/dinero|pago|financ/, '金'], [/vuelos|avion/, '空'], [/tren|jr pass|transporte/, '電'],
];
const RESERVA = ['旅', '和', '桜', '福', '縁', '波', '月', '花'];
const COLORES = ['#A83A2A', '#2F4A6B', '#5F7F4F', '#B8892D'];
let rot = 0;
const pilla = (txt) => { const t = sin(txt); for (const [r, k] of KANJI) if (r.test(t)) return k; return RESERVA[rot++ % RESERVA.length]; };
const SERIF = '"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif';

/* Kanji gigante y tenue detrás de secciones: sube un poco al bajar. */
const gigantes = [];
let esperaG = false;
const moverG = () => { esperaG = false; const h = innerHeight; gigantes.forEach(([host, g]) => { const r = host.getBoundingClientRect(); if (r.bottom < -100 || r.top > h + 100) return; g.style.setProperty('--gy', `${(((r.top + r.height / 2) - h / 2) * -0.12).toFixed(1)}px`); }); };
const ponerGigante = (host, k, hero, q) => {
  if (host.dataset.gk) return; host.dataset.gk = '1'; host.classList.add('gk-host');
  const g = document.createElement('span'); g.className = `gk${hero ? ' gk-hero' : ''}`; g.setAttribute('aria-hidden', 'true'); g.setAttribute('lang', 'ja'); g.textContent = k; host.prepend(g);
  if (!q) gigantes.push([host, g]);
};
const FIJOS = [['.hero-foto .hero-txt', '旅', true], ['#experiencias-home', '験'], ['#descubre-home', '発'], ['#lugares', '街'], ['#cuando', '季'], ['#cambio', '縁']];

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
const SEL_FIJOS = '.tarj:not(:has(.img)):not(.ayuda), .gfam-a:not(.gfam-f), .opi-mini li';
const PROHIBIDO = 'input, select, textarea, form, details, table, pre, canvas, video, img, picture, iframe';
const FUERA = 'header, footer, nav, dialog, .sub, .dock, .cab, .vd, .jc-tab, .gfiltros, .filtros, .mapa, .cierre, .hero, .barra-movil, [role="tablist"], [role="dialog"]';

const iniciar = () => {
  const q = quieto(); if (q) document.documentElement.classList.add('vd-quieto');
  const io = !q && 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vd-on'); io.unobserve(e.target); const b = e.target.matches('.opi-mini li') && e.target.querySelector('b'); if (b) setTimeout(() => cuenta(b), 400); } }), { threshold: 0.35 }) : null;

  const decorar = (c, i) => {
    if (c.dataset.vd) return; c.dataset.vd = '1';
    const tit = c.matches('.opi-mini li') ? (c.querySelector('span') || c) : (c.querySelector('h2, h3, h4, b, strong') || c);
    const hermanos = [...(c.parentElement ? c.parentElement.children : [])]; const k0 = Math.max(0, hermanos.indexOf(c)); const n = k0 + i * 0;
    c.classList.add('vd'); c.style.setProperty('--vc', COLORES[n % COLORES.length]); c.style.setProperty('--vd', `${Math.min(n, 7) * 0.12}s`);
    const k = document.createElement('span'); k.className = 'vd-k'; k.setAttribute('aria-hidden', 'true'); k.setAttribute('lang', 'ja'); k.textContent = pilla(tit.textContent || c.textContent || ''); c.appendChild(k);
    const cs = getComputedStyle(c), r = c.getBoundingClientRect();
    c.style.setProperty('--ks', `${Math.round(Math.max(40, Math.min(68, r.width * 0.2)))}px`);
    if (cs.textAlign === 'center') c.classList.add('vd-c');
    else [...c.querySelectorAll('h2, h3, h4, b, strong, p, small, span:not(.vd-k)')].filter((x) => x.getBoundingClientRect().top - r.top < 90 && !/flex|grid/.test(getComputedStyle(x.parentElement).display) && getComputedStyle(x).display !== 'inline').slice(0, 3).forEach((x) => x.classList.add('vd-hd'));
    if (io) { c.classList.add('vd-pre'); io.observe(c); } else c.classList.add('vd-on');
  };

  /* Detección general: cualquier caja con borde, esquinas redondeadas y texto, sin fotos ni controles. */
  const esCaja = (e) => {
    if (e.dataset.vd || e.dataset.vdx) return false;
    const cs = getComputedStyle(e); if (cs.display === 'inline' || cs.display === 'none' || cs.position === 'fixed') return false;
    if (parseFloat(cs.borderTopLeftRadius) < 8 || parseFloat(cs.borderTopWidth) < 1) return false;
    const r = e.getBoundingClientRect(); if (r.height < 72 || r.height > 470 || r.width < 150 || r.width > 760) return false;
    if (e.querySelector(PROHIBIDO) || e.closest(FUERA) || e.closest('details, [hidden]')) return false;
    if (!(e.textContent || '').trim()) return false;
    return true;
  };
  const cajas = (raiz) => {
    const base = document.getElementById('main') || document.body;
    const cand = [...base.querySelectorAll('div, article, li, aside, a, section')].filter(esCaja);
    const set = new Set(cand);
    cand.filter((e) => ![...set].some((o) => o !== e && e.contains(o))).forEach((e, i) => decorar(e, i));
  };

  const gigantesAuto = () => {
    FIJOS.forEach(([sel, k, hero]) => { const e = document.querySelector(sel); if (e) ponerGigante(e, k, hero, q); });
    const base = document.getElementById('main'); if (!base) return;
    base.querySelectorAll('section.sec').forEach((s) => {
      if (s.dataset.gk || s.closest('.vd, dialog')) return; const r = s.getBoundingClientRect(); if (r.height < 260) return;
      const h = s.querySelector('h2, h1'); if (!h) return; ponerGigante(s, pilla(h.textContent), false, q);
    });
    if (!q && gigantes.length && !gigantesAuto.on) { gigantesAuto.on = true; addEventListener('scroll', () => { if (!esperaG) { esperaG = true; requestAnimationFrame(moverG); } }, { passive: true }); }
    moverG();
  };

  const menus = (raiz) => {
    const l = [...(raiz.matches && raiz.matches(MSEL) ? [raiz] : []), ...(raiz.querySelectorAll ? raiz.querySelectorAll(MSEL) : [])];
    l.forEach((a, i) => {
      if (a.dataset.mn) return; a.dataset.mn = '1';
      const k = document.createElement('span'); k.className = 'mn-k'; k.setAttribute('aria-hidden', 'true'); k.setAttribute('lang', 'ja'); k.textContent = pilla(a.firstChild ? a.firstChild.textContent : a.textContent);
      const idx = [...a.parentElement.children].filter((x) => x.tagName === 'A').indexOf(a); a.style.setProperty('--mc', COLORES[(idx < 0 ? i : idx) % COLORES.length]); a.style.setProperty('--mi', `${Math.max(idx, 0) * 0.05}s`);
      a.classList.add('mn'); a.prepend(k);
    });
  };

  const todo = () => {
    menus(document.body);
    document.querySelectorAll(SEL_FIJOS).forEach((c, i) => decorar(c, i));
    cajas(); gigantesAuto();
  };
  let t = 0; const luego = () => { clearTimeout(t); t = setTimeout(todo, 220); };
  todo();
  setTimeout(todo, 900); setTimeout(todo, 2500);
  new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && !(n.classList && (n.classList.contains('vd-k') || n.classList.contains('gk') || n.classList.contains('mn-k')))))) luego(); }).observe(document.body, { childList: true, subtree: true });
};
if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
