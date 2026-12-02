/* Tarjetas con vídeo (mismo sistema que Pangea): la foto es la base y el vídeo, mudo y en bucle,
   entra encima con un fundido cuando empieza a reproducirse. Solo suena a la vista (>= 35 %),
   se pausa al salir, no se carga con «reducir movimiento» ni con ahorro de datos, y lleva botón de pausa.
   Los vídeos son fragmentos del vídeo corporativo (imágenes de archivo, no de Japonal). */
const BASE = document.querySelector('meta[name=base-demo]')?.content || '/';
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
let io = null;
const obs = () => io = io || new IntersectionObserver((es) => es.forEach((e) => {
  const x = e.target; x._vis = e.intersectionRatio >= 0.35;
  if (x._vis && !x._pausado) x.play().catch(() => {}); else x.pause();
}), { threshold: [0, 0.35, 0.6] });

function crear(host, mp4, antesDe) {
  const v = document.createElement('video');
  v.className = 'dm-video'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  v.src = BASE + 'assets/video/' + mp4;
  v.addEventListener('playing', () => v.classList.add('on'));
  host.insertBefore(v, antesDe || null); obs().observe(v);
  return v;
}
function boton(host, etiqueta, videos, grupo) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = grupo ? 'dm-pausa-g' : 'dm-pausa'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = grupo ? '<span class="dm-ico" aria-hidden="true">❚❚</span><span class="dm-tx"></span>' : '<span aria-hidden="true" class="dm-ico">❚❚</span><span class="solo-lector"></span>';
  const txt = () => { const p = b.getAttribute('aria-pressed') === 'true'; b.querySelector('.dm-ico').textContent = p ? '▶' : '❚❚'; b.querySelector(grupo ? '.dm-tx' : '.solo-lector').textContent = grupo ? (p ? 'Reanudar los vídeos' : 'Pausar los vídeos') : (p ? 'Reanudar' : 'Pausar') + ' vídeo de ' + etiqueta; };
  b.addEventListener('click', () => { const p = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', p); videos.forEach((v) => { v._pausado = p; if (p) v.pause(); else if (v._vis) v.play().catch(() => {}); }); txt(); });
  txt(); host.appendChild(b); return b;
}
function barrer() {
  if (reducir) return;
  /* Tarjetas de idea, con la foto dentro de un enlace: el botón va fuera del enlace */
  document.querySelectorAll('.idea-v:not([data-vv])').forEach((art) => {
    art.dataset.vv = '1';
    const med = art.querySelector('.idea-media'); if (!med?.dataset.mp4) return;
    const v = crear(med, med.dataset.mp4); v.addEventListener('error', () => { v.remove(); b.remove(); });
    const b = boton(art, med.dataset.et || 'la tarjeta', [v], false);
  });
  /* Tarjetas con foto suelta: experiencias y similares (botón en la tarjeta) */
  document.querySelectorAll('.tarj .img img[data-mp4]:not([data-vv])').forEach((img) => {
    img.dataset.vv = '1';
    const host = img.parentElement, card = img.closest('.tarj'); card.classList.add('vv-host');
    const v = crear(host, img.dataset.mp4, img.nextSibling); v.addEventListener('error', () => { v.remove(); b.remove(); });
    const b = boton(card, img.dataset.et || 'la tarjeta', [v], false);
  });
  /* Cuadrícula de lugares: enlaces completos, un botón para todo el grupo */
  document.querySelectorAll('.lugares:not([data-vv])').forEach((grid) => {
    const imgs = grid.querySelectorAll('.lug img[data-mp4]'); if (!imgs.length) return;
    grid.dataset.vv = '1';
    const vs = [...imgs].map((img) => { const v = crear(img.parentElement, img.dataset.mp4, img.nextSibling); v.addEventListener('error', () => v.remove()); return v; });
    const fila = document.createElement('p'); fila.className = 'dm-g-fila'; boton(fila, '', vs, true); grid.after(fila);
  });
}
new MutationObserver(barrer).observe(document.body, { childList: true, subtree: true });
barrer();
