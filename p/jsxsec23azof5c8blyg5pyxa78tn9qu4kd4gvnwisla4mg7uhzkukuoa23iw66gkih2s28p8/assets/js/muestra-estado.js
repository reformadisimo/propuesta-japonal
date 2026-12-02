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

/* Validación estricta: solo claves propias de las tablas (nunca constructor, toString, __proto__…) y solo cadenas. */
const isRecord = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const tiene = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const enumValue = (map, v) => (typeof v === 'string' && tiene(map, v) ? v : null);
const selValida = (s) => { const x = isRecord(s) ? s : {}; return { route: enumValue(RUTAS, x.route), environment: enumValue(ENTORNO, x.environment) }; };
const hayAlgo = (s) => !!(s && (s.route || s.environment));
let almacenOk = null;

function probarAlmacen() {
  if (almacenOk !== null) return almacenOk;
  try { sessionStorage.setItem('jp-muestra-prueba', '1'); sessionStorage.removeItem('jp-muestra-prueba'); almacenOk = true; } catch (_) { almacenOk = false; }
  return almacenOk;
}
export const almacenamientoDisponible = () => probarAlmacen();

/* v2: versión, estructura e identidad de la muestra. Si algo falla se descarta el registro entero (no se rescata nada). */
function validarV2(j) {
  if (!isRecord(j) || j.v !== 2 || j.sample_id !== SAMPLE_ID) return null;
  const h = isRecord(j.handoff) ? j.handoff : {};
  const status = ['idle', 'included', 'excluded'].includes(h.status) ? h.status : 'idle';
  const snapshot = status === 'included' ? selValida(h.selection) : null;
  const handoff = status === 'included' && hayAlgo(snapshot)
    ? { status: 'included', selection: snapshot }
    : { status: status === 'excluded' ? 'excluded' : 'idle', selection: null };
  return { selection: selValida(j.selection), handoff };
}
function leerAlmacen() {
  const vacio = () => ({ selection: selValida(null), handoff: { status: 'idle', selection: null } });
  if (!probarAlmacen()) return vacio();
  try {
    /* Un v2 presente pero inválido (JSON roto, versión, estructura o identidad) devuelve estado vacío: no se mira v1. */
    const raw2 = sessionStorage.getItem(KEY);
    if (raw2 !== null) return validarV2(JSON.parse(raw2)) || vacio();
    /* Migración de v1 solo si no existe la clave v2: se conservan las selecciones válidas, nunca una exclusión ni un handoff. */
    const raw1 = sessionStorage.getItem(KEY_V1);
    if (raw1 !== null) { const v1 = JSON.parse(raw1); if (isRecord(v1) && v1.v === 1) return { selection: selValida({ route: v1.r, environment: v1.e }), handoff: { status: 'idle', selection: null } }; }
  } catch (_) { /* JSON roto: se descarta */ }
  return vacio();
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

export function elegir(campo, valor) { /* solo route y environment; normaliza la selección y no toca el handoff */
  const e = estado(); if (campo !== 'route' && campo !== 'environment') return e;
  e.selection = selValida({ ...e.selection, [campo]: valor }); escribir(); return e;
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
export function resumenTexto(entrada) {
  const sel = selValida(entrada);
  if (!hayAlgo(sel)) return '';
  const p = [];
  if (sel.route) { const r = RUTAS[sel.route]; p.push('Ruta: ' + RUTA_CORTO[sel.route] + ' (' + r.tramos.map((t) => t[0] + ' ' + t[1]).join(' · ') + ')'); }
  if (sel.environment) p.push('Alojamiento: ' + ENT_CORTO[sel.environment]);
  return 'Preferencias del viaje de ejemplo (contexto, no fijan fechas, viajeros ni duración). ' + p.join('. ') + '.';
}
export const resumenIncluido = () => resumenTexto(incluido());
export const filasPreferencias = (entrada) => { const sel = selValida(entrada); return [
  sel.route ? 'Ruta: ' + RUTA_CORTO[sel.route] : '',
  sel.environment ? 'Alojamiento: ' + ENT_CORTO[sel.environment] : '',
].filter(Boolean); };
