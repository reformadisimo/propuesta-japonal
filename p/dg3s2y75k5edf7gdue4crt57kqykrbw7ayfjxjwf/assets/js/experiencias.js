/* Experiencias de Japonal (demo): hub, diez fichas y la página de parques. Los resúmenes salen de las fichas públicas de japonal.com
   consultadas el 29-nov-2026; no se reproducen textos completos, precios ni condiciones. La ficha original conserva su URL y contenido. */
import { esc, href, BASE } from './util.js';

const ORIGEN = 'https://www.japonal.com/experiencias-japon/';
export const EXPERIENCIAS_J = [
  { s: 'alquiler-kimono', t: 'Alquiler de kimono', r: 'Vestir un kimono o un yukata en lugares conocidos, con sesión de fotos profesional, para hombres, mujeres y niños.', img: 'kimono' },
  { s: 'ceremonia-te-kioto', t: 'Ceremonia del té en Kioto', r: 'La ceremonia del té presentada como un momento compartido que refleja armonía, respeto, pureza y tranquilidad.', img: 'kiyomizu-bosque' },
  { s: 'samurai', t: 'Experiencia samurái', r: 'Vestirse como aprendiz de samurái, practicar con una katana, ver una demostración profesional y participar en una ceremonia del té y una meditación zen, de forma individual o en grupo.' },
  { s: 'entrenamiento-sumo', t: 'Entrenamiento de sumo en Tokio', r: 'Ver un entrenamiento matutino (keiko) en un establo de sumo (beya) y conocer las reglas, la historia y la cultura de este deporte con un experto local.' },
  { s: 'taller-kintsugi', t: 'Taller de kintsugi', r: 'Aprender a reparar cerámica rota con resina y polvo de oro, en talleres de Tokio y de Kioto.' },
  { s: 'buceo-okinawa', t: 'Buceo en Okinawa', r: 'Bucear con tortugas marinas en las aguas claras de Okinawa y descubrir las playas y la vida marina de la isla.' },
  { s: 'esquiar', t: 'Esquiar en Japón', r: 'Esquí para todos los niveles, nieve polvo y descanso en un onsen después.' },
  { s: 'excursion-monte-fuji', t: 'Excursión al monte Fuji', r: 'Excursiones al Fuji desde la región de los Cinco Lagos o hasta la cima, con estancia en un refugio de montaña para ver el amanecer.', img: 'fuji-chureito' },
  { s: 'dormir-templo-budista', t: 'Dormir en un templo budista', r: 'Alojarse en un templo budista (shukubō), asistir a las oraciones de la mañana y a un ritual del fuego, recorrer el pasillo de meditación Kaidan-meguri y comer shōjin ryōri, una comida monástica vegetariana.', img: 'kiyomizu' },
  { s: 'kyudo-tiro-con-arco', t: 'Kyūdō: tiro con arco japonés en Tokio', r: 'Una experiencia de tiro con arco japonés (kyūdō) en Tokio centrada en la concentración, la precisión y la calma interior.' }
];
export const PARQUES = [
  { n: 'Universal Studios Japan', l: 'Osaka', d: 'Según la ficha original, abrió en 2001.' },
  { n: 'Tokyo DisneySea', l: 'Urayasu (Chiba)', d: 'La ficha lo presenta como el único parque de su tipo en el mundo.' },
  { n: 'Tokyo Disneyland', l: 'Urayasu (Chiba)', d: 'Según la ficha original, abrió en 1983.' },
  { n: 'Fuji-Q Highland', l: 'Fujiyoshida (Yamanashi)', d: 'Conocido en todo el mundo por sus montañas rusas extremas.' },
  { n: 'Ghibli Park', l: 'Nagakute (Aichi)', d: 'Dedicado a las películas de Hayao Miyazaki.' },
  { n: 'Sanrio Puroland', l: 'Tama (Tokio)', d: 'Parque cubierto centrado en personajes como Hello Kitty.' },
  { n: 'Shima Spain Village', l: 'Shima (Mie)', d: 'Recrea la arquitectura y el ambiente de España.' },
  { n: 'Nagashima Spa Land', l: 'Kuwana (Mie)', d: 'Combina un parque de montañas rusas con un balneario de aguas termales.' },
  { n: 'Edo Wonderland (Nikko Edomura)', l: 'Nikko (Tochigi)', d: 'Recrea la vida y la cultura del periodo Edo.' },
  { n: 'Toei Kyoto Studio Park', l: 'Kioto', d: 'Según la ficha, el único parque de Japón donde se vive el mundo del cine jidaigeki (de época).' }
];

/* Fichas desarrolladas (rediseño 29-nov): héroe fotográfico, resumen de la ficha original, encaje en la ruta y condiciones pendientes.
   Solo se usan datos de la ficha pública y geografía básica; sin precios, horarios ni disponibilidad. Fotos de archivo orientativas. */
const FT = (k) => new URL('../img/f/' + k + '-640.webp', import.meta.url).href;
const FOTO_PARQUE = { 'universal-studios-japan': 'osaka', 'tokyo-disneysea': 'shinjuku', 'tokyo-disneyland': 'torre', 'fuji-q-highland': 'fuji-lago', 'ghibli-park': 'bambu', 'sanrio-puroland': 'tokio', 'shima-spain-village': 'dotonbori', 'nagashima-spa-land': 'onsen', 'edo-wonderland': 'kioto-yasaka', 'toei-kyoto-studio-park': 'fushimi' };
const ZONA = { 'Osaka': 'Se visita desde Osaka, que también sirve de base para Kioto y Nara.', 'Urayasu (Chiba)': 'Está en la bahía de Tokio, al este de la ciudad; se organiza como un día completo desde Tokio.', 'Fujiyoshida (Yamanashi)': 'Está junto al monte Fuji, en la región de los Cinco Lagos: encaja con una excursión al Fuji.', 'Nagakute (Aichi)': 'Está en la región de Nagoya (Aichi); conviene mirarlo según el tramo de la ruta entre Tokio y Osaka.', 'Tama (Tokio)': 'Está en el oeste del área metropolitana de Tokio; se llega desde la ciudad.', 'Shima (Mie)': 'Está en la península de Shima (Mie), lejos de las rutas clásicas: requiere dedicarle tiempo.', 'Kuwana (Mie)': 'Está en Mie, cerca de Nagoya; encaja si pasas por esa zona.', 'Nikko (Tochigi)': 'Está en Nikko (Tochigi), al norte de Tokio, una zona que se suele visitar por sus templos y su naturaleza.', 'Kioto': 'Está en Kioto, así que se combina fácilmente con el resto de la ciudad.' };
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').replace(/-nikko-edomura$/, '');
const fichaRica = ({ titulo, ante, lead, foto, alt, bloques, enlaces, ctaHtml, miga }) => `<article class="fr"><header class="fr-h"><img src="${esc(FT(foto))}" alt="${esc(alt)} (imagen de archivo)" width="640" height="360"><div class="fr-t w"><p class="fr-a">${esc(ante)}</p><h1>${esc(titulo)}</h1><p>${esc(lead)}</p></div></header>
  <div class="w fr-b">${miga}${AVISO}${bloques.map(([h, t]) => `<section class="fr-s"><h2>${esc(h)}</h2>${t}</section>`).join('')}${ctaHtml}<p class="fr-r">${enlaces}</p></div></article>`;
const FOTO_EXP = { 'alquiler-kimono': ['kimono', 'Kioto, kimono'], 'ceremonia-te-kioto': ['koto', 'Interior japonés'], 'samurai': ['kiyomizu', 'Templo en Kioto'], 'entrenamiento-sumo': ['asakusa', 'Calle de Tokio'], 'taller-kintsugi': ['kioto-yasaka', 'Calle de Kioto'], 'buceo-okinawa': ['fuji-lago', 'Paisaje de lago y montaña'], 'esquiar': ['onsen', 'Onsen con vapor'], 'excursion-monte-fuji': ['fuji-chureito', 'Fuji y pagoda'], 'dormir-templo-budista': ['jizo', 'Estatua jizō'], 'kyudo-tiro-con-arco': ['sensoji', 'Templo en Tokio'] };
const AVISO = '<p class="aviso-demo" role="note"><strong>Demo.</strong> Resumen basado en la ficha pública de Japonal consultada el 29 de noviembre de 2026. La ficha original conserva su dirección y su contenido; precios, duraciones y condiciones se consultan allí y no se reproducen en esta maqueta.</p>';
const img = (k) => k ? `<figure class="jc-amb"><img src="${esc(new URL('../img/f/' + k + '-640.webp', import.meta.url).href)}" alt="Imagen de archivo relacionada con la experiencia" loading="lazy" width="640"><figcaption class="peq suave">Imagen de archivo, no es de Japonal.</figcaption></figure>` : '';
const cta = (x) => `<p class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje con esta experiencia</a> <a class="btn sec2" href="${ORIGEN}${x ? x + '/' : ''}" target="_blank" rel="noopener noreferrer">Ver la ficha original en japonal.com</a></p>`;
const migas = (ult, enl) => `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › ${enl ? `<a href="${href('experiencias-japon/')}">Experiencias</a> › ` : ''}<span aria-current="page">${esc(ult)}</span></nav>`;

export function vistaExperiencias(p) {
  const s = p.split('/')[1] || '';
  if (!s) {
    const FOTO = {'alquiler-kimono':['kimono','Kioto, kimono'],'ceremonia-te-kioto':['koto','Interior japonés con shōji'],'excursion-monte-fuji':['fuji-chureito','Fuji y pagoda Chureito'],'dormir-templo-budista':['jizo','Estatua jizō en un templo'],'esquiar':['onsen','Onsen con vapor']};
    const TONO = { samurai: 'tn1', 'entrenamiento-sumo': 'tn2', 'taller-kintsugi': 'tn3', 'buceo-okinawa': 'tn4', 'kyudo-tiro-con-arco': 'tn5', parques: 'tn2' };
    const corta = (t) => { const f = t.split(/[.;]| y /)[0]; return f.length > 110 ? f.slice(0, 107).replace(/\s+\S*$/, '') + '…' : f; };
    const px = (s, t, r, url, cta2) => { const f = FOTO[s]; const bg = f ? `<img src="${esc(new URL('../img/f/' + f[0] + '-640.webp', import.meta.url).href)}" alt="${esc(f[1])} (imagen de archivo)" loading="lazy" width="640" height="800">` : `<span class="px-t ${TONO[s] || 'tn1'}" aria-hidden="true"><em>Foto pendiente</em></span>`;
      return `<a class="px" href="${url}">${bg}<span class="px-c"><b>${esc(t)}</b><span>${esc(corta(r))}</span><i>${cta2}<span class="sr">: ${esc(t)}</span></i></span></a>`; };
    const tarj = EXPERIENCIAS_J.map((x) => px(x.s, x.t, x.r, href('experiencias-japon/' + x.s + '/'), 'Ver la experiencia')).join('')
      + px('parques', 'Parques de atracciones y temáticos', 'Diez parques para comparar, de Disney a Ghibli Park.', href('experiencias-japon/parques-atracciones-tematicos/'), 'Ver los diez parques');
    return { titulo: 'Experiencias en Japón: actividades únicas para tu viaje | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('Experiencias')}<p class="ante">Actividades que ofrece Japonal</p><h1>Experiencias en Japón</h1>
      <p class="lead">Kimono, té, samurái, sumo, esquí y mucho más: actividades que se pueden añadir a tu ruta.</p>${AVISO}<p class="peq suave">Fotos de archivo orientativas; las experiencias sin foto la tendrán cuando Japonal aporte material propio.</p><div class="px-g" style="margin-top:24px">${tarj}</div>
      <p style="margin-top:18px">¿Buscas algo más para aprender antes de viajar? <a href="${href('descubre-japon/')}">Descubre Japón</a> reúne experiencias interactivas gratuitas, distintas de estas actividades.</p></div></section>` };
  }
  if (s === 'parques-atracciones-tematicos') {
    const ps = p.split('/')[2];
    if (ps) {
      const q = PARQUES.find((z) => slug(z.n) === ps);
      if (!q) return { titulo: 'Parque no encontrado | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('No encontrado', true)}<h1>No encontramos ese parque</h1><p><a class="btn" href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Ver los diez parques</a></p></div></section>` };
      const otros = PARQUES.filter((z) => z !== q).slice(0, 3).map((z) => `<a href="${href('experiencias-japon/parques-atracciones-tematicos/' + slug(z.n) + '/')}">${esc(z.n)}</a>`).join(' · ');
      return { titulo: `${q.n}: qué es y cómo encaja en tu ruta | Japonal`, post: null, html: fichaRica({ titulo: q.n, ante: 'Parques de atracciones y temáticos · ' + q.l, lead: q.d, foto: FOTO_PARQUE[slug(q.n)], alt: q.l,
        miga: `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('experiencias-japon/')}">Experiencias</a> › <a href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Parques</a> › <span aria-current="page">${esc(q.n)}</span></nav>`,
        bloques: [['Qué es', `<p>${esc(q.d)} Es uno de los diez parques que reúne la ficha original de Japonal.</p>`], ['Dónde está y cómo encaja en tu ruta', `<p><b>${esc(q.l)}.</b> ${esc(ZONA[q.l] || '')}</p><p>Si lo quieres añadir, lo decidimos con el resto del viaje: qué día, cuánto tiempo dedicarle y qué se deja fuera.</p>`], ['Antes de decidir', '<ul><li>Horarios, entradas, precios y días de cierre: se confirman en la web oficial del parque; aquí no se muestran.</li><li>Consulta las condiciones de la ficha original de Japonal antes de reservar.</li><li>Un día de parque ocupa casi toda la jornada: cuenta con ello al repartir los días.</li></ul>']],
        enlaces: `Otros parques: ${otros}. <a href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Ver los diez</a>`, ctaHtml: cta('parques-atracciones-tematicos') }) };
    }
    const tp = PARQUES.map((z) => `<a class="px" href="${href('experiencias-japon/parques-atracciones-tematicos/' + slug(z.n) + '/')}"><img src="${esc(FT(FOTO_PARQUE[slug(z.n)]))}" alt="${esc(z.l)} (imagen de archivo)" loading="lazy" width="640" height="800"><span class="px-c"><b>${esc(z.n)}</b><span>${esc(z.l)} · ${esc(z.d)}</span><i>Ver el parque<span class="sr">: ${esc(z.n)}</span></i></span></a>`).join('');
    return { titulo: 'Parques de atracciones y temáticos de Japón | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('Parques de atracciones y temáticos', true)}<p class="ante">Experiencias</p><h1>Parques de atracciones y temáticos de Japón</h1>
      <p class="lead">Los diez parques que desarrolla la ficha original de Japonal, cada uno con su página.</p>${AVISO}<p class="peq suave">Fotos de archivo orientativas, no de cada parque.</p><div class="px-g" style="margin-top:20px">${tp}</div>${cta('parques-atracciones-tematicos')}</div></section>` };
  }
  const x = EXPERIENCIAS_J.find((e) => e.s === s);
  if (!x) return { titulo: 'Experiencia no encontrada | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('No encontrada', true)}<h1>No encontramos esa experiencia</h1><p><a class="btn" href="${href('experiencias-japon/')}">Ver todas las experiencias</a></p></div></section>` };
  const rel = EXPERIENCIAS_J.filter((z) => z !== x).slice(0, 3).map((z) => `<a href="${href('experiencias-japon/' + z.s + '/')}">${esc(z.t)}</a>`).join(' · ');
  const f = FOTO_EXP[x.s] || ['tokio', 'Japón'];
  return { titulo: `${x.t} | Experiencias en Japón | Japonal`, post: null, html: fichaRica({ titulo: x.t, ante: 'Experiencia', lead: x.r, foto: f[0], alt: f[1], miga: migas(x.t, true),
    bloques: [['Qué incluye, según la ficha', `<p>${esc(x.r)}</p>`], ['Cómo encaja en tu viaje', '<p>Se añade a la ruta como una actividad más: la colocamos en el día y la ciudad que mejor le sientan, y ajustamos el resto para que no vaya con prisas.</p>'], ['Antes de reservar', '<ul><li>Precios, duración, idiomas, edad mínima y condiciones: se consultan en la ficha original de Japonal; aquí no se reproducen.</li><li>La disponibilidad depende de la fecha y de la ciudad.</li></ul>']],
    enlaces: `Más experiencias: ${rel}. <a href="${href('experiencias-japon/')}">Ver todas</a>`, ctaHtml: cta(x.s) }) };
}
