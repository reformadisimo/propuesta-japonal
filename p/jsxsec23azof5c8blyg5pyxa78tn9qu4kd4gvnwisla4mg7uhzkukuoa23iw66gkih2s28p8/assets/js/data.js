/* Datos de la demo, separados del diseño.
   Fuente de cada dato: PDF maestro de Casiopea 360 (29-nov-2026), que cita las páginas públicas de Japonal.
   Las etiquetas de tipo de viaje e intereses de cada ruta son EJEMPLOS de la demo (ejemplo: true) y se validan con Japonal.
   Precios: referencias públicas "desde", por persona y con vuelos. Se revalidan antes de publicar. */

export const VERIFICADO = '29-11-2026';

export const FILTROS = {
  dur: {
    etiqueta: 'Duración',
    opciones: [['10', '10 días'], ['12', '12 días'], ['15', '15 días'], ['otra', 'Otra duración']],
  },
  tipo: {
    etiqueta: 'Tipo de viaje',
    opciones: [['primera', 'Primera vez'], ['luna', 'Luna de miel'], ['familia', 'En familia']],
  },
  int: {
    etiqueta: 'Intereses',
    opciones: [['ciudades', 'Ciudades y cultura'], ['montana', 'Montaña'], ['playa', 'Japón y playa']],
  },
};
export const ORDEN_FILTROS = ['dur', 'tipo', 'int'];

export const RUTAS = [
  {
    id: 'esencias', slug: 'japon-viajes/esencias-de-japon/', titulo: 'Esencias de Japón',
    dias: 10, noches: 7, durKey: '10', desde: 3000,
    resumen: 'Osaka, Kioto y Tokio en una primera mirada a Japón.',
    chip: 'Tres grandes ciudades', tipos: ['primera'], ints: ['ciudades'], arte: 'kyoto',
    etapas: [
      { ciudad: 'Osaka', noches: 2, texto: 'Llegada con traslado privado, Dotonbori, castillo de Osaka, mirador del Umeda Sky Building y cena en Shinsekai. Excursión opcional a Nara.', lat: 34.69, lon: 135.50 },
      { ciudad: 'Kioto', noches: 2, texto: 'Castillo de Nijo, Kiyomizu-dera, Gion, Fushimi Inari, Arashiyama, Pontocho, Kinkaku-ji y Ryoan-ji.', lat: 35.01, lon: 135.77 },
      { ciudad: 'Tokio', noches: 3, texto: 'Llegada en tren bala; Asakusa y Senso-ji, Ueno y Ameyoko, Harajuku, Shibuya y Shinjuku. Mañana libre el último día; teamLab opcional.', lat: 35.68, lon: 139.69 },
    ],
    diario: {"nota": "Itinerario de referencia de la ficha pública de Japonal, con palabras propias (consultada el 29-11-2026). El orden y las visitas se ajustan al preparar tu propuesta.", "dias": [["Día 1", "Vuelo a Japón", "Sale el vuelo hacia Osaka."], ["Día 2", "Llegada a Osaka · noche 1 en Osaka", "Un traslado privado te recoge en el aeropuerto. Por la tarde, paseo por el canal de Dotonbori, entre rótulos y el cartel de Glico, y cena en los puestos de takoyaki y okonomiyaki."], ["Día 3", "Osaka · noche 2 en Osaka", "Mañana en el castillo de Osaka, con fosos, murallas y parque, y subida opcional al torreón. Tarde en el mirador del Umeda Sky Building. Cena en Shinsekai, un barrio retro junto a la torre Tsutenkaku, con kushikatsu. Alternativa: cambiar este día por una excursión a Nara para ver los ciervos."], ["Día 4", "Tren a Kioto · noche 1 en Kioto", "Llegada en tren desde Osaka. Por la mañana, castillo de Nijo y su suelo de madera que cruje; después Kiyomizu-dera, las cuestas de Higashiyama y la pagoda Yasaka. Al atardecer, Gion."], ["Día 5", "Kioto · noche 2 en Kioto", "A primera hora, Fushimi Inari y sus miles de torii rojos; si sigues unos veinte minutos más, hay mucha menos gente. Tarde en el bosque de bambú de Arashiyama y el puente Togetsukyo. Cena en Pontocho, un callejón junto al río Kamo."], ["Día 6", "De Kioto a Tokio en tren bala · noche 1 en Tokio", "Antes del tren, el Pabellón Dorado (Kinkaku-ji) y el jardín zen de Ryoan-ji. Ya en Tokio, paseo nocturno por Asakusa y la orilla del río Sumida."], ["Día 7", "Asakusa, Ueno y Ameyoko · noche 2 en Tokio", "Por la mañana, el templo Senso-ji y la calle Nakamise. Después, el parque de Ueno y, para terminar, el mercado Ameyoko bajo las vías del tren."], ["Día 8", "Harajuku, Shibuya y Shinjuku · noche 3 en Tokio", "Mañana en la calle Takeshita de Harajuku, tarde en el cruce de Shibuya y noche en Shinjuku, entre rascacielos e izakayas."], ["Día 9", "Mañana libre y salida", "Mañana libre para compras o, si quieres, el museo teamLab. Por la tarde, traslado privado al aeropuerto."], ["Día 10", "Llegada a casa", "Opcionales de la ruta: ceremonia del té o paseo en kimono por Higashiyama, en Kioto."]]},
    full: { lead: 'La ruta clásica de Osaka a Kioto y Tokio, sin volver sobre tus pasos: 7 noches en Japón dentro de los 10 días con vuelos.', incluye: ['Vuelos de ida y vuelta.', 'Traslados privados con meet and greet al llegar y al salir.', 'Hoteles céntricos con desayuno.', 'Trenes entre ciudades y pases de transporte.', 'Tarjeta SIM con internet desde la llegada.', 'Seguro de viaje con cancelación (las coberturas se explican antes de reservar).', 'Un especialista que diseña el viaje contigo y asistencia por WhatsApp en español con el equipo de Tokio.', 'Itinerario y billetes en la app de viaje; Kit Japonal con guía y listas de mapas.', 'Álbum de fotos impreso al volver.'], noIncluye: ['Noche en ryokan (se puede añadir).', 'Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Otros traslados privados no indicados.', 'Check-in y elección de asiento en los vuelos.', 'Entradas a templos, museos y atracciones, salvo las indicadas.'], exp: [['Kimono en Kioto', 'Pasear con ropa tradicional por Higashiyama.'], ['Ceremonia del té', 'En una casa de té tradicional de Kioto.'], ['Excursión al monte Fuji', 'Una jornada desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Experiencia samurái', 'Clase de katana en Kioto o Tokio.'], ['Entrenamiento de sumo', 'Desde dentro de un establo.'], ['Parque de atracciones', 'Por ejemplo Universal Studios Japan, en Osaka.'], ['Noche en un templo budista', 'Con los monjes.']], faq: [['¿Son suficientes 10 días?', 'Para un primer viaje por la ruta clásica Osaka-Kioto-Tokio, sí, con traslados reducidos.'], ['¿Incluye los vuelos internacionales?', 'Sí, desde la salida hasta el regreso a casa.'], ['¿Se puede salir de otro aeropuerto?', 'Depende de la ciudad. Si hay vuelo directo a Tokio, la ruta se hace al revés.'], ['¿Es buen viaje con niños?', 'Sí: se adapta el ritmo y se pueden añadir días en parques temáticos. Para niños pequeños se recomienda la ruta de 12 o 15 días.'], ['¿Se puede añadir una noche en ryokan?', 'Sí, con onsen y, si se desea, onsen privado. Hakone es la parada que más se recomienda; se pueden añadir una o dos noches.'],
 ['¿Qué vuelos se usan?', 'Hay vuelos directos a Tokio y Osaka desde varias ciudades de Europa y América. Si no hay directo, se busca una sola escala de 5 horas como máximo, con la misma aerolínea y la maleta facturada hasta destino. No se trabaja con aerolíneas de bajo coste.'],
 ['¿Qué diferencia hay con la ruta de 12 días?', 'La de 12 días suma Himeji (excursión desde Osaka), una noche más en Kioto, Nara como excursión y una noche en ryokan en Hakone.'],
 ['¿Cómo me baño en un onsen?', 'Se entra sin bañador, después de ducharse bien sentado en los taburetes, y la toallita pequeña no se mete en el agua. Con onsen privado se puede ir en familia, en grupo o con tatuajes.'],
 ['¿Puedo cambiar el orden de la ruta?', 'Sí, es orientativo: se puede invertir, alargar una ciudad, empezar por Tokio o añadir Nara. Primero cuentas tu idea, se ajusta la ruta y luego se reserva; durante el viaje, el equipo de Tokio atiende por WhatsApp.']] }, fuente: 'Catálogo público de Japonal', ejemplo: true,
  },
  {
    id: 'imprescindible', slug: 'viaje-a-japon-de-12-dias/', titulo: 'Japón imprescindible',
    dias: 12, noches: 9, durKey: '12', desde: 3100,
    resumen: 'Las grandes ciudades y una noche de ryokan en Hakone.',
    chip: 'Con noche en ryokan', tipos: ['primera'], ints: ['ciudades'], arte: 'onsen',
    etapas: [
      { ciudad: 'Osaka', noches: 2, texto: 'Castillo de Osaka, Dotonbori al anochecer y takoyaki en Namba. Excursión de un día al castillo de Himeji, Patrimonio de la Humanidad, y su jardín Kokoen.', lat: 34.69, lon: 135.50 },
      { ciudad: 'Kioto', noches: 3, texto: 'Pontocho, Fushimi Inari, Kinkaku-ji, Ryoan-ji, Higashiyama y Gion. Excursión de un día a Nara: ciervos y Gran Buda de Todai-ji.', lat: 35.01, lon: 135.77 },
      { ciudad: 'Hakone', noches: 1, texto: 'Ryokan con onsen, valle de Owakudani y lago Ashi con vistas al Fuji si el tiempo acompaña.', lat: 35.23, lon: 139.02 },
      { ciudad: 'Tokio', noches: 3, texto: 'Asakusa y Senso-ji, Akihabara, Harajuku, Shibuya y Shinjuku, con una última mañana libre.', lat: 35.68, lon: 139.69 },
    ],
    diario: {"nota": "Itinerario de referencia de la ficha pública de Japonal, con palabras propias (consultada el 29-11-2026). La ficha original habla de 2 noches en Osaka, pero el día 3 es una excursión de ida y vuelta, lo que sugiere una noche más allí dentro de las 9 noches totales: Japonal debe confirmar el reparto.", "dias": [["Día 1", "Osaka · noche 1", "Vuelo a Japón y llegada a Osaka. Traslado privado al hotel. Opcional: mirador del Umeda Sky Building al día siguiente."], ["Día 2", "Osaka · noche 2", "Castillo de Osaka y su parque, con museo sobre la historia de la ciudad y vistas desde el último piso. Por la tarde-noche, canal de Dotonbori y calles de Namba, con el cartel de Glico, y cena de takoyaki y okonomiyaki. Opcional: una noche extra en Osaka para Universal Studios Japan y Super Nintendo World."], ["Día 3", "Excursión a Himeji, desde Osaka", "Ida y vuelta en tren. Castillo de Himeji, original y Patrimonio de la Humanidad, que se visita por dentro y descalzo, y jardín Kokoen, junto al castillo, con estanques y una casa de té."], ["Día 4", "Kioto", "Llegada en tren desde Osaka. Primera tarde junto al río Kamo y cena en Pontocho."], ["Día 5", "Excursión a Nara, desde Kioto", "Tren de menos de una hora. Parque de los ciervos, mejor por la mañana; templo Todai-ji con el Gran Buda de bronce y santuario Kasuga Taisha, con cientos de faroles de piedra."], ["Día 6", "Kioto", "Mañana temprano en Fushimi Inari. Después, Kinkaku-ji y el jardín zen de Ryoan-ji. Tarde en Higashiyama, con la pagoda Yasaka, y en Gion. Opcional: paseo en kimono o ceremonia del té en una casa tradicional."], ["Día 7", "Hakone · noche en ryokan", "Tren bala desde Kioto. Noche en ryokan con onsen, tatami, yukata y baño termal. Opcional, antes del tren del día siguiente: valle volcánico de Owakudani y torii del lago Ashi, con el Fuji si hay buen tiempo."], ["Día 8", "Tokio", "Tren desde Hakone a Tokio. Tarde libre para pasear por tu barrio y cenar ramen o sushi."], ["Día 9", "Tokio", "Por la mañana, Asakusa con el templo Senso-ji y su calle de puestos, y el parque de Ueno. Por la tarde, Akihabara, con manga, anime y videojuegos."], ["Día 10", "Tokio", "Calle Takeshita de Harajuku y cruce de Shibuya. Noche en Shinjuku, con rascacielos y callejones de izakayas. Opcionales: museo teamLab, Torre de Tokio o Skytree, o una excursión al monte Fuji."], ["Día 11", "Tokio", "Última mañana libre y traslado privado al aeropuerto."], ["Día 12", "Llegada a casa", ""]]},
    full: { lead: 'Las grandes ciudades con Himeji, Nara y una noche de ryokan en Hakone: 9 noches en Japón dentro de los 12 días con vuelos.', incluye: ['Vuelos de ida y vuelta.', 'Traslados privados con meet and greet al llegar y al salir.', 'Hoteles céntricos con desayuno.', 'Una noche en ryokan con onsen en Hakone.', 'Trenes entre ciudades y pases de transporte.', 'Tarjeta SIM con internet desde la llegada.', 'Seguro de viaje con cancelación (las coberturas se explican antes de reservar).', 'Un especialista que diseña el viaje contigo y asistencia por WhatsApp en español con el equipo de Tokio.', 'Itinerario y billetes en la app de viaje; Kit Japonal con guía y listas de mapas.', 'Álbum de fotos impreso al volver.'], noIncluye: ['Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Otros traslados privados no indicados.', 'Check-in y elección de asiento en los vuelos.', 'Entradas a templos, museos y atracciones, salvo las indicadas.'], exp: [['Kimono en Kioto', 'Pasear con ropa tradicional por Higashiyama.'], ['Ceremonia del té', 'En una casa de té tradicional de Kioto.'], ['Excursión al monte Fuji', 'Una jornada desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Experiencia samurái', 'Clase de katana en Kioto o Tokio.'], ['Entrenamiento de sumo', 'Desde dentro de un establo.'], ['Parque de atracciones', 'Por ejemplo Universal Studios Japan, en Osaka.'], ['Noche en un templo budista', 'Con los monjes.']], faq: [['¿Los 12 días incluyen los vuelos?', 'Sí: cuentan desde que sales de casa hasta que vuelves.'], ['¿Qué diferencia hay con el viaje de 10 días?', 'Añade Himeji, Nara y una noche en ryokan en Hakone, con un ritmo más tranquilo.'], ['¿Por qué empieza en Osaka y acaba en Tokio?', 'Para no volver sobre tus pasos y dejar la gran ciudad para el final. Se puede hacer al revés si encaja mejor con los vuelos.'], ['¿Vale la pena Himeji si ya visitas el castillo de Osaka?', 'Sí: el de Himeji es original y se recorre por dentro.'], ['¿Se puede añadir Universal Studios Japan?', 'Sí, con una noche extra en Osaka y entradas reservadas con el viaje.'], ['¿Hay una ruta más larga?', 'Sí, la de 15 días, también con una variante por los Alpes japoneses.']] }, fuente: 'Catálogo público de Japonal', ejemplo: true,
  },
  {
    id: 'completo', slug: 'japon-viajes/japon-al-completo/', titulo: 'Japón al completo',
    dias: 15, noches: 12, durKey: '15', desde: 3200,
    resumen: 'Osaka, Nara, Kioto, Hakone y Tokio, con más tiempo en cada etapa.',
    chip: '12 noches en Japón', tipos: ['primera'], ints: ['ciudades'], arte: 'kyoto',
    etapas: [
      { ciudad: 'Osaka', noches: 2, texto: 'Primer contacto con la ciudad, sus barrios y su cocina.', lat: 34.69, lon: 135.50 },
      { ciudad: 'Nara', noches: 0, texto: 'Visita de paso: una parada de camino a Kioto.', lat: 34.685, lon: 135.805 },
      { ciudad: 'Kioto', noches: 4, texto: 'Templos, jardines y calles para explorar con tiempo.', lat: 35.01, lon: 135.77 },
      { ciudad: 'Hakone', noches: 1, texto: 'Un cambio de ritmo en un ryokan con onsen.', lat: 35.23, lon: 139.02 },
      { ciudad: 'Tokio', noches: 5, texto: 'Barrios, cultura y espacio para tus planes.', lat: 35.68, lon: 139.69 },
    ],
    diario: {"nota": "Itinerario de referencia de la ficha pública de Japonal, con palabras propias (consultada el 29-11-2026). Son 12 noches en Japón: Osaka 2, Kioto 4, Hakone 1 y Tokio 5. La ficha original no detalla día a día la variante de los Alpes.", "dias": [["Día 1", "Vuelo a Japón", ""], ["Día 2", "Osaka · noche 1", "Llegada, traslado privado al hotel y tarde en Dotonbori y Namba, con el canal, el cartel de Glico y los puestos de takoyaki y okonomiyaki."], ["Día 3", "Osaka · noche 2", "Castillo de Osaka por la mañana, Shinsekai a mediodía, con la torre Tsutenkaku y bares de kushikatsu, y mirador del Umeda Sky Building al atardecer. Opcional: cambiar este día por Universal Studios Japan y Super Nintendo World, con entradas gestionadas por el equipo."], ["Día 4", "De paso por Nara, a Kioto · noche 3", "Mañana en Nara, sin dormir allí: parque de los ciervos, Todai-ji con su Gran Buda y santuario Kasuga Taisha. De camino a Kioto, Fushimi Inari. Por la tarde, paseo junto al río Kamo y cena en Pontocho."], ["Día 5", "Kioto · noche 4", "Kiyomizu-dera y bajada por Higashiyama, con la pagoda Yasaka. Por la tarde, Gion."], ["Día 6", "Kioto · noche 5", "Por la mañana, Arashiyama: bosque de bambú, Tenryu-ji y puente Togetsukyo. Por la tarde, Kinkaku-ji y el jardín zen de Ryoan-ji."], ["Día 7", "Kioto · noche 6", "Día libre. Propuestas: ceremonia del té, paseo en kimono o mercado de Nishiki, con las experiencias opcionales de té y kimono."], ["Día 8", "Hakone · noche 7", "Tren bala desde Kioto. Alojamiento en ryokan con yukata, cena kaiseki y baño termal."], ["Día 9", "Hakone y llegada a Tokio · noche 8", "Valle volcánico de Owakudani y torii rojo del lago Ashi; si el día está despejado, se ve el monte Fuji. Por la tarde, tren a Tokio."], ["Día 10", "Tokio · noche 9", "Asakusa, con Senso-ji, y parque de Ueno por la mañana. Akihabara por la tarde."], ["Día 11", "Tokio · noche 10", "Harajuku, con la calle Takeshita y el santuario Meiji; cruce de Shibuya y, de noche, izakayas de Shinjuku."], ["Día 12", "Tokio · noche 11", "Opcional: museo de arte digital teamLab."], ["Día 13", "Tokio · noche 12", "Día libre o excursión al monte Fuji."], ["Día 14", "Tokio", "Últimas compras y traslado privado al aeropuerto."], ["Día 15", "Llegada a casa", ""]]},
    full: { lead: 'La ruta clásica con más tiempo en cada etapa: Osaka, Nara de paso, Kioto, una noche de ryokan en Hakone y Tokio. Se puede hacer de Tokio a Osaka y el equipo calcula las dos opciones para que elijáis.', incluye: ['Vuelos de ida y vuelta, reservados con el resto del viaje.', 'Traslados privados con meet and greet al llegar y al salir.', 'Hoteles céntricos con desayuno.', 'Una noche en ryokan con cena kaiseki y onsen en Hakone.', 'Trenes entre ciudades y pases de transporte.', 'Tarjeta SIM con internet.', 'Seguro de viaje con cancelación.', 'Un especialista asignado y asistencia por WhatsApp en español durante el viaje.', 'Itinerario en la app de viaje, con horarios y billetes.', 'Kit Japonal: guía de unas 200 páginas y documentación ordenada día a día.', 'Listas de mapas con más de 500 sitios para comer.'], noIncluye: ['Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Traslados privados no indicados.', 'Check-in y elección de asientos en los vuelos.', 'Entradas a templos, museos y atracciones, salvo las indicadas.'], exp: [['Ceremonia del té', 'En una casa tradicional de Kioto.'], ['Kimono o yukata', 'Un paseo por Kioto con ropa tradicional.'], ['Excursión al monte Fuji', 'Un día completo desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Experiencia samurái', 'Un día de aprendiz de samurái.'], ['Entrenamiento de sumo', 'En Ryogoku, Tokio.'], ['Parque de atracciones', 'Universal Studios Japan, en Osaka.'], ['Noche en un templo budista', 'Alojamiento con los monjes.'], ['Hiroshima y Miyajima', 'Se suman con uno o dos días extra: Hiroshima está a menos de dos horas en tren bala desde Osaka o Kioto.']], faq: [['¿Los 15 días incluyen los vuelos?', 'Sí. Se cuentan desde que salís de casa hasta que volvéis; son 12 noches en Japón.'], ['¿Se ve el monte Fuji?', 'Desde Hakone, el día de la ruta circular, si el cielo está despejado. También se puede sumar una excursión de un día desde Tokio.'], ['¿Se puede hacer al revés, de Tokio a Osaka?', 'Sí. El equipo calcula las dos opciones para que elijáis; empezar por Osaka suele salir más barato, aunque no siempre.'], ['¿Qué diferencia hay con las rutas de 10 y 12 días?', 'La de 12 días pasa por Himeji y Nara con menos noches por ciudad; la de 10 se centra en Osaka, Kioto y Tokio.'], ['¿Y con la ruta por los Alpes japoneses?', 'Cambia la noche de Hakone por Kanazawa, Shirakawa-go y Takayama, y resta una noche en Kioto y otra en Tokio.'], ['¿Se puede añadir Hiroshima y Miyajima?', 'Sí, con uno o dos días extra. También se pueden añadir noches en la ciudad que prefiráis.'], ['¿Qué vuelos y condiciones tienen?', 'Los vuelos van incluidos; el check-in y la elección de asientos corren por vuestra cuenta. Las aerolíneas y tarifas concretas se confirman en el presupuesto.'], ['¿Cuándo se eligen las experiencias?', 'Unos 70 días antes de salir. El Kit Japonal llega un mes antes del viaje.']] },
    fuente: 'Ficha pública de 15 días', ejemplo: false,
  },
  {
    id: 'alpes', slug: 'japon-viajes/japon-al-completo/?variante=alpes', titulo: 'Japón por los Alpes',
    dias: 15, noches: 12, durKey: '15', desde: 3500, variante: 'alpes', base: 'completo',
    resumen: 'Kanazawa, Shirakawa-go y Takayama entre Kioto y Tokio.',
    chip: '12 noches · pueblos de montaña', tipos: ['primera'], ints: ['montana'], arte: 'alpes',
    /* Etapas propias de la variante (ficha pública de Japonal, contrastada el 29/11/2026): 2+3+1+2+4 = 12 noches. Shirakawa-go es visita sin pernoctación. No hereda nada de la base. */
    etapas: [
      { ciudad: 'Osaka', noches: 2, texto: 'Dos noches para empezar el viaje.', lat: 34.69, lon: 135.50 },
      { ciudad: 'Kioto', noches: 3, texto: 'Tres noches para explorar con calma.', lat: 35.01, lon: 135.77 },
      { ciudad: 'Kanazawa', noches: 1, texto: 'Una noche para conocer la ciudad.', lat: 36.56, lon: 136.66 },
      { ciudad: 'Shirakawa-go', noches: 0, texto: 'Visita sin pernoctación.', lat: 36.26, lon: 136.91 },
      { ciudad: 'Takayama', noches: 2, texto: 'Dos noches en la ciudad de montaña.', lat: 36.14, lon: 137.25 },
      { ciudad: 'Tokio', noches: 4, texto: 'Cuatro noches para cerrar el viaje.', lat: 35.68, lon: 139.69 },
    ],
    fuente: 'Ficha pública de Japonal (revalidar vigencia antes de publicar)', ejemplo: false,
  },
  {
    id: 'luna', slug: 'luna-de-miel-en-japon/', titulo: 'Luna de miel en Japón',
    dias: null, noches: 12, durKey: 'otra', desde: 3200,
    resumen: 'Una ruta para compartir Japón y celebrar el viaje a vuestra manera.',
    chip: 'A tu medida', tipos: ['luna'], ints: ['ciudades'], arte: 'kimono',
    etapas: [
      { ciudad: 'Osaka', noches: 2, texto: 'Llegada con traslado privado, Dotonbori, castillo de Osaka, Shinsekai y el mirador de Umeda Sky. Universal Studios Japan, como opción.', lat: 34.69, lon: 135.50 },
      { ciudad: 'Kioto', noches: 3, texto: 'Fushimi Inari, Kiyomizu-dera y Gion, Kinkaku-ji y Arashiyama; kimono o ceremonia del té, como opción. Nara, de paso en un día: ciervos y Gran Buda de Todai-ji.', lat: 35.01, lon: 135.77 },
      { ciudad: 'Hakone', noches: 1, texto: 'Una noche en ryokan con onsen privado, el torii del lago Ashi y el valle de Owakudani.', lat: 35.23, lon: 139.02 },
      { ciudad: 'Tokio', noches: 4, texto: 'Asakusa, Shibuya, Harajuku, Shinjuku, Ueno y Akihabara, con excursiones de un día (monte Fuji) y teamLab como opción.', lat: 35.68, lon: 139.69 },
    ],
    diario: {"nota": "Itinerario de referencia de la ficha pública de Japonal, con palabras propias (consultada el 29-11-2026). La página original no numera los días: la numeración se reconstruye a partir de las noches por ciudad (Osaka 2, Kioto 4, Hakone 1, Tokio 5; 12 en total) y los vuelos no se detallan. Los ryokan y los onsen privados dependen del tipo de habitación, que se confirma al preparar el presupuesto. La alternativa de 16 días por los Alpes tampoco detalla las noches de Osaka, Kioto y Tokio.", "dias": [["Día 1", "Llegada a Osaka · noche 1", "Traslado privado desde el aeropuerto con meet and greet. Se recomienda pasear por Dotonbori, que suele ser lo primero que se ve al llegar."], ["Día 2", "Osaka · noche 2", "Dotonbori y Namba, con takoyaki y okonomiyaki, el mercado Kuromon, el templo Hozenji y la calle Ukiyo Koji. Castillo de Osaka, con museo y mirador. Shinsekai y la torre Tsutenkaku, mejor de noche. Mirador Umeda Sky, ideal al atardecer. Opcional: Universal Studios Japan, con entradas gestionadas por Japonal."], ["Día 3", "Nara y Kioto · noche 3 en Kioto", "Parada de paso en Nara, sin dormir allí: parque de los ciervos, santuario Kasuga Taisha y templo Todai-ji con el Gran Buda. Por la tarde, llegada a Kioto, con posibilidad de visitar Fushimi Inari, justo antes de la ciudad."], ["Días 4 a 6", "Kioto · noches 4, 5 y 6", "Visitas a vuestro criterio: Fushimi Inari, si no se hizo el día 3; Kiyomizu-dera y Gion, con las cuestas de Sannenzaka y Ninenzaka; Kinkaku-ji y Arashiyama, que suelen hacerse el mismo día; mercado Nishiki, castillo de Nijo y Ginkaku-ji; y cena en Pontocho. Opcionales: kimono o yukata y ceremonia del té en una casa tradicional."], ["Día 7", "De Kioto a Hakone · noche 7 en Hakone", "Viaje a Hakone, a unas dos horas de Tokio, y llegada por la tarde al ryokan. Yukata, cena kaiseki y onsen privado según el tipo de habitación."], ["Día 8", "Hakone y traslado a Tokio · noche 8 en Tokio", "Ruta circular de Hakone en funicular, teleférico y barco, con parada en el valle de Owakudani y sus huevos negros. Opcional, si se llega pronto: Museo al Aire Libre de Hakone. Después, tren a Tokio."], ["Días 9 a 12", "Tokio · noches 9 a 12", "Cuatro días para repartir entre Asakusa, con Senso-ji y el río Sumida; Shibuya, Harajuku y Shinjuku, con el santuario Meiji, Omoide Yokocho y Golden Gai; Ueno, Ameyoko y Akihabara; y la Torre de Tokio, el mercado exterior de Tsukiji y Ginza. Excursiones de un día: Kamakura, Nikko o los lagos del Fuji. Opcionales: teamLab, Tokyo Disney o el parque Ghibli, con entradas gestionadas por Japonal."], ["Día 13", "Regreso", "Traslado privado del hotel al aeropuerto."]]},
    full: { lead: 'La ruta más elegida por las parejas: Osaka, Nara, Kioto, una noche de ryokan en Hakone y Tokio. La variante de 16 días suma Kanazawa, Shirakawa-go, Takayama y Gero Onsen.', incluye: ['Vuelos de ida y vuelta.', 'Hoteles céntricos con desayuno; se avisa a los hoteles de que es una luna de miel.', 'Una noche en ryokan con onsen privado.', 'Traslados privados con meet and greet al llegar y al salir.', 'Trenes entre ciudades.', 'Dos tarjetas SIM con internet.', 'Seguro de viaje con cancelación.', 'Un especialista que diseña el viaje con vosotros y asistencia por WhatsApp en español con el equipo de Tokio.', 'Itinerario en la app de viaje y Kit Japonal: guía, documentación ordenada y listas de mapas con sitios para comer.', 'Un detalle para la pareja y un álbum de fotos al volver.'], noIncluye: ['Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Otros traslados privados no indicados.', 'Check-in y asiento en los vuelos.', 'Entradas, salvo las indicadas expresamente.'], exp: [['Kimono o yukata', 'Un paseo por Kioto con ropa tradicional.'], ['Ceremonia del té', 'En una casa de té de Kioto.'], ['Excursión al monte Fuji', 'Un día completo desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Ryokan con onsen privado', 'Al menos una noche; más si la pareja quiere desconectar.'], ['Universal Studios Japan', 'Opcional, en Osaka, con Super Nintendo World.'], ['Museo Ghibli', 'Muy pocas plazas y solo con acompañante del equipo; se gestionan al salir a la venta.']], faq: [['¿Cuántos días conviene dedicar a una luna de miel en Japón?', 'La ruta más elegida dura 15 días, con una noche en ryokan. Hay una variante de 16 por los Alpes japoneses.'], ['¿Cuál es la mejor época?', 'Primavera y otoño son las más agradecidas; el equipo te orienta según tus fechas y lo que busquéis.'], ['¿Puedo añadir playa?', 'Sí: Maldivas, Okinawa, Tailandia, Bali o Dubái se combinan con Japón, con los vuelos incluidos.'], ['¿Un ryokan admite tatuajes?', 'Muchos onsen públicos los limitan; con onsen privado no hay problema. Se explica al preparar el viaje.'], ['¿Se avisa a los hoteles de que es una luna de miel?', 'Sí, y el Kit Japonal lleva un detalle para la pareja.'], ['¿Con cuánta antelación conviene reservar?', 'Lo habitual es reservar entre 6 y 9 meses antes, y la mayoría lo hace hacia los 7 meses, sobre todo para flor del cerezo y otoño. La elección de experiencias se cierra unos 70 días antes.'], ['¿Hay asistencia durante el viaje?', 'Sí: el equipo de Tokio atiende en español por WhatsApp.'],
 ['¿Qué ryokan se suelen elegir para una luna de miel?', 'En Hakone, un ryokan junto al río con onsen privado en la terraza de la habitación (se confirma al presupuestar). En la variante por los Alpes, una noche opcional en Gero Onsen, en un edificio histórico de madera con baños al aire libre y cena kaiseki. El onsen privado se agota pronto: si la habitación no lo trae, se puede reservar por horas.'],
 ['¿Dónde nos alojaremos en las ciudades?', 'En hoteles céntricos con desayuno, en zonas como Shinjuku, Shibuya o Ginza, con la opción de un hotel de lujo para el final del viaje.'],
 ['¿Qué hace falta para entrar a un onsen con tatuajes?', 'Con tatuajes pequeños suele bastar un apósito; con tatuajes grandes, lo mejor es un onsen privado. Se explica al preparar el viaje.'],
 ['¿Qué consejos hay para disfrutarlo más?', 'Bañarse al amanecer en el onsen, reservar con guía la visita al templo Ninja-dera de Kanazawa si hacéis la variante de los Alpes, dar a los ciervos de Nara solo las galletas oficiales y, en los Alpes, enviar las maletas aparte con el servicio de envío.'],
 ['¿Se pueden conseguir entradas para el Museo Ghibli, Universal o Disney?', 'Sí, se gestionan en cuanto salen a la venta. El Museo Ghibli tiene muy pocas plazas y solo se visita con un acompañante del equipo.'],
 ['¿Cómo se paga y qué pasa si hay que cancelar?', 'El pago se hace en dos partes (la mitad al reservar y el resto unos 45 días antes de salir) o de una vez si el viaje es en menos de 75 días. Todos los viajes llevan seguro de cancelación; si el motivo no está cubierto, hay un cargo de gestión más los gastos no reembolsables. Detalle en la página de pagos y financiación.'],
 ['¿Hace falta visado?', 'Para estancias turísticas cortas no, con pasaporte de España, la UE y otros países; el pasaporte debe estar vigente durante toda la estancia. Para otras nacionalidades, se consulta la web oficial del Ministerio de Exteriores de Japón.']] }, fuente: 'Landing pública de luna de miel', ejemplo: true,
  },
];

/* Opción conceptual del configurador: no es producto actual y no aparece en el catálogo. */
export const OPCIONES_CONFIGURADOR = {
  A: {
    id: 'completo', letra: 'A', titulo: 'Clásico con ryokan', arte: 'onsen',
    texto: 'Un recorrido más variado, con Hakone y ryokan.',
    estancias: [['Osaka', 2], ['Kioto', 4], ['Hakone', 1], ['Tokio', 5]],
    estado: 'Basado en la estructura pública de Japón al completo.',
  },
  B: {
    id: 'conf-b', letra: 'B', titulo: 'Más tiempo en cada ciudad', arte: 'kiyomizubosque',
    texto: 'Un recorrido más pausado, con más Kioto.',
    estancias: [['Osaka', 2], ['Kioto', 5], ['Tokio', 5]],
    estado: 'Variante conceptual de Casiopea, pendiente de validar con operaciones. No es un producto actual.',
  },
};

export const INCLUIDO = [
  'Vuelos de ida y regreso.',
  'Alojamiento con desayuno y una estancia en ryokan.',
  'Traslados de llegada y salida previstos.',
  'Billetes y pases para el recorrido entre ciudades.',
  'SIM y seguro con cobertura de cancelación según póliza.',
  'Diseño de ruta, materiales del viaje y apoyo desde Tokio.',
];
export const NO_INCLUIDO = [
  'Comidas y desplazamientos no recogidos en la propuesta.',
  'Entradas y actividades opcionales no especificadas.',
  'Servicios adicionales de vuelo que no se indiquen.',
];

export const EXPERIENCIAS = [
  ['Ceremonia del té', 'Acercarte a un ritual japonés.'],
  ['Un día de kimono', 'Otra forma de recorrer Kioto.'],
  ['Excursión al Fuji', 'Añadir una jornada fuera de la ciudad.'],
];

export const FAQ_FICHA = [
  ['¿Son 15 noches en Japón?', 'No. La ruta publicada cuenta 15 días con vuelos y 12 noches en Japón. Puedes pedir una duración diferente.'],
  ['¿Podemos empezar por Tokio?', 'Sí, la ruta puede plantearse en sentido inverso. Tu especialista revisa vuelos y recorrido.'],
  ['¿Cambiar ciudades o añadir noches?', 'Puedes plantearlo al preparar la propuesta. Recorrido y precio se ajustan a los cambios acordados.'],
  ['¿Se garantiza ver el monte Fuji?', 'La visibilidad depende de la meteorología. Hakone no garantiza verlo despejado.'],
];

export const FAQ_HOME = [
  ['¿Viajaré con un grupo organizado?', 'Viajas por tu cuenta y a tu ritmo. Preparas la ruta con tu especialista y tienes apoyo del equipo de Tokio durante el viaje.'],
  ['¿Tengo que saber ya qué quiero visitar?', 'Puedes empezar por una idea. Tus fechas, intereses y forma de viajar nos ayudan a plantear la ruta.'],
  ['¿Los vuelos están incluidos?', 'Las referencias de precio mostradas aquí incluyen vuelos. Tu propuesta detallará los servicios concretos de tu viaje.'],
];

export const FAQ_EXPLORADOR = [
  ['¿Son circuitos cerrados?', 'Las rutas son un punto de partida. Puedes plantear cambios de duración, ciudades o experiencias antes de reservar.'],
  ['¿Por qué precios «desde»?', 'Fechas, alojamientos y servicios cambian el importe. Recibirás una propuesta concreta.'],
  ['¿No encuentras tu ruta?', 'Cuéntanos los lugares que te interesan y cómo quieres viajar.'],
];

export const FAQ_PROCESO = [
  ['¿Voy acompañado por un guía?', 'El modelo de viaje es por cuenta propia. Tienes un itinerario preparado y apoyo a distancia.'],
  ['¿Un diseño especial puede tener coste?', 'Algunos itinerarios complejos pueden requerir un depósito. Te explicaremos las condiciones antes de empezar.'],
  ['¿Cuándo se confirma la reserva?', 'Después de revisar la propuesta y formalizar el contrato con el pago que corresponda.'],
  ['¿Qué materiales recibo?', 'La oferta pública incluye guía y documentación del viaje, además del itinerario en la app.'],
];

export const FAQ_SOLICITUD = [
  ['¿Necesito tener decidido todo el recorrido?', 'No. Puedes indicar fechas aproximadas y los lugares o experiencias que te interesan para empezar la conversación.'],
  ['¿Enviar el formulario reserva el viaje?', 'No. La reserva se formaliza después de acordar la propuesta y sus condiciones.'],
  ['¿Puedo hablar con una persona?', 'Puedes dejar tu preferencia de contacto o llamar al teléfono publicado de Japonal. En la demo, el acceso de contacto abre una vista informativa, sin iniciar comunicaciones.'],
];

export const PASOS_PROCESO = [
  ['Tu idea', 'Empezamos por escucharte', 'Fechas, intereses y ritmo de viaje nos ayudan a entender qué buscas.'],
  ['Tu ruta', 'Damos forma a tu ruta', 'Tu especialista prepara una propuesta y la revisas con ella.'],
  ['Tu reserva', 'Revisas y reservas', 'Con la propuesta acordada, formalizas la reserva según el contrato y su calendario de pagos.'],
  ['Todo preparado', 'Recibes el viaje preparado', 'Documentación, guía e itinerario para llevar el recorrido a mano.'],
  ['Tu Japón', 'Vives Japón a tu ritmo', 'Viajas por tu cuenta con el apoyo en español del equipo de Tokio.'],
];

export const FORMATO_EUR = (n) => n.toLocaleString('es-ES') + ' €';
