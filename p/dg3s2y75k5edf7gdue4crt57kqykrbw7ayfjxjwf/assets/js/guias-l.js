/* Guías /l/ de la demo (29-nov): una URL por guía, con texto parafraseado de la página pública de Japonal.
   Sin precios, horarios ni previsiones: para datos que cambian se remite a fuentes oficiales. Fotos de archivo orientativas. */
import { esc, href } from './util.js';
import { FAMILIAS } from './guias-datos.js';
import { KANJI, petalos, bloqueFuentes, enlazar, minutosLectura, graciaBlog } from './blog-gracia.js';
import gx from './gl/11.js';
import g1 from './gl/1.js'; import g2 from './gl/2.js'; import g3 from './gl/3.js'; import g4 from './gl/4.js'; import g5 from './gl/5.js';
import g6 from './gl/6.js'; import g7 from './gl/7.js'; import g8 from './gl/8.js'; import g9 from './gl/9.js'; import g10 from './gl/10.js';
import g12 from './gl/12.js'; import g13 from './gl/13.js';
import g14 from './gl/14.js'; import g15 from './gl/15.js'; import g16 from './gl/16.js';

const DATOS = Object.assign({}, g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g12, g13);
/* Tandas de ampliación: se funden con la ficha existente para conservar foto (ph) y familia */
for (const G of [g14, g15, g16]) for (const [k, v] of Object.entries(G)) DATOS[k] = Object.assign({}, DATOS[k], v);
const FT = (k) => new URL('../img/f/' + k + '-640.webp', import.meta.url).href;
const SIG = { plan: ['Pedir una propuesta con tus fechas', 'disenad-vuestro-viaje/'], cuando: ['Pedir una propuesta con tus fechas', 'disenad-vuestro-viaje/'], comer: ['Seguir al configurador', 'disenad-vuestro-viaje/'], ciudades: ['Encuentra la ruta que encaje', 'encuentra-tu-ruta/'], rutas: ['Encuentra la ruta que encaje', 'encuentra-tu-ruta/'], exp: ['Ver experiencias', 'experiencias-japon/'] };

export const guiasL = Object.keys(DATOS);
Object.assign(DATOS, gx); /* guías principales de /viajar-a-japon/: no entran en guiasL (no cuelgan de /l/) */

/* Enlaces a páginas de la propia web (todas existen en la demo), por familia de guía. */
const WEB = {
  plan: [['Dinero en Japón', 'viajar-a-japon/dinero-japon/'], ['Cómo moverte por Japón', 'como-moverte-por-japon/'], ['Frases en japonés', 'frases-en-japones/'], ['Preguntas frecuentes', 'viajar-a-japon/preguntas-frecuentes/'], ['Pedir una propuesta', 'disenad-vuestro-viaje/']],
  ciudades: [['Encuentra tu ruta', 'encuentra-tu-ruta/'], ['Viajes a Japón', 'japon-viajes/'], ['Experiencias', 'experiencias-japon/'], ['Cómo moverte por Japón', 'como-moverte-por-japon/']],
  rutas: [['Encuentra tu ruta', 'encuentra-tu-ruta/'], ['Viajes a Japón', 'japon-viajes/'], ['Cómo moverte por Japón', 'como-moverte-por-japon/'], ['Pedir una propuesta', 'disenad-vuestro-viaje/']],
  comer: [['Frases en japonés', 'frases-en-japones/'], ['Japonés y costumbres', 'japones-y-costumbres/'], ['Experiencias', 'experiencias-japon/'], ['Pedir una propuesta', 'disenad-vuestro-viaje/']],
  exp: [['Experiencias', 'experiencias-japon/'], ['Japonés y costumbres', 'japones-y-costumbres/'], ['Descubre Japón', 'descubre-japon/'], ['Pedir una propuesta', 'disenad-vuestro-viaje/']],
  cuando: [['Viajes a Japón', 'japon-viajes/'], ['Encuentra tu ruta', 'encuentra-tu-ruta/'], ['Descubre tu viaje', 'descubre-tu-viaje/'], ['Pedir una propuesta', 'disenad-vuestro-viaje/']]
};

/* Foto por tema (palabras del titular o del slug); si no hay coincidencia, rota entre las 20 de archivo para que no se repita en la misma página. */
const TEMAS = [[/fuji|lagos/, 'fuji-lago'], [/onsen|termal|tatuaj|ryokan|kinosaki/, 'onsen'], [/kimono|boda|geisha|gion|hinamatsuri|shichi/, 'kimono'], [/bamb|arashiyama|kumano|nakasendo|yakushima|jardin|bonsai/, 'bambu'], [/dotonbori|osaka|shinsekai|takoyaki|okonomiyaki/, 'dotonbori'], [/fushimi|inari|torii/, 'fushimi'], [/kiyomizu/, 'kiyomizu'], [/sensoji|asakusa|templo|santuario|omamori|goshuin|hatsumode/, 'sensoji'], [/shibuya|shinjuku|harajuku|karaoke|maid|tokio|kabuki/, 'shinjuku'], [/izakaya|sushi|nigiri|sake|matcha|mochi|kakigori|wagyu|comer/, 'izakaya'], [/jizo|daruma|yokai|reiki|kintsugi|origami/, 'jizo'], [/torre|vuelos|moverse|tax|maleta|horario|aplicaciones/, 'torre'], [/koto|libros|vocabulario|ikigai|kaizen|bushido|mono/, 'koto'], [/nieve|invierno|diciembre|octubre|navid|momiji|tsuyu|tifon|sakura|hanami|ume/, 'kioto-noche']];
const TODAS = ['asakusa','bambu','dotonbori','fuji-chureito','fuji-lago','fushimi','izakaya','jizo','kimono','kioto-noche','kioto-yasaka','kiyomizu','kiyomizu-bosque','koto','onsen','osaka','sensoji','shinjuku','tokio','torre'];
const foto = (k) => { const x = TEMAS.find(([r]) => r.test(k)); return x ? x[1] : TODAS[Math.abs([...k].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % TODAS.length]; };
for (const k of guiasL) DATOS[k].ph = foto(k);

/* Cierre variado por familia: orientación general, sin datos que cambien. */
const ENCAJE = {
  plan: ['Esto se resuelve mejor con el viaje ya trazado: cuéntanos fechas y ritmo y lo ajustamos a tu ruta.', 'Son detalles que conviene tener claros antes de salir; los dejamos preparados dentro de tu propuesta.', 'Lo práctico se ve mejor sobre tu itinerario real: dinos por dónde vas y lo adaptamos.'],
  ciudades: ['Este lugar puede ser una parada o un día entero: según tu ruta, te proponemos cuánto tiempo darle.', 'Encaja bien dentro de una ruta mayor; lo situamos junto a lo que ya tengas pensado visitar.', 'Antes de decidir cuánto tiempo darle, miramos cómo conecta con el resto de tu viaje.'],
  rutas: ['Una ruta así pide calma: te ayudamos a decidir qué tramos hacer y cuáles dejar para otra vez.', 'Se combina bien con unos días en ciudad; la integramos en tu viaje sin ir con prisas.', 'La logística pesa más que en las ciudades: la cuidamos nosotros dentro de tu propuesta.'],
  comer: ['Lo mejor es probarlo con alguien que te guíe; lo añadimos como parada en tu viaje.', 'Más que una lista de platos, es una forma de entender el país: la ponemos en tu ruta.', 'Te decimos dónde y cómo disfrutarlo sin caer en los sitios más turísticos.'],
  exp: ['Esta experiencia se puede incluir en tu viaje a medida, en la ciudad y el día que mejor encajen.', 'Cuéntanos si te apetece y la colocamos donde menos choque con el resto de planes.', 'Se organiza con proveedores locales y se adapta a tu grupo y a tu ritmo.'],
  cuando: ['La época cambia mucho el viaje; según tus fechas, te proponemos qué ver y qué evitar.', 'Antes de reservar, conviene mirar cómo encaja con tus fechas: lo valoramos contigo.', 'Cada fecha tiene su ritmo: te ayudamos a elegir la que mejor encaje con lo que buscas.']
};

export function vistaGuiaL(p) {
  const m = p.match(/^l\/([^/]+)$/) || p.match(/^viajar-a-japon\/([^/]+)$/); if (!m) return null;
  const s = m[1], d = DATOS[s]; if (!d) return null;
  const base = /^viajar-a-japon\//.test(p) ? 'viajar-a-japon/' : 'l/';
  const f = FAMILIAS.find((x) => x.id === d.f) || { id: d.f, t: 'Guías' };
  const rel = guiasL.filter((k) => k !== s && DATOS[k].f === d.f);
  const i0 = Math.max(0, guiasL.indexOf(s) % Math.max(1, rel.length));
  const sel = [0, 1, 2].map((n) => rel[(i0 + n) % rel.length]).filter((v, i, a) => v && a.indexOf(v) === i);
  const sig = SIG[d.f] || SIG.plan; const usados = new Set();
  const enc = (ENCAJE[d.f] || ENCAJE.plan)[Math.abs([...s].reduce((a, c) => a + c.charCodeAt(0), 0)) % 3];
  const indice = d.s.length > 2 ? `<nav class="gindice-l" aria-label="En esta guía"><b>En esta guía</b><ol>${d.s.map(([h], i) => `<li><a href="#s${i}">${esc(h)}</a></li>`).join('')}</ol></nav>` : '';
  const html = `<article class="fr"><header class="fr-h"><img src="${esc(FT(d.ph))}" alt="Imagen de archivo orientativa (no es del lugar)" width="640" height="360">${petalos(7)}<span class="bg-kj" aria-hidden="true">${KANJI[d.f] || '旅'}</span><div class="fr-t w"><p class="fr-a">${esc(f.t)}</p><h1>${esc(d.h1)}</h1><p>${esc(d.lead)}</p><p class="bg-lec">Lectura de ${minutosLectura(d.s.reduce((n, [h, t]) => n + String(t).split(/\s+/).length, 0) + String(d.lead).split(/\s+/).length)} min</p></div></header>
  <div class="w fr-b"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Guías de Japón</a> › <a href="${href('viajar-a-japon/')}#fam-${f.id}">${esc(f.t)}</a> › <span aria-current="page">${esc(d.h1)}</span></nav>
  ${indice}${d.s.map(([h, t], i) => `<section class="fr-s" id="s${i}" style="scroll-margin-top:90px"><h2>${esc(h)}</h2><p>${enlazar(esc(t), base + s + '/', 2 + (i < 2 ? 1 : 0), usados)}</p></section>`).join('')}
  <section class="fr-s"><h2>Cómo encaja en tu viaje</h2><p>${esc(enc)}</p></section>
  <p class="peq suave">Resumen con palabras propias de la guía pública de Japonal. Los datos que cambian (fechas, tarifas, horarios, previsiones) se comprueban en la fuente oficial antes de viajar. Imagen de archivo.</p>
  <nav class="bg-web" aria-label="Sigue por la web"><h2>Sigue por la web</h2><ul>${(WEB[d.f] || WEB.plan).map(([t, r]) => `<li><a href="${href(r)}">${esc(t)}</a></li>`).join('')}</ul></nav>
  ${bloqueFuentes(d.f, s)}
  <div class="gfin"><h2>Siguiente paso</h2><p>Cuando sepas qué te encaja, cuéntanoslo. Guardar ideas no es una reserva.</p><div class="acciones"><a class="btn" href="${href(sig[1])}">${sig[0]}</a></div></div>
  <h2 style="margin-top:32px">Sigue leyendo</h2><ul class="gl-l">${sel.map((k) => `<li><a href="${href('l/' + k + '/')}"><img src="${esc(FT(DATOS[k].ph))}" alt="" loading="lazy" width="640" height="360"><b>${esc(DATOS[k].h1)}</b></a></li>`).join('')}</ul>
  <p class="fr-r"><a href="${href('viajar-a-japon/')}">Volver a las guías</a></p></div></article>`;
  return { titulo: `${d.h1} | Japonal`, html, post: () => graciaBlog(document.getElementById('main')) };
}
