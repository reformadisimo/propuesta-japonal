// Aviso de visitas de la propuesta privada. Sin cookies, sin IP, sin base de datos.
// Recibe: {e: 'start'|'end', p: ruta, t: [[ruta, segundos]], d: scroll max %, n: segundos totales}
// Destino y remitente solo por variables de entorno (AVISO_TO, AVISO_FROM) y RESEND_API_KEY; sin ellas no envía nada.
const TO = process.env.AVISO_TO || '';
const FROM = process.env.AVISO_FROM || '';
function clean(v, n) { return String(v == null ? '' : v).replace(/[^\w\-\/#.?=% ]/g, '').slice(0, n || 120); }
async function mail(subject, text) {
  const k = process.env.RESEND_API_KEY;
  if (!k || !TO || !FROM) return 'sin-configurar';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [TO], subject: subject, text: text })
  });
  return r.status;
}
function origen(req) {
  const h = req.headers || {};
  let ciudad = ''; try { ciudad = decodeURIComponent(h['x-vercel-ip-city'] || ''); } catch (e) {}
  const pais = String(h['x-vercel-ip-country'] || '');
  const ua = String(h['user-agent'] || '');
  const disp = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'desconocido';
  const robot = /bot|crawl|spider|preview|linkedin|facebookexternalhit|slack|whatsapp|headless/i.test(ua) ? '\nPosible robot o vista previa de enlace' : '';
  return 'Desde: ' + (clean(ciudad, 60) || 'ciudad desconocida') + (pais ? ' (' + clean(pais, 4) + ')' : '') + ' | Dispositivo: ' + disp + robot;
}
/* Exclusion de Ig: no avisar de visitas desde un iPhone en Madrid, Villalbilla o Colmenar Viejo (o de las ciudades de AVISO_IGNORAR_CIUDADES, separadas por comas, con iPhone). */
function esIg(req) {
  const h = req.headers || {};
  let c = ''; try { c = decodeURIComponent(h['x-vercel-ip-city'] || ''); } catch (e) {}
  c = c.toLowerCase();
  const lista = ['madrid', 'villalbilla', 'colmenar viejo', 'el vellon', 'el vellón'].concat(String(process.env.AVISO_IGNORAR_CIUDADES || '').toLowerCase().split(',').map(function (x) { return x.trim(); }).filter(Boolean));
  if (c.indexOf('vell') >= 0) return true; /* El Vellon (casa de Ig): desde cualquier aparato */
  return /iPhone/.test(String(h['user-agent'] || '')) && lista.indexOf(c) >= 0;
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || esIg(req)) { res.statusCode = 204; return res.end(); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const e = b.e === 'end' ? 'end' : 'start';
  const hora = new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' });
  let st = '';
  if (e === 'start') {
    const p = clean(b.p);
    console.log('JAPONAL_VISITA inicio', p, hora);
    st = await mail('Japonal: alguien ha entrado en la propuesta', 'Entrada: ' + hora + '\n' + origen(req) + '\nPagina de entrada: ' + p + '\n\nTe llegara otro aviso con el recorrido y el tiempo cuando cierre la pestana.');
  } else {
    const t = (Array.isArray(b.t) ? b.t : []).slice(0, 40).map(function (x) { return '  ' + clean(x && x[0], 90) + '  (' + (Number(x && x[1]) || 0) + ' s)'; }).join('\n');
    const n = Math.min(Number(b.n) || 0, 86400);
    console.log('JAPONAL_VISITA fin', n + 's', hora);
    st = await mail('Japonal: recorrido de la visita (' + Math.floor(n / 60) + ' min ' + (n % 60) + ' s)', 'Salida: ' + hora + '\n' + origen(req) + '\nTiempo activo: ' + Math.floor(n / 60) + ' min ' + (n % 60) + ' s\nScroll maximo: ' + (Number(b.d) || 0) + '%\n\nRecorrido:\n' + t);
  }
  console.log('JAPONAL_VISITA correo', st);
  res.statusCode = 204;
  res.end();
};
