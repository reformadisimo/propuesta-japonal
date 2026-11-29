/* Vistas de las 12 URL públicas de Japonal que faltaban en la demo.
   Texto parafraseado de japonal.com (consultado el 29-11-2026). Precios "desde" y duraciones: datos publicados por Japonal, por validar.
   Sin fotografías (pendientes de autorización), sin la promoción de Black Friday y sin nombres de especialistas. */
import { CANALES } from './globales.js';

const CONSULTA = '29-11-2026';
const ORIG = 'https://www.japonal.com/';
const lista = (a) => `<ul class="listado">${a.map((t) => `<li><span>${t}</span></li>`).join('')}</ul>`;
const faq = (a) => a.map(([q, r]) => `<details class="faq-nat"><summary>${q}</summary><p>${r}</p></details>`).join('');
const enlaceOrig = (ruta) => `<a href="${ORIG}${ruta}" target="_blank" rel="noopener">japonal.com/${ruta}<span class="sr"> (se abre en otra pestaña)</span></a>`;
const pend = (items, ruta) => `<div class="pendiente" role="note"><strong>Pendiente de validar con Japonal.</strong><ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul><p class="peq suave" style="margin:8px 0 0">Contenido de ${enlaceOrig(ruta)}, resumido con palabras propias y consultado el ${CONSULTA}. Las fotografías de esta ficha están pendientes de autorización.</p></div>`;

const CSS = `<style>
.fx-res{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));margin:22px 0}
.fx-res .panel{margin:0}.fx-res b{display:block;font-size:22px;line-height:1.2}.fx-res span{font-size:14px;opacity:.8}
.fx-dias{margin:10px 0 0;padding-left:0;list-style:none;display:grid;gap:8px}
.fx-dias li{display:grid;grid-template-columns:96px 1fr;gap:12px;padding:10px 0;border-top:1px solid var(--linea)}
.fx-dias li b{font-weight:700}
@media(max-width:520px){.fx-dias li{grid-template-columns:1fr;gap:2px}}
.fx-dos{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));margin-top:6px}
details.faq-nat{border-top:1px solid var(--linea);padding:12px 0}details.faq-nat:last-of-type{border-bottom:1px solid var(--linea)}
details.faq-nat summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}
details.faq-nat summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.fx-rel{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.fx-tabla{width:100%;border-collapse:collapse;margin:10px 0}.fx-tabla th,.fx-tabla td{text-align:left;padding:10px 8px;border-top:1px solid var(--linea);vertical-align:top}
.fx-tabla caption{text-align:left;font-weight:700;padding-bottom:6px}
.fx-tabla-w{overflow-x:auto}
</style>`;

const pagina = (ante, h1, lead, cuerpo) => `${CSS}<section class="sec"><div class="w" style="max-width:880px"><p class="ante">${ante}</p><h1>${h1}</h1><p class="lead">${lead}</p>${cuerpo}</div></section>`;

const acciones = (href, extra = '') => `<p class="btn-fila" style="margin-top:22px"><a class="btn" href="${href('encuentra-tu-ruta/')}">Adaptar este viaje</a> <a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu idea</a>${extra}</p>`;

const relacionados = (href, actual) => {
  const todos = [['Japón y Maldivas', 'japon-viajes/combinados/maldivas/'], ['Japón y Okinawa', 'japon-viajes/combinados/okinawa/'], ['Japón y Bali', 'japon-viajes/combinados/bali/'], ['Japón y Tailandia', 'japon-viajes/combinados/tailandia/']];
  return `<h2 style="margin-top:28px">Otros combinados</h2><div class="fx-rel">${todos.filter(([, r]) => r !== actual).map(([t, r]) => `<a class="btn sec2" href="${href(r)}">${t}</a>`).join('')}<a class="btn sec2" href="${href('japon-viajes/combinados/')}">Ver todos los combinados</a><a class="btn sec2" href="${href('japon-viajes/')}">Todas las rutas</a></div>`;
};

const resumen = (dur, precio, nota) => `<div class="fx-res"><div class="panel"><span>Duración</span><b>${dur}</b></div><div class="panel"><span>Precio publicado por Japonal</span><b>${precio}</b><span>${nota}</span></div></div>`;

const dias = (a) => `<ol class="fx-dias">${a.map(([d, t]) => `<li><b>${d}</b><span>${t}</span></li>`).join('')}</ol>`;

const heroFoto = (k, alt, ante, h1, lead) => `<header class="fr-h"><img src="${new URL('../img/f/' + k + '.webp', import.meta.url).href}" alt="${alt} (imagen de archivo)" width="1400" height="788"><div class="fr-t w"><p class="fr-a">${ante}</p><h1>${h1}</h1><p>${lead}</p></div></header>`;
const fichaViaje = (href, d, actual) => {
  if (d.foto) { const p = fichaViaje0(href, d, actual); return heroFoto(d.foto[0], d.foto[1], d.ante, d.h1, d.lead) + p.replace(/<section class="sec"><div class="w" style="max-width:880px"><p class="ante">[\s\S]*?<\/p><h1>[\s\S]*?<\/h1><p class="lead">[\s\S]*?<\/p>/, '<section class="sec"><div class="w" style="max-width:880px">'); }
  return fichaViaje0(href, d, actual);
};
const fichaViaje0 = (href, d, actual) => {
  const inc = d.incluye ? `<div class="panel"><h2 style="margin-top:0;font-size:22px">Qué incluye</h2>${lista(d.incluye)}</div>` : '';
  const noinc = `<div class="panel"><h2 style="margin-top:0;font-size:22px">Qué no incluye</h2>${d.noIncluye ? lista(d.noIncluye) : '<p class="suave">La página original no detalla exclusiones. Se confirmaría en la propuesta personalizada.</p>'}</div>`;
  return pagina(d.ante, d.h1, d.lead,
    `${resumen(d.dur, d.precio, d.notaPrecio || 'Orientativo: depende de fechas, hoteles y extras.')}
    <h2>Recorrido</h2>${d.recorrido}
    ${d.exp ? `<h2 style="margin-top:28px">Experiencias</h2>${lista(d.exp)}` : ''}
    <div class="fx-dos" style="margin-top:26px">${inc}${noinc}</div>
    ${d.aloj ? `<h2 style="margin-top:28px">Dónde dormirás</h2>${lista(d.aloj)}` : ''}
    ${d.datos ? `<h2 style="margin-top:28px">Datos del viaje</h2>${lista(d.datos)}` : ''}
    ${d.proceso ? `<h2 style="margin-top:28px">Cómo se organiza</h2>${lista(d.proceso)}` : ''}
    <h2 style="margin-top:28px">Preguntas frecuentes</h2>${faq(d.faq)}
    ${pend(d.pendiente, d.ruta)}
    ${acciones(href, d.extraBtn || '')}${d.relacionados === false ? '' : relacionados(href, actual)}`);
};

const EXP_BASE = ['Kimono en Kioto', 'Ceremonia del té', 'Excursión al monte Fuji', 'teamLab en Tokio', 'Experiencia samurái', 'Entrenamiento de sumo', 'Parque de atracciones', 'Noche en un templo budista'];

const MALDIVAS = {
  ante: 'Combinados', h1: 'Viaje a Japón y Maldivas', lead: 'Japón recorrido a tu ritmo y unos días de descanso en una villa sobre el agua al final.',
  dur: '20 días', precio: 'desde 5.900 € por persona', notaPrecio: 'Con vuelos. Se puede pagar a plazos.', ruta: 'japon-viajes/combinados/maldivas/',
  recorrido: dias([['Osaka', '2 noches. Dotonbori, castillo de Himeji, Namba y Shinsaibashi. Opcional: Universal Studios Japan.'], ['Kioto', '4 noches. Nishiki, Nijo, Pontocho, Fushimi Inari al amanecer y Nara. Higashiyama y Gion. Kinkaku-ji y Arashiyama. Tren bala y tren de montaña hacia Hakone; las maletas viajan solas a Tokio.'], ['Hakone', '1 noche en ryokan con cena y desayuno. Owakudani y barco por el lago Ashi.'], ['Tokio', '5 noches. Torre de Tokio, Shibuya, Meiji, Harajuku, Shinjuku y Odaiba. Excursión a Nikko por libre. Senso-ji, Skytree y Akihabara. Vuelo nocturno a Maldivas.'], ['Maldivas', '4 noches. Lancha rápida desde Malé, villa sobre el agua con todo incluido y vuelo de regreso desde Malé.']]),
  exp: EXP_BASE.slice(0, 6).concat(['Dormir en un templo budista']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7),
  incluye: ['Vuelos de ida y vuelta y el vuelo de Tokio a Maldivas', 'Traslados privados al llegar a Osaka y al salir de Tokio', 'Hoteles céntricos con desayuno en Osaka, Kioto y Tokio', 'Una noche en ryokan con cena y desayuno', 'Villa en Maldivas con todo incluido y lancha rápida', 'Tren bala y pases de transporte (Kansai, Hakone y Nikko)', 'Envío de maletas de Kioto a Tokio', 'Tarjeta SIM y seguro de viaje con cancelación', 'Especialista asignado y asistencia por WhatsApp en español', 'App con el itinerario, Kit Japonal y álbum de fotos'],
  noIncluye: ['Transportes fuera de los pases de tren', 'Comidas no previstas en el presupuesto', 'Excursiones y actividades de pago del resort', 'Check-in y elección de asiento', 'Entradas a templos, museos y atracciones, salvo las indicadas'],
  faq: [['¿Cuánto cuesta?', 'Desde 5.900 € por persona, con los conceptos incluidos de arriba. Es un precio orientativo.'], ['¿Cuánto dura el vuelo?', 'Unos 7.600 km y entre 12 y 16 horas, con una escala. No hay vuelo directo.'], ['¿Japón o Maldivas primero?', 'Lo habitual es Japón primero y terminar con descanso en la playa.'], ['¿Es un viaje en grupo?', 'No. Se viaja por libre y se pueden añadir visitas con guía en español.'], ['¿Puedo cambiar Maldivas por otra playa?', 'Sí: Okinawa (sin salir de Japón), Bali o Tailandia.'], ['¿Sirve para una luna de miel?', 'Sí. Hay una ruta pensada para novios, con otra duración y otro precio.'], ['¿Qué moneda llevo?', 'En Maldivas los resorts cobran en dólares o con tarjeta. En Japón conviene llevar yenes en efectivo.']],
  pendiente: ['El precio y la duración son datos publicados por Japonal; se revalidan antes de publicar.', 'Los viajes con visado, vacunas o requisitos de entrada se consultan siempre en la fuente oficial.', 'Las experiencias opcionales se eligen unos 70 días antes de salir, según Japonal.'],
};
MALDIVAS.exp = ['Kimono en Kioto', 'Ceremonia del té', 'Excursión al monte Fuji', 'teamLab en Tokio', 'Experiencia samurái', 'Entrenamiento de sumo', 'Parque de atracciones', 'Dormir en un templo budista'];
MALDIVAS.extraBtn = '';
/* Bloques añadidos tras comparar con la ficha pública de Japonal (29-nov): alojamiento, datos del destino y proceso, con palabras propias y sin precios ni promociones. */
const PROCESO = ['Cuentas tu idea (fechas, acompañantes, ritmo) y un especialista de Japonal se pone en contacto.', 'La ruta se ajusta a tu medida: ciudades, noches y alojamientos se pueden cambiar.', 'Unos 70 días antes de salir se eligen las experiencias opcionales.', 'Un mes antes llega el Kit Japonal; al aterrizar se abre el chat de WhatsApp con el equipo de Tokio.'];
MALDIVAS.aloj = ['Osaka, Kioto y Tokio: hoteles céntricos con desayuno.', 'Hakone: ryokan con cena kaiseki, desayuno japonés y suelo de tatami; con onsen privado como opción para parejas o viajeros con tatuajes.', 'Maldivas: villa sobre el agua con todo incluido. Resorts propuestos: OBLU Xperience Ailafushi, Sheraton Full Moon, Kuramathi y Centara Ras Fushi (este, solo adultos).'];
MALDIVAS.datos = ['Archipiélago de más de mil islas, a unos 7.600 km de Tokio; casi cada resort ocupa una isla entera.', 'El régimen es todo incluido porque en la isla no hay otros sitios donde comer.', 'Muchas nacionalidades obtienen el visado a la llegada; hay formulario en línea. Comprobar siempre en fuente oficial.', 'Se llega al resort en lancha rápida o hidroavión desde Malé.', 'Si prefieres la playa al principio, se puede invertir el orden.'];
MALDIVAS.proceso = PROCESO;


const OKINAWA = {
  ante: 'Combinados', h1: 'Viaje a Japón y Okinawa', lead: 'Un recorrido clásico por el interior de Japón y cinco días en las islas del sur, entre playas y cultura de Ryukyu.',
  dur: '20 días en la ficha (21 en el listado)', precio: 'desde 3.500 € por persona (4.300 € en el listado)', notaPrecio: 'La ficha y el listado de combinados publican cifras distintas.', ruta: 'japon-viajes/combinados/okinawa/',
  recorrido: dias([['Días 1-2', 'Vuelo y llegada a Tokio, con tiempo para adaptarse.'], ['Días 3-4', 'Asakusa, Ueno y Akihabara. Harajuku, Shibuya y Shinjuku.'], ['Día 5', 'Hakone: huevos negros, barco hasta el torii flotante y noche en ryokan con onsen.'], ['Días 6-10', 'Kioto (Nijo, Nishiki, Pontocho, Higashiyama con kimono, Kinkaku-ji, Arashiyama, Fushimi Inari y Nara) y Osaka (takoyaki, castillo y Dotonbori).'], ['Días 11-14', 'Takayama, Shirakawa-go y Kanazawa (Kenrokuen, barrio samurái, mercado Omicho y matcha). Tren de vuelta a Tokio.'], ['Días 15-20', 'Vuelo a Okinawa. Playas, traslado desde el aeropuerto de Naha y tiempo libre.']]),
  exp: ['Ceremonia del té y entrenamiento de sumo', 'Experiencia samurái y clase de kintsugi', 'Kimono en Kioto', 'Acuario Churaumi, en Okinawa', 'Snorkel con tortugas', 'Cocina japonesa y de Okinawa: ramen, tempura, sashimi'],
  incluye: ['Vuelos internacionales, directos o con escala', 'Pase ilimitado de trenes, con tren bala y ferry', 'Hoteles céntricos', 'Una noche en ryokan con onsen', 'Tarjeta SIM con datos ilimitados', 'Asesoramiento personalizado y guía de Japonal', 'Teléfono de asistencia médica 24 horas en castellano', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Cuál es la mejor época para Okinawa?', 'De octubre a mayo, con temperaturas agradables y menos turistas, según Japonal.'], ['¿Cómo se viaja de Tokio a Okinawa?', 'Japonal orienta sobre las opciones, por avión o ferri.'], ['¿Se puede personalizar?', 'Sí. El itinerario es una propuesta orientativa y el precio se ajusta con un presupuesto personalizado.']],
  pendiente: ['Duración y precio: el listado de combinados dice 21 días y desde 4.300 €; la ficha dice 20 días y desde 3.500 €. Japonal debe confirmar cuál vale.', 'La ficha original no incluye una lista de exclusiones.', 'La web describe el acuario Churaumi con una afirmación de tamaño que habría que comprobar antes de repetirla.'],
};

const TAILANDIA = {
  ante: 'Combinados', h1: 'Viaje a Japón y Tailandia', lead: 'Japón clásico y cinco días de playa, selva y templos en Phuket para terminar.',
  dur: '20 días', precio: 'desde 3.500 € por persona (4.200 € en el listado)', notaPrecio: 'La ficha y el listado de combinados publican cifras distintas.', ruta: 'japon-viajes/combinados/tailandia/',
  recorrido: dias([['Días 1-2', 'Vuelo y llegada a Tokio, con tiempo para descansar.'], ['Días 3-4', 'Asakusa, Ueno y Akihabara. Harajuku, Shibuya y Shinjuku.'], ['Día 5', 'Hakone: huevos negros, barco hasta el torii flotante y ryokan con onsen.'], ['Días 6-10', 'Kioto (Nijo, Nishiki, Pontocho, kimono en Higashiyama, Kinkaku-ji, Arashiyama, Fushimi Inari y Nara) y Osaka.'], ['Días 11-14', 'Takayama, Shirakawa-go y Kanazawa (castillo, Kenrokuen, mercado Omicho y matcha). Vuelta a Tokio.'], ['Días 15-20', 'Vuelo a Phuket y estancia libre en la isla.']]),
  exp: ['Noche en ryokan con onsen', 'Huevos negros de Hakone y barco hasta el torii flotante', 'Kimono en Kioto', 'Ceremonia del té matcha en Kanazawa', 'Bosque de bambú de Arashiyama y torii de Fushimi Inari', 'Degustación de mariscos, takoyaki, sake y carne de Hida', 'Buceo y masaje tradicional tailandés en Phuket'],
  incluye: ['Vuelos internacionales, directos o con escala', 'Pase ilimitado de trenes, con tren bala y ferry', 'Hoteles céntricos', 'Una noche en ryokan con onsen', 'Tarjeta SIM con datos ilimitados', 'Asesoramiento personalizado y guía de Japonal', 'Teléfono de asistencia médica 24 horas en castellano y contacto por WhatsApp', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Cuánto cuesta?', 'Desde 3.500 € por persona según la ficha. Es orientativo y el viaje es a medida.'], ['¿Se puede personalizar?', 'Sí, con ayuda de una persona experta de Japonal.'], ['¿Necesito visado?', 'Depende de la nacionalidad. Hay que consultar las normas oficiales de Japón y de Tailandia.'], ['¿Qué moneda se usa?', 'Yen en Japón y baht en Tailandia. Las tarjetas se aceptan en muchos sitios.'], ['¿Qué puedo añadir en Tailandia?', 'Japonal menciona Ayutthaya, Sukhothai, Kanchanaburi o Pai como opciones.']],
  pendiente: ['Precio: el listado dice desde 4.200 € y la ficha desde 3.500 €. Japonal debe confirmar cuál vale.', 'La ficha original no detalla exclusiones, comidas ni visados.', 'El seguro figura como incluido, pero la parte práctica de la web recomienda contratar uno aparte: hay que unificar el mensaje.', 'Los días en Phuket están poco detallados en el original.'],
};

const BALI = {
  ante: 'Combinados', h1: 'Viaje a Japón y Bali', lead: 'Dieciocho días con ritmo cómodo: Japón clásico y cuatro noches de playa en Nusa Dua.',
  dur: '18 días', precio: 'desde 3.600 € por persona', notaPrecio: 'Con vuelos. Se puede pagar en cuotas.', ruta: 'japon-viajes/combinados/bali/',
  recorrido: dias([['Osaka', '2 noches. Castillo, Shinsekai y cena en Dotonbori. Opción de sumar una noche para Universal Studios.'], ['Kioto', '3 noches. Fushimi Inari, Pabellón Dorado, bosque de bambú de Arashiyama y Gion. Excursión a Nara.'], ['Hakone', '1 noche en ryokan con onsen y parada en el valle de Owakudani.'], ['Tokio', '4 noches. Asakusa, Ueno, Harajuku, Shibuya, Shinjuku, Akihabara y Ginza. Opción de cambiar un día por teamLab o el monte Fuji. Traslado privado al aeropuerto.'], ['Bali', '4 noches en Nusa Dua. Vuelo nocturno desde Tokio, playa en resort todo incluido y opciones como los arrozales de Tegallalang o el templo del lago Bratan.']]),
  exp: EXP_BASE,
  incluye: ['Vuelos internacionales y vuelo Tokio-Bali', 'Traslados privados con recibimiento', 'Hoteles céntricos en Osaka, Kioto y Tokio', 'Noche en ryokan con onsen en Hakone', 'Cuatro noches en resort todo incluido en Bali', 'Trenes Kioto-Hakone y Hakone-Tokio', 'SIM con datos y seguro de viaje con cancelación', 'Especialista asignado y asistencia por WhatsApp', 'Itinerario en la app, Kit con guía y mapas, y álbum de fotos'],
  noIncluye: ['Tren Osaka-Kioto y visita a Nara (por libre)', 'Visado de Indonesia y tasa turística de Bali', 'Excursiones en Bali', 'Comidas en Japón fuera del presupuesto', 'Entradas a templos, museos y atracciones, salvo indicación', 'Check-in y elección de asientos'],
  faq: [['¿Cuánto cuesta?', 'Desde 3.600 € por persona con vuelos. Depende de fechas, hoteles y experiencias.'], ['¿Cuántos días hacen falta?', 'Con 18 días el ritmo es cómodo. Se puede acortar la parte japonesa si hace falta.'], ['¿Cuánto dura el vuelo Tokio-Bali?', 'Unas 7,5 horas. Sale de noche para no perder un día.'], ['¿Qué incluye el todo incluido?', 'Comidas, bebidas, playa y piscinas. Varía según el resort.'], ['¿Cuál es la mejor época?', 'Abril, mayo y octubre, según Japonal.'], ['¿Qué visados hacen falta?', 'Con pasaporte español no hace falta visado de turismo para Japón. Indonesia pide visado de llegada y una tasa turística. Se comprueba siempre en la fuente oficial.'], ['¿Se puede hacer al revés?', 'Es posible, pero se recomienda terminar en Bali para llegar descansado.']],
  pendiente: ['El importe del visado de Indonesia y de la tasa turística debe validarse antes de publicar.', 'Si hay tatuajes o viajáis en pareja, se puede pedir un onsen privado: se indica en la propuesta personalizada.'],
};

const LUNA_MALDIVAS = {
  ante: 'Luna de miel', h1: 'Luna de miel en Japón y Maldivas', lead: 'Quince días para compartir Japón y terminar en una villa sobre el agua, con una variante más larga hacia los Alpes japoneses.',
  dur: '15 días (variante de 20)', precio: 'desde 5.500 € por persona', notaPrecio: 'La variante de 20 días parte de 6.000 €. Depende de fechas, resort y villa.', ruta: 'luna-de-miel-en-japon/maldivas/',
  recorrido: dias([['Tokio', '4 noches. Templos, barrios y vida nocturna.'], ['Hakone', '1 noche en ryokan con onsen y cena kaiseki. Lago Ashi y Owakudani.'], ['Kioto', '4 noches. Higashiyama, Arashiyama, Fushimi Inari y una mañana en Nara.'], ['Osaka', '1 noche. Comida callejera, castillo y mirador Umeda Sky. Vuelo a Maldivas desde Kansai.'], ['Maldivas', '3 noches en villa sobre el agua o en la playa, todo incluido.'], ['Variante de 20 días', 'Suma Takayama, Shirakawa-go y Kanazawa antes de volver a Tokio y volar a Maldivas.']]),
  exp: ['Día con kimono en Kioto', 'Ceremonia del té', 'Excursión al monte Fuji', 'teamLab', 'Clase de samurái', 'Entrenamiento de sumo', 'Parque temático', 'Noche en un templo budista'],
  incluye: ['Vuelos con maleta facturada (ida, Japón-Malé y regreso)', 'Traslados privados en Japón y lancha rápida en Maldivas', 'Hoteles céntricos con desayuno', 'Noche en ryokan con onsen, kaiseki y yukata', 'Resort todo incluido en Maldivas', 'Trenes entre ciudades y pases de transporte', 'SIM para Japón y seguro con cancelación', 'Especialista asignado y asistencia por WhatsApp', 'Kit Japonal, app con itinerario y álbum de fotos'],
  noIncluye: ['Excursiones del resort (buceo, barco)', 'Comidas en Japón fuera del presupuesto', 'Otros traslados no indicados', 'Check-in y elección de asientos', 'Entradas a templos, museos y atracciones, salvo las indicadas'],
  faq: [['¿Cuánto cuesta?', 'Desde 5.500 € por persona en 15 días. Depende de fechas, resort y villa.'], ['¿Cuál es la mejor época?', 'Marzo y abril (cerezos y temporada seca en Maldivas). Noviembre también funciona. De mayo a octubre llueve más en Maldivas.'], ['¿Hay vuelo directo?', 'No. Hay una escala y el viaje total ronda las 12-16 horas.'], ['¿Y si tenemos tatuajes?', 'Conviene una habitación con onsen privado, porque muchos baños compartidos los prohíben.'], ['¿Qué visado necesito?', 'Cada nacionalidad tiene requisitos propios. Se comprueba en la web oficial de cada país antes de viajar.'], ['¿Se puede ir a Okinawa en lugar de Maldivas?', 'Sí. Es más económico y sigue dentro de Japón, pero sin todo incluido en los hoteles.']],
  pendiente: ['Los requisitos de entrada a Maldivas (validez del pasaporte, declaración en línea) deben revisarse en fuente oficial antes de publicar.', 'Esta ruta está pensada para novios: en la propuesta de diseño se piden fechas y preferencias de villa.'],
  relacionados: false,
};

const MANGA = {
  ante: 'Viajes temáticos', h1: 'Tour manga y anime', lead: 'Tokio, Kioto y Osaka para quien quiere vivir Japón a través del manga, el anime y la cultura pop.',
  dur: '10 días', precio: 'desde 2.950 € por persona', notaPrecio: 'Orientativo: depende de fechas y personalización.', ruta: 'japon-viajes/manga-y-anime/',
  recorrido: dias([['Días 1-2', 'Vuelo a Tokio y primer día de adaptación.'], ['Día 3', 'Akihabara: tiendas, consolas retro, recreativas y gashapon.'], ['Día 4', 'Harajuku, Shibuya y Shinjuku.'], ['Día 5', 'Hakone, con noche en ryokan.'], ['Día 6', 'Vistas del monte Fuji y tren bala a Kioto.'], ['Día 7', 'Kioto: Fushimi Inari, Kinkaku-ji, Ryoan-ji y Gion.'], ['Día 8', 'Traslado a Osaka y paseo por Dotonbori.'], ['Día 9', 'Universal Studios Japan, con Super Nintendo World.'], ['Día 10', 'Regreso a casa.']]),
  exp: ['Museo samurái y clase de lanzamiento de shuriken', 'Merienda temática en el Pokémon Café', 'Disfraz de samurái, geisha o ninja en Kioto', 'Noche en ryokan con cena kaiseki y onsen', 'Compras de cultura pop y cosplay en Akihabara', 'Opciones de parques temáticos como alternativa'],
  incluye: ['Vuelos internacionales, directos o con escala', 'Pase ilimitado de trenes, con tren bala', 'Hoteles céntricos con desayuno', 'Una noche en ryokan con onsen', 'SIM con datos ilimitados', 'Asesoramiento personalizado y guía de Japonal', 'Teléfono de asistencia médica 24 horas en castellano y contacto por WhatsApp', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Se puede personalizar?', 'Sí. El itinerario se adapta a tus gustos y a tu anime favorito.'], ['¿Cuánto dura el vuelo?', 'Entre 12 y 16 horas, según el origen y la aerolínea.'], ['¿Hay asistencia durante el viaje?', 'Sí, por teléfono las 24 horas y por WhatsApp, en español.'], ['¿Qué ciudades se visitan?', 'Tokio, Hakone, Kioto y Osaka, con Universal Studios Japan.']],
  pendiente: ['Duración: Japonal publica 10 días en esta ficha y 8 en otras referencias; debe confirmar cuál vale.', 'El Pokémon Café y el museo samurái aparecen en la introducción, pero no en un día concreto del itinerario.', 'Las colaboraciones de anime en Universal dependen de la temporada, y entradas, comidas y gastos personales no figuran como incluidos.'],
  relacionados: false,
};

const KUMANO = {
  ante: 'Viajes temáticos', h1: 'Kumano Kodo, el camino de peregrinación', lead: 'Una ruta que une las ciudades clásicas con la península de Kii y los senderos Patrimonio de la Humanidad.',
  dur: '15 días (itinerario de referencia)', precio: 'presupuesto a medida', notaPrecio: 'Japonal no publica precio para esta ruta.', ruta: 'japon-viajes/kumano-kodo/',
  recorrido: dias([['Días 1-2', 'Vuelo y llegada a Tokio, con tiempo libre.'], ['Días 3-4', 'Asakusa, Ueno y Akihabara. Harajuku, Shibuya y Shinjuku.'], ['Día 5', 'Hakone: huevos negros, crucero por el lago Ashi y ryokan con onsen.'], ['Días 6-10', 'Kioto (Nijo, Nishiki, Pontocho, Higashiyama, Kinkaku-ji, Arashiyama, santuario Kifune y monte Kurama), Fushimi Inari y Nara.'], ['Días 11-13', 'Península de Kii: onsen locales, santuarios de Nachi y Hayatama, santuario Hongu y su torii Oyunohara. Traslado a Osaka.'], ['Días 14-15', 'Castillo de Osaka, Umeda Sky Building y Shinsekai. Regreso.']]),
  exp: ['Senderismo por el Kumano Kodo', 'Noche en ryokan con cena kaiseki y onsen', 'Aldeas samuráis y pueblos tradicionales', 'Kimono, opcional', 'Nagashi somen en Kifune'],
  incluye: ['Vuelos internacionales, directos o con escala', 'Pase ilimitado de trenes, con tren bala', 'Hoteles céntricos con desayuno', 'Una noche en ryokan con onsen', 'SIM con datos ilimitados', 'Asesoramiento personalizado y guía de Japonal', 'Teléfono de asistencia médica 24 horas en castellano', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Cuándo ir?', 'Primavera (marzo-mayo) y otoño (septiembre-noviembre). El verano es caluroso y húmedo y el invierno frío, con nieve en zonas altas.'], ['¿Cómo se llega desde Kioto?', 'En tren hasta Kii-Tanabe, unas 2,5 horas, o por Shingu y autobús, unas 4 horas en total.'], ['¿Qué equipo necesito?', 'Calzado de senderismo, ropa de lluvia y abrigo, mapa, agua y algo de comida.'], ['¿Qué rutas existen?', 'Nakahechi, la más popular, Kohechi, Iseji, Omine Okugake y Ohechi.'], ['¿Es Patrimonio de la Humanidad?', 'Sí. La UNESCO reconoce desde 2004 los senderos y santuarios de los Montes Kii.']],
  pendiente: ['No hay precio publicado para esta ruta: se presupuesta a medida.', 'La ficha original no tiene lista de exclusiones.', 'La web escribe una localidad de dos formas y describe el torii de Oyunohara con dos afirmaciones de tamaño distintas: hay que unificarlas.'],
  extraBtn: '',
  relacionados: false,
};

const kumanoExtra = (href) => `<p class="btn-fila"><a class="btn sec2" href="${href('articulo/kumano-kodo-camino-de-santiago/')}">Leer la guía: Kumano Kodo y Camino de Santiago</a> <a class="btn sec2" href="${href('japon-viajes/')}">Todas las rutas</a></p>`;

const hubCard = (h, href, t, dur, precio, desc, ruta) => `<div class="panel"><h2 style="margin-top:0;font-size:22px">${t}</h2><p class="suave">${dur} · desde ${precio} por persona</p><p>${desc}</p><p><a class="btn sec2" href="${href(ruta)}">Ver este combinado</a></p></div>`;


const DUBAI = {
  foto: ['tokio', 'Tokio de noche'], ante: 'Combinados', h1: 'Viaje combinado Japón y Dubái', lead: 'Quince días por Japón y cinco en Dubái: tradición japonesa primero y, después, hoteles de lujo y arquitectura futurista.',
  dur: 'Unos 20 días (15 en Japón y 5 en Dubái)', precio: 'presupuesto a medida', notaPrecio: 'En esta demo no se publica ningún importe: se calcula en la propuesta.', ruta: 'japon-viajes/combinados/dubai/',
  recorrido: dias([['Tokio', 'Primer contacto con la ciudad y escapada a Hakone para dormir en un ryokan con baño termal.'], ['Kioto y Nara', 'Fushimi Inari, templos y una excursión a Nara.'], ['Osaka', 'Un tramo urbano y gastronómico antes de subir al norte.'], ['Takayama, Shirakawago y Kanazawa', 'Montaña, casas de tejado inclinado y barrios históricos.'], ['Vuelta a Tokio', 'Último tramo en Japón antes de volar a Dubái.'], ['Dubái', 'Cinco días libres en un hotel todo incluido. La ficha sugiere el Burj Khalifa y los zocos.']]),
  exp: ['Noche en ryokan con onsen', 'Excursiones a Nara y Shirakawago', 'Estancia libre en Dubái con hotel todo incluido'],
  incluye: ['Vuelos', 'Pase ilimitado de trenes, con tren bala y ferry', 'Hoteles céntricos', 'Una noche en ryokan con onsen', 'SIM con datos ilimitados', 'Asesoramiento personalizado y dossier de viaje', 'Asistencia médica telefónica 24 horas en castellano', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Se puede adaptar?', 'Sí. La ficha original lo presenta como un itinerario modificable según cada persona.'], ['¿Para quién es?', 'Para quien quiere combinar cultura, gastronomía y naturaleza con alojamientos de lujo, y ver dos destinos sin planificarlo todo.']],
  pendiente: ['Precio, vuelos entre Tokio y Dubái y requisitos de entrada a Emiratos: se validan con Japonal antes de publicar.', 'La ficha no detalla exclusiones.'],
};

OKINAWA.aloj = ['Hoteles céntricos elegidos por limpieza, confort y ubicación.', 'Una noche en ryokan con onsen en Hakone.', 'En Okinawa, traslado desde el aeropuerto de Naha hasta el alojamiento.'];
OKINAWA.datos = ['Japón: Tokio, Hakone, Kioto, Nara, Osaka, Takayama, Shirakawago y Kanazawa.', 'Okinawa: playas de arena blanca y aguas cristalinas; islas como Iriomote y Miyako.', 'Acuario Churaumi, snorkel con tortugas y ferry a islas cercanas; el dugongo es un animal protegido de la zona.', 'Experiencias opcionales: té, sumo, samurái, kintsugi y kimono.'];
OKINAWA.proceso = PROCESO;
TAILANDIA.aloj = ['Hoteles céntricos elegidos por limpieza, confort y ubicación.', 'Una noche en ryokan con onsen en Hakone.', 'Cinco noches en Phuket, en las playas del sur de Tailandia.'];
TAILANDIA.datos = ['Japón: Tokio, Hakone, Kioto, Osaka, Takayama, Shirakawago y Kanazawa; opcionales Hiroshima, Miyajima y Nikko.', 'Tailandia: Phuket, con opción a las islas Phi Phi; otras opciones: Bangkok, Chiang Mai, Ayutthaya, Sukhothai, Kanchanaburi y Pai.', 'Moneda: yen en Japón y baht en Tailandia; las tarjetas suelen aceptarse.', 'El visado puede hacer falta según la nacionalidad: comprobar en fuente oficial. Se recomienda contratar seguro de viaje.', 'El clima cambia mucho entre ambos países y según la época.'];
TAILANDIA.proceso = PROCESO;
BALI.aloj = ['Osaka, Kioto y Tokio: hoteles céntricos bien comunicados a pie y en metro.', 'Hakone: ryokan con tatami y yukata, con onsen privado como opción para parejas.', 'Nusa Dua (sur de Bali): resort todo incluido con playa y piscina.'];
BALI.datos = ['Ruta de 18 días: Osaka, Kioto, Nara, Hakone, Tokio y Bali; Nara se visita en excursión de un día desde Kioto.', 'Vuelo de Tokio a Bali: unas siete horas y media.', 'Con pasaporte español no hace falta visado para Japón por turismo; Indonesia exige visado de llegada y Bali cobra una tasa turística. Comprobar en fuente oficial.', 'Mejores meses para el conjunto: abril, mayo y octubre; la temporada seca de Bali va de abril a octubre.', 'Se pueden repartir las noches entre Bali, Ubud o la costa.'];
BALI.proceso = PROCESO;
DUBAI.aloj = ['Dubái: hotel Riu todo incluido para los últimos días.', 'Hakone: ryokan con onsen.', 'Hoteles elegidos por limpieza, confort y ubicación; todo personalizable.'];
DUBAI.datos = ['Japón: Tokio y Kioto, con Osaka, Nara, Takayama, Shirakawago y Kanazawa en la ruta.', 'Vuelo Japón-Dubái: de 11 a 12 horas según aerolínea y escalas.', 'Japón, mejor en primavera y otoño; Dubái, de noviembre a marzo.', 'Moneda: yen y dírham; tarjetas muy aceptadas, conviene algo de efectivo.', 'Respetar costumbres locales (zapatos fuera en templos y casas; cuidar la vestimenta en lugares religiosos de Dubái). Comprobar visados según nacionalidad.'];
DUBAI.proceso = ['Rellenas el formulario con tus datos y preferencias.', 'El equipo diseña contigo el itinerario, totalmente personalizable.', 'Incluye asesoramiento y dossier de viaje.', 'Asistencia en destino por WhatsApp y teléfono de emergencias en castellano.'];
const NAVIDAD = {
  foto: ['kioto-noche', 'Kioto de noche'], ante: 'Viajes por temporada', h1: 'Viaje a Japón en Navidad y Fin de Año', lead: 'Quince días para vivir las fiestas de invierno: luces, templos en Nochevieja, nieve y gastronomía de temporada.',
  dur: '15 días', precio: 'presupuesto a medida', notaPrecio: 'En esta demo no se publica ningún importe: depende de fechas y de la temporada.', ruta: 'japon-viajes/viaje-japon-navidad/',
  recorrido: dias([['Osaka', 'Llegada y primer tramo de la ruta.'], ['Kioto y Nara', 'Templos, barrios tradicionales y excursión a Nara.'], ['Takayama y Shirakawago', 'Pueblos de montaña en pleno invierno.'], ['Matsumoto y Nagano', 'Castillo y entorno alpino.'], ['Tokio', 'Final del viaje, con escapadas opcionales a Kamakura, Kawagoe o Nikko.']]),
  exp: ['Luces y mercados navideños en varias ciudades', 'Templos para Nochevieja y Año Nuevo', 'Festivales de nieve y de linternas', 'Gastronomía típica de la temporada'],
  incluye: ['Vuelos', 'Pase ilimitado de trenes, con tren bala', 'Hoteles céntricos con desayuno', 'Una noche en ryokan con onsen', 'SIM con datos', 'Asesoramiento personalizado y dossier de viaje', 'Asistencia médica telefónica 24 horas en castellano', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Se puede personalizar?', 'Sí, el itinerario es una base ajustable.'], ['¿Qué se vive en Año Nuevo?', 'Es la fiesta más importante del país: los templos reciben visitas a medianoche y se mantienen tradiciones de fin de año.']],
  pendiente: ['Precio y fechas concretas: se validan con Japonal.', 'En estas fechas muchos negocios cierran unos días: se confirma al preparar la propuesta.'],
};
const LUJO = {
  foto: ['kiyomizu', 'Templo de Kiyomizu-dera'], ante: 'Viajes de lujo', h1: 'Viajes de lujo a Japón', lead: 'Alojamientos exclusivos, alta gastronomía y experiencias poco habituales, con un itinerario base de doce días que se adapta a ti.',
  dur: '12 días (itinerario modelo)', precio: 'presupuesto a medida', notaPrecio: 'Japonal no publica precio para esta propuesta.', ruta: 'japon-viajes/lujo/',
  recorrido: dias([['Tokio', 'Ciudad y restauración de alto nivel.'], ['Hakone', 'Noche en ryokan con onsen.'], ['Kioto', 'Templos y barrios históricos.'], ['Nara', 'Parque, venados y templos.'], ['Osaka', 'Cierre gastronómico del viaje.']]),
  exp: ['Vuelos en helicóptero', 'Kimono y ceremonia del té', 'Entrenamiento de sumo y experiencia samurái', 'Alojamientos de lujo como Aman Tokyo, Hoshinoya Tokyo o Gora Kadan', 'Transporte exclusivo, como el Shinkansen Gran Class o trenes turísticos'],
  incluye: ['Vuelos, directos o con escala', 'Pase ilimitado de trenes, con tren bala', 'Hoteles céntricos con desayuno y una noche en ryokan con onsen', 'SIM con datos ilimitados', 'Asesoramiento personalizado y guía de Japonal', 'Asistencia médica telefónica 24 horas en castellano', 'Seguro de viaje'],
  noIncluye: null,
  faq: [['¿Para quién es?', 'Para quien busca exclusividad, itinerarios flexibles y atención personalizada: parejas, familias o viajeros con interés cultural y comodidad.'], ['¿Se combina con otros destinos?', 'Sí: Maldivas, Okinawa, Tailandia o Bali.']],
  pendiente: ['Nombres de hoteles y de experiencias, tal como aparecen en la ficha pública: se confirma su disponibilidad.', 'Las valoraciones de Google y Bodas.net se muestran en Opiniones.'],
};
const KUMANO_AIRE = {
  foto: ['bambu', 'Bosque de bambú'], ante: 'A tu aire', h1: 'Viaje a tu aire por el Kumano Kodo', lead: 'Quince días entre las grandes ciudades y la ruta de peregrinación de Wakayama, con onsen tradicionales.',
  dur: '15 días', precio: 'presupuesto a medida', notaPrecio: 'Al ser un viaje a medida, el importe se calcula en la propuesta.', ruta: 'viajes-a-japon/a-tu-aire/kumano-kodo/',
  recorrido: dias([['Días 1-3', 'Vuelo a Tokio y ciudad: Asakusa, Harajuku, Shibuya y Akihabara.'], ['Día 4', 'Excursión a Nikko, Patrimonio de la Humanidad.'], ['Día 5', 'Hakone: barco, teleférico y noche en ryokan con onsen privado.'], ['Días 6-7', 'Takayama y Kanazawa.'], ['Días 8-10', 'Kioto y Nara.'], ['Día 11', 'Osaka, con Himeji o Kobe como opción.'], ['Días 12-13', 'Kii-Katsuura y Nachi Taisha, ruta del Kumano Kodo y Yunomine Onsen.'], ['Día 14', 'Regreso en tren a Tokio.'], ['Día 15', 'Vuelo de vuelta.']]),
  exp: ['Tramo de senderismo del Kumano Kodo', 'Onsen tradicionales', 'Excursión a Nikko'],
  incluye: ['Vuelos, directos o con escala', 'Pase ilimitado de trenes, con tren bala y ferry', 'Hoteles céntricos y una noche en ryokan con onsen privado', 'SIM con datos ilimitados', 'Asesoramiento personalizado y dossier de viaje', 'Asistencia en castellano 24 horas', 'Seguro de asistencia médica'],
  noIncluye: null,
  faq: [['¿Qué esfuerzo físico requiere?', 'La ficha no lo indica. Menciona un tramo de senderismo y una cuesta, así que conviene contar con bastante caminata.'], ['¿Cuándo ir?', 'La ficha original no recomienda épocas; en temporada alta pueden subir los precios.']],
  pendiente: ['Nivel físico y mejores fechas: no figuran en la ficha, se validan con Japonal.', 'Existe también la ruta temática de Kumano Kodo (ver enlace inferior).'],
  extraBtn: ' <a class="btn sec2" href="HREF_KUMANO">Ruta temática de Kumano Kodo</a>',
  relacionados: false,
};
const MEXICO = {
  foto: ['fushimi', 'Torii de Fushimi Inari'], ante: 'Luna de miel', h1: 'Luna de miel en Japón desde México', lead: 'Una ruta de quince días para parejas, a vuestro ritmo y con apoyo por WhatsApp en español durante todo el viaje.',
  dur: '15 días', precio: 'presupuesto a medida', notaPrecio: 'En esta demo no se publica ningún importe.', ruta: 'luna-de-miel-en-japon-desde-mexico/',
  recorrido: dias([['Osaka', '2 noches: comida callejera, mirador y, si queréis, un parque temático.'], ['Nara', 'Parada de un día: venados, Todai-ji y Kasuga Taisha.'], ['Kioto', '4 noches: Fushimi Inari, Kiyomizu-dera, Gion, Kinkaku-ji y Arashiyama.'], ['Hakone', '1 noche en ryokan con onsen privado, cena kaiseki y vistas al Fuji si despeja.'], ['Tokio', '5 noches con días libres: Asakusa, Shibuya, Shinjuku, Ueno y Akihabara.']]),
  exp: ['Paseo en kimono por Kioto', 'Ceremonia del té', 'Detalle para la pareja y aviso de luna de miel a los hoteles'],
  incluye: ['Vuelos redondos desde vuestra ciudad', 'Hospedaje con desayuno cerca del metro', 'Una noche en ryokan', 'Traslados privados de llegada y salida', 'Trenes entre ciudades y pases de transporte', 'Dos SIM con internet', 'Seguro de viaje con cancelación', 'Asistencia por WhatsApp en español', 'Guía impresa y app con itinerario'],
  noIncluye: ['Check-in en vuelos', 'Entradas a templos y museos, salvo indicación', 'Comidas fuera de la cotización', 'Otros traslados no especificados'],
  faq: [['¿Cuánto dura el vuelo?', 'El directo desde Ciudad de México a Tokio dura unas 14 horas. Desde otras ciudades se conecta o se elige escala.'], ['¿Necesito visa?', 'Según la ficha, con pasaporte mexicano no hace falta visa para estancias turísticas cortas, con el pasaporte vigente durante el viaje. Comprobadlo en fuente oficial.'], ['¿Cuándo reservar?', 'La ficha recomienda hacerlo entre 6 y 9 meses antes, sobre todo para ryokan y para cerezos u otoño.'], ['¿Y si hay tatuajes?', 'Los pequeños se cubren con parche; si son grandes, se reserva un onsen privado.']],
  pendiente: ['Requisitos de entrada y de escala en Estados Unidos: se revisan en fuente oficial antes de publicar.', 'Importes en pesos y condiciones: los valida Japonal.'],
  relacionados: false,
};
const TEMPORADAS = [['Japón al completo', '15 días: de Tokio a los templos de Kioto.', 'japon-viajes/japon-al-completo/'], ['Tour manga y anime', 'Akihabara y actividades de cultura pop.', 'japon-viajes/manga-y-anime/'], ['Luna de miel', 'Tradición y romanticismo, con playas de Okinawa.', 'luna-de-miel-en-japon/'], ['Kumano Kodo', 'Peregrinación por bosques y santuarios.', 'japon-viajes/kumano-kodo/'], ['Japón imprescindible', '12 días por Tokio, Kioto y Nara.', 'viaje-a-japon-de-12-dias/'], ['Japón en familia', 'Castillos, templos y parques temáticos.', 'japon-viajes/familia/']];

const FAMILIA = {
  ante: 'Según quién viaja', h1: 'Viaje a Japón con niños y en familia', lead: 'Una ruta base de 14 días que se ajusta a las edades y a lo que le gusta a cada uno: ciudades, parques temáticos, naturaleza y una noche en ryokan. Por libre, sin grupo, con el equipo de Tokio por WhatsApp.',
  dur: '14 días (ruta base)', precio: 'presupuesto a medida', notaPrecio: 'En esta demo no se publica ningún importe.', ruta: 'disenad-vuestro-viaje/',
  recorrido: dias([['Días 1-4 · Osaka (3 noches)', 'Llegada con traslado privado, paseo y cena en Dotonbori, castillo de Osaka con su museo y acuario Kaiyukan. El día 4, Universal Studios Japan con Super Nintendo World.'], ['Día 5 · Nara, de paso', 'Parada sin cambiar de hotel: ciervos que dan de comer a los niños, Todai-ji y su Gran Buda.'], ['Días 5-8 · Kioto (3 noches, mismo hotel)', 'Arashiyama con bosque de bambú y parque de los monos, castillo de Nijo y Pabellón Dorado, Fushimi Inari y sus torii rojos.'], ['Día 9 · Hakone (1 noche)', 'Teleférico a Owakudani, huevos negros, vistas posibles del Fuji y noche en ryokan.'], ['Días 10-14 · Tokio (4 noches)', 'Akihabara con anime, manga, videojuegos y Pokémon Center; teamLab; Asakusa y barco a Odaiba. Día opcional en Tokyo Disneyland, DisneySea o el museo Ghibli. El día 14, traslado al aeropuerto.']]),
  exp: ['Ceremonia del té en Kioto', 'teamLab en Tokio', 'Clase de samurái y entrenamiento de sumo', 'Kimono en familia', 'Excursión a los lagos del Fuji', 'Parques de atracciones', 'Noche en un templo budista'],
  incluye: ['Vuelos de ida y vuelta para toda la familia.', 'Traslados privados con asistencia en el aeropuerto.', 'Hoteles céntricos con desayuno, en habitaciones para tres o cuatro o comunicadas.', 'Una noche en ryokan en Hakone, con onsen.', 'Trenes y pases de transporte entre ciudades.', 'Tarjeta SIM.', 'Seguro de viaje con cancelación y asistencia en español las 24 horas.', 'Especialista que diseña el viaje, itinerario en la app y grupo de WhatsApp con el equipo de Tokio.', 'Guía de unas 200 páginas, documentación ordenada día a día y listas de mapas.', 'Álbum de fotos impreso al volver.'],
  noIncluye: ['Entradas a parques, museos y atracciones, salvo las indicadas.', 'Comidas fuera del presupuesto.', 'Transportes fuera del pase de trenes.', 'Check-in y elección de asientos en los vuelos.'],
  faq: [['¿A qué edad conviene viajar?', 'Japón es apto para cualquier edad, también con bebés. Muchas familias viajan con hijos de 9 a 17 años.'], ['¿10 o 14 días?', 'Con niños pequeños se recomiendan 14 días; 10 resultan más intensos y encajan mejor con mayores.'], ['¿Qué excursiones de un día hay?', 'Kamakura y Enoshima desde Tokio, Nikko o Miyajima desde Hiroshima.'], ['¿Se puede terminar con playa?', 'Sí: Okinawa, o combinarlo con Maldivas, Bali o Tailandia.'], ['¿Cómo se organiza con adolescentes?', 'Más libertad en Tokio (Shibuya, Harajuku, Akihabara), experiencias más exigentes y excursiones a Hiroshima, el Fuji o los Alpes.'], ['¿Cuándo viajar?', 'Verano (calor y festivales), Semana Santa (cerezos, la época más llena) o Navidad (clima seco, Fuji más visible). Conviene reservar con mucha antelación para habitaciones de cuatro.']],
};
FAMILIA.aloj = ['Habitaciones para tres o cuatro personas o comunicadas.', 'Menos cambios de hotel con niños pequeños: Kioto se hace en el mismo hotel y Nara es una parada de paso.', 'Ryokan con baños comunes separados por sexo y opción de onsen privado para bañarse en familia.'];
FAMILIA.datos = ['Ritmo: con niños pequeños, más noches por ciudad; con adolescentes, más tiempo libre en Tokio.', 'Ryokan: con niños, baños cortos de unos cinco minutos y agua al salir.', 'Carrito: viable con uno ligero y plegable, las estaciones tienen ascensores. Es habitual enviar las maletas entre hoteles.', 'Trenes: evitar la hora punta de la mañana; con bebés, un portabebés ayuda en estaciones concurridas.', 'Seguridad: una tarjeta en el bolsillo con el nombre del hotel y un teléfono de contacto.', 'Entradas: comprarlas con antelación (museo Ghibli, Universal; Super Nintendo World con acceso por hora en días de mucha afluencia).', 'Comida: ramen, gyozas, tonkatsu o karaage gustan a los niños; hay cadenas familiares, supermercados con comida preparada y sushi en cinta para los mayores.'];
FAMILIA.proceso = PROCESO;
FAMILIA.pendiente = ['Ruta base de 14 días tal como figura en la web original; Japonal debe validar noches, hoteles y excursiones.', 'Los testimonios de familias de la página original no se reproducen aquí: se enlazan desde Opiniones.'];

export const VISTAS_EXTRA = {
  'japon-viajes/familia': ({ href }) => ({ titulo: 'Viaje a Japón con niños y en familia', html: fichaViaje(href, FAMILIA, 'japon-viajes/familia/') }),
  'japon-viajes/combinados/dubai': ({ href }) => ({ titulo: 'Viaje combinado Japón y Dubái', html: fichaViaje(href, DUBAI, 'japon-viajes/combinados/dubai/') }),
  'japon-viajes/viaje-japon-navidad': ({ href }) => ({ titulo: 'Viaje a Japón en Navidad y Fin de Año', html: fichaViaje(href, NAVIDAD, '') }),
  'japon-viajes/lujo': ({ href }) => ({ titulo: 'Viajes de lujo a Japón', html: fichaViaje(href, LUJO, '') }),
  'viajes-a-japon/a-tu-aire/kumano-kodo': ({ href }) => ({ titulo: 'Viaje a tu aire por el Kumano Kodo', html: fichaViaje(href, { ...KUMANO_AIRE, extraBtn: KUMANO_AIRE.extraBtn.replace('HREF_KUMANO', href('japon-viajes/kumano-kodo/')) }, '') }),
  'luna-de-miel-en-japon-desde-mexico': ({ href }) => ({ titulo: 'Luna de miel en Japón desde México', html: fichaViaje(href, MEXICO, '') }),
  'viajes-japon-temporada': ({ href }) => ({ titulo: 'Viajes a Japón por época del año', html: pagina('Temporadas', 'Viajes a Japón según la época.', 'La página original no ordena los viajes por estaciones; presenta seis rutas para 2026, todas personalizables. Aquí las agrupamos para elegir mejor.',
    `<div class="rejilla" style="margin-top:22px">${TEMPORADAS.map(([t, d, r]) => `<div class="panel"><h2 style="margin-top:0;font-size:22px">${t}</h2><p>${d}</p><p><a class="btn sec2" href="${href(r)}">Ver este viaje</a></p></div>`).join('')}</div>
    <h2 style="margin-top:28px">Cuándo ir</h2><p>Primavera (marzo a mayo, con los cerezos en flor) y otoño (octubre y noviembre) son las épocas de más demanda. El verano trae fuegos artificiales y el invierno, nieve, luces y onsen.</p>
    <p><a class="enlace" href="${href('japon-viajes/viaje-japon-navidad/')}">Viaje en Navidad y Fin de Año</a></p>
    ${pend(['Las estaciones y el calendario no figuran en la página original: se validan con Japonal.', 'Los precios no se muestran.'], 'viajes-japon-temporada/')}${acciones(href)}`) }),

  'japon-viajes/combinados': ({ href }) => ({ titulo: 'Viajes combinados a Japón', html: pagina('Combinados', 'Japón y unos días de playa en otro destino.', 'Un combinado une el viaje por Japón con una estancia de descanso fuera. Incluye vuelos entre ambos destinos, hoteles y traslados.',
    `<div class="rejilla" style="margin-top:22px">
    ${hubCard(0, href, 'Japón y Maldivas', '20 días', '5.900 €', 'Japón y unos días en un resort del atolón, con buceo y esnórquel entre corales.', 'japon-viajes/combinados/maldivas/')}
    ${hubCard(0, href, 'Japón y Okinawa', '21 días', '4.300 €', 'Las islas del sur de Japón, con playas, arrecifes y la cultura del antiguo reino de Ryukyu.', 'japon-viajes/combinados/okinawa/')}
    ${hubCard(0, href, 'Japón y Bali', '18 días', '3.600 €', 'Templos hinduistas, arrozales en terraza y calas de Nusa Penida.', 'japon-viajes/combinados/bali/')}
    ${hubCard(0, href, 'Japón y Tailandia', '20 días', '4.200 €', 'Playas de Phuket y sus islas, con selva, templos y buena cocina.', 'japon-viajes/combinados/tailandia/')}
    </div>
    <p style="margin-top:22px">Para recién casados hay otra ruta: <a class="enlace" href="${href('luna-de-miel-en-japon/maldivas/')}">luna de miel en Japón y Maldivas</a>.</p>
    ${pend(['Precios y duraciones del listado, tal como están publicados. Algunas fichas individuales dicen otra cosa (Okinawa: 20 días y 3.500 €; Tailandia: 3.500 €). Japonal debe unificarlos.', 'No copiamos las fotografías: están pendientes de autorización.'], 'japon-viajes/combinados/')}
    ${acciones(href)}`), }),
  'japon-viajes/combinados/maldivas': ({ href }) => ({ titulo: 'Viaje a Japón y Maldivas', html: fichaViaje(href, MALDIVAS, 'japon-viajes/combinados/maldivas/') }),
  'japon-viajes/combinados/okinawa': ({ href }) => ({ titulo: 'Viaje a Japón y Okinawa', html: fichaViaje(href, OKINAWA, 'japon-viajes/combinados/okinawa/') }),
  'japon-viajes/combinados/tailandia': ({ href }) => ({ titulo: 'Viaje a Japón y Tailandia', html: fichaViaje(href, TAILANDIA, 'japon-viajes/combinados/tailandia/') }),
  'japon-viajes/combinados/bali': ({ href }) => ({ titulo: 'Viaje a Japón y Bali', html: fichaViaje(href, BALI, 'japon-viajes/combinados/bali/') }),
  'luna-de-miel-en-japon/maldivas': ({ href }) => ({ titulo: 'Luna de miel en Japón y Maldivas', html: fichaViaje(href, { ...LUNA_MALDIVAS, extraBtn: ` <a class="btn sec2" href="${href('luna-de-miel-en-japon/')}">Más lunas de miel</a> <a class="btn sec2" href="${href('japon-viajes/combinados/maldivas/')}">Combinado Japón y Maldivas</a>` }, '') }),
  'japon-viajes/manga-y-anime': ({ href }) => ({ titulo: 'Tour manga y anime', html: fichaViaje(href, { ...MANGA, extraBtn: ` <a class="btn sec2" href="${href('japon-viajes/')}">Todas las rutas</a>` }, '') }),
  'japon-viajes/kumano-kodo': ({ href }) => ({ titulo: 'Kumano Kodo', html: fichaViaje(href, { ...KUMANO, extraBtn: ` <a class="btn sec2" href="${href('articulo/kumano-kodo-camino-de-santiago/')}">Leer la guía del Kumano Kodo</a> <a class="btn sec2" href="${href('japon-viajes/')}">Todas las rutas</a>` }, '') }),

  'viajes-a-japon-desde-mexico': ({ href }) => ({ titulo: 'Viajes a Japón desde México', html: pagina('Desde México', 'Viajes a Japón desde México, a tu medida.', 'Vuelos desde tu ciudad, hoteles y trenes, con atención por WhatsApp en español durante el viaje.',
    `<div class="fx-tabla-w"><table class="fx-tabla"><caption>Rutas y precios desde, por persona, con vuelos (pesos mexicanos)</caption><thead><tr><th scope="col">Ruta</th><th scope="col">Desde</th><th scope="col">Ciudades</th><th scope="col">Noches en Japón</th></tr></thead><tbody>
    <tr><td>10 días</td><td>$80,000 MXN</td><td>Osaka, Kioto y Tokio</td><td>8</td></tr>
    <tr><td>12 días</td><td>$85,000 MXN</td><td>Osaka, Kioto, Hakone y Tokio, con Himeji y Nara</td><td>9</td></tr>
    <tr><td>15 días</td><td>$95,000 MXN</td><td>Osaka, Kioto, Kanazawa, Shirakawa-go, Takayama y Tokio</td><td>12</td></tr></tbody></table></div>
    <p class="peq suave">El precio cambia con la temporada (primavera y otoño son las de más demanda), la ciudad de salida, el hotel y las experiencias. Las rutas de 12 y 15 días incluyen una noche en ryokan con onsen.</p>
    <h2 style="margin-top:28px">Vuelos y visado</h2>${lista(['Vuelos redondos desde la ciudad del cliente, directos o con escala. Desde Ciudad de México, el directo a Tokio dura unas 14 horas.', 'Si la escala es en Estados Unidos se necesita visa estadounidense; en ese caso Japonal busca otra opción.', 'Con pasaporte mexicano no se necesita visa para estancias turísticas cortas, y el pasaporte debe estar vigente toda la estancia. Los días permitidos se confirman en el sitio oficial del gobierno japonés.'])}
    <div class="fx-dos" style="margin-top:26px"><div class="panel"><h2 style="margin-top:0;font-size:22px">Qué incluye</h2>${lista(['Vuelos redondos, hospedaje con desayuno y trenes entre ciudades', 'Traslados privados de llegada y de regreso', 'Dos chips SIM, seguro de viaje con cancelación y pases de transporte', 'Asistencia por WhatsApp en español durante todo el viaje', 'Kit Japonal (guía, documentación y listas de lugares) y app con el itinerario', 'Álbum de fotos de regalo al volver'])}</div>
    <div class="panel"><h2 style="margin-top:0;font-size:22px">Qué no incluye</h2>${lista(['Transporte fuera del pase de tren y comidas no señaladas', 'Check-in y selección de asientos en vuelos', 'Entradas a templos, museos y atracciones, salvo las indicadas', 'Cualquier servicio que no aparezca como incluido en la cotización'])}</div></div>
    <h2 style="margin-top:28px">Cómo se organiza</h2>${dias([['1. Contacto', 'Llamada o videollamada para conocer tus intereses y tu ritmo.'], ['2. Diseño', 'El especialista propone un itinerario y lo ajustáis juntos.'], ['3. Reserva', 'Anticipo del 50 %. Las experiencias se eligen unos 70 días antes de salir.'], ['4. Viaje', 'El kit llega a domicilio un mes antes y el equipo de Tokio atiende por WhatsApp.']])}
    <h2 style="margin-top:28px">Preguntas frecuentes</h2>${faq([['¿El precio incluye vuelos?', 'Sí, vuelos redondos desde la ciudad del cliente.'], ['¿Cuántos días recomiendan?', '12 o 15 días para un primer viaje; 10 días cubren lo esencial.'], ['¿Cuál es la mejor época?', 'Primavera (marzo a mayo) y otoño (octubre a noviembre). El verano es para festivales y el monte Fuji; el invierno, para iluminaciones, nieve y onsen.'], ['¿Es un viaje en grupo?', 'No. Es privado, con visitas guiadas en español opcionales.'], ['¿Se puede viajar con niños?', 'Sí. El itinerario se adapta a la edad.'], ['¿Cuándo conviene reservar?', 'Entre 6 y 9 meses antes, sobre todo para primavera u otoño.']])}
    ${pend(['Precios en pesos mexicanos tal como los publica Japonal: se revalidan antes de publicar.', 'La atención telefónica usa horario de Madrid, no de México. Habría que decidir si se ofrece otro canal o franja.', 'La web publica un enlace de financiación sin detalles para México, y solo menciona el anticipo del 50 %: faltan métodos y calendario de pago.', 'Los requisitos de visa son generales y se comprueban siempre en la fuente oficial.'], 'viajes-a-japon-desde-mexico/')}
    ${acciones(href)}`), }),

  'financiacion-viajes-japonal': ({ href }) => ({ titulo: 'Paga tu viaje a plazos', html: pagina('Financiación', 'Paga tu viaje a Japón a plazos.', 'Japonal permite repartir el pago en 3, 6, 9 o 12 meses a través de una entidad financiera externa.',
    `<p class="aviso-demo" role="note"><strong>Información financiera.</strong> Las cifras de esta página son las que Japonal publica sobre la entidad financiera. Esta demo no tramita ninguna solicitud ni calcula cuotas.</p>
    <h2>Cómo funciona</h2>${dias([['1. Diseño', 'Tu especialista prepara una propuesta que ajustáis juntos.'], ['2. Plazo', 'Decides qué importe financiar y en cuántos meses. Recibes un enlace por correo o WhatsApp.'], ['3. Solicitud', 'Rellenas el formulario en unos 15-20 minutos. Si te aprueban, el viaje queda reservado y se paga la primera cuota.']])}
    <h2 style="margin-top:28px">Opciones</h2>${lista(['Financiar todo el viaje de una vez.', 'Financiar solo el 50 % de la reserva y pagar el resto sin financiación unos 45 días antes de la salida.', 'Financiar más tarde el segundo pago o las experiencias extra, hablando con Atención al Cliente.', 'En viajes en grupo, cada adulto puede hacer su propia solicitud.'])}
    <h2 style="margin-top:28px">Condiciones publicadas</h2>${lista(['Hasta 4.900 € por persona, para residentes en España con DNI o NIE, también autónomos. El viaje debe ser de ida y vuelta.', 'Hace falta una tarjeta a tu nombre, mejor de débito (no sirven las prepago), con pagos en línea activados, y un móvil para autorizar el pago y recibir un código por SMS.', 'El enlace caduca a las 24 horas y, una vez iniciada la solicitud, hay 30 minutos para completarla.', 'Coste publicado: interés nominal (TIN) del 18 % y tasa anual equivalente (TAE) del 19,56 %. Cuanto más corto es el plazo, menos se paga en total.', 'La aprobación depende de la entidad financiera. La amortización anticipada tiene un coste del 0,5 % sobre el importe pendiente.'])}
    <h2 style="margin-top:28px">Preguntas frecuentes</h2>${faq([['¿Cuánto cuesta financiar?', 'Se suman intereses y gestión (TAE publicada del 19,56 %). El coste exacto se ve antes de firmar.'], ['¿Cuánto puedo financiar?', 'Hasta 4.900 € por persona. Si el viaje cuesta más, cada adulto hace su solicitud.'], ['¿El titular debe ser quien viaja?', 'No. Puede ser otra persona, como un familiar, aunque la aprobación suele ser más sencilla si es el viajero.'], ['¿Qué pasa si no me aprueban?', 'Probar otro importe o plazo no cambia la decisión. Se puede pagar de forma tradicional o pedir que otra persona sea la titular.']])}
    ${pend(['El TIN del 18 % y la TAE del 19,56 % son la financiación de Japonal con su entidad financiera: se muestran tal como los publica Japonal, sin presentarlos como propios.', 'Al tratarse de una oferta de crédito al consumo, conviene que un revisor jurídico valide el texto y la información precontractual.', 'La web de México remite a financiación sin detalles: queda por aclarar si aplica a residentes fuera de España (la web dice que no).'], 'financiacion-viajes-japonal/')}
    <p class="btn-fila" style="margin-top:22px"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a> <a class="btn sec2" href="${href('contacto/')}">Hablar con el equipo</a></p>
    <p class="peq suave">Teléfono ${CANALES.telefono} · ${CANALES.correo}</p>`), }),

  'trabaja-con-japonal': ({ href }) => ({ titulo: 'Trabaja con Japonal', html: pagina('Equipo', 'Trabaja con nosotros en Japonal.', 'Si buscas empleo en una agencia de viajes y te apasiona Japón, esta es la página para dar el primer paso.',
    `<p>Japonal diseña viajes personalizados a Japón con un equipo repartido entre España y Japón que conoce el país de primera mano. Busca personas que compartan esa pasión y quieran aportar a un proyecto en crecimiento.</p>
    <h2 style="margin-top:28px">Tres formas de formar parte</h2>${lista(['Personas: el equipo que diseña los viajes y acompaña a los clientes.', 'Entre España y Japón: compañeros repartidos entre los dos países, con el equipo de Tokio sobre el terreno.', 'Remoto: trabajo a distancia, con flexibilidad y confianza.'])}
    <h2 style="margin-top:28px">Qué ofrece</h2>${lista(['Trabajo remoto, eligiendo desde dónde.', 'Horarios flexibles para equilibrar vida personal y laboral.', 'Salario competitivo.', 'Un equipo joven y colaborativo, con aprendizaje y crecimiento.'])}
    <h2 style="margin-top:28px">A quién busca</h2>${lista(['Amantes de Japón, con conocimientos o experiencia en el país.', 'Personas dispuestas a aportar lo que saben y a aprender de otros, con energía y curiosidad.', 'La web no publica vacantes concretas ni detalla titulación, idiomas o años de experiencia: buscan talento de forma constante.'])}
    <h2 style="margin-top:28px">Cómo postularse</h2>${lista(['Enviar el currículum por correo y explicar por qué quieres formar parte del equipo.', 'O rellenar el formulario «Únete al equipo Japonal» de la web actual.'])}
    <p class="btn-fila" style="margin-top:20px"><button type="button" class="btn" data-g="canal" data-canal="correo">Escribir a ${CANALES.correo}</button> <a class="btn sec2" href="${href('sobre-nosotros/')}">Conocer al equipo</a></p>
    ${pend(['La demo no incluye todavía el formulario de candidaturas ni recoge datos de candidatos: antes de publicarlo habría que añadir su información de privacidad.', 'Si se publican ofertas concretas, conviene una lista de puestos con requisitos y condiciones.'], 'trabaja-con-japonal/')}`), }),

  condiciones: ({ href }) => ({ titulo: 'Condiciones del viaje combinado', html: pagina('Legal', 'Información precontractual del viaje combinado.', 'Resumen del formulario informativo que Japonal publica. El texto vigente es el de su web; esta página no lo sustituye.',
    `<p class="aviso-demo" role="note"><strong>Resumen, no texto legal.</strong> Para cualquier decisión se usa el documento original de Japonal Viajes, S.L.U., que enlazamos abajo.</p>
    <h2>Qué recoge</h2>${lista(['Los servicios de Japonal son un viaje combinado según la normativa de consumidores. La agencia responde de la ejecución del viaje en su conjunto y tiene garantía frente a insolvencia.', 'Organizadora: Japonal Viajes, S.L.U., con su licencia, domicilio y datos de contacto.', 'Pago: transferencia, tarjeta o PayPal. Con más de 90 días de antelación, entre el 50 % y el 60 % al reservar y el resto 60 días antes. Con menos de 90 días, el importe total.', 'Cancelación: el viajero puede cancelar antes de la salida y recuperar lo pagado, descontando los gastos de gestión y anulación. Si no se presenta, no hay devolución salvo acuerdo.', 'Cambios: las subidas de precio están limitadas, no pueden aplicarse en los últimos 20 días y, si superan el 8 %, dan derecho a resolver el contrato. Los cambios importantes en los elementos esenciales permiten resolver sin penalización.', 'Seguro opcional: Japonal informa, si se pide, de seguros de cancelación y asistencia.', 'Documentación: pasaportes, visados y trámites sanitarios son responsabilidad del viajero. Los menores necesitan autorización escrita de sus padres o tutores.', 'Movilidad reducida: hay que avisar antes de reservar para valorar si el viaje es viable.', 'Datos personales: se remite a la política de privacidad.'])}
    <p><a class="btn sec2" href="${href('privacidad/')}">Política de privacidad</a> <a class="btn sec2" href="${href('aviso-legal/')}">Aviso legal</a> <a class="btn sec2" href="${href('cookies/')}">Cookies</a></p>
    ${pend(['La página original no trata como secciones propias las reservas, la responsabilidad ni las reclamaciones, y no menciona la jurisdicción aplicable.', 'Debe revisar el texto un abogado de Japonal antes de publicarlo: esta demo no cambia sus condiciones.'], 'condiciones/')}`), }),
};
