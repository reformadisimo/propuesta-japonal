/* Redes sociales de Japonal: propuesta visual y navegable. Rutas: redes/, instagram/, facebook/, linkedin/, pinterest/.
   Todo sale de redes-datos.js (un registro por pieza). Nada se publica, no se conecta ninguna cuenta y seguir, guardar o comentar no actúan. */
import { esc, href, $, $$, log } from './util.js';
import { icono } from './art.js';
import { ctx } from './ctx.js';
import { ACTIVOS, ORIGENES, CANALES, ORDEN_CANALES, PIEZAS, PILOTO, MEDIR, CAMPANA, porId, delCanal, utmDe, urlConUtm, rutaDemo } from './redes-datos.js';

const foto = (id) => href('assets/img/redes/' + ACTIVOS[id].f);
const AVATAR = () => href('assets/img/redes/avatar.png');
const LOGO = () => href('assets/img/logo.png');
const UNIDAD = { Carrusel: 'diapositiva', Documento: 'página', Reel: 'fotograma', Stories: 'pantalla' };
const parrafos = (t) => String(t).split(/\n\n/).map((x) => `<p>${esc(x)}</p>`).join('');

/* ---------- Creatividades (todo el texto es texto real, no va dentro de la imagen) ---------- */
function cr({ ratio, asset, eyebrow, title, body, cta, sticker, v }) {
  const a = ACTIVOS[asset];
  return `<span class="cr cr-${ratio}${v ? ' cr-v' : ''}">
    <img class="cr-foto" src="${foto(asset)}" alt="${esc(a.alt)}" loading="lazy" decoding="async">
    ${eyebrow ? `<span class="cr-etq">${esc(eyebrow)}</span>` : ''}
    <span class="cr-logo"><img src="${LOGO()}" alt="" width="380" height="110"></span>
    ${sticker ? `<span class="cr-stk"><span class="cr-stk-t">${esc(sticker)}</span><span class="cr-stk-o"><span>Ver más</span><span>Quedarme un poco</span></span></span>` : ''}
    <span class="cr-pie"><span class="cr-t">${esc(title)}</span>${body ? `<span class="cr-b">${esc(body)}</span>` : ''}${cta ? `<span class="cr-cta">${esc(cta)}</span>` : ''}</span>
  </span>`;
}
function creativoSlide(p, s) {
  const v = p.ratio === '9x16';
  return cr({ ratio: p.ratio, asset: s.asset, eyebrow: s.eyebrow, title: s.title, body: v ? '' : s.body, cta: s.cta, sticker: s.sticker, v });
}
/* Portada o creatividad única de una pieza. */
function creativoPieza(p) {
  if (p.slides) return creativoSlide(p, p.slides[0]);
  if (p.creativo) return cr({ ratio: p.ratio, asset: p.asset_id, ...p.creativo });
  if (p.canal === 'pinterest') return cr({ ratio: p.ratio, asset: p.asset_id, title: p.titulo, body: p.subtitulo, cta: p.cta });
  return cr({ ratio: p.ratio, asset: p.asset_id, eyebrow: p.formato.toUpperCase(), title: p.titulo, cta: p.accion, v: p.ratio === '9x16' });
}
function carrusel(p, { notas = false } = {}) {
  const n = p.slides.length; const u = UNIDAD[p.formato] || 'diapositiva';
  return `<div class="car" data-car data-pieza-car="${p.id}" data-i="0" data-n="${n}" data-u="${u}" role="group" aria-roledescription="carrusel" aria-label="${esc(p.titulo)}: ${n} ${u}s" tabindex="0">
    <div class="car-vp">${p.slides.map((s, i) => `<div class="car-s" data-s="${i}" data-t="${esc(s.title)}"${i ? ' hidden' : ''} role="group" aria-roledescription="${u}" aria-label="${i + 1} de ${n}">${creativoSlide(p, s)}${notas ? `<p class="car-nota"><strong>Nota de producción.</strong> ${esc(s.body)}</p>` : ''}</div>`).join('')}</div>
    <div class="car-ctl">
      <button type="button" class="car-b" data-car-prev aria-disabled="true">${icono('flecha')}<span>Anterior</span></button>
      <p class="car-n" aria-live="polite"><span data-car-pos>1 de ${n}</span><span class="sr">: ${esc(p.slides[0].title)}</span></p>
      <button type="button" class="car-b" data-car-next>${'<span>Siguiente</span>'}${icono('flecha')}</button>
    </div>
    <ul class="car-pt" aria-label="Elegir ${u}">${p.slides.map((s, i) => `<li><button type="button" data-car-go="${i}" aria-label="Ir a la ${u} ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button></li>`).join('')}</ul>
  </div>`;
}
/* Guion en paralelo (reel o stories) sin interacción: se lee de una vez. */
function guion(p) {
  return `<ol class="sb">${p.slides.map((s) => `<li class="sb-i"><div class="sb-cr">${creativoSlide(p, s)}</div><p class="sb-n"><strong>${esc(s.eyebrow)}</strong><br>${esc(s.body)}</p></li>`).join('')}</ol>`;
}

/* ---------- Bloques comunes ---------- */
const aviso = () => `<p class="aviso-demo" role="note"><strong>Vista de propuesta.</strong> Es un diseño para revisar, no una cuenta real ni una publicación. Seguir, guardar, comentar o enviar un mensaje no actúan en ninguna red, y no se conecta ni se publica nada.</p>`;
const navCanales = (act) => `<nav class="rd-nav" aria-label="Redes sociales de la propuesta"><ul>
  <li><a href="${href('redes/')}"${act === 'redes' ? ' aria-current="page"' : ''}>Todas las redes</a></li>
  ${ORDEN_CANALES.map((c) => `<li><a href="${href(c + '/')}"${act === c ? ' aria-current="page"' : ''}>${CANALES[c].nombre}</a></li>`).join('')}</ul></nav>`;
const cabeza = (act, ante, h1, lead) => `<section class="sec rd"><div class="w">${act === 'redes' ? '' : `<p class="peq"><a class="enlace" href="${href('redes/')}">← Todas las redes</a></p>`}
  <p class="ante">${ante}</p><h1>${h1}</h1><p class="lead">${lead}</p>${navCanales(act)}${aviso()}</div></section>`;
const simBtn = (t, c = '') => `<button type="button" class="rd-sim ${c}" data-sim="${esc(t)}">${esc(t)}</button>`;
const acc = (lista, prim = false, etiqueta = 'Acciones simuladas') => `<div class="rd-acc" role="group" aria-label="${etiqueta}">${lista.map((t) => simBtn(t, prim ? 'prim' : '')).join('')}</div><p class="sim-out" data-sim-out role="status"></p>`;
const det = (t, cuerpo, abierto = false) => `<details class="rd-det"${abierto ? ' open' : ''}><summary>${t}</summary><div class="rd-det-c">${cuerpo}</div></details>`;
const tabs = (l) => `<ul class="tabs-sim" aria-label="Pestañas de la página (maqueta, sin función)">${l.map((t, i) => `<li${i === 0 ? ' class="on"' : ''}>${t}</li>`).join('')}</ul>`;
const abre = (id, contenido, etiqueta, cls = '') => `<button type="button" class="rd-abre ${cls}" data-pieza="${id}" aria-haspopup="dialog">${contenido}<span class="sr">${esc(etiqueta)}</span></button>`;
const origenes = (p) => [...new Set([...(p.slides ? p.slides.map((s) => s.asset) : [p.asset_id])])];
const matBloque = (ids) => `<ul class="mat">${ids.map((a) => `<li><strong>${esc(ACTIVOS[a].n)}.</strong> ${esc(ORIGENES[ACTIVOS[a].o])}</li>`).join('')}</ul>`;
const pendienteMaterial = (canal) => {
  const ids = [...new Set(delCanal(canal).flatMap(origenes))];
  return `<div class="pendiente" role="note"><strong>Material pendiente de validar.</strong> Ninguna fotografía está autorizada todavía para una pieza nueva. Procedencia de lo que se ve en este canal:${matBloque(ids)}</div>`;
};

/* ---------- Destino y continuidad ---------- */
function destinoHTML(p) {
  const url = urlConUtm(p); const ruta = rutaDemo(p);
  const q = new URLSearchParams(utmDe(p)).toString();
  const demo = ruta ? href(ruta + '/') + '?' + q : null;
  return `<dl class="rd-dl">
    <div><dt>Acción</dt><dd>${esc(p.accion || p.cta || '')}</dd></div>
    <div><dt>Destino</dt><dd>${url ? `<span class="peq">Dirección prevista en japonal.com (se muestra como texto: la propuesta no abre el sitio real):</span><br><code>${esc(p.destination_url)}</code>` : esc(p.destino_nota)}</dd></div>
    ${url ? `<div><dt>Con medición</dt><dd><code>${esc(url)}</code><br><span class="peq suave">Solo identifica canal, tipo de tráfico, campaña y pieza. No lleva ningún dato personal.</span></dd></div>` : ''}
  </dl>
  ${p.canal === 'instagram' && url ? `<p class="peq suave">En Instagram esta dirección no funciona como botón en el pie de foto: se orienta al enlace de la bio o a una story con enlace.</p>` : ''}
  ${demo ? `<p><a class="btn sec2" href="${demo}" data-social="${p.id}">Abrir el destino en la demo${ruta ? '' : ''}</a></p>` : ''}`;
}

/* ---------- Visor de pieza ---------- */
function cuerpoPieza(p, { sinDialogo = false } = {}) {
  const C = CANALES[p.canal];
  const media = p.slides ? carrusel(p, { notas: p.ratio === '9x16' }) : creativoPieza(p);
  const tablero = p.board ? `<p class="peq"><strong>Tablero:</strong> ${esc(p.board)}${p.board === 'Experiencias' ? ' (por añadir a la arquitectura de tableros)' : ''}</p>` : '';
  return `<div class="visor-g">
    <div class="visor-cr rd-f-${p.ratio}">${media}</div>
    <div class="visor-info">
      ${sinDialogo ? `<h3>${esc(p.titulo)}</h3>` : `<h2 id="visor-t">${esc(p.titulo)}</h2>`}
      ${p.titulo_largo ? `<p class="suave">${esc(p.titulo_largo)}</p>` : ''}
      ${tablero}
      <h3 class="rd-h">${p.canal === 'pinterest' ? 'Descripción propuesta' : 'Texto propuesto'}</h3>${parrafos(p.copy)}
      <h3 class="rd-h">Acción y destino</h3>${destinoHTML(p)}
      <h3 class="rd-h">Texto alternativo propuesto</h3><p>${esc(p.alt)}</p>
      <h3 class="rd-h">Material</h3>${matBloque(origenes(p))}
      ${p.nota ? `<p class="peq suave">${esc(p.nota)}${p.derivada ? '' : ''}</p>` : ''}
      <p class="peq"><span class="chip-est">Estado: ${esc(p.estado)}</span> <span class="chip-est">Material por validar con Japonal</span>${p.derivada ? ' <span class="chip-est">Texto derivado del guion</span>' : ''}</p>
      ${acc(C.acciones, false, `Acciones de ${C.nombre} (simuladas)`)}
    </div></div>`;
}
const E = { disparador: null, y: 0, canal: null };
function abrirPieza(id, disparador) {
  const p = porId(id); const dlg = $('#visor'); if (!p || !dlg || dlg.open) return;
  E.disparador = disparador || $(`[data-pieza="${id}"]`); E.y = window.scrollY;
  $('#visor-meta').textContent = `${CANALES[p.canal].nombre} · ${p.formato} · ${p.id}`;
  $('#visor-c').innerHTML = cuerpoPieza(p); $('#visor-c').scrollTop = 0;
  dlg.showModal(); document.documentElement.classList.add('lock');
  history.replaceState(history.state, '', location.pathname + '?pieza=' + p.id + location.hash);
  log('social_pieza_abierta', { canal: p.canal, pieza: p.id });
}
function alCerrar() {
  document.documentElement.classList.remove('lock');
  history.replaceState(history.state, '', location.pathname + location.hash);
  const d = E.disparador; E.disparador = null;
  if (d && d.isConnected) d.focus({ preventScroll: true });
  window.scrollTo(0, E.y);
}
const visor = () => `<dialog class="visor" id="visor" aria-labelledby="visor-t">
  <div class="visor-cab"><p class="visor-meta" id="visor-meta"></p><span class="vista-prop">Vista de propuesta</span><button type="button" class="visor-x" id="visor-x">${icono('cierra')}<span>Cerrar</span></button></div>
  <div class="visor-c" id="visor-c"></div></dialog>`;

/* ---------- Carruseles ---------- */
function irCar(car, i) {
  const n = +car.dataset.n; i = Math.max(0, Math.min(n - 1, i)); car.dataset.i = i;
  $$('.car-s', car).forEach((s) => { s.hidden = +s.dataset.s !== i; });
  const pv = $('[data-car-prev]', car), nx = $('[data-car-next]', car);
  pv.setAttribute('aria-disabled', String(i === 0)); nx.setAttribute('aria-disabled', String(i === n - 1));
  $$('[data-car-go]', car).forEach((b, j) => { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  const t = $(`.car-s[data-s="${i}"]`, car).dataset.t;
  $('.car-n', car).innerHTML = `<span data-car-pos>${i + 1} de ${n}</span><span class="sr">: ${esc(t)}</span>`;
  log('social_carrusel', { pieza: car.dataset.piezaCar, pos: i + 1 });
}
const posCar = (car) => +car.dataset.i;

/* ---------- Simulación de acciones ---------- */
function simular(btn) {
  const g = btn.closest('.rd-acc'); const out = g && g.nextElementSibling && g.nextElementSibling.matches('[data-sim-out]') ? g.nextElementSibling : null;
  const dc = btn.closest('[data-canal]'); const canal = (dc && dc.dataset.canal) || E.canal;
  const nom = canal && CANALES[canal] ? CANALES[canal].nombre : 'la red';
  if (out) out.textContent = `Vista de propuesta: «${btn.dataset.sim}» no hace nada en ${nom}. No se sigue, guarda ni comenta nada y no hay ninguna cuenta conectada.`;
  log('social_simulacion', { canal: canal || 'ninguno', accion: btn.dataset.sim });
}

/* ---------- Páginas ---------- */
const mk = {
  instagram: () => `<span class="mk mk-ig" aria-hidden="true">${['fushimi', 'equipo', 'kinkakuji', 'tokio', 'kit', 'takayama', 'ryokan', 'tren', 'roberto'].map((a) => `<i style="background-image:url(${foto(a)})"></i>`).join('')}</span>`,
  facebook: () => `<span class="mk mk-fb" aria-hidden="true"><i class="mk-cov" style="background-image:url(${foto('takayama')})"><b>Japón, con tiempo para vivirlo.</b></i><span class="mk-fil"><img src="${AVATAR()}" alt="" width="40" height="40"><span><b>Japonal</b><em>Viajes a Japón a medida</em></span></span><span class="mk-post"><i style="background-image:url(${foto('comer')})"></i><span><b>Comer en Japón también se prepara.</b><em>Leer la guía</em></span></span></span>`,
  linkedin: () => `<span class="mk mk-li" aria-hidden="true"><i class="mk-cov" style="background-image:url(${foto('equipo')})"><b>Cada viaje empieza escuchando.</b></i><span class="mk-fil"><img src="${AVATAR()}" alt="" width="40" height="40"><span><b>Japonal</b><em>Especialistas en viajes a Japón a medida</em></span></span><span class="mk-doc"><i style="background-image:url(${foto('kit')})"></i><span><b>Tres decisiones antes de diseñar una ruta</b><em>Documento · 3 páginas</em></span></span></span>`,
  pinterest: () => `<span class="mk mk-pin" aria-hidden="true">${['takayama', 'comer', 'ryokan', 'fushimi'].map((a, i) => `<i style="background-image:url(${foto(a)});${i % 2 ? 'margin-top:14px' : ''}"></i>`).join('')}</span>`,
};

function vistaHub() {
  const tabla = (cab, filas) => `<div class="tabla-w" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const html = `${cabeza('redes', 'Redes sociales · propuesta', 'Cuatro redes. Un Japón que apetece conocer.', 'Una propuesta para Instagram, Facebook, LinkedIn y Pinterest: la misma idea, adaptada al motivo por el que alguien sigue cada canal. Elige una red para ver su perfil y sus piezas completas.')}
  <section class="sec alt rd"><div class="w"><h2 class="sr">Los cuatro canales</h2><div class="rd-cards">
    ${ORDEN_CANALES.map((c) => `<a class="rd-card" href="${href(c + '/')}">${mk[c]()}<span class="rd-card-t"><strong>${CANALES[c].nombre}</strong><em>${CANALES[c].funcion}</em><span>${esc(CANALES[c].frase)}</span></span><span class="rd-card-go">Ver la propuesta de ${CANALES[c].nombre}<span class="sr"> (perfil y piezas completas)</span> →</span></a>`).join('')}
  </div></div></section>
  <section class="sec rd"><div class="w" style="max-width:900px"><h2>Cómo leer esta propuesta</h2>
    <p class="lead">Cada canal empieza por su perfil visual y sigue con las piezas completas, con texto, acción, destino y texto alternativo. La explicación está plegada: ábrela cuando la necesites.</p>
    ${det('Un piloto de cuatro semanas', `<p>Dos temas de base por semana, adaptados con criterio a cada canal. Es un piloto propuesto, no una predicción de alcance.</p><ul class="mat">${PILOTO.totales.map(([a, b]) => `<li><strong>${a}:</strong> ${b}</li>`).join('')}</ul>${tabla(['Semana', 'Temas', 'Instagram y Facebook', 'LinkedIn y Pinterest'], PILOTO.semanas)}<p class="peq suave">El programa de artículos se mantiene aparte: de él se eligen los temas útiles, sin exigir que cada artículo genere cuatro copias. Antes de reutilizar uno, se comprueba que sigue vigente y que cumple lo que promete la pieza.</p>`)}
    ${det('Qué enlaza cada pieza y cómo se mide', `<p>Cada pieza apunta al contenido exacto que promete, no a la portada. El enlace lleva solo cuatro datos: canal, tipo de tráfico (<code>organic_social</code>), campaña (<code>${CAMPANA}</code>) y pieza. Nunca datos personales.</p><p>El origen de una visita no prueba por sí solo que la red causó una reserva.</p>${tabla(['Pregunta', 'Indicador y fuente', 'Cómo interpretarlo'], MEDIR)}<p class="peq suave">Primer mes: establecer una línea base con el acceso real a las cuentas y al CRM. No se prometen porcentajes de crecimiento ni se estima el rendimiento actual.</p>`)}
    ${det('De la red a la conversación', `<p>La guía debe ayudar a dar el siguiente paso. El recorrido propuesto es este:</p><ol class="rd-ol"><li><strong>Cumplir la promesa.</strong> Quien pide una guía la recibe, con un destino claro y vigente, sin un formulario largo antes.</li><li><strong>Orientar.</strong> Tras la guía, una pregunta opcional sobre el viaje o el acceso al configurador. Quien solo quiere leer, puede leer.</li><li><strong>Conversar.</strong> Cuando pide ayuda, el especialista recibe el contexto y la fuente de la solicitud. Una conversación humana activa detiene los seguimientos incompatibles.</li></ol><p><strong>En esta demo:</strong> abrir el destino de una pieza lleva a la página equivalente con la etiqueta de medición en la dirección. La solicitud sigue el contrato <code>japonal.lead.v1</code> sin cambios: el origen de la visita y la dirección de procedencia permanecen vacíos sin autorización, y no se guarda ningún dato personal en direcciones, registros ni eventos de clic. Es una simulación: no se envía nada.</p>`)}
    <div class="pendiente" role="note"><strong>Qué es y qué no es.</strong><ul><li>Las maquetas son diseños de propuesta, no capturas de cuentas reales.</li><li>Pinterest es un concepto: no se ha localizado una cuenta oficial con evidencia suficiente.</li><li>Facebook y LinkedIn no se pudieron auditar visualmente; no se compara con un estado actual.</li><li>Las fotografías están pendientes de validar con Japonal; no se prometen resultados.</li></ul></div>
    <p><a class="btn sec2" href="${href()}">Volver a la propuesta</a> <a class="btn sec2" href="${href('demo/')}">Acerca de esta demo</a></p>
  </div></section>`;
  return { titulo: 'Redes sociales: propuesta | Japonal', html, post: () => ligar('redes') };
}

const GRIS = (txt) => `<p class="peq suave">${txt}</p>`;
const DETALLES = {
  instagram: () => det('Por qué este perfil y esta rejilla', `<p><strong>Función.</strong> ${esc(CANALES.instagram.frase)}</p><p><strong>Lo observado.</strong> Especialización clara; destacados de viajeros, FAQ, lugares, proceso y equipo. Se leyeron seis publicaciones y se revisaron cinco portadas. Ya hay clientes, guías y una invitación a recibir información por mensaje directo.</p><p><strong>Decisión.</strong> Conservar la utilidad y las personas. Simplificar portadas, dar más espacio a la fotografía y a los especialistas, y comprobar la continuidad de cada llamada a la acción.</p><p><strong>Dirección de arte.</strong> Una idea por creatividad, titular corto, una fotografía protagonista y margen de seguridad. La rejilla funciona aunque cambie el orden de las piezas. Los lugares se rotulan correctamente: Fushimi Inari, Tokio y Takayama.</p>${GRIS('El usuario @japonal_viajes es el que aparece en los enlaces públicos de las publicaciones. La biografía, el nombre y los destacados son propuesta.')}`),
  facebook: () => det('Por qué esta página y esta publicación', `<p><strong>Función.</strong> ${esc(CANALES.facebook.frase)}</p><p><strong>Lo observado.</strong> El acceso público pide iniciar sesión. No se pudo auditar la cabecera, la biografía ni el contenido actual. Eso no indica mala gestión ni bloqueo de la cuenta.</p><p><strong>Decisión.</strong> Diseñar una propuesta específica de perfil y publicación, y contrastarla con el estado real cuando haya acceso autorizado, sin presentar hipótesis como fallos.</p><ul class="mat"><li>Presentación cálida y directa, con un botón principal adecuado a la página real. La maqueta no acredita qué botones ofrece hoy la cuenta.</li><li>Publicación fijada de bienvenida: qué hace Japonal, cómo empieza una conversación y dónde consultar las guías. Evitar depender de una promoción que caduque.</li><li>Usar el texto del post para dar contexto y plantear preguntas útiles. Adaptar álbumes, piezas prácticas y casos autorizados; no copiar cada texto de Instagram sin revisarlo.</li></ul>`),
  linkedin: () => det('Por qué esta página y este documento', `<p><strong>Función.</strong> ${esc(CANALES.linkedin.frase)}</p><p><strong>Lo observado.</strong> Hay contenido de equipo, empleo, eventos y guías. No se pudo inspeccionar visualmente la cabecera. Las cifras de la biografía y de la web necesitan una alineación y una fecha común.</p><p><strong>Decisión.</strong> Reforzar el criterio profesional y el trabajo de las personas. Revisar la biografía y dirigir empleo, guías y metodología a destinos distintos.</p><ul class="mat"><li>Añadir una serie reconocible que explique una decisión de trabajo en cada entrega.</li><li>Revisar biografía y cifras con una fuente interna y una fecha común. La experiencia desde 2019 y la fecha societaria de 2023 no son necesariamente una contradicción.</li><li>Proponer una cabecera con material autorizado, sin afirmar que la actual esté mal: su imagen no fue accesible. Mantener separadas las llamadas a empleo y a diseño de viaje.</li></ul>`),
  pinterest: () => det('Por qué este concepto de canal', `<p><strong>Función.</strong> ${esc(CANALES.pinterest.frase)}</p><p><strong>Lo observado.</strong> No se localizó una cuenta oficial con evidencia suficiente. No aparece enlazada en las cuatro páginas corporativas revisadas, aunque la búsqueda puede omitir una cuenta existente.</p><p><strong>Decisión.</strong> Concepto de canal sujeto a confirmar la cuenta. Conservar la existente si la hay; no inventar usuario, tableros actuales ni historial. No crear otra cuenta sin comprobar la existente.</p><ul class="mat"><li>Pines verticales de 1000 × 1500 px (2:3), con título y descripción propios, texto alternativo y la dirección exacta.</li><li>El pin y la página de destino responden a la misma promesa. No se crean cuatro artículos nuevos para replicar los pines ni se copia la misma descripción en todos.</li><li>Una habitación o un baño no se presentan como un hotel reservado o incluido.</li></ul>`),
};

function vistaInstagram() {
  const C = CANALES.instagram; const piezas = delCanal('instagram'); const grid = piezas.filter((p) => /^I0[1-9]$/.test(p.id));
  const bio = ['Viajes a Japón a medida.', 'Tu ritmo, nuestros especialistas.', 'Ideas, rutas y ayuda para empezar.', 'Diseña tu viaje.'];
  const dest = [['Empieza aquí', 'flecha'], ['Rutas', 'ruta'], ['Viajeros', 'avion'], ['Equipo', 'tokio'], ['Dudas', 'chat']];
  const i01 = porId('I01'), i06 = porId('I06'), i10 = porId('I10');
  const html = `${cabeza('instagram', 'Instagram · imaginar y guardar', 'Un perfil que invita a imaginar y a elegir.', 'La rejilla combina destino, personas y decisiones prácticas. Toca una pieza para ver su creatividad completa, su texto, su acción y su destino.')}
  <section class="sec alt rd" data-canal="instagram"><div class="w"><h2 class="sr">Perfil propuesto</h2>
    <div class="ig-perfil"><div class="ig-lado">
      <p class="rd-prop">Propuesta</p>
      <div class="ig-cab"><img class="avatar" src="${AVATAR()}" alt="Logotipo de Japonal" width="84" height="84"><div><p class="ig-nombre">Japonal | Viajes a Japón</p><p class="ig-usuario">@japonal_viajes</p></div></div>
      <p class="ig-bio">${bio.map(esc).join('<br>')}</p><p class="ig-enlace">japonal.com</p>
      ${acc(['Seguir', 'Mensaje'], true, 'Acciones del perfil (simuladas)')}
      <h3 class="rd-h2">Destacados</h3><ul class="ig-dest" aria-label="Destacados propuestos (maqueta, sin función)">${dest.map(([t, i]) => `<li><span class="ig-dc">${icono(i)}</span>${t}</li>`).join('')}</ul>
    </div>
    <div><h3 class="rd-h2">Rejilla propuesta: nueve piezas</h3><ul class="ig-grid">${grid.map((p) => `<li>${abre(p.id, `<img src="${foto(p.slides ? p.slides[0].asset : p.asset_id)}" alt="" loading="lazy" decoding="async"><span class="ig-fmt">${esc(p.formato)}</span><span class="ig-tt">${esc(p.titulo)}</span>`, 'Abrir la pieza completa.', 'ig-cel')}</li>`).join('')}</ul></div></div></div></section>
  <section class="sec rd"><div class="w"><h2>Piezas completas</h2>
    <div class="rd-pieza"><div><h3>Carrusel: ${esc(i01.titulo_largo)}</h3><p class="suave">Seis diapositivas pensadas para guardar. Usa los botones o las flechas del teclado.</p>${carrusel(i01)}<p><button type="button" class="btn sec2" data-pieza="I01">Ver con texto, acción y destino</button></p></div></div>
    <div class="rd-pieza"><h3>Reel de 24 segundos: ${esc(i06.titulo_largo.replace(' (reel de 24 segundos)', ''))}</h3><p class="suave">${esc(i06.nota)}</p>${guion(i06)}<p><button type="button" class="btn sec2" data-pieza="I06">Ver con texto, acción y destino</button></p></div>
    <div class="rd-pieza"><h3>Stories: tres pantallas del mismo tema</h3><p class="suave">${esc(i10.nota)}</p>${guion(i10)}<p><button type="button" class="btn sec2" data-pieza="I10">Ver con texto, acción y destino</button></p></div>
    ${det('Texto y destino de las nueve piezas', `<div class="tabla-w" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th scope="col">Pieza</th><th scope="col">Texto propuesto</th><th scope="col">Acción y destino</th></tr></thead><tbody>${grid.map((p) => `<tr><th scope="row">${p.id} · ${esc(p.titulo)}<br><span class="peq suave">${esc(p.formato)}</span></th><td>${esc(p.copy)}</td><td><strong>${esc(p.accion)}</strong><br><span class="peq">${p.destination_url ? esc(p.destination_url) : esc(p.destino_nota)}</span></td></tr>`).join('')}</tbody></table></div>`)}
    ${DETALLES.instagram()}${pendienteMaterial('instagram')}
  </div></section>${visor()}`;
  return { titulo: 'Instagram: propuesta | Japonal', html, post: () => ligar('instagram') };
}

function vistaFacebook() {
  const p = porId('F01');
  const html = `${cabeza('facebook', 'Facebook · resolver dudas y conversar', 'Una página que ayuda a conversar con confianza.', 'Presentación cálida, una publicación útil y un enlace directo a la guía. Facebook sirve a quien compara opciones o necesita entender cómo trabaja la agencia.')}
  <section class="sec alt rd" data-canal="facebook"><div class="w"><h2 class="sr">Página propuesta</h2>
    <div class="fb-pag"><div class="fb-portada"><img src="${foto('takayama')}" alt="${esc(ACTIVOS.takayama.alt)}" loading="lazy"><p class="fb-portada-t">Japón, con tiempo para vivirlo.</p></div>
      <div class="fb-cab"><img class="avatar" src="${AVATAR()}" alt="Logotipo de Japonal" width="88" height="88"><div class="fb-id"><p class="fb-nombre">Japonal <span class="rd-prop">Propuesta</span></p><p class="suave">Viajes a Japón a medida</p><p>Una idea de viaje, muchas preguntas. Te ayudamos a darles forma.</p></div><div>${acc(['Enviar mensaje', 'Visitar web'], true, 'Acciones de la página (simuladas)')}</div></div>
      ${tabs(['Inicio', 'Información', 'Fotos'])}
      <article class="fb-post"><p class="fb-post-cab"><img src="${AVATAR()}" alt="" width="40" height="40"><span><strong>Japonal</strong><br><span class="peq suave">Publicación propuesta</span></span></p><p class="fb-post-t">${esc(p.perfil.titular)}</p><p>${esc(p.perfil.texto)}</p>
        ${abre(p.id, creativoPieza(p), 'Abrir la publicación completa.', 'fb-img')}
        ${acc(CANALES.facebook.acciones, false, 'Acciones de la publicación (simuladas)')}</article></div></div></section>
  <section class="sec rd" data-canal="facebook"><div class="w"><h2>Publicación completa</h2><p class="lead">Ayudar antes de pedir una consulta.</p>${cuerpoPieza(p, { sinDialogo: true })}
    ${DETALLES.facebook()}${pendienteMaterial('facebook')}</div></section>${visor()}`;
  return { titulo: 'Facebook: propuesta | Japonal', html, post: () => ligar('facebook') };
}

function vistaLinkedin() {
  const p = porId('L01');
  const html = `${cabeza('linkedin', 'LinkedIn · mostrar criterio y equipo', 'Mostrar el trabajo que hace posible el viaje.', 'Un documento corto que explica cómo se diseña una ruta. El criterio se entiende cuando se explica, y LinkedIn es el sitio para hacerlo.')}
  <section class="sec alt rd" data-canal="linkedin"><div class="w"><h2 class="sr">Página propuesta</h2>
    <div class="fb-pag li-pag"><div class="fb-portada"><img src="${foto('equipo')}" alt="${esc(ACTIVOS.equipo.alt)}" loading="lazy"><p class="fb-portada-t">Cada viaje empieza escuchando.</p></div>
      <div class="fb-cab"><img class="avatar" src="${AVATAR()}" alt="Logotipo de Japonal" width="88" height="88"><div class="fb-id"><p class="fb-nombre">Japonal <span class="rd-prop">Propuesta</span></p><p class="suave">Especialistas en viajes a Japón a medida</p><p>Diseñamos viajes con atención a los intereses, al ritmo y a las decisiones de cada persona.</p></div><div>${acc(['Seguir', 'Visitar sitio web'], true, 'Acciones de la página (simuladas)')}</div></div>
      ${tabs(['Acerca de', 'Publicaciones', 'Personas'])}
      <article class="fb-post"><p class="fb-post-cab"><img src="${AVATAR()}" alt="" width="40" height="40"><span><strong>Japonal</strong><br><span class="peq suave">Documento propuesto</span></span></p><p class="fb-post-t">${esc(p.perfil.titular)}</p><p>${esc(p.perfil.texto)}</p>
        ${abre(p.id, creativoSlide(p, p.slides[0]), 'Abrir el documento completo.', 'fb-img li-doc')}
        ${acc(CANALES.linkedin.acciones, false, 'Acciones de la publicación (simuladas)')}</article></div>
    <p class="peq suave">Fotografía que Japonal publica como encuentro del equipo de 2026. No se atribuye una frase personal a ninguno de sus miembros.</p></div></section>
  <section class="sec rd" data-canal="linkedin"><div class="w"><h2>Documento completo</h2><p class="lead">Tres páginas, legibles en móvil. Cada una funciona por sí sola.</p>${cuerpoPieza(p, { sinDialogo: true })}
    ${DETALLES.linkedin()}${pendienteMaterial('linkedin')}</div></section>${visor()}`;
  return { titulo: 'LinkedIn: propuesta | Japonal', html, post: () => ligar('linkedin') };
}

function vistaPinterest() {
  const pines = delCanal('pinterest');
  const tableros = [['Planifica tu viaje', 'fushimi', 'Fechas, ritmo y preparación.'], ['Ciudades y barrios', 'tokio', 'Entender dónde estar.'], ['Rutas y excursiones', 'takayama', 'Encajar etapas.'], ['Comer en Japón', 'comer', 'Organizar y disfrutar.']];
  const html = `${cabeza('pinterest', 'Pinterest · planificar y volver a la web', 'Ideas que se guardan y llevan a una respuesta.', 'Un concepto de canal: tableros por intención y pines verticales que prometen una respuesta concreta y llevan al artículo exacto, no a la portada.')}
  <section class="sec alt rd" data-canal="pinterest"><div class="w"><h2 class="sr">Concepto de cuenta</h2>
    <div class="pi-cab"><img class="avatar" src="${AVATAR()}" alt="Logotipo de Japonal" width="96" height="96"><div class="pi-id"><p class="fb-nombre">Japonal | Viajes a Japón a medida <span class="rd-prop">Concepto</span></p><p class="suave">Cuenta oficial por confirmar</p><p>Rutas, ciudades y consejos para preparar tu Japón. Guarda ideas y encuentra la guía que necesitas.</p><p class="ig-enlace">japonal.com</p></div><div>${acc(['Seguir'], true, 'Acciones de la cuenta (simuladas)')}</div></div>
    <h3 class="rd-h2">Tableros</h3><ul class="pi-tab">${tableros.map(([n, a, d]) => { const k = pines.filter((p) => p.board === n).length; return `<li class="pi-t"><img src="${foto(a)}" alt="${esc(ACTIVOS[a].alt)}" loading="lazy"><strong>${n}</strong><span class="suave">${d}</span><span class="peq suave">${k ? `${k} pin de referencia` : 'Sin pin de referencia todavía'}</span></li>`; }).join('')}
      <li class="pi-t pi-nuevo"><strong>Por añadir</strong><span>Experiencias y Cuándo viajar completan la arquitectura de tableros.</span></li></ul>
    <h3 class="rd-h2">Pines de referencia</h3><ul class="pi-pines">${pines.map((p) => `<li>${abre(p.id, creativoPieza(p), 'Abrir el pin completo.', 'pi-pin')}</li>`).join('')}</ul></div></section>
  <section class="sec rd" data-canal="pinterest"><div class="w"><h2>Cuatro puertas distintas a la web</h2><p class="lead">El pin debe cumplir lo que promete. Cada uno tiene título, descripción, texto alternativo y una dirección propia.</p>
    <div class="tabla-w" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th scope="col">Pin y tablero</th><th scope="col">Descripción propuesta</th><th scope="col">Texto alternativo y destino</th></tr></thead><tbody>${pines.map((p) => `<tr><th scope="row">${esc(p.titulo)}<br><span class="peq suave">${esc(p.board)}</span></th><td>${esc(p.copy)}</td><td><span class="peq">Alt: ${esc(p.alt)}</span><br><code>${esc(new URL(p.destination_url).pathname)}</code></td></tr>`).join('')}</tbody></table></div>
    ${DETALLES.pinterest()}${pendienteMaterial('pinterest')}</div></section>${visor()}`;
  return { titulo: 'Pinterest: propuesta | Japonal', html, post: () => ligar('pinterest') };
}

const VISTAS = { redes: vistaHub, instagram: vistaInstagram, facebook: vistaFacebook, linkedin: vistaLinkedin, pinterest: vistaPinterest };

/* ---------- Eventos (una sola vez, delegados en <main>) ---------- */
function ligar(canal) {
  const main = $('#main');
  if (!main._redes) {
    main._redes = true;
    main.addEventListener('click', (e) => {
      const ab = e.target.closest('[data-pieza]'); if (ab) { abrirPieza(ab.dataset.pieza, ab); return; }
      const sim = e.target.closest('[data-sim]'); if (sim) { simular(sim); return; }
      const so = e.target.closest('[data-social]'); if (so) { const p = porId(so.dataset.social); if (p) { ctx.social = { canal: p.canal, pieza: p.id }; log('social_destino_abierto', { canal: p.canal, pieza: p.id }); } return; }
      const car = e.target.closest('[data-car]');
      if (car) {
        const pv = e.target.closest('[data-car-prev]'), nx = e.target.closest('[data-car-next]'), go = e.target.closest('[data-car-go]');
        if (pv && pv.getAttribute('aria-disabled') !== 'true') irCar(car, posCar(car) - 1);
        else if (nx && nx.getAttribute('aria-disabled') !== 'true') irCar(car, posCar(car) + 1);
        else if (go) irCar(car, +go.dataset.carGo);
        return;
      }
      if (e.target.closest('#visor-x')) { $('#visor').close(); return; }
      if (e.target.id === 'visor') $('#visor').close();
    });
    main.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      const car = e.target.closest('.car') || (e.target.closest('.visor') && $('.car', e.target.closest('.visor')));
      if (!car || e.target.closest('input, textarea, select')) return;
      e.preventDefault();
      const i = posCar(car), n = +car.dataset.n;
      irCar(car, e.key === 'ArrowLeft' ? i - 1 : e.key === 'ArrowRight' ? i + 1 : e.key === 'Home' ? 0 : n - 1);
    });
  }
  const dlg = $('#visor'); if (dlg) dlg.addEventListener('close', alCerrar);
  E.canal = canal;
  const q = new URLSearchParams(location.search).get('pieza'); const p = q && porId(q);
  if (p && dlg && p.canal === canal) abrirPieza(p.id);
}

export function vistaRedes(p) { const v = VISTAS[p]; return v ? v() : null; }
