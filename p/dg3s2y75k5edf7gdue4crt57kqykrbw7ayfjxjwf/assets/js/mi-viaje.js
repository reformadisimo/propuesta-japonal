/* Mi viaje: reúne lo que la persona ha ido guardando en esta visita (ideas y borrador). Nada se envía ni se guarda fuera del navegador. */
import { ctx } from './ctx.js';
import { esc, href, log } from './util.js';
const CLAVE_SS = 'jp-solicitud-v1';
const borrador = () => { try { const g = JSON.parse(sessionStorage.getItem(CLAVE_SS) || 'null'); return g && g.brief ? g.brief : null; } catch (_) { return null; } };
export function abrirMiViaje(disparador) {
  let d = document.getElementById('mv-dlg');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'mv-dlg'; d.className = 'aa-dlg mv-dlg'; d.setAttribute('aria-labelledby', 'mv-t');
    d.addEventListener('close', () => { document.documentElement.classList.remove('lock'); const v = d._volver; d._volver = null; if (v && v.focus) v.focus(); });
    document.body.appendChild(d);
  }
  d._volver = disparador || document.activeElement;
  let confirmar = false;
  const pintar = () => {
    const ideas = ctx.ideas || []; const b = borrador();
    const rutaTxt = b && b.ruta ? String(b.ruta) : '';
    const hay = ideas.length || b;
    const lista = ideas.length ? `<h3 class="mv-h">Ideas guardadas (${ideas.length})</h3><ul class="mv-ul">${ideas.map((i) => `<li>${i.slug ? `<a href="${href(String(i.slug).replace(/\/?$/, '/'))}">${esc(i.titulo)}</a>` : esc(i.titulo)}</li>`).join('')}</ul>` : '';
    const bor = b ? `<h3 class="mv-h">Borrador de tu viaje</h3><p class="mv-p">Tienes una solicitud empezada${rutaTxt ? ' (' + esc(rutaTxt) + ')' : ''}. No se ha enviado nada.</p><a class="btn mv-b" href="${href('disenad-vuestro-viaje/')}">Continuar mi solicitud</a>` : '';
    const vacio = hay ? '' : `<p class="mv-p">Aún no has guardado nada. Cuando marques ideas en las guías o empieces tu solicitud, aparecerán aquí.</p><a class="btn mv-b" href="${href('japon-viajes/')}">Explorar rutas</a>`;
    const borrar = hay ? (confirmar ? `<div class="mv-conf" role="alert"><p class="mv-p">¿Borrar las ideas y el borrador de este navegador?</p><button type="button" class="aa-b" data-mv="si">Sí, borrar</button> <button type="button" class="aa-b" data-mv="no">Cancelar</button></div>` : `<button type="button" class="aa-reset" data-mv="borrar">Borrar lo guardado</button>`) : '';
    d.innerHTML = `<div class="aa-in"><div class="aa-cab"><h2 id="mv-t">Mi viaje</h2><button type="button" class="aa-x" data-mv="cerrar" aria-label="Cerrar Mi viaje">×</button></div>${vacio}${lista}${bor}${borrar}<p class="aa-nota">Se guarda solo en este navegador mientras navegas.</p></div>`;
  };
  d.onclick = (e) => {
    if (e.target === d) { d.close(); return; }
    const a = e.target.closest('a[href]'); if (a) { d.close(); return; }
    const b = e.target.closest('[data-mv]'); if (!b) return; const k = b.dataset.mv;
    if (k === 'cerrar') { d.close(); return; }
    if (k === 'borrar') { confirmar = true; pintar(); const f = d.querySelector('[data-mv=no]'); if (f) f.focus(); return; }
    if (k === 'no') { confirmar = false; pintar(); const f = d.querySelector('[data-mv=borrar]'); if (f) f.focus(); return; }
    if (k === 'si') { ctx.ideas = []; try { sessionStorage.removeItem(CLAVE_SS); } catch (_) { /* sin almacenamiento */ } log('mi_viaje_borrado', {}); confirmar = false; pintar(); const f = d.querySelector('.aa-x'); if (f) f.focus(); }
  };
  pintar(); document.documentElement.classList.add('lock'); d.showModal(); log('mi_viaje_abierto', {});
}
