/* Redes sociales de Japonal: PROPUESTA (29/11/2026). Un único modelo de datos para miniaturas, vistas ampliadas y tablas.
   Nada de esto es una cuenta real ni una publicación: son borradores sujetos a validación de Japonal.
   Textos tomados del contenido maestro de la propuesta; las fotografías conservan su procedencia y su estado de derechos. */

export const CAMPANA = 'piloto_redes_2026_11';

/* Material gráfico: procedencia y estado de derechos (manifest_fuentes.json). Ningún archivo está autorizado todavía para una campaña. */
export const ORIGENES = {
  japonal: 'Foto publicada por Japonal. Falta confirmar autoría, permisos de las personas y resolución antes de usarla en una pieza nueva.',
  casiopea: 'Fotografía de archivo de la demo de Casiopea 360 (licencia sin comprobar). No es de Japonal ni de sus viajeros.',
  jnto: 'Referencia de JNTO / Travel Japan, sin licencia comercial verificada. Sirve para situar el lugar, no prueba una experiencia ofrecida.',
};
export const ACTIVOS = {
  fushimi: { f: 'fushimi.webp', n: 'Fushimi Inari, Kioto', o: 'casiopea', alt: 'Corredor de torii de Fushimi Inari, en Kioto.' },
  tokio: { f: 'tokio.webp', n: 'Tokio con la Torre de Tokio', o: 'casiopea', alt: 'Vista urbana de Tokio con la Torre de Tokio al fondo.' },
  takayama: { f: 'takayama.webp', n: 'Sanmachi, Takayama', o: 'jnto', alt: 'Calle histórica de Sanmachi en Takayama, con fachadas de madera.' },
  kinkakuji: { f: 'kinkakuji.webp', n: 'Pabellón Dorado, Kioto', o: 'japonal', alt: 'Pabellón Dorado de Kioto sobre su estanque.' },
  equipo: { f: 'equipo.webp', n: 'Equipo de Japonal, encuentro 2026', o: 'japonal', alt: 'El equipo de Japonal reunido en su encuentro anual de 2026.' },
  kit: { f: 'kit.webp', n: 'Kit Japonal', o: 'japonal', alt: 'Kit Japonal abierto, con la guía de Japón escrita por el equipo.' },
  roberto: { f: 'roberto.webp', n: 'Especialista de Japonal', o: 'japonal', alt: 'Roberto Landete, especialista en viajes a Japón de Japonal, sentado sobre el tatami de una habitación japonesa.' },
  comer: { f: 'comer.webp', n: 'Katsudon en cazuela', o: 'japonal', alt: 'Plato de katsudon con huevo y cebolleta, acompañado de sopa de miso, según la fotografía publicada por Japonal.' },
  ryokan: { f: 'ryokan.webp', n: 'Baño de madera de un ryokan', o: 'japonal', alt: 'Baño de madera de un alojamiento japonés, como imagen de inspiración.' },
  tren: { f: 'tren.webp', n: 'Tren frente al Fuji', o: 'japonal', alt: 'Tren cruzando un puente frente al monte Fuji.' },
};

export const CANALES = {
  instagram: { id: 'instagram', nombre: 'Instagram', funcion: 'Imaginar y guardar', frase: 'Ayuda a elegir qué Japón encaja con cada persona: emoción, decisiones prácticas y la voz del especialista.', acciones: ['Guardar', 'Comentar', 'Compartir'] },
  facebook: { id: 'facebook', nombre: 'Facebook', funcion: 'Resolver dudas y conversar', frase: 'Da contexto a quien compara opciones, organiza con otras personas o quiere entender cómo trabaja la agencia.', acciones: ['Me gusta', 'Comentar', 'Compartir'] },
  linkedin: { id: 'linkedin', nombre: 'LinkedIn', funcion: 'Mostrar criterio y equipo', frase: 'Explica el trabajo que hay detrás de una ruta y la especialización de la empresa, también para colaboradores y talento.', acciones: ['Recomendar', 'Comentar', 'Compartir'] },
  pinterest: { id: 'pinterest', nombre: 'Pinterest', funcion: 'Planificar y volver a la web', frase: 'Ordena ideas que la persona quiere conservar. Cada pin promete una respuesta concreta y lleva al artículo exacto.', acciones: ['Guardar', 'Compartir'] },
};
export const ORDEN_CANALES = ['instagram', 'facebook', 'linkedin', 'pinterest'];

/* Registro por pieza: id, canal, formato, tema, titulo, copy, alt, asset_id, destination_url, estado.
   Campos de apoyo: ratio (formato del creativo), accion, destino_nota, slides, perfil (vista previa en el perfil), semana (piloto). */
export const PIEZAS = [
  { id: 'I01', canal: 'instagram', formato: 'Carrusel', tema: 'primer-viaje', semana: 1, titulo: 'Tu primer Japón', ratio: '4x5', asset_id: 'fushimi',
    copy: 'No hace falta llegar con el viaje resuelto. Empieza por tu ritmo, tus intereses, tus fechas y tus prioridades. Guarda estas preguntas para dar forma a tu idea de Japón.',
    accion: 'Guardar el carrusel', destination_url: null, destino_demo: 'encuentra-tu-ruta', destino_nota: 'Acción dentro de Instagram. Acceso permanente al configurador desde la bio, sin prometer presupuesto instantáneo.',
    alt: 'Carrusel de seis diapositivas sobre las cuatro decisiones previas a un primer viaje a Japón. Portada con el corredor de torii de Fushimi Inari.',
    titulo_largo: 'Tu primer Japón: cuatro decisiones antes de empezar', nota: 'Pieza propuesta de 1080 × 1350 px (4:5).',
    slides: [
      { asset: 'fushimi', eyebrow: '01 / 06 · TU PRIMER JAPÓN', title: 'El viaje empieza antes de elegir ciudades.', body: 'Antes de llenar el mapa, piensa qué te gustaría sentir al volver. Estas cuatro decisiones nos ayudan a conocerte y a empezar con sentido.', cta: 'Desliza para empezar' },
      { asset: 'tokio', eyebrow: '02 / 06 · TU RITMO', title: '¿Ver más o quedarte un poco?', body: '¿Te gusta enlazar planes o dejar espacio para improvisar? El ritmo cambia los traslados, las noches en cada lugar y la forma de vivir el viaje.' },
      { asset: 'comer', eyebrow: '03 / 06 · TUS INTERESES', title: 'Elige lo que de verdad te ilusiona.', body: 'Gastronomía, naturaleza, cultura, barrios o una afición concreta. No hace falta quererlo todo. Dos prioridades claras ayudan a ordenar lo demás.' },
      { asset: 'tren', eyebrow: '04 / 06 · TUS FECHAS', title: 'Cuenta el tiempo completo del viaje.', body: 'Anota tus fechas y cuánto puedes moverlas. Los días de vuelos y traslados también cuentan: una lista de lugares todavía no es un itinerario viable.' },
      { asset: 'ryokan', eyebrow: '05 / 06 · TUS PREFERENCIAS', title: 'Piensa dónde quieres dedicar más.', body: 'Habitación, ubicación, experiencia o tranquilidad. Cuéntanos qué te importa y el presupuesto que tienes en mente; todavía no es una cotización.' },
      { asset: 'equipo', eyebrow: '06 / 06 · TU PUNTO DE PARTIDA', title: 'Guarda estas preguntas para hablar de tu viaje.', body: 'No necesitas tener una ruta cerrada. Una idea, tus prioridades y las dudas que te gustaría resolver son un buen comienzo.', cta: 'Guárdalo para preparar tu Japón' },
    ] },
  { id: 'I02', canal: 'instagram', formato: 'Equipo', tema: 'equipo', semana: 1, titulo: 'Quién prepara tu viaje', ratio: '4x5', asset_id: 'equipo',
    copy: 'Detrás de una propuesta hay personas que escuchan, ordenan opciones y ayudan a concretar una idea. Conoce cómo empezamos a trabajar contigo y qué preguntas nos ayudan a entender el viaje que imaginas.',
    accion: 'Conocer el proceso', destination_url: 'https://www.japonal.com/como-trabajamos/', alt: 'El equipo de Japonal reunido en su encuentro anual de 2026.',
    nota: 'La foto del equipo no convierte este texto de marca en una cita personal de nadie.' },
  { id: 'I03', canal: 'instagram', formato: 'Reel', tema: 'kioto', semana: null, titulo: 'Kioto a tu ritmo', ratio: '9x16', asset_id: 'kinkakuji',
    copy: '¿Una mañana para pasear o un día lleno de visitas? Antes de sumar lugares, piensa cómo quieres vivirlos. Reunimos ideas para conocer Kioto y empezar a elegir lo que más encaja contigo.',
    accion: 'Explorar la guía de Kioto', destination_url: 'https://www.japonal.com/l/que-ver-en-kioto/', alt: 'Pabellón Dorado de Kioto sobre su estanque.',
    nota: 'Se muestra solo la portada propuesta. El guion completo de ejemplo de un reel es el de «Un Japón más pausado» (I06).' },
  { id: 'I04', canal: 'instagram', formato: 'Guía', tema: 'tokio-barrios', semana: 2, titulo: 'Tokio por barrios', ratio: '4x5', asset_id: 'tokio',
    copy: 'Tokio no tiene por qué convertirse en una lista interminable. Empieza por los ambientes que te atraen y organiza el tiempo alrededor de ellos. Nuestra guía de barrios te ayuda a situar las primeras ideas.',
    accion: 'Consultar la guía de barrios', destination_url: 'https://www.japonal.com/l/barrios-tokio/', alt: 'Vista urbana de Tokio con la Torre de Tokio al fondo.' },
  { id: 'I05', canal: 'instagram', formato: 'Proceso', tema: 'proceso', semana: null, titulo: 'Lo que llevas contigo', ratio: '4x5', asset_id: 'kit',
    copy: 'Preparar un viaje también significa saber dónde encontrar lo que necesitas. La guía y la documentación forman parte del proceso que explicamos en nuestra web. Descubre cómo pasamos de una idea a los preparativos.',
    accion: 'Ver cómo trabajamos', destination_url: 'https://www.japonal.com/como-trabajamos/', alt: 'Kit Japonal abierto, con la guía de Japón escrita por el equipo.',
    nota: 'La foto es una referencia del Kit. Para producción hay que fotografiar o grabar el material real.' },
  { id: 'I06', canal: 'instagram', formato: 'Reel', tema: 'takayama', semana: 3, titulo: 'Un Japón más pausado', ratio: '9x16', asset_id: 'takayama',
    copy: 'Si te atrae una parada diferente entre las grandes ciudades, empieza por conocer Takayama. Después habrá que comprobar cómo encaja en tus fechas y en el recorrido completo. La guía es el primer paso.',
    accion: 'Leer la guía de Takayama', destination_url: 'https://www.japonal.com/l/takayama/', alt: 'Calle histórica de Sanmachi en Takayama, con fachadas de madera.',
    titulo_largo: 'Un lugar, una decisión, una invitación (reel de 24 segundos)',
    nota: 'Reel propuesto de 24 segundos, vertical de 1080 × 1920 px. Aquí se enseñan fotogramas estáticos: no hay clip ni película terminada. Preparar subtítulos, primer fotograma legible y versión sin sonido.',
    slides: [
      { asset: 'takayama', eyebrow: '00-07 s · PLANO DE LUGAR', title: '¿Cabe Takayama en tu Japón?', body: 'Plano real del casco histórico (clip por producir; falta validar origen y permisos). Voz: «Hay viajes que piden cambiar de ritmo». Rótulo breve, sonido ambiente y subtítulos.' },
      { asset: 'kit', eyebrow: '07-16 s · EXPLICACIÓN', title: 'Antes de añadir una parada, mira el conjunto.', body: 'Plano de la guía o del especialista revisando una ruta. Explicar una decisión: fechas, noches y conexiones. Esta foto es referencia de preparación; grabar el plano real para producción.' },
      { asset: 'takayama', eyebrow: '16-24 s · CIERRE', title: 'Conoce Takayama antes de encajarlo en la ruta.', body: 'Voz: «Te contamos qué encontrarás y cómo pensar esta parada». Rótulo final: «Guía de Takayama en nuestro enlace». Una acción clara.' },
    ] },
  { id: 'I07', canal: 'instagram', formato: 'Carrusel', tema: 'ryokan', semana: 3, titulo: 'Elegir un ryokan', ratio: '4x5', asset_id: 'ryokan',
    copy: 'La fotografía puede despertar la ilusión; las preguntas ayudan a elegir. Antes de decidir dónde alojarte, piensa qué experiencia buscas y qué detalles necesitas confirmar. Te contamos cómo empezar a entender un ryokan.',
    accion: 'Leer sobre ryokan', destination_url: 'https://www.japonal.com/l/ryokan-alojamiento-tradicional-japones/', alt: 'Baño de madera de un alojamiento japonés, como imagen de inspiración.',
    nota: 'Se muestra solo la portada propuesta. El desarrollo completo de ejemplo de un carrusel es el de «Tu primer Japón» (I01).' },
  { id: 'I08', canal: 'instagram', formato: 'Guía', tema: 'trenes', semana: null, titulo: 'Moverse sin correr', ratio: '4x5', asset_id: 'tren',
    copy: 'Cada traslado ocupa una parte del viaje. Antes de añadir otra parada, mira cómo se conectan las etapas y qué tiempo quieres conservar para disfrutarlas. Nuestra guía de trenes te ayuda a empezar.',
    accion: 'Consultar la guía de trenes', destination_url: 'https://www.japonal.com/l/viajar-en-tren-por-japon/', alt: 'Tren cruzando un puente frente al monte Fuji.' },
  { id: 'I09', canal: 'instagram', formato: 'Equipo', tema: 'escucha', semana: 4, titulo: 'Primero, escucharte', ratio: '4x5', asset_id: 'roberto',
    copy: 'Puedes llegar con una ruta en mente o solo con una idea. Lo que te ilusiona y las dudas que tienes son un buen comienzo. Cuéntanos cómo imaginas tu Japón y empezaremos por ahí.',
    accion: 'Diseñar tu viaje', destination_url: 'https://www.japonal.com/disenad-vuestro-viaje/', alt: 'Roberto Landete, especialista en viajes a Japón de Japonal, sentado sobre el tatami de una habitación japonesa.',
    nota: 'Es un texto de marca: no pone una frase en boca de la persona que aparece en la foto. Requiere su autorización expresa.' },
  { id: 'I10', canal: 'instagram', formato: 'Stories', tema: 'takayama', semana: 3, titulo: 'Stories de Takayama', ratio: '9x16', asset_id: 'takayama', derivada: true,
    copy: 'Secuencia de tres pantallas del mismo tema que el reel: una imagen del lugar, una pregunta sobre el ritmo y el enlace a la guía. No se deduce ninguna preferencia comercial de una simple visualización.',
    accion: 'Leer la guía de Takayama', destination_url: 'https://www.japonal.com/l/takayama/', alt: 'Tres pantallas de stories con la calle histórica de Sanmachi en Takayama.',
    nota: 'Los textos de las pantallas se derivan del guion de stories de la propuesta (imagen de lugar, pregunta sobre ritmo, enlace a la guía) y se revisan con Japonal antes de producir.',
    slides: [
      { asset: 'takayama', eyebrow: 'PANTALLA 1 · UN LUGAR', title: '¿Cabe Takayama en tu Japón?', body: 'Imagen del lugar con un rótulo breve.' },
      { asset: 'takayama', eyebrow: 'PANTALLA 2 · UNA PREGUNTA', title: '¿Ver más o quedarte un poco?', body: 'Pregunta sobre el ritmo del viaje. La respuesta no se usa para inferir intención de compra.', sticker: 'Pregunta sobre el ritmo' },
      { asset: 'takayama', eyebrow: 'PANTALLA 3 · LA GUÍA', title: 'La guía de Takayama, en nuestro enlace.', body: 'Una sola acción: abrir la guía.', cta: 'Leer la guía' },
    ] },

  { id: 'F01', canal: 'facebook', formato: 'Publicación con enlace', tema: 'comer', semana: 2, titulo: 'Una buena comida empieza mucho antes de sentarse', ratio: '1x1', asset_id: 'comer',
    creativo: { eyebrow: 'GUÍA PARA TU VIAJE', title: 'Comer en Japón también se prepara.', body: 'Ideas para organizarte sin llenar cada comida de reservas.', cta: 'Lee la guía' },
    copy: 'Cuando imaginas Japón, seguramente hay sabores que ya te apetece probar. Para disfrutarlos, ayuda pensar también en lo práctico: en qué zona estarás, qué horarios necesitas comprobar y qué restaurante merece una reserva anticipada.\n\nNo hace falta convertir cada comida en un plan cerrado. Puedes combinar alguna experiencia que te haga especial ilusión con espacio para descubrir. Nuestra guía reúne preguntas y recursos para empezar a organizarte.\n\n¿Qué te gustaría que tuviera tu viaje: una gran cena, pequeños locales de barrio o un poco de todo?',
    accion: 'Leer la guía para comer en Japón', destination_url: 'https://www.japonal.com/l/comer-en-japon/',
    alt: 'Plato de katsudon con huevo y cebolleta, acompañado de sopa de miso, según la fotografía publicada por Japonal.',
    perfil: { titular: 'Comer bien también empieza por organizarse.', texto: 'Un barrio, una reserva que te hace ilusión y espacio para descubrir. Te contamos cómo preparar las comidas de tu viaje.', cta: 'Leer la guía' },
    nota: 'Foto publicada en la guía de Japonal. Propuesta editorial, no la recomendación de un restaurante concreto. Revisar la vigencia del artículo antes de volver a distribuirlo; no trasladar garantías alimentarias ni disponibilidad sin comprobar.' },

  { id: 'L01', canal: 'linkedin', formato: 'Documento', tema: 'metodologia', semana: 1, titulo: 'Tres decisiones antes de diseñar una ruta', ratio: '4x5', asset_id: 'equipo',
    copy: '¿Qué convierte una lista de lugares en un viaje pensado para alguien? Las preguntas que se hacen antes de dibujar la ruta.\n\nEn este documento resumimos tres decisiones que ayudan a empezar: escuchar, priorizar y dar coherencia al conjunto. Una forma sencilla de explicar el trabajo que hay detrás de una propuesta a medida.\n\nPuedes conocer nuestro proceso en «Cómo trabajamos».',
    accion: 'Ver documento · Cómo trabajamos', destination_url: 'https://www.japonal.com/como-trabajamos/',
    alt: 'Documento de tres páginas: escuchar, priorizar y dar coherencia a una ruta. Portada con el equipo de Japonal.',
    perfil: { titular: 'Una ruta se diseña con preguntas.', texto: 'Detrás de una propuesta hay decisiones sobre tiempo, prioridades y cómo se conectan las etapas.', cta: 'Ver documento' },
    nota: 'Texto editorial propuesto para validación de Japonal; no son citas de integrantes del equipo. Documento de tres páginas, exportable a PDF y legible en móvil.',
    slides: [
      { asset: 'equipo', eyebrow: '01 / 03 · ESCUCHAR', title: 'Una ruta empieza con una conversación.', body: 'Antes del mapa están las personas: qué les ilusiona, cómo quieren viajar y qué les preocupa. Esas respuestas dan sentido a las primeras decisiones.' },
      { asset: 'kit', eyebrow: '02 / 03 · PRIORIZAR', title: 'Lo importante necesita espacio.', body: 'Una experiencia especial puede cambiar el resto del recorrido. Diseñar consiste también en ordenar prioridades, revisar tiempos y explicar por qué unas opciones encajan mejor que otras.' },
      { asset: 'tren', eyebrow: '03 / 03 · DAR COHERENCIA', title: 'Cada etapa forma parte del conjunto.', body: 'No basta con juntar lugares atractivos. El ritmo, las conexiones y el tiempo disponible deben funcionar juntos. La propuesta se conversa y se ajusta antes de confirmar reservas.' },
    ] },

  { id: 'P01', canal: 'pinterest', formato: 'Pin', tema: 'takayama', semana: 3, titulo: 'Qué ver en Takayama y cómo pensar tu parada', ratio: '2x3', asset_id: 'takayama', board: 'Rutas y excursiones',
    subtitulo: 'Una guía para explorar la ciudad y valorar su lugar en tu viaje.', cta: 'Ver la guía',
    copy: 'Conoce el casco histórico de Takayama y las preguntas que conviene resolver para encajar esta parada en tu viaje. La guía reúne ideas y opciones para seguir preparando la ruta.',
    accion: 'Ver la guía', destination_url: 'https://www.japonal.com/l/takayama/', alt: 'Calle histórica de Sanmachi en Takayama, con fachadas de madera.' },
  { id: 'P02', canal: 'pinterest', formato: 'Pin', tema: 'comer', semana: 2, titulo: 'Comer en Japón: empieza por organizarte', ratio: '2x3', asset_id: 'comer', board: 'Comer en Japón',
    subtitulo: 'Zonas, reservas y preguntas útiles antes de decidir dónde sentarte a comer.', cta: 'Leer la guía',
    copy: 'Antes de elegir restaurantes, piensa en zonas, horarios y las reservas que te hacen especial ilusión. Una guía práctica para empezar a organizar las comidas del viaje.',
    accion: 'Leer la guía', destination_url: 'https://www.japonal.com/l/comer-en-japon/', alt: 'Plato de katsudon acompañado de sopa de miso, según la fotografía publicada por Japonal.' },
  { id: 'P03', canal: 'pinterest', formato: 'Pin', tema: 'luna-de-miel', semana: 4, titulo: 'Luna de miel en Japón, a vuestro ritmo', ratio: '2x3', asset_id: 'ryokan', board: 'Experiencias',
    subtitulo: 'Ideas para empezar a dar forma a un viaje que os represente.', cta: 'Explorar la propuesta',
    copy: 'Explorad ideas para una luna de miel en Japón y contad qué os gustaría vivir. Un punto de partida para diseñar el ritmo y las experiencias del viaje juntos.',
    accion: 'Explorar la propuesta', destination_url: 'https://www.japonal.com/luna-de-miel-en-japon/', alt: 'Baño de madera de un alojamiento japonés, como imagen de inspiración.',
    nota: 'Una habitación o un baño no se presentan como un hotel reservado o incluido.' },
  { id: 'P04', canal: 'pinterest', formato: 'Pin', tema: 'ruta-15-dias', semana: 1, titulo: 'Japón en 15 días: una ruta para inspirarte', ratio: '2x3', asset_id: 'fushimi', board: 'Planifica tu viaje',
    subtitulo: 'Un punto de partida para conversar sobre tiempos, etapas y preferencias.', cta: 'Ver la ruta',
    copy: 'Consulta una ruta de referencia por Japón y úsala para pensar qué etapas, tiempos e intereses encajan contigo. El itinerario final y sus condiciones se concretan en una propuesta.',
    accion: 'Ver la ruta', destination_url: 'https://www.japonal.com/japon-viajes/japon-al-completo/', alt: 'Corredor de torii de Fushimi Inari, en Kioto.' },
].map((p) => ({ estado: 'propuesta', ...p }));

export const porId = (id) => PIEZAS.find((p) => p.id === id) || null;
export const delCanal = (c) => PIEZAS.filter((p) => p.canal === c);

/* Piloto de cuatro semanas (12 + 8 + 4 + 20 + 36). */
export const PILOTO = {
  totales: [['Instagram', '12 piezas'], ['Facebook', '8 publicaciones'], ['LinkedIn', '4 documentos o publicaciones'], ['Pinterest', '20 pines'], ['Stories', '36 pantallas (3 días por semana, 3 pantallas por secuencia)']],
  semanas: [
    ['1 · Empezar', 'Primer viaje + cómo trabaja el equipo', 'IG: carrusel de decisiones, reel de destino, foto del equipo. FB: bienvenida o metodología y una pregunta práctica con enlace.', 'LI: documento «Tres decisiones antes de diseñar una ruta». Pinterest: 5 pines sobre preparación, ruta de 15 días y etapas.'],
    ['2 · Disfrutar', 'Comer en Japón + barrios de Tokio', 'IG: carrusel de comidas, reel de un barrio, pieza humana sobre una decisión. FB: guía de comidas y álbum de barrio con contexto.', 'LI: una decisión explicada por un especialista, con su validación. Pinterest: 5 pines de comidas y ciudades, con destinos concretos.'],
    ['3 · Cambiar de ritmo', 'Takayama + elegir un ryokan', 'IG: carrusel de ruta, reel de Takayama, detalle de alojamiento. FB: guía de Takayama y preguntas para elegir alojamiento.', 'LI: cómo encajar una etapa sin desordenar el viaje. Pinterest: 5 pines de rutas, excursiones y experiencias.'],
    ['4 · Personalizar', 'Luna de miel + dudas antes de viajar', 'IG: carrusel de prioridades, reel de experiencia, caso real autorizado. FB: luna de miel y FAQ con un siguiente paso específico.', 'LI: aprendizaje de servicio o de equipo, sin atribuir resultados inventados. Pinterest: 5 pines sobre viaje a medida y planificación.'],
  ],
};

export const MEDIR = [
  ['¿Interesa la pieza?', 'Guardados, compartidos, reproducciones y retención, si la analítica del canal los ofrece.', 'Comparar piezas del mismo objetivo y formato en una ventana común. Las interacciones no son reservas.'],
  ['¿Llega a la respuesta?', 'Clics salientes del canal y sesiones en el destino, con UTM y medición validada.', 'Clics y sesiones no son magnitudes idénticas. Documentar diferencias y cobertura de consentimiento.'],
  ['¿Pide ayuda?', 'Solicitudes únicas y conversaciones útiles ligadas a una pieza, cuando existe un registro permitido.', 'Una descarga de guía no equivale a una oportunidad. Definir con Japonal qué hace útil una consulta.'],
  ['¿Se atiende bien?', 'Tiempo de primera respuesta, solicitudes sin responsable y seguimientos pausados correctamente.', 'Usar el horario de servicio acordado y hechos del sistema. No prometer atención permanente por el tono de una publicación.'],
  ['¿Aporta negocio?', 'Propuestas y reservas confirmadas asociadas a solicitudes, con reglas explícitas de atribución.', 'Separar origen, asistencia y cierre. No asignar toda una venta a un clic ni calcular un ROI sin costes y datos completos.'],
];

/* Destinos de producción etiquetados (UTM). No llevan ningún dato personal. */
export function utmDe(p) {
  const slug = String(p.tema || 'pieza').replace(/[^a-z0-9-]/g, '');
  return { utm_source: p.canal, utm_medium: 'organic_social', utm_campaign: CAMPANA, utm_content: `${p.id.toLowerCase()}_${slug}` };
}
export function urlConUtm(p) {
  if (!p.destination_url) return null;
  const u = new URL(p.destination_url);
  Object.entries(utmDe(p)).forEach(([k, v]) => u.searchParams.set(k, v));
  return u.toString();
}
/* Ruta equivalente dentro de la demo: la misma ruta que en producción, sin dominio. */
export function rutaDemo(p) {
  if (p.destino_demo) return p.destino_demo;
  if (!p.destination_url) return null;
  return new URL(p.destination_url).pathname.replace(/^\/+|\/+$/g, '');
}
