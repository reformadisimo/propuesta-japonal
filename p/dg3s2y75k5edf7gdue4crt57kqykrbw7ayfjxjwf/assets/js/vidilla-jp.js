/* Vidilla en las tarjetas planas: franja de color que se dibuja, kanji grande y tenue en la esquina, aparición escalonada y levantarse al pasar el ratón. Solo decoración (aria-hidden); con «Reducir movimiento» se ve todo quieto y ya colocado. */
const quieto = () => !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const sin = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const KANJI = [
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

const iniciar = () => {
  const q = quieto(); if (q) document.documentElement.classList.add('vd-quieto');
  const io = !q && 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vd-on'); io.unobserve(e.target); } }), { threshold: 0.35 }) : null;
  const SEL = '.tarj:not(:has(.img)):not(.ayuda), .gfam-a:not(.gfam-f), .opi-mini li';
  const marcar = (raiz) => {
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
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) marcar(n); }))).observe(document.body, { childList: true, subtree: true });
};
if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
