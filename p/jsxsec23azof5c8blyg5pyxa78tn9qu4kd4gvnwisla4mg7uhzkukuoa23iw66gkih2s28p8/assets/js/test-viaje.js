/* Descubre tu Japón en 60 segundos (demo). Seis preguntas, dos rutas comparables del catálogo y un puente al configurador.
   Sin IA que improvise rutas ni precios: reglas deterministas sobre las rutas públicas de data.js y la variante conceptual.
   Las etiquetas de interés de cada ruta son EJEMPLOS de la demo y se validan con Japonal. Nada se envía: el test no crea leads ni consulta ningún CRM.
   Las respuestas solo viven en memoria y, mientras la pestaña esté abierta, en sessionStorage una hora (sin nombre, contacto ni texto libre). Nunca van a la URL. */
import { RUTAS, OPCIONES_CONFIGURADOR as OC, FORMATO_EUR } from './data.js';
import { EXPERIENCIAS_J } from './experiencias.js';
import { esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';

const CLAVE = 'jp-test-v1';
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const ESTACIONES = { spring: 'Primavera', summer: 'Verano', autumn: 'Otoño', winter: 'Invierno' };

/* ---- Preguntas ---- */
export const INTERESES = {
  arte: { t: 'Museos y arte', img: 'kimono', form: 'culture' },
  historia: { t: 'Historia y templos', img: 'kioto-yasaka', form: 'history' },
  gastro: { t: 'Gastronomía', img: 'izakaya', form: 'gastronomy' },
  naturaleza: { t: 'Naturaleza y senderismo', img: 'fuji-lago', form: 'nature' },
  anime: { t: 'Anime y videojuegos', img: 'shinjuku', form: 'anime' },
  arquitectura: { t: 'Arquitectura y diseño', img: 'torre', form: 'culture' },
  barrios: { t: 'Barrios y compras', img: 'tokio', form: 'shopping' },
  onsen: { t: 'Onsen y descanso', img: 'onsen', form: 'wellness' },
  parques: { t: 'Parques temáticos', img: 'dotonbori', form: 'theme_parks' },
};
const COMP = { pareja: ['En pareja', 'couple', 2], familia: ['Con niños o en familia', 'family', null], amigos: ['Con amigos', 'friends', null], solo: ['Solo/a', 'solo', 1], otro: ['Otro, o aún no lo sé', 'unknown', null] };
const RITMO = { tranquilo: ['Tranquilo', 'relaxed', 'Más días libres y menos prisa.'], equilibrado: ['Equilibrado', 'balanced', 'Una mezcla de planes y de tiempo propio.'], intenso: ['Intenso', 'intensive', 'Ver todo lo posible.'] };
const HOTEL = { si: 'Sí, prefiero cambiar poco', no: 'No me importa', indiferente: 'Me es indiferente' };
const PRES = { bajo: 'Menos de 3.000 €', t1: '3.000-3.500 €', t2: '3.500-4.500 €', t3: '4.500-6.000 €', t4: 'Más de 6.000 €', orienta: 'Necesito orientación' };
const RANGO = { bajo: [0, 3000], t1: [3000, 3500], t2: [3500, 4500], t3: [4500, 6000], t4: [6000, null] };
const VUELOS = { incluir: ['No, quiero incluirlos', 'incluir'], comprados: ['Sí, ya los tengo', 'comprados'], decidir: ['Aún lo estoy decidiendo', 'decidir'] };

const VACIO = () => ({ dur: '', durN: '', ints: [], comp: '', ritmo: '', hotel: '', fprec: '', mes: '', anio: '', est: '', salida: '', regreso: '', pres: '', vuelos: '', paso: 0, ruta: '' });
/* paso 0 = inicio; 1 a 6 = preguntas; 7 = resultado */
export let T = VACIO();

function guardar() { try { sessionStorage.setItem(CLAVE, JSON.stringify({ v: 1, t: Date.now(), d: T })); } catch (_) { /* sin almacenamiento: el estado sigue en memoria */ } }
function recuperar() {
  if (ctx.test) { T = ctx.test; return; }
  try { const j = JSON.parse(sessionStorage.getItem(CLAVE) || 'null'); if (j && j.v === 1 && Date.now() - j.t < 3600000 && j.d) { T = Object.assign(VACIO(), j.d); ctx.test = T; return; } else if (j) sessionStorage.removeItem(CLAVE); } catch (_) { /* sesión caducada o ilegible */ }
  T = VACIO(); ctx.test = T;
}
export function reiniciarTest() { T = VACIO(); ctx.test = T; try { sessionStorage.removeItem(CLAVE); } catch (_) { /* nada */ } }

/* ---- Catálogo: metadatos de ejemplo por ruta (a validar con Japonal) ---- */
const META = {
  esencias: { bases: 3, ciudades: 'Osaka, Kioto y Tokio', noches: 'Noches por ciudad: pendientes de contrastar con la ficha', ints: ['historia', 'gastro', 'barrios', 'anime', 'arte'], gana: 'Una primera mirada sencilla a Osaka, Kioto y Tokio.', pierde: 'Es la ruta más corta: 10 días, con menos tiempo en cada ciudad. Qué incluye la ficha lo confirma tu especialista.', slug: 'japon-viajes/esencias-de-japon/' },
  imprescindible: { bases: 4, aprox: true, ciudades: 'Grandes ciudades y una noche de ryokan en Hakone', noches: 'Noches por ciudad: pendientes de contrastar con la ficha', ints: ['historia', 'gastro', 'barrios', 'onsen', 'arte'], gana: 'Suma una noche de ryokan en Hakone a las grandes ciudades.', pierde: 'En 12 días queda menos tiempo en cada etapa que en la ruta de 15.', slug: 'viaje-a-japon-de-12-dias/' },
  completo: { bases: 4, ciudades: 'Osaka, Nara, Kioto, Hakone y Tokio', ints: ['historia', 'gastro', 'barrios', 'onsen', 'arte', 'arquitectura'], gana: 'Más tiempo en cada etapa y una noche de ryokan con onsen en Hakone.', pierde: 'Cuatro bases de alojamiento: tres cambios de hotel con maleta.', slug: 'japon-viajes/japon-al-completo/' },
  alpes: { bases: 5, ciudades: 'Osaka, Kioto, Kanazawa, Takayama y Tokio, con Shirakawa-go de visita', ints: ['naturaleza', 'historia', 'arte'], gana: 'Pueblos de montaña entre Kioto y Tokio, fuera del eje más conocido.', pierde: 'Cinco bases: cuatro cambios de hotel y más tiempo en trenes.', slug: 'japon-viajes/japon-al-completo/?variante=alpes' },
  'conf-b': { bases: 3, ciudades: 'Osaka, Kioto y Tokio', ints: ['historia', 'arte', 'arquitectura', 'gastro'], gana: 'Una base menos y cinco noches en Kioto: más margen y menos maletas.', pierde: 'No incluye Hakone ni la noche de ryokan. Variante conceptual, pendiente de validar.', slug: 'encuentra-tu-ruta/', conceptual: true },
};
const CAT = () => RUTAS.filter((r) => META[r.id]).map((r) => ({ id: r.id, titulo: r.titulo, dias: r.dias, desde: r.desde, etapas: r.etapas, noches: r.noches, ...META[r.id] }))
  .concat([{ id: 'conf-b', titulo: OC.B.titulo, dias: 15, desde: null, noches: 12, etapas: OC.B.estancias.map(([ciudad, n]) => ({ ciudad, noches: n })), ...META['conf-b'] }]);

/* Experiencias reales de Japonal por interés (slugs de experiencias.js; las comprobaciones QA08 verifican que existen). */
const EXP = { arte: ['taller-kintsugi', 'alquiler-kimono'], historia: ['ceremonia-te-kioto', 'samurai', 'dormir-templo-budista'], naturaleza: ['excursion-monte-fuji', 'esquiar'], onsen: ['dormir-templo-budista'], parques: ['parques-atracciones-tematicos'], arquitectura: [], anime: [], barrios: ['alquiler-kimono'], gastro: [] };
export const expDe = (ints) => { const v = new Set(), out = []; ints.forEach((i) => (EXP[i] || []).forEach((s) => { if (!v.has(s)) { v.add(s); out.push(s); } })); return out.slice(0, 4); };
const nombreExp = (s) => s === 'parques-atracciones-tematicos' ? 'Parques de atracciones y temáticos' : (EXPERIENCIAS_J.find((e) => e.s === s) || {}).t || s;

/* ---- Motor de selección ---- */
const diasPedidos = (t) => (t.dur === 'otra' ? Number(t.durN) || 0 : Number(t.dur) || 0);
export function recomendarTest(t = T) {
  const d = diasPedidos(t); const cat = CAT().filter((r) => r.id !== 'luna');
  const evitaCambios = t.hotel === 'si' || t.ritmo === 'tranquilo' || t.comp === 'familia';
  const noEnc = [];
  let pool;
  if (!d) { pool = cat.filter((r) => ['imprescindible', 'completo', 'alpes', 'conf-b'].includes(r.id)); }
  else {
    const exactas = cat.filter((r) => r.dias === d);
    pool = exactas.slice();
    if (exactas.length < 2) cat.filter((r) => r.dias !== d && Math.abs(r.dias - d) <= 3).sort((a, b) => Math.abs(a.dias - d) - Math.abs(b.dias - d)).forEach((r) => pool.push({ ...r, ajuste: r.dias - d }));
    cat.filter((r) => !pool.find((p) => p.id === r.id)).forEach((r) => noEnc.push([r, `Dura ${r.dias} días y tú indicaste ${d}.`]));
  }
  const peso = [3, 2, 1];
  const puntos = (r) => t.ints.reduce((s, i, k) => s + (r.ints.includes(i) ? peso[k] || 1 : 0), 0);
  const nota = (r) => puntos(r) * 2 - (evitaCambios ? 1.5 : 0.5) * Math.max(0, r.bases - 3) - (r.conceptual ? 0.8 : 0) - (r.ajuste ? Math.abs(r.ajuste) * 0.5 : 0);
  let cand = pool.filter((r) => !(evitaCambios && r.bases > 4 && pool.some((x) => x.bases <= 4 && x.id !== r.id)));
  pool.filter((r) => !cand.includes(r)).forEach((r) => noEnc.push([r, 'Tiene cinco bases de alojamiento, demasiados cambios para lo que has indicado.']));
  cand = cand.map((r) => ({ ...r, puntos: puntos(r), nota: nota(r) })).sort((a, b) => b.nota - a.nota || a.bases - b.bases);
  if (cand.length < 2) return { vacio: true, cercanas: (cand.length ? cand : cat.filter((r) => [10, 12, 15].includes(r.dias)).sort((a, b) => Math.abs(a.dias - (d || 15)) - Math.abs(b.dias - (d || 15)))).slice(0, 2), d };
  const A = cand[0]; const B = cand.slice(1).find((r) => r.bases !== A.bases || r.dias !== A.dias) || null;
  if (!B) return { vacio: true, cercanas: cand.slice(0, 2), d };
  const par = [A, B].sort((x, y) => x.bases - y.bases || y.nota - x.nota);
  par.forEach((r, i) => { r.rol = i === 0 ? (par[0].bases < par[1].bases ? 'Más pausada' : 'Más afín a tus intereses') : (par[1].puntos > par[0].puntos ? 'Más afín a tus intereses' : 'Con más variedad'); });
  cand.filter((r) => !par.includes(r)).forEach((r) => noEnc.push([r, 'Encaja menos con tus intereses y ritmo que las dos mostradas.']));
  return { vacio: false, rutas: par, noEnc: noEnc.filter(([r], i, a) => a.findIndex(([x]) => x.id === r.id) === i && !par.find((p) => p.id === r.id)), d, evitaCambios };
}

/* ---- Precio: referencia pública «desde», nunca una oferta ---- */
export function referenciaPrecio(r, t = T) {
  if (!r || !r.desde) return { texto: 'Sin precio público: lo calcula tu especialista.', pp: null };
  if (t.vuelos === 'comprados') return { texto: `Referencia pública: desde ${FORMATO_EUR(r.desde)} por persona, con vuelos. Con tus vuelos ya comprados, tu especialista calcula el resto del viaje.`, pp: r.desde, sinVuelos: true };
  const ad = t.comp === 'pareja' ? 2 : t.comp === 'solo' ? 1 : 0;
  const grupo = ad ? ` Para ${ad} ${ad === 1 ? 'persona' : 'personas'}: desde ${FORMATO_EUR(r.desde * ad)}.` : '';
  return { texto: `Referencia pública: desde ${FORMATO_EUR(r.desde)} por persona, con vuelos.${grupo} No es una oferta: fechas, alojamientos y servicios cambian el importe.`, pp: r.desde, grupo: ad ? r.desde * ad : null };
}
const encajaPres = (r, t) => { const g = RANGO[t.pres]; if (!g || !r.desde) return ''; if (g[1] && r.desde > g[1]) return 'La referencia pública de esta ruta supera el tramo que has indicado.'; if (r.desde < g[0]) return ''; return ''; };

/* ---- Esquema de bases ---- */
function esquema(r) {
  const et = (r.etapas && r.etapas.length ? r.etapas : null);
  if (!et) return `<p class="tv-sin-etapas">${esc(r.ciudades)}.</p>`;
  const items = et.map((e) => `<li><span class="tv-pt" aria-hidden="true"></span><span class="tv-ci">${esc(e.ciudad)}</span><span class="tv-no">${e.noches ? e.noches + (e.noches === 1 ? ' noche' : ' noches') : 'de visita'}</span></li>`).join('');
  return `<ol class="tv-ruta" aria-label="Bases y noches de ${esc(r.titulo)}">${items}</ol>`;
}

/* ---- Pantallas ---- */
const opcion = (tipo, name, val, txt, on, extra = '') => `<label class="opt${tipo === 'checkbox' ? ' chk' : ''}"><input type="${tipo}" name="${name}" value="${esc(val)}" ${on ? 'checked' : ''}><span class="caja">${txt}</span></label>${extra}`;
const tarjetaInt = (k, on, orden) => { const i = INTERESES[k]; const img = i.img ? `<img src="${esc(new URL('../img/f/' + i.img + '-640.webp', import.meta.url).href)}" alt="" loading="lazy" width="320" height="180">` : '<span class="tv-sinimg" aria-hidden="true"></span>'; return `<label class="tv-int${on ? ' on' : ''}"><input type="checkbox" name="ints" value="${k}" ${on ? 'checked' : ''}>${img}<span class="tv-intt">${esc(i.t)}${on ? `<b class="tv-ord" aria-hidden="true">${orden}</b>` : ''}</span></label>`; };

const PREGUNTAS = [
  null,
  { t: '¿Cuánto tiempo tienes?', ayuda: 'Al elegir, pasamos a la siguiente. Cuenta los días en total, incluidos los de vuelo. Después ajustamos las noches con cada ruta.', r: (t) => `<div class="opts">${[['10', '10 días'], ['12', '12 días'], ['15', '15 días'], ['20', '20 días o más'], ['otra', 'Otra duración'], ['nose', 'No lo sé todavía']].map(([v, x]) => opcion('radio', 'dur', v, x, t.dur === v)).join('')}</div>
    <div class="campo" id="tv-otra" ${t.dur === 'otra' ? '' : 'hidden'}><label for="tv-durn">Días en total</label><input type="number" id="tv-durn" name="durN" min="5" max="60" inputmode="numeric" value="${esc(t.durN)}"></div>` },
  { t: '¿Qué te gustaría vivir?', ayuda: 'Elige hasta tres: al marcar la tercera pasamos a la siguiente pregunta. El orden cuenta: el primero pesa más. Con menos de tres, pulsa Continuar.', r: (t) => `<div class="tv-ints">${Object.keys(INTERESES).map((k) => tarjetaInt(k, t.ints.includes(k), t.ints.indexOf(k) + 1)).join('')}</div>
    <p style="margin:12px 0 0"><button type="button" class="link-btn" id="tv-int-no">No lo sé todavía</button></p><p class="tv-aviso" id="tv-max" role="status" hidden>Puedes elegir hasta tres. Quita una para elegir otra.</p>
    <p class="peq suave">Fotos de archivo, no son de Japonal.</p>` },
  { t: '¿Con quién viajas?', ayuda: 'No preguntamos edades aquí. Si hace falta, las pedimos después en la solicitud.', r: (t) => `<div class="opts">${Object.entries(COMP).map(([v, [x]]) => opcion('radio', 'comp', v, x, t.comp === v)).join('')}</div>` },
  { t: '¿Cómo te gusta viajar?', ayuda: 'Con un ritmo tranquilo te proponemos menos cambios de hotel.', r: (t) => `<div class="opts">${Object.entries(RITMO).map(([v, [x, , d]]) => opcion('radio', 'ritmo', v, `<span>${x}<small class="tv-peq">${d}</small></span>`, t.ritmo === v)).join('')}</div>` },
  { t: '¿En qué fechas irías?', ayuda: 'Con una idea aproximada basta. No confirmamos disponibilidad de ninguna fecha.', r: (t) => { const anios = [2026, 2027, 2028]; const sel = (n, id) => `<select id="${id}" name="${n}"><option value="">Elige</option>${anios.map((a) => `<option value="${a}" ${t.anio == a ? 'selected' : ''}>${a}</option>`).join('')}</select>`;
    return `<div class="opts">${[['mes', 'Un mes'], ['est', 'Una estación'], ['exact', 'Tengo fechas concretas'], ['nose', 'Todavía no lo sé']].map(([v, x]) => opcion('radio', 'fprec', v, x, t.fprec === v)).join('')}</div>
    <div class="campo" id="tv-f-mes" ${t.fprec === 'mes' ? '' : 'hidden'}><label for="tv-mes">Mes</label><select id="tv-mes" name="mes"><option value="">Elige</option>${MESES.map((m, i) => `<option value="${i + 1}" ${t.mes == i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select><label for="tv-anio1" style="margin-top:10px">Año</label>${sel('anio', 'tv-anio1')}</div>
    <div class="campo" id="tv-f-est" ${t.fprec === 'est' ? '' : 'hidden'}><label for="tv-est">Estación</label><select id="tv-est" name="est"><option value="">Elige</option>${Object.entries(ESTACIONES).map(([v, x]) => `<option value="${v}" ${t.est === v ? 'selected' : ''}>${x}</option>`).join('')}</select><label for="tv-anio2" style="margin-top:10px">Año</label>${sel('anio', 'tv-anio2')}</div>
    <div class="campo" id="tv-f-exact" ${t.fprec === 'exact' ? '' : 'hidden'}><label for="tv-sal">Fecha de salida</label><input type="date" id="tv-sal" name="salida" value="${esc(t.salida)}"><label for="tv-reg" style="margin-top:10px">Fecha de regreso</label><input type="date" id="tv-reg" name="regreso" value="${esc(t.regreso)}"></div>`; } },
  { t: '¿Qué presupuesto te planteas?', ayuda: 'Importes por persona, con vuelos. Es una orientación para preparar la conversación, no un compromiso.', r: (t) => `<fieldset class="campo"><legend class="sr">Presupuesto por persona</legend><div class="opts">${Object.entries(PRES).filter(([v]) => !(t.vuelos === 'comprados' && v !== 'orienta')).map(([v, x]) => opcion('radio', 'pres', v, x, t.pres === v)).join('')}</div></fieldset>
    <fieldset class="campo"><legend>¿Ya tienes los vuelos?</legend><div class="opts">${Object.entries(VUELOS).map(([v, [x]]) => opcion('radio', 'vuelos', v, x, t.vuelos === v)).join('')}</div></fieldset>` },
];

function inicio() {
  return `<section class="sec tv-wrap"><div class="w" style="max-width:820px"><p class="ante">Seis preguntas, un minuto</p><h1>Descubre tu Japón en 60 segundos.</h1>
    <p class="lead">Si todavía no sabes qué ruta elegir, empieza por lo que te apetece vivir. Verás dos ideas de viaje distintas, qué ganas y qué dejas con cada una.</p>
    <ul class="listado" style="margin:16px 0"><li><span>Sin registro y sin dar tus datos.</span></li><li><span>Puedes saltar cualquier pregunta con «No lo sé».</span></li><li><span>No es una oferta ni una reserva: un especialista revisa fechas, vuelos y presupuesto antes de confirmar nada.</span></li></ul>
    <p class="acciones"><button type="button" class="btn" id="tv-empezar">${T.paso > 1 ? 'Seguir donde lo dejé' : 'Empezar el test'}</button>${T.paso > 0 ? '<button type="button" class="btn sec2" id="tv-reiniciar">Empezar de nuevo</button>' : ''}<a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Prefiero ir al configurador</a></p>
    <p class="peq suave">Tus respuestas se quedan en esta pestaña durante una hora, sin nombre ni contacto, y no se envían a ningún sitio. Puedes borrarlas con «Empezar de nuevo». Vista de demostración; la ruta definitiva se valida con Japonal.</p></div></section>`;
}

function pregunta(n) {
  const q = PREGUNTAS[n];
  return `<section class="sec tv-wrap"><div class="w" style="max-width:860px">
    <p class="tv-top"><a class="enlace" href="${href()}">Volver al inicio</a><span class="peq suave">Demostración: no se envía nada. <button type="button" class="link-btn" id="tv-reiniciar">Empezar de nuevo</button></span></p>
    <div class="tv-prog" role="group" aria-label="Progreso del test"><p class="tv-pn" id="tv-pn">Pregunta ${n} de 6</p><div class="tv-bar" aria-hidden="true"><i style="width:${(n / 6) * 100}%"></i></div></div>
    <form id="tv-form" novalidate><h1 id="tv-h" tabindex="-1" class="tv-h">${q.t}</h1><p class="ayuda-t">${q.ayuda}</p><div id="tv-cuerpo">${q.r(T)}</div>
      <p class="tv-aviso" id="tv-err" role="alert" hidden></p>
      <div class="tv-nav"><button type="button" class="btn sec2" id="tv-atras">${n === 1 ? 'Inicio' : 'Atrás'}</button><button type="button" class="link-btn" id="tv-saltar">Saltar esta pregunta</button><button type="submit" class="btn" id="tv-sig">${n === 6 ? 'Ver mis dos rutas' : 'Continuar'}</button></div></form>
    <p id="tv-estado" class="sr" role="status" aria-live="polite"></p></div></section>`;
}

const textoInts = (ints) => { const x = ints.map((k) => INTERESES[k].t.toLowerCase()); return x.length > 1 ? x.slice(0, -1).join(', ') + ' y ' + x[x.length - 1] : x[0] || ''; };

function tarjetaRuta(r, i, t) {
  const letra = i === 0 ? 'A' : 'B'; const p = referenciaPrecio(r, t); const nn = r.noches != null ? r.noches : null;
  const dias = r.dias ? `${r.dias} días con vuelos` : '';
  const chips = t.ints.map((k) => `<li class="${r.ints.includes(k) ? 'si' : 'no'}"><span class="sr">${r.ints.includes(k) ? 'Encaja con: ' : 'Menos presente: '}</span>${esc(INTERESES[k].t)}${r.ints.includes(k) ? '' : ' (menos presente)'}</li>`).join('');
  const exps = expDe(t.ints.filter((k) => r.ints.includes(k)));
  const aviso = []; if (r.ajuste) aviso.push(`Dura ${r.dias} días y tú indicaste ${r.dias - r.ajuste}: se puede ajustar con tu especialista.`); if (r.conceptual) aviso.push('Variante conceptual de Casiopea: pendiente de validar con operaciones. No es un producto actual.'); if (r.aprox) aviso.push('Las bases se confirman con la ficha pública.');
  const pres = encajaPres(r, t); if (pres) aviso.push(pres);
  return `<article class="tv-card" aria-labelledby="tv-r${letra}"><p class="tv-rol">Ruta ${letra} · ${esc(r.rol)}</p><h2 id="tv-r${letra}">${esc(r.titulo)}</h2>
    <p class="tv-meta">${[dias, nn ? `${nn} noches en Japón` : '', `${r.bases}${r.aprox ? ' (por confirmar)' : ''} bases`, `${Math.max(0, r.bases - 1)}${r.aprox ? ' o más' : ''} cambios de hotel`].filter(Boolean).map(esc).join(' · ')}</p>
    ${esquema(r)}${r.noches && typeof r.noches === 'string' ? `<p class="peq suave">${esc(r.noches)}.</p>` : ''}
    ${chips ? `<ul class="tv-chips" aria-label="Tus intereses en esta ruta">${chips}</ul>` : ''}
    <div class="tv-dl"><h3>Por qué puede gustarte</h3><p>${esc(r.gana)}</p><h3>Qué tendrías que aceptar</h3><p>${esc(r.pierde)}</p>
      <h3>Antes de decidir</h3><p>${aviso.length ? esc(aviso.join(' ')) + ' ' : ''}Fechas, vuelos, logística y disponibilidad los revisa un especialista de Japonal.</p></div>
    <p class="tv-precio">${esc(p.texto)}</p>
    ${exps.length ? `<p class="peq"><b>Experiencias de Japonal relacionadas:</b> ${exps.map((s) => `<a class="enlace" href="${href('experiencias-japon/' + s + '/')}">${esc(nombreExp(s))}</a>`).join(', ')}.</p>` : ''}
    <p class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}?ruta=${esc(r.id)}" data-tv-sigue="${esc(r.id)}">Continuar con esta idea</a><a class="btn sec2" href="${href(r.slug)}">Ver detalles</a></p></article>`;
}

function tabla(rs, t) {
  const fila = (k, f) => `<tr><th scope="row">${k}</th>${rs.map((r) => `<td>${f(r)}</td>`).join('')}</tr>`;
  return `<div class="tabla-w" id="tv-comparar"><table><caption>Comparar las dos rutas</caption><thead><tr><th scope="col">Dato</th>${rs.map((r, i) => `<th scope="col">${'AB'[i]} · ${esc(r.titulo)}</th>`).join('')}</tr></thead><tbody>
    ${fila('Duración', (r) => esc(r.dias ? r.dias + ' días con vuelos' : 'Por definir'))}${fila('Noches en Japón', (r) => esc(r.noches != null && typeof r.noches === 'number' ? String(r.noches) : 'Por confirmar'))}
    ${fila('Bases de alojamiento', (r) => r.bases + (r.aprox ? ' (por confirmar)' : ''))}${fila('Cambios de hotel', (r) => String(Math.max(0, r.bases - 1)) + (r.aprox ? ' o más' : ''))}
    ${t.ints.length ? fila('Tus intereses', (r) => esc(t.ints.filter((k) => r.ints.includes(k)).map((k) => INTERESES[k].t).join(', ') || 'Ninguno destacado')) : ''}
    ${fila('Estado', (r) => r.conceptual ? 'Variante conceptual, por validar' : 'Ruta pública de Japonal')}</tbody></table></div>`;
}

function resultado() {
  const t = T; const r = recomendarTest(t); const ints = t.ints;
  const sint = ints.length ? `Tu Japón combina ${textoInts(ints)}.` : 'Todavía no has marcado intereses, así que te enseñamos dos formas distintas de organizar el viaje.';
  let cuerpo;
  if (r.vacio) {
    cuerpo = `<div class="vacio" style="text-align:left"><h2 style="font-size:24px">No tenemos dos alternativas suficientemente claras con estos datos</h2><p>Te enseñamos las opciones cercanas y un especialista puede ajustarlas contigo. No inventamos destinos para forzar un resultado.</p></div>
      <div class="tv-cards">${r.cercanas.map((x, i) => tarjetaRuta({ ...x, rol: 'Opción cercana' }, i, t)).join('')}</div>
      <p class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}" data-tv-sigue="">Quiero que me orienten</a></p>`;
  } else {
    cuerpo = `<div class="tv-cards">${r.rutas.map((x, i) => tarjetaRuta(x, i, t)).join('')}</div>
      <p class="acciones"><a class="btn sec2" href="#tv-comparar" id="tv-comp">Comparar rutas</a></p>${tabla(r.rutas, t)}
      ${r.noEnc.length ? `<details class="panel tv-porque"><summary>Por qué no te enseñamos otras</summary><ul>${r.noEnc.map(([x, m]) => `<li><b>${esc(x.titulo)}:</b> ${esc(m)}</li>`).join('')}</ul></details>` : ''}`;
  }
  const notas = []; if (t.fprec && t.fprec !== 'nose') notas.push('No afirmamos que ninguna fecha, floración, festival, parque o excursión esté disponible: se comprueba con tu especialista.'); if (t.hotel === 'si') notas.push('Has dicho que prefieres cambiar poco de hotel y lo hemos tenido en cuenta.');
  return `<section class="sec tv-wrap"><div class="w" style="max-width:1080px">
    <p class="tv-top"><a class="enlace" href="${href()}">Volver al inicio</a><span class="peq suave">Demostración: no se envía nada.</span></p>
    <p class="ante">Tus dos ideas de viaje</p><h1 id="tv-h" tabindex="-1" class="tv-h">${esc(sint)}</h1>
    <p class="lead">Hemos preparado dos ideas para que compares el ritmo y lo que verías; no son reservas ni presupuestos.</p>
    ${cuerpo}${notas.length ? `<p class="peq suave">${esc(notas.join(' '))}</p>` : ''}
    <p class="aviso-demo" role="note">Estas rutas son propuestas orientativas construidas con tus preferencias. Un especialista de Japonal revisará fechas, vuelos, logística, disponibilidad, servicios y presupuesto antes de confirmar cualquier viaje.</p>
    <p class="acciones"><button type="button" class="btn sec2" id="tv-cambiar">Cambiar mis respuestas</button><a class="btn sec2" href="${href('experiencias-japon/')}">Explorar experiencias relacionadas</a><button type="button" class="link-btn" id="tv-reiniciar">Empezar de nuevo</button></p>
    <p class="peq suave">Tu Japón, a tu manera. Con un equipo a tu lado. Etiquetas de interés de cada ruta: ejemplos de la demo, por validar con Japonal.</p></div></section>`;
}

/* ---- Vista ---- */
function cargarCss() { if (document.getElementById('tv-css')) return; const l = document.createElement('link'); l.id = 'tv-css'; l.rel = 'stylesheet'; l.href = new URL('../css/test-viaje.css', import.meta.url).href; document.head.appendChild(l); }

export function vistaTest() {
  recuperar(); cargarCss();
  const html = '<div id="tv-raiz"></div>';
  const post = () => {
    const raiz = $('#tv-raiz'); if (!raiz) return;
    const pintar = (foco = true) => {
      const p = T.paso; raiz.innerHTML = p === 0 ? inicio() : p <= 6 ? pregunta(p) : resultado(); guardar();
      const h = $('#tv-h') || $('h1', raiz); if (foco && h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
      if (p >= 1 && p <= 6) ligar(p); else ligarFin();
    };
    const ir = (n) => { T.paso = n; log('quiz_step', { paso: n }); pintar(true); };
    const leer = (p) => {
      const f = $('#tv-form'); const v = (n) => (f.querySelector(`[name="${n}"]:checked`) || {}).value || '';
      if (p === 1) { T.dur = v('dur'); T.durN = $('#tv-durn') ? $('#tv-durn').value : ''; }
      if (p === 3) T.comp = v('comp');
      if (p === 4) T.ritmo = v('ritmo');
      if (p === 5) { T.fprec = v('fprec'); T.mes = (f.querySelector('[name=mes]') || {}).value || ''; const est = (f.querySelector('[name=est]') || {}).value || ''; T.est = est; const a = [...f.querySelectorAll('[name=anio]')].filter((x) => !x.closest('[hidden]')).map((x) => x.value).find(Boolean) || ''; T.anio = a; T.salida = (f.querySelector('[name=salida]') || {}).value || ''; T.regreso = (f.querySelector('[name=regreso]') || {}).value || ''; }
      if (p === 6) { T.pres = v('pres'); T.vuelos = v('vuelos'); if (T.vuelos === 'comprados' && T.pres && T.pres !== 'orienta') T.pres = ''; }
    };
    const validar = (p) => {
      if (p === 1 && T.dur === 'otra') { const n = Number(T.durN); if (!Number.isInteger(n) || n < 5 || n > 60) return 'Escribe un número de días entre 5 y 60, o elige otra opción.'; }
      if (p === 5) { if (T.fprec === 'mes' && (!T.mes || !T.anio)) return 'Elige el mes y el año, o «Todavía no lo sé».'; if (T.fprec === 'est' && (!T.est || !T.anio)) return 'Elige la estación y el año, o «Todavía no lo sé».'; if (T.fprec === 'exact') { if (!T.salida || !T.regreso) return 'Indica la salida y el regreso, o elige «Todavía no lo sé».'; if (T.regreso <= T.salida) return 'El regreso debe ser posterior a la salida.'; } }
      return '';
    };
    const ligar = (p) => {
      const f = $('#tv-form');
      const sig = () => { leer(p); const e = validar(p); if (e) { const x = $('#tv-err'); x.textContent = e; x.hidden = false; return false; } return true; };
      f.addEventListener('submit', (ev) => { ev.preventDefault(); if (!sig()) return; ir(p === 6 ? 7 : p + 1); });
      $('#tv-atras').addEventListener('click', () => { leer(p); ir(p - 1); });
      $('#tv-saltar').addEventListener('click', () => { const x = { 1: ['dur', 'durN'], 3: ['comp'], 4: ['ritmo'], 5: ['fprec', 'mes', 'anio', 'est', 'salida', 'regreso'], 6: ['pres', 'vuelos'] }[p] || []; x.forEach((k) => { T[k] = ''; }); if (p === 2) T.ints = []; ir(p === 6 ? 7 : p + 1); });
      const auto = () => { if (T.paso !== p) return; leer(p); if (validar(p)) return; const ok = { 1: T.dur && T.dur !== 'otra', 3: T.comp, 4: T.ritmo, 5: T.fprec === 'nose', 6: T.pres && T.vuelos }[p]; if (ok) ir(p === 6 ? 7 : p + 1); };
      f.addEventListener('click', (ev) => { const t = ev.target; if (t.matches && t.matches('input[type=radio]') && ev.detail > 0) setTimeout(auto, 220); });
      f.addEventListener('input', (ev) => {
        const t = ev.target; $('#tv-err').hidden = true;
        if (t.name === 'ints') {
          const k = t.value; const on = t.checked; const i = T.ints.indexOf(k);
          if (on && i < 0) { if (T.ints.length >= 3) { t.checked = false; const m = $('#tv-max'); m.hidden = false; $('#tv-estado').textContent = m.textContent; return; } T.ints.push(k); } else if (!on && i >= 0) T.ints.splice(i, 1);
          $('#tv-max').hidden = true; $('#tv-cuerpo').innerHTML = PREGUNTAS[2].r(T); guardar(); if (T.ints.length === 3 && ev.isTrusted) { setTimeout(() => { if (T.paso === 2 && T.ints.length === 3) ir(3); }, 450); return; }
          const el = $(`[name=ints][value="${k}"]`); if (el) el.focus(); return;
        }
        if (t.name === 'dur') $('#tv-otra').hidden = t.value !== 'otra';
        if (t.name === 'fprec') { $('#tv-f-mes').hidden = t.value !== 'mes'; $('#tv-f-est').hidden = t.value !== 'est'; $('#tv-f-exact').hidden = t.value !== 'exact'; }
        if (t.name === 'vuelos' && p === 6) { leer(6); const q = $('#tv-cuerpo'); q.innerHTML = PREGUNTAS[6].r(T); const el = $(`[name=vuelos][value="${t.value}"]`); if (el) el.focus(); }
      });
      const no = $('#tv-int-no'); if (no) no.addEventListener('click', () => { T.ints = []; $('#tv-cuerpo').innerHTML = PREGUNTAS[2].r(T); $('#tv-estado').textContent = 'Sin intereses marcados. Te orientamos igualmente.'; guardar(); });
    };
    const ligarFin = () => {
      const e = $('#tv-empezar'); if (e) e.addEventListener('click', () => ir(T.paso > 1 && T.paso < 7 ? T.paso : 1));
      const comp = $('#tv-comp'); if (comp) comp.addEventListener('click', () => { log('route_compared'); });
    };
    raiz.addEventListener('click', (ev) => {
      if (ev.target.id === 'tv-reiniciar') { reiniciarTest(); T.paso = 0; pintar(true); }
      if (ev.target.id === 'tv-cambiar') ir(1);
      const a = ev.target.closest('[data-tv-sigue]'); if (a) { const id = a.dataset.tvSigue; T.ruta = id; guardar(); ctx.test = T; log('route_selected', { ruta: id || 'orientacion' }); log('quiz_to_configurator'); }
    });
    if (T.paso === 7) log('quiz_result_view'); else if (T.paso === 0) log('quiz_open');
    pintar(false);
  };
  return { html, post };
}

/* ---- Puente al configurador: solo aporta lo que el test ya sabe. Devuelve el primer subpaso que aún necesita respuesta. ---- */
export function aplicarTest(brief, S) {
  const t = ctx.test; if (!t || t.paso < 1 || ctx.testAplicado === t) return null;
  const n = {};
  if (t.comp) { const [, cf, ad] = COMP[t.comp]; brief.comp = cf; n.comp = true; if (ad) { brief.adultos = ad; n.adultos = true; } }
  if (t.ints.length) { brief.intereses = [...new Set(t.ints.map((k) => INTERESES[k].form))]; n.intereses = true; }
  if (t.ritmo) { brief.ritmo = RITMO[t.ritmo][1]; n.ritmo = true; }
  if (t.dur && t.dur !== 'nose') { brief.durModo = 'total'; brief.durN = t.dur === 'otra' ? String(t.durN) : t.dur; n.dur = true; } else if (t.dur === 'nose') { brief.durModo = 'orienten'; n.dur = true; }
  if (t.fprec) { const m = { mes: 'month', est: 'season', exact: 'exact', nose: 'unknown' }[t.fprec]; brief.precision = m; if (m === 'month') { brief.mes = t.mes; brief.anio = t.anio; } if (m === 'season') { brief.estacion = t.est; brief.anio = t.anio; } if (m === 'exact') { brief.salida = t.salida; brief.regreso = t.regreso; } n.fechas = true; }
  if (t.vuelos) { brief.vuelos = t.vuelos; n.vuelos = true; }
  if (t.pres) { brief.pres = t.pres; n.pres = true; }
  const extra = []; const raros = t.ints.filter((k) => ['arte', 'arquitectura'].includes(k)).map((k) => INTERESES[k].t); if (raros.length) extra.push('Intereses del test: ' + t.ints.map((k) => INTERESES[k].t).join(', '));
  if (t.hotel && HOTEL[t.hotel]) extra.push('Cambiar de hotel: ' + HOTEL[t.hotel]);
  if (t.comp === 'otro') extra.push('Compañía: otro o por decidir');
  brief.notasTest = extra.join('. ');
  if (t.ruta) brief.ruta = t.ruta;
  Object.assign(S.conocidos, n);
  /* Primer subpaso con algo por contestar */
  const falta = (i) => { const b = brief; if (i === 0) return !b.comp || !n.adultos; if (i === 1) return false; if (i === 2) return !b.precision || (b.precision === 'month' && !(b.mes && b.anio)) || (b.precision === 'season' && !(b.estacion && b.anio)) || (b.precision === 'exact' && !(b.salida && b.regreso)); if (i === 3) return !b.durModo; if (i === 4) return !b.vuelos; if (i === 5) return !b.pres; return false; };
  let s = 0; while (s < 6 && !falta(s)) s++;
  ctx.testAplicado = t; S.desdeTest = true; return s;
}

/* ---- Vista previa del aviso al especialista (demo: no se envía) ---- */
const LC = { couple: 'En pareja', family: 'En familia', friends: 'Con amigos', solo: 'Solo/a', honeymoon: 'Luna de miel', unknown: 'Sin indicar' };
export function resumenEquipo(p, brief) {
  const id = (p.route_selection && p.route_selection.catalog_route_id) || brief.ruta; const r = id ? CAT().find((x) => x.id === id) : null;
  const t = ctx.test; const ad = p.travelers.adults;
  const ref = r ? referenciaPrecio(r, { vuelos: brief.vuelos === 'comprados' ? 'comprados' : '', comp: ad === 2 ? 'pareja' : ad === 1 ? 'solo' : '' }) : null;
  const falta = []; if (!p.travel_dates.exact_start) falta.push('Fechas exactas y flexibilidad real'); if (p.flight_scope === 'undecided') falta.push('Alcance de los vuelos'); if (p.travelers.children + p.travelers.infants) falta.push('Edades de los menores'); if (!p.origin.city) falta.push('Ciudad de salida'); if (p.duration_status !== 'confirmed') falta.push('Duración exacta y noches (provisional)'); if (!r || r.conceptual) falta.push(r ? 'Validar con operaciones la variante conceptual' : 'Ruta de partida'); falta.push('Disponibilidad, vuelos y logística reales');
  const exps = t ? expDe(t.ints) : [];
  const asunto = `Nueva consulta · ${LC[p.companionship] || 'Sin indicar'} · ${p.duration_total_days ? p.duration_total_days + ' días' : 'duración por definir'} · ${r ? r.titulo : 'sin ruta'}`;
  const lineas = [`Asunto: ${asunto}`, '', `Viajeros: ${ad} adulto(s)${p.travelers.children ? ', ' + p.travelers.children + ' menor(es)' : ''}${p.travelers.infants ? ', ' + p.travelers.infants + ' bebé(s)' : ''}`, `Intereses: ${p.interests.join(', ') || 'sin indicar'}`, `Ritmo: ${p.pace}`, `Ruta de partida: ${r ? r.titulo : 'ninguna'}`, ref ? `Referencia de precio (no es oferta): ${ref.texto}` : 'Referencia de precio: sin ruta elegida', p.notes ? `Notas: ${p.notes}` : '', '', 'Por confirmar:', ...falta.map((x) => '- ' + x), '', 'Contacto: en la demo no se transmite.'].filter((x, i, a) => x !== '' || a[i - 1] !== '');
  const html = `<details class="panel tv-equipo" open><summary style="font-weight:700;cursor:pointer">Lo que recibiría tu especialista (vista previa, no se envía)</summary>
    <p class="peq suave">La idea es ahorrar vueltas por teléfono y correo: el especialista recibe esto ya ordenado, con lo que falta por confirmar.</p>
    <p><b>Asunto:</b> ${esc(asunto)}</p>
    ${ref ? `<p><b>Referencia de precio:</b> ${esc(ref.texto)}</p>` : ''}
    <p><b>Por confirmar con la persona:</b></p><ul class="listado">${falta.map((x) => `<li><span>${esc(x)}</span></li>`).join('')}</ul>
    ${exps.length ? `<p><b>Experiencias de Japonal que le interesan:</b> ${exps.map((s) => esc(nombreExp(s))).join(', ')}.</p>` : ''}
    <details style="margin-top:8px"><summary class="peq" style="cursor:pointer">Ver el texto del aviso</summary><pre class="json" tabindex="0">${esc(lineas.join('\n'))}</pre></details></details>`;
  return html;
}
