/* Motor de las ayudas contextuales de Japonal (ContextNudge).
   Estados: idle → eligible → visible → dismissed | clicked | suppressed.
   Una sola invitación por sesión, nunca dos a la vez. Sin ventana a pantalla completa, sin foco robado, sin correo.
   Almacenamiento: solo sessionStorage con identificadores (nada personal). Sin él, funciona en memoria.
   Medición: eventos al REGISTRO local de la demo (util.js). Sin analítica externa, sin datos personales.
   Parámetros de demostración (solo para revisar el diseño, no existen en producción): ?nudge=ya (sin esperas), ?nudge=off (grupo sin invitación). */
import { AJUSTES, MENSAJES, DESTINOS, VERSION_TEXTOS } from './config.js';
import { dibujarTarjeta } from './vista.js';
import { ctx } from '../js/ctx.js';
import { log } from '../js/util.js';

const CLAVE = 'jp-nudge-v1';
const meta = document.querySelector('meta[name="base-demo"]');
const BASE = meta ? meta.content : '/';
const mqMovil = window.matchMedia('(max-width:999px)');
const reducido = window.matchMedia('(prefers-reduced-motion:reduce)');

let memoria = { mostrada: false, descartadas: [], grupo: '' };
const leer = () => { try { const j = JSON.parse(sessionStorage.getItem(CLAVE) || 'null'); if (j && typeof j === 'object') memoria = { ...memoria, ...j }; } catch (_) { /* sin almacenamiento: memoria */ } return memoria; };
const guardar = () => { try { sessionStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (_) { /* sin almacenamiento */ } };

const params = new URLSearchParams(location.search);
const MODO_YA = params.get('nudge') === 'ya';
const MODO_OFF = params.get('nudge') === 'off';

let estado = 'idle', actual = null, el = null, previo = null;
let tTiempo = 0, tIntento = 0, tRetry = 0, tiempoOk = false, scrollOk = false, interaccion = false, inicioRuta = 0;

const ruta = () => { let p = location.pathname; if (p.startsWith(BASE)) p = p.slice(BASE.length); return p.replace(/^\/+|\/+$/g, ''); };
const dispositivo = () => (mqMovil.matches ? 'movil' : 'escritorio');
const hrefDe = (clave) => { const d = DESTINOS[clave]; return d ? BASE + d.ruta : BASE; };
const evento = (nombre, extra = {}) => log(nombre, { id: actual ? actual.id : undefined, familia: actual ? actual.familia : undefined, ruta: ruta() || 'inicio', disp: dispositivo(), v: VERSION_TEXTOS, ...extra });

/* ¿Hay algo que no debe competir con la ayuda? Capa abierta, menú, formulario o teclado, píldora central, aviso legal pendiente. */
function bloqueado() {
  const d = document;
  if (d.hidden) return 'oculta';
  if (d.documentElement.classList.contains('lock') || d.querySelector('dialog[open]')) return 'capa';
  if (d.querySelector('.mpanel:not([hidden])')) return 'menu';
  if (d.querySelector('[data-consentimiento-pendiente], #aviso-cookies, .cookies-banner')) return 'consentimiento';
  const a = d.activeElement;
  if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return 'formulario';
  if (a && a.isContentEditable) return 'formulario';
  if (/^disenad-vuestro-viaje(\/|$)/.test(ruta())) return 'formulario';
  if (window.visualViewport && window.innerHeight - window.visualViewport.height > 150) return 'teclado';
  if (d.querySelector('.evf.up')) return 'pildora';
  if (el) return 'ya-visible';
  return '';
}

/* Reglas por prioridad: 0 bloqueos · 1 alta intención · 2 página actual · 3 interacción · 5 móvil. */
function elegir() {
  leer();
  if (memoria.mostrada) return null;
  const r = ruta();
  const candidatos = MENSAJES.filter((m) => {
    if (memoria.descartadas.includes(m.id)) return false;
    if (AJUSTES.modo === 'piloto' && !m.piloto && m.id !== 'retomar') return false;
    if (m.match.includes('resume')) return !!(ctx.conf && ctx.conf.dur !== undefined && !/^disenad-vuestro-viaje/.test(r));
    if (!m.match.includes(r)) return false;
    if (m.requiereInteraccion && !interaccion) return false;
    return true;
  });
  /* 'retomar' solo existe en modo completo o como alta intención explícita: en el piloto solo si hay configurador completado */
  candidatos.sort((a, b) => b.prioridad - a.prioridad);
  return candidatos[0] || null;
}

function umbrales() { const d = dispositivo(); return { seg: AJUSTES.retrasoSeg[d], scroll: AJUSTES.scrollMin[d] }; }

function medirScroll() {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  if (h < window.innerHeight * 0.3) return true;           /* página corta: manda el tiempo */
  return window.scrollY / h >= umbrales().scroll;
}

function limpiarTemporizadores() { clearTimeout(tTiempo); clearInterval(tIntento); clearTimeout(tRetry); tTiempo = tIntento = tRetry = 0; }

function pantallaValida() { return window.innerHeight >= 480 && window.innerWidth >= 300; }

function intentar() {
  if (estado !== 'idle' && estado !== 'eligible') return;
  const m = elegir(); if (!m) return;
  const listo = MODO_YA ? true : (tiempoOk && scrollOk);
  if (!listo) return;
  if (estado === 'idle') { actual = m; estado = 'eligible'; evento('nudge_eligible'); }
  if (bloqueado()) return;           /* se reintenta con el temporizador */
  mostrar(m);
}

function mostrar(m) {
  if (!pantallaValida()) { estado = 'suppressed'; evento('nudge_suppressed', { razon: 'pantalla-reducida' }); return; }
  const pequena = dispositivo() === 'movil' && (window.innerHeight < 680 || window.innerWidth < 360);
  const variante = pequena ? 'barra' : 'tarjeta';
  const dest2 = m.destino2 ? hrefDe(m.destino2) : '#';
  const cont = document.createElement('div');
  cont.innerHTML = dibujarTarjeta(m, { href1: hrefDe(m.destino), href2: dest2, variante });
  el = cont.firstElementChild;
  if (!reducido.matches) el.classList.add('nj-entra');
  previo = document.activeElement;
  document.body.appendChild(el);
  document.body.classList.add('nj-on');
  actual = m; estado = 'visible'; memoria.mostrada = true; guardar();
  limpiarTemporizadores();
  /* «visible realmente»: se mide con IntersectionObserver, no al insertar */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { evento('nudge_view', { variante }); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
  } else evento('nudge_view', { variante });
}

function quitar() {
  if (!el) return;
  el.remove(); el = null; document.body.classList.remove('nj-on');
}

function cerrar(razon) {
  if (estado !== 'visible') return;
  const teniaFoco = el && el.contains(document.activeElement);
  if (razon === 'usuario') { estado = 'dismissed'; if (actual && !memoria.descartadas.includes(actual.id)) memoria.descartadas.push(actual.id); guardar(); evento('nudge_dismiss'); }
  else { estado = 'suppressed'; evento('nudge_suppressed', { razon }); }
  quitar();
  if (teniaFoco) { const t = previo && previo.isConnected && previo.getClientRects().length ? previo : document.getElementById('main'); if (t && t.focus) t.focus({ preventScroll: true }); }
}

/* Destinos estáticos (fuera de la SPA): navegación completa, antes de que la demo intercepte el enlace */
document.addEventListener('click', (e) => {
  if (!el || !actual || !e.target.closest) return;
  const cta = e.target.closest('[data-nj-cta]'); if (!cta || !el.contains(cta)) return;
  const clave = cta.dataset.njCta === '2' ? actual.destino2 : actual.destino;
  if (DESTINOS[clave] && DESTINOS[clave].estatico) { e.preventDefault(); e.stopPropagation(); estado = 'clicked'; evento('nudge_click', { destino: clave }); location.assign(hrefDe(clave)); }
}, true);

/* Eventos de la tarjeta (delegados, la tarjeta se crea y destruye) */
document.addEventListener('click', (e) => {
  if (!el || !el.contains(e.target)) return;
  const cierre = e.target.closest('[data-nj-cerrar]'); if (cierre) { cerrar('usuario'); return; }
  const abrir = e.target.closest('[data-nj-abrir]'); if (abrir) { const ab = el.classList.toggle('nj-abierta'); abrir.setAttribute('aria-expanded', ab ? 'true' : 'false'); return; }
  const cta = e.target.closest('[data-nj-cta]');
  if (cta) { estado = 'clicked'; evento('nudge_click', { destino: cta.dataset.njCta === '2' ? actual.destino2 : actual.destino }); /* la navegación la resuelve la demo (enlace normal); la tarjeta se retira al cambiar de ruta */ }
});
/* La barra de una línea también se abre pulsando su título */
document.addEventListener('click', (e) => { if (el && el.classList.contains('nj-barra') && e.target.closest('.nj-t')) { const ab = el.classList.toggle('nj-abierta'); const b = el.querySelector('[data-nj-abrir]'); if (b) b.setAttribute('aria-expanded', ab ? 'true' : 'false'); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el && el.contains(document.activeElement)) { e.stopPropagation(); cerrar('usuario'); } });

/* Señales de lectura e interacción */
function alScroll() { if (!scrollOk && medirScroll()) { scrollOk = true; intentar(); } }
window.addEventListener('scroll', alScroll, { passive: true });
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('main button, main summary, main [role="tab"], main a.btn')) { interaccion = true; intentar(); } }, true);
['jp:antes-de-salir'].forEach((n) => window.addEventListener(n, () => { if (el) quitar(); }));

/* Si se abre una capa (Ayuda, chat, búsqueda, menú) mientras la tarjeta está visible, se retira sin volver a aparecer */
new MutationObserver(() => { if (estado === 'visible' && (document.documentElement.classList.contains('lock') || document.querySelector('dialog[open], .mpanel:not([hidden])'))) cerrar('capa-abierta'); })
  .observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: false });
if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (estado === 'visible' && bloqueado() === 'teclado') cerrar('teclado'); });
document.addEventListener('focusin', (e) => { if (estado === 'visible' && el && !el.contains(e.target) && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) cerrar('formulario'); });

/* Intención de salida: hipótesis de UX, apagada por defecto. Sin seguimiento continuo del ratón. */
document.addEventListener('mouseout', (e) => {
  if (!AJUSTES.salidaEscritorio || dispositivo() !== 'escritorio' || e.relatedTarget || e.clientY > 0) return;
  if (!tiempoOk) return; scrollOk = true; intentar();
});

/* Cambio de ruta (la demo es de una sola página): se retira la tarjeta y se programa la nueva página */
function programar() {
  limpiarTemporizadores();
  if (el) quitar();
  if (estado === 'visible' || estado === 'eligible' || estado === 'clicked' || estado === 'dismissed' || estado === 'suppressed') estado = 'idle';
  actual = null; tiempoOk = false; scrollOk = false; interaccion = false; inicioRuta = Date.now();
  leer();
  if (MODO_OFF || memoria.grupo === 'control') return;
  if (!memoria.grupo) { memoria.grupo = Math.random() * 100 < AJUSTES.controlPct ? 'control' : 'invitacion'; guardar(); if (memoria.grupo === 'control') return; }
  if (memoria.mostrada) return;
  if (MODO_YA) { tTiempo = setTimeout(() => { tiempoOk = scrollOk = true; intentar(); tIntento = setInterval(intentar, 1000); }, 1200); return; }
  const u = umbrales();
  tTiempo = setTimeout(() => { tiempoOk = true; scrollOk = scrollOk || medirScroll(); intentar(); tIntento = setInterval(() => { if (Date.now() - inicioRuta > (u.seg + AJUSTES.intentosHasta) * 1000) { limpiarTemporizadores(); return; } intentar(); }, 2000); }, u.seg * 1000);
}

/* La demo cambia de página con history.pushState: se avisa sin tocar app.js */
['pushState', 'replaceState'].forEach((k) => { const o = history[k]; history[k] = function (...a) { const antes = location.pathname; const r = o.apply(this, a); if (location.pathname !== antes) window.dispatchEvent(new Event('jp:ruta')); return r; }; });
window.addEventListener('jp:ruta', () => setTimeout(programar, 0));
window.addEventListener('popstate', () => setTimeout(programar, 0));
programar();

/* Para pruebas y para el catálogo de diseños */
window.__ayudas = { estado: () => estado, actual: () => actual && actual.id, memoria: () => ({ ...memoria }), forzar: (id) => { const m = MENSAJES.find((x) => x.id === id); if (m) { memoria.mostrada = false; mostrar(m); } } };
