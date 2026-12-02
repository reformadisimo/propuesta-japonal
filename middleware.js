/* Acceso protegido: usuario y clave (variables PROTEGER_USUARIO y PROTEGER_CLAVE en Vercel).
   Sin clave configurada no se sirve nada. */
export const config = { matcher: '/:path*' };

function pedir() {
  return new Response('Acceso privado', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Acceso privado", charset="UTF-8"',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}

/* Dirección larga y secreta sin clave (para una IA invitada): solo ella pasa sin usuario. */
const RUTA_ABIERTA = '/p/jsxsec23azof5c8blyg5pyxa78tn9qu4kd4gvnwisla4mg7uhzkukuoa23iw66gkih2s28p8';

export default function middleware(request) {
  const ruta = new URL(request.url).pathname;
  if (ruta === RUTA_ABIERTA || ruta.indexOf(RUTA_ABIERTA + '/') === 0) return;
  const usuario = process.env.PROTEGER_USUARIO || '';
  const clave = process.env.PROTEGER_CLAVE || '';
  if (!usuario || !clave) return pedir();
  const cab = request.headers.get('authorization') || '';
  if (cab.indexOf('Basic ') === 0) {
    try {
      const dec = atob(cab.slice(6));
      const i = dec.indexOf(':');
      if (i >= 0 && dec.slice(0, i) === usuario && dec.slice(i + 1) === clave) return;
    } catch (e) {}
  }
  return pedir();
}
