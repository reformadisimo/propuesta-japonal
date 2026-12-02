/* Vistas auxiliares: mantienen la navegación coherente (sin enlaces muertos ni saltos a producción).
   Solo contienen texto de la propuesta y datos públicos atribuidos; el contenido real de Japonal se conserva con su URL actual. */
import { CANALES, ic } from './globales.js';
import { VISTAS_EXTRA, CSS as CSS_FX } from './aux-extra.js';
import { VISTAS_EXTRA2 } from './aux-extra2.js';
const pag = (ante, h1, lead, cuerpo) => `<section class="sec"><div class="w" style="max-width:880px"><p class="ante">${ante}</p><h1>${h1}</h1><p class="lead">${lead}</p>${cuerpo}</div></section>`;
const nota = (t) => `<p class="aviso-demo" role="note"><strong>Vista de demostración.</strong> ${t}</p>`;


const ORIG_OPI = 'https://www.japonal.com/opiniones-viajes-japon/';
const ESTRELLAS = [[5, 480], [4, 19], [3, 4], [2, 5], [1, 17]];
const TEMAS_OPI = [['Luna de miel', 71], ['Destino', 34], ['Itinerario', 26], ['App', 25], ['El país', 19]];
const fmt = (n) => n.toLocaleString('es-ES');
export const cuerpoOpiniones = (href) => `
  <div class="opi-res">
    <div class="panel opi-card"><p class="opi-n">4,8<span> / 5</span></p><p class="opi-s" aria-hidden="true">★★★★★</p><p><b>${fmt(525)} reseñas en Google</b></p><p class="peq suave">Puntuación de la ficha de Japonal en Google Maps, consultada el 29-11-2026.</p></div>
    <div class="panel opi-card"><p class="opi-n">4,8<span> / 5</span></p><p class="opi-s" aria-hidden="true">★★★★★</p><p><b>43 opiniones en bodas.net</b></p><p class="peq suave">Dato publicado por Japonal en su página de opiniones.</p></div>
    <div class="panel opi-card"><p class="opi-n">+5.000</p><p><b>viajeros</b></p><p class="peq suave">Cifra que Japonal publica en su web: «han descubierto Japón con Japonal».</p></div>
  </div>
  <div class="opi-dos">
    <div class="panel"><h2 style="margin-top:0">Cómo se reparten las 525 de Google</h2><ul class="opi-barras" aria-label="Reseñas de Google por número de estrellas">${ESTRELLAS.map(([e, n]) => `<li><span class="opi-e">${e} ${e === 1 ? 'estrella' : 'estrellas'}</span><span class="opi-b"><i style="width:${Math.max(1.5, (n / 525) * 100).toFixed(1)}%"></i></span><span class="opi-v">${n}</span></li>`).join('')}</ul><p class="peq suave">Casi nueve de cada diez son de cinco estrellas (480 de 525).</p></div>
    <div class="panel"><h2 style="margin-top:0">De qué hablan más los viajeros</h2><ul class="opi-barras" aria-label="Temas más mencionados en las reseñas de Google">${TEMAS_OPI.map(([t, n]) => `<li><span class="opi-e">${t}</span><span class="opi-b"><i style="width:${((n / 71) * 100).toFixed(1)}%"></i></span><span class="opi-v">${n}</span></li>`).join('')}</ul><p class="peq suave">Veces que aparece cada tema entre las reseñas de Google, según Google Maps.</p></div>
  </div>
  <p class="peq suave"><strong>Qué no hay aquí.</strong> No copiamos reseñas de viajeros: los textos son de quienes los escribieron. Las citas literales se añadirán solo con el permiso de Japonal. Las 17 reseñas de una estrella y las respuestas del propietario todavía no se han analizado.</p>
  <p class="btn-fila" style="margin-top:20px"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a> <a class="btn sec2" href="${ORIG_OPI}" target="_blank" rel="noopener">Ver las opiniones en japonal.com<span class="sr"> (se abre en otra pestaña)</span></a></p>`;
export const opinionesHome = (href) => `<section class="sec alt" id="opiniones-home"><div class="w">
  <p class="ante">Opiniones</p><h2>Viajeros que ya han vuelto de Japón.</h2><p class="lead">4,8 sobre 5 en Google con 525 reseñas, y 4,8 en bodas.net con 43 opiniones.</p>
  <ul class="opi-mini"><li><b>4,8 ★</b><span>Google · 525 reseñas</span></li><li><b>4,8 ★</b><span>bodas.net · 43 opiniones</span></li><li><b>+5.000</b><span>viajeros, según Japonal</span></li></ul>
  <p><a class="btn sec2" href="${href('opiniones/')}">Ver las opiniones</a></p><p class="peq suave">Datos de Google Maps (29-11-2026) y de la web de Japonal. Sin reseñas copiadas.</p>
</div></section>`;

export const VISTAS_AUX = {
  opiniones: ({ href }) => ({ titulo: 'Opiniones de viajeros', html: pag('Opiniones', 'Lo que dicen quienes ya han viajado con Japonal.', 'Puntuaciones públicas de Google y bodas.net. Primero los datos; las historias llegan cuando los viajeros lo autoricen.', cuerpoOpiniones(href)) }),
  'guia-de-japon': ({ href }) => ({ titulo: 'Tu Kit Japonal | Japonal', html: pag('Tu Kit Japonal', 'Tu Kit Japonal: tu viaje, bien organizado.', 'La documentación, la guía y la app de tu viaje, reunidas para seguir tu ruta con calma. Se prepara cuando tu viaje está acordado.',
    `<div class="rejilla" style="margin:20px 0"><div class="panel"><h3>Documentación</h3><p class="suave">Itinerario, alojamientos y servicios acordados, ordenados por días.</p></div><div class="panel"><h3>Guía del viaje</h3><p class="suave">Información práctica de cada destino de tu ruta.</p></div><div class="panel"><h3>App del viaje</h3><p class="suave">Tu información a mano durante el viaje.</p></div></div>
    <p class="peq suave"><strong>No confundir con las guías de Japón.</strong> El Kit es el material de tu viaje concreto. Las <a href="${href('viajar-a-japon/')}">guías de Japón</a> son artículos abiertos para decidir y planificar.</p>
    <div class="pendiente" role="note"><strong>Material pendiente de Japonal.</strong><ul><li>Muestra real del Kit (documento o capturas autorizadas).</li><li>Capturas o vídeo de la app, con permiso.</li><li>Qué incluye exactamente cada Kit y cuándo se entrega.</li></ul><p class="peq suave" style="margin:6px 0 0">No inventamos capítulos, capturas ni funciones de la app: se usarán materiales que Japonal autorice.</p></div>
    <p style="margin-top:20px"><a class="btn" href="${href('como-trabajamos/')}">Descubre cómo lo preparamos</a> <a class="btn sec2" href="${href('viajar-a-japon/')}">Ver las guías de Japón</a></p>`) }),
  'sobre-nosotros': ({ href }) => ({ titulo: 'Conócenos', html: pag('Conócenos', 'Personas que conocen Japón y escuchan tu idea.', 'Un especialista diseña el viaje contigo, el equipo de atención lo prepara y, en Japón, te acompañan por WhatsApp en español.',
    `${CSS_FX}<div class="fx-res"><div class="panel"><span>Equipo</span><b>40 personas</b><span>En 2024 eran 26</span></div><div class="panel"><span>Valoración en Google</span><b>4,8 sobre 5</b><span>Más de 500 opiniones</span></div><div class="panel"><span>Viajes a medida en 2025</span><b>Más de 700</b><span>Fundada en 2019</span></div></div>
    <p class="peq suave">Cifras que Japonal publica en japonal.com/sobre-nosotros (consultada el 29-11-2026). No las hemos verificado de forma independiente.</p>
    <h2>Cómo empezó</h2>
    <ol class="fx-dias">
      <li><b>2019</b><span>Armando Pacheco funda Japonal tras un viaje a Japón que cambió su rumbo. Antes trabajó casi cinco años en el sector farmacéutico.</span></li>
      <li><b>2022</b><span>Japón reabre tras la pandemia: la agencia acompaña a sus viajeros y retoma los viajes.</span></li>
      <li><b>2024</b><span>El equipo llega a 26 personas y nace A Corea, la agencia para viajar a Corea.</span></li>
      <li><b>2025</b><span>Más de 700 viajes a medida en el año, con la misma personalización.</span></li>
      <li><b>2026</b><span>Empieza a diseñar viajes a Japón para viajeros de México, abre Chinalia, especializada en China, y el equipo llega a 40 personas.</span></li>
    </ol>
    <h2 style="margin-top:28px">Lo que guía al equipo</h2>
    <div class="fx-dos"><div class="panel"><h3 style="margin-top:0">Ikigai</h3><p>Japón es lo que impulsa al equipo y da sentido a su trabajo.</p></div><div class="panel"><h3 style="margin-top:0">Omotenashi</h3><p>Hospitalidad japonesa: atender los detalles antes de que el viajero los pida.</p></div><div class="panel"><h3 style="margin-top:0">Kaizen</h3><p>Mejora continua a partir de lo que cuentan los viajeros al volver.</p></div></div>
    <h2 style="margin-top:28px">Quién hace qué</h2>
    <p>Japonal publica 37 perfiles con foto y biografía. Aquí se resumen por áreas; las fotos y las biografías se incorporarían con permiso de cada persona.</p>
    <ul><li><b>Dirección y áreas corporativas (7):</b> Armando Pacheco, fundador y CEO, y las áreas de operaciones, ventas, finanzas, personas y cultura, SEO y crecimiento, y contabilidad.</li>
    <li><b>Especialistas en viajes (13):</b> diseñan la ruta contigo, con dos líderes de equipo.</li>
    <li><b>Reservas, logística y diseño (7):</b> reservas, logística, ilustración y contenidos.</li>
    <li><b>Atención al viajero (7):</b> resuelven dudas antes y después de reservar.</li>
    <li><b>Asistencia en Japón (3):</b> te atienden por WhatsApp durante el viaje.</li></ul>
    <p class="peq suave">La página original habla de 40 personas y muestra 37 perfiles; Japonal debe confirmar la cifra que quiere publicar.</p>
    <h2 style="margin-top:28px">Equipo en Tokio</h2>
    <p>Parte del equipo vive en Tokio y atiende a los viajeros por WhatsApp. El resto viaja a Japón con frecuencia para probar hoteles, rutas y experiencias.</p>
    <p class="btn-fila" style="margin-top:22px"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Diseña tu viaje</a> <a class="btn sec2" href="${href('contacto/')}">Contacto</a> <a class="btn sec2" href="${href('opiniones/')}">Opiniones de viajeros</a></p>
    <div class="pendiente" role="note"><strong>Material pendiente de Japonal.</strong><ul><li>Fotografías y biografías del equipo, con permiso de cada persona.</li><li>Fotos de ferias y de viajeros, con consentimiento.</li><li>Cifra definitiva de personas (40 en el texto, 37 perfiles).</li></ul><p class="peq suave" style="margin:6px 0 0">No inventamos personas, fotos ni testimonios.</p></div>`) }),
  contacto: ({ href }) => ({ titulo: 'Contacto', html: pag('Contacto', 'Hablemos de tu viaje.', 'Cuéntanos qué necesitas y elige cómo continuar. Si ya tienes una idea, la solicitud te ayuda a contarla sin tenerlo todo cerrado.',
    `${nota('Las acciones de esta página son una demostración. No se ha iniciado ninguna llamada ni enviado ningún mensaje.')}
    <ul class="canales contacto-g">
      <li><button type="button" class="gp-b" data-g="canal" data-canal="telefono">${ic('tel')}<span><b>Llamar</b><small>${CANALES.telefono}</small></span></button></li>
      <li><button type="button" class="gp-b" data-g="canal" data-canal="correo">${ic('mail')}<span><b>Escribir un correo</b><small>${CANALES.correo}</small></span></button></li>
      <li><button type="button" class="gp-b" data-g="canal" data-canal="whatsapp">${ic('wa')}<span><b>WhatsApp</b><small>Canal por confirmar con Japonal</small></span></button></li>
    </ul>
    <p class="canal-msg" role="status" aria-live="polite"></p>
    <div class="horario"><b>Horario de atención</b><ul>${CANALES.horario.map((h) => `<li>${h}</li>`).join('')}</ul></div>
    <h2 style="margin-top:30px">Cómo seguimos</h2>
    <ul class="listado"><li><span><b>1. Cuéntanos tu idea.</b> Nos escribes o llamas, aunque no lo tengas todo cerrado.</span></li><li><span><b>2. Te respondemos.</b> Una especialista te escribe en menos de 48 horas.</span></li><li><span><b>3. Propuesta a medida.</b> Recibes un itinerario ajustado a ti, sin compromiso.</span></li></ul>
    <h2 style="margin-top:30px">Qué nos ayuda a saber</h2>
    <ul class="listado"><li><span>Con quién viajas, cuándo (fechas aproximadas) y cuántos días.</span></li><li><span>Si ya tienes vuelos y si quieres combinar Japón con otro destino.</span></li><li><span>Un presupuesto orientativo.</span></li><li><span>Lugares o experiencias que te gustaría vivir.</span></li></ul>
    <div style="margin-top:20px;padding:16px 18px;border:1px solid var(--linea);border-left:4px solid #A83A2A;border-radius:12px;background:#fff"><b>Pedir la propuesta no te obliga a nada.</b><p style="margin:6px 0 0">Solo se reserva cuando estás conforme, con un pago del 50 % o a plazos; hasta entonces no se paga nada. La llamada o videollamada es lo más recomendable y se programa en el horario que te venga bien. Si vives fuera de España, indica tu zona horaria al escribir.</p></div>
    <h2 style="margin-top:30px">La empresa</h2>
    <p>Japonal Viajes, S.L.U., agencia de viajes con licencia CALR101TL. También organiza viajes a Corea (acorea.com) y a China (chinalia.com). Redes: Facebook, Instagram, TikTok y YouTube.</p>
    <p class="peq suave">Teléfono y correo son los datos publicados por Japonal, comprobados el 29-11-2026. El canal de WhatsApp y la asistencia durante el viaje están pendientes de confirmar con Japonal: no se muestran como disponibles.</p>
    <p>Si tu itinerario requiere un diseño especial, te explicaremos las condiciones antes de empezar.</p><p><a class="btn" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu viaje</a></p>`) }),
  'privacidad': ({ href }) => ({ titulo: 'Política de privacidad', html: pag('Legal', 'Política de privacidad', 'Texto vigente publicado por Japonal.',
    `${nota('Es el texto actual de japonal.com, sin cambios. La demo no recoge ni envía ningún dato personal. Solo usa el almacenamiento temporal de la sesión del navegador (sessionStorage, que se borra al cerrar la pestaña) para dos cosas sin datos personales: recordar, al abrir la propuesta de Casiopea y volver, las respuestas no personales de la herramienta que estabas usando (nunca nombre, correo ni teléfono), y las dos elecciones de la muestra «Así preparamos tu viaje». Si el nuevo flujo de solicitud llega a producción, Japonal y su asesoría deben revisar este texto.')}<div class="prosa-legal"><h2>Normas generales</h2>
<p>1. El controlador de datos personales, en conformidad con la RGPD (en lo sucesivo llamado “Reglamento”) es JAPONAL VIAJES, S.L.U. con CIF B13850847 y número de licencia CALR101TL (en lo sucesivo denominado “Controlador”);</p>
<p>2. Los detalles de contacto del Controlador son: e-mail: info@japonal.com</p>
<p>3. Los datos personales se refieren a cualquier información que se relacione con una persona física identificada o identificable.</p>
<h2>La fuente de los datos personales</h2>
<p>1. El controlador procesa los datos personales obtenidos con el consentimiento del Cliente y son recopilados a través de la orden de compra y del cumplimiento del pedido creado en la agencia de viajes online Japonal.</p>
<p>2. El controlador procesa solo los datos de identificación y contacto del Cliente que son necesarios para el cumplimiento del contrato de compra;</p>
<p>3. El controlador procesa los datos personales para fines de envío del pedido y de contabilidad, y para la comunicación necesaria entre las partes contratantes por el tiempo estipulado por la ley. Los datos personales no se harán públicos y no se transferirán a otros países.</p>
<h2>Propósito del procesamiento de datos</h2>
<p>El controlador procesa los datos personales del Cliente para los siguientes propósitos:</p>
<p>1. Registro en el sitio web https://www.japonal.com/ de acuerdo con el Capítulo 4, Sección 2 del RGPD;</p>
<p>2. Para el cumplimiento del pedido online creado por el Cliente (nombre, dirección, correo electrónico, número de teléfono);</p>
<p>3. Para observar la ley y las regulaciones que surgen de la relación contractual entre el Cliente y el Controlador;</p>
<p>4. Los datos personales son necesarios para el cumplimiento del contrato de compra. El contrato no puede concluirse sin los datos personales.</p>
<h2>Duración del almacenamiento de datos personales</h2>
<p>1. El controlador almacena los datos personales durante el período necesario para el cumplimiento de los derechos y obligaciones derivados de la relación contractual entre el controlador y el cliente y durante los 3 años siguientes a la conclusión de la relación contractual;</p>
<p>2. El controlador debe eliminar todos los datos personales después de la expiración del período estipulado para el almacenamiento de datos personales.</p>
<h2>Destinatarios y procesadores de datos personales</h2>
<p>Los terceros que procesan datos personales del Cliente son subcontratistas del Controlador. Los servicios de estos subcontratistas son indispensables para el cumplimiento exitoso del contrato de compra y el procesamiento del pedido online entre el Controlador y el Cliente.</p>
<p>Los subcontratistas del controlador son:</p>
<ul><li>Webnode AG (Plataforma web online);</li><li>Dit Gestión (Grupo de gestión);</li></ul>
<h2>Derechos del cliente</h2>
<p>En conformidad con el Reglamento, el Cliente tiene derecho a:</p>
<p>1. el derecho de acceso a los datos personales;</p>
<p>2. el derecho a la rectificación de datos personales;</p>
<p>3. el derecho a borrar datos personales;</p>
<p>4. el derecho a oponerse al procesamiento de datos personales;</p>
<p>5. el derecho a la portabilidad de datos;</p>
<p>6. el derecho a retirar el consentimiento para el procesamiento de datos personales por escrito o por correo electrónico enviado a: info@japonal.com;</p>
<p>7. el derecho a presentar una queja ante la autoridad supervisora en caso de sospecha de incumplimiento del Reglamento.</p>
<h2>Seguridad de datos personales</h2>
<p>1. El controlador declara tomar todas las precauciones técnicas y organizativas necesarias para la protección de los datos personales;</p>
<p>2. El controlador ha tomado precauciones técnicas para proteger los espacios donde se almacena los datos, en particular, para asegurar el acceso a la computadora con una contraseña, el uso de un software antivirus y el mantenimiento regular de los ordenadores.</p>
<h2>Disposiciones finales</h2>
<p>1. Al realizar un pedido electrónico en el sitio web www.japonal.com El cliente confirma estar informado sobre todas las condiciones de protección de datos personales y los acepta en toda su totalidad;</p>
<p>2. El cliente acepta estas reglas marcando la casilla de verificación en el formulario de compra del pedido;</p>
<p>3. El controlador puede actualizar estas Reglas en cualquier momento. La nueva versión actualizada deberá ser publicada en su sitio web.</p>
<p>Estas Reglas entrarán en vigencia en 01/01/2019</p></div><p class="peq suave">Texto vigente publicado por Japonal en <a href="https://www.japonal.com/privacidad/" target="_blank" rel="noopener">japonal.com/privacidad/</a><span class="sr"> (se abre en otra pestaña)</span>, reproducido sin cambios. Consultado el 29-11-2026.</p><p><a class="enlace" href="${href('disenad-vuestro-viaje/')}">Volver a la solicitud</a></p>`) }),
  'aviso-legal': ({ href }) => ({ titulo: 'Aviso legal', html: pag('Legal', 'Aviso legal', 'Texto vigente publicado por Japonal.',
    `${nota('Es el texto actual de japonal.com, sin cambios. La demo no recoge ni envía ningún dato personal. Solo usa el almacenamiento temporal de la sesión del navegador (sessionStorage, que se borra al cerrar la pestaña) para dos cosas sin datos personales: recordar, al abrir la propuesta de Casiopea y volver, las respuestas no personales de la herramienta que estabas usando (nunca nombre, correo ni teléfono), y las dos elecciones de la muestra «Así preparamos tu viaje». Si el nuevo flujo de solicitud llega a producción, Japonal y su asesoría deben revisar este texto.')}<div class="prosa-legal"><p>De acuerdo con el cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, informamos:</p>
<h2>1. OBJETO</h2>
<p>Art. 10 LSSI: https://www.japonal.com/ es un dominio de internet de propiedad de JAPONAL VIAJES, S.L.U., con Domicilio Social en Paseo San Julian 9 6D, 26300 La Rioja, CIF B13850847 y número de licencia CALR101TL. Para este documento, el método de contacto es por correo electrónico bajo la dirección de info@japonal.com. Este Aviso Legal regula la utilización de dicho dominio. El uso de este sitio web implica la aceptación por parte del Usuario de las condiciones de uso incluidas en este Aviso, así como nuestras políticas sobre 'Protección de Datos y Privacidad' y 'Política de uso de Cookies'. En caso de que ciertos servicios contenidos y/o herramientas ofrecidos a través de este "Portal" requieran de condiciones particulares, éstas se pondrán a disposición del Usuario. Además, JAPONAL VIAJES, S.L.U. advierte que, tanto los contenidos y servicios de esta página web como las propias condiciones de utilización, pueden ser modificados sin notificación previa.</p>
<h2>2. CONDICIONES DE UTILIZACIÓN</h2>
<p>El Usuario se compromete a que, en los apartados que requieren registro para poder acceder a los mismos, proporcionará datos veraces, exactos y completos sobre su identidad. Además, se compromete a mantener actualizados los datos personales que pudieran ser proporcionados al titular del dominio, siendo éste, por lo tanto, el único responsable de las falsedades o inexactitudes que realice. Se informa que en caso de ser menor de edad, deberá obtener el permiso de sus padres, tutores o representantes legales para poder acceder a los servicios prestados.</p>
<p>JAPONAL VIAJES S.L.U. no responde de los Enlaces a otras páginas de Internet de terceros y su existencia no implica que JAPONAL VIAJES S.L.U. apruebe o acepte sus contenidos y servicios. Estas otras páginas web no están controladas ni cubiertas por la presente Política de Privacidad.</p>
<h2>3. LEGISLACIÓN APLICABLE.</h2>
<p>Las presentes Condiciones se regirán en todo momento por lo dispuesto en la legislación española.</p>
<p>© 2023 JAPONAL VIAJES, S.L.U.</p></div><p class="peq suave">Texto vigente publicado por Japonal en <a href="https://www.japonal.com/aviso-legal/" target="_blank" rel="noopener">japonal.com/aviso-legal/</a><span class="sr"> (se abre en otra pestaña)</span>, reproducido sin cambios. Consultado el 29-11-2026.</p><p><a class="enlace" href="${href()}">Volver a la portada</a></p>`) }),
  'cookies': ({ href }) => ({ titulo: 'Uso de cookies', html: pag('Legal', 'Uso de cookies', 'Texto vigente publicado por Japonal.',
    `${nota('Es el texto actual de japonal.com, sin cambios. La demo no recoge ni envía ningún dato personal. Solo usa el almacenamiento temporal de la sesión del navegador (sessionStorage, que se borra al cerrar la pestaña) para dos cosas sin datos personales: recordar, al abrir la propuesta de Casiopea y volver, las respuestas no personales de la herramienta que estabas usando (nunca nombre, correo ni teléfono), y las dos elecciones de la muestra «Así preparamos tu viaje». Si el nuevo flujo de solicitud llega a producción, Japonal y su asesoría deben revisar este texto.')}<div class="prosa-legal"><p>En Japonal nos preocupamos por garantizar tu privacidad cuando utilizas nuestros servicios. En este sentido, hemos desarrollado esta Política de Cookies para que puedas entender qué son las cookies, cuáles utilizamos, para qué las usamos y por qué, y también para ayudarte a gestionarlas según tus preferencias.</p>
<p>Fecha de última actualización: 01/07/2023</p>
<p>© 2023 Japonal Viajes S.L.U. Todos los derechos reservados.</p></div><p class="peq suave">Texto vigente publicado por Japonal en <a href="https://www.japonal.com/cookies/" target="_blank" rel="noopener">japonal.com/cookies/</a><span class="sr"> (se abre en otra pestaña)</span>, reproducido sin cambios. Consultado el 29-11-2026.</p><p><a class="enlace" href="${href()}">Volver a la portada</a></p>`) }),
  'japon-viajes/familia': ({ href }) => ({ titulo: 'Japón en familia', html: pag('Japón en familia', 'Una ruta que tenga en cuenta a quienes viajáis.', 'La landing de viajes en familia de Japonal se conserva con su URL.',
    `${nota('Se mantiene la página actual de Japonal. En el explorador no hay todavía una ruta etiquetada para familia en los datos de ejemplo: se valida con Japonal.')}<div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Cuéntanos tu viaje en familia</a><a class="btn sec2" href="${href('encuentra-tu-ruta/?desde=familia&con=familia&ritmo=tranquilo')}">Ver dos rutas para viajar en familia</a><a class="enlace" href="${href('japon-viajes/')}">Explorar las rutas</a></div>`) }),
  demo: ({ href, esc }) => ({ titulo: 'Acerca de esta demo', html: pag('Demo privada de Casiopea 360', 'Qué es y qué no es esta demo.', 'Un rediseño propuesto para Japonal, navegable y sin conexiones. Sirve para revisar el recorrido, no para medir resultados.',
    `<h2 style="margin-top:24px">Alcance</h2><ul class="listado"><li><span>Cinco pantallas conectadas: portada, explorador, ficha, proceso y solicitud, más el configurador y vistas auxiliares.</span></li><li><span>Las redes sociales (Instagram, Facebook, LinkedIn y Pinterest) se enseñan como propuesta en <a href="${href('redes/')}">Redes sociales</a>: son maquetas, no cuentas reales, y no publican nada.</span></li><li><span>No envía solicitudes, no reserva y no conecta con CRM, analítica, chat, correo ni pagos.</span></li><li><span>Los datos personales solo viven en memoria: no van a la URL ni a ningún almacenamiento.</span></li><li><span>No migra el CMS ni toca producción. Toda la demo es noindex.</span></li></ul>
     <h2 style="margin-top:24px">Qué es dato de ejemplo</h2><ul class="listado"><li><span>Las ilustraciones sustituyen a fotografías hasta tener imágenes autorizadas.</span></li><li><span>Las etiquetas de tipo de viaje e intereses de cada ruta son ejemplos por validar con Japonal.</span></li><li><span>La opción B del configurador es una variante conceptual, pendiente de validar con operaciones.</span></li><li><span>Precios y condiciones son referencias públicas; se revalidan antes de publicar.</span></li></ul>
     <h2 style="margin-top:24px">Registro local</h2><p class="suave">Solo identificadores y valores enumerados, en memoria.</p><p><button type="button" class="btn sec2" id="abrir-reg">Ver registro local</button></p>
     <p class="peq suave">La demo demuestra interacción y coherencia del flujo. No prueba aumento de consultas, conversión, ingresos ni ahorro.</p>`), post: () => { const b = document.getElementById('abrir-reg'); b && b.addEventListener('click', () => document.getElementById('ver-registro').click()); } }),
};
Object.assign(VISTAS_AUX, VISTAS_EXTRA, VISTAS_EXTRA2);
VISTAS_AUX['opiniones-viajes-japon'] = VISTAS_AUX.opiniones;
