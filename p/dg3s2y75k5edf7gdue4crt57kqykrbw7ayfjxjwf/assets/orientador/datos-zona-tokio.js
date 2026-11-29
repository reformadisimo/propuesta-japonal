/* Selector de zona para dormir en Tokio (E18). Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. No se dan precios de hoteles ni ruido por calles: las guías oficiales no los cubren.
   Los tiempos desde los aeropuertos no coinciden entre GO TOKYO y la web del aeropuerto de Haneda: solo se citan los de cada operador o aeropuerto. */
export const FUENTES = {
  S1: { t: 'GO TOKYO · Shinjuku (oficial)', u: 'https://www.gotokyo.org/en/destinations/western-tokyo/shinjuku/', n: 'Rascacielos, grandes almacenes, ocio nocturno, líneas de la estación y terminal de autobuses. Actualizada el 19/12/2025.' },
  S2: { t: 'GO TOKYO · Shibuya (oficial)', u: 'https://www.gotokyo.org/en/destinations/western-tokyo/shibuya/index.html', n: 'Moda, arte, música en directo, Oku-Shibuya más tranquila y aglomeraciones en el cruce. Actualizada el 01/10/2026.' },
  S3: { t: 'GO TOKYO · Estación de Tokio y Marunouchi (oficial)', u: 'https://www.gotokyo.org/en/destinations/central-tokyo/tokyo-station-and-marunouchi/index.html', n: 'Trenes bala a todo el país, distrito de oficinas, Palacio Imperial y Ginza a pocos minutos a pie. Actualizada el 19/12/2025.' },
  S4: { t: 'GO TOKYO · Ginza (oficial)', u: 'https://www.gotokyo.org/en/destinations/central-tokyo/ginza/index.html', n: 'Grandes almacenes históricos, boutiques y restaurantes con estrella Michelin. No dice si es tranquila de noche. Actualizada el 27/03/2026.' },
  S5: { t: 'GO TOKYO · Shinagawa y Tennozu (oficial)', u: 'https://www.gotokyo.org/en/destinations/southern-tokyo/shinagawa-and-tennozu/index.html', n: 'Centro de negocios, tren bala del Tokaido menos masificado que la estación de Tokio, hoteles de todas las categorías. Actualizada el 19/12/2025.' },
  S6: { t: 'Distrito de Taito · guía de Ueno, Asakusa y Yanaka (oficial, vía GO TOKYO)', u: 'https://www.gotokyo.org/book/wp-content/uploads/2026/10/AO2_2610_shitamachi_sightseeing_low_EN.pdf', n: 'Museos y parque de Ueno, templo Senso-ji, trenes bala hacia el norte desde Ueno y barrios más tranquilos como Kuramae.' },
  S7: { t: 'JR East · Narita Express (oficial)', u: 'https://www.jreast.co.jp/multi/nex/', n: 'Trenes directos desde Narita a Tokio, Shinagawa, Shibuya y Shinjuku.' },
  S8: { t: 'Keisei · Skyliner (oficial)', u: 'https://www.keisei.co.jp/keisei/tetudou/skyliner/us/index.php', n: 'Hasta 41 minutos de Narita a Keisei Ueno.' },
  S9: { t: 'Aeropuerto de Haneda · autobuses (oficial)', u: 'https://tokyo-haneda.com/en/access/bus', n: 'Autobuses a Shinjuku, Shibuya y estación de Tokio; no lista Ueno ni Asakusa.' },
  S10: { t: 'Aeropuerto de Haneda · tren y monorraíl (oficial)', u: 'https://tokyo-haneda.com/en/access/train', n: 'Tiempos estimados por tren a Shinagawa, Ueno y Asakusa. La guía de turismo da otras cifras para Shinagawa; conviene mirar al operador.' },
};

export const ZONA_TOKIO = {
  id: 'zona-tokio',
  fuentes: FUENTES,
  oficiales: 'Las oficiales son GO TOKYO, la guía del distrito de Taito y las webs de JR East, Keisei y del aeropuerto de Haneda',
  sinNose: true,
  orden: ['tokio', 'shinagawa', 'shinjuku', 'shibuya', 'ueno'], /* desempate: primero las zonas más prácticas de base */
  etq: { top: 'Empieza por esta zona', alt: 'También encaja' },
  unidad: { una: 'esta zona', varias: 'zonas' },
  nota: '<b>Qué no te decimos aquí:</b> precios de hoteles ni ruido por calles. Las guías oficiales consultadas el 29/11/2026 no los cubren, y los tiempos desde los aeropuertos no coinciden del todo entre ellas. Mira el alojamiento concreto y el trayecto en la web del operador.',
  titulo: '¿En qué zona de Tokio te conviene dormir?',
  intro: 'Tres preguntas y te decimos qué zonas mirar primero. Es un punto de partida para elegir barrio, no una recomendación de hotel.',
  botones: [{ t: 'Leer los barrios de Tokio', r: 'l/barrios-tokio/' }, { t: 'Encajarlo en mi ruta', r: 'encuentra-tu-ruta/', sec: 1 }],
  preguntas: [
    { id: 'inter', k: 'i', t: '¿Qué quieres tener cerca?', ops: [['cultura', 'Templos, museos y barrio antiguo'], ['noche', 'Ocio, neón y vida nocturna'], ['moda', 'Moda, música y gente joven'], ['lujo', 'Compras de lujo y buenos restaurantes'], ['practico', 'Trenes y comodidad, lo demás me da igual']] },
    { id: 'amb', k: 'a', t: '¿Qué ambiente prefieres por la noche?', ops: [['animado', 'Animado, con mucho movimiento'], ['tranquilo', 'Más tranquilo'], ['igual', 'Me da igual']] },
    { id: 'lleg', k: 'l', t: '¿Cómo entras y sales de Tokio?', ops: [['narita', 'Aeropuerto de Narita'], ['haneda', 'Aeropuerto de Haneda'], ['bala', 'Tren bala desde Kioto u Osaka'], ['nose', 'Todavía no lo sé']] },
  ],
  opciones: {
    shinjuku: { n: 'Shinjuku', r: 'Rascacielos, grandes almacenes y ocio nocturno alrededor de una de las estaciones más concurridas.', f: ['S1'], coste: null },
    shibuya: { n: 'Shibuya', r: 'Centro de moda, arte y música, con su famoso cruce peatonal.', f: ['S2'], coste: null },
    ueno: { n: 'Ueno y Asakusa', r: 'El Tokio de museos, templos y barrio antiguo, al norte y al este del centro.', f: ['S6'], coste: null },
    tokio: { n: 'Estación de Tokio y Ginza', r: 'Distrito de oficinas y comercio de lujo, con trenes bala a todo el país.', f: ['S3', 'S4'], coste: null },
    shinagawa: { n: 'Shinagawa', r: 'Centro de negocios con tren bala del Tokaido y hoteles de todas las categorías.', f: ['S5'], coste: null },
  },
  /* puntos[opcion][criterio] = [peso, razón, fuentes]. Criterios: i:cultura|noche|moda|lujo|practico, a:animado|tranquilo, l:narita|haneda|bala */
  puntos: {
    shinjuku: {
      'i:noche': [3, 'La guía oficial la describe como una zona que casi nunca duerme, con Kabukicho y muchos bares y restaurantes pequeños.', ['S1']],
      'i:practico': [2, 'Su estación reúne todas las líneas JR, Keio, Odakyu y tres líneas de metro, y tiene terminal de autobuses de larga distancia.', ['S1']],
      'i:lujo': [1, 'Grandes almacenes como Isetan, Keio, Odakyu y Takashimaya junto a las salidas.', ['S1']],
      'i:cultura': [1, 'Tiene el jardín Shinjuku Gyoen y el santuario Hanazono.', ['S1']],
      'a:animado': [3, 'Hay vida hasta bien entrada la noche.', ['S1']],
      'a:tranquilo': [-3, 'La guía oficial la describe como una ciudad que rara vez duerme.', ['S1']],
      'l:narita': [2, 'El Narita Express va directo a Shinjuku.', ['S7']],
      'l:haneda': [2, 'Hay autobús directo desde el aeropuerto, en unos 35 minutos.', ['S9']],
      'l:bala': [-1, 'Los trenes bala salen de la estación de Tokio, a unos 14 minutos en el JR Chuo rápido.', ['S1', 'S3']],
    },
    shibuya: {
      'i:moda': [3, 'Es un centro de moda y arte, con Shibuya109 y Parco; Harajuku, Omotesando y Aoyama quedan a unos 20 minutos a pie.', ['S2']],
      'i:noche': [2, 'Udagawacho y Maruyamacho tienen discotecas, música en directo y tiendas de discos.', ['S2']],
      'i:practico': [1, 'Varias líneas JR y de metro; Shinjuku queda a unos 7 minutos en la Yamanote.', ['S2']],
      'a:animado': [2, 'Ambiente joven, con música en directo y discotecas; el cruce se llena de gente cada pocos minutos.', ['S2']],
      'a:tranquilo': [1, 'Oku-Shibuya es la esquina más tranquila de la zona, con bares, restaurantes y librerías.', ['S2']],
      'l:narita': [2, 'El Narita Express va directo a Shibuya.', ['S7']],
      'l:haneda': [2, 'Hay autobús directo desde el aeropuerto, en unos 40 minutos.', ['S9']],
      'l:bala': [-1, 'Los trenes bala salen de la estación de Tokio, a unos 23 minutos en la Yamanote.', ['S2', 'S3']],
    },
    ueno: {
      'i:cultura': [3, 'Ueno reúne museos nacionales, parque y templos; Asakusa tiene el templo Senso-ji, el más antiguo de Tokio.', ['S6']],
      'i:practico': [1, 'Ueno es terminal de trenes bala hacia el norte, a Tohoku y Hokuriku.', ['S6']],
      'a:animado': [1, 'La guía del distrito sitúa a Asakusa y a Ueno entre las zonas más concurridas.', ['S6']],
      'a:tranquilo': [1, 'Barrios cercanos como Kuramae y Shitaya son más tranquilos que Asakusa y Ueno.', ['S6']],
      'l:narita': [3, 'El Skyliner llega a Keisei Ueno en 41 minutos como mínimo.', ['S8']],
      'l:haneda': [-1, 'No hay autobús directo desde el aeropuerto; en tren, el aeropuerto da unos 40 minutos a Ueno y a Asakusa.', ['S9', 'S10']],
      'l:bala': [-1, 'Los trenes bala hacia el oeste, a Kioto y Osaka, salen de la estación de Tokio, a unos 8 minutos de Ueno.', ['S6']],
    },
    tokio: {
      'i:lujo': [3, 'Ginza concentra grandes almacenes históricos, boutiques y restaurantes con estrella Michelin.', ['S4']],
      'i:practico': [3, 'La estación de Tokio tiene trenes bala a todo el país y la línea Marunouchi hasta Ginza, Shinjuku e Ikebukuro.', ['S3']],
      'i:cultura': [1, 'El Palacio Imperial queda a pocos pasos de las salidas de Marunouchi.', ['S3']],
      'l:narita': [2, 'El Narita Express va directo a la estación de Tokio.', ['S7']],
      'l:haneda': [2, 'Hay autobús directo desde el aeropuerto a la estación de Tokio, en unos 35 minutos.', ['S9']],
      'l:bala': [3, 'Aquí salen los trenes bala hacia el oeste y el resto del país.', ['S3']],
    },
    shinagawa: {
      'i:practico': [3, 'Paran aquí los trenes bala del Tokaido, y la guía oficial dice que está menos masificada que la estación de Tokio.', ['S5']],
      'i:lujo': [1, 'Tiene hoteles de cuatro y cinco estrellas.', ['S5']],
      'l:narita': [2, 'El Narita Express va directo a Shinagawa.', ['S7']],
      'l:haneda': [3, 'Hay conexión directa en tren con Haneda; las fuentes oficiales dan tiempos distintos, de 15 a 35 minutos, así que confírmalo con el operador.', ['S10', 'S5']],
      'l:bala': [3, 'Para los trenes bala del Tokaido hacia Nagoya, Kioto y Shin-Osaka.', ['S5']],
    },
  },
};
