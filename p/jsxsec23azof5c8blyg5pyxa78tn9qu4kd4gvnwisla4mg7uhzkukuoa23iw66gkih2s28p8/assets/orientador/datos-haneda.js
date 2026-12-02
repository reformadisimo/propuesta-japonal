/* Orientador de traslado desde Haneda (E44). Propuesta de Casiopea 360, 29/11/2026. Solo COPY y REGLAS; el motor está en orientador.js.
   Regla: cada dato lleva su fuente. No se publican tarifas: la web oficial del aeropuerto no las da y las cifras de terceros no coinciden.
   Las webs de Tokyo Monorail y Keikyu no se han usado como base; se remite al lector a ellas para tarifa y horario. */
export const FUENTES = {
  S1: { t: 'Aeropuerto de Haneda · tren y monorraíl (oficial)', u: 'https://tokyo-haneda.com/en/access/train', n: 'Tiempos estimados a Shinagawa, Hamamatsucho, Tokio, Ueno, Asakusa, Shibuya, Shinjuku y Yokohama. Sin tarifas: remite a cada operador.' },
  S2: { t: 'Aeropuerto de Haneda · autobuses (oficial)', u: 'https://tokyo-haneda.com/en/access/bus', n: 'Destinos y tiempos de los autobuses, servicios de madrugada a Shinjuku e Ikebukuro, rutas suspendidas y Yokohama con otra compañía. Sin tarifas.' },
  S3: { t: 'Tokyo Tourism · de Haneda a Tokio (contiene publicidad)', u: 'https://www.tokyotourism.org/haneda-airport-to-tokyo/', n: 'Keikyu llega a Shinagawa y sigue hasta Asakusa; los tres tipos de monorraíl cuestan lo mismo. No oficial.' },
  S4: { t: 'GLTJP · Tokyo Monorail (supervisado por la empresa)', u: 'https://www.gltjp.com/en/article/item/21122', n: 'Desde la terminal 3 a Hamamatsucho en 13 minutos con el Haneda Express; enlaza allí con la línea Yamanote. No es la web del operador.' },
  S5: { t: 'Truly Tokyo · transporte desde Haneda', u: 'https://trulytokyo.com/Haneda-airport-transport/', n: 'Monorraíl con portamaletas y posibilidad frecuente de ir sentado. Blog personal, no oficial.' },
  S6: { t: 'Rome2rio · comparativa de Haneda a Shinjuku', u: 'https://www.rome2rio.com/s/Haneda-Airport-Terminal-1/Shinjuku', n: 'Tren, autobús y taxi con rangos de precio muy distintos entre sí: el tren es lo más barato y el taxi, lo más caro. Comparador de terceros.' },
};

export const HANEDA = {
  id: 'haneda',
  fuentes: FUENTES,
  oficiales: 'Las oficiales son las de la web del aeropuerto de Haneda; no hemos usado las webs de los operadores',
  sinZona: ['taxi'],
  avisoExtra: 'Los trenes tienen primer y último servicio: míralo en la web del operador, sobre todo si llegas de madrugada.',
  titulo: '¿Qué traslado llega mejor a tu zona?',
  intro: 'Tres preguntas y te decimos qué opciones mirar primero desde el aeropuerto de Haneda. Es una orientación, no una reserva.',
  guia: { t: 'Leer la guía de Haneda a Tokio', r: 'l/aeropuerto-haneda-a-tokio/' },
  zonaGuia: { t: 'Elegir primero dónde alojarte en Tokio', r: 'l/donde-alojarse-en-tokio/' },
  preguntas: [
    { id: 'zona', t: '¿Dónde vas a dormir?', ops: [['este', 'Ueno, Asakusa o Nippori'], ['centro', 'Estación de Tokio o Ginza'], ['oeste', 'Shinjuku o Shibuya'], ['sur', 'Shinagawa o Yokohama'], ['nose', 'Todavía no lo sé']] },
    { id: 'eq', t: '¿Cuánto equipaje llevas?', ops: [['poco', 'Mochila o una maleta de cabina'], ['mucho', 'Maletas grandes o varias']] },
    { id: 'prio', t: '¿Qué te importa más?', ops: [['rapido', 'Llegar cuanto antes'], ['comodo', 'Ir sin cambios de transporte'], ['ahorro', 'Gastar lo menos posible'], ['horario', 'Mi vuelo llega muy pronto o muy tarde']] },
  ],
  opciones: {
    keikyu: { n: 'Tren Keikyu', r: 'Línea de la compañía Keikyu, con estaciones en las terminales 1 y 2 y en la 3. Unos 15 minutos a Shinagawa y 30 a Yokohama.', f: ['S1'], coste: 'Cuesta menos que el autobús y el taxi', cf: ['S6'] },
    monorail: { n: 'Monorraíl de Tokio', r: 'Une el aeropuerto con Hamamatsucho, donde enlaza con la línea Yamanote. Unos 20 minutos, hasta 13 desde la terminal 3 con el servicio más rápido.', f: ['S1', 'S4'], coste: 'Cuesta menos que el autobús y el taxi', cf: ['S6'] },
    bus: { n: 'Autobús del aeropuerto', r: 'Autobuses directos a Shinjuku, Shibuya y la estación de Tokio, entre 35 y 40 minutos.', f: ['S2'], coste: 'Cuesta más que el tren y menos que el taxi', cf: ['S6'] },
    taxi: { n: 'Taxi', r: 'Sin cambios, de puerta a puerta. Es la opción más cara de las que comparamos.', f: ['S6'], coste: 'La opción más cara', cf: ['S6'] },
  },
  /* puntos[opcion][criterio] = [peso, razón, fuentes]. Criterios: z:este|centro|oeste|sur, e:poco|mucho, p:rapido|comodo|ahorro|horario */
  puntos: {
    keikyu: {
      'z:sur': [3, 'Shinagawa en unos 15 minutos y Yokohama en unos 30.', ['S1']],
      'z:este': [2, 'El aeropuerto da unos 40 minutos a Asakusa y a Ueno; hay trenes que siguen de Shinagawa hasta Asakusa.', ['S1', 'S3']],
      'z:centro': [1, 'La estación de Tokio queda a unos 30 minutos.', ['S1']],
      'z:oeste': [1, 'Según el aeropuerto, Shinjuku queda a unos 50 minutos por tren y Shibuya a unos 45.', ['S1']],
      'p:rapido': [2, 'Shinagawa en unos 15 minutos, el tiempo más corto de los que da el aeropuerto.', ['S1']],
      'p:ahorro': [2, 'Cuesta menos que el autobús y el taxi.', ['S6']],
    },
    monorail: {
      'z:centro': [2, 'Hamamatsucho en unos 20 minutos y la estación de Tokio en unos 30; desde Hamamatsucho llega la línea Yamanote.', ['S1', 'S4']],
      'z:oeste': [1, 'Desde Hamamatsucho se sigue con la línea Yamanote; Shinjuku queda a unos 50 minutos.', ['S1', 'S4']],
      'p:rapido': [2, 'Hasta 13 minutos de la terminal 3 a Hamamatsucho con el servicio más rápido.', ['S4']],
      'p:ahorro': [2, 'Cuesta menos que el autobús y el taxi, y los tres tipos de tren valen lo mismo.', ['S6', 'S3']],
      'e:mucho': [1, 'Los trenes llevan portamaletas y a menudo se va sentado.', ['S5']],
    },
    bus: {
      'z:oeste': [3, 'Shinjuku en unos 35 minutos y Shibuya en unos 40, sin cambiar de transporte.', ['S2']],
      'z:centro': [1, 'Estación de Tokio en unos 35 minutos. El autobús a Ginza figura como suspendido en la web del aeropuerto.', ['S2']],
      'z:este': [-2, 'La lista del aeropuerto no incluye autobús a Ueno ni a Asakusa.', ['S2']],
      'z:sur': [-1, 'Los autobuses a Shinagawa figuran como suspendidos; a Yokohama solo va Keikyu Bus, unos 30 minutos.', ['S2']],
      'e:mucho': [1, 'Sin cambios de transporte: con maletas grandes te ahorras los transbordos.', ['S2']],
      'p:comodo': [3, 'Vas de la terminal a Shinjuku, Shibuya o la estación de Tokio sin cambiar.', ['S2']],
      'p:horario': [1, 'De madrugada solo hay autobuses a Shinjuku e Ikebukuro, con salidas hasta las 02:20 desde la terminal 3; no a otras zonas.', ['S2']],
    },
    taxi: {
      'p:horario': [2, 'Es una salida si llegas de madrugada y tu destino no tiene autobús nocturno.', ['S2']],
      'e:mucho': [1, 'Vas de puerta a puerta con las maletas.', ['S6']],
      'p:comodo': [1, 'No hay cambios de transporte.', ['S6']],
      'p:ahorro': [-3, 'Es la opción más cara.', ['S6']],
    },
  },
};
