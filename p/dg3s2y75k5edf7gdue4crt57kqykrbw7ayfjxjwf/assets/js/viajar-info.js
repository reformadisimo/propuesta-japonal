/* Páginas de planificación que pidió conservar Japonal: idioma, dinero y preguntas frecuentes (demo).
   Solo afirma lo que recogen las fuentes del final, consultadas el 29-11-2026. Sin cotizaciones, comisiones ni límites de cajero:
   cambian por entidad y fecha. Sin enlaces salientes (fuentes como texto). Textos pendientes de validar por el equipo de Japonal. */
import { esc, href } from './util.js';

const guFoto = (k, alt) => `<figure class="gu-foto"><img src="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href}" srcset="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href} 640w, ${new URL('../img/f/' + k + '.webp', import.meta.url).href} 1400w" sizes="(max-width:900px) 100vw, 900px" alt="${alt} (imagen de archivo)" width="900" height="300" loading="lazy"></figure><style>.gu-foto{margin:0 0 18px}.gu-foto img{display:block;width:100%;height:clamp(150px,26vw,300px);object-fit:cover;border-radius:16px}</style>`;

const migas = (t) => `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">${esc(t)}</span></nav>`;
const aviso = '<p class="aviso-demo" role="note"><strong>Demo.</strong> Texto de muestra con datos consultados el 29 de noviembre de 2026 en las fuentes del final. Pendiente de validar con el equipo de Japonal antes de publicar. Confirma los datos antes de viajar.</p>';
const fuentes = (l) => `<h2 id="fuentes" style="scroll-margin-top:90px">Fuentes</h2><ul class="peq suave">${l.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`;
const mas = (l) => `<p class="peq suave">Sigue con: ${l.map(([t, r]) => `<a href="${href(r)}">${esc(t)}</a>`).join(', ')}.</p>`;
const tarj = (t, d) => `<div class="tl-c"><h3>${esc(t)}</h3><p class="suave">${d}</p></div>`;

export function vistaIdioma() {
  const html = `<section class="sec"><div class="w" style="max-width:900px">${migas('¿Qué idioma se habla en Japón?')}
    ${guFoto('asakusa', 'Calle de Asakusa, en Tokio')}<p class="ante">Guía de ejemplo</p><h1>¿Qué idioma se habla en Japón y se puede viajar sin saber japonés?</h1>
    <p class="lead">Se habla japonés. Se puede viajar sin saberlo, sobre todo por las rutas más turísticas, si llevas algo de preparación y sabes cuándo pedir ayuda.</p>${aviso}
    <h2 id="que-esperar" style="scroll-margin-top:90px">Qué esperar</h2>
    <div class="tl-rejilla">
      ${tarj('El idioma oficial', 'Japonés. Se escribe con tres sistemas (hiragana, katakana y kanji), por eso leer carteles y cartas sin ayuda cuesta.')}
      ${tarj('En estaciones, aeropuertos y zonas turísticas', 'Suele haber rótulos en inglés y, cada vez más, en otros idiomas. Es donde menos problemas tendrás.')}
      ${tarj('Fuera de esas zonas', 'En barrios residenciales, restaurantes locales y destinos regionales, encontrar a alguien que hable inglés es más difícil. Muchas personas entienden mejor el inglés escrito que el hablado.')}
      ${tarj('Pedir ayuda', 'Con gestos y paciencia suele bastar. Los puntos de información turística de las ciudades grandes y las estaciones principales son un buen primer sitio.')}
    </div>
    <h2 id="preparar" style="scroll-margin-top:90px">Cómo prepararte</h2>
    <ul><li><b>Una aplicación de traducción</b> en el móvil, con el paquete de japonés descargado para usarla sin cobertura. La traducción con la cámara ayuda con carteles y cartas.</li>
    <li><b>Direcciones en japonés</b>: guarda el nombre y la dirección del alojamiento y de los sitios clave escritos en japonés, para enseñarlos a un taxista o a un empleado.</li>
    <li><b>Unas pocas frases</b>: saludar, dar las gracias y pedir disculpas abren muchas puertas. Tienes una selección en <a href="${href('frases-en-japones/')}">frases en japonés</a>.</li>
    <li><b>Si algo va mal</b>: el JNTO tiene un teléfono para turistas, 24 horas, con atención en inglés, chino y coreano (no se indica español). Está en <a href="${href('telefonos-utiles-japon/')}">teléfonos útiles en Japón</a>.</li></ul>
    <p class="peq suave">Es un teléfono de orientación: no llama por ti ni negocia con un restaurante o un alojamiento.</p>
    <h2 id="y-japonal" style="scroll-margin-top:90px">Y si prefieres ir acompañado</h2>
    <p>Si no quieres depender del idioma en los momentos que más importan (traslados, alojamientos, reservas), puedes preguntarnos qué parte del viaje conviene tener resuelta de antemano.</p>
    ${fuentes(['JNTO (Organización Nacional de Turismo de Japón): recomendaciones de comunicación y Japan Visitor Hotline', 'Material de apoyo sobre señalización y comunicación con turistas (no oficial; consultado como contraste)'])}
    ${mas([['Frases en japonés', 'frases-en-japones/'], ['Japonés y costumbres', 'japones-y-costumbres/'], ['Teléfonos útiles', 'telefonos-utiles-japon/'], ['Preguntas frecuentes', 'viajar-a-japon/preguntas-frecuentes/']])}
  </div></section>`;
  return { titulo: '¿Qué idioma se habla en Japón? | Japonal', html, post: () => {} };
}

export function vistaDinero() {
  const html = `<section class="sec"><div class="w" style="max-width:900px">${migas('Dinero en Japón')}
    ${guFoto('shinjuku', 'Shinjuku, en Tokio')}<p class="ante">Guía de ejemplo</p><h1>Dinero en Japón: efectivo, tarjeta y cajeros</h1>
    <p class="lead">Lo más práctico es combinar tarjeta y algo de efectivo. Aquí tienes cómo pensarlo antes de salir y qué hacer al llegar.</p>${aviso}
    <h2 id="que-llevar" style="scroll-margin-top:90px">Qué llevar</h2>
    <div class="tl-rejilla">
      ${tarj('Tarjeta', 'Se acepta en muchos sitios, y también las tiendas de conveniencia grandes. Visa y Mastercard son las más extendidas. La aceptación varía según el establecimiento.')}
      ${tarj('Algo de efectivo', 'El propio JNTO recomienda llevar efectivo aunque puedas pagar con tarjeta en el aeropuerto, y todavía hay locales que solo aceptan efectivo, incluso en ciudades grandes.')}
      ${tarj('Tarjetas de transporte', 'Las de tipo Suica o PASMO se recargan en máquinas de estación; infórmate antes de qué métodos aceptan. Más en <a href="' + href('como-moverte-por-japon/') + '">cómo moverte por Japón</a>.')}
      ${tarj('Una segunda tarjeta', 'Lleva una de reserva en otro sitio. Si la principal falla o la bloquean, tendrás con qué seguir.')}
    </div>
    <h2 id="cajeros" style="scroll-margin-top:90px">Sacar yenes al llegar</h2>
    <ul><li><b>Aeropuertos</b>: los cuatro grandes (Narita, Haneda, Chubu Centrair y Kansai) tienen cajeros. Pueden aplicar comisión según la hora o el día.</li>
    <li><b>Tiendas de conveniencia 7-Eleven</b>: sus cajeros aceptan tarjetas extranjeras y funcionan en varios idiomas, español incluido. Están también en estaciones y aeropuertos grandes.</li>
    <li><b>Oficinas de correos</b>: los cajeros marcados como «International ATM Service» aceptan las principales tarjetas internacionales. Su horario es más limitado.</li>
    <li><b>No todos los cajeros valen</b>: si no indica servicio internacional, puede rechazar tu tarjeta.</li></ul>
    <p class="peq suave">No damos límites ni comisiones: cambian por entidad, tarjeta y fecha. Pregunta a tu banco por las comisiones de cambio de divisa y por el límite diario de retirada.</p>
    <h2 id="cambiar" style="scroll-margin-top:90px">Cambiar euros a yenes</h2>
    <p>Tienes dos caminos: cambiar una parte antes de salir (así llegas con algo de efectivo) o retirar yenes con tarjeta al llegar. Compara en cada caso el cambio aplicado y las comisiones, porque suelen pesar más que el cartel de «sin comisión». En Japón también puedes cambiar en bancos, que suelen cerrar a media tarde.</p>
    <h2 id="tarjetas-viaje" style="scroll-margin-top:90px">Tarjetas de viaje y neobancos</h2>
    <p>Algunas tarjetas de viaje o de neobancos reducen o eliminan la comisión por cambio de divisa. Revisa las condiciones de la tuya (límites mensuales, comisiones en cajero y horarios de bloqueo) antes de depender de ella. Aquí no recomendamos ninguna entidad concreta.</p>
    ${fuentes(['JNTO (Organización Nacional de Turismo de Japón): moneda, cajeros y pagos', 'Seven Bank y Japan Post Bank: información para tarjetas extranjeras', 'Guías de apoyo de agencias especializadas (no oficiales; consultadas como contraste)'])}
    ${mas([['Cuánto cuesta viajar a Japón', 'viajar-a-japon/cual-es-el-precio-de-un-viaje-a-japon/'], ['Cómo moverte por Japón', 'como-moverte-por-japon/'], ['Preguntas frecuentes', 'viajar-a-japon/preguntas-frecuentes/']])}
  </div></section>`;
  return { titulo: 'Dinero en Japón: efectivo, tarjeta y cajeros | Japonal', html, post: () => {} };
}

const PF = [
  ['¿Cuándo es mejor viajar a Japón?', 'Depende de lo que quieras ver y de lo que te importe más (clima, multitudes, precio). Tienes la guía por épocas y un comparador estacional.', [['Cuándo viajar a Japón', 'viajar-a-japon/cuando-viajar-a-japon/'], ['Comparador estacional', 'comparador-estacional/']]],
  ['¿Cuánto cuesta un viaje a Japón?', 'Cambia mucho según duración, época, alojamiento y ritmo. La guía explica qué incluye cada referencia de precio.', [['Cuánto cuesta viajar a Japón', 'viajar-a-japon/cual-es-el-precio-de-un-viaje-a-japon/']]],
  ['¿Cuántos días necesito?', 'Depende de las ciudades y del ritmo que quieras llevar. Puedes probar combinaciones en el configurador del viaje.', [['Descubre tu viaje', 'descubre-japon/'], ['Qué ver en un primer viaje', 'viajar-a-japon/que-ver-en-japon/']]],
  ['¿Qué idioma se habla y me las apañaré sin japonés?', 'Se habla japonés. En las rutas turísticas es más fácil; fuera de ellas ayudan la preparación y una aplicación de traducción.', [['Qué idioma se habla en Japón', 'viajar-a-japon/que-idioma-se-habla-en-japon/'], ['Frases en japonés', 'frases-en-japones/']]],
  ['¿Puedo pagar con tarjeta?', 'En muchos sitios sí, pero conviene llevar algo de efectivo y saber dónde sacar yenes.', [['Dinero en Japón', 'viajar-a-japon/dinero-japon/']]],
  ['¿Cómo me muevo entre ciudades?', 'Tren, avión y autobús según la ruta. La guía compara opciones y explica las tarjetas de transporte.', [['Cómo moverte por Japón', 'como-moverte-por-japon/'], ['Japan Rail Pass', 'l/subida-precio-japan-rail-pass/']]],
  ['¿Qué hago si hay una urgencia?', 'Cada tipo de urgencia tiene su número. Lo tienes reunido, con el de la Embajada de España.', [['Teléfonos útiles', 'telefonos-utiles-japon/']]],
  ['¿Qué como y cómo reservo?', 'La guía de comida explica platos y cultura culinaria; el explorador te ayuda a decidir qué probar.', [['Qué comer en Japón', 'viajar-a-japon/comida-japon/'], ['Explorador de comida', 'explorador-comida/'], ['Japón a la carta (muestra)', 'gastronomia-japon/']]],
];

export function vistaPreguntas() {
  const html = `<section class="sec"><div class="w" style="max-width:900px">${migas('Preguntas frecuentes')}
    ${guFoto('kioto-yasaka', 'Calle de Yasaka, en Kioto')}<p class="ante">Guía de ejemplo</p><h1>Preguntas frecuentes para viajar a Japón</h1>
    <p class="lead">Las dudas que suelen aparecer al empezar, con respuesta corta y la guía donde seguir.</p>${aviso}
    <div class="faq">${PF.map(([q, a, l], i) => `<details${i === 0 ? ' open' : ''}><summary><h2 style="display:inline;font-size:inherit">${esc(q)}</h2></summary><p>${esc(a)}</p><p class="peq">${l.map(([t, r]) => `<a href="${href(r)}">${esc(t)}</a>`).join(' · ')}</p></details>`).join('')}</div>
    <p>¿No encuentras la tuya? Escríbenos desde <a href="${href('contacto/')}">contacto</a> y la respondemos.</p>
  </div></section>`;
  return { titulo: 'Preguntas frecuentes para viajar a Japón | Japonal', html, post: () => {} };
}
