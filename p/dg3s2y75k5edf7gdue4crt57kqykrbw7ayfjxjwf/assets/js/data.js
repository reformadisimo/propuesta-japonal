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
    full: { lead: 'La ruta clásica de Osaka a Kioto y Tokio, sin volver sobre tus pasos: 7 noches en Japón dentro de los 10 días con vuelos.', incluye: ['Vuelos de ida y vuelta.', 'Traslados privados con meet and greet al llegar y al salir.', 'Hoteles céntricos con desayuno.', 'Trenes entre ciudades y pases de transporte.', 'Tarjeta SIM con internet desde la llegada.', 'Seguro de viaje con cancelación (las coberturas se explican antes de reservar).', 'Un especialista que diseña el viaje contigo y asistencia por WhatsApp en español con el equipo de Tokio.', 'Itinerario y billetes en la app de viaje; Kit Japonal con guía y listas de mapas.', 'Álbum de fotos impreso al volver.'], noIncluye: ['Noche en ryokan (se puede añadir).', 'Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Otros traslados privados no indicados.', 'Check-in y elección de asiento en los vuelos.', 'Entradas a templos, museos y atracciones, salvo las indicadas.'], exp: [['Kimono en Kioto', 'Pasear con ropa tradicional por Higashiyama.'], ['Ceremonia del té', 'En una casa de té tradicional de Kioto.'], ['Excursión al monte Fuji', 'Una jornada desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Experiencia samurái', 'Clase de katana en Kioto o Tokio.'], ['Entrenamiento de sumo', 'Desde dentro de un establo.'], ['Parque de atracciones', 'Por ejemplo Universal Studios Japan, en Osaka.'], ['Noche en un templo budista', 'Con los monjes.']], faq: [['¿Son suficientes 10 días?', 'Para un primer viaje por la ruta clásica Osaka-Kioto-Tokio, sí, con traslados reducidos.'], ['¿Incluye los vuelos internacionales?', 'Sí, desde la salida hasta el regreso a casa.'], ['¿Se puede salir de otro aeropuerto?', 'Depende de la ciudad. Si hay vuelo directo a Tokio, la ruta se hace al revés.'], ['¿Es buen viaje con niños?', 'Sí: se adapta el ritmo y se pueden añadir días en parques temáticos. Para niños pequeños se recomienda la ruta de 12 o 15 días.'], ['¿Se puede añadir una noche en ryokan?', 'Sí, con onsen y, si se desea, onsen privado.']] }, fuente: 'Catálogo público de Japonal', ejemplo: true,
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
    full: { lead: 'La ruta más elegida por las parejas: Osaka, Nara, Kioto, una noche de ryokan en Hakone y Tokio. La variante de 16 días suma Kanazawa, Shirakawa-go, Takayama y Gero Onsen.', incluye: ['Vuelos de ida y vuelta.', 'Hoteles céntricos con desayuno; se avisa a los hoteles de que es una luna de miel.', 'Una noche en ryokan con onsen privado.', 'Traslados privados con meet and greet al llegar y al salir.', 'Trenes entre ciudades.', 'Dos tarjetas SIM con internet.', 'Seguro de viaje con cancelación.', 'Un especialista que diseña el viaje con vosotros y asistencia por WhatsApp en español con el equipo de Tokio.', 'Itinerario en la app de viaje y Kit Japonal: guía, documentación ordenada y listas de mapas con sitios para comer.', 'Un detalle para la pareja y un álbum de fotos al volver.'], noIncluye: ['Transportes fuera del pase de trenes.', 'Comidas que no figuren en el presupuesto.', 'Otros traslados privados no indicados.', 'Check-in y asiento en los vuelos.', 'Entradas, salvo las indicadas expresamente.'], exp: [['Kimono o yukata', 'Un paseo por Kioto con ropa tradicional.'], ['Ceremonia del té', 'En una casa de té de Kioto.'], ['Excursión al monte Fuji', 'Un día completo desde Tokio.'], ['teamLab en Tokio', 'Museo de arte digital inmersivo.'], ['Ryokan con onsen privado', 'Al menos una noche; más si la pareja quiere desconectar.'], ['Universal Studios Japan', 'Opcional, en Osaka.']], faq: [['¿Cuántos días conviene dedicar a una luna de miel en Japón?', 'La ruta más elegida dura 15 días, con una noche en ryokan. Hay una variante de 16 por los Alpes japoneses.'], ['¿Cuál es la mejor época?', 'Primavera y otoño son las más agradecidas; el equipo te orienta según tus fechas y lo que busquéis.'], ['¿Puedo añadir playa?', 'Sí: Maldivas, Okinawa, Tailandia, Bali o Dubái se combinan con Japón, con los vuelos incluidos.'], ['¿Un ryokan admite tatuajes?', 'Muchos onsen públicos los limitan; con onsen privado no hay problema. Se explica al preparar el viaje.'], ['¿Se avisa a los hoteles de que es una luna de miel?', 'Sí, y el Kit Japonal lleva un detalle para la pareja.'], ['¿Con cuánta antelación conviene reservar?', 'Cuanto antes, sobre todo para fechas de flor del cerezo y otoño. La elección de experiencias se cierra unos 70 días antes.'], ['¿Hay asistencia durante el viaje?', 'Sí: el equipo de Tokio atiende en español por WhatsApp.']] }, fuente: 'Landing pública de luna de miel', ejemplo: true,
  },
];

/* Opción conceptual del configurador: no es producto actual y no aparece en el catálogo. */
export const OPCIONES_CONFIGURADOR = {
  A: {
    id: 'completo', letra: 'A', titulo: 'Clásico con ryokan', arte: 'onsen',
    texto: 'Más variedad de paisajes y una noche tradicional.',
    estancias: [['Osaka', 2], ['Kioto', 4], ['Hakone', 1], ['Tokio', 5]],
    estado: 'Basado en la estructura pública de Japón al completo.',
  },
  B: {
    id: 'conf-b', letra: 'B', titulo: 'Más tiempo en cada ciudad', arte: 'kiyomizubosque',
    texto: 'Una base menos y más tiempo para explorar Kioto.',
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
