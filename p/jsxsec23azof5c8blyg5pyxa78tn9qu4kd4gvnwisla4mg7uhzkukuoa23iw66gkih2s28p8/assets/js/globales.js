/* Capa común de la demo: canales, dock, ayuda, búsqueda, lectura, volver arriba y puente a la propuesta de Casiopea.
   Una sola configuración de canales, una sola capa modal abierta, nada en localStorage ni cookies. */
import { RUTAS } from './data.js';
/* Datos del buscador: se descargan al abrir la búsqueda o cuando el navegador está libre, no en la carga inicial. */
let EXPERIENCIAS_J = [], PARQUES = [], slugPq = (x) => String(x), ARTICULOS = [], SINONIMOS = {}, FAMILIAS = [], EMPIEZA = [];
let datosProm = null;
const datosBusqueda = () => datosProm || (datosProm = Promise.all([import('./experiencias.js'), import('./guias-datos.js')]).then(([e, g]) => {
  ({ EXPERIENCIAS_J, PARQUES } = e); slugPq = e.slug; ({ ARTICULOS, SINONIMOS, FAMILIAS, EMPIEZA } = g); indiceBusq = null;
}));
import { BASE, esc, href, $, $$, log } from './util.js';
import { ctx, guardarRetorno } from './ctx.js';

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
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
  enviar: '<path d="M4 12 20 4l-5 16-3-6.5z"/>',
  ruta: '<path d="M5 19c0-5 5-3 7-7s-2-6 2-7M5 19h.01M19 5h.01"/>',
  pagina: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  casa: '<path d="M4 11 12 4l8 7v9H5z"/><path d="M10 20v-6h4v6"/>',
  corazon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',
  brujula: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"/>',
};
export const ic = (n, s = 22) => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

const mqEsc = window.matchMedia('(min-width: 1000px)');
const sinMov = window.matchMedia('(prefers-reduced-motion: reduce)');
const rutaDe = () => { let p = location.pathname; if (p.startsWith(BASE)) p = p.slice(BASE.length); return p.replace(/^\/+|\/+$/g, ''); };
const editable = (e) => !!e && (e.matches?.('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,select,[contenteditable=true]'));

/* ---------- Acción principal según la plantilla ---------- */
export function accionPrincipal(p) {
  if (p === 'disenad-vuestro-viaje' || p === 'descubre-tu-viaje') return null; // cuestionarios: la única acción es Siguiente
  if (ctx.accion) return ctx.accion;
  if (p === '' || p === 'japon-viajes') return { t: 'Diseña tu viaje', h: 'disenad-vuestro-viaje/' };
  if (p === 'viajar-a-japon' || p.startsWith('l/') || p.startsWith('viajar-a-japon/') || p === 'blog-viajes-japon' || p.startsWith('blog-viajes-japon/')) return { t: 'Encuentra tu ruta', h: 'encuentra-tu-ruta/' };
  if (p === 'contacto' || p === 'como-trabajamos' || p === 'sobre-nosotros') return { t: 'Cuéntanos tu viaje', h: 'disenad-vuestro-viaje/' };
  return { t: 'Diseña tu viaje', h: 'disenad-vuestro-viaje/' };
}

/* ---------- Dock ---------- */
const movilMQ = window.matchMedia('(max-width:759px)');
const SIN_TABS = new Set(['contacto', 'como-trabajamos', 'sobre-nosotros', 'encuentra-tu-ruta', 'asi-preparamos-tu-viaje']);
const usaTabs = (p) => movilMQ.matches && !ctx.accion && !SIN_TABS.has(p);
const TAB_EXPLORAR = (p) => p === 'japon-viajes' || p.startsWith('japon-viajes/') || p.startsWith('experiencias-japon') || p === 'descubre-japon' || p.startsWith('descubre-japon/') || p.startsWith('viajar-a-japon') || p.startsWith('l/') || p.startsWith('blog-viajes-japon');
function pintarTabs(d, p) {
  const act = p === '' ? 'inicio' : TAB_EXPLORAR(p) ? 'explorar' : '';
  d.className = 'dock navinf'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Navegación principal');
  d.innerHTML = `<ul class="navinf-in">
    <li><a class="ni" href="${href()}" ${act === 'inicio' ? 'aria-current="page"' : ''}><span class="ni-i">${ic('casa', 24)}</span><span class="ni-t">Inicio</span></a></li>
    <li><button type="button" class="ni" data-g="tab-buscar" aria-haspopup="dialog"><span class="ni-i">${ic('buscar', 24)}</span><span class="ni-t">Buscar</span></button></li>
    <li><a class="ni" href="${href('japon-viajes/')}" ${act === 'explorar' ? 'aria-current="page"' : ''}><span class="ni-i">${ic('brujula', 24)}</span><span class="ni-t">Explorar</span></a></li>
    <li><button type="button" class="ni" data-g="canal" data-canal="telefono" aria-label="Llamar a Japonal"><span class="ni-i">${ic('tel', 24)}</span><span class="ni-t">Llamar</span></button></li></ul>`;
  actualizarDock();
}
movilMQ.addEventListener('change', () => pintarDock());
export function pintarDock() {
  const d = $('#barra-movil'); if (!d) return;
  const p = rutaDe(); const a = accionPrincipal(p);
  const sinDock = !a;
  if (a && usaTabs(p)) { pintarTabs(d, p); return; }
  d.className = 'dock'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Ayuda y contacto');
  if (sinDock) { d.hidden = true; d.innerHTML = ''; document.body.classList.remove('con-barra'); document.documentElement.style.setProperty('--dock-h', '0px'); return; }
  const cta = a.url || href(a.h);
  d.innerHTML = `<div class="dock-in">
    <a class="btn dk-main" href="${cta}">${esc(a.t)}</a>
    <button type="button" class="dk dk-mas" id="dk-mas" data-g="dock-mas" aria-expanded="false" aria-controls="dk-panel" aria-haspopup="true"><span class="dk-mas-t">Hablamos</span><span class="dk-pts" aria-hidden="true">···</span><span class="sr">Contacto y ayuda</span></button>
    <button type="button" class="dk dk-up" id="dk-up" data-g="subir" aria-label="Volver arriba" hidden>${ic('up')}</button>
  </div>
  <div class="dk-panel" id="dk-panel" role="group" aria-label="Contacto y ayuda" hidden>
    <p class="dk-ptit">¿Hablamos de tu viaje?</p>
    <a class="btn dk-pmain" href="${cta}">${esc(a.t)}</a>
    <button type="button" class="dk-pi dk-wa" data-g="canal" data-canal="whatsapp">${ic('wa')}<span>WhatsApp<small>Te respondemos en el día</small></span></button>
    <button type="button" class="dk-pi dk-tel" data-g="canal" data-canal="telefono">${ic('tel')}<span>Llamar<small>${esc(CANALES.telefono)}</small></span></button>
    <button type="button" class="dk-pi dk-ayuda" id="dk-ayuda" data-g="ayuda" aria-haspopup="dialog">${ic('chat')}<span>Chat con la IA<small>Resuelve una duda al momento</small></span></button>
  </div>`;
  actualizarDock();
}
function cerrarPanelDock(devolverFoco) { const p = $('#dk-panel'), b = $('#dk-mas'); if (!p || p.hidden) return; p.hidden = true; if (b) { b.setAttribute('aria-expanded', 'false'); if (devolverFoco) b.focus(); } }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarPanelDock(true); });
document.addEventListener('click', (e) => { const p = $('#dk-panel'); if (!p || p.hidden) return; if (e.target.closest('#dk-panel a, #dk-panel button')) { setTimeout(() => cerrarPanelDock(false), 0); return; } if (!e.target.closest('#dk-mas')) cerrarPanelDock(false); });
function actualizarDock() {
  const d = $('#barra-movil'); if (!d || !d.innerHTML) return;
  const oculto = !!document.querySelector('dialog[open]') || !$('#mpanel').hidden || tecladoAbierto;
  d.hidden = oculto; if (oculto) cerrarPanelDock(false);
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
/* ---------- Chat con el asistente de ejemplo (IA, función de servidor propia; la clave vive solo en Vercel) ---------- */
let histChat = []; let chatOcupado = false;
const TXT_BIENVENIDA = 'Hola. Soy un asistente de ejemplo con inteligencia artificial. Puedo orientarte sobre las rutas, las guías y cómo trabaja Japonal. No doy presupuestos ni reservo.';
const SUGERENCIAS = ['¿Qué incluyen las rutas?', '¿Cuántos días necesito en Japón?', '¿Cómo empiezo a preparar mi viaje?'];
function chatHTML() {
  const log = histChat.map((m) => `<div class="${m.role === 'user' ? 'kus' : 'kbub'}">${esc(m.content)}</div>`).join('');
  return `<div class="klog" id="klog" aria-live="polite"><div class="kbub">${TXT_BIENVENIDA}</div>${log}</div>
    ${histChat.length ? '' : `<ul class="ksug">${SUGERENCIAS.map((q) => `<li><button type="button" class="ksg" data-q="${esc(q)}">${esc(q)}</button></li>`).join('')}</ul>`}
    <form class="kf" id="kf" autocomplete="off"><label class="sr" for="kq">Escribe tu pregunta</label><input id="kq" type="text" maxlength="300" placeholder="Escribe tu pregunta..."><button type="submit" aria-label="Enviar">${ic('enviar', 20)}</button></form>
    <p class="kav">Asistente de ejemplo con inteligencia artificial: puede equivocarse y no da presupuestos. No escribas datos personales. Para hablar con una persona: ${CANALES.telefono} o ${CANALES.correo}.</p>`;
}
function iniciarChat(d) {
  const f = $('#kf', d), i = $('#kq', d), log = $('#klog', d); if (!f) return;
  const API = BASE + 'api/chat';
  const add = (cls, t) => { const n = document.createElement('div'); n.className = cls; n.textContent = t; log.appendChild(n); n.scrollIntoView({ block: 'nearest' }); return n; };
  const enviar = (q) => {
    if (chatOcupado || !q) return; chatOcupado = true; i.value = ''; $('button[type=submit]', f).disabled = true;
    const sg = $('.ksug', d); if (sg) sg.remove();
    add('kus', q); histChat.push({ role: 'user', content: q });
    log_('chat_msg'); const w = add('kbub', 'Escribiendo...');
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 25000);
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensajes: histChat.slice(-10) }), signal: ctl.signal })
      .then((r) => r.json().then((x) => ({ ok: r.ok, d: x })).catch(() => ({ ok: false, d: {} })))
      .then((x) => { const t = x.ok && x.d.texto ? x.d.texto : (x.d && x.d.error) || 'Ahora mismo no puedo responder. Puedes llamar al ' + CANALES.telefono + ' o escribir a ' + CANALES.correo + '.'; w.textContent = t; if (x.ok && x.d.texto) histChat.push({ role: 'assistant', content: t }); else histChat.pop(); })
      .catch(() => { w.textContent = 'Ahora mismo no puedo responder. Puedes llamar al ' + CANALES.telefono + ' o escribir a ' + CANALES.correo + '.'; histChat.pop(); })
      .then(() => { clearTimeout(to); chatOcupado = false; const b = $('button[type=submit]', f); if (b) b.disabled = false; i.focus(); });
  };
  f.addEventListener('submit', (e) => { e.preventDefault(); enviar(i.value.trim()); });
  $$('.ksg', d).forEach((b) => b.addEventListener('click', () => enviar(b.dataset.q)));
  i.focus();
}
const log_ = (a) => log(a, { componente: 'chat', plantilla: plantilla() });
const VISTAS_AYUDA = {
  chat: () => chatHTML(),
  inicio: () => `<p class="gp-lead">Elige lo que necesitas. Puedes seguir explorando sin dejar tus datos.</p>
    <ul class="gp-lista">
      <li><button type="button" class="gp-int gp-ia" data-g="ayuda-vista" data-v="chat"><span class="gp-ico">${ic('chat', 22)}</span><span><b>Pregunta al asistente</b><small>Respuestas con inteligencia artificial</small></span>${ic('flecha', 18)}</button></li>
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
const TIT_AYUDA = { chat: 'Pregunta al asistente', inicio: '¿Cómo podemos ayudarte?', preparar: 'Preparar mi viaje', duda: 'Tengo una duda', equipo: 'Hablar con el equipo', reservado: 'Ya tengo un viaje reservado' };
export function abrirAyuda(vista = 'inicio', origen = '') {
  const d = dialogo('ayuda', 'gp-lado');
  const pintar = (v) => { d.innerHTML = `<div class="gp-c">${cabPanel('ayuda', TIT_AYUDA[v], v !== 'inicio')}<div class="gp-cuerpo">${VISTAS_AYUDA[v]()}</div></div>`; };
  d._pintar = (v) => { pintar(v); if (v === 'chat') iniciarChat(d); }; pintar(vista); if (vista === 'chat') iniciarChat(d);
  if (!d.open) log('help_open', { componente: 'ayuda', origen: origen || 'dock', plantilla: plantilla() });
  abrir(d);
  if (vista === 'inicio') { $('.gp-int', d)?.focus?.(); }
  else if (vista !== 'chat') { const t = $('.gp-t', d); t.tabIndex = -1; t.focus(); }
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
  guardarRetorno(location.pathname);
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
/* ---------- Pastilla «Ver la propuesta» (como en la muestra de Klinik): fija abajo a la izquierda; a los 3 s sube al centro con una X; al cerrarla vuelve a su sitio ---------- */
let pildoraEl = null;
function iniciarPildora() {
  if (pildoraEl) return;
  const p = document.createElement('a'); p.className = 'evf'; p.href = href(CANALES.propuestaUrl); p.dataset.puente = '1'; p.innerHTML = 'Ver la propuesta de Casiopea <span aria-hidden="true">&rarr;</span>';
  const x = document.createElement('button'); x.type = 'button'; x.className = 'evf-x'; x.setAttribute('aria-label', 'Cerrar el aviso y dejar el botón abajo'); x.innerHTML = '&times;';
  document.body.append(p, x); pildoraEl = p;
  let sube = false, tmo = 0, tdock = 0, hecho = false;
  const libre = () => !document.body.classList.contains('en-muestra') && !document.hidden && !document.querySelector('dialog[open]') && $('#mpanel').hidden;
  const colocarX = () => { const r = p.getBoundingClientRect(); x.style.left = (r.right - 14) + 'px'; x.style.top = (r.top - 18) + 'px'; };
  const baja = () => {
    if (!sube) return; sube = false; clearTimeout(tdock); x.style.display = 'none'; p.classList.remove('up'); p.classList.add('dk');
    setTimeout(() => p.classList.remove('dk'), 2200);
  };
  const hero = () => {
    if (hecho) return;
    if (!libre() || editable(document.activeElement)) { tmo = setTimeout(hero, 2000); return; }
    hecho = true; sube = true; p.classList.add('up');
    setTimeout(() => {
      if (!sube) return;
      const w = p.offsetWidth, rx = Math.max(0, Math.min(150, (innerWidth - w * 1.12) / 2 - 16)), ry = Math.min(150, innerHeight * 0.2), k = [];
      for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2; k.push({ transform: `translateX(-50%) translate(${(rx * Math.sin(a)).toFixed(1)}px,${(-ry * (1 - Math.cos(a)) / 2).toFixed(1)}px) scale(1.12)` }); }
      const an = p.animate(k, { duration: 1700, easing: 'ease-in-out' });
      an.onfinish = () => { if (sube) { colocarX(); x.style.display = 'flex'; } };
    }, 720);
    tdock = setTimeout(baja, 12000);
  };
  x.addEventListener('click', baja);
  p.addEventListener('click', () => { sube = false; clearTimeout(tdock); x.style.display = 'none'; });
  window.addEventListener('resize', () => { if (sube) colocarX(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') baja(); });
  if (sinMov.matches) return; /* con «reducir movimiento» se queda fija abajo, sin animar */
  setInterval(() => { if (sube || !libre() || p.classList.contains('up')) return; p.classList.add('dk'); setTimeout(() => p.classList.remove('dk'), 1400); }, 12000);
  tmo = setTimeout(hero, 3000);
}
/* Rediseño editorial (29-nov): la pastilla flotante «Ver la propuesta» se retira de las páginas de viaje; el acceso queda en la barra de demo. */
function pildora() { /* iniciarPildora(); */ }

/* ---------- Búsqueda global (reutiliza rutas y guías existentes) ---------- */
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const INFO = [
  ['Así preparamos tu viaje','Una muestra interactiva: alojamiento, ruta y organización de un viaje de ejemplo.','asi-preparamos-tu-viaje/','muestra ejemplo como preparamos viaje alojamiento ruta noches hakone kioto interactivo'],
  ['Cómo trabajamos', 'Del primer mensaje a la propuesta, paso a paso.', 'sobre-nosotros/#como-trabajamos', 'proceso pasos propuesta asesor'],
  ['Diseña tu viaje', 'Cuéntanos tu idea; la solicitud te acompaña.', 'disenad-vuestro-viaje/', 'solicitud formulario pedir propuesta presupuesto'],
  ['Encuentra tu ruta', 'Compara dos formas de imaginar tu Japón.', 'encuentra-tu-ruta/', 'configurador elegir ruta ayuda'],
  ['Tu Kit Japonal', 'La guía y la app que acompañan tu viaje.', 'guia-de-japon/', 'kit guia app documentacion'],
  ['Opiniones', 'Puntuaciones de Google y bodas.net de los viajeros.', 'opiniones/', 'opiniones resenas valoraciones google bodas estrellas viajeros'],
  ['Sobre nosotros', 'Las personas que preparan tu viaje.', 'sobre-nosotros/', 'equipo quienes somos japonal'],
  ['Contacto', 'Canales y horario.', 'contacto/', 'telefono correo horario whatsapp hablar'],
  ['Japón en familia', 'Rutas pensadas para quienes viajáis con niños.', 'japon-viajes/familia/', 'familia ninos hijos'],
  ['Blog y guías de Japón', 'Todas las guías para preparar el viaje.', 'viajar-a-japon/', 'guias blog articulos informacion practica'],
  ['Japonés y costumbres para tu viaje', 'Frases para escuchar, carteles, costumbres y escenas para practicar.', 'japones-y-costumbres/', 'japones costumbres frases carteles senales costumbres practicar escenas bano aseo cuenta tren restaurante propina zapatos onsen fotos fumar'],
  ['Cómo moverte por Japón, paso a paso', 'Tarjeta IC, tren, metro, autobús, taxi y Shinkansen con dibujos.', 'como-moverte-por-japon/', 'transporte moverse tren metro autobus bus taxi shinkansen suica pasmo tarjeta ic tarifa barrera andén tranvia'],
  ['Experiencias en Japón', 'Kimono, té, samurái, sumo, kintsugi, buceo, esquí, Fuji, templo y kyūdō.', 'experiencias-japon/', 'experiencias actividades kimono te samurai sumo kintsugi buceo okinawa esquiar fuji templo kyudo arco parques atracciones'],
  ['Parques de atracciones y temáticos', 'Diez parques para comparar: Disney, Universal, Ghibli Park y más.', 'experiencias-japon/parques-atracciones-tematicos/', 'parques atracciones tematicos disney universal ghibli sanrio fuji-q'],
  ['Descubre Japón: un día en Japón', 'Experiencias interactivas sobre cómo vive, come y celebra Japón.', 'descubre-japon/', 'descubre japon cultura vida cotidiana un dia rutina horas desayuno konbini casa supermercado templo santuario festivales'],
  ['Preguntas frecuentes para viajar a Japón', 'Dudas habituales con respuesta corta y la guía donde seguir.', 'viajar-a-japon/preguntas-frecuentes/', 'preguntas frecuentes dudas faq viajar japon'],
  ['¿Qué idioma se habla en Japón?', 'Se habla japonés; cómo viajar sin saberlo.', 'viajar-a-japon/que-idioma-se-habla-en-japon/', 'idioma japones ingles hablar traduccion carteles'],
  ['Dinero en Japón', 'Efectivo, tarjeta, cajeros y cambiar euros a yenes.', 'viajar-a-japon/dinero-japon/', 'dinero yenes efectivo tarjeta cajero atm cambiar euros revolut'],
  ['Teléfonos útiles en Japón', 'Urgencias, embajada, llamar a España y WhatsApp.', 'telefonos-utiles-japon/', 'telefonos emergencia policia ambulancia 110 119 embajada whatsapp llamar españa roaming esim internet cobertura'],
  ['Frases en japonés para tu viaje', 'Vocabulario básico con pronunciación y audio.', 'frases-en-japones/', 'frases vocabulario japones audio pronunciacion hola gracias restaurante'],
  ['Tokio, a tu gusto', 'Mapa de barrios para elegir según tus gustos.', 'seleccion/tokio-a-tu-gusto/', 'mapa barrios tokio gustos jimbocho ginza'],
  ['Osaka más allá de Dotonbori', 'Borrador de plan: Nakazakicho y la calle Tenjinbashisuji.', 'seleccion/barrios-y-aficiones/osaka-mas-alla-de-dotonbori/', 'osaka dotonbori nakazakicho tenma tenjinbashisuji kuromon cafes mercado plan'],
];
const COMBINADOS = [
  ['Combinados: Japón con otro destino', 'Japón más unos días de playa en otro país.', 'japon-viajes/combinados/', 'combinados playa'],
  ['Japón y Maldivas', 'Japón y unos días en un resort del atolón, con buceo y esnórquel.', 'japon-viajes/combinados/maldivas/', 'maldivas combinado playa resort atolon buceo snorkel'],
  ['Japón y Okinawa', 'Japón y la isla de Okinawa, con playas y vida marina.', 'japon-viajes/combinados/okinawa/', 'okinawa combinado playa isla buceo'],
  ['Japón y Bali', 'Japón y unos días en Bali.', 'japon-viajes/combinados/bali/', 'bali combinado playa indonesia'],
  ['Japón y Tailandia', 'Japón y Tailandia en un mismo viaje.', 'japon-viajes/combinados/tailandia/', 'tailandia combinado bangkok phuket'],
  ['Luna de miel en Japón', 'Rutas románticas para recién casados.', 'luna-de-miel-en-japon/', 'luna miel novios boda romantico'],
  ['Luna de miel en Japón y Maldivas', 'Japón y un resort en Maldivas para recién casados.', 'luna-de-miel-en-japon/maldivas/', 'luna miel maldivas novios resort'],
];
let indiceBusq = null;
function indiceDatos() {
  if (indiceBusq) return indiceBusq;
  indiceBusq = [
    ...RUTAS.map((r) => ({ g: 'Viajes', t: r.titulo + (r.dias ? ' · ' + r.dias + ' días' : ''), d: r.resumen || '', h: r.slug, k: norm(r.titulo + ' ' + (r.resumen || '') + ' ' + (r.chip || '')) })),
    ...ARTICULOS.map((a) => ({ g: 'Guías', t: a.t, d: a.r || '', h: a.slug + '/', k: norm(a.t + ' ' + a.k + ' ' + a.ciudad + ' ' + a.fam) })),
    ...COMBINADOS.map(([t, d, h, k]) => ({ g: 'Viajes', t, d, h, k: norm(t + ' ' + d + ' ' + k) })),
    ...EXPERIENCIAS_J.map((x) => ({ g: 'Experiencias', t: x.t, d: x.r, h: 'experiencias-japon/' + x.s + '/', k: norm(x.t + ' ' + x.r + ' ' + x.s.replace(/-/g, ' ')) })),
    ...PARQUES.map((q) => ({ g: 'Experiencias', t: q.n, d: 'Parque en ' + q.l + '. ' + q.d, h: 'experiencias-japon/parques-atracciones-tematicos/' + slugPq(q.n) + '/', k: norm(q.n + ' ' + q.l + ' parque atracciones tematico') })),
    ...INFO.map(([t, d, h, k]) => ({ g: 'Información', t, d, h, k: norm(t + ' ' + d + ' ' + k) })),
  ];
  return indiceBusq;
}
const VACIAS = new Set(['con', 'los', 'las', 'del', 'por', 'una', 'uno', 'que', 'mis', 'mas', 'para', 'como', 'qué', 'sin', 'sus', 'hay', 'esta', 'este', 'viaje', 'viajar']);
let busqParcial = false;
function buscar(q) {
  busqParcial = false;
  const todos = norm(q).split(/[^a-z0-9ñ]+/).filter((x) => x.length > 2); if (!todos.length) return null;
  const toks = todos.filter((x) => !VACIAS.has(x)); const base = toks.length ? toks : todos;
  const idx = indiceDatos();
  const ext = { ninos: ['familia', 'hijos'], nino: ['familia', 'hijos'], hijos: ['familia', 'ninos'] };
  const alts = (tk) => [tk, ...(SINONIMOS[tk] || []).map(norm), ...(ext[tk] || [])];
  const puntuar = (it, exigeTodos) => {
    let pts = 0, acierto = 0;
    for (const tk of base) { if (alts(tk).some((a) => it.k.includes(a))) { acierto++; pts += norm(it.t).includes(tk) ? 3 : 1; } else if (exigeTodos) return null; }
    return acierto ? { it, pts } : null;
  };
  let r = idx.map((it) => puntuar(it, true)).filter(Boolean);
  if (!r.length && base.length > 1) { r = idx.map((it) => puntuar(it, false)).filter(Boolean); busqParcial = r.length > 0; }
  return r.sort((a, b) => b.pts - a.pts).map((x) => x.it);
}
function pintarResultados(q) {
  const out = $('#bus-res'); const msg = $('#bus-msg'); if (!out) return;
  const r = buscar(q);
  if (r === null) { out.innerHTML = `<p class="gp-nota">Prueba con una ciudad, una ruta o una duda: Tokio, viajar en otoño, Japón en familia.</p>`; msg.textContent = ''; return; }
  if (!r.length) { out.innerHTML = `<p class="bus-vacio"><b>No encontramos resultados para esta búsqueda.</b> Prueba con una ciudad, con una sola palabra, o cuéntanos qué necesitas.</p><ul class="gp-enl"><li><a class="btn sec2" href="${href('viajar-a-japon/')}" data-g="resultado" data-grupo="Guías">Ver todas las guías</a></li><li><a class="btn sec2" href="${href('encuentra-tu-ruta/')}" data-g="resultado" data-grupo="Información">Encuentra tu ruta</a></li><li><button type="button" class="btn sec2" data-g="ayuda" data-origen="busqueda">Pedir ayuda</button></li></ul>`; msg.textContent = 'Sin resultados.'; return; }
  const gr = ['Viajes', 'Experiencias', 'Guías', 'Información'];
  out.innerHTML = (busqParcial ? '<p class="gp-nota">No hay nada que contenga todas las palabras. Esto coincide con alguna de ellas:</p>' : '') + gr.map((g) => { const l = r.filter((x) => x.g === g).slice(0, 8); return l.length ? `<h3 class="sk-h" style="margin-top:14px">${g}</h3><ul class="sk-g">${l.map((x, i) => tarjetaBus(g, x.t, x.d, x.h, i)).join('')}</ul>` : ''; }).join('');
  msg.textContent = r.length === 1 ? '1 resultado.' : r.length + ' resultados.';
}
const TEMAS = [['Tokio', 'tokio'], ['Kioto', 'kioto'], ['Comer', 'comer'], ['Onsen', 'onsen'], ['Cuándo ir', 'cuando'], ['Presupuesto', 'precio']];
const ICB = { Viajes: 'ruta', Experiencias: 'ruta', Guías: 'pagina', Información: 'info' };
const KJB = [[/esencias/i,'精'],[/imprescindible/i,'都'],[/completo/i,'全'],[/alpes/i,'山'],[/luna de miel/i,'愛'],[/familia/i,'家'],[/tokio/i,'東'],[/kioto/i,'京'],[/osaka/i,'阪'],[/comer|comida|gastro/i,'食'],[/onsen/i,'湯'],[/cu[aá]ndo|[eé]poca|mes/i,'季'],[/presupuesto|cuesta|precio|coste/i,'円'],[/tren|mover|transporte|jr pass/i,'車'],[/visado|seguro|documento|entrada/i,'証'],[/ruta/i,'道']];
const kjBus = (g, t) => { const f = KJB.find(([r]) => r.test(t)); return f ? f[1] : (g === 'Viajes' ? '旅' : g === 'Guías' ? '導' : '情'); };
const tarjetaBus = (g, t, d, h, i = 0) => `<li><a class="sk-c" href="${href(h)}" data-g="resultado" data-grupo="${g}" style="animation-delay:${i * 35}ms"><span class="sk-i sk-kj" aria-hidden="true">${kjBus(g, t)}</span><span><b>${esc(t)}</b>${d ? `<small>${esc(d)}</small>` : ''}</span></a></li>`;
let pestBus = 'Viajes';
function pintarInicioBus() {
  const pop = {
    Viajes: RUTAS.map((r) => [r.titulo + (r.dias ? ' · ' + r.dias + ' días' : ''), r.resumen || '', r.slug]),
    Guías: [...EMPIEZA.map((sl) => ARTICULOS.find((a) => a.slug === sl)).filter(Boolean), ...ARTICULOS.filter((a) => !EMPIEZA.includes(a.slug)).slice(0, 5)].map((a) => [a.t, a.ciudad, a.slug + '/']),
    Información: INFO.map(([t, d, h]) => [t, d, h]),
  };
  const tabs = ['Viajes', 'Guías', 'Información'].map((t) => `<button type="button" data-tab="${t}" aria-pressed="${pestBus === t}">${t}</button>`).join('');
  return `<div class="sk-tabs" role="group" aria-label="Qué buscas">${tabs}</div>
    <div class="sk-main"><aside class="sk-side"><span class="sk-i sk-grande sk-kj" aria-hidden="true">道</span><div><h3>¿No sabes por dónde empezar?</h3><p>Te ayudamos a encontrar la ruta que encaja contigo.</p></div><a class="btn" href="${href('encuentra-tu-ruta/')}" data-g="resultado" data-grupo="Información">Encuentra tu ruta</a></aside>
    <div><h3 class="sk-h">${pestBus === 'Viajes' ? 'Rutas de referencia' : pestBus === 'Guías' ? 'Guías más consultadas' : 'Lo esencial'}</h3><ul class="sk-g">${pop[pestBus].map(([t, d, h], i) => tarjetaBus(pestBus, t, d, h, i)).join('')}</ul></div></div>
    <div class="sk-foot"><strong>Explora por temas</strong>${TEMAS.map(([t, q]) => `<button type="button" class="sk-t" data-q="${q}">${t}</button>`).join('')}<a class="sk-todo" href="${href('viajar-a-japon/')}" data-g="resultado" data-grupo="Guías"><span aria-hidden="true">記</span> Abrir el cuaderno de viaje</a></div>`;
}
export async function abrirBusqueda() {
  try { await datosBusqueda(); } catch (e) { /* sin red: búsqueda parcial */ }
  const d = dialogo('buscar', 'gp-busca');
  d.innerHTML = `<div class="sk-b"><div class="sk-top"><img class="sk-logo" src="${href('assets/img/logo-560.webp')}" alt="Japonal" width="140" height="40">
    <div class="sk-in">${ic('buscar', 22)}<label class="sr" for="bus-q">Busca una ruta, una ciudad o una duda</label><input id="bus-q" type="search" class="bus-q" placeholder="Busca una ruta, una ciudad o una duda" autocomplete="off" value="${esc(ctx.busq || '')}"></div>
    <button type="button" class="sk-x" data-g="cerrar" aria-label="Cerrar la búsqueda">${ic('cierra', 22)}</button></div>
    <p id="bus-msg" class="sr" role="status" aria-live="polite"></p><div id="bus-home"></div><div id="bus-res"></div></div>`;
  log('search_open', { componente: 'buscar', plantilla: plantilla() });
  abrir(d);
  const i = $('#bus-q'), home = $('#bus-home'), res = $('#bus-res');
  const pintar = () => { const q = i.value; ctx.busq = q; const activa = buscar(q) !== null; home.hidden = activa; res.hidden = !activa; if (activa) { home.innerHTML = ''; pintarResultados(q); } else { res.innerHTML = ''; home.innerHTML = pintarInicioBus(); } };
  pintar(); i.focus(); i.select();
  /* iOS: con el teclado abierto el área visible se achica y se desplaza; el diálogo sigue ese área para que el campo y los resultados se vean */
  const vv = window.visualViewport;
  if (vv && !d._vv) { d._vv = true;
    const ajusta = () => { if (!d.open || window.innerWidth >= 1000) { d.style.height = ''; d.style.top = ''; return; } d.style.height = vv.height + 'px'; d.style.top = vv.offsetTop + 'px'; d.style.bottom = 'auto'; const b = d.querySelector('.sk-b'); if (b && document.activeElement === $('#bus-q', d) && vv.offsetTop > 0) window.scrollTo(0, 0); };
    vv.addEventListener('resize', ajusta); vv.addEventListener('scroll', ajusta); d.addEventListener('close', () => { d.style.height = ''; d.style.top = ''; d.style.bottom = ''; });
    setTimeout(ajusta, 50); }
  i.addEventListener('input', pintar);
  if (!d._busListo) { d._busListo = true; /* los escuchadores del diálogo se ponen una sola vez: el diálogo se reutiliza */
    d.addEventListener('click', (e) => {
      const hm = $('#bus-home', d), inp = $('#bus-q', d);
      const t = e.target.closest('[data-tab]'); if (t) { pestBus = t.dataset.tab; hm.innerHTML = pintarInicioBus(); $('[data-tab="' + pestBus + '"]', hm)?.focus(); return; }
      const q = e.target.closest('[data-q]'); if (q) { inp.value = q.dataset.q; inp.dispatchEvent(new Event('input')); inp.focus(); }
    });
    d.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const l = $$('#bus-res a, #bus-home a.sk-c', d); const k = l.indexOf(document.activeElement); if (k < 0) return;
      e.preventDefault(); const n = e.key === 'ArrowDown' ? Math.min(l.length - 1, k + 1) : k - 1; if (n < 0) $('#bus-q', d).focus(); else l[n].focus();
    });
  }
  i.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); d.close(); return; } if (e.key === 'ArrowDown') { const a = $('#bus-res a, #bus-home a.sk-c', d); if (a) { e.preventDefault(); a.focus(); } } });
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
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.shiftKey && !e.altKey) { e.preventDefault(); if (!$('#bus-q')?.offsetParent) abrirBusqueda(); } });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-g]'); const pu = e.target.closest('a[data-puente]');
    if (pu && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); e.stopPropagation(); irPuente(pu); return; }
    if (!g) return; const k = g.dataset.g;
    if (k === 'ayuda') { abrirAyuda('inicio', g.dataset.origen || 'dock'); }
    else if (k === 'chat') { abrirAyuda('chat', g.dataset.origen || 'menu'); }
    else if (k === 'ayuda-vista') { const d = $('#ayuda'); if (d && d._pintar) { d._pintar(g.dataset.v); if (g.dataset.v !== 'chat') { const t = $('.gp-t', d); t.tabIndex = -1; t.focus(); } } }
    else if (k === 'canal') simular(g.dataset.canal, g.closest('.dock') ? 'dock' : g.closest('#ayuda') ? 'ayuda' : g.closest('.contacto-g') ? 'contacto' : 'otro');
    else if (k === 'cerrar') { const d = g.closest('dialog'); if (d) d.close(); }
    else if (k === 'buscar' || k === 'tab-buscar') abrirBusqueda();
    else if (k === 'tab-viaje') import('./mi-viaje.js').then((m) => m.abrirMiViaje(g));
    else if (k === 'indice') abrirIndiceDemo();
    else if (k === 'dock-mas') { const b = $('#dk-mas'), p = $('#dk-panel'); const ab = p.hidden; p.hidden = !ab; b.setAttribute('aria-expanded', String(ab)); }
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
  /* UX-03: los bloques por debajo de la primera pantalla nacen con opacidad 0 hasta que se hace scroll; una captura de página entera o una revisión sin desplazarse los ve vacíos. ?animacion=0 y la impresión los muestran todos. */
  if (!window.__rvPrint) { window.__rvPrint = true; window.addEventListener('beforeprint', () => document.documentElement.classList.remove('rv-on')); }
  if (!('IntersectionObserver' in window) || sinMov.matches || /[?&]animacion=0(&|$)/.test(location.search)) { d.classList.remove('rv-on'); return; }
  if (io) io.disconnect();
  io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('vis'); io.unobserve(x.target); } }), { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  $$(SEL_REV).forEach((n) => { if (n.closest('.hero') || n.closest('[hidden]') || n.tagName === 'SCRIPT') return; n.classList.add('rv'); if (n.offsetHeight > innerHeight * 1.2) { n.classList.add('vis'); return; } io.observe(n); });
  d.classList.add('rv-on');
}
