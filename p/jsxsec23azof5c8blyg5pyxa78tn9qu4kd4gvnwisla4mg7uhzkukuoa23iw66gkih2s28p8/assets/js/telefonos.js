/* Teléfonos útiles en Japón y cómo comunicarte (demo). Datos de fuentes oficiales citadas al pie, consultadas el 29-11-2026.
   Sin precios ni cifras de cobertura: varían por operador y fecha. Sin enlaces salientes en la demo (fuentes como texto). */
import { esc, href } from './util.js';

const guFoto = (k, alt) => `<figure class="gu-foto"><img src="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href}" srcset="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href} 640w, ${new URL('../img/f/' + k + '.webp', import.meta.url).href} 1400w" sizes="(max-width:900px) 100vw, 900px" alt="${alt} (imagen de archivo)" width="900" height="300" loading="lazy"></figure><style>.gu-foto{margin:0 0 18px}.gu-foto img{display:block;width:100%;height:clamp(150px,26vw,300px);object-fit:cover;border-radius:16px}</style>`;

const URGENTES = [
  { n: '110', t: 'Policía', d: 'Delitos, accidentes de tráfico, robos. Gratis y las 24 horas.', f: 'JNTO' },
  { n: '119', t: 'Ambulancia y bomberos', d: 'Urgencia médica o incendio. Gratis y las 24 horas. Suele atenderse solo en japonés: di la palabra «kyūkyū» (ambulancia) o «kaji» (incendio) y tu ubicación.', f: 'JNTO' },
  { n: '050-3816-2787', t: 'Japan Visitor Hotline (JNTO)', d: 'Ayuda a turistas en accidentes, enfermedad o desastres, y también información general. 24 horas, 365 días. Atienden en inglés, chino y coreano (no se indica español). Desde fuera de Japón: +81-50-3816-2787.', f: 'JNTO' },
];
const OTROS = [
  ['0570-550-142', 'Objetos perdidos', 'Número de objetos perdidos que da JNTO. Si lo has perdido en tren o taxi, pregunta también a la propia compañía.'],
  ['(03) 3503-8484', 'Información general', 'En inglés y otros idiomas extranjeros, según JNTO.'],
  ['118', 'Guardia Costera', 'Emergencias en el mar.'],
  ['#7119', 'Consulta médica no urgente', 'Te ayuda a decidir si necesitas ambulancia. Solo funciona en algunas zonas: comprueba si existe donde estés.'],
];
const EMB = [
  ['03-3583-8531 / 03-3583-8532', 'Centralita de la Embajada de España en Tokio (desde España: +81-3-3583-8531 o -8532)'],
  ['080-4368-2817', 'Emergencia consular, 24 horas, todos los días. Solo para españoles que necesiten ayuda inmediata por causa grave (desastre natural, fallecimiento, detención…). No sirve para trámites normales. Desde España: +81-80-4368-2817'],
  ['emb.tokio@maec.es', 'Correo general de la Embajada. Dirección: 1-3-29 Roppongi, Minato-ku, Tokio 106-0032'],
];
const FUENTES = [
  'JNTO (Organización Nacional de Turismo de Japón): Japan Visitor Hotline y teléfonos útiles',
  'Agencia de Turismo de Japón (MLIT): folletos «Welcome to Japan. Travel safely»',
  'Ministerio de Asuntos Exteriores de España: Embajada en Tokio, localización y contacto; recomendaciones de viaje a Japón',
  'Japan Experience y Lowi: guías de teléfono e internet en Japón (consultadas como apoyo; no son fuentes oficiales)',
];

const tarjetaUrg = (x) => `<li class="tl-u"><span class="tl-n">${esc(x.n)}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></div></li>`;
const filaN = ([n, t, d]) => `<li class="tl-f"><span class="tl-fn">${esc(n)}</span><div><b>${esc(t)}</b><p class="suave">${esc(d)}</p></div></li>`;

export function vistaTelefonos() {
  const html = `<section class="sec"><div class="w" style="max-width:900px">
    <nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">Teléfonos útiles en Japón</span></nav>
    ${guFoto('torre', 'Torre de Tokio')}<p class="ante">Guía de ejemplo</p><h1>Teléfonos útiles en Japón y cómo comunicarte</h1>
    <p class="lead">Qué marcar en una urgencia, cómo llamar a España desde Japón, cómo te llaman a ti desde España y qué pasa con WhatsApp y el internet del móvil.</p>
    <p class="aviso-demo" role="note"><strong>Demo.</strong> Datos consultados el 29 de noviembre de 2026 en las fuentes del final. Confirma los teléfonos antes de viajar: pueden cambiar. No sustituye a un seguro de viaje ni a las indicaciones de las autoridades.</p>
    <nav class="gindice" aria-label="Apartados"><ol><li><a href="#urgencias">Urgencias</a></li><li><a href="#otros">Otros teléfonos</a></li><li><a href="#embajada">Embajada de España</a></li><li><a href="#llamar">Cómo llamar a España y que te llamen</a></li><li><a href="#movil">WhatsApp, datos y cobertura</a></li><li><a href="#fuentes">Fuentes</a></li></ol></nav>
    <h2 id="urgencias" style="scroll-margin-top:90px">Si es una urgencia</h2>
    <p class="suave">Japón no tiene un único número como el 112 de España. Cada tipo de urgencia tiene el suyo.</p>
    <ul class="tl-ul">${URGENTES.map(tarjetaUrg).join('')}</ul>
    <div class="gantes"><h2>Antes de llamar</h2><p class="suave">Habla despacio, di qué ocurre y dónde estás (dirección, estación o negocio cercano). Si estás en un hotel, pídele ayuda a recepción. Más frases en <a href="${href('japones-y-costumbres/')}">Japonés y costumbres para tu viaje</a>.</p></div>
    <h2 id="otros" style="scroll-margin-top:90px">Otros teléfonos útiles</h2>
    <ul class="tl-ul2">${OTROS.map(filaN).join('')}</ul>
    <p class="peq suave">Ayuntamientos: cada ciudad tiene sus oficinas y teléfonos. Para un turista, lo práctico es la Japan Visitor Hotline; no incluimos aquí los de cada ayuntamiento porque no hemos podido contrastarlos.</p>
    <h2 id="embajada" style="scroll-margin-top:90px">Embajada de España en Tokio</h2>
    <ul class="tl-ul2">${EMB.map(([n, d]) => `<li class="tl-f"><span class="tl-fn">${esc(n)}</span><div><p>${esc(d)}</p></div></li>`).join('')}</ul>
    <p class="peq suave">El Ministerio de Asuntos Exteriores recomienda registrarte en su Registro de viajeros antes de salir, para facilitar la ayuda en una emergencia.</p>
    <h2 id="llamar" style="scroll-margin-top:90px">Cómo llamar a España y que te llamen</h2>
    <div class="tl-rejilla">
      <div class="tl-c"><h3>Desde Japón a España</h3><p class="tl-ej">010 + 34 + el número</p><p class="suave">Si llamas desde un móvil, puedes usar el «+» en lugar de 010: <b>+34</b> y el número. Ejemplo: +34 612 345 678.</p></div>
      <div class="tl-c"><h3>Desde España a Japón</h3><p class="tl-ej">+81 + número sin el 0 inicial</p><p class="suave">Con teléfono fijo, marca 00 en lugar del «+». El 0 del prefijo de área desaparece: 03-3583-8531 se marca +81 3 3583 8531. Los móviles japoneses empiezan por 070, 080 o 090.</p></div>
    </div>
    <p>Si llevas una tarjeta o eSIM de datos para turistas, normalmente no incluye llamadas de voz ni SMS: no podrán llamarte a tu número español. Que te escriban o te llamen por WhatsApp, o contrata roaming con tu operador.</p>
    <h2 id="movil" style="scroll-margin-top:90px">WhatsApp, datos y cobertura</h2>
    <div class="tl-rejilla">
      <div class="tl-c"><h3>¿WhatsApp es gratis?</h3><p class="suave">Mandar mensajes y llamar por WhatsApp no cuesta por sí mismo: usa datos de internet o wifi. Si usas datos de tu operador español en roaming, esos datos sí pueden costar. Mira las tarifas de tu operador antes de salir.</p></div>
      <div class="tl-c"><h3>Opciones de internet</h3><p class="suave">Roaming con tu operador español (la más cómoda, también la más cara), eSIM o tarjeta SIM de turista, o pocket wifi. Con SIM o eSIM de turista, WhatsApp funciona con normalidad. Para usar una SIM o eSIM local, tu móvil tiene que estar liberado.</p></div>
      <div class="tl-c"><h3>Wifi público</h3><p class="suave">Es cada vez más habitual en ciudades, estaciones y aeropuertos, pero en zonas rurales puede fallar. Úsalo para cosas básicas; no es 100 % seguro.</p></div>
      <div class="tl-c"><h3>Cobertura</h3><p class="suave">No damos porcentajes: depende del operador y de la zona. Las eSIM con acuerdos con los operadores principales de Japón suelen dar mejor cobertura. En montaña o zonas aisladas puede haber huecos: descarga los mapas antes.</p></div>
    </div>
    <h2 id="fuentes" style="scroll-margin-top:90px">Fuentes</h2>
    <ul class="peq suave">${FUENTES.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    <p class="peq suave">Siguiente: <a href="${href('como-moverte-por-japon/')}">cómo moverte por Japón</a>, <a href="${href('frases-en-japones/')}">frases en japonés</a> y <a href="${href('japones-y-costumbres/')}">japonés y costumbres</a>. ¿Un viaje pensado con calma? <a href="${href('viajar-a-japon/')}">Más guías</a>.</p>
  </div></section>`;
  return { titulo: 'Teléfonos útiles en Japón y cómo comunicarte | Japonal', html, post: () => {} };
}
