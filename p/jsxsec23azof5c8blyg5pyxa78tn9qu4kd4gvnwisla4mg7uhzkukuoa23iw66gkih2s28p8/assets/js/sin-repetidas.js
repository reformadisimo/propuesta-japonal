/* Ninguna foto se repite en la misma pantalla: la primera que aparece se queda y las repetidas se cambian por una foto libre del archivo; si ya no queda ninguna, la tarjeta se queda con su color y su signo en lugar de repetir. */
const BASE = new URL('../img/f/', import.meta.url).href;
const POOL = ['shinjuku', 'asakusa', 'tokio', 'sensoji', 'torre', 'kiyomizu', 'fushimi', 'kioto-yasaka', 'kioto-noche', 'bambu', 'dotonbori', 'osaka', 'jizo', 'koto', 'tortuga', 'onsen', 'fuji-chureito', 'fuji-lago', 'kiyomizu-bosque', 'kimono', 'izakaya'].map((k) => `${k}-640.webp`).concat(['amb-S02.webp', 'amb-S07.webp', 'amb-S10.webp', 'amb-S20.webp', 'amb-S30.webp', 'amb-S38.webp', 'amb-S39.webp']);
const clave = (img) => { const s = img.getAttribute('src') || ''; const i = s.indexOf('/img/f/'); return i < 0 ? '' : s.slice(i + 7).split('?')[0]; };
let espera = false;
const repasar = () => {
  espera = false;
  const imgs = [...document.querySelectorAll('img')].filter((i) => clave(i) && !i.closest('[data-sin-repetir="no"]'));
  const usadas = new Set(); const rep = [];
  imgs.forEach((i) => { const k = clave(i); if (i.dataset.sr === 'vacia') return; if (usadas.has(k)) rep.push(i); else usadas.add(k); });
  rep.forEach((i) => {
    const h = [...location.pathname + location.hash].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % POOL.length; const libre = POOL.slice(h).concat(POOL.slice(0, h)).find((p) => !usadas.has(p));
    if (libre) { usadas.add(libre); i.src = BASE + libre; i.dataset.sr = 'cambiada'; }
    else { i.dataset.sr = 'vacia'; i.style.display = 'none'; const c = i.parentElement; if (c) c.classList.add('foto-vacia'); }
  });
};
const pedir = () => { if (!espera) { espera = true; setTimeout(repasar, 250); } };
new MutationObserver(pedir).observe(document.body, { childList: true, subtree: true });
addEventListener('load', pedir); pedir();
