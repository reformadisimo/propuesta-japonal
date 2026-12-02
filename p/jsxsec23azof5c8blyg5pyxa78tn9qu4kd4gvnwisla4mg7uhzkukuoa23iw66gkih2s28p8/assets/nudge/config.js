/* Ayudas contextuales de Japonal (propuesta de Casiopea 360, 29/11/2026).
   Aquí solo hay COPY, REGLAS y DESTINOS. Nada de CSS ni de lógica de activación.
   Regla de oro: ningún destino se inventa. Cada clave de DESTINOS es una ruta que existe en la demo hoy;
   si una herramienta no existe, el mensaje enlaza a contenido real y el botón dice lo que ese contenido ofrece. */

export const VERSION_TEXTOS = '2026-11-29.1';

export const AJUSTES = {
  modo: 'piloto',            /* 'piloto' = solo los escenarios con piloto:true; 'completo' = los 15 mensajes */
  retrasoSeg: { escritorio: 20, movil: 25 },   /* lectura mínima antes de poder aparecer (hipótesis de partida, a probar) */
  scrollMin: { escritorio: 0.4, movil: 0.5 },
  intentosHasta: 90,         /* segundos máximos esperando a que no haya bloqueos */
  controlPct: 0,             /* 0 en la demo; en la prueba A/B real, % de sesiones SIN invitación */
  salidaEscritorio: false,   /* intención de salida: hipótesis de UX a probar, apagada por defecto */
  supresion: 'sesion',       /* demo: solo esta sesión. En producción, 30 días exige almacenamiento y consentimiento */
};

/* Familias: icono, etiqueta corta que acompaña al texto «Una ayuda para decidir». */
export const FAMILIAS = {
  A: { t: 'Portada y descubrimiento', etiqueta: 'Por dónde empezar', icono: 'brujula' },
  B: { t: 'Presupuesto', etiqueta: 'Presupuesto', icono: 'moneda' },
  C: { t: 'Fechas y estaciones', etiqueta: 'Cuándo viajar', icono: 'calendario' },
  D: { t: 'Destinos, alojamiento y comida', etiqueta: 'Sobre el terreno', icono: 'mapa' },
  E: { t: 'Logística y familia', etiqueta: 'Llegar y organizarse', icono: 'tren' },
  F: { t: 'Alta intención', etiqueta: 'Tu viaje', icono: 'ruta' },
};

/* Destinos verificados en el router de la demo (app.js, guias.js, coleccion.js, config.js, form.js). Relativos a la base de la demo. */
export const DESTINOS = {
  CONFIG:        { ruta: 'encuentra-tu-ruta/',                 real: true,  nota: 'Configurador real' },
  CONFIG_FAMILIA:{ ruta: 'encuentra-tu-ruta/?con=familia',     real: true,  nota: 'Configurador con «en familia» ya marcado' },
  CONFIG_RITMO:  { ruta: 'encuentra-tu-ruta/?ritmo=tranquilo', real: true,  nota: 'Configurador con ritmo tranquilo' },
  SOLICITUD:     { ruta: 'disenad-vuestro-viaje/',             real: true,  nota: 'Formulario real; recoge lo configurado en esta sesión (form.js)' },
  E02:           { ruta: 'l/cuantos-dias-ir-a-japon/',         real: true,  nota: 'Guía E02' },
  E04:           { ruta: 'viajar-a-japon/cuando-viajar-a-japon/', real: true, nota: 'Guía E04' },
  E18:           { ruta: 'l/donde-alojarse-en-tokio/',         real: true,  nota: 'Guía E18' },
  E21:           { ruta: 'l/barrios-tokio/',                   real: true,  nota: 'Guía E21' },
  E37:           { ruta: 'l/japon-en-otono/',                  real: true,  nota: 'Guía E37' },
  E38:           { ruta: 'l/primavera-en-japon/',              real: true,  nota: 'Guía E38' },
  COMER:         { ruta: 'seleccion/comer-japon/',             real: true,  nota: 'Colección real de comida' },
  MOVER_TREN:    { ruta: 'como-moverte-por-japon/#tren',       real: true,  nota: 'Herramienta «Cómo moverte», pestaña tren y metro' },
  ORIENT_NARITA: { ruta: 'orientador-traslado/narita/',       real: true,  estatico: true, nota: 'Orientador de Narita (E43), página estática de la muestra' },
  ORIENT_ZONA:   { ruta: 'orientador-zona/tokio/',           real: true,  estatico: true, nota: 'Selector de zona para dormir en Tokio (E18), página estática de la muestra' },
  ORIENT_ESTACIONAL: { ruta: 'comparador-estacional/',        real: true,  estatico: true, nota: 'Comparador estacional (E04, E37, E38), página estática de la muestra' },
  ORIENT_CIUDAD:  { ruta: 'planificador-ciudad/',            real: true,  estatico: true, nota: 'Planificador de ciudad (E02), página estática de la muestra' },
  ORIENT_COMIDA:  { ruta: 'explorador-comida/',              real: true,  estatico: true, nota: 'Explorador de comida por barrio (E19), página estática de la muestra' },
  ORIENT_EXCURSION: { ruta: 'revisor-excursion/',            real: true,  estatico: true, nota: 'Revisor de excursiones, página estática de la muestra' },
  ORIENT_HANEDA: { ruta: 'orientador-traslado/haneda/',       real: true,  estatico: true, nota: 'Orientador de Haneda (E44), página estática de la muestra' },
  MOVER_SHIN:    { ruta: 'como-moverte-por-japon/#shin',       real: true,  nota: 'Herramienta «Cómo moverte», pestaña Shinkansen' },
};

/* Cada mensaje: contexto (rutas) → mensaje → destino.
   match: rutas exactas relativas a la base, sin barra final. 'resume' es una regla especial (hay un configurador completado en esta sesión).
   piloto: forma parte de las cuatro situaciones del piloto.  pendiente: qué herramienta del PDF todavía NO existe. */
export const MENSAJES = [
  { id: 'hub', familia: 'A', prioridad: 20, piloto: false, match: ['', 'viajar-a-japon'],
    titulo: '¿Por dónde empezar tu Japón?', texto: 'Elige tus prioridades y encuentra un punto de partida.', cta: 'Explorar mis opciones', destino: 'CONFIG' },

  { id: 'presupuesto', familia: 'B', prioridad: 40, piloto: true, match: ['viajar-a-japon/cual-es-el-precio-de-un-viaje-a-japon'],
    titulo: '¿Qué hace variar el presupuesto?', texto: 'Descubre cómo influyen los días, los alojamientos y las experiencias.', cta: 'Comparar rutas', destino: 'CONFIG',
    pendiente: 'Comparador de factores: no existe; se enlaza al configurador, que compara rutas por duración y ritmo.' },

  { id: 'dias', familia: 'C', prioridad: 40, piloto: false, match: ['l/cuantos-dias-ir-a-japon'],
    titulo: '¿Te faltan días o te sobran etapas?', texto: 'Compara una ruta más concentrada con otra más pausada.', cta: 'Comparar ritmos', destino: 'CONFIG_RITMO' },

  { id: 'cuando', familia: 'C', prioridad: 40, piloto: false, match: ['viajar-a-japon/cuando-viajar-a-japon'],
    titulo: '¿Qué época encaja contigo?', texto: 'Compara estaciones según tus prioridades.', cta: 'Comparar épocas', destino: 'ORIENT_ESTACIONAL', cta2: 'Ver el otoño', destino2: 'E37' },

  { id: 'estacion', familia: 'C', prioridad: 40, piloto: false, match: ['l/japon-en-otono', 'l/primavera-en-japon'],
    titulo: '¿Esta estación encaja con tu ruta?', texto: 'Valora qué lugares y experiencias priorizar.', cta: 'Ver cuándo viajar', destino: 'E04' },

  { id: 'ciudad', familia: 'D', prioridad: 40, piloto: false, match: ['l/que-ver-en-tokio', 'l/que-ver-en-kioto', 'l/que-ver-en-osaka'],
    titulo: '¿Cuántos días dedicarías aquí?', texto: 'Explora qué visitas agrupar y cuáles dejar para otra ocasión.', cta: 'Ver cuántos días dedicar', destino: 'ORIENT_CIUDAD' },

  { id: 'tokyo-hotel', familia: 'D', prioridad: 40, piloto: true, match: ['l/donde-alojarse-en-tokio'],
    titulo: '¿Shinjuku, Ueno o Asakusa?', texto: 'Compara zonas según los lugares que quieres conocer.', cta: 'Elegir mi zona', destino: 'ORIENT_ZONA',
    pendiente: 'Selector de zona E18: existe como página de muestra; falta enlazarlo desde la guía real (otro chat).' },

  { id: 'tokyo-comer', familia: 'D', prioridad: 40, piloto: false, match: ['l/donde-comer-en-tokio'],
    titulo: '¿Comer cerca de tu recorrido?', texto: 'Explora especialidades y barrios sin cruzar toda la ciudad.', cta: 'Elegir dónde comer', destino: 'ORIENT_COMIDA', cta2: 'Ver la colección', destino2: 'COMER' },

  { id: 'barrios', familia: 'D', prioridad: 40, piloto: false, match: ['l/barrios-tokio'],
    titulo: '¿Ya sabes dónde dormir?', texto: 'Compara una zona para visitar con una zona para alojarte.', cta: 'Ver dónde alojarse', destino: 'E18' },

  { id: 'excursiones', familia: 'D', prioridad: 40, piloto: false, match: ['l/excursiones-desde-tokio', 'l/excursiones-desde-kioto', 'l/excursiones-desde-osaka'],
    titulo: '¿Te compensa ir y volver en el día?', texto: 'Revisa desplazamientos antes de añadir otra etapa.', cta: 'Revisar excursiones', destino: 'ORIENT_EXCURSION', cta2: 'Ver trenes entre ciudades', destino2: 'MOVER_SHIN' },

  { id: 'narita', familia: 'E', prioridad: 40, piloto: true, match: ['l/aeropuerto-narita-a-tokio'],
    titulo: '¿Qué traslado llega mejor a tu zona?', texto: 'Compara conexiones con tu alojamiento y equipaje.', cta: 'Orientar mi traslado', destino: 'ORIENT_NARITA',
    pendiente: 'Orientador de Narita (E43): existe como página de muestra; falta enlazarlo desde la guía real (otro chat).' },

  { id: 'haneda', familia: 'E', prioridad: 40, piloto: true, match: ['l/aeropuerto-haneda-a-tokio'],
    titulo: '¿Tren, monorraíl o autobús?', texto: 'Encuentra qué alternativa conviene investigar primero.', cta: 'Orientar mi traslado', destino: 'ORIENT_HANEDA',
    pendiente: 'Orientador de Haneda (E44): existe como página de muestra; falta enlazarlo desde la guía real (otro chat).' },

  { id: 'ninos', familia: 'E', prioridad: 40, piloto: false, match: ['l/viajar-a-japon-con-ninos'],
    titulo: '¿Y si ajustamos el ritmo a vuestra familia?', texto: 'Compara bases, descansos y cambios de alojamiento.', cta: 'Ver rutas en familia', destino: 'CONFIG_FAMILIA' },

  { id: 'muestra', familia: 'F', prioridad: 60, piloto: true, match: ['asi-preparamos-tu-viaje'], requiereInteraccion: true,
    titulo: '¿Quieres que preparemos un viaje así?', texto: 'Has visto cómo elegimos rutas y alojamientos.', cta: 'Preparar un viaje así', destino: 'CONFIG' },

  { id: 'retomar', familia: 'F', prioridad: 100, piloto: false, match: ['resume'],
    titulo: '¿Quieres retomar tus preferencias?', texto: 'Continúa desde el punto en que lo dejaste.', cta: 'Continuar mi viaje', destino: 'SOLICITUD',
    pendiente: 'Solo ofrece continuar lo que de verdad se conserva en esta sesión (ctx.conf); nunca promete «guardar».' },
];
