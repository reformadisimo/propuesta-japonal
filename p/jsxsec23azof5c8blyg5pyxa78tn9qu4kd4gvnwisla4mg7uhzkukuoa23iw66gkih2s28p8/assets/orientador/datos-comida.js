/* Explorador de comida por barrio (E19). Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. No se dan precios, horarios ni nombres de restaurantes: cambian y las guías oficiales no los garantizan.
   Los barrios de otra ciudad quedan fuera con un peso negativo grande; nunca se muestran. */
export const FUENTES = {
  S1: { t: 'GO TOKYO · beber y comer en Tokio (oficial)', u: 'https://www.gotokyo.org/en/see-and-do/drinking-and-dining/index.html', n: 'El pescado más fresco, en los restaurantes de sushi de Ginza o cerca del mercado exterior de Tsukiji y del mercado de Toyosu. Shinjuku, Shibuya y Ebisu figuran entre las zonas principales de yokocho, y Shinjuku está salpicada de restaurantes de ramen.' },
  S2: { t: 'GO TOKYO · mercado exterior de Tsukiji (oficial)', u: 'https://www.gotokyo.org/en/story/guide/tsukijioutermarket/', n: 'Famoso destino gastronómico a pie de Ginza; vende ingredientes y utensilios de cocina para profesionales y sigue tan animado como siempre desde que el mercado de pescado se trasladó a Toyosu en 2018.' },
  S3: { t: 'GO TOKYO · Omoide Yokocho, Shinjuku (oficial)', u: 'https://www.gotokyo.org/en/kanko/shinjuku/spot/s_166.html', n: 'Un callejón diminuto, apenas de ancho para dos personas, lleno de pollo a la parrilla y cerveza fría.' },
  S4: { t: 'japan-guide.com · mercado exterior de Tsukiji (no oficial)', u: 'https://www.japan-guide.com/e/e3021.html', n: 'La mayor parte del pescado llega directo desde Toyosu, por lo que es uno de los mejores sitios de Tokio para comer marisco fresco.' },
  S5: { t: 'Kyoto Travel · mercado Nishiki (oficial)', u: 'https://kyoto.travel/en/destinations/kyoto-nishiki-food-market/', n: 'Camino de 400 metros con pescado, carne, secos, platos preparados, yuba y verduras de Kioto; se pide no comer andando y hacerlo en la tienda donde se compra o llevárselo a casa.' },
  S6: { t: 'Japan Experience · mercado Nishiki y alrededores (no oficial)', u: 'https://www.japan-experience.com/all-about-japan/kyoto/markets-in-japan/nishiki-market-kyoto', n: 'Pontocho es un callejón estrecho junto al río Kamo con restaurantes tradicionales, izakayas y casas de té, y por la noche tiene ambiente de farolillos.' },
  S7: { t: 'JEEPE · del mercado Nishiki a Pontocho (no oficial)', u: 'https://www.jeepe.jp/en/articles/kyoto-nishiki-pontocho-food-2012', n: 'Propone Nishiki de día y una comida tranquila en Pontocho junto al río Kamo por la tarde-noche.' },
  S8: { t: 'Ministerio de Territorio, Infraestructuras y Transporte de Japón · Dotonbori (oficial)', u: 'https://www.mlit.go.jp/tagengo-db/en/R4-00636.html', n: 'Sus restaurantes cubren toda la cocina de la ciudad: takoyaki y kushikatsu, y también ramen, udon y sushi al estilo local.' },
  S9: { t: 'Osaka Info · kushikatsu (oficial)', u: 'https://osaka-info.jp/en/gourmet/gastronomy-kushikatsu/index.html', n: 'Hay muchos restaurantes de kushikatsu en Osaka, no solo en Shinsekai; el okonomiyaki, igual que el takoyaki, es comida del alma para los de Osaka.' },
  S10: { t: 'japan-guide.com · mercado Kuromon (no oficial)', u: 'https://www.japan-guide.com/e/e4031.html', n: 'Mercado cubierto de unos 600 metros con marisco a la parrilla, yakitori, erizo, sushi, anguila, fruta de temporada y takoyaki. Puede llenarse de gente.' },
  S11: { t: 'Magical Trip · guía de Dotonbori (no oficial)', u: 'https://www.magical-trip.com/media/the-ultimate-dotonbori-guide-osakas-most-vibrant-district/', n: 'Lo presenta como el distrito de ocio más vibrante de Osaka y como un lugar de «kuidaore», comer hasta reventar.' },
  S12: { t: 'Magical Trip · Jan Jan Yokocho, Shinsekai (no oficial)', u: 'https://magical-trip.com/media/jan-jan-yokocho-alley-in-osaka-food-guide-in-nanyo-dori-shotengai', n: 'Dice que el kushikatsu nació en Jan Jan Yokocho, en la zona de Shinsekai.' },
  S13: { t: 'nippon.com · Shinsekai (no oficial)', u: 'https://www.nippon.com/en/guide-to-japan/gu900022', n: 'Presenta Shinsekai como un barrio de comida económica y mucho ambiente, y recomienda un puesto de takoyaki en la zona.' },
};

const CIUDAD_DE = { tsukiji: 'tokio', shinjuku: 'tokio', nishiki: 'kioto', pontocho: 'kioto', dotonbori: 'osaka', kuromon: 'osaka', shinsekai: 'osaka' };

const PUNTOS = {
  tsukiji: {
    'q:mariscos': [4, 'Es uno de los mejores sitios de Tokio para comer marisco fresco, porque casi todo llega directo de Toyosu.', ['S4', 'S1']],
    'q:mercado': [3, 'Vende ingredientes y utensilios para cocineros profesionales y sigue muy animado.', ['S2']],
    'c:tokio': [2, 'Está a pie de Ginza.', ['S2']],
  },
  shinjuku: {
    'q:brochetas': [4, 'Omoide Yokocho es un callejón diminuto lleno de pollo a la parrilla y cerveza fría.', ['S3', 'S1']],
    'q:ramen': [3, 'Shinjuku está salpicada de restaurantes de ramen.', ['S1']],
    'c:tokio': [2, 'Figura entre las zonas principales de yokocho de Tokio.', ['S1']],
  },
  nishiki: {
    'q:mercado': [4, 'Son 400 metros con pescado, secos, platos preparados, yuba y verduras de Kioto.', ['S5']],
    'c:kioto': [2, 'Es el mercado de comida más conocido del centro de Kioto.', ['S5']],
    'a:animado': [1, 'Es un camino cubierto y estrecho, con tiendas pegadas a ambos lados.', ['S5']],
  },
  pontocho: {
    'a:tranquilo': [3, 'Se propone para una comida tranquila junto al río Kamo.', ['S7']],
    'q:brochetas': [2, 'Es un callejón de restaurantes tradicionales, izakayas y casas de té.', ['S6']],
    'c:kioto': [2, 'Está a unos 10 o 15 minutos a pie de Nishiki.', ['S7']],
  },
  dotonbori: {
    'q:fritos': [4, 'Sus restaurantes sirven takoyaki y kushikatsu, además de ramen, udon y sushi al estilo local.', ['S8']],
    'q:ramen': [1, 'Entre sus restaurantes hay ramen y udon al estilo local.', ['S8']],
    'q:mariscos': [1, 'También hay sushi al estilo local.', ['S8']],
    'a:animado': [2, 'La describen como el distrito de ocio más vibrante de Osaka.', ['S11']],
    'a:tranquilo': [-2, 'La describen como el distrito de ocio más vibrante de Osaka.', ['S11']],
    'c:osaka': [2, 'Es una de las zonas de comida más conocidas de la ciudad.', ['S8']],
  },
  kuromon: {
    'q:mariscos': [3, 'Hay marisco a la parrilla, erizo, sushi y anguila.', ['S10']],
    'q:mercado': [3, 'Es un mercado cubierto de unos 600 metros con fruta de temporada y platos preparados.', ['S10']],
    'q:fritos': [1, 'Entre los puestos hay takoyaki.', ['S10']],
    'q:brochetas': [2, 'Entre los puestos hay yakitori, brochetas de pollo a la parrilla.', ['S10']],
    'a:tranquilo': [-2, 'Puede llenarse de gente.', ['S10']],
    'a:animado': [1, 'Puede llenarse de gente, con mucho movimiento entre los puestos.', ['S10']],
    'c:osaka': [2, 'Está en el sur de Osaka, en la zona de Minami.', ['S10']],
  },
  shinsekai: {
    'q:fritos': [4, 'Se dice que el kushikatsu nació en Jan Jan Yokocho, en esta zona, y también hay takoyaki.', ['S12', 'S13']],
    'a:animado': [2, 'Se presenta como un barrio de mucho ambiente.', ['S13']],
    'c:osaka': [2, 'Hay muchos restaurantes de kushikatsu en toda Osaka, no solo aquí, pero este es su lugar de origen según esta guía.', ['S9', 'S12']],
  },
};
for (const [id, c] of Object.entries(CIUDAD_DE)) for (const otra of ['tokio', 'kioto', 'osaka']) if (otra !== c) PUNTOS[id]['c:' + otra] = [-9, 'Está en otra ciudad.', []];

export const COMIDA = {
  id: 'comida',
  fuentes: FUENTES,
  oficiales: 'Las oficiales son GO TOKYO, Kyoto Travel, Osaka Info y el Ministerio de Territorio de Japón',
  sinNose: true,
  orden: ['dotonbori', 'tsukiji', 'nishiki', 'shinjuku', 'pontocho', 'kuromon', 'shinsekai'],
  etq: { top: 'Empieza por este barrio', alt: 'También encaja' },
  unidad: { una: 'este barrio', varias: 'barrios', det: 'estos' },
  nota: '<b>Qué no te decimos aquí:</b> precios, horarios ni nombres de restaurantes. Cambian, y las guías oficiales consultadas el 29/11/2026 no los garantizan. Si lo que buscas no aparece entre las razones de una tarjeta, es que esas guías no lo cubren en esa ciudad. En el mercado Nishiki se pide no comer andando: se come en la tienda donde se compra o se lleva a casa <a class="or-ref" href="#fuente-S5">5</a>.',
  titulo: '¿Dónde comer según lo que te apetece?',
  intro: 'Tres preguntas y te decimos qué barrios mirar primero en Tokio, Kioto u Osaka. Es un punto de partida para elegir zona, no una lista de restaurantes.',
  botones: [{ t: 'Leer la guía de comer en Japón', r: 'seleccion/comer-japon/' }, { t: 'Encajarlo en mi ruta', r: 'encuentra-tu-ruta/', sec: 1 }],
  preguntas: [
    { id: 'ciudad', k: 'c', t: '¿En qué ciudad quieres comer?', ops: [['tokio', 'Tokio'], ['kioto', 'Kioto'], ['osaka', 'Osaka']] },
    { id: 'antojo', k: 'q', t: '¿Qué te apetece?', ops: [['mariscos', 'Pescado y marisco fresco'], ['brochetas', 'Brochetas y copas en callejones'], ['fritos', 'Fritos y comida de calle, como el takoyaki'], ['mercado', 'Un mercado con producto local'], ['ramen', 'Ramen']] },
    { id: 'amb', k: 'a', t: '¿Qué ambiente prefieres?', ops: [['animado', 'Con mucho movimiento y gente'], ['tranquilo', 'Más relajado']] },
  ],
  opciones: {
    tsukiji: { n: 'Mercado exterior de Tsukiji (Tokio)', r: 'Destino gastronómico a pie de Ginza, con marisco fresco del mercado de Toyosu.', f: ['S2'], coste: null },
    shinjuku: { n: 'Shinjuku y Omoide Yokocho (Tokio)', r: 'Callejones de brochetas y cerveza, y muchos restaurantes de ramen.', f: ['S3', 'S1'], coste: null },
    nishiki: { n: 'Mercado Nishiki (Kioto)', r: 'El «cocina de Kioto»: 400 metros de mercado con producto local.', f: ['S5'], coste: null },
    pontocho: { n: 'Pontocho (Kioto)', r: 'Callejón junto al río con restaurantes tradicionales, izakayas y casas de té.', f: ['S6'], coste: null },
    dotonbori: { n: 'Dotonbori (Osaka)', r: 'La zona de ocio y comida más conocida de Osaka.', f: ['S8'], coste: null },
    kuromon: { n: 'Mercado Kuromon (Osaka)', r: 'Mercado cubierto de unos 600 metros con marisco y platos preparados.', f: ['S10'], coste: null },
    shinsekai: { n: 'Shinsekai y Jan Jan Yokocho (Osaka)', r: 'Barrio con mucho ambiente y cuna del kushikatsu, según una guía no oficial.', f: ['S13', 'S12'], coste: null },
  },
  puntos: PUNTOS,
};
