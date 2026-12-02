/* Ajustes de lectura (Aa): tamaño 100-200 % y lectura cómoda. Solo se guarda la preferencia en este navegador. */
const CLAVE = 'jp-aa-v1';
const PASOS = [100, 125, 150, 175, 200];
const leer = () => { try { const o = JSON.parse(localStorage.getItem(CLAVE) || '{}'); return { z: PASOS.includes(o.z) ? o.z : 100, c: !!o.c }; } catch (_) { return { z: 100, c: false }; } };
const guardar = (o) => { try { if (o.z === 100 && !o.c) localStorage.removeItem(CLAVE); else localStorage.setItem(CLAVE, JSON.stringify(o)); } catch (_) { /* sin almacenamiento: vale para esta visita */ } };
export function aplicarAa(o = leer()) {
  const h = document.documentElement;
  h.style.setProperty('--aa-z', String(o.z / 100));
  h.classList.toggle('aa-on', o.z !== 100);
  h.classList.toggle('aa-lectura', o.c);
}
export function abrirAa(disparador) {
  let o = leer();
  let d = document.getElementById('aa-dlg');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'aa-dlg'; d.className = 'aa-dlg'; d.setAttribute('aria-labelledby', 'aa-t');
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { document.documentElement.classList.remove('lock'); const v = d._volver; d._volver = null; if (v && v.focus) v.focus(); });
    document.documentElement.appendChild(d);
  }
  d._volver = disparador || document.activeElement;
  const pintar = () => {
    d.innerHTML = `<div class="aa-in"><div class="aa-cab"><h2 id="aa-t">Ajustes de lectura</h2></div>
      <p class="aa-sub">Tamaño del texto</p>
      <div class="aa-fila"><button type="button" class="aa-b" data-aa="menos" aria-label="Reducir el texto" ${o.z === PASOS[0] ? 'disabled' : ''}>A−</button><output class="aa-z" id="aa-z" aria-live="polite">${o.z} %</output><button type="button" class="aa-b" data-aa="mas" aria-label="Aumentar el texto" ${o.z === PASOS[PASOS.length - 1] ? 'disabled' : ''}>A+</button></div>
      <button type="button" class="aa-sw" data-aa="lectura" role="switch" aria-checked="${o.c}"><span>Lectura cómoda<small>Más interlineado y más separación entre letras</small></span><b>${o.c ? 'Sí' : 'No'}</b></button>
      <p class="aa-nota">Se guarda solo en este navegador. También puedes usar el zoom del navegador.</p>
      <button type="button" class="btn aa-ok" data-aa="cerrar">Listo</button>
      <button type="button" class="aa-reset" data-aa="reset">Restablecer ajustes</button></div>`;
  };
  d.onclick = (e) => {
    if (e.target === d) { d.close(); return; }
    const b = e.target.closest('[data-aa]'); if (!b) return; const a = b.dataset.aa; const i = PASOS.indexOf(o.z);
    if (a === 'cerrar') { d.close(); return; }
    if (a === 'mas' && i < PASOS.length - 1) o = { ...o, z: PASOS[i + 1] };
    else if (a === 'menos' && i > 0) o = { ...o, z: PASOS[i - 1] };
    else if (a === 'lectura') o = { ...o, c: !o.c };
    else if (a === 'reset') o = { z: 100, c: false };
    guardar(o); aplicarAa(o); pintar();
    const f = d.querySelector(`[data-aa="${a}"]:not([disabled])`) || d.querySelector('.aa-ok'); if (f) f.focus();
  };
  pintar(); document.documentElement.classList.add('lock'); d.showModal();
}
