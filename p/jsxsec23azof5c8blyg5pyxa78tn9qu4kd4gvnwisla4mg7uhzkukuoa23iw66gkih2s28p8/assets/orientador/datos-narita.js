/* Orientador de traslado desde Narita (E43). Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. No se publican tarifas porque las páginas oficiales consultadas no las dan de forma comparable
   y las cifras de terceros no coinciden entre sí. */
export const FUENTES = {
  S1: { t: 'Keisei · Skyliner (oficial)', u: 'https://www.keisei.co.jp/keisei/tetudou/skyliner/us/index.php', n: 'Hasta 36 min al centro de Tokio y hasta 41 min a Keisei Ueno. Sin tarifas en la página consultada.' },
  S2: { t: 'JR East · Narita Express (oficial)', u: 'https://www.jreast.co.jp/multi/nex/', n: 'Destinos directos, 53 min a Tokio, asientos reservables, portaequipajes y espacios para maletas sin reserva. Página actualizada el 14/03/2026.' },
  S3: { t: 'Time Out Tokyo · cómo llegar desde Narita', u: 'https://timeout.com/tokyo/travel/how-to-get-to-and-from-tokyo-narita-airport', n: 'Access Express sin asientos reservados ni espacio para equipaje; tiempos del autobús según el tráfico. No oficial.' },
  S4: { t: 'Japan-guide · Narita', u: 'https://Japan-guide.com/e/e2027.html', n: 'Autobuses económicos, taxi de unos 30.000 yenes y 60 a 90 minutos al centro. No oficial.' },
  S5: { t: 'Tokyo Tourism · todas las formas de ir (contiene publicidad)', u: 'https://www.tokyotourism.org/?p=1497', n: 'Access Express sin suplemento y con inicio de servicio antes que el primer Skyliner; autobús a Tokio y Ginza. No oficial.' },
  S6: { t: 'GLTJP · guía de transporte desde Narita', u: 'https://www.gltjp.com/en/article/item/20777/', n: 'Skyliner, el más rápido, con asientos reservados y tarifa más alta que otras opciones. No oficial.' },
};

export const NARITA = {
  id: 'narita',
  fuentes: FUENTES,
  oficiales: 'Las oficiales son las de Keisei y JR East',
  sinZona: ['taxi'],
  titulo: '¿Qué traslado llega mejor a tu zona?',
  intro: 'Tres preguntas y te decimos qué opciones mirar primero desde el aeropuerto de Narita. Es una orientación, no una reserva.',
  guia: { t: 'Leer la guía de Narita a Tokio', r: 'l/aeropuerto-narita-a-tokio/' },
  zonaGuia: { t: 'Elegir primero dónde alojarte en Tokio', r: 'l/donde-alojarse-en-tokio/' },
  preguntas: [
    { id: 'zona', t: '¿Dónde vas a dormir?', ops: [['este', 'Ueno, Asakusa o Nippori'], ['centro', 'Estación de Tokio o Ginza'], ['oeste', 'Shinjuku o Shibuya'], ['sur', 'Shinagawa o Yokohama'], ['nose', 'Todavía no lo sé']] },
    { id: 'eq', t: '¿Cuánto equipaje llevas?', ops: [['poco', 'Mochila o una maleta de cabina'], ['mucho', 'Maletas grandes o varias']] },
    { id: 'prio', t: '¿Qué te importa más?', ops: [['rapido', 'Llegar cuanto antes'], ['comodo', 'Ir sentado y sin líos'], ['ahorro', 'Gastar lo menos posible'], ['horario', 'Mi vuelo llega muy pronto o muy tarde']] },
  ],
  opciones: {
    skyliner: { n: 'Keisei Skyliner', r: 'Tren exprés. Hasta 36 minutos al centro de Tokio y 41 a Keisei Ueno.', f: ['S1'], coste: 'Cuesta más que el tren de cercanías', cf: ['S6'] },
    nex: { n: 'Narita Express (N’EX)', r: 'Tren directo a Tokio, Shinagawa, Shibuya y Shinjuku; algunos trenes siguen a Yokohama. Desde 53 minutos a Tokio.', f: ['S2'], coste: null },
    access: { n: 'Keisei Access Express', r: 'Tren de cercanías por las mismas vías rápidas que el Skyliner, sin suplemento.', f: ['S5'], coste: 'La opción de tren más económica de las que comparamos', cf: ['S5', 'S6'] },
    bus: { n: 'Autobús del aeropuerto', r: 'Hay autobús a la estación de Tokio y a Ginza. El tiempo depende del tráfico.', f: ['S5', 'S3'], coste: 'Hay servicios económicos, algunos por poco más de 1.000 yenes', cf: ['S4'] },
    taxi: { n: 'Taxi', r: 'Unos 30.000 yenes y entre 60 y 90 minutos al centro de Tokio.', f: ['S4'], coste: 'La opción más cara', cf: ['S4'] },
  },
  /* puntos[opcion][criterio] = [peso, razón, fuentes]. Criterios: z:este|centro|oeste|sur, e:poco|mucho, p:rapido|comodo|ahorro|horario */
  puntos: {
    skyliner: {
      'z:este': [3, 'Llega a Keisei Ueno en 41 minutos como mínimo, en el este de Tokio.', ['S1']],
      'z:centro': [1, 'Puedes enlazar con otras líneas, pero no llega directo a la estación de Tokio.', ['S1']],
      'p:rapido': [3, 'Es el tren más rápido: desde 36 minutos al centro de Tokio.', ['S1', 'S6']],
      'p:comodo': [2, 'Todos los asientos son reservados.', ['S6']],
    },
    nex: {
      'z:centro': [3, 'Va directo a la estación de Tokio, desde 53 minutos.', ['S2']],
      'z:oeste': [3, 'Va directo a Shinjuku y a Shibuya, sin cambiar de tren.', ['S2']],
      'z:sur': [3, 'Va directo a Shinagawa y algunos trenes siguen a Yokohama.', ['S2']],
      'z:este': [1, 'No para en Ueno ni en Asakusa; habría que cambiar de tren.', ['S2']],
      'e:mucho': [2, 'Tiene portaequipajes sobre los asientos y espacios para maletas grandes, sin reserva y por orden de llegada: el sitio no está garantizado.', ['S2']],
      'p:comodo': [2, 'Se pueden reservar asientos, también el mismo día en los mostradores de JR del aeropuerto.', ['S2']],
      'p:rapido': [1, 'Desde 53 minutos hasta la estación de Tokio.', ['S2']],
    },
    access: {
      'p:ahorro': [3, 'Sin suplemento, cuesta menos que el Skyliner.', ['S5', 'S6']],
      'p:horario': [2, 'Empieza a circular antes que el primer Skyliner.', ['S5']],
      'z:este': [2, 'Usa las mismas vías rápidas que el Skyliner hacia el este de Tokio.', ['S5']],
      'e:poco': [1, 'Con poco equipaje no echarás de menos el espacio para maletas.', ['S3']],
      'e:mucho': [-3, 'No tiene asientos reservados ni espacio para equipaje; con maletas grandes puede ir incómodo.', ['S3']],
    },
    bus: {
      'z:centro': [2, 'Hay autobús a la estación de Tokio y a Ginza.', ['S5']],
      'p:ahorro': [2, 'Hay servicios económicos, algunos por poco más de 1.000 yenes.', ['S4']],
      'p:rapido': [-1, 'El tiempo de viaje depende del tráfico.', ['S3']],
    },
    taxi: {
      'p:horario': [1, 'Es una salida si llegas muy tarde y no encuentras otra opción.', ['S4']],
      'p:ahorro': [-3, 'Es la opción más cara.', ['S4']],
    },
  },
};
