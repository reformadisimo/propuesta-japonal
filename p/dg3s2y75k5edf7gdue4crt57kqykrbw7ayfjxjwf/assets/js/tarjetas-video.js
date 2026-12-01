/* Tarjetas con vídeo (mismo sistema que Pangea): la foto es la base y el vídeo, mudo y en bucle,
   entra encima con un fundido cuando empieza a reproducirse. Solo suena a la vista (>= 35 %),
   se pausa al salir, no se carga con «reducir movimiento» ni con ahorro de datos, y lleva botón de pausa.
   Los vídeos son fragmentos del vídeo corporativo (imágenes de archivo, no de Japonal). */
const BASE = document.querySelector('meta[name=base-demo]')?.content || '/';
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
let io = null;

function ligar(art) {
  if (art.dataset.vv) return; art.dataset.vv = '1';
  const med = art.querySelector('.idea-media'); if (!med || !med.dataset.mp4 || reducir) return;
  const v = document.createElement('video');
  v.className = 'dm-video'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  v.src = BASE + 'assets/video/' + med.dataset.mp4;
  v.addEventListener('playing', () => v.classList.add('on'));
  v.addEventListener('error', () => { v.remove(); b.remove(); });
  med.appendChild(v);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'dm-pausa'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<span aria-hidden="true" class="dm-ico">❚❚</span><span class="solo-lector"></span>';
  const txt = () => { const p = b.getAttribute('aria-pressed') === 'true'; b.querySelector('.dm-ico').textContent = p ? '▶' : '❚❚'; b.querySelector('.solo-lector').textContent = (p ? 'Reanudar' : 'Pausar') + ' vídeo de ' + (med.dataset.et || 'la tarjeta'); };
  b.addEventListener('click', () => { const p = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', p); v._pausado = p; if (p) v.pause(); else if (v._vis) v.play().catch(() => {}); txt(); });
  txt(); art.appendChild(b);
  io = io || new IntersectionObserver((es) => es.forEach((e) => {
    const x = e.target; x._vis = e.intersectionRatio >= 0.35;
    if (x._vis && !x._pausado) x.play().catch(() => {}); else x.pause();
  }), { threshold: [0, 0.35, 0.6] });
  io.observe(v);
}
const barrer = () => document.querySelectorAll('.idea-v').forEach(ligar);
new MutationObserver(barrer).observe(document.body, { childList: true, subtree: true });
barrer();
