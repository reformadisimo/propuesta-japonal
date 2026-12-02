import { FILTROS, ORDEN_FILTROS, RUTAS, OPCIONES_CONFIGURADOR, INCLUIDO, NO_INCLUIDO, EXPERIENCIAS, FAQ_FICHA, FAQ_HOME, FAQ_EXPLORADOR, FAQ_PROCESO, FAQ_SOLICITUD, PASOS_PROCESO, FORMATO_EUR, VERIFICADO } from './data.js';
import { art, artV, icono } from './art.js';
if (/[?&]qa=1/.test(location.search)) document.documentElement.classList.add('qa');
import { ctx } from './ctx.js';
import { iniciarGlobales, alPintarRuta, pintarDock, cerrarCapas, restaurarRetorno, abrirBusqueda, CANALES, ic } from './globales.js';

import './dlg-x.js';
import { aplicarSeo } from './seo.js';
import { selloH1 } from './sello-h1.js';
import { cierreContacto } from './cierre-contacto.js';
const SELLOS = { 'descubre-tu-viaje': '夢', 'encuentra-tu-ruta': '道', 'experiencias-japon': '験', 'como-moverte-por-japon': '車', 'disenad-vuestro-viaje': '旅', 'opiniones': '声', 'como-trabajamos': '人', 'sobre-nosotros': '人', 'japon-viajes': '旅', 'seleccion/tokio-a-tu-gusto': '東' };
import './aparece-jp.js';
import './efectos-jp.js';
import './vidilla-jp.js';
import './vidilla-paneles.js';
import './tarjetas-video.js';
import { homeJapones, homeJaponesPost, signoHero } from './home-japones.js';
import { BASE, esc, href, $, $$, REGISTRO, log , numJp, kjCiudad, kjExp } from './util.js';
export { BASE, esc, href, $, $$, REGISTRO, log };

/* ---------- Cabecera, menús y pie ---------- */
const NAV0 = [
  { t: 'Viajes', h: 'japon-viajes/', cols: [
      ['Viajes clásicos', [['Esencias de Japón', 'japon-viajes/esencias-de-japon/', '10 días: Osaka, Kioto y Tokio'], ['Japón imprescindible', 'viaje-a-japon-de-12-dias/', '12 días, con noche en ryokan'], ['Japón al completo', 'japon-viajes/japon-al-completo/', '15 días para un primer Japón'], ['Japón por los Alpes', 'japon-viajes/japon-al-completo/?variante=alpes', '15 días, con naturaleza']]],
      ['Según quién viaja', [['Luna de miel', 'luna-de-miel-en-japon/', 'A vuestro ritmo'], ['Japón en familia', 'japon-viajes/familia/', 'Rutas pensadas para quienes viajáis']]],
      ['Te ayudamos a decidir', [['Encuentra tu ruta', 'encuentra-tu-ruta/', 'Dos opciones para decidir'], ['Descubre tu Japón en 60 segundos', 'descubre-tu-viaje/', 'Seis preguntas y dos rutas'], ['Así preparamos tu viaje', 'asi-preparamos-tu-viaje/', 'Una muestra paso a paso'], ['Diseña tu viaje', 'disenad-vuestro-viaje/', 'Cuéntanos tu idea']]],
    ], verTodo: ['Ver todos los viajes', 'japon-viajes/'] },
  { t: 'Experiencias', h: 'experiencias-japon/', sub: [['Todas las experiencias', 'experiencias-japon/', 'Actividades que se añaden a tu ruta'], ['Alquiler de kimono', 'experiencias-japon/alquiler-kimono/', 'Con sesión de fotos'], ['Ceremonia del té en Kioto', 'experiencias-japon/ceremonia-te-kioto/', 'Armonía y tranquilidad'], ['Experiencia samurái', 'experiencias-japon/samurai/', 'Katana, té y zen'], ['Entrenamiento de sumo', 'experiencias-japon/entrenamiento-sumo/', 'En un establo de Tokio'], ['Taller de kintsugi', 'experiencias-japon/taller-kintsugi/', 'Tokio y Kioto'], ['Buceo en Okinawa', 'experiencias-japon/buceo-okinawa/', 'Con tortugas marinas'], ['Esquiar en Japón', 'experiencias-japon/esquiar/', 'Todos los niveles'], ['Excursión al monte Fuji', 'experiencias-japon/excursion-monte-fuji/', 'Cinco Lagos o cima'], ['Dormir en un templo budista', 'experiencias-japon/dormir-templo-budista/', 'Shukubō'], ['Kyūdō, tiro con arco', 'experiencias-japon/kyudo-tiro-con-arco/', 'En Tokio'], ['Parques de atracciones', 'experiencias-japon/parques-atracciones-tematicos/', 'Diez parques']] },
  { t: 'Cuaderno y guías', h: 'viajar-a-japon/', sub: [['Cuaderno de viaje', 'blog-viajes-japon/', 'El blog de Japonal: todos los artículos'], ['Todas las guías', 'viajar-a-japon/', 'Por tema: ciudades, rutas, comer, cuándo ir'], ['Qué ver en Tokio', 'l/que-ver-en-tokio/', 'Barrios sin cruzar la ciudad'], ['Comer en Japón', 'l/comer-en-japon/', 'Zonas, presupuesto y reservas'], ['Cuándo viajar', 'viajar-a-japon/cuando-viajar-a-japon/', 'Elegir época'], ['Tokio, a tu gusto', 'seleccion/tokio-a-tu-gusto/', 'Mapa para elegir barrio'], ['Japonés y costumbres', 'japones-y-costumbres/', 'Frases, carteles, costumbres y práctica'], ['Cómo moverte por Japón', 'como-moverte-por-japon/', 'Tarjeta IC, tren, bus, taxi y Shinkansen'], ['Teléfonos útiles en Japón', 'telefonos-utiles-japon/', 'Urgencias, llamar a España y WhatsApp'], ['Preguntas frecuentes', 'viajar-a-japon/preguntas-frecuentes/', 'Dudas habituales con respuesta corta'], ['Idioma en Japón', 'viajar-a-japon/que-idioma-se-habla-en-japon/', 'Se puede viajar sin saber japonés'], ['Dinero en Japón', 'viajar-a-japon/dinero-japon/', 'Efectivo, tarjeta y cajeros'], ['Frases en japonés', 'frases-en-japones/', 'Vocabulario básico por situaciones']] },
  { t: 'Descubre Japón', h: 'descubre-japon/', sub: [['Descubre Japón', 'descubre-japon/', 'Diez experiencias interactivas'], ['Japón en el bolsillo', 'japon-en-el-bolsillo/', 'Quince problemas y su herramienta'], ['Cuántos días en una ciudad', 'planificador-ciudad/', 'Tokio, Kioto y Osaka'], ['Qué época encaja contigo', 'comparador-estacional/', 'Comparador estacional'], ['Dónde comer', 'explorador-comida/', 'Por barrio y según lo que te apetece'], ['Japón a la carta', 'gastronomia-japon/', 'Platos, restaurantes y cómo pedir'], ['Qué excursión te compensa', 'revisor-excursion/', 'Desde Tokio, Kioto y Osaka'], ['En qué zona de Tokio dormir', 'orientador-zona/tokio/', 'Con fuentes oficiales'], ['Del aeropuerto a tu zona', 'orientador-traslado/narita/', 'Narita y Haneda']] },
  { t: 'Opiniones', h: 'opiniones/' },
  { t: 'Sobre nosotros', h: 'sobre-nosotros/', sub: [['Quiénes somos', 'sobre-nosotros/', 'El equipo y lo que lo guía'], ['Cómo trabajamos', 'sobre-nosotros/#como-trabajamos', 'De tu idea a la ruta, paso a paso'], ['Conoce al equipo', 'sobre-nosotros/#equipo', 'Las personas detrás de tu viaje']] },
];
const NAV = NAV0.map((n) => n.cols ? { ...n, sub: [[n.verTodo[0], n.verTodo[1], 'Compara duración y estilo'], ...n.cols.flatMap((c) => c[1])] } : n);
const LOGO = (c = '') => `<img class="${c}" src="${href('assets/img/logo-560.webp')}" width="280" height="81" alt="Japonal">`;

function pintarShell() {
  $('#shell').innerHTML = `
  <header class="cab" id="cab"><div class="w">
    <a class="marca" href="${href()}" aria-label="Japonal, ir a la portada">${LOGO()}</a>
    <nav class="nav" aria-label="Principal"><ul>
      ${NAV.map((n, i) => n.sub ? `<li class="par-li"><div class="par"><a class="nl" href="${href(n.h)}" data-r="${n.h}">${n.t}</a><button type="button" class="sub-btn" aria-expanded="false" aria-controls="sub-${i}" aria-label="Mostrar opciones de ${n.t}">${icono('chevron')}</button></div>
        <div class="sub${n.cols ? ' mega' : ''}" id="sub-${i}" hidden>${n.cols ? `<div class="mega-g">${n.cols.map(([ct, l]) => `<div class="mega-c"><p class="mega-h">${ct}</p>${l.map(([t, h, d]) => `<a href="${href(h)}">${t}<small>${d}</small></a>`).join('')}</div>`).join('')}</div><a class="mega-todo" href="${href(n.verTodo[1])}">${n.verTodo[0]} →</a>` : n.sub.map(([t, h, d]) => `<a href="${href(h)}">${t}<small>${d}</small></a>`).join('')}</div></li>`
        : `<li><a class="nl" href="${href(n.h)}" data-r="${n.h}">${n.t}</a></li>`).join('')}
      <li><a class="btn cab-cta" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a></li>
    </ul></nav>
    <button type="button" class="aa-btn" id="aa-btn" aria-haspopup="dialog" aria-label="Ajustes de lectura: tamaño del texto"><span aria-hidden="true">Aa</span></button>
    <button type="button" class="busca" data-g="buscar" aria-haspopup="dialog">${ic('buscar', 20)}<span>Buscar</span></button>
    <button type="button" class="burger" id="burger" aria-haspopup="dialog" aria-controls="mpanel" aria-expanded="false">${icono('menu')}<span>Menú</span></button>
  </div></header>
  <div class="mpanel" id="mpanel" role="dialog" aria-modal="true" aria-label="Menú principal" hidden>
    <div class="mcab">${LOGO()}<button type="button" class="cierra" id="mcierra">${icono('cierra')}<span>Cerrar</span></button></div>
    <div class="cuerpo"><ul class="m-cards">
      <li><a class="mc c1" href="${href('disenad-vuestro-viaje/')}">${ic('ruta', 26)}<b>Diseña tu viaje</b><small>Cuéntanos tu idea</small></a></li>
      <li><a class="mc c2" href="${href('encuentra-tu-ruta/')}">${ic('brujula', 26)}<b>Encuentra tu ruta</b><small>Compara dos caminos</small></a></li>
      <li><a class="mc c3" href="${href('viajar-a-japon/')}">${ic('pagina', 26)}<b>Blog y guías</b><small>Guías para tu viaje</small></a></li>
      <li><button type="button" class="mc c4" data-g="chat" data-origen="menu-movil">${ic('chat', 26)}<b>Chat</b><small>Pregunta a la IA</small></button></li>
    </ul><p class="m-mv"><button type="button" class="link-btn" data-g="tab-viaje" aria-haspopup="dialog">${ic('corazon', 20)}<span>Mi viaje: ideas y rutas guardadas</span></button></p><p class="m-sep">Menú</p><nav aria-label="Principal (móvil)"><ul>
      ${NAV.map((n) => `<li><a href="${href(n.h)}">${n.t}</a>${n.sub ? `<ul>${n.sub.map(([t, h]) => `<li><a href="${href(h)}">${t}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}
    </ul></nav><button type="button" class="btn m-busca" data-g="buscar">${ic('buscar', 20)}<span>Buscar en la web</span></button><p class="m-sep">Demo</p><p class="m-demo peq"><a data-puente="1" href="${href(CANALES.propuestaUrl)}">Ver propuesta de Casiopea</a> · <button type="button" class="link-btn" data-g="indice">Índice de la demo</button></p><p class="m-contacto peq"><a href="tel:${CANALES.tel}" data-g="canal" data-canal="telefono">Llamar: ${CANALES.telefono}</a></p></div>
  </div>
  <main id="main" tabindex="-1"></main>
  <div class="barra-movil" id="barra-movil" hidden></div>
  <footer class="pie-sitio" id="pie"><div class="w"><div class="cols">
    <div>${LOGO()}<p class="peq" style="margin-top:12px">Viajes a Japón a medida, siempre acompañados.</p><p class="peq pie-contacto"><button type="button" class="link-btn" data-g="canal" data-canal="telefono">${CANALES.telefono}</button><br><button type="button" class="link-btn" data-g="canal" data-canal="correo">${CANALES.correo}</button><br>L-J 09-14 y 17-20 · V 09-14 (hora de Madrid)</p><p class="peq">Demo de rediseño de Casiopea 360. Precios y condiciones: referencias públicas de Japonal verificadas el ${VERIFICADO}; se revalidan antes de publicar.</p></div>
    <div><h2>Viajes</h2><ul><li><a href="${href('japon-viajes/')}">Explora las rutas</a></li><li><a href="${href('luna-de-miel-en-japon/')}">Luna de miel</a></li><li><a href="${href('japon-viajes/familia/')}">En familia</a></li><li><a href="${href('encuentra-tu-ruta/')}">Encuentra tu ruta</a></li></ul></div>
    <div><h2>Japonal</h2><ul><li><a href="${href('sobre-nosotros/')}">Sobre nosotros</a></li><li><a href="${href('sobre-nosotros/#como-trabajamos')}">Cómo trabajamos</a></li><li><a href="${href('opiniones/')}">Opiniones</a></li><li><a href="${href('viajar-a-japon/')}">Blog y guías: guías de Japón</a></li><li><a href="${href('blog-viajes-japon/')}">Cuaderno de viaje</a></li><li><a href="${href('guia-de-japon/')}">Tu Kit Japonal (guía y app)</a></li><li><a href="${href('viajar-a-japon/preguntas-frecuentes/')}">Preguntas frecuentes</a></li><li><a href="${href('financiacion-viajes-japonal/')}">Financia tu viaje</a></li><li><a href="${href('viajes-a-japon-desde-mexico/')}">Viajes a Japón desde México</a></li><li><a href="${href('trabaja-con-japonal/')}">Trabaja con nosotros</a></li><li><a href="${href('contacto/')}">Contacto</a></li></ul></div>
    <div><h2>Legal y demo</h2><ul><li><a href="${href('privacidad/')}">Política de privacidad</a></li><li><a href="${href('aviso-legal/')}">Aviso legal</a></li><li><a href="${href('condiciones/')}">Condiciones generales</a></li><li><a href="${href('cookies/')}">Cookies</a></li><li><a href="${href('redes/')}">Redes sociales (propuesta)</a></li><li><a data-puente="1" href="${href(CANALES.propuestaUrl)}">Ver propuesta de Casiopea</a></li><li><button type="button" class="link-btn" data-g="indice">Índice de la demo</button></li><li><a href="${href('demo/')}">Acerca de esta demo</a></li><li><button type="button" class="link-btn" id="ver-registro" style="color:#F5EEE4">Registro local de la demo</button></li></ul></div>
  </div><div class="pie-hermanas"><h2>También viajamos a</h2><div class="pie-hermanas-l"><a href="https://www.acorea.com/" target="_blank" rel="noopener" aria-label="A Corea (se abre en una pestaña nueva)"><img src="${new URL('../img/acorea.svg', import.meta.url).href}" alt="A Corea" width="244" height="38"></a><a href="https://www.chinalia.com/" target="_blank" rel="noopener" aria-label="Chinalia (se abre en una pestaña nueva)"><img src="${new URL('../img/chinalia.svg', import.meta.url).href}" alt="Chinalia" width="304" height="38"></a></div></div></div></footer>
  <dialog class="reg" id="dlg-reg" aria-labelledby="dlg-reg-t"><h2 id="dlg-reg-t" style="font-size:22px">Registro local de la demo</h2><p class="peq suave">Solo identificadores y valores enumerados, en memoria. Nada se envía a ningún sitio y se borra al recargar.</p><pre id="reg-pre"></pre><button type="button" class="btn sec2" id="dlg-reg-c">Cerrar</button></dialog>`;
}

const mq = window.matchMedia('(min-width: 1000px)');
let ultimoDisparador = null;

function cerrarSub(foco = false) {
  $$('.sub-btn').forEach((b) => { if (b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls')).hidden = true; if (foco) b.focus(); } });
}
function abrirMovil() {
  const p = $('#mpanel'); ultimoDisparador = $('#burger');
  p.hidden = false; $('#burger').setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('lock');
  ['#cab', '#main', '#pie', '#barra-movil', '#demo-banner'].forEach((s) => { const e = $(s); if (e) e.inert = true; });
  $('#mcierra').focus();
}
export function cerrarMovil({ foco = true } = {}) {
  const p = $('#mpanel'); if (!p || p.hidden) { document.documentElement.classList.remove('lock'); return; }
  p.hidden = true; $('#burger').setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('lock');
  ['#cab', '#main', '#pie', '#barra-movil', '#demo-banner'].forEach((s) => { const e = $(s); if (e) e.inert = false; });
  if (foco && ultimoDisparador) ultimoDisparador.focus();
}
export function limpiarOverlays() { cerrarSub(); cerrarMovil({ foco: false }); cerrarCapas(); document.documentElement.classList.remove('lock'); document.body.style.overflow = ''; }

function ligarMenus() {
  $('#burger').addEventListener('click', abrirMovil);
  $('#mcierra').addEventListener('click', () => cerrarMovil());
  $$('.sub-btn').forEach((b) => b.addEventListener('click', () => {
    const abierto = b.getAttribute('aria-expanded') === 'true'; cerrarSub();
    if (!abierto) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).hidden = false; }
  }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#mpanel').hidden) { e.preventDefault(); cerrarMovil(); return; }
      if ($$('.sub-btn').some((b) => b.getAttribute('aria-expanded') === 'true')) { cerrarSub(true); }
    }
    if (e.key === 'Tab' && !$('#mpanel').hidden) { /* trampa de foco dentro del panel */
      const f = $$('a[href],button:not([disabled])', $('#mpanel')).filter((x) => x.offsetParent !== null);
      if (!f.length) return; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.par-li')) cerrarSub(); });
  document.addEventListener('focusin', (e) => { if (!e.target.closest('.par-li')) cerrarSub(); });
  mq.addEventListener('change', () => { limpiarOverlays(); actualizarBarra(); });
  /* El menú completo aparece a partir de 1.340 px (UX-01): si se cruza con el panel móvil abierto, se cierra para no dejar el bloqueo de scroll. */
  window.matchMedia('(min-width: 1340px)').addEventListener('change', (e) => { const p = $('#mpanel'); if (e.matches && p && !p.hidden) cerrarMovil(); });
  window.addEventListener('pagehide', limpiarOverlays);
  $('#ver-registro').addEventListener('click', () => { $('#reg-pre').textContent = REGISTRO.length ? REGISTRO.map((r) => JSON.stringify(r)).join('\n') : '(sin eventos todavía)'; $('#dlg-reg').showModal(); });
  $('#dlg-reg-c').addEventListener('click', () => $('#dlg-reg').close());
}

/* ---------- Router ---------- */
const TITULOS = {
  '': 'Viajes a Japón a medida | Japonal', 'japon-viajes': 'Rutas por Japón: encuentra tu forma de viajar | Japonal',
  'como-trabajamos': 'Sobre nosotros y cómo trabajamos: el equipo de Japonal | Japonal', 'sobre-nosotros': 'Sobre nosotros: las personas que preparan tu viaje a Japón | Japonal', 'disenad-vuestro-viaje': 'Diseña tu viaje a Japón | Japonal',
  'asi-preparamos-tu-viaje': 'Así daríamos forma a tu viaje a Japón | Japonal',
  'descubre-tu-viaje': 'Descubre tu Japón en 60 segundos | Japonal',
  'encuentra-tu-ruta': 'Encuentra tu ruta: dos formas de imaginar tu Japón | Japonal',
};
/* Carga por ruta: los módulos de cada vista se descargan cuando se necesitan (la portada solo trae lo imprescindible). */
const M = {};
const MOD = { aux: () => import('./aux.js'), muestra: () => import('./muestra.js'), guias: () => import('./guias.js'), redes: () => import('./redes.js'), form: () => import('./form.js'), config: () => import('./config.js'), test: () => import('./test-viaje.js') };
const mod = async (n) => M[n] || (M[n] = await MOD[n]());
let tokenPintar = 0;
const tarjetaMuestra = (h) => M.muestra.tarjetaMuestra(h);
export function rutaActual() { let p = location.pathname; if (p.startsWith(BASE)) p = p.slice(BASE.length); return p.replace(/^\/+|\/+$/g, ''); }
export function irA(url, { reemplazar = false, restaurar = false } = {}) {
  if (!restaurar) { history.replaceState({ y: window.scrollY }, ''); history[reemplazar ? 'replaceState' : 'pushState']({ y: 0 }, '', url); }
  pintarRuta({ restaurar });
}

function filtrosDeUrl() {
  const q = new URLSearchParams(location.search); const f = {};
  ORDEN_FILTROS.forEach((k) => {
    const validos = FILTROS[k].opciones.map((o) => o[0]);
    const vals = (q.get(k) || '').split(',').filter((v) => validos.includes(v));
    f[k] = validos.filter((v) => vals.includes(v)); // orden estable, sin duplicados
  });
  return f;
}
function urlDeFiltros(f) {
  const q = new URLSearchParams(); ORDEN_FILTROS.forEach((k) => { if (f[k].length) q.set(k, f[k].join(',')); });
  const s = q.toString(); return href('japon-viajes/') + (s ? '?' + s : '');
}
function filtrar(f) {
  return RUTAS.filter((r) => (!f.dur.length || f.dur.includes(r.durKey)) && (!f.tipo.length || r.tipos.some((t) => f.tipo.includes(t))) && (!f.int.length || r.ints.some((t) => f.int.includes(t))));
}

const acordeon = (items, id) => `<div class="acc">${items.map(([q, a], i) => `<h3><button type="button" aria-expanded="false" aria-controls="${id}-${i}" id="${id}-b${i}">${esc(q)}${icono('chevron')}</button></h3><div class="pan" id="${id}-${i}" role="region" aria-labelledby="${id}-b${i}" hidden><p>${esc(a)}</p></div>`).join('')}</div>`;
function ligarAcordeones(r = document) {
  $$('.acc button', r).forEach((b) => { if (b.dataset.acc) return; b.dataset.acc = '1'; b.addEventListener('click', () => { const a = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!a)); $('#' + b.getAttribute('aria-controls')).hidden = a; }); });
}
const precio = (r) => r.desde ? `<div class="precio">Desde ${FORMATO_EUR(r.desde)}<small>por persona, con vuelos</small></div>` : `<div class="precio">Consultar</div>`;
const ITEM = (t) => `<li>${icono('check')}<span>${t}</span></li>`;

/* ---------- Vistas ---------- */
function vistaHome() {
  return `
  <section class="hero hero-foto">
    <video class="hero-video" id="hv" muted loop playsinline preload="none" poster="${BASE}assets/img/f/fuji-chureito${innerWidth < 760 ? '-640' : ''}.webp" aria-hidden="true" tabindex="-1"><source src="${BASE}assets/img/f/hero.mp4" type="video/mp4"></video>
    <div class="hero-vel"></div>
    <div class="w hero-txt">
      <p class="ante">Viajes a Japón a medida</p>
      <h1>Tu Japón, a tu manera.</h1>
      <p class="lead">Diseñamos tu ruta contigo. Viajas a tu ritmo, con un equipo en español a tu lado, antes y durante el viaje.</p>
      <p class="precio-hero"><strong>Desde 3.000 € por persona</strong><span>Con vuelos · precio orientativo</span></p>
      <div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a><a class="btn ghost" href="${href('asi-preparamos-tu-viaje/')}">Así preparamos tu viaje</a><a class="btn ghost" href="${href('videollamada/')}">Reservar videollamada gratis</a></div>
      ${signoHero()}
      <p class="peq hero-nota" style="margin:0;opacity:.85">El importe final depende de las fechas, los alojamientos y los servicios de tu propuesta.</p>
      <p class="credito">Imagen de archivo, no es de Japonal.</p>
    </div>
    <div class="miy-hero"><img src="${BASE}assets/img/miyako/cuerpo.webp" width="395" height="433" alt="Miyako, la especialista de Japonal, saludando con un guiño" loading="eager"></div>
  </section>
  <section class="momento" aria-labelledby="mom-t"><div class="w"><h2 id="mom-t">¿En qué momento estás?</h2><div class="mom-g"><a class="mom" href="${href('descubre-tu-viaje/')}"><strong>Voy a viajar</strong><span>Test, rutas y guías.</span></a><a class="mom" href="${href('japon-en-el-bolsillo/')}"><strong>Ya estoy en Japón</strong><span>Comer, moverte y pedir ayuda.</span></a></div></div></section>
  <div class="franja"><div class="w"><ul><li>${icono('ruta')}Ruta a medida</li><li>${icono('kit')}Kit de viaje</li><li>${icono('tokio')}Equipo en Tokio</li></ul></div></div>
  <div id="home-resto" style="min-height:1400px"></div>`;
}

function vistaHomeResto(tk) {
  return `
  <section class="s" id="videollamada" style="padding:clamp(28px,5vw,56px) 16px"><style>.vcl{background:#fff;border:1px solid #e3d5c3;border-radius:22px;padding:clamp(20px,3.4vw,34px);display:grid;gap:18px;grid-template-columns:1fr;align-items:center;box-shadow:0 14px 36px -22px rgba(26,43,50,.35);font-family:inherit;color:#1a2b32;max-width:1040px;margin:0 auto;text-align:left}@media(min-width:760px){.vcl{grid-template-columns:auto 1fr}}.vcl-f{display:flex}.vcl-f img{width:64px;height:64px;border-radius:50%;object-fit:cover;border:3px solid #fff;margin-left:-14px;box-shadow:0 4px 12px -4px rgba(0,0,0,.3)}.vcl-f img:first-child{margin-left:0}.vcl small.k{display:block;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:12px;color:#a73a29;margin:0 0 6px}.vcl h2{font-size:clamp(22px,3vw,30px);line-height:1.15;margin:0 0 8px}.vcl p{margin:0 0 12px;line-height:1.5;color:#4b5a61}.vcl ul{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0 0 16px;padding:0}.vcl li{background:#f6efe6;border-radius:999px;padding:5px 12px;font-size:14px;font-weight:600;color:#1a2b32}.vcl a.vcl-b{display:inline-block;background:#a73a29;color:#fff;font-weight:700;border-radius:999px;padding:13px 24px;text-decoration:none}.vcl{position:relative;overflow:hidden;background:linear-gradient(135deg,#fffdf9 55%,#f7ece0)!important;border-left:6px solid #a73a29!important}.vcl::before{content:"話";position:absolute;right:-6px;top:-34px;font-size:190px;line-height:1;color:#a73a29;opacity:.07;font-family:"Noto Serif JP","Yu Mincho",serif;pointer-events:none}.vcl::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:repeating-linear-gradient(90deg,#a73a29 0 14px,transparent 14px 22px);opacity:.25}.vcl>*{position:relative;z-index:1}.vcl small.k{display:flex!important;align-items:center;gap:10px}.vcl small.k::before{content:"話";display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:6px;background:#a73a29;color:#fff;font-size:17px;letter-spacing:0;font-family:"Noto Serif JP","Yu Mincho",serif;transform:rotate(-4deg);box-shadow:0 2px 6px -2px rgba(167,58,41,.6)}.vcl a.vcl-b::after{content:" →"}.vcl a.vcl-b:hover{background:#852e21}.vcl .vcl-n{font-size:13px;margin:10px 0 0;color:#6b777d}</style><div class="vcl"><div class="vcl-f" aria-hidden="true"><img src="${BASE}assets/img/equipo-difuminado/alba-puig.webp" alt="" width="64" height="64" loading="lazy"><img src="${BASE}assets/img/equipo-difuminado/jaume-capilla.webp" alt="" width="64" height="64" loading="lazy"><img src="${BASE}assets/img/equipo-difuminado/carla-diaz.webp" alt="" width="64" height="64" loading="lazy"><img src="${BASE}assets/img/equipo-difuminado/roberto-landete.webp" alt="" width="64" height="64" loading="lazy"></div><div><small class="k">Prefiero hablarlo</small><h2>Reserva media hora con un especialista en Japón.</h2><p>Cuéntale tu idea a una persona: eliges con quién, un día y una hora, y recibes el enlace por correo.</p><ul><li>30 minutos</li><li>Gratis y sin compromiso</li><li>Desde el móvil</li></ul><a class="vcl-b" href="${BASE}videollamada/?desde=configurador">Reservar mi videollamada</a><p class="vcl-n">Demostración de la propuesta: no crea citas ni envía correos.</p></div></div></section>
  <section class="sec alt" id="video"><div class="w dos vid-dos">
    <div><p class="ante">Así es viajar con Japonal</p><h2>Tu viaje, hecho a tu medida.</h2><p class="lead">Cultura, sabores y sorpresas, con tu ruta diseñada contigo y un equipo a tu lado. Míralo en menos de medio minuto.</p>
      <p><a class="btn sec2" href="${href('japon-viajes/')}">Explora las rutas</a></p>
      <p class="peq suave">Vídeo de demostración de Casiopea 360 con imágenes de archivo, que no son de Japonal, y música provisional. Pendiente de la voz y del material propio de Japonal.</p></div>
    <div class="vid">
      <video class="v-v" controls playsinline preload="none" ${innerWidth < 760 ? 'poster="' + BASE + 'assets/video/poster-vertical.webp?v=2"' : ''} aria-label="Vídeo de 23 segundos: así es viajar a Japón con Japonal"><source src="${BASE}assets/video/japonal-vertical.mp4?v=2" type="video/mp4"></video>
      <video class="v-h" controls playsinline preload="none" ${innerWidth >= 760 ? 'poster="' + BASE + 'assets/video/poster-horizontal.webp?v=2"' : ''} aria-label="Vídeo de 23 segundos: así es viajar a Japón con Japonal"><source src="${BASE}assets/video/japonal-horizontal.mp4?v=2" type="video/mp4"></video>
      <div class="vsg" aria-hidden="true"><span class="sg g1" lang="ja">旅</span><span class="sg g2" lang="ja">桜</span><span class="sg g3" lang="ja">夢</span><span class="sg g4" lang="ja">日本</span><i class="pt" style="--x:8%;--d:0s;--t:9s;--s:11px"></i><i class="pt" style="--x:22%;--d:3s;--t:11s;--s:9px"></i><i class="pt" style="--x:36%;--d:6s;--t:10s;--s:12px"></i><i class="pt" style="--x:51%;--d:1.5s;--t:12s;--s:8px"></i><i class="pt" style="--x:64%;--d:4.5s;--t:9.5s;--s:11px"></i><i class="pt" style="--x:78%;--d:7.5s;--t:11.5s;--s:10px"></i><i class="pt" style="--x:90%;--d:2.5s;--t:10.5s;--s:9px"></i><i class="pt" style="--x:15%;--d:8.5s;--t:12s;--s:8px"></i></div>
    </div>
  </div></section>
  <section class="sec"><div class="w">
    <h2>¿Qué Japón te apetece vivir?</h2><p class="lead">Elige una idea de partida. Después la hacemos tuya.</p>
    <div class="rejilla" style="margin-top:24px">
      ${[['Tu primer Japón', 'Ciudades, templos y tiempo para descubrir lo que te gusta.', 'Explorar rutas', 'japon-viajes/', 'idea-primer-japon', 'El Pabellón Dorado de Kioto', 'Kinkaku-ji, en Kioto'], ['Luna de miel', 'Un viaje para compartir a vuestro ritmo.', 'Ver luna de miel', 'luna-de-miel-en-japon/', 'idea-luna-de-miel', 'Mujer en kimono en un jardín de Japón', 'una mujer en kimono'], ['Japón en familia', 'Una ruta que tenga en cuenta a quienes viajáis.', 'Ver viajes en familia', 'japon-viajes/familia/', 'idea-familia', 'Túnel de torii de Fushimi Inari, Kioto', 'los torii de Fushimi Inari']].map(([t, d, c, h, a, alt, et]) => `<article class="tarj idea idea-v"><a href="${href(h)}"><div class="img idea-media" data-mp4="${a}.mp4" data-et="${et}"><img class="art foto" src="${BASE}assets/img/f/${a}.webp" width="640" height="480" loading="lazy" decoding="async" alt="Foto de archivo: ${alt}"></div><div class="cuerpo"><h3>${t}${icono('flecha')}</h3><p class="suave" style="margin:0">${d}</p><span class="enlace">${c}</span></div></a></article>`).join('')}
    </div>
    <p style="margin-top:20px">¿Todavía no lo tienes claro? <a class="enlace" href="${href('descubre-tu-viaje/')}">Descubre tu Japón en 60 segundos</a> o <a class="enlace" href="${href('encuentra-tu-ruta/')}">encuentra tu ruta</a></p>
  </div></section>
  <section class="sec alt" id="experiencias-home"><div class="w">
    <p class="ante">Actividades para tu ruta</p><h2>Experiencias que se añaden a tu viaje.</h2><p class="lead">Kimono, ceremonia del té, sumo, kintsugi, el Fuji y más: actividades que puedes sumar a la ruta.</p>
    <div class="rejilla" style="margin-top:24px">
      ${[['Alquiler de kimono', 'Con sesión de fotos en lugares conocidos.', 'alquiler-kimono', 'kimono'], ['Excursión al monte Fuji', 'Desde los Cinco Lagos o hasta la cima.', 'excursion-monte-fuji', 'alpes'], ['Dormir en un templo budista', 'Oraciones de la mañana y comida monástica.', 'dormir-templo-budista', 'kiyomizubosque']].map(([t, d, s, f]) => `<article class="tarj"><div class="img">${artV(f)}</div><div class="cuerpo"><h3>${t}</h3><p class="suave" style="margin:0">${d}</p><div class="pie"><a class="enlace" href="${href('experiencias-japon/' + s + '/')}">Ver la experiencia<span class="sr">: ${t}</span></a></div></div></article>`).join('')}
    </div>
    <p style="margin-top:18px"><a class="btn sec2" href="${href('experiencias-japon/')}">Ver todas las experiencias</a></p>
  </div></section>
  <section class="sec" id="descubre-home"><div class="w">
    <p class="ante">Cultura y vida cotidiana</p><h2>Descubre Japón antes de viajar.</h2><p class="lead">Diez experiencias interactivas para entender cómo vive, come y celebra el país. Sin registro y sin enviar datos.</p>
    <div class="rejilla" style="margin-top:24px">
      ${[['Un día en Japón', 'Sigue las horas de un día corriente y compara tres perfiles.', 'un-dia', 'shinjuku'], ['¿Templo o santuario?', 'Aprende a distinguirlos con pistas y sin puntuación.', 'templo-santuario', 'senso'], ['Japón en 20 objetos', 'Un museo en miniatura de la vida cotidiana.', 'veinte-objetos', 'garden']].map((c) => `<article class="tarj"><div class="img">${artV(c[3])}</div><div class="cuerpo"><h3>${esc(c[0])}</h3><p class="suave" style="margin:0">${esc(c[1])}</p><div class="pie"><a class="enlace" href="${href('descubre-japon/')}#${c[2]}">Probar<span class="sr">: ${esc(c[0])}</span></a></div></div></article>`).join('')}
    </div>
    <p style="margin-top:18px"><a class="btn sec2" href="${href('descubre-japon/')}">Ver las diez experiencias</a></p>
  </div></section>
  ${homeJapones()}
  <section class="sec alt" id="lugares"><div class="w">
    <h2>Los lugares que ya sueñas pisar.</h2><p class="lead">Por aquí empieza casi todo viaje a Japón. Dinos cuáles te llaman y construimos la ruta alrededor.</p>
    <div class="lugares">
      ${[['kiyomizu', 'Kiyomizudera', 'Kioto, entre templos y arces'], ['shinjuku', 'Tokio desde las alturas', 'Shinjuku al caer la tarde'], ['izakaya', 'Callejones y izakayas', 'Cenar como en Tokio'], ['torre', 'La Torre de Tokio', 'La ciudad de noche'], ['dotonbori', 'Dotonbori', 'Osaka, luces y comida'], ['kimono', 'Kamakura', 'Jardines y templos a una hora de Tokio']].map(([k, t, d]) => `<a class="lug" href="${href('encuentra-tu-ruta/' + ({ kiyomizu: '?desde=kioto&int=cultura', izakaya: '?int=gastronomia', dotonbori: '?int=gastronomia' }[k] || ''))}">${artV(k, '')}<span><b>${t}</b><small>${d}</small></span></a>`).join('')}
    </div>
    <p class="credito">Fotos de archivo de Casiopea 360, no son de Japonal.</p>
  </div></section>
  <div id="opiniones-home" data-lz="opiniones"></div>
  <div id="blog" data-lz="blog" style="min-height:480px"></div>
  <section class="sec" id="cuando" data-sin-repetir="no"><div class="w">
    <h2>Cuándo viajar a Japón.</h2><p class="lead">Cada estación tiene su Japón. Estas son orientaciones generales; tu especialista te ayuda a elegir según lo que quieras ver.</p>
    <div class="rejilla cuatro" style="margin-top:24px">
      ${[['Primavera', 'Finales de marzo a abril', 'Cerezos en flor y temperaturas suaves. Es la época más solicitada.', 'kyoto'], ['Verano', 'Junio a agosto', 'Calor y humedad; festivales y fuegos artificiales. Junio suele traer la temporada de lluvias.', 'bamboo'], ['Otoño', 'Octubre a noviembre', 'Hojas rojas y cielos limpios. Muy buen momento para templos y montaña.', 'fuji'], ['Invierno', 'Diciembre a febrero', 'Frío seco, menos gente y aguas termales. Nieve en el norte y los Alpes.', 'onsen']].map(([t, m, d, a]) => `<article class="tarj estac"><div class="img">${art(a)}</div><div class="cuerpo"><h3>${t}</h3><p class="peq"><strong>${m}</strong></p><p class="suave">${d}</p></div></article>`).join('')}
    </div>
    <p class="peq suave" style="margin-top:14px">Orientación general, sin garantía de clima ni de floración, que cambian cada año.</p>
  </div></section>
  <section class="sec alt" id="cambio"><div class="w dos">
    <div><h2>Calcula un importe en yenes</h2><p class="lead">Para hacerte una idea de lo que cuestan las cosas allí. Puedes editar el cambio.</p></div>
    <form class="conv" id="conv" onsubmit="return false" aria-label="Calcula un importe en yenes">
      <div class="conv-f"><label for="cv-eur">Importe: <output id="cv-eur-v" class="conv-v">100 €</output></label><input id="cv-eur" class="conv-rng" type="range" min="0" max="2000" step="10" value="100" aria-describedby="cv-out"><div class="conv-esc" aria-hidden="true"><span>0 €</span><span>500 €</span><span>1.000 €</span><span>1.500 €</span><span>2.000 €</span></div></div>
      <div class="conv-f conv-tcf"><label for="cv-tc">Yenes por 1 euro</label><input id="cv-tc" type="number" inputmode="decimal" min="0" step="any" value="170"></div>
      <p class="conv-r" aria-live="polite"><span class="conv-y" aria-hidden="true">¥</span><span id="cv-out">17.000</span><span class="sr">yenes</span></p><p class="peq" id="cv-err" role="alert" style="margin:0;color:var(--accion)" hidden></p>
      <p class="peq suave" style="margin:0">Tipo de cambio de ejemplo. Puedes editarlo. El importe final depende del cambio aplicado y las comisiones.</p>
    </form>
  </div></section>
  <section class="sec alt"><div class="w">
    <h2>Libertad para explorar. Apoyo cuando lo necesitas.</h2>
    <div class="rejilla" style="margin-top:20px">
      <div class="panel pn-paso pn-1"><span class="ps-n">1</span><h3>Antes de salir</h3><p class="suave">Tu especialista ayuda a elegir la ruta y organiza los servicios de tu propuesta.</p></div>
      <div class="panel pn-paso pn-2"><span class="ps-n">2</span><h3>Todo a mano</h3><p class="suave">Itinerario, documentación y recomendaciones en la guía y en la app.</p></div>
      <div class="panel pn-paso pn-3"><span class="ps-n">3</span><h3>Ya en Japón</h3><p class="suave">Hay un equipo de apoyo durante el viaje.</p><p class="peq suave" style="margin:6px 0 0">Canal, idioma y horario: pendientes de confirmar con Japonal.</p></div>
    </div>
    </div>
    <p style="margin-top:20px"><a class="btn sec2" href="${href('como-trabajamos/')}">Así trabajamos contigo</a></p>
  </div></section>

  <section class="sec"><div class="w dos">
    <div><h2>Del primer tren a ese lugar que no quieres perderte.</h2><p class="lead">Tu viaje, bien organizado. La guía y la app reúnen la información que necesitas para seguir tu ruta y disfrutarla a tu manera.</p>
      <ul class="listado" style="margin:16px 0">${ITEM('Itinerario y documentación')}${ITEM('Mapas y recomendaciones')}${ITEM('Horarios y billetes de tu viaje')}</ul>
      <a class="btn sec2" href="${href('como-trabajamos/')}">Descubre cómo lo preparamos</a></div>
    <div class="hero-img" data-sin-repetir="no">${art('senso', 'Foto de archivo: templo Senso-ji, Asakusa')}</div>
  </div></section>
  <section class="sec alt"><div class="w dos">
    <div><h2>Personas que conocen Japón y escuchan tu idea.</h2><p class="lead">Cuéntanos qué te ilusiona, cuánto tiempo tienes y cómo te gusta viajar. Ahí empieza tu ruta.</p><p><a class="btn sec2" href="${href('sobre-nosotros/')}">Conoce Japonal</a></p></div>
    <div><h2>Empieza a ponerle forma.</h2><ul class="listado"><li><a class="enlace" href="${href('viajar-a-japon/cuando-viajar-a-japon/')}">Cuándo viajar a Japón</a></li><li><a class="enlace" href="${href('viajar-a-japon/cual-es-el-precio-de-un-viaje-a-japon/')}">Cuánto puede costar</a></li><li><a class="enlace" href="${href('viajar-a-japon/que-ver-en-japon/')}">Qué ver y hacer</a></li></ul></div>
  </div></section>
  <div data-lz="muestra"></div>
  <section class="sec"><div class="w" style="max-width:860px"><h2>Dudas habituales</h2>${acordeon(FAQ_HOME, 'fh')}</div></section>
${tk.tokioAhora()}<section class="sec alt"><div class="w" style="text-align:center"><h2>¿Cómo imaginas tu Japón?</h2><p class="lead" style="margin-inline:auto">Cuéntanos tu idea y demos forma al viaje.</p><p style="margin-top:20px"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a></p></div></section>`;
}

function tarjetaRuta(r) {
  const url = href(r.slug);
  return `<article class="tarj" data-id="${r.id}"><div class="img">${art(r.arte, 'Ilustración de ejemplo de ' + r.titulo, 'prio')}</div><div class="cuerpo">
    <h3>${esc(r.titulo)}${r.dias ? ' · ' + r.dias + ' días' : ''}</h3><p class="suave" style="margin:0">${esc(r.resumen)}</p>
    <ul class="meta"><li>${esc(r.chip)}</li>${r.dias ? `<li>${r.dias} días</li>` : '<li>Duración a tu medida</li>'}</ul>
    <div class="pie">${precio(r)}<a class="enlace" href="${url}">${r.variante ? 'Explorar la variante' : r.id === 'luna' ? 'Ver luna de miel' : 'Ver la ruta'}<span class="sr">: ${esc(r.titulo)}</span></a></div></div></article>`;
}

function chipsHtml(f) {
  return ORDEN_FILTROS.map((k) => `<fieldset data-k="${k}"><legend>${FILTROS[k].etiqueta}</legend><div class="chips">
    <label class="chip"><input type="checkbox" data-k="${k}" data-v="" ${f[k].length ? '' : 'checked'}><span>Todas</span></label>
    ${FILTROS[k].opciones.map(([v, t]) => `<label class="chip"><input type="checkbox" data-k="${k}" data-v="${v}" ${f[k].includes(v) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('');
}

function vistaExplorador() {
  return `
  <section class="sec" style="padding-bottom:24px"><div class="w">
    <p class="ante">Rutas</p><h1>Encuentra tu forma de viajar a Japón.</h1>
    <p class="lead">Empieza por los días que tienes o por lo que te apetece vivir. La ruta se adapta a ti.</p>
    <p style="margin-top:12px"><a class="btn sec2" href="${href('encuentra-tu-ruta/')}">Ayúdame a elegir</a></p>
    <button type="button" class="btn sec2 filtros-btn" id="filtros-btn" aria-expanded="false" aria-controls="filtros">Filtros</button>
    <form class="filtros cerrado" id="filtros" aria-label="Filtros de rutas" onsubmit="return false"></form>
    <div class="activos" id="activos"></div>
    <p id="cuenta" role="status" aria-live="polite" style="font-weight:700;margin:0 0 16px"></p>
    <div class="rejilla" id="lista"></div>
    <div id="vacio" class="vacio" hidden><h2 style="font-size:24px">No hay rutas con esa combinación de filtros</h2><p>Prueba con menos filtros o cuéntanos qué tienes en mente.</p><div class="acciones" style="justify-content:center"><button type="button" class="btn sec2" id="quitar">Quitar filtros</button><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseñar otra ruta</a></div></div>
  </div></section>
  <section class="sec alt"><div class="w dos">
    <div><h2>¿10, 12 o 15 días?</h2><ul class="listado"><li><span><b>10:</b> una selección de las grandes ciudades.</span></li><li><span><b>12:</b> más variedad, con Hakone en la ruta.</span></li><li><span><b>15:</b> más noches en Kioto y Tokio, o la variante de montaña.</span></li></ul><p><a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Quiero que me orientéis</a></p><p class="peq"><a class="enlace" href="${href('asi-preparamos-tu-viaje/')}">Mira cómo daríamos forma a tu viaje</a></p></div>
    <div><h2>Para comparar con claridad.</h2><p class="suave">Cada tarjeta muestra una referencia por persona con vuelos. Antes de reservar, tu propuesta detallará alojamientos, transportes, actividades y precio final. Las experiencias opcionales se presupuestan según tu selección. Las referencias parten de hoteles céntricos de categoría media; las opciones de confort y de lujo se presupuestan aparte.</p><p class="peq suave">Precio orientativo. El importe final depende de las fechas, los alojamientos y los servicios de tu propuesta.</p></div>
  </div></section>
  <section class="sec"><div class="w" style="max-width:860px"><h2>Preguntas sobre las rutas</h2>${acordeon(FAQ_EXPLORADOR, 'fe')}
    <div class="nota-fuerte"><strong>Tu viaje puede empezar con una duda.</strong><span>Si no sabes qué ruta elegir, empecemos por lo que te apetece vivir.</span><a class="btn" style="justify-self:start;margin-top:8px" href="${href('encuentra-tu-ruta/')}">Ayúdame a elegir</a></div></div></section>`;
}

let filtrosEstado = { dur: [], tipo: [], int: [] };
function pintarResultados() {
  const f = filtrosEstado; const res = filtrar(f);
  $('#lista').innerHTML = res.map(tarjetaRuta).join('') + (res.length ? `<article class="tarj ayuda"><div class="cuerpo"><h3>¿No encuentras tu ruta?</h3><p class="suave">Cuéntanos los lugares que te interesan y cómo quieres viajar.</p><div class="pie"><span></span><a class="enlace" href="${href('disenad-vuestro-viaje/')}">Diseñamos tu ruta contigo</a></div></div></article>` : '');
  $('#vacio').hidden = res.length > 0;
  $('#cuenta').textContent = res.length === 1 ? '1 ruta para explorar' : `${res.length} rutas para explorar`;
  const act = []; ORDEN_FILTROS.forEach((k) => f[k].forEach((v) => act.push([k, v, FILTROS[k].opciones.find((o) => o[0] === v)[1]])));
  $('#activos').innerHTML = act.length ? act.map(([k, v, t]) => `<span class="pill">${t}<button type="button" data-k="${k}" data-v="${v}" aria-label="Quitar filtro ${t}">${icono('cierra')}</button></span>`).join('') + `<button type="button" class="link-btn" id="limpiar">Limpiar filtros</button>` : '';
  $$('#filtros input').forEach((i) => { const k = i.dataset.k, v = i.dataset.v; i.checked = v === '' ? !f[k].length : f[k].includes(v); });
}
function aplicarFiltros(nuevo, empujar = true) {
  filtrosEstado = nuevo; const url = urlDeFiltros(nuevo);
  if (empujar && url !== location.pathname + location.search) { history.replaceState({ y: window.scrollY }, ''); history.pushState({ y: 0 }, '', url); }
  pintarResultados();
  log('explorer_filter_applied', { filtros: ORDEN_FILTROS.map((k) => k + '=' + nuevo[k].join('+')).join(';') });
}
function ligarExplorador() {
  filtrosEstado = filtrosDeUrl();
  const normal = urlDeFiltros(filtrosEstado); if (normal !== location.pathname + location.search) history.replaceState(history.state, '', normal);
  $('#filtros').innerHTML = chipsHtml(filtrosEstado); pintarResultados();
  $('#filtros').addEventListener('change', (e) => {
    const i = e.target.closest('input'); if (!i) return; const k = i.dataset.k, v = i.dataset.v; const n = { ...filtrosEstado, [k]: [...filtrosEstado[k]] };
    if (v === '') n[k] = []; else n[k] = i.checked ? [...n[k], v] : n[k].filter((x) => x !== v);
    const validos = FILTROS[k].opciones.map((o) => o[0]); n[k] = validos.filter((x) => n[k].includes(x));
    aplicarFiltros(n);
  });
  document.getElementById('activos').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'limpiar') { aplicarFiltros({ dur: [], tipo: [], int: [] }); $('#cuenta').focus?.(); return; }
    const n = { ...filtrosEstado }; n[b.dataset.k] = n[b.dataset.k].filter((x) => x !== b.dataset.v); aplicarFiltros(n);
  });
  $('#quitar').addEventListener('click', () => aplicarFiltros({ dur: [], tipo: [], int: [] }));
  const fb = $('#filtros-btn'); fb.addEventListener('click', () => { const c = $('#filtros').classList.toggle('cerrado'); fb.setAttribute('aria-expanded', String(!c)); });
  ligarAcordeones();
}

/* Mapa esquemático del recorrido a partir de datos de paradas (no se extrae de ninguna imagen). */
const KANJI = { Tokio: '東京', Kioto: '京都', Osaka: '大阪', Nara: '奈良', Hakone: '箱根', Hiroshima: '広島', Kanazawa: '金沢', Takayama: '高山', 'Shirakawa-go': '白川郷' };
function mapaRuta(etapas) {
  const W = 560, H = 230; const xs = etapas.map((e) => e.lon), ys = etapas.map((e) => e.lat); const x0 = Math.min(...xs) - 0.25, x1 = Math.max(...xs) + 0.25, y0 = Math.min(...ys) - 0.2, y1 = Math.max(...ys) + 0.2;
  const lon = (x) => 30 + (x - x0) / (x1 - x0) * (W - 60); const lat = (y) => 24 + (y1 - y) / (y1 - y0) * (H - 60);
  const off = { Osaka: [-10, 22, 'end'], Nara: [8, 24, 'start'], Kioto: [-10, -12, 'end'], Hakone: [0, 24, 'middle'], Tokio: [0, -14, 'middle'], Kanazawa: [-10, -12, 'end'], 'Shirakawa-go': [0, -14, 'middle'], Takayama: [8, -12, 'start'] };
  const pts = etapas.map((e) => [lon(e.lon), lat(e.lat), e]);
  const linea = pts.map((p) => p.slice(0, 2).join(',')).join(' ');
  const resumen = 'Recorrido esquemático, sin escala: ' + etapas.map((e) => e.ciudad).join(', ') + '.';
  return `<div class="mapa"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(resumen)}"><rect width="${W}" height="${H}" rx="10" fill="#F3EADD"/><polyline points="${linea}" fill="none" stroke="#A83A2A" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
    ${pts.map(([x, y, e]) => { const o = off[e.ciudad] || [0, -12, 'middle']; return `<circle cx="${x}" cy="${y}" r="7" fill="#A83A2A" stroke="#fff" stroke-width="2"/><text x="${x + o[0]}" y="${y + o[1]}" text-anchor="${o[2]}" font-family="Mulish,sans-serif" font-weight="700" font-size="15" fill="#2A2422">${e.ciudad}</text>${KANJI[e.ciudad] ? `<text x="${x + o[0]}" y="${y + o[1] + (o[1] > 0 ? 17 : -18)}" text-anchor="${o[2]}" font-family="'Hiragino Sans','Noto Sans JP','Yu Gothic',sans-serif" font-size="13" fill="#A83A2A" aria-hidden="true">${KANJI[e.ciudad]}</text>` : ''}`; }).join('')}</svg>
    <p class="peq suave" style="margin:8px 0 0">${esc(resumen)} Las mismas etapas están listadas arriba como texto.</p></div>`;
}

function bloqueRuta(etapas, h2, lead, pie, diario) {
  const n = (e) => (e.noches ? e.noches + (e.noches === 1 ? ' noche' : ' noches') : 'Visita sin pernoctación');
  return `<section class="sec alt ancla" id="ruta"><div class="w"><h2>${h2}</h2>
    <p class="lead">${lead}</p>
    <div class="dos" style="margin-top:20px"><div><h3>Tu ruta, ciudad a ciudad</h3>
      <div class="tabs" role="tablist" aria-label="Ciudades de la ruta">${etapas.map((e, i) => `<button role="tab" type="button" id="tab-${i}" aria-selected="${i === 0}" aria-controls="pan-${i}" tabindex="${i === 0 ? 0 : -1}">${kjCiudad(e.ciudad) ? `<span class="tb-kj" lang="ja" aria-hidden="true">${kjCiudad(e.ciudad)}</span>` : ''}${e.ciudad}</button>`).join('')}</div>
      ${etapas.map((e, i) => `<div class="etapa-panel" role="tabpanel" id="pan-${i}" aria-labelledby="tab-${i}" ${i ? 'hidden' : ''}><h4 style="margin-bottom:4px">${e.ciudad} · ${n(e)}</h4><p class="suave" style="margin:0">${esc(e.texto)}</p></div>`).join('')}
      <h3 style="margin-top:22px">Todas las etapas</h3><ol class="listado et-lista" style="padding-left:0">${etapas.map((e, i) => `<li style="--i:${i}"><em class="et-n" lang="ja" aria-hidden="true">${kjCiudad(e.ciudad) || numJp(i + 1)}</em><span><b>${e.ciudad}</b> · ${n(e).toLowerCase()}. ${esc(e.texto)}</span></li>`).join('')}</ol>
      <p class="peq suave">${pie}</p></div>
      <div>${mapaRuta(etapas)}</div></div>
    ${diario ? `<h3 style="margin-top:30px">Itinerario día a día</h3><ol class="dia-a-dia">${diario.dias.map(([d, t, x]) => `<li><span class="dd-dia">${(/^D[ií]a (\d+)$/.exec(d) && numJp(RegExp.$1)) ? `<b class="dd-jp" lang="ja" aria-hidden="true">${numJp(RegExp.$1)}日目</b>` : ''}<small>${esc(d)}</small></span><div><b>${esc(t)}</b>${x ? `<p>${esc(x)}</p>` : ''}</div></li>`).join('')}</ol><p class="peq suave">${esc(diario.nota)}</p>` : ''}</div></section>
`;
}

/* Resuelve producto + variante de la URL ANTES de pintar nada. Todas las vistas (título, resumen, etapas, mapa, precio, CTA) salen de este modelo. */
export function resolverFicha(ruta, search = location.search) {
  const v = new URLSearchParams(search).get('variante');
  const base = RUTAS.find((x) => x.id === 'completo');
  if (ruta === 'completo' && v) {
    const r = RUTAS.find((x) => x.variante === v && x.base === 'completo');
    if (!r) return { desconocida: v, r: base, base };
    return { r, base, alpes: v === 'alpes', etapas: r.etapas };
  }
  const r = RUTAS.find((x) => x.id === ruta);
  return { r, base, completa: ruta === 'completo', etapas: r.etapas || [] };
}

function vistaFicha(ruta) {
  const F = resolverFicha(ruta); const { base } = F;
  if (F.desconocida) return `<section class="sec"><div class="w" style="max-width:760px"><ol class="migas"><li><a href="${href('japon-viajes/')}">Viajes</a></li><li aria-current="page">Variante no encontrada</li></ol>
    <h1>No encontramos esa variante.</h1><p class="lead">La ruta que buscas no está entre las variantes de esta demo. No mezclamos itinerarios: puedes volver a la ruta base o explorar el catálogo.</p>
    <div class="acciones"><a class="btn" href="${href('japon-viajes/japon-al-completo/')}">Ver Japón al completo</a><a class="btn sec2" href="${href('japon-viajes/')}">Explorar las rutas</a></div></div></section>`;
  const { r, alpes, etapas } = F; const completa = F.completa || !!r.full;
  const titulo = alpes ? 'Japón por los Alpes, en 15 días.' : F.completa ? 'Tu primer Japón, en 15 días.' : r.titulo + (r.dias ? ' · ' + r.dias + ' días' : '');
  const sub = alpes ? 'Una variante de montaña de Japón al completo: Kanazawa, Shirakawa-go y Takayama entre Kioto y Tokio.'   : F.completa ? 'De Osaka a Tokio, con Nara, Kioto y una noche de ryokan en Hakone. Una ruta para hacer tuya.' : r.resumen;
  const linkRuta = href('disenad-vuestro-viaje/') + '?ruta=' + r.id;
  ctx.accion = { t: 'Adapta esta ruta a ti', h: 'disenad-vuestro-viaje/', url: linkRuta };
  const mini = `${esc(r.titulo)} · ${r.dias ? r.dias + ' días' : 'a tu medida'} · Desde ${FORMATO_EUR(r.desde)} por persona, con vuelos`;
  ctx.accion = { t: 'Adapta esta ruta', url: linkRuta, mini };
  return `
  <section class="sec" style="padding-bottom:24px"><div class="w">
    <ol class="migas"><li><a href="${href('japon-viajes/')}">Viajes</a></li><li aria-current="page">${esc(r.titulo)}</li></ol>
    <div class="ficha-top"><div>
      <p class="ante">${esc(alpes ? 'Variante · ' + base.titulo : r.titulo)}</p><h1>${esc(titulo)}</h1><p class="lead">${esc(sub)}</p>
      <div class="galeria" style="margin-top:20px"><div class="img">${art(r.arte, 'Ilustración de ejemplo de ' + r.titulo, 'prio')}</div><div class="img">${art('tokyo')}</div><div class="img">${art('jizo')}</div></div>
    </div>
    <aside class="reserva" aria-label="Resumen del viaje"><p class="ante">Tu viaje a medida</p><div class="gran">Desde ${FORMATO_EUR(r.desde)}</div><p class="suave" style="margin:2px 0">por persona, con vuelos</p>
      <ul><li>${icono('check')}${r.dias ? r.dias + ' días con vuelos' + (r.noches ? ' · ' + r.noches + ' noches en Japón' : '') : 'Duración a tu medida'}</li><li>${icono('check')}Ruta adaptable</li><li>${icono('check')}Apoyo en español</li></ul>
      <a class="btn" href="${linkRuta}">Adapta esta ruta a ti</a><p class="peq suave" style="margin:10px 0 0">Precio orientativo. El importe final depende de las fechas, los alojamientos y los servicios de tu propuesta.</p></aside></div>
    ${completa || alpes ? `<nav class="subnav" aria-label="En esta ficha"><a href="#ruta">Ruta</a><a href="#incluye">Qué incluye</a><a href="#experiencias">Experiencias</a><a href="#preguntas">Preguntas</a></nav>` : ''}
  </div></section>
  ${completa ? `
  ${bloqueRuta(etapas, 'Un recorrido, muchas formas de vivirlo.', r.full ? r.full.lead : 'La propuesta de partida tiene 12 noches en Japón. El día de salida y el regreso forman parte de los 15 días.', 'El orden y las estancias se concretan al preparar tu propuesta.', r.diario)}
  <section class="sec ancla" id="incluye"><div class="w dos"><div><h2>Qué contempla esta ruta</h2><h3 style="margin-top:12px">Incluido en la referencia publicada</h3><ul class="listado">${(r.full ? r.full.incluye : INCLUIDO).map(ITEM).join('')}</ul></div>
    <div><h3 style="margin-top:44px">No incluido salvo indicación</h3><ul class="listado no">${(r.full ? r.full.noIncluye : NO_INCLUIDO).map((t) => `<li>${icono('menos')}<span>${t}</span></li>`).join('')}</ul><p class="suave">Tu presupuesto identifica exactamente lo incluido y las condiciones de cada servicio.</p><p class="peq suave">Datos de la ficha pública verificados el ${VERIFICADO}; se revalidan servicios, póliza y condiciones antes de publicar.</p></div></div></section>
  <section class="sec alt ancla" id="experiencias"><div class="w dos"><div><h2>Haz espacio para lo que te ilusiona.</h2><p class="lead">Estas experiencias son opcionales. Se valoran y se añaden a tu propuesta según tu elección.</p>
      <ul class="listado">${(r.full ? r.full.exp : EXPERIENCIAS).map(([t, d]) => `<li class="ex-v"><b class="ex-kj" lang="ja" aria-hidden="true">${kjExp(t)}</b><span><b>${t}</b>: ${d}</span></li>`).join('')}</ul><p><a class="btn sec2" href="${linkRuta}">Cuéntanos tus ideas</a></p></div>
    ${F.completa ? `<div><h3>¿Te llama el Japón de montaña?</h3><p class="suave">La variante por los Alpes incorpora Kanazawa, Shirakawa-go y Takayama. Puedes explorar esa opción con tu especialista.</p><p><a class="btn sec2" href="${href('japon-viajes/japon-al-completo/?variante=alpes')}">Quiero explorar los Alpes</a></p>
      <h3 style="margin-top:22px">El viaje es tuyo. La preparación, compartida.</h3><p class="suave">Tu especialista prepara la ruta contigo. La guía y la app reúnen el itinerario, y el equipo de Tokio te acompaña durante el viaje.</p><p><a class="enlace" href="${href('como-trabajamos/')}">Así trabajamos</a></p></div>` : ''}</div></section>
  <section class="sec ancla" id="preguntas"><div class="w" style="max-width:860px"><h2>Preguntas sobre esta ruta</h2>${acordeon(r.full ? r.full.faq : FAQ_FICHA, 'ff')}
    <div class="nota-fuerte"><strong>Hagamos que esta ruta encaje contigo.</strong><span>Cuéntanos tus fechas y qué te gustaría cambiar.</span><a class="btn" style="justify-self:start;margin-top:8px" href="${linkRuta}">Adapta esta ruta a ti</a></div></div></section>` : alpes ? `
  ${bloqueRuta(etapas, 'Una variante de montaña.', 'La variante tiene 12 noches en Japón, dentro de los 15 días con vuelos. Shirakawa-go se visita sin pasar la noche.', 'El orden y las estancias se concretan al preparar tu propuesta. La ficha pública de esta variante solo indica paradas y noches, sin detalle día a día. <a class="enlace" href="' + href('japon-viajes/japon-al-completo/') + '">Ver la ruta base: Japón al completo</a>')}
  <section class="sec ancla" id="incluye"><div class="w"><h2>Qué incluye</h2><p class="suave">Servicios incluidos y condiciones de esta variante: <b>pendientes de validar con Japonal</b>. No se copian los de la ruta base.</p></div></section>
  <section class="sec alt ancla" id="experiencias"><div class="w"><h2>Experiencias opcionales</h2><p class="suave">Las experiencias opcionales se presupuestan según tu selección.</p></div></section>
  <section class="sec ancla" id="preguntas"><div class="w" style="max-width:860px"><h2>Preguntas</h2>${acordeon(FAQ_FICHA.slice(0, 3), 'ff')}<p style="margin-top:20px"><a class="btn" href="${linkRuta}">Adapta esta ruta a ti</a></p></div></section>` : `
  <section class="sec alt"><div class="w" style="max-width:860px"><h2>Qué sabemos de esta ruta</h2><p class="lead">${esc(r.resumen)}</p>
    <p class="suave">${r.dias ? 'La referencia pública es de ' + r.dias + ' días.' : 'Esta ruta se plantea a tu medida.'} Noches, incluidos y condiciones: <b>Consultar</b>. En la demo mostramos solo el dato público verificado; el detalle completo se incorpora al validar la ficha con Japonal.</p>
    <p><a class="btn" href="${linkRuta}">Adapta esta ruta a ti</a> <a class="enlace" style="margin-left:12px" href="${href('japon-viajes/')}">Volver a las rutas</a></p></div></section>`}`;
}

function vistaProceso() {
  return `
  <section class="hero"><div class="w"><div><p class="ante">Así viajamos contigo</p><h1>Tú imaginas el viaje. Lo preparamos contigo.</h1><p class="lead">Una conversación, una ruta que encaja y la información que necesitas para disfrutar Japón a tu ritmo.</p>
    <div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu idea</a><a class="enlace" href="#pasos">Ver el proceso</a></div></div>
    <div class="hero-img">${art('senso', 'Foto de archivo: templo Senso-ji, Asakusa')}</div></div></section>
  <section class="sec ancla" id="pasos"><div class="w"><h2>De lo que te ilusiona a lo que vas a vivir.</h2>
    <ol class="pasos">${PASOS_PROCESO.map(([e, t, d]) => `<li><div><span class="peq suave">${e}</span><strong>${t}</strong><span class="suave">${d}</span></div></li>`).join('')}</ol>
    <div class="nota-fuerte"><strong>Cada viaje tiene su ritmo.</strong><span>Si tu itinerario requiere un diseño especial, te explicaremos las condiciones antes de empezar.</span></div></div></section>
  <section class="sec alt"><div class="w"><h2>La preparación también se puede ver.</h2><p class="lead">Así se organiza la información de tu viaje.</p>
    <div class="rejilla" style="margin-top:20px"><div class="panel"><h3>Tu propuesta</h3><p class="suave">La ruta y los servicios que vais a acordar.</p></div><div class="panel"><h3>Tu Kit Japonal</h3><p class="suave">Guía y documentación para llevar contigo.</p><p style="margin:8px 0 0"><a class="enlace" href="${href('guia-de-japon/')}">Ver qué es el Kit</a></p></div><div class="panel"><h3>Tu app</h3><p class="suave">El itinerario y la información del recorrido en el móvil.</p></div></div></div></section>
  <section class="sec"><div class="w"><h2>Qué haces tú. Qué prepara Japonal.</h2>
    <div class="quien"><div><b>Tú</b><p style="margin:4px 0 10px">Nos cuentas cómo quieres viajar.</p><b>Japonal</b><p style="margin:4px 0 0">Te ayudamos a convertir la idea en una ruta.</p></div><div><b>Tú</b><p style="margin:4px 0 10px">Revisas la propuesta y decides.</p><b>Japonal</b><p style="margin:4px 0 0">Organizamos los servicios que has contratado.</p></div><div><b>Tú</b><p style="margin:4px 0 10px">Disfrutas Japón a tu ritmo.</p><b>Japonal</b><p style="margin:4px 0 0">Te acompañamos desde Tokio durante el viaje.</p></div></div></div></section>
  ${tarjetaMuestra(href)}
  <section class="sec alt"><div class="w" style="max-width:860px"><h2>Preguntas frecuentes</h2>${acordeon(FAQ_PROCESO, 'fp')}
    <div class="nota-fuerte"><strong>Empecemos por tu idea.</strong><span>No necesitas tener decidido cada detalle.</span><a class="btn" style="justify-self:start;margin-top:8px" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu viaje</a></div></div></section>`;
}

/* Equipo: nombres, cargos y fotos publicados por Japonal en japonal.com/sobre-nosotros (consultada el 30-11-2026; fotos usadas con su permiso). */
const EQUIPO = [
  ['direccion', 'Dirección y áreas corporativas', '導', [['armando-pacheco', 'Armando Pacheco', 'Fundador y CEO'], ['daniel-rey', 'Daniel Rey', 'Operaciones'], ['alex-mazzola', 'Alex Mazzola', 'Ventas'], ['miguel-susa', 'Miguel Susa', 'Finanzas'], ['natalia-fernandez', 'Natalia Fernández', 'Personas y cultura'], ['larissa-dias', 'Larissa Dias', 'SEO y crecimiento'], ['manel-garcia', 'Manel García', 'Contabilidad']]],
  ['especialistas', 'Especialistas en viajes', '旅', [['alba-puig', 'Alba Puig', 'Especialista y líder de equipo'], ['jaume-capilla', 'Jaume Capilla', 'Especialista y líder de equipo'], ['carla-diaz', 'Carla Díaz', 'Especialista en viajes'], ['roberto-landete', 'Roberto Landete', 'Especialista en viajes'], ['sandra-ramon', 'Sandra Ramón', 'Especialista en viajes'], ['pilar-rubio', 'Pilar Rubio', 'Especialista en viajes'], ['joel-almeyda', 'Joel Almeyda', 'Especialista en viajes'], ['isabel-juni', 'Isabel Juni', 'Especialista en viajes'], ['hector-murillo', 'Héctor Murillo', 'Especialista en viajes'], ['soraya-tejero', 'Soraya Tejero', 'Especialista en viajes'], ['kristina-kostyukova', 'Kristina Kostyukova', 'Especialista en viajes'], ['gabriela-montero', 'Gabriela Montero', 'Especialista en viajes'], ['julieta-mohr', 'Julieta Mohr', 'Especialista en viajes']]],
  ['reservas', 'Reservas, logística y diseño', '宿', [['alicia-maria', 'Alicia María', 'Responsable de reservas'], ['beatriz-pacheco', 'Beatriz Pacheco', 'Responsable de logística'], ['cristian-de-sokolow', 'Cristian de Sokolow', 'Reservas'], ['albany-garcia', 'Albany García', 'Reservas'], ['paula-castiello', 'Paula Castiello', 'Logística'], ['iko-verges', 'Iko Verges', 'Diseño e ilustración'], ['marta-cardona', 'Marta Cardona', 'Contenidos']]],
  ['atencion', 'Atención al viajero', '話', [['rebeca-casorran', 'Rebeca Casorrán', 'Líder de atención al viajero'], ['elena-de-andres', 'Elena De Andrés', 'Atención al viajero'], ['ivan-lopez', 'Iván López', 'Atención al viajero'], ['gemma-buigues', 'Gemma Buigues', 'Atención al viajero'], ['gemma-ariza', 'Gemma Ariza', 'Atención al viajero'], ['marta-blazquez', 'Marta Blázquez', 'Atención al viajero'], ['yuria-guerrero', 'Yuria Guerrero', 'Atención al viajero']]],
  ['japon', 'Asistencia en Japón', '東', [['veronica-madrigal', 'Verónica Madrigal', 'Líder de asistencia en Japón'], ['ander-garcia', 'Ander García', 'Asistencia en Japón'], ['paloma-priego', 'Paloma Priego', 'Asistencia en Japón']]],
];
function vistaNosotros() {
  const grupos = EQUIPO.map(([id, t, kj, ps]) => `<article class="eq-grupo" aria-labelledby="eq-${id}"><div class="eq-cab"><span class="eq-kj" aria-hidden="true">${kj}</span><h3 id="eq-${id}">${t} <small>${ps.length}</small></h3></div><ul class="eq-fila">${ps.map(([f, n, r]) => `<li class="eq-p"><img class="eq-foto" src="${BASE}assets/img/equipo/${f}.webp" alt="${esc(n)}" width="96" height="96" loading="lazy" decoding="async"><b>${esc(n)}</b><span>${esc(r)}</span></li>`).join('')}</ul></article>`).join('');
  return `
  <section class="hero"><div class="w"><div><p class="ante">Sobre nosotros</p><h1>Personas que conocen Japón, a tu lado desde la primera idea.</h1><p class="lead">Un especialista diseña el viaje contigo, el equipo de atención lo prepara y, en Japón, te acompañan por WhatsApp en español.</p>
    <div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu idea</a><a class="enlace" href="#equipo">Conoce al equipo</a></div></div>
    <div class="hero-img">${art('senso', 'Foto de archivo: templo Senso-ji, Asakusa')}</div></div></section>
  <section class="sec"><div class="w"><div class="cx-st"><div class="cx-s"><b>40 personas</b><span class="cx-l">Equipo</span><span class="cx-n">En 2024 eran 26</span></div><div class="cx-s"><b>4,8 sobre 5</b><span class="cx-l">Valoración en Google</span><span class="cx-n">Más de 500 opiniones</span></div><div class="cx-s"><b>Más de 700</b><span class="cx-l">Viajes a medida en 2025</span><span class="cx-n">Fundada en 2019</span></div></div>
    <p class="peq suave">Cifras que Japonal publica en japonal.com/sobre-nosotros (consultada el 29-11-2026). No las hemos verificado de forma independiente.</p></div></section>
  <section class="sec alt ancla" id="equipo"><div class="w"><h2>El equipo detrás de tu viaje.</h2><p class="lead">Cuarenta personas, cada una con su parte en tu viaje. Cuando preguntas, te contesta alguien que sabe de lo que habla.</p>
    <div class="eq-rejilla">${grupos}</div>
    <p class="peq suave">Nombres, cargos y fotos, tal como Japonal los publica en su web (consultada el 30-11-2026).</p></div></section>
  <section class="sec alt" id="ferias"><div class="w">
    <figure class="fr-enc"><img src="${BASE}assets/img/ferias/encuentro-anual-2026.webp" alt="El equipo de Japonal reunido en su encuentro anual de 2026" width="900" height="600" loading="lazy"><figcaption class="peq suave">Encuentro anual del equipo, 2026. Fotografía de Japonal.</figcaption></figure>
    <h2>Ferias, eventos y colaboraciones.</h2>
    <p class="lead">Nos gusta estar allí donde se habla de Japón. También colaboramos con IATI Seguros en campañas para viajeros a Japón.</p>
    <ul class="fr-g">${[['fitur-2026', 'FITUR 2026, Madrid', 'Parte del equipo de Japonal con el happi de la marca en su stand de FITUR 2026, en Madrid'], ['japan-weekend-2024', 'Japan Weekend 2024, Madrid', 'Selfi del equipo de Japonal delante del photocall de toriis en Japan Weekend Madrid'], ['b-travel-2026', 'B-Travel 2026, Barcelona', 'Equipo de Japonal en su stand de B-Travel 2026, en Barcelona'], ['fitur-2024', 'FITUR 2024, Madrid', 'Seis personas del equipo de Japonal con el happi de la marca en FITUR 2024']].map(([f, t, alt]) => `<li class="fr-i"><img src="${BASE}assets/img/ferias/${f}.webp" alt="${alt}" width="640" height="${f === 'fitur-2024' || f === 'japan-weekend-2024' ? 480 : 853}" loading="lazy"><span><b>${t}</b></span></li>`).join('')}</ul>
    <p class="peq suave">Fotografías de Japonal, con su permiso.</p>
  </div></section>
  <section class="sec"><div class="w"><h2>Cómo empezó.</h2>
    <ol class="cx-tl"><li><span class="cx-y">2019</span><p>Armando Pacheco funda Japonal tras un viaje a Japón que cambió su rumbo.</p></li><li><span class="cx-y">2022</span><p>Japón reabre tras la pandemia y la agencia retoma los viajes.</p></li><li><span class="cx-y">2024</span><p>El equipo llega a 26 personas y nace A Corea.</p></li><li><span class="cx-y">2025</span><p>Más de 700 viajes a medida, con la misma personalización.</p></li><li><span class="cx-y">2026</span><p>Empieza a diseñar viajes para viajeros de México, abre Chinalia y el equipo llega a 40 personas.</p></li></ol>
    <h2 style="margin-top:32px">Lo que guía al equipo.</h2>
    <div class="cx-v"><div class="cx-vc"><span class="cx-vk" aria-hidden="true">生</span><h3>Ikigai</h3><p>Japón es lo que impulsa al equipo y da sentido a su trabajo.</p></div><div class="cx-vc"><span class="cx-vk" aria-hidden="true">心</span><h3>Omotenashi</h3><p>Atender los detalles antes de que el viajero los pida.</p></div><div class="cx-vc"><span class="cx-vk" aria-hidden="true">改</span><h3>Kaizen</h3><p>Mejorar siempre, a partir de lo que cuentan los viajeros al volver.</p></div></div></div></section>
  <section class="sec alt ancla" id="como-trabajamos"><div class="w"><p class="ante">Cómo trabajamos</p><h2>De lo que te ilusiona a lo que vas a vivir.</h2>
    <ol class="pasos">${PASOS_PROCESO.map(([e, t, d]) => `<li><div><span class="peq suave">${e}</span><strong>${t}</strong><span class="suave">${d}</span></div></li>`).join('')}</ol>
    <div class="nota-fuerte"><strong>Cada viaje tiene su ritmo.</strong><span>Si tu itinerario requiere un diseño especial, te explicaremos las condiciones antes de empezar.</span></div></div></section>
  <section class="sec"><div class="w"><h2>Qué haces tú. Qué prepara Japonal.</h2>
    <div class="quien"><div><b>Tú</b><p style="margin:4px 0 10px">Nos cuentas cómo quieres viajar.</p><b>Japonal</b><p style="margin:4px 0 0">Te ayudamos a convertir la idea en una ruta.</p></div><div><b>Tú</b><p style="margin:4px 0 10px">Revisas la propuesta y decides.</p><b>Japonal</b><p style="margin:4px 0 0">Organizamos los servicios que has contratado.</p></div><div><b>Tú</b><p style="margin:4px 0 10px">Disfrutas Japón a tu ritmo.</p><b>Japonal</b><p style="margin:4px 0 0">Te acompañamos desde Tokio durante el viaje.</p></div></div>
    <h3 style="margin-top:28px">La preparación también se puede ver.</h3>
    <div class="rejilla" style="margin-top:14px"><div class="panel"><h3>Tu propuesta</h3><p class="suave">La ruta y los servicios que vais a acordar.</p></div><div class="panel"><h3>Tu Kit Japonal</h3><p class="suave">Guía y documentación para llevar contigo.</p><p style="margin:8px 0 0"><a class="enlace" href="${href('guia-de-japon/')}">Ver qué es el Kit</a></p></div><div class="panel"><h3>Tu app</h3><p class="suave">El itinerario y la información del recorrido en el móvil.</p></div></div></div></section>
  ${tarjetaMuestra(href)}
  <section class="sec alt"><div class="w" style="max-width:860px"><h2>Preguntas frecuentes</h2>${acordeon(FAQ_PROCESO, 'fp')}
    <div class="nota-fuerte"><strong>Empecemos por tu idea.</strong><span>No necesitas tener decidido cada detalle.</span><span class="btn-fila"><a class="btn" style="margin-top:8px" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu viaje</a> <a class="btn sec2" style="margin-top:8px" href="${href('opiniones/')}">Opiniones de viajeros</a></span></div></div></section>`;
}
function revelarEquipo() {
  const f = document.querySelectorAll('.eq-fila'); if (!f.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { f.forEach((e) => e.classList.add('eq-on')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('eq-on'); io.unobserve(e.target); } }), { threshold: .3 }); f.forEach((e) => io.observe(e));
}

function ligarConversor() {
  const e = $('#cv-eur'), t = $('#cv-tc'), o = $('#cv-out'), ev = $('#cv-eur-v');
  const err = $('#cv-err'), num = (x) => { const s = String(x.value).trim().replace(',', '.'); return s === '' ? NaN : Number(s); };
  const calc = () => { const v = num(e), r = num(t); let m = '';
    if (!isFinite(v) || v < 0) m = 'Escribe un importe en euros (0 o más).'; else if (!isFinite(r) || r <= 0) m = 'Escribe cuántos yenes das por 1 euro (más de 0).';
    e.setAttribute('aria-invalid', !isFinite(v) || v < 0 ? 'true' : 'false'); t.setAttribute('aria-invalid', !isFinite(r) || r <= 0 ? 'true' : 'false');
    if (ev) { ev.textContent = new Intl.NumberFormat('es-ES').format(v) + ' €'; e.style.setProperty('--p', (100 * v / Number(e.max)) + '%'); }
    err.hidden = !m; err.textContent = m; o.textContent = m ? '—' : new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(v * r); };
  if (e && t) { e.addEventListener('input', calc); t.addEventListener('input', calc); calc(); }
}
function ligarHome() {
  document.querySelectorAll('.vid video').forEach((vd) => { const b = vd.closest('.vid'); vd.addEventListener('play', () => b.classList.add('on-play')); vd.addEventListener('pause', () => b.classList.remove('on-play')); });
  const v = $('#hv'); const c = navigator.connection || {};
  if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches && !c.saveData && !/2g/.test(c.effectiveType || '')) { const ini = () => { v.preload = 'auto'; v.play().catch(() => {}); }; const dif = () => setTimeout(ini, 2500); if (document.readyState === 'complete') dif(); else window.addEventListener('load', dif, { once: true }); }
}

function vistaNoEncontrada() {
  return `<section class="sec"><div class="w" style="max-width:720px"><p class="ante">Error 404</p><h1>Parece que te has desviado del camino.</h1><p class="lead">Esta página no existe en la demo, o el enlace es antiguo. Vuelve a la portada o mira las rutas: seguro que alguna te lleva a buen puerto.</p><p><a class="btn" href="${href()}">Ir a la portada</a> <a class="enlace" style="margin-left:12px" href="${href('japon-viajes/')}">Explorar las rutas</a></p></div></section>`;
}

const FICHAS = { 'japon-viajes/japon-al-completo': 'completo', 'japon-viajes/esencias-de-japon': 'esencias', 'viaje-a-japon-de-12-dias': 'imprescindible', 'luna-de-miel-en-japon': 'luna' };

function actualizarBarra() { pintarDock(); }

/* Accesibilidad: un título no salta de nivel (h1 seguido de h3 pasa a nivel 2 para lectores de pantalla; el aspecto no cambia). */
function ordenarTitulos(raiz) {
  let ult = 0;
  raiz.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h) => { let n = Number(h.tagName[1]); if (ult && n > ult + 1) { n = ult + 1; h.setAttribute('aria-level', String(n)); } ult = n; });
}

/* Migas de pan en todas las páginas que no las traen: Inicio primero y, en las que ya las tienen sin «Inicio», se completa. */
const MIGAS = { 'japon-viajes': [['Viajes', null]], 'luna-de-miel-en-japon': [['Viajes', 'japon-viajes/'], ['Luna de miel', null]], 'como-trabajamos': [['Cómo trabajamos', null]], 'encuentra-tu-ruta': [['Viajes', 'japon-viajes/'], ['Encuentra tu ruta', null]], 'sobre-nosotros': [['Sobre nosotros', null]], 'opiniones': [['Opiniones', null]] };
function migasGlobales(main, p) {
  if (!p) return;
  const prim = main.querySelector('nav.migas'); if (!prim && main.querySelector('.migas, [aria-label*="igas"]')) return;
  if (prim) { const a = prim.querySelector('a'); if (a && !/inicio/i.test(a.textContent)) prim.insertAdjacentHTML('afterbegin', `<a href="${href()}">Inicio</a> › `); return; }
  let t = MIGAS[p];
  if (!t && p.startsWith('japon-viajes/')) { const h = main.querySelector('h1'); t = [['Viajes', 'japon-viajes/'], [(p === 'japon-viajes/familia' ? 'Japón en familia' : (h ? h.textContent.trim() : 'Ruta')), null]]; }
  if (!t) return;
  const sec = main.firstElementChild; if (!sec) return;
  const items = [['Inicio', '']].concat(t);
  const n = document.createElement('nav'); n.className = 'migas'; n.setAttribute('aria-label', 'Migas de pan'); n.style.margin = '0';
  n.innerHTML = items.map(([l, h], i) => (i === items.length - 1 ? `<span aria-current="page">${esc(l)}</span>` : `<a href="${href(h)}">${esc(l)}</a>`)).join(' › ');
  const fila = document.createElement('div'); fila.className = 'w migas-fila'; fila.style.paddingTop = '18px'; fila.appendChild(n);
  main.insertBefore(fila, sec);
}


/* Bajo el pliegue de la portada: se rellena cuando el navegador está libre, sin bloquear titular, precio y botones. */
function rellenarHome() {
  const ric = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  /* 1) Resto de la portada (texto y rejillas, sin módulos pesados): al primer momento libre tras pintar el titular. */
  ric(async () => {
    const r = document.getElementById('home-resto'); if (!r || rutaActual() !== '') return;
    const tk = await import('./home-tokio.js'); if (!document.getElementById('home-resto')) return;
    document.getElementById('home-resto').outerHTML = vistaHomeResto(tk); ligarAcordeones(); ligarConversor(); homeJaponesPost(); tk.tokioAhoraPost();
    const h = location.hash; if (h) { try { const t = document.querySelector(h); if (t) t.scrollIntoView(); } catch (e) { /* hash no válido */ } }
    /* 2) Opiniones, blog y tarjeta de muestra: módulos que se descargan después de la carga. */
    const hacer = async () => {
      if (!document.querySelector('[data-lz]')) return;
      try {
        const [aux, guias, mu] = await Promise.all([mod('aux'), mod('guias'), mod('muestra')]);
        document.querySelectorAll('[data-lz]').forEach((el) => {
          const k = el.dataset.lz; el.outerHTML = k === 'opiniones' ? aux.opinionesHome(href) : k === 'blog' ? (setTimeout(() => guias.graciaBlogHome && guias.graciaBlogHome(), 0), guias.blogHome()) : mu.tarjetaMuestra(href);
        });
        ligarAcordeones();
        if (h) { try { const t = document.querySelector(h); if (t) t.scrollIntoView(); } catch (e) { /* hash no válido */ } }
      } catch (e) { /* sin red: las secciones inferiores quedan vacías */ }
    };
    const lanzar = () => ric(hacer, { timeout: 3000 });
    if (document.readyState === 'complete') lanzar(); else window.addEventListener('load', lanzar, { once: true });
  }, { timeout: 1500 });
}

export async function pintarRuta({ restaurar = false } = {}) {
  limpiarOverlays(); ctx.accion = null;
  const p = rutaActual(); const mi = ++tokenPintar;
  const necesarios = p === '' ? [] : p === 'disenad-vuestro-viaje' ? ['form'] : p === 'asi-preparamos-tu-viaje' ? ['muestra'] : p === 'descubre-tu-viaje' ? ['test'] : p === 'encuentra-tu-ruta' ? ['config'] : (p === 'como-trabajamos' || p === 'sobre-nosotros') ? ['muestra'] : (p === 'japon-viajes' || FICHAS[p]) ? [] : ['redes', 'guias', 'aux'];
  if (necesarios.length && !necesarios.every((n) => M[n])) { document.body.classList.add('cargando'); try { await Promise.all(necesarios.map(mod)); } catch (e) { log('error_modulo', { p }); } if (mi !== tokenPintar) return; }
 document.body.classList.toggle('en-muestra', p === 'asi-preparamos-tu-viaje' || p === 'disenad-vuestro-viaje'); const main = $('#main'); let html, titulo = TITULOS[p]; let post = null;
  if (p === '') html = vistaHome(), post = () => { ligarAcordeones(); ligarHome(); rellenarHome(); };
  else if (p === 'japon-viajes') html = vistaExplorador(), post = ligarExplorador;
  else if (FICHAS[p]) { html = vistaFicha(FICHAS[p]); { const F = resolverFicha(FICHAS[p]); titulo = F.desconocida ? 'Variante no encontrada | Japonal' : (F.alpes ? 'Japón por los Alpes, en 15 días' : F.r.titulo) + ' | Japonal'; } post = () => { ligarAcordeones(); ligarTabs(); log('trip_opened', { ruta: FICHAS[p] }); }; }
  else if (p === 'como-trabajamos' || p === 'sobre-nosotros') html = vistaNosotros(), post = () => { ligarAcordeones(); revelarEquipo(); };
  else if (p === 'disenad-vuestro-viaje') { html = M.form.vistaSolicitud(); post = () => { M.form.initForm(); ligarAcordeones(); }; }
  else if (p === 'asi-preparamos-tu-viaje') { const v = M.muestra.vistaMuestra({ href, art }); html = v.html; post = v.post; }
  else if (p === 'descubre-tu-viaje') { const v = M.test.vistaTest(); html = v.html; post = v.post; }
  else if (p === 'encuentra-tu-ruta') { const v = M.config.vistaConfigurador(); html = v.html; post = v.post; }
  else if (M.redes.vistaRedes(p)) { const v = M.redes.vistaRedes(p); html = v.html; titulo = v.titulo; post = v.post || null; }
  else if (M.guias.vistaGuias(p)) { const v = M.guias.vistaGuias(p); html = v.html; titulo = v.titulo; post = v.post || null; }
  else if (M.aux.VISTAS_AUX[p]) { const v = M.aux.VISTAS_AUX[p]({ esc, href, art, icono, acordeon }); html = v.html; titulo = v.titulo + ' | Japonal'; post = v.post || null; }
  else html = vistaNoEncontrada(), titulo = 'Página no encontrada | Japonal';
  main.innerHTML = html; document.body.classList.remove('cargando'); ordenarTitulos(main); document.title = (titulo || 'Japonal') + (titulo && titulo.includes('Demo') ? '' : '');
  $$('.nav a.nl').forEach((a) => { const r = a.dataset.r.replace(/\/$/, ''); if (p === r || p.startsWith(r + '/') && r !== '') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (post) post(); ordenarTitulos(main); migasGlobales(main, p); alPintarRuta(); aplicarSeo(main, document.title, p); if (SELLOS[p]) selloH1(main, SELLOS[p]); if (document.title.startsWith('Página no encontrada')) selloH1(main, '迷'); if (p === 'descubre-tu-viaje' || p === 'encuentra-tu-ruta') cierreContacto(main, BASE, '¿Prefieres que lo preparemos nosotros?', 'Cuéntanos tu idea y te proponemos una ruta. Sin compromiso y sin datos de contacto hasta el final.');
  const y = history.state && history.state.y;
  if (restaurar) window.scrollTo(0, y || 0);
  else if (location.hash && $(location.hash)) { const t = $(location.hash); t.scrollIntoView(); if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  else { window.scrollTo(0, 0); if (ctx.primera) ctx.primera = false; else { const h = $('h1', main); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } } }
}

function ligarTabs() {
  const tabs = $$('[role=tab]'); if (!tabs.length) return;
  const sel = (i) => tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = i !== j; });
  tabs.forEach((t, i) => { t.addEventListener('click', () => sel(i)); t.addEventListener('keydown', (e) => { let n = null; if (e.key === 'ArrowRight') n = (i + 1) % tabs.length; if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length; if (e.key === 'Home') n = 0; if (e.key === 'End') n = tabs.length - 1; if (n !== null) { e.preventDefault(); sel(n); tabs[n].focus(); } }); });
}

function interceptar() {
  document.addEventListener('click', (e) => { const b = e.target.closest('.aa-btn'); if (b) import('./aa.js').then((m) => m.abrirAa(b)); });
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href); if (u.origin !== location.origin) return;
    if (!u.pathname.startsWith(BASE)) { e.preventDefault(); return; } /* nunca saltar en silencio fuera de la demo */
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return;
    if (/^(propuesta|porque|crm|mesa|panel|orientador-traslado|orientador-zona|comparador-estacional|planificador-ciudad|explorador-comida|revisor-excursion|japon-en-el-bolsillo|gastronomia-japon|popups|campanas|articulo)(\/|$)/.test(u.pathname.slice(BASE.length))) return; /* módulos estáticos de la demo: navegación completa */
    e.preventDefault(); irA(u.pathname + u.search + u.hash);
  });
  window.addEventListener('popstate', () => pintarRuta({ restaurar: true }));
}

export function reiniciarDemo() { if (M.form) M.form.resetBrief(); ctx.conf = {}; }

ctx.ir = irA; ctx.cerrarMovil = cerrarMovil;
history.scrollRestoration = 'manual';
ctx.primera = true;
pintarShell(); ligarMenus(); interceptar(); iniciarGlobales(); restaurarRetorno();
if (!rutaActual().length && !location.pathname.startsWith(BASE)) history.replaceState({ y: 0 }, '', BASE);
pintarRuta();
