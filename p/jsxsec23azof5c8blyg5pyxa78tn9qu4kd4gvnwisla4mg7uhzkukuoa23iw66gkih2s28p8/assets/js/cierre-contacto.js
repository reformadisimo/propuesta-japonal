/* Cierre con siguiente paso para herramientas y pruebas: preparar el viaje con Japonal o llamar. */
const CSS = `.cc{max-width:760px;margin:36px auto 12px;padding:22px 20px;border-radius:18px;background:#fbf6ee;border:2px solid #ecd9d2;position:relative;overflow:hidden;font-family:inherit}
.cc-k{position:absolute;right:12px;top:-6px;font:700 84px/1 "Noto Serif JP","Hiragino Mincho ProN",serif;color:#f0c9c1;pointer-events:none;user-select:none}
.cc h2{margin:0 60px 6px 0;font-size:1.3rem;line-height:1.2;color:#1a2b32}.cc p{margin:0 0 14px;color:#56656c;line-height:1.45}
.cc-a{display:flex;flex-wrap:wrap;gap:10px}.cc-a a{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:12px 18px;border-radius:12px;font:700 .98rem system-ui,sans-serif;text-decoration:none}
.cc-p{background:#a73a29;color:#fff}.cc-p:hover{background:#852e21}.cc-s{background:#fff;color:#a73a29;border:2px solid #a73a29}.cc-a a:focus-visible{outline:3px solid #1b7398;outline-offset:2px}
.cc-n{font-size:.85rem;margin:12px 0 0!important}`;
export function cierreContacto(raiz, base, titulo, texto) {
  try {
    if (document.querySelector('.cc')) return;
    if (!document.getElementById('css-cc')) { const s = document.createElement('style'); s.id = 'css-cc'; s.textContent = CSS; document.head.appendChild(s); }
    const d = document.createElement('aside'); d.className = 'cc'; d.setAttribute('aria-labelledby', 'cc-t');
    d.innerHTML = `<span class="cc-k" aria-hidden="true">旅</span><h2 id="cc-t">${titulo || '¿Prefieres que lo preparemos nosotros?'}</h2><p>${texto || 'Cuéntanos tu idea y te proponemos una ruta. Sin compromiso y sin datos de contacto hasta el final.'}</p><div class="cc-a"><a class="cc-p" href="${base}disenad-vuestro-viaje/">Diseña mi viaje</a><a class="cc-s" href="tel:+34604560992">Llamar 604 56 09 92</a></div><p class="cc-n">Demostración: aquí no se envía nada.</p>`;
    (raiz.closest ? raiz : document.body).appendChild(d);
  } catch (e) { /* decorativo */ }
}
const sc = document.querySelector('script[src*="cierre-contacto.js"][data-base]');
if (sc) { const m = document.getElementById('main') || document.querySelector('main'); if (m) cierreContacto(m, sc.dataset.base, sc.dataset.t, sc.dataset.x); }
