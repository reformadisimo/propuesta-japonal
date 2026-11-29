/* Guías /l/ de la demo (29-nov): una URL por guía, con texto parafraseado de la página pública de Japonal.
   Sin precios, horarios ni previsiones: para datos que cambian se remite a fuentes oficiales. Fotos de archivo orientativas. */
import { esc, href } from './util.js';
import { FAMILIAS } from './guias-datos.js';
import g1 from './gl/1.js'; import g2 from './gl/2.js'; import g3 from './gl/3.js'; import g4 from './gl/4.js'; import g5 from './gl/5.js';
import g6 from './gl/6.js'; import g7 from './gl/7.js'; import g8 from './gl/8.js'; import g9 from './gl/9.js';

const DATOS = Object.assign({}, g1, g2, g3, g4, g5, g6, g7, g8, g9);
const FT = (k) => new URL('../img/f/' + k + '-640.webp', import.meta.url).href;
const SIG = { plan: ['Pedir una propuesta con tus fechas', 'disenad-vuestro-viaje/'], cuando: ['Pedir una propuesta con tus fechas', 'disenad-vuestro-viaje/'], comer: ['Seguir al configurador', 'disenad-vuestro-viaje/'], ciudades: ['Encuentra la ruta que encaje', 'encuentra-tu-ruta/'], rutas: ['Encuentra la ruta que encaje', 'encuentra-tu-ruta/'], exp: ['Ver experiencias', 'experiencias-japon/'] };

export const guiasL = Object.keys(DATOS);

export function vistaGuiaL(p) {
  const m = p.match(/^l\/([^/]+)$/); if (!m) return null;
  const s = m[1], d = DATOS[s]; if (!d) return null;
  const f = FAMILIAS.find((x) => x.id === d.f) || { id: d.f, t: 'Guías' };
  const rel = guiasL.filter((k) => k !== s && DATOS[k].f === d.f);
  const i0 = Math.max(0, guiasL.indexOf(s) % Math.max(1, rel.length));
  const sel = [0, 1, 2].map((n) => rel[(i0 + n) % rel.length]).filter((v, i, a) => v && a.indexOf(v) === i);
  const sig = SIG[d.f] || SIG.plan;
  const indice = d.s.length > 2 ? `<nav class="gindice-l" aria-label="En esta guía"><b>En esta guía</b><ol>${d.s.map(([h], i) => `<li><a href="#s${i}">${esc(h)}</a></li>`).join('')}</ol></nav>` : '';
  const html = `<article class="fr"><header class="fr-h"><img src="${esc(FT(d.ph))}" alt="Imagen de archivo orientativa (no es del lugar)" width="640" height="360"><div class="fr-t w"><p class="fr-a">${esc(f.t)}</p><h1>${esc(d.h1)}</h1><p>${esc(d.lead)}</p></div></header>
  <div class="w fr-b"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Guías de Japón</a> › <a href="${href('viajar-a-japon/')}#fam-${f.id}">${esc(f.t)}</a> › <span aria-current="page">${esc(d.h1)}</span></nav>
  ${indice}${d.s.map(([h, t], i) => `<section class="fr-s" id="s${i}" style="scroll-margin-top:90px"><h2>${esc(h)}</h2><p>${esc(t)}</p></section>`).join('')}
  <p class="peq suave">Resumen con palabras propias de la guía pública de Japonal. Los datos que cambian (fechas, tarifas, horarios, previsiones) se comprueban en la fuente oficial antes de viajar. Imagen de archivo.</p>
  <div class="gfin"><h2>Siguiente paso</h2><p>Cuando sepas qué te encaja, cuéntanoslo. Guardar ideas no es una reserva.</p><div class="acciones"><a class="btn" href="${href(sig[1])}">${sig[0]}</a></div></div>
  <h2 style="margin-top:32px">Sigue leyendo</h2><ul class="gl-l">${sel.map((k) => `<li><a href="${href('l/' + k + '/')}"><img src="${esc(FT(DATOS[k].ph))}" alt="" loading="lazy" width="640" height="360"><b>${esc(DATOS[k].h1)}</b></a></li>`).join('')}</ul>
  <p class="fr-r"><a href="${href('viajar-a-japon/')}">Volver a las guías</a></p></div></article>`;
  return { titulo: `${d.h1} | Japonal`, html, post: null };
}
