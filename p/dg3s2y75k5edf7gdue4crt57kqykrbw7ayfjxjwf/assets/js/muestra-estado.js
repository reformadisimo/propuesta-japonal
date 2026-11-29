/* Adaptador compartido de la muestra «Así daríamos forma a tu viaje».
   Lo usan la muestra y el configurador: ninguno depende de que el otro se haya ejecutado antes.
   Estado: selección explorada (ruta, ambiente) y copia que se lleva al configurador (handoff), con estado idle | included | excluded.
   Solo sessionStorage con clave propia (nunca clear()), sin contacto, fechas ni HTML libre; la memoria es el respaldo. */
import { ctx } from './ctx.js';

const KEY = 'jp-muestra-v2';
const KEY_V1 = 'jp-muestra-v1';
export const SAMPLE_ID = 'JP-SAMPLE-12N-01'; /* interno: no se muestra al viajero */
export const RUTAS = {
  with_hakone: { nombre: 'Mantener Hakone', tramos: [['Tokio', 5, 'Días 1 a 5'], ['Hakone', 1, 'Día 6'], ['Kioto', 5, 'Días 7 a 11'], ['Osaka', 1, 'Día 12']] },
  more_kyoto: { nombre: 'Más tiempo en Kioto', tramos: [['Tokio', 5, 'Días 1 a 5'], ['Kioto', 6, 'Días 6 a 11'], ['Osaka', 1, 'Día 12']] },
};
export const ENTORNO = { lively: 'Un entorno animado', calm: 'Un entorno tranquilo' };
export const noches = (r) => r.tramos.reduce((s, t) => s + t[1], 0);

const selValida = (s) => ({ route: s && RUTAS[s.route] ? s.route : null, environment: s && ENTORNO[s.environment] ? s.environment : null });
const hayAlgo = (s) => !!(s && (s.route || s.environment));
let almacenOk = null;

function probarAlmacen() {
  if (almacenOk !== null) return almacenOk;
  try { sessionStorage.setItem('jp-muestra-prueba', '1'); sessionStorage.removeItem('jp-muestra-prueba'); almacenOk = true; } catch (_) { almacenOk = false; }
  return almacenOk;
}
export const almacenamientoDisponible = () => probarAlmacen();

function leerAlmacen() {
  const vacio = { selection: selValida(null), handoff: { status: 'idle', selection: null } };
  if (!probarAlmacen()) return vacio;
  try {
    const j = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (j && j.v === 2) {
      const st = ['idle', 'included', 'excluded'].includes(j.handoff && j.handoff.status) ? j.handoff.status : 'idle';
      const hs = st === 'included' ? selValida(j.handoff.selection) : null;
      return { selection: selValida(j.selection), handoff: hayAlgo(hs) || st === 'excluded' ? { status: st, selection: hs } : { status: 'idle', selection: null } };
    }
    /* Migración de v1: se conservan las selecciones válidas, sin inventar que quisieran continuar. */
    const v1 = JSON.parse(sessionStorage.getItem(KEY_V1) || 'null');
    if (v1 && v1.v === 1) return { selection: selValida({ route: v1.r, environment: v1.e }), handoff: { status: 'idle', selection: null } };
  } catch (_) { /* JSON o versión inválidos: se descartan */ }
  return vacio;
}
function escribir() {
  if (!probarAlmacen()) return;
  const e = ctx.muestraEstado;
  try { sessionStorage.setItem(KEY, JSON.stringify({ v: 2, sample_id: SAMPLE_ID, selection: e.selection, handoff: e.handoff })); } catch (_) { almacenOk = false; }
}
export function estado() {
  if (!ctx.muestraEstado) ctx.muestraEstado = leerAlmacen();
  return ctx.muestraEstado;
}
/* Recarga completa o llegada desde otra página: vuelve a leer lo guardado (si hay almacenamiento). */
export function recargarEstado() { ctx.muestraEstado = null; return estado(); }

export function elegir(campo, valor) {
  const e = estado(); e.selection = { ...e.selection, [campo]: valor || null }; escribir(); return e;
}
export function incluir() { /* un nuevo CTA sustituye la copia y reincorpora las preferencias */
  const e = estado(); const s = { ...e.selection };
  e.handoff = hayAlgo(s) ? { status: 'included', selection: s } : { status: 'idle', selection: null }; escribir(); return e;
}
export function excluir() { const e = estado(); e.handoff = { status: 'excluded', selection: null }; escribir(); return e; }
export function reiniciar() { const e = estado(); e.selection = selValida(null); e.handoff = { status: 'idle', selection: null }; escribir(); return e; }

export const incluido = () => { const h = estado().handoff; return h.status === 'included' && hayAlgo(h.selection) ? h.selection : null; };

const ENT_CORTO = { lively: 'entorno animado', calm: 'entorno tranquilo' };
const RUTA_CORTO = { with_hakone: 'mantener Hakone', more_kyoto: 'más tiempo en Kioto' };
/* Resumen humano, compuesto una sola vez y sin tocar las notas de la persona. No lleva identificadores ni fija fechas ni duración. */
export function resumenTexto(sel) {
  if (!hayAlgo(sel)) return '';
  const p = [];
  if (sel.route) { const r = RUTAS[sel.route]; p.push('Ruta: ' + RUTA_CORTO[sel.route] + ' (' + r.tramos.map((t) => t[0] + ' ' + t[1]).join(' · ') + ')'); }
  if (sel.environment) p.push('Alojamiento: ' + ENT_CORTO[sel.environment]);
  return 'Preferencias del viaje de ejemplo (contexto, no fijan fechas, viajeros ni duración). ' + p.join('. ') + '.';
}
export const resumenIncluido = () => resumenTexto(incluido());
export const filasPreferencias = (sel) => [
  sel.route ? 'Ruta: ' + RUTA_CORTO[sel.route] : '',
  sel.environment ? 'Alojamiento: ' + ENT_CORTO[sel.environment] : '',
].filter(Boolean);
