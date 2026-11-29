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
  <div class="w fr-b">${miga}${bloques.map(([h, t]) => `<section class="fr-s"><h2>${esc(h)}</h2>${t}</section>`).join('')}${ctaHtml}<p class="fr-r">${enlaces}</p></div></article>`;
const FOTO_EXP = { 'alquiler-kimono': ['kimono', 'Kioto, kimono'], 'ceremonia-te-kioto': ['koto', 'Interior japonés'], 'samurai': ['kiyomizu', 'Templo en Kioto'], 'entrenamiento-sumo': ['asakusa', 'Calle de Tokio'], 'taller-kintsugi': ['kioto-yasaka', 'Calle de Kioto'], 'buceo-okinawa': ['fuji-lago', 'Paisaje de lago y montaña'], 'esquiar': ['onsen', 'Onsen con vapor'], 'excursion-monte-fuji': ['fuji-chureito', 'Fuji y pagoda'], 'dormir-templo-budista': ['jizo', 'Estatua jizō'], 'kyudo-tiro-con-arco': ['sensoji', 'Templo en Tokio'] };

/* Contenido por parque, resumido con palabras propias de la ficha pública de Japonal (consultada el 29-11-2026) y completado solo con geografía básica.
   Sin precios ni horarios: se remite al sitio oficial del recinto. */
const DET = {
  'universal-studios-japan': { z: 'Osaka', tema: 'Cine y atracciones', url: 'https://www.usj.co.jp/web/en/us/', ra: 'Osaka',
    acceso: 'Se llega a la estación Universal City, en la línea JR Yumesaki.',
    que: 'Un parque inspirado en el cine, con áreas dedicadas a Harry Potter y a los Minions, la montaña rusa The Flying Dinosaur, espectáculos en vivo y restauración temática.',
    para: 'Aficionados al cine y a Harry Potter, amantes de las emociones fuertes y familias.', no: 'Si buscas algo tranquilo o dispones de poco tiempo en Osaka, pide que lo valoremos contra el resto del día.',
    consejo: 'Mira el calendario oficial antes de fijar el día. Los pases exprés dan acceso prioritario a algunas atracciones.' },
  'tokyo-disneysea': { z: 'Tokio', tema: 'Áreas temáticas marítimas', url: 'https://www.tokyodisneyresort.jp/en/tds/', ra: 'Tokio',
    acceso: 'Está en Urayasu (Chiba) y se llega a la estación Maihama, en la línea JR Keiyo.',
    que: 'Un parque de temática marítima con siete áreas, entre ellas Mermaid Lagoon y Lost River Delta. Destaca Journey to the Center of the Earth y la entrada, inspirada en Venecia, con espectáculos acuáticos y fuegos artificiales.',
    para: 'Adultos y familias que quieren una propuesta distinta al Disney clásico.', no: 'Si solo quieres ver personajes clásicos de Disney, quizá te encaje mejor Tokyo Disneyland.',
    consejo: 'Hay pases de varios días y descuentos para grupos numerosos; consúltalos en la web oficial.' },
  'tokyo-disneyland': { z: 'Tokio', tema: 'Parque clásico de Disney', url: 'https://www.tokyodisneyresort.jp/en/tdl/', ra: 'Tokio',
    acceso: 'Comparte estación con DisneySea: Maihama, en Urayasu (Chiba).',
    que: 'El parque Disney clásico, con siete áreas que van de Tomorrowland a Fantasyland. Entre sus atracciones están Pooh\'s Hunny Hunt y Enchanted Tiki Room, además de un desfile de personajes y fuegos artificiales sobre el castillo.',
    para: 'Familias con niños y aficionados a Disney.', no: 'Si ya conoces un parque Disney y buscas algo propio de Japón, valora DisneySea u otros recintos de esta lista.',
    consejo: 'Combina bien con DisneySea; si quieres ver los dos, conviene mirar entradas de varios días.' },
  'fuji-q-highland': { z: 'Fuji', tema: 'Montañas rusas extremas', url: 'https://www.fujiq.jp/en/', ra: 'Fuji',
    acceso: 'Está en Fujiyoshida (Yamanashi), al pie del monte Fuji. Se llega a la estación Fujikyu Highland, en la línea Fujikyuko.',
    que: 'Un parque centrado en montañas rusas extremas, como Takabisha y Eejanaika, con atracciones temáticas como una casa encantada y un laberinto de Evangelion.',
    para: 'Aficionados a la adrenalina y a la ingeniería de montañas rusas.', no: 'Si no te gustan las alturas ni las velocidades fuertes, no es tu parque.',
    consejo: 'Las vistas del Fuji dependen del tiempo: elige, si puedes, un día despejado. Hay descuentos para grupos.' },
  'ghibli-park': { z: 'Nagoya', tema: 'Cine y escenarios Ghibli', url: 'https://ghibli-park.jp/en/', ra: 'Nagoya',
    acceso: 'Está en Nagakute (Aichi), cerca de Nagoya. No es el Museo Ghibli, que se encuentra en Mitaka (Tokio).',
    que: 'Recreaciones a tamaño real de escenarios de las películas de Miyazaki, como Mi vecino Totoro, El viaje de Chihiro o La princesa Mononoke, con talleres, exposiciones interactivas y comida inspirada en las películas.',
    para: 'Aficionados al anime y al estudio Ghibli, y fotógrafos.', no: 'Queda lejos de las rutas clásicas Tokio-Kioto-Osaka: requiere dedicarle un tramo.',
    consejo: 'Revisa el calendario oficial y la disponibilidad de los talleres. Hay descuentos para personas mayores.' },
  'sanrio-puroland': { z: 'Tokio', tema: 'Personajes y espectáculos', url: 'https://www.puroland.jp/', ra: 'Tokio',
    acceso: 'Está en Tama (Tokio). Se llega a la estación Tama-Center, en las líneas Keio y Odakyu.',
    que: 'Un parque cubierto dedicado a personajes de Sanrio como Hello Kitty, My Melody y Cinnamoroll, con un árbol de deseos, zonas temáticas, espectáculos en vivo y una gran tienda de recuerdos.',
    para: 'Aficionados a Sanrio y al estilo kawaii, familias con niños pequeños y quien quiere una opción bajo techo.', no: 'Si no te interesan los personajes de Sanrio, no te dará mucho.',
    consejo: 'Conviene comprar las entradas con antelación y mirar los espectáculos del día. El horario cambia entre semana y fin de semana.' },
  'shima-spain-village': { z: 'Nagoya', tema: 'Parque temático español', url: 'https://www.parque-net.com/', ra: 'Nagoya',
    acceso: 'Está en Shima (Mie). La estación más cercana es Ugata, en la línea Kintetsu Shima, y de allí hay autobuses al parque.',
    que: 'Un parque que recrea la arquitectura y el ambiente de España en zonas regionales, con flamenco, fiestas tradicionales, gastronomía española y las montañas rusas Gran Montserrat y Pirate\'s Blast.',
    para: 'Quien busca algo temático y cultural y disfruta de la gastronomía española.', no: 'Queda lejos de las rutas habituales y depende de autobuses desde la estación.',
    consejo: 'Hay espectáculos en directo durante el día. Planifica el transporte desde la estación.' },
  'nagashima-spa-land': { z: 'Nagoya', tema: 'Atracciones y balneario', url: 'https://www.nagashima-onsen.co.jp/', ra: 'Nagoya',
    acceso: 'Está en Kuwana (Mie), bien comunicado con las ciudades de la región por autobús y tren.',
    que: 'Un parque de atracciones con montañas rusas y un balneario termal. Destaca Steel Dragon 2000, durante años la montaña rusa más larga del mundo, además de carruseles, casas encantadas y atracciones acuáticas.',
    para: 'Quien busca emociones fuertes y, después, descanso en un balneario.', no: 'Si prefieres un día solo de parque o solo de spa, valora el tiempo que cada cosa te quita.',
    consejo: 'Los paquetes que combinan parque y spa suelen salir más económicos. El horario cambia entre semana y fin de semana.' },
  'edo-wonderland': { z: 'Nikko', tema: 'Período Edo', url: 'https://edowonderland.net/en/', ra: 'Nikko',
    acceso: 'Está en Nikko (Tochigi), a unas horas de Tokio, y se llega en tren y autobús.',
    que: 'Una recreación de la época Edo, con calles y casas tradicionales, samuráis y ninjas, tiro con arco, juegos tradicionales, teatro kabuki y una experiencia de entrenamiento ninja. Se pueden alquilar kimonos y trajes de época.',
    para: 'Interesados en la historia de Japón, familias y quien quiere actividades interactivas.', no: 'Si dispones de pocos días en Tokio, el desplazamiento a Nikko puede comerte la jornada.',
    consejo: 'Los actores representan escenas a diario: consulta el calendario oficial para saber cuándo.' },
  'toei-kyoto-studio-park': { z: 'Kioto', tema: 'Cine de época y decorados', url: 'https://www.toei-eigamura.com/', ra: 'Kioto',
    acceso: 'Está en el distrito de Ukyo, en Kioto, cerca de varias estaciones de tren.',
    que: 'Un parque con decorados reales de rodaje de dramas de época (jidaigeki), espectáculos de batallas samuráis y acrobacias ninja, sesiones de maquillaje y vestuario y museos sobre cine y efectos especiales.',
    para: 'Cinéfilos, aficionados a los dramas históricos y quien quiere ver el detrás de cámaras del cine japonés.', no: 'Si ya vas justo de días en Kioto, compite con templos y barrios de la ciudad.',
    consejo: 'Revisa los espectáculos y las sesiones de vestuario, que pueden tener horarios limitados. Hay descuentos para grupos.' },
};
const ZONAS = ['Osaka', 'Tokio', 'Fuji', 'Nagoya', 'Kioto', 'Nikko'];
const COMPARA = [['Cine y dramas históricos', ['toei-kyoto-studio-park']], ['Cultura tradicional e historia', ['edo-wonderland']], ['Emociones extremas', ['fuji-q-highland', 'nagashima-spa-land']], ['Magia y familia', ['tokyo-disneysea', 'tokyo-disneyland']], ['Anime y cultura pop', ['ghibli-park', 'sanrio-puroland']], ['Una experiencia temática única', ['shima-spain-village']]];
const ruta = []; // interés guardado solo en memoria (la demo no usa almacenamiento del navegador)
export const bloqueParque = (q, i, alt) => { const k = slug(q.n), d = DET[k], f = FT(FOTO_PARQUE[k]);
  return `<article class="pk ${alt ? 'pk-r' : ''}" id="${k}" data-z="${d.z}"><figure><img src="${esc(f)}" alt="${esc(q.l)} (imagen de archivo)" loading="lazy" width="640" height="800"><figcaption class="peq suave">${esc(d.z)}: imagen de archivo, no es del parque.</figcaption></figure>
  <div class="pk-t"><p class="pk-n">${String(i + 1).padStart(2, '0')} · ${esc(d.z)} · ${esc(d.tema)}</p><h3>${esc(q.n)}</h3><p class="pk-l">${esc(q.l)}</p>
  <p>${esc(d.que)}</p><p><b>Para quién encaja.</b> ${esc(d.para)}</p><p><b>Cuándo no conviene.</b> ${esc(d.no)}</p><p><b>Cómo llegar.</b> ${esc(d.acceso)}</p>
  <details class="pk-d"><summary>Ficha práctica</summary><ul><li>${esc(d.consejo)}</li><li>Entradas, precios, horarios y días de cierre: consúltalos el día en la web oficial del recinto.</li></ul></details>
  <p class="pk-b"><a class="btn sec2" href="${esc(d.url)}" target="_blank" rel="noopener">Sitio oficial<span class="sr"> de ${esc(q.n)} (se abre en otra pestaña)</span></a> <button type="button" class="btn sec2 pk-add" data-k="${k}" aria-pressed="false">Añadir a mi ruta</button> <a class="enlace" href="${href('experiencias-japon/parques-atracciones-tematicos/' + k + '/')}">Ver solo este parque</a></p></div></article>`; };
export const ligarParques = () => { document.querySelectorAll('.pk-add').forEach((b) => { const k = b.dataset.k; b.setAttribute('aria-pressed', ruta.includes(k)); b.textContent = ruta.includes(k) ? 'En mi ruta' : 'Añadir a mi ruta'; b.addEventListener('click', () => { const i = ruta.indexOf(k); if (i < 0) ruta.push(k); else ruta.splice(i, 1); document.querySelectorAll('.pk-add').forEach((x) => { const on = ruta.includes(x.dataset.k); x.setAttribute('aria-pressed', on); x.textContent = on ? 'En mi ruta' : 'Añadir a mi ruta'; }); const c = document.getElementById('pk-n'); if (c) c.textContent = ruta.length ? `${ruta.length} parque${ruta.length > 1 ? 's' : ''} en tu ruta` : 'Aún no has añadido ninguno'; }); });
  document.querySelectorAll('.pk-z button').forEach((b) => b.addEventListener('click', () => { const z = b.dataset.z; const on = b.getAttribute('aria-pressed') !== 'true'; document.querySelectorAll('.pk-z button').forEach((x) => x.setAttribute('aria-pressed', 'false')); if (on) b.setAttribute('aria-pressed', 'true'); document.querySelectorAll('.pk').forEach((a) => { a.hidden = on && a.dataset.z !== z; }); const f = document.querySelector('.pk:not([hidden])'); if (on && f) f.scrollIntoView({ block: 'start' }); })); };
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
    const miga = (extra) => `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('experiencias-japon/')}">Experiencias</a> › ${extra}</nav>`;
    if (ps) {
      const i = PARQUES.findIndex((z) => slug(z.n) === ps), q = PARQUES[i];
      if (!q) return { titulo: 'Parque no encontrado | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('No encontrado', true)}<h1>No encontramos ese parque</h1><p><a class="btn" href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Ver los diez parques</a></p></div></section>` };
      const k = slug(q.n), d = DET[k];
      const otros = PARQUES.filter((z) => z !== q && DET[slug(z.n)].z === d.z).concat(PARQUES.filter((z) => z !== q && DET[slug(z.n)].z !== d.z)).slice(0, 3).map((z) => `<a href="${href('experiencias-japon/parques-atracciones-tematicos/' + slug(z.n) + '/')}">${esc(z.n)}</a>`).join(' · ');
      return { titulo: `${q.n}: dónde está, para quién encaja y cómo llegar | Japonal`, post: ligarParques, html: `<article class="fr"><header class="fr-h"><img src="${esc(new URL('../img/f/' + FOTO_PARQUE[k] + '.webp', import.meta.url).href)}" alt="${esc(q.l)} (imagen de archivo)" width="1400" height="788"><div class="fr-t w"><p class="fr-a">Parques de atracciones y temáticos · ${esc(d.z)}</p><h1>${esc(q.n)}</h1><p>${esc(q.l)} · ${esc(d.tema)}</p></div></header>
      <div class="w fr-b">${miga(`<a href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Parques</a> › <span aria-current="page">${esc(q.n)}</span>`)}<div class="pk-uno">${bloqueParque(q, i, false)}</div>
      <section class="fr-s"><h2>Cómo encaja en tu ruta</h2><p>Se coloca en el tramo del viaje que pasa por ${esc(d.ra)}: lo decidimos contigo según los días que tengas y lo que ya quieras ver en la zona, sin forzar el calendario.</p></section>
      ${cta('parques-atracciones-tematicos')}<p class="fr-r">Otros parques: ${otros}. <a href="${href('experiencias-japon/parques-atracciones-tematicos/')}">Ver los diez, con comparativa</a></p></div></article>` };
    }
    const anc = ZONAS.map((z) => `<button type="button" data-z="${z}" aria-pressed="false">${z}</button>`).join('');
    const cmp = COMPARA.map(([t, ks]) => `<tr><th scope="row">${t}</th><td>${ks.map((k) => { const q = PARQUES.find((z) => slug(z.n) === k); return `<a href="#${k}">${esc(q.n)}</a>`; }).join(' · ')}</td></tr>`).join('');
    return { titulo: '10 parques de atracciones y temáticos para descubrir en Japón | Japonal', post: ligarParques, html: `<article class="fr"><header class="fr-h"><img src="${esc(new URL('../img/f/tokio.webp', import.meta.url).href)}" alt="Tokio de noche (imagen de archivo)" width="1400" height="788"><div class="fr-t w"><p class="fr-a">Experiencias</p><h1>10 parques para descubrir en Japón</h1><p>Elige según tu ruta, tus intereses y los días que tengas.</p></div></header>
    <div class="w fr-b">${miga('<span aria-current="page">Parques</span>')}
    <p class="lead">Del cine de Osaka a las montañas rusas junto al Fuji, de los decorados de samuráis de Kioto al parque de España en Mie. Elige tu zona y mira qué te encaja.</p>
    <div class="pk-z" role="group" aria-label="Filtrar por zona"><span class="peq suave">Filtra por zona:</span> ${anc}</div>
    <p class="peq suave" id="pk-n" aria-live="polite">Aún no has añadido ninguno</p>
    <div class="pk-g">${PARQUES.map((q, i) => bloqueParque(q, i, i % 2 === 1)).join('')}</div>
    <section class="fr-s" id="comparativa"><h2>¿Cuál te conviene según lo que buscas?</h2><div class="fx-tabla-w"><table class="fx-tabla"><tbody>${cmp}</tbody></table></div><p>El mejor parque depende de tus gustos, del tiempo que tengas y de cuánto quieras desplazarte.</p></section>
    <section class="fr-s"><h2>Por qué hacerlo con Japonal</h2><p>Un equipo especializado en Japón te acompaña en todo el proceso, propone experiencias auténticas y te atiende durante el viaje, también por WhatsApp una vez estés allí.</p></section>
    ${cta('parques-atracciones-tematicos')}<p class="fr-r">Los datos de entradas, horarios y cierres cambian: compruébalos siempre en la web oficial de cada parque.</p></div></article>` };
  }
  const x = EXPERIENCIAS_J.find((e) => e.s === s);
  if (!x) return { titulo: 'Experiencia no encontrada | Japonal', post: null, html: `<section class="sec"><div class="w">${migas('No encontrada', true)}<h1>No encontramos esa experiencia</h1><p><a class="btn" href="${href('experiencias-japon/')}">Ver todas las experiencias</a></p></div></section>` };
  const rel = EXPERIENCIAS_J.filter((z) => z !== x).slice(0, 3).map((z) => `<a href="${href('experiencias-japon/' + z.s + '/')}">${esc(z.t)}</a>`).join(' · ');
  const f = FOTO_EXP[x.s] || ['tokio', 'Japón'];
  return { titulo: `${x.t} | Experiencias en Japón | Japonal`, post: null, html: fichaRica({ titulo: x.t, ante: 'Experiencia', lead: x.r, foto: f[0], alt: f[1], miga: migas(x.t, true),
    bloques: [['Qué incluye, según la ficha', `<p>${esc(x.r)}</p>`], ['Cómo encaja en tu viaje', '<p>Se añade a la ruta como una actividad más: la colocamos en el día y la ciudad que mejor le sientan, y ajustamos el resto para que no vaya con prisas.</p>'], ['Antes de reservar', '<ul><li>Precios, duración, idiomas, edad mínima y condiciones: se consultan en la ficha original de Japonal; aquí no se reproducen.</li><li>La disponibilidad depende de la fecha y de la ciudad.</li></ul>']],
    enlaces: `Más experiencias: ${rel}. <a href="${href('experiencias-japon/')}">Ver todas</a>`, ctaHtml: cta(x.s) }) };
}
