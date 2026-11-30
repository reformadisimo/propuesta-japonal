/* Sello con signo japones junto al h1 de las paginas que no lo tenian. */
const CSS = `.h1-sello{display:inline-grid;place-items:center;width:1.25em;height:1.25em;margin:0 .45em .12em 0;vertical-align:middle;border-radius:.22em;background:#b3262a;color:#fff;font:700 .7em/1 "Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;transform:rotate(-4deg);box-shadow:0 .1em .3em rgba(179,38,42,.3)}
@media(prefers-reduced-motion:no-preference){.h1-sello{animation:h1s .7s cubic-bezier(.2,1.4,.4,1) both}@keyframes h1s{from{transform:rotate(-14deg) scale(1.6);opacity:0}to{transform:rotate(-4deg) scale(1);opacity:1}}}`;
export function selloH1(raiz, kanji, nombre) {
  try {
    const h = (raiz || document).querySelector('h1');
    if (!h || h.querySelector('.h1-sello') || !kanji) return;
    if (!document.getElementById('css-h1-sello')) { const s = document.createElement('style'); s.id = 'css-h1-sello'; s.textContent = CSS; document.head.appendChild(s); }
    const e = document.createElement('span'); e.className = 'h1-sello'; e.setAttribute('aria-hidden', 'true'); e.textContent = kanji; if (nombre) e.title = nombre;
    h.insertBefore(e, h.firstChild);
  } catch (x) { /* decorativo */ }
}
const sc = document.querySelector('script[src*="sello-h1.js"][data-k]');
if (sc && sc.dataset.k) selloH1(document, sc.dataset.k);
