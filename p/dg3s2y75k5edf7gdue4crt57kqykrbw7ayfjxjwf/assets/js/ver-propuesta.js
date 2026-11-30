/* Botón flotante «Ver la propuesta» (demo para Japonal). Sin dependencias; no sale dentro de marcos ni en la propia propuesta. */
(function () {
  if (window.top !== window.self || /[?&]incrustado=1/.test(location.search)) return;
  var s = document.currentScript; if (!s) return;
  var url = new URL('../../propuesta/', s.src).href;
  if (location.pathname.replace(/\/+$/, '') === new URL(url).pathname.replace(/\/+$/, '')) return;
  var css = document.createElement('style');
  css.textContent = '.vp-flota{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:60;display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.35rem;border-radius:999px;background:#b23a2a;color:#fff;font:700 1rem/1 inherit;font-family:inherit;text-decoration:none;box-shadow:0 8px 24px rgba(40,20,10,.28);border:2px solid #fff}.vp-flota:hover,.vp-flota:focus-visible{background:#8f2c1f;outline:3px solid #1d2b36;outline-offset:2px}@media(max-width:640px){.vp-flota{bottom:12px;padding:.7rem 1.1rem;font-size:.95rem}}@media print{.vp-flota{display:none}}';
  document.head.appendChild(css);
  var a = document.createElement('a'); a.className = 'vp-flota'; a.href = url; a.textContent = 'Ver la propuesta →';
  a.setAttribute('aria-label', 'Ver la propuesta de Casiopea 360 para Japonal');
  document.body.appendChild(a);
})();
