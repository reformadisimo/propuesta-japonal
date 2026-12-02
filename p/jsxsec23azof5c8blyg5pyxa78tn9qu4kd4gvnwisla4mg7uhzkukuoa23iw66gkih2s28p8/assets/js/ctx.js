/* Estado compartido en memoria (sin localStorage ni sessionStorage). */
export const ctx = { barra: '', primera: true, conf: {}, ir: null, ideas: [] };

/* Retorno desde la propuesta de Casiopea (recarga completa): se guarda UN momento, en sessionStorage, solo el estado no personal
   de la herramienta abierta (nunca nombre, apellido, correo, teléfono, ciudad ni texto libre) y se consume una sola vez al volver. */
const RK = 'jp-retorno-v1';
export const instantanea = {};
export function guardarRetorno(ruta) {
  try { window.dispatchEvent(new CustomEvent('jp:antes-de-salir')); sessionStorage.setItem(RK, JSON.stringify({ v: 1, t: Date.now(), ruta, datos: instantanea })); } catch (_) { /* sin almacenamiento: se vuelve sin estado */ }
}
export function consumirRetorno(parte, ruta) {
  try {
    const j = JSON.parse(sessionStorage.getItem(RK) || 'null'); if (!j || j.v !== 1 || j.ruta !== ruta || Date.now() - j.t > 3600000 || !j.datos || !j.datos[parte]) return null;
    const d = j.datos[parte]; delete j.datos[parte]; sessionStorage.setItem(RK, JSON.stringify(j)); return d;
  } catch (_) { return null; }
}
