export const BASE = document.querySelector('meta[name=base-demo]').content;
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const href = (p = '') => BASE + p;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Registro local en memoria: solo identificadores y valores enumerados (nunca nombre, correo, teléfono ni texto libre). */
export const REGISTRO = [];
export function log(evento, datos = {}) { REGISTRO.push({ t: new Date().toISOString().slice(11, 19), evento, ...datos }); }
