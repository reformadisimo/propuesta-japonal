/* Revisor de ruta para excursiones desde Tokio, Kioto y Osaka. Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. NINGUNA de las fuentes es oficial (no se encontró guía oficial con tiempos por destino) y los tiempos varían según el tren;
   por eso se dan rangos aproximados y se remite al operador. No se dan tarifas ni pases. Los destinos de otra ciudad quedan fuera con peso negativo grande. */
export const FUENTES = {
  S1: { t: 'Lonely Planet · excursiones desde Tokio (no oficial)', u: 'https://www.lonelyplanet.com/articles/best-day-trips-from-tokyo', n: 'Tiempos aproximados desde Tokio: Kamakura, 1 hora; Hakone, 1 h 20; Nikko, 1 h 45. Para el Romancecar a Hakone hace falta asiento reservado.' },
  S2: { t: 'Trip To Japan · excursiones desde Tokio en tren (agencia, no oficial)', u: 'https://www.triptojapan.com/blog/tokyo-day-trips-by-train', n: 'Kamakura, unos 58 a 60 minutos desde la estación de Tokio; Hakone, unos 80 minutos desde Shinjuku en Romancecar; Nikko, unos 2 horas. Nikko, santuarios, cascadas y paisaje de montaña.' },
  S3: { t: 'Time Out Tokyo · excursiones desde Tokio (no oficial)', u: 'https://www.timeout.com/tokyo/travel/best-day-trips-from-tokyo', n: 'Hakone queda a unos 90 minutos en tren de Tokio.' },
  S4: { t: 'Japan Experience · de Kioto a Nara (no oficial)', u: 'https://www.japan-experience.com/plan-your-trip/travel-by-train/getting-around-kyoto/how-to-go-from-kyoto-to-nara', n: 'Con el rápido Miyakoji de la línea JR Nara, unos 45 minutos; con tren local, unos 70.' },
  S5: { t: 'Inside Kyoto · excursiones desde Kioto (no oficial)', u: 'https://www.insidekyoto.com/kyoto-day-trips', n: 'Uji, a unos 15 km al suroeste de Kioto, con el templo Byodo-in y fama como zona de té. Himeji, a 45 minutos en tren bala desde la estación de Kioto. Kurama y Kibune, a 30 minutos en tren, la mejor media jornada.' },
  S6: { t: 'Japlanease · 11 excursiones desde Kioto (no oficial)', u: 'https://japlanease.com/kyoto-day-trips/', n: 'Uji, a unos 24 minutos.' },
  S7: { t: 'Inside Osaka · excursiones desde Osaka (no oficial)', u: 'https://insideosaka.com/kobe-waterfront/', n: 'Nara, unos 50 minutos con la línea JR Yamatoji; Kobe, 30 minutos con Hankyu.' },
  S8: { t: 'Booking.com · excursiones desde Osaka (no oficial)', u: 'https://www.booking.com/articles/day-trips-from-osaka.en-gb.html', n: 'Koyasan, escapada tranquila con una fuerte presencia espiritual.' },
  S9: { t: 'Agoda · excursiones desde Osaka (no oficial)', u: 'https://www.agoda.com/travel-guides/japan/osaka/travel-japan-osaka-day-trips-getaways/', n: 'Koyasan, unos 90 minutos con cambio de andén en Hashimoto; Kobe, unos 30 minutos.' },
  S10: { t: 'One Day Away · excursiones desde Osaka (no oficial)', u: 'https://onedayawaytravel.com/?p=2038', n: 'Himeji, unos 60 a 65 minutos con el rápido especial JR; Nara, de las excursiones más fáciles.' },
  S11: { t: 'Japan Experience · excursiones desde Osaka (no oficial)', u: 'https://www.japan-experience.com/all-about-japan/osaka/attractions-and-excursions/the-best-excursions-around-osaka', n: 'Nara tiene ocho sitios Patrimonio Mundial, entre ellos el templo Todai-ji con su gran Buda de bronce, y merece más que una visita rápida.' },
  S12: { t: 'The Urban List · excursiones desde Osaka (no oficial)', u: 'https://www.theurbanlist.com/osaka/a-list/day-trips-from-osaka', n: 'Koyasan, a unas dos horas en tren desde Osaka más el funicular de cinco minutos.' },
  S13: { t: 'Tokyo Weekender · excursiones desde Osaka (no oficial)', u: 'https://www.tokyoweekender.com/?p=271275', n: 'Kobe, ciudad portuaria sofisticada y conocida por su cocina, a menos de 15 minutos en shinkansen. Himeji, con su castillo Patrimonio Mundial.' },
  S14: { t: 'Lonely Planet · excursiones desde Tokio, Kamakura (no oficial)', u: 'https://www.lonelyplanet.com/articles/day-trips-from-tokyo', n: 'Kamakura es conocida por sus templos y santuarios zen.' },
};

const CIUDAD_DE = { kamakura: 'tokio', hakone: 'tokio', nikko: 'tokio', 'nara-k': 'kioto', uji: 'kioto', 'himeji-k': 'kioto', kurama: 'kioto', 'nara-o': 'osaka', kobe: 'osaka', 'himeji-o': 'osaka', koyasan: 'osaka' };

const PUNTOS = {
  kamakura: {
    'i:historia': [3, 'Es conocida por sus templos y santuarios zen.', ['S14']],
    'i:calma': [1, 'Tiene templos zen, que suelen ser lugares de recogimiento.', ['S14']],
    't:corto': [3, 'Está a una hora de Tokio en tren, según las guías.', ['S1', 'S2']],
    't:medio': [1, 'Cabe de sobra en dos horas de ida.', ['S1']],
    'c:tokio': [1, 'Sale desde Tokio.', ['S1']],
  },
  hakone: {
    'i:naturaleza': [4, 'Montaña con aguas termales y vistas, según las guías.', ['S1', 'S2']],
    't:medio': [2, 'Entre 80 y 90 minutos por tren desde Tokio; el Romancecar pide asiento reservado.', ['S1', 'S2', 'S3']],
    't:corto': [-3, 'Pasa de la hora de ida: entre 1 h 20 y 1 h 30 según las guías.', ['S1', 'S3']],
    'c:tokio': [1, 'Sale desde Tokio.', ['S1']],
  },
  nikko: {
    'i:historia': [3, 'Santuarios Patrimonio Mundial, entre ellos el Toshogu.', ['S2', 'S1']],
    'i:naturaleza': [3, 'Cascadas y paisaje de montaña.', ['S2']],
    't:largo': [2, 'Es la excursión de Tokio con el contraste más grande de cultura y naturaleza.', ['S2']],
    't:medio': [-1, 'Entre 1 h 45 y 2 horas de ida: roza el límite de dos horas.', ['S1', 'S2']],
    't:corto': [-3, 'Pasa de la hora de ida con claridad.', ['S1']],
    'c:tokio': [1, 'Sale desde Tokio.', ['S1']],
  },
  'nara-k': {
    'i:historia': [4, 'Nara tiene ocho sitios Patrimonio Mundial, entre ellos el Todai-ji.', ['S11']],
    't:corto': [3, 'Unos 45 minutos con el rápido; unos 70 con el local.', ['S4']],
    't:medio': [1, 'Cabe de sobra en dos horas de ida.', ['S4']],
    'c:kioto': [1, 'Sale desde Kioto.', ['S4']],
  },
  uji: {
    'i:historia': [2, 'Tiene el templo Byodo-in.', ['S5']],
    'i:calma': [2, 'Es una zona de té, a unos 15 km de Kioto.', ['S5']],
    't:corto': [4, 'Unos 24 minutos desde Kioto.', ['S6']],
    'c:kioto': [1, 'Sale desde Kioto.', ['S5']],
  },
  'himeji-k': {
    'i:historia': [3, 'Himeji tiene un castillo Patrimonio Mundial, de los mejor conservados.', ['S13']],
    't:corto': [2, 'Unos 45 minutos en tren bala desde Kioto.', ['S5']],
    't:medio': [1, 'Cabe de sobra en dos horas de ida.', ['S5']],
    'c:kioto': [1, 'Sale desde Kioto.', ['S5']],
  },
  kurama: {
    'i:naturaleza': [3, 'Dos pueblos rurales tranquilos entre montañas, a 30 minutos en tren.', ['S5']],
    'i:calma': [3, 'Una guía la llama la mejor media jornada desde Kioto por su tranquilidad.', ['S5']],
    't:corto': [4, 'Unos 30 minutos en tren.', ['S5']],
    'c:kioto': [1, 'Sale desde Kioto.', ['S5']],
  },
  'nara-o': {
    'i:historia': [4, 'Nara tiene ocho sitios Patrimonio Mundial, entre ellos el Todai-ji.', ['S11']],
    't:corto': [3, 'Unos 50 minutos con la línea JR Yamatoji, según una guía.', ['S7']],
    't:medio': [1, 'Cabe de sobra en dos horas de ida.', ['S7']],
    'c:osaka': [1, 'Sale desde Osaka.', ['S10']],
  },
  kobe: {
    'i:ciudad': [4, 'Ciudad portuaria sofisticada y conocida por su cocina.', ['S13']],
    't:corto': [3, 'Unos 30 minutos en tren, o menos de 15 en shinkansen.', ['S9', 'S13']],
    't:medio': [1, 'Cabe de sobra en dos horas de ida.', ['S9']],
    'c:osaka': [1, 'Sale desde Osaka.', ['S7']],
  },
  'himeji-o': {
    'i:historia': [4, 'Himeji tiene un castillo Patrimonio Mundial, de los mejor conservados.', ['S13']],
    't:corto': [1, 'Unos 60 a 65 minutos con el rápido especial JR.', ['S10']],
    't:medio': [3, 'Cabe holgado en dos horas de ida.', ['S10']],
    'c:osaka': [1, 'Sale desde Osaka.', ['S10']],
  },
  koyasan: {
    'i:calma': [4, 'Una escapada tranquila con una fuerte presencia espiritual.', ['S8']],
    'i:historia': [1, 'Es un lugar de peregrinación y templos de montaña.', ['S8']],
    't:medio': [1, 'Unos 90 minutos de tren con cambio en Hashimoto, más el funicular.', ['S9']],
    't:largo': [2, 'Otra guía lo sitúa en unas dos horas de tren más el funicular de cinco minutos.', ['S12']],
    't:corto': [-3, 'Pasa de la hora de ida con claridad.', ['S9']],
    'c:osaka': [1, 'Sale desde Osaka.', ['S9']],
  },
};
for (const [id, c] of Object.entries(CIUDAD_DE)) for (const otra of ['tokio', 'kioto', 'osaka']) if (otra !== c) PUNTOS[id]['c:' + otra] = [-9, 'Sale de otra ciudad.', []];

export const EXCURSION = {
  id: 'excursion',
  fuentes: FUENTES,
  oficiales: 'Ninguna de las fuentes consultadas es oficial: no hay guía oficial con tiempos por destino',
  sinNose: true,
  orden: ['kamakura', 'nara-k', 'nara-o', 'hakone', 'uji', 'kobe', 'himeji-k', 'himeji-o', 'kurama', 'nikko', 'koyasan'],
  etq: { top: 'Empieza por esta excursión', alt: 'También encaja' },
  unidad: { una: 'esta excursión', varias: 'excursiones' },
  nota: '<b>Qué no te decimos aquí:</b> tarifas, pases ni horarios. Los tiempos son aproximados, salen de guías no oficiales y cambian con el tren que cojas; comprueba el trayecto y el horario en la web del operador (JR, Odakyu, Kintetsu u otro) antes de decidir. Cuenta también la vuelta: una excursión «de una hora» son dos horas de tren en el día.',
  titulo: '¿Qué excursión te compensa en el día?',
  intro: 'Tres preguntas y te decimos qué excursiones mirar primero desde Tokio, Kioto u Osaka. Es un punto de partida para revisar el trayecto antes de añadir una etapa.',
  botones: [{ t: 'Ver trenes entre ciudades', r: 'como-moverte-por-japon/#shin' }, { t: 'Encajarlo en mi ruta', r: 'encuentra-tu-ruta/', sec: 1 }],
  preguntas: [
    { id: 'ciudad', k: 'c', t: '¿Desde qué ciudad sales?', ops: [['tokio', 'Tokio'], ['kioto', 'Kioto'], ['osaka', 'Osaka']] },
    { id: 'interes', k: 'i', t: '¿Qué te interesa más?', ops: [['historia', 'Templos, castillos e historia'], ['naturaleza', 'Naturaleza, montaña y aguas termales'], ['ciudad', 'Otra ciudad, su comida y su puerto'], ['calma', 'Lugares tranquilos y espirituales']] },
    { id: 'trayecto', k: 't', t: '¿Cuánto toleras de trayecto de ida?', ops: [['corto', 'Hasta una hora'], ['medio', 'Hasta dos horas'], ['largo', 'Me da igual']] },
  ],
  opciones: {
    kamakura: { n: 'Kamakura (desde Tokio)', r: 'Templos y santuarios zen a una hora de Tokio.', f: ['S14', 'S1'], coste: null },
    hakone: { n: 'Hakone (desde Tokio)', r: 'Montaña con aguas termales y vistas, a hora y media de Tokio.', f: ['S1', 'S3'], coste: null },
    nikko: { n: 'Nikko (desde Tokio)', r: 'Santuarios Patrimonio Mundial, cascadas y montaña, a unas dos horas.', f: ['S2'], coste: null },
    'nara-k': { n: 'Nara (desde Kioto)', r: 'Ocho sitios Patrimonio Mundial a unos 45 minutos de Kioto.', f: ['S11', 'S4'], coste: null },
    uji: { n: 'Uji (desde Kioto)', r: 'Zona de té con el templo Byodo-in, muy cerca de Kioto.', f: ['S5'], coste: null },
    'himeji-k': { n: 'Himeji (desde Kioto)', r: 'Uno de los castillos originales mejor conservados, a unos 45 minutos en tren bala.', f: ['S13', 'S5'], coste: null },
    kurama: { n: 'Kurama y Kibune (desde Kioto)', r: 'Dos pueblos de montaña tranquilos a unos 30 minutos en tren.', f: ['S5'], coste: null },
    'nara-o': { n: 'Nara (desde Osaka)', r: 'Ocho sitios Patrimonio Mundial a unos 50 minutos de Osaka.', f: ['S11', 'S7'], coste: null },
    kobe: { n: 'Kobe (desde Osaka)', r: 'Ciudad portuaria conocida por su cocina, a unos 30 minutos.', f: ['S13', 'S9'], coste: null },
    'himeji-o': { n: 'Himeji (desde Osaka)', r: 'Uno de los castillos originales mejor conservados, a poco más de una hora.', f: ['S13', 'S10'], coste: null },
    koyasan: { n: 'Koyasan (desde Osaka)', r: 'Escapada tranquila a una montaña sagrada, a unas dos horas con funicular.', f: ['S8', 'S12'], coste: null },
  },
  puntos: PUNTOS,
};
