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
    dias: 10, noches: null, durKey: '10', desde: 3000,
    resumen: 'Osaka, Kioto y Tokio en una primera mirada a Japón.',
    chip: 'Tres grandes ciudades', tipos: ['primera'], ints: ['ciudades'], arte: 'kyoto',
    etapas: [], fuente: 'Catálogo público de Japonal', ejemplo: true,
  },
  {
    id: 'imprescindible', slug: 'viaje-a-japon-de-12-dias/', titulo: 'Japón imprescindible',
    dias: 12, noches: null, durKey: '12', desde: 3100,
    resumen: 'Las grandes ciudades y una noche de ryokan en Hakone.',
    chip: 'Con noche en ryokan', tipos: ['primera'], ints: ['ciudades'], arte: 'onsen',
    etapas: [], fuente: 'Catálogo público de Japonal', ejemplo: true,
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
    dias: null, noches: null, durKey: 'otra', desde: 3200,
    resumen: 'Una ruta para compartir Japón y celebrar el viaje a vuestra manera.',
    chip: 'A tu medida', tipos: ['luna'], ints: ['ciudades'], arte: 'kimono',
    etapas: [], fuente: 'Landing pública de luna de miel', ejemplo: true,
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
