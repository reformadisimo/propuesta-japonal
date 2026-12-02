/* Vidilla de los paneles flotantes (búsqueda, ayuda, menú móvil): kanji, sellos, pétalos y entrada escalonada. Todo decorativo y aria-hidden. */
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]mov=1/.test(location.search);
const COL = ['#A83A2A', '#2F4A6B', '#5F7F4F', '#B8892D'];
const sin = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const KT = [[/esencias/, '旅'], [/imprescindible/, '都'], [/completo/, '全'], [/alpes/, '山'], [/luna de miel/, '愛'], [/familia/, '家'], [/tokio|tokyo/, '東'], [/kioto|kyoto/, '京'], [/osaka/, '阪'], [/comer|gastro|comida|restaur/, '食'], [/onsen|bano|termal/, '湯'], [/cuando|epoca|estacion|clima/, '季'], [/presupuesto|precio|coste|cuanto/, '円'], [/visado|documenta|seguro|pasaporte/, '証'], [/transporte|tren|jr|pase/, '電'], [/alojamiento|hotel|ryokan/, '宿'], [/tradicion|cultura|templo/, '寺'], [/viaje|ruta/, '道']];
const kanji = (t, i = 0) => { const s = sin(t); for (const [r, k] of KT) if (r.test(s)) return k; return ['旅', '道', '縁', '花'][i % 4]; };
function sello(k, cls = 'pn-s') { const s = document.createElement('span'); s.className = cls; s.lang = 'ja'; s.setAttribute('aria-hidden', 'true'); s.textContent = k; return s; }
function petalos(host) {
  if (quieto() || host.querySelector(':scope > .pn-pet')) return;
  const d = document.createElement('div'); d.className = 'pn-pet'; d.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 8; i++) { const p = document.createElement('i'); p.className = 'pt'; p.style.cssText = `--x:${(6 + Math.random() * 88).toFixed(0)}%;--d:${(Math.random() * 8).toFixed(1)}s;--t:${(9 + Math.random() * 4).toFixed(1)}s;--s:${(8 + Math.random() * 5).toFixed(0)}px`; d.appendChild(p); }
  host.insertBefore(d, host.firstChild);
}
function fondo(host, k) { if (host.querySelector(':scope > .pn-gk')) return; const s = sello(k, 'pn-gk'); host.appendChild(s); }

let ioF = null;
function ioFr() { return ioF || (ioF = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('pn-on'); ioF.unobserve(x.target); } }), { threshold: 0.3 })); }

function paneles() {
  /* Búsqueda */
  $$('dialog#buscar').forEach((d) => {
    petalos(d);
    const tabs = { Viajes: '旅', 'Guías': '導', 'Información': '情' };
    $$('.sk-tabs [data-tab]', d).forEach((b) => { if (b.dataset.pn) return; b.dataset.pn = 1; b.prepend(sello(tabs[b.dataset.tab] || '旅', 'pn-t')); });
    $$('a.sk-c', d).forEach((a, i) => { if (a.dataset.pn) return; a.dataset.pn = 1; a.classList.add('pn-c'); a.style.setProperty('--vc', COL[i % 4]); a.style.setProperty('--i', i); a.append(sello(kanji(a.textContent, i), 'pn-k')); });
    $$('.sk-t', d).forEach((b) => { if (b.dataset.pn) return; b.dataset.pn = 1; b.prepend(sello(kanji(b.textContent), 'pn-t')); });
    $$('.sk-side', d).forEach((s) => { s.classList.add('pn-host'); fondo(s, '道'); });
  });
  /* Ayuda */
  $$('dialog#ayuda .gp-c').forEach((c) => {
    petalos(c.parentElement);
    const K = { chat: '話', preparar: '旅', duda: '問', equipo: '人', reservado: '済' };
    $$('.gp-int', c).forEach((b, i) => { if (b.dataset.pn) return; b.dataset.pn = 1; b.classList.add('pn-int'); b.style.setProperty('--i', i); b.style.setProperty('--vc', COL[i % 4]); const k = K[b.dataset.v]; if (k && !b.querySelector('.gp-ico')) b.prepend(sello(k, 'pn-s')); else if (k) b.querySelector('.gp-ico').append(sello(k, 'pn-mini')); });
    const KB = [[/disena|prepar/, '旅'], [/encuentra/, '道'], [/explora/, '探'], [/blog|gu[ií]a|kit/, '本'], [/chat|asistente/, '話']];
    $$('.gp-enl .btn', c).forEach((b, i) => { if (b.dataset.pn) return; b.dataset.pn = 1; b.classList.add('pn-b'); b.style.setProperty('--i', i); const t = sin(b.textContent); const m = KB.find(([r]) => r.test(t)); b.prepend(sello(m ? m[1] : ['旅', '道', '縁'][i % 3], 'pn-bs')); });
    fondo(c, '助');
  });
  /* Tarjetas de frases de la home: línea que se dibuja, kanji y sello 声 */
  $$('.hj-f').forEach((f, i) => {
    if (f.dataset.pn) return; f.dataset.pn = 1; f.classList.add('pn-fr'); f.style.setProperty('--vc', COL[i % 4]); f.style.setProperty('--i', i);
    f.append(sello('声', 'pn-frs'));
    const hb = f.querySelector('.hj-b'); if (hb && !quieto()) { const eq = document.createElement('span'); eq.className = 'pn-eq'; eq.setAttribute('aria-hidden', 'true'); eq.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; hb.append(eq); }
    if (quieto()) f.classList.add('pn-on'); else ioFr().observe(f);
  });
  /* Ficha de frase o cartel (diálogo): línea, kanji de fondo, pétalos, ecualizador y sello */
  $$('dialog#jc-dlg .jc-d').forEach((d) => {
    if (d.dataset.pn) return; d.dataset.pn = 1; d.classList.add('pn-fi');
    const ln = document.createElement('i'); ln.className = 'pn-ln'; ln.setAttribute('aria-hidden', 'true'); d.prepend(ln);
    d.append(sello(/cartel/i.test(d.textContent.slice(0, 20)) ? '標' : '話', 'pn-fik'));
    petalos(d);
    const ante = d.querySelector('.ante'); if (ante) ante.prepend(sello('声', 'pn-t'));
    const oir = d.querySelector('.jc-d-oir');
    if (oir && !quieto()) { const eq = document.createElement('span'); eq.className = 'pn-eq'; eq.setAttribute('aria-hidden', 'true'); eq.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; oir.append(eq); }
  });
  /* Menú móvil: las cuatro tarjetas */
  $$('a.mc').forEach((a, i) => { if (a.dataset.pn) return; a.dataset.pn = 1; a.classList.add('pn-mc'); a.style.setProperty('--i', i); a.append(sello(['旅', '道', '本', '話'][i % 4], 'pn-mk')); });
}

let t = 0;
const luego = () => { clearTimeout(t); t = setTimeout(paneles, 120); };
export function iniciarVidillaPaneles() {
  paneles();
  new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && !(n.classList && /^pn-/.test(n.className)) && !(n.classList && n.classList.contains('pt'))))) luego(); }).observe(document.body, { childList: true, subtree: true });
}
iniciarVidillaPaneles();
