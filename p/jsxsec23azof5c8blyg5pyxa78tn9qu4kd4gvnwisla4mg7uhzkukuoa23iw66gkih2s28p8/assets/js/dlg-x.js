/* Cierre con X para todas las ventanas emergentes (<dialog>) de la demo que no la traen:
   botón fijo arriba a la derecha que sigue visible aunque se baje por el contenido (en el móvil no hay que bajar hasta «Cerrar»).
   Los paneles globales (.gpanel, con su propia X) y el visor de redes se dejan como están. */
const PROPIO = '.gp-x, .visor-x, .dlg-xw';
const ICONO = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>';
function poner(d) {
  if (!d.open || d.querySelector(PROPIO)) return;
  const w = document.createElement('div'); w.className = 'dlg-xw';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'dlg-x'; b.setAttribute('aria-label', 'Cerrar'); b.innerHTML = ICONO;
  b.addEventListener('click', () => {
    const c = [...d.querySelectorAll('button')].find((x) => x !== b && /^\s*Cerrar\s*$/i.test(x.textContent));
    if (c) c.click(); else d.close();
  });
  w.appendChild(b); d.insertBefore(w, d.firstChild);
}
const revisar = () => document.querySelectorAll('dialog[open]').forEach(poner);
new MutationObserver(revisar).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
revisar();
