/* Capa común de la demo: canales, dock, ayuda, búsqueda, lectura, volver arriba y puente a la propuesta de Casiopea.
   Una sola configuración de canales, una sola capa modal abierta, nada en localStorage ni cookies. */
import { RUTAS } from './data.js';
import { ARTICULOS, SINONIMOS } from './guias-datos.js';
import { BASE, esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';

/* ---------- Configuración única de canales (fuente: contacto oficial de Japonal, comprobado el 29-11-2026) ---------- */
export const CANALES = {
  telefono: '+34 604 56 09 92', tel: '+34604560992',
  correo: 'info@japonal.com',
  horario: ['Lunes a jueves: 09:00 a 14:00 y 17:00 a 20:00', 'Viernes: 09:00 a 14:00', 'Hora de Madrid'],
  whatsappVerificado: false, /* no se ha confirmado un WhatsApp de Japonal: no se deduce del teléfono */
  demo: true,               /* en la demo las acciones se simulan; el modo público no carga este módulo ni el puente */
  propuestaUrl: 'propuesta/', /* propuesta comercial de Casiopea para Japonal (página real dentro de la demo) */
};
const AVISO_DEMO = 'Esta acción es una demostración. No se ha iniciado ninguna llamada ni enviado ningún mensaje.';

/* ---------- Iconos ---------- */
const P = {
  wa: '<path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-3.8A8.5 8.5 0 1 1 20 11.5z"/><path d="M9 9.2c.3 2.4 2.4 4.5 5 5.4l1.1-1.3-1.8-.9-.7.6c-.8-.4-1.5-1.1-1.9-1.9l.6-.7-.8-1.8z"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  ayuda: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  buscar: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  cierra: '<path d="M6 6l12 12M18 6L6 18"/>',
  flecha: '<path d="M9 5l7 7-7 7"/>',
};
export const ic = (n, s = 22) => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

const mqEsc = window.matchMedia('(min-width: 1000px)');
const sinMov = window.matchMedia('(prefers-reduced-motion: reduce)');
const rutaDe = () => { let p = location.pathname; if (p.startsWith(BASE)) p = p.slice(BASE.length); return p.replace(/^\/+|\/+$/g, ''); };
const editable = (e) => !!e && (e.matches?.('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,select,[contenteditable=true]'));

/* ---------- Acción principal según la plantilla ---------- */
export function accionPrincipal(p) {
  if (p === 'disenad-vuestro-viaje') return null;
  if (ctx.accion) return ctx.accion;
  if (p === '' || p === 'japon-viajes') return { t: 'Diseña tu viaje', h: 'disenad-vuestro-viaje/' };
  if (p === 'viajar-a-japon' || p.startsWith('l/') || p.startsWith('viajar-a-japon/') || p === 'blog-viajes-japon' || p.startsWith('blog-viajes-japon/')) return { t: 'Encuentra tu ruta', h: 'encuentra-tu-ruta/' };
  if (p === 'contacto' || p === 'como-trabajamos') return { t: 'Cuéntanos tu viaje', h: 'disenad-vuestro-viaje/' };
  return { t: 'Diseña tu viaje', h: 'disenad-vuestro-viaje/' };
}

/* ---------- Dock ---------- */
export function pintarDock() {
  const d = $('#barra-movil'); if (!d) return;
  const p = rutaDe(); const a = accionPrincipal(p);
  const sinDock = !a;
  d.className = 'dock'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Ayuda y contacto');
  if (sinDock) { d.hidden = true; d.innerHTML = ''; document.body.classList.remove('con-barra'); document.documentElement.style.setProperty('--dock-h', '0px'); return; }
  d.innerHTML = `<div class="dock-in">
    <button type="button" class="dk dk-wa" data-g="canal" data-canal="whatsapp">${ic('wa')}<span>WhatsApp</span></button>
    <a class="btn dk-main" href="${a.url || href(a.h)}">${esc(a.t)}</a>
    <button type="button" class="dk dk-tel" data-g="canal" data-canal="telefono">${ic('tel')}<span>Llamar</span></button>
    <button type="button" class="dk dk-ayuda" id="dk-ayuda" data-g="ayuda" aria-haspopup="dialog">${ic('ayuda')}<span>Ayuda</span></button>
    <button type="button" class="dk dk-up" id="dk-up" data-g="subir" aria-label="Volver arriba" hidden>${ic('up')}</button>
  </div>`;
  actualizarDock();
}
function actualizarDock() {
  const d = $('#barra-movil'); if (!d || !d.innerHTML) return;
  const oculto = !!document.querySelector('dialog[open]') || !$('#mpanel').hidden || tecladoAbierto;
  d.hidden = oculto;
  document.body.classList.toggle('con-barra', !oculto);
  document.documentElement.style.setProperty('--dock-h', oculto ? '0px' : d.offsetHeight + 'px');
  const sube = window.scrollY > window.innerHeight * 1.5;
  const up = $('#dk-up'); if (up) up.hidden = !sube;
  d.classList.toggle('dock-pie', pieVisible);
}
let tecladoAbierto = false; let pieVisible = false;

/* ---------- Capa única: panel guiado (ayuda e índice de la demo) ---------- */
function dialogo(id, clase) {
  let d = $('#' + id); if (d) return d;
  d = document.createElement('dialog'); d.id = id; d.className = 'gpanel ' + clase; d.setAttribute('aria-labelledby', id + '-t');
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => {
    document.documentElement.classList.remove('lock'); actualizarDock();
    const v = d._volver; d._volver = null; /* el foco vuelve a quien abrió la capa (si el dock estaba oculto, ya ha vuelto) */
    if (v && v.isConnected && v.getClientRects().length) v.focus({ preventScroll: true });
    else if (v) { const m = $('#main'); if (m) m.focus({ preventScroll: true }); } /* el disparador ya no se ve (p. ej. dock oculto junto al pie) */
  });
  document.body.appendChild(d); return d;
}
export function cerrarCapas() {
  $$('dialog.gpanel[open]').forEach((d) => d.close());
  document.documentElement.classList.remove('lock');
}
function abrir(d) {
  if (ctx.cerrarMovil) ctx.cerrarMovil({ foco: false });
  const disp = document.activeElement; cerrarCapas(); /* una sola capa activa */
  if (!d._volver && disp && disp !== document.body) d._volver = disp.closest('#mpanel') ? $('#burger') : disp;
  if (!d.open) d.showModal();
  document.documentElement.classList.add('lock'); actualizarDock();
}
const cabPanel = (id, t, atras) => `<div class="gp-cab">${atras ? `<button type="button" class="gp-atras" data-g="ayuda-vista" data-v="inicio">${ic('flecha', 18)}<span>Volver</span></button>` : '<span></span>'}<button type="button" class="gp-x" data-g="cerrar">${ic('cierra', 20)}<span>Cerrar</span></button></div><h2 id="${id}-t" class="gp-t">${t}</h2>`;

function canalesHTML() {
  return `<ul class="canales">
    <li><button type="button" class="gp-b" data-g="canal" data-canal="whatsapp">${ic('wa')}<span><b>WhatsApp</b><small>Canal por confirmar con Japonal</small></span></button></li>
    <li><button type="button" class="gp-b" data-g="canal" data-canal="telefono">${ic('tel')}<span><b>Llamar</b><small>${CANALES.telefono}</small></span></button></li>
    <li><button type="button" class="gp-b" data-g="canal" data-canal="correo">${ic('mail')}<span><b>Escribir un correo</b><small>${CANALES.correo}</small></span></button></li>
  </ul>
  <p class="canal-msg" role="status" aria-live="polite"></p>
  <div class="horario"><b>Horario</b><ul>${CANALES.horario.map((h) => `<li>${h}</li>`).join('')}</ul></div>`;
}
const VISTAS_AYUDA = {
  inicio: () => `<p class="gp-lead">Elige lo que necesitas. Puedes seguir explorando sin dejar tus datos.</p>
    <ul class="gp-lista">
      <li><button type="button" class="gp-int" data-g="ayuda-vista" data-v="preparar"><span><b>Quiero preparar mi viaje</b><small>Rutas y solicitud a medida</small></span>${ic('flecha', 18)}</button></li>
      <li><button type="button" class="gp-int" data-g="ayuda-vista" data-v="duda"><span><b>Tengo una duda</b><small>Información práctica y guías</small></span>${ic('flecha', 18)}</button></li>
      <li><button type="button" class="gp-int" data-g="ayuda-vista" data-v="equipo"><span><b>Quiero hablar con el equipo</b><small>WhatsApp, teléfono y correo</small></span>${ic('flecha', 18)}</button></li>
      <li><button type="button" class="gp-int" data-g="ayuda-vista" data-v="reservado"><span><b>Ya tengo un viaje reservado</b><small>Usa el contacto de tu documentación</small></span>${ic('flecha', 18)}</button></li>
    </ul><p class="gp-nota">Demo de ayuda: las acciones de contacto no envían mensajes ni inician llamadas.</p>`,
  preparar: () => `<p>Empieza por lo que te apetece vivir. Tu selección se conserva al pasar de una pantalla a otra.</p>
    <ul class="gp-enl"><li><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a></li><li><a class="btn sec2" href="${href('encuentra-tu-ruta/')}">Encuentra tu ruta</a></li><li><a class="btn sec2" href="${href('japon-viajes/')}">Explora las rutas</a></li></ul>`,
  duda: () => `<p>Muchas respuestas están en las guías. Si no encuentras la tuya, cuéntanos qué necesitas.</p>
    <ul class="gp-enl"><li><button type="button" class="btn" data-g="buscar">Buscar una respuesta</button></li><li><a class="btn sec2" href="${href('viajar-a-japon/')}">Guías de Japón</a></li><li><a class="btn sec2" href="${href('como-trabajamos/')}">Cómo trabajamos</a></li><li><a class="btn sec2" href="${href('contacto/')}">Contacto</a></li></ul>`,
  equipo: () => `<p>Cuéntanos qué necesitas y elige cómo continuar.</p>${canalesHTML()}<p class="gp-nota">Si tu consulta es sobre un viaje ya reservado, usa el contacto de tu documentación.</p>`,
  reservado: () => `<p>Usa el contacto que aparece en la documentación de tu viaje y en la app. Esta demo no tiene acceso a datos de viajes ni muestra un canal de asistencia durante el viaje: ese canal, su horario y su alcance están pendientes de confirmar con Japonal.</p>
    <ul class="gp-enl"><li><a class="btn sec2" href="${href('guia-de-japon/')}">Tu Kit Japonal</a></li><li><button type="button" class="btn sec2" data-g="ayuda-vista" data-v="equipo">Ver canales y horario</button></li></ul>`,
};
const TIT_AYUDA = { inicio: '¿Cómo podemos ayudarte?', preparar: 'Preparar mi viaje', duda: 'Tengo una duda', equipo: 'Hablar con el equipo', reservado: 'Ya tengo un viaje reservado' };
export function abrirAyuda(vista = 'inicio', origen = '') {
  const d = dialogo('ayuda', 'gp-lado');
  const pintar = (v) => { d.innerHTML = `<div class="gp-c">${cabPanel('ayuda', TIT_AYUDA[v], v !== 'inicio')}<div class="gp-cuerpo">${VISTAS_AYUDA[v]()}</div></div>`; };
  d._pintar = pintar; pintar(vista);
  if (!d.open) log('help_open', { componente: 'ayuda', origen: origen || 'dock', plantilla: plantilla() });
  abrir(d);
  (vista === 'inicio' ? $('.gp-int', d) : $('.gp-t', d)).focus?.();
  if (vista !== 'inicio') { const t = $('.gp-t', d); t.tabIndex = -1; t.focus(); }
}
function plantilla() { const p = rutaDe(); return p === '' ? 'portada' : p === 'japon-viajes' ? 'catalogo' : p === 'disenad-vuestro-viaje' ? 'solicitud' : p.startsWith('l/') ? 'articulo' : p === 'viajar-a-japon' ? 'hub-guias' : p.startsWith('japon-viajes/') ? 'ficha' : 'otra'; }

/* Acción simulada de un canal: nada se inicia ni se envía */
function simular(canal, desde) {
  log('contact_click', { componente: desde, canal, plantilla: plantilla() });
  const d = $('#ayuda');
  if (!d || !d.open || !$('.canal-msg', d)) abrirAyuda('equipo', 'dock-' + canal);
  const m = $('#ayuda .canal-msg'); if (m) m.textContent = (canal === 'whatsapp' ? 'WhatsApp: canal por confirmar con Japonal. ' : '') + AVISO_DEMO;
}

/* ---------- Índice de la demo (solo módulos que existen) ---------- */
export function abrirIndiceDemo() {
  const d = dialogo('indice', 'gp-lado');
  d.innerHTML = `<div class="gp-c">${cabPanel('indice', 'Índice de la demo', false)}<div class="gp-cuerpo">
    <p class="gp-lead">Lo que contiene esta muestra privada de Casiopea 360.</p>
    <h3 class="gp-h">Propuesta</h3><ul class="gp-enl"><li><a class="btn" data-puente="1" href="${href(CANALES.propuestaUrl)}">Ver propuesta de Casiopea</a></li><li><a class="btn sec2" data-puente="porque/" href="${href('porque/')}">La guía privada (el estudio)</a></li></ul>
    <h3 class="gp-h">La web</h3><ul class="gp-enl"><li><a class="btn sec2" href="${href()}">Portada</a></li><li><a class="btn sec2" href="${href('japon-viajes/')}">Rutas</a></li><li><a class="btn sec2" href="${href('viajar-a-japon/')}">Guías de Japón</a></li><li><a class="btn sec2" href="${href('redes/')}">Redes sociales (propuesta)</a></li><li><a class="btn sec2" href="${href('demo/')}">Acerca de esta demo</a></li></ul>
    <h3 class="gp-h">Operación</h3><ul class="gp-enl"><li><a class="btn sec2" data-puente="crm/" href="${href('crm/')}">CRM de ejemplo</a></li><li><a class="btn sec2" data-puente="crm/correos/" href="${href('crm/correos/')}">Correos de ejemplo</a></li><li><a class="btn sec2" data-puente="mesa/" href="${href('mesa/')}">Mesa de control</a></li></ul>
    <p class="gp-nota">Todo con datos ficticios. Nada se publica ni se envía.</p></div></div>`;
  abrir(d); const t = $('.gp-t', d); t.tabIndex = -1; t.focus();
}

/* ---------- Puente a la propuesta: destino real, con retorno a ruta, filtros y posición ---------- */
export function hrefPuente(destino) {
  const volver = location.pathname + location.search + location.hash; /* solo ruta, filtros y ancla; nunca datos personales */
  return href(destino) + '?volver=' + encodeURIComponent(volver) + '&y=' + Math.round(window.scrollY);
}
export function irPuente(a) {
  const destino = a.dataset.puente === '1' ? CANALES.propuestaUrl : a.dataset.puente;
  log('demo_proposal_open', { componente: 'puente', destino: destino.replace(/\/$/, ''), plantilla: plantilla() });
  history.replaceState({ ...(history.state || {}), y: window.scrollY }, '');
  location.assign(hrefPuente(destino));
}
export function restaurarRetorno() { /* al volver desde la propuesta: la URL trae _y */
  const q = new URLSearchParams(location.search); const y = q.get('_y'); if (y === null) return false;
  q.delete('_y'); const s = q.toString(); history.replaceState({ y: +y || 0 }, '', location.pathname + (s ? '?' + s : '') + location.hash);
  const n = +y || 0; requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, n))); return true;
}
function pintarBanner() {
  const b = $('#demo-banner'); if (!b || $('.db-links', b)) return;
  b.insertAdjacentHTML('beforeend', ` <span class="db-links"><a class="db-l" data-puente="1" href="${href(CANALES.propuestaUrl)}">Ver propuesta de Casiopea</a><button type="button" class="db-l" data-g="indice">Índice de la demo</button></span>`);
}
let pildoraMostrada = false;
function pildora() {
  if (pildoraMostrada || !mqEsc.matches || sinMov.matches || rutaDe() !== '') return;
  let t = null; const reiniciar = () => { clearTimeout(t); t = setTimeout(mostrar, 2000); };
  const ok = () => !pildoraMostrada && mqEsc.matches && !document.querySelector('dialog[open]') && !editable(document.activeElement) && rutaDe() === '' && window.scrollY > window.innerHeight * 0.6;
  const mostrar = () => {
    if (!ok()) { if (!pildoraMostrada) reiniciar(); return; }
    pildoraMostrada = true; ['pointermove', 'keydown', 'scroll', 'pointerdown'].forEach((e) => window.removeEventListener(e, cancelar));
    const el = document.createElement('div'); el.className = 'pildora'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<a href="${href(CANALES.propuestaUrl)}" data-puente="1" tabindex="-1">Ver propuesta de Casiopea</a><button type="button" tabindex="-1" data-g="pildora-x">${ic('cierra', 16)}</button>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    const quitar = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 300); };
    setTimeout(quitar, 4000); el.addEventListener('click', quitar);
  };
  const cancelar = () => { if (!pildoraMostrada) reiniciar(); };
  ['pointermove', 'keydown', 'scroll', 'pointerdown'].forEach((e) => window.addEventListener(e, cancelar, { passive: true }));
  reiniciar();
}

/* ---------- Búsqueda global (reutiliza rutas y guías existentes) ---------- */
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const INFO = [
  ['Cómo trabajamos', 'Del primer mensaje a la propuesta, paso a paso.', 'como-trabajamos/', 'proceso pasos propuesta asesor'],
  ['Diseña tu viaje', 'Cuéntanos tu idea; la solicitud te acompaña.', 'disenad-vuestro-viaje/', 'solicitud formulario pedir propuesta presupuesto'],
  ['Encuentra tu ruta', 'Compara dos formas de imaginar tu Japón.', 'encuentra-tu-ruta/', 'configurador elegir ruta ayuda'],
  ['Tu Kit Japonal', 'La guía y la app que acompañan tu viaje.', 'guia-de-japon/', 'kit guia app documentacion'],
  ['Conócenos', 'Las personas que preparan tu viaje.', 'sobre-nosotros/', 'equipo quienes somos japonal'],
  ['Contacto', 'Canales y horario.', 'contacto/', 'telefono correo horario whatsapp hablar'],
  ['Japón en familia', 'Rutas pensadas para quienes viajáis con niños.', 'japon-viajes/familia/', 'familia ninos hijos'],
  ['Guías de Japón', 'Todas las guías para preparar el viaje.', 'viajar-a-japon/', 'guias blog articulos informacion practica'],
];
let indiceBusq = null;
function indiceDatos() {
  if (indiceBusq) return indiceBusq;
  indiceBusq = [
    ...RUTAS.map((r) => ({ g: 'Viajes', t: r.titulo + (r.dias ? ' · ' + r.dias + ' días' : ''), d: r.resumen || '', h: r.slug, k: norm(r.titulo + ' ' + (r.resumen || '') + ' ' + (r.chip || '')) })),
    ...ARTICULOS.map((a) => ({ g: 'Guías', t: a.t, d: a.r || '', h: a.slug + '/', k: norm(a.t + ' ' + a.k + ' ' + a.ciudad + ' ' + a.fam) })),
    ...INFO.map(([t, d, h, k]) => ({ g: 'Información', t, d, h, k: norm(t + ' ' + d + ' ' + k) })),
  ];
  return indiceBusq;
}
function buscar(q) {
  const toks = norm(q).split(/[^a-z0-9ñ]+/).filter((x) => x.length > 2); if (!toks.length) return null;
  const idx = indiceDatos();
  return idx.map((it) => {
    let pts = 0;
    for (const tk of toks) { const alt = [tk, ...(SINONIMOS[tk] || []).map(norm)]; if (!alt.some((a) => it.k.includes(a))) return null; pts += norm(it.t).includes(tk) ? 3 : 1; }
    return { it, pts };
  }).filter(Boolean).sort((a, b) => b.pts - a.pts).map((x) => x.it);
}
function pintarResultados(q) {
  const out = $('#bus-res'); const msg = $('#bus-msg'); if (!out) return;
  const r = buscar(q);
  if (r === null) { out.innerHTML = `<p class="gp-nota">Prueba con una ciudad, una ruta o una duda: Tokio, viajar en otoño, Japón en familia.</p>`; msg.textContent = ''; return; }
  if (!r.length) { out.innerHTML = `<p class="bus-vacio"><b>No encontramos resultados para esta búsqueda.</b> Prueba con una ciudad o cuéntanos qué necesitas.</p><ul class="gp-enl"><li><button type="button" class="btn sec2" data-g="ayuda" data-origen="busqueda">Pedir ayuda</button></li></ul>`; msg.textContent = 'Sin resultados.'; return; }
  const gr = ['Viajes', 'Guías', 'Información'];
  out.innerHTML = gr.map((g) => { const l = r.filter((x) => x.g === g).slice(0, 8); return l.length ? `<h3 class="gp-h">${g}</h3><ul class="bus-l">${l.map((x) => `<li><a href="${href(x.h)}" data-g="resultado" data-grupo="${g}"><b>${esc(x.t)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ''}</a></li>`).join('')}</ul>` : ''; }).join('');
  msg.textContent = r.length === 1 ? '1 resultado.' : r.length + ' resultados.';
}
export function abrirBusqueda() {
  const d = dialogo('buscar', 'gp-centro');
  d.innerHTML = `<div class="gp-c">${cabPanel('buscar', 'Buscar', false)}<div class="gp-cuerpo">
    <label class="sr" for="bus-q">Busca una ruta, una ciudad o una duda</label>
    <input id="bus-q" type="search" class="bus-q" placeholder="Busca una ruta, una ciudad o una duda" autocomplete="off" value="${esc(ctx.busq || '')}">
    <p id="bus-msg" class="sr" role="status" aria-live="polite"></p><div id="bus-res"></div></div></div>`;
  log('search_open', { componente: 'buscar', plantilla: plantilla() });
  abrir(d); pintarResultados(ctx.busq || ''); const i = $('#bus-q'); i.focus(); i.select();
  i.addEventListener('input', () => { ctx.busq = i.value; pintarResultados(i.value); });
  i.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); d.close(); return; } if (e.key === 'ArrowDown') { const a = $('#bus-res a'); if (a) { e.preventDefault(); a.focus(); } } });
  $('#bus-res').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const l = $$('#bus-res a'); const k = l.indexOf(document.activeElement); if (k < 0) return;
    e.preventDefault(); const n = e.key === 'ArrowDown' ? Math.min(l.length - 1, k + 1) : k - 1; if (n < 0) i.focus(); else l[n].focus();
  });
}

/* ---------- Progreso de lectura (3 px, solo contenido largo) ---------- */
let pctLectura = 0;
function larga() {
  const p = rutaDe(); if (p === 'disenad-vuestro-viaje') return false; /* la solicitud tiene su propio progreso */
  const main = $('#main'); if (!main) return false;
  return main.offsetHeight > window.innerHeight * 2;
}
export function actualizarLectura() {
  const b = $('#lectura'); if (!b) return;
  const main = $('#main'); const act = larga(); b.hidden = !act; if (!act) { b.dataset.pct = ''; return; }
  const ini = main.offsetTop; const fin = main.offsetTop + main.offsetHeight - window.innerHeight;
  pctLectura = fin <= ini ? 0 : Math.max(0, Math.min(1, (window.scrollY - ini) / (fin - ini)));
  b.firstElementChild.style.transform = `scaleX(${pctLectura})`; b.dataset.pct = String(Math.round(pctLectura * 100));
}

/* ---------- Eventos y arranque ---------- */
let raf = 0;
function alScroll() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; actualizarLectura(); const up = $('#dk-up'); if (up) up.hidden = !(window.scrollY > window.innerHeight * 1.5); }); }
export function iniciarGlobales() {
  const cab = $('#cab');
  if (cab && !$('#lectura')) cab.insertAdjacentHTML('beforeend', '<div class="lectura" id="lectura" aria-hidden="true" hidden><span></span></div>');
  pintarBanner();
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-g]'); const pu = e.target.closest('a[data-puente]');
    if (pu && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); e.stopPropagation(); irPuente(pu); return; }
    if (!g) return; const k = g.dataset.g;
    if (k === 'ayuda') { abrirAyuda('inicio', g.dataset.origen || 'dock'); }
    else if (k === 'ayuda-vista') { const d = $('#ayuda'); if (d && d._pintar) { d._pintar(g.dataset.v); const t = $('.gp-t', d); t.tabIndex = -1; t.focus(); } }
    else if (k === 'canal') simular(g.dataset.canal, g.closest('.dock') ? 'dock' : g.closest('#ayuda') ? 'ayuda' : g.closest('.contacto-g') ? 'contacto' : 'otro');
    else if (k === 'cerrar') { const d = g.closest('dialog'); if (d) d.close(); }
    else if (k === 'buscar') abrirBusqueda();
    else if (k === 'indice') abrirIndiceDemo();
    else if (k === 'subir') { window.scrollTo(0, 0); const m = $('#main'); if (m) m.focus({ preventScroll: true }); }
    else if (k === 'resultado') { log('search_select', { componente: 'buscar', grupo: g.dataset.grupo }); }
    else if (k === 'pildora-x') { e.preventDefault(); }
  }, true);
  document.addEventListener('click', (e) => { if (e.target.closest('#siguiente')) log('form_continue', { componente: 'formulario' }); });
  /* Teclado virtual: se retira el dock mientras se edita y vuelve al terminar */
  document.addEventListener('focusin', (e) => { if (editable(e.target) && !e.target.closest('dialog')) { tecladoAbierto = true; actualizarDock(); } });
  document.addEventListener('focusout', () => { setTimeout(() => { if (!editable(document.activeElement)) { tecladoAbierto = false; actualizarDock(); } }, 80); });
  window.addEventListener('scroll', alScroll, { passive: true });
  window.addEventListener('resize', () => { actualizarLectura(); actualizarDock(); });
  mqEsc.addEventListener('change', () => { cerrarCapas(); actualizarDock(); });
  const main = $('#main'); if (main && 'ResizeObserver' in window) new ResizeObserver(() => { actualizarLectura(); }).observe(main);
  const pie = $('#pie'); if (pie && 'IntersectionObserver' in window) new IntersectionObserver((es) => { pieVisible = es[0].isIntersecting; actualizarDock(); }).observe(pie);
  window.addEventListener('load', actualizarLectura);
}
/* Cada vez que se pinta una ruta */
export function alPintarRuta() {
  pieVisible = false; tecladoAbierto = false; cerrarCapas();
  pintarDock(); actualizarLectura(); pildora(); revelar();
  const m = $('#main'); if (m) setTimeout(actualizarLectura, 300);
}

/* ---------- Aparición suave al hacer scroll (como en la propuesta de Klinik) ---------- */
let io = null;
const SEL_REV = '#main section .w > *, #main .rejilla > *, #main .pasos > li, #main .quien > *';
export function revelar() {
  const d = document.documentElement;
  if (!('IntersectionObserver' in window) || sinMov.matches) { d.classList.remove('rv-on'); return; }
  if (io) io.disconnect();
  io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('vis'); io.unobserve(x.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$(SEL_REV).forEach((n) => { if (n.closest('.hero') || n.closest('[hidden]') || n.tagName === 'SCRIPT') return; n.classList.add('rv'); io.observe(n); });
  d.classList.add('rv-on');
}
