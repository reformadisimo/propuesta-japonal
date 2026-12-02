/* Planificador de ciudad (E02): cuántos días dedicar a Tokio, Kioto u Osaka. Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. Solo Tokio tiene guía oficial con una cifra de días; para Kioto y Osaka solo hay guías no oficiales y no siempre coinciden, y se dice.
   Se cuentan días completos de visita, no noches. */
export const FUENTES = {
  S1: { t: 'GO TOKYO · itinerario de 5 días por Tokio (oficial)', u: 'https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html', n: 'Recomienda al menos 5 días para ver lo principal sin prisa. Con 3 días, propone seguir los días 1, 3 y 4 para cubrir el este, el centro y el sur. Actualizada el 11/03/2026.' },
  S2: { t: 'GO TOKYO · Tokio en 3 días (oficial)', u: 'https://www.gotokyo.org/en/story/walks-and-tours/best-of-tokyo/index.html', n: 'Itinerario de 3 días por los barrios más vivos de la ciudad. Actualizada el 11/03/2026.' },
  S3: { t: 'Explorer Tom · cuántos días en Kioto (no oficial, con enlaces de afiliados)', u: 'https://explorertom.com/en/how-many-days-in-kyoto/', n: 'Propone 3 días completos como mínimo en una primera visita, 4 para ir con mejor ritmo y 2 solo si Kioto es una parada más de una ruta apretada.' },
  S4: { t: 'Rough Guides · cuántos días en Kioto (no oficial)', u: 'https://www.roughguides.com/articles/how-many-days-do-you-need-in-kyoto-japan/', n: 'Ofrece un itinerario de 3 días y dice que se puede repartir en dos para ir más despacio.' },
  S5: { t: 'Romancing Japan · cuántos días en Kioto (no oficial)', u: 'https://www.romancing-japan.com/posts/how-many-days-kyoto/', n: 'Para una primera visita, 3 o 4 días; considera 48 horas insuficientes.' },
  S6: { t: 'Inside Kyoto · cinco días en Kioto (no oficial)', u: 'https://www.insidekyoto.com/kyoto-five-day-itinerary', n: 'Con cinco días da tiempo a los principales distritos y a una excursión a Nara.' },
  S7: { t: 'osakatourism.org · itinerarios por Osaka (no hemos podido confirmar que sea oficial)', u: 'https://www.osakatourism.org/osaka-itinerary/', n: 'Dos días son la estancia más corta que se siente completa; tres días son el punto óptimo, con un día entero para Nara, Kioto o Universal Studios.' },
  S8: { t: 'Explorer Tom · cuántos días en Osaka (no oficial, con enlaces de afiliados)', u: 'https://explorertom.com/en/?p=99536', n: 'Dos días bastan para lo principal; cuatro si Universal Studios Japan está en la lista; cinco o más solo si usas Osaka de base para la región de Kansai.' },
  S9: { t: 'One Day Away · cuántos días en Osaka (no oficial)', u: 'https://onedayawaytravel.com/?p=2036', n: 'Dos días bastan para comer bien y ver lo principal, pero no para Universal Studios ni una excursión; si dudas, tres.' },
};

export const CIUDAD = {
  id: 'ciudad',
  fuentes: FUENTES,
  oficiales: 'Solo hay guía oficial con cifra de días para Tokio, la de GO TOKYO',
  sinNose: true,
  orden: ['d3', 'd4', 'd2', 'd5'], /* desempate: primero la opción más habitual */
  etq: { top: 'Empieza por esta duración', alt: 'También encaja' },
  unidad: { una: 'esta duración', varias: 'duraciones' },
  nota: '<b>Qué no te decimos aquí:</b> qué ver cada día ni cuánto cuesta. Contamos días completos de visita, no noches: con la llegada y la salida, tres días completos piden unas cuatro noches <a class="or-ref" href="#fuente-S3">3</a>. Para Kioto y Osaka solo hay guías no oficiales, y no coinciden del todo entre sí.',
  titulo: '¿Cuántos días dedicar a Tokio, Kioto u Osaka?',
  intro: 'Tres preguntas y te decimos cuántos días mirar primero. Es un punto de partida para repartir tu ruta, no una cifra exacta.',
  botones: [{ t: 'Encajarlo en mi ruta', r: 'encuentra-tu-ruta/' }, { t: 'Leer cuántos días ir a Japón', r: 'l/cuantos-dias-ir-a-japon/', sec: 1 }],
  preguntas: [
    { id: 'ciudad', k: 'c', t: '¿Qué ciudad quieres planificar?', ops: [['tokio', 'Tokio'], ['kioto', 'Kioto'], ['osaka', 'Osaka']] },
    { id: 'ritmo', k: 'r', t: '¿Qué ritmo prefieres?', ops: [['justo', 'Ver lo principal, voy justo de días'], ['sin', 'Sin prisa, con huecos']] },
    { id: 'extra', k: 'x', t: '¿Quieres sumar un día entero fuera de la ciudad o en un parque temático?', ops: [['si', 'Sí'], ['no', 'No']] },
  ],
  opciones: {
    d2: { n: '2 días completos', r: 'Lo justo para los puntos fuertes de una ciudad.', f: ['S7'], coste: null },
    d3: { n: '3 días completos', r: 'El mínimo que varias guías ven razonable para una primera visita a Kioto y una opción válida para Tokio.', f: ['S3', 'S2'], coste: null },
    d4: { n: '4 días completos', r: 'Un ritmo con más aire y espacio para una excursión.', f: ['S3'], coste: null },
    d5: { n: '5 días completos o más', r: 'Para recorrer una ciudad sin prisa o usarla de base.', f: ['S1'], coste: null },
  },
  /* puntos[opcion][criterio] = [peso, razón, fuentes]. Criterios: c:tokio|kioto|osaka, r:justo|sin, x:si|no */
  puntos: {
    d2: {
      'c:osaka': [3, 'Dos días bastan para Dotonbori, Shinsekai y el castillo, según las guías de Osaka.', ['S8', 'S9']],
      'c:kioto': [-1, 'Dos días solo se ven bien si Kioto es una parada más de una ruta apretada; lo normal es proponer tres.', ['S3', 'S5']],
      'c:tokio': [-2, 'La guía oficial recomienda al menos cinco días para ver lo principal sin prisa.', ['S1']],
      'r:justo': [2, 'Cabe en una ruta con pocos días.', []],
      'r:sin': [-2, 'Dos días son la estancia más corta que se siente completa; no dejan huecos.', ['S7']],
      'x:si': [-2, 'Universal Studios Japan o una excursión no caben en dos días, según las guías de Osaka.', ['S9']],
    },
    d3: {
      'c:tokio': [2, 'La guía oficial propone, con tres días, un recorrido por el este, el centro y el sur.', ['S1', 'S2']],
      'c:kioto': [3, 'Es el mínimo que recomienda una guía para una primera visita; otra propone un itinerario de tres días.', ['S3', 'S4']],
      'c:osaka': [2, 'Una guía de Osaka lo llama el punto óptimo: dos días de ciudad y uno entero fuera.', ['S7']],
      'r:justo': [2, 'Cubre lo principal sin alargar demasiado la ruta.', []],
      'x:si': [1, 'Deja un día entero para una excursión o un parque temático.', ['S7']],
    },
    d4: {
      'c:tokio': [1, 'La guía oficial ofrece un itinerario de cinco días válido también para tres o cuatro.', ['S1']],
      'c:kioto': [3, 'Una guía lo propone como el ritmo más cómodo; otra lo da como mínimo si te interesa lo espiritual.', ['S3']],
      'c:osaka': [1, 'Una guía lo recomienda si Universal Studios Japan está en la lista.', ['S8']],
      'r:sin': [1, 'Deja días con menos recorrido.', []],
      'x:si': [2, 'Una excursión, como Nara, o un día de parque temático caben sin recortar la ciudad.', ['S6', 'S8']],
    },
    d5: {
      'c:tokio': [4, 'La guía oficial recomienda al menos cinco días para ver lo principal sin prisa.', ['S1']],
      'c:kioto': [1, 'Con cinco días da tiempo a los distritos principales y a una excursión a Nara.', ['S6']],
      'c:osaka': [-2, 'Una guía de Osaka dice que cinco días o más solo tienen sentido si la usas de base para el resto de Kansai.', ['S8']],
      'r:justo': [-3, 'Pide más días de los que dices tener.', []],
      'r:sin': [2, 'Deja margen para ir despacio.', []],
      'x:si': [1, 'Deja espacio para una excursión y para la ciudad.', ['S6']],
    },
  },
};
