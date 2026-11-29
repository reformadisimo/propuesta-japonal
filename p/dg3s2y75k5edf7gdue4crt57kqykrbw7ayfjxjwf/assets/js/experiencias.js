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
    return { titulo: 'Parques de atracciones y temáticos de Japón | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('Parques de atracciones y temáticos', true)}<p class="ante">Experiencias</p><h1>Parques de atracciones y temáticos de Japón</h1>
      <p class="lead">Los diez parques que desarrolla la ficha original de Japonal, presentados de forma comparable.</p>${AVISO}
      <ul class="dj-ol" style="margin-top:20px">${PARQUES.map((x) => `<li class="dj-o"><div class="dj-od" style="border-radius:12px"><p class="dj-on">${esc(x.n)}</p><p class="dj-or">${esc(x.l)}</p><p>${esc(x.d)}</p></div></li>`).join('')}</ul>${cta('parques-atracciones-tematicos')}</div></section>` };
  }
  const x = EXPERIENCIAS_J.find((e) => e.s === s);
  if (!x) return { titulo: 'Experiencia no encontrada | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('No encontrada', true)}<h1>No encontramos esa experiencia</h1><p><a class="btn" href="${href('experiencias-japon/')}">Ver todas las experiencias</a></p></div></section>` };
  return { titulo: `${x.t} | Experiencias en Japón | Japonal`, post: null, html: `<section class="sec"><div class="w" style="max-width:860px">${migas(x.t, true)}<p class="ante">Experiencia</p><h1>${esc(x.t)}</h1><p class="lead">${esc(x.r)}</p>${img(x.img)}${AVISO}${cta(x.s)}
    <p><a href="${href('experiencias-japon/')}">‹ Todas las experiencias</a></p></div></section>` };
}
