/* Muestra interactiva «Descubre cómo preparamos tu viaje». Viaje editorial ficticio: 12 noches, sin precios, sin reservas, sin envíos.
   Estado en memoria (ctx.muestra*) y, si el navegador lo permite, sessionStorage con clave propia y sin datos personales. */
import { ctx } from './ctx.js';

const KEY = 'jp-muestra-v1';
const SAMPLE_ID = 'JP-SAMPLE-12N-01';
const RUTAS = {
  with_hakone: { nombre: 'Mantener Hakone', tramos: [['Tokio', 5, 'Días 1 a 5'], ['Hakone', 1, 'Día 6'], ['Kioto', 5, 'Días 7 a 11'], ['Osaka', 1, 'Día 12']], resumen: 'Reparto con Hakone: Tokio 5 · Hakone 1 · Kioto 5 · Osaka 1' },
  more_kyoto: { nombre: 'Más tiempo en Kioto', tramos: [['Tokio', 5, 'Días 1 a 5'], ['Kioto', 6, 'Días 6 a 11'], ['Osaka', 1, 'Día 12']], resumen: 'Una noche más en Kioto: Tokio 5 · Kioto 6 · Osaka 1' },
};
const ENTORNO = { lively: 'Un entorno animado', calm: 'Un entorno tranquilo' };
const noches = (r) => r.tramos.reduce((s, t) => s + t[1], 0);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function cargar() {
  if (ctx.muestraEstado) return ctx.muestraEstado;
  let e = { selected_route: null, selected_environment: null };
  try { const j = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (j && j.v === 1) e = { selected_route: RUTAS[j.r] ? j.r : null, selected_environment: ENTORNO[j.e] ? j.e : null }; } catch (_) { /* sin almacenamiento: se sigue en memoria */ }
  return (ctx.muestraEstado = e);
}
function guardar() { try { sessionStorage.setItem(KEY, JSON.stringify({ v: 1, r: ctx.muestraEstado.selected_route, e: ctx.muestraEstado.selected_environment })); } catch (_) { /* nada que hacer */ } }

/* Texto del resumen que acompaña al configurador (solo contexto; no fija fechas, viajeros ni duración reales). */
export function textoMuestra() {
  const e = cargar(); const r = RUTAS[e.selected_route || 'with_hakone'];
  const partes = [e.selected_route ? 'Reparto: ' + r.resumen : 'Reparto: sin elegir (base de la muestra: ' + RUTAS.with_hakone.resumen.replace('Reparto con Hakone: ', '') + ')', 'Ambiente: ' + (e.selected_environment ? ENTORNO[e.selected_environment].replace('Un ', '').replace(/^e/, 'E') : 'sin elegir')];
  return 'Muestra interactiva (' + SAMPLE_ID + '). ' + partes.join('. ') + '. Viaje de muestra de 12 noches: tu duración puede ser otra.';
}

/* Tarjeta de entrada (portada y Cómo trabajamos). */
export const tarjetaMuestra = (href) => `<section class="sec" id="muestra-entrada"><div class="w"><div class="mu-entrada">
  <div><p class="ante">Antes de decidir</p><h2>Mira cómo daríamos forma a tu viaje.</h2><p class="lead">Abre un ejemplo y descubre el porqué de cada decisión: dónde alojarte, cómo repartir las noches y qué dejar preparado.</p>
  <p><a class="btn" href="${href('asi-preparamos-tu-viaje/')}">Explorar el viaje de ejemplo</a></p>
  <p class="peq suave">Sin registro, sin selección obligatoria y sin perder la navegación.</p></div>
  <ol class="mu-pasos" aria-label="Cómo funciona"><li>Descubrir</li><li>Abrir decisiones</li><li>Elegir, si quieres</li><li>Continuar</li></ol></div></div></section>`;

const MOD = [
  { id: 'alojamiento', n: '01', t: 'Dónde alojarte' },
  { id: 'ruta', n: '02', t: 'Tu ruta y su ritmo' },
  { id: 'preparado', n: '03', t: 'Qué dejamos preparado' },
  { id: 'hazlo-tuyo', n: '04', t: 'Hazlo más tuyo' },
];

export function vistaMuestra({ href, art }) {
  const html = `<div id="mu-root">
  <section class="hero"><div class="w"><div>
    <p class="ante">Viaje de muestra · Personalizable</p>
    <h1>Descubre cómo preparamos tu viaje</h1>
    <p class="lead">Explora una ruta y mira qué hay detrás de cada elección. Después, cuéntanos qué te gustaría para la tuya.</p>
    <p class="mu-cifra"><b>12 noches en Japón</b><span>13 días de estancia · Sin contar los vuelos internacionales</span></p>
    <p class="mu-linea" id="mu-linea"></p>
    <p><a class="btn" href="#mu-decisiones" id="mu-explorar">Explorar el viaje</a></p>
    <p class="peq suave">Ejemplo editorial ficticio: ni un viaje vendido, ni un cliente, ni una reserva. Las imágenes son ilustrativas.</p>
  </div><div class="hero-img">${art('temple', 'Foto de archivo: torii de Fushimi Inari, Kioto. Imagen ilustrativa del destino.')}</div></div></section>
  <section class="sec ancla" id="mu-decisiones"><div class="w mu-w">
    <h2 class="sr">Las cuatro decisiones</h2>
    <p class="peq suave" style="margin:0 0 14px">No hay pasos obligatorios: abre lo que te interese. Explorar no pide ningún dato.</p>
    <div class="mu-mods">${MOD.map((m) => `<article class="mu-mod" id="mu-m-${m.id}"><h3><button type="button" class="mu-cab" id="mu-b-${m.id}" aria-expanded="false" aria-controls="mu-p-${m.id}"><span class="mu-num">${m.n}</span><span class="mu-tx"><b>${m.t}</b><small id="mu-h-${m.id}"></small></span><span class="mu-ver" aria-hidden="true">Ver</span></button></h3><div class="mu-pan" id="mu-p-${m.id}" role="region" aria-labelledby="mu-b-${m.id}" hidden></div></article>`).join('')}</div>
    <p class="mu-nota" role="note">Ejemplo sin reservas ni envío. No se calculan horarios de tren, precios, hoteles concretos ni disponibilidad.</p>
  </div></section>
  <p id="mu-vivo" class="sr" role="status" aria-live="polite"></p></div>`;
  return { html, post: () => initMuestra(href, art) };
}

function initMuestra(href, art) {
  const E = cargar(); const root = document.getElementById('mu-root'); const $ = (s, r = root) => r.querySelector(s);
  const vivo = (t) => { const v = $('#mu-vivo'); v.textContent = ''; setTimeout(() => { v.textContent = t; }, 30); };
  const vista = () => E.selected_route || 'with_hakone';

  const panAloj = () => `<div class="mu-cols"><figure class="mu-fig">${art('tokyo', 'Foto de archivo: calle de Tokio. Imagen ilustrativa del destino.')}<figcaption>Imagen ilustrativa del destino. Alojamiento por seleccionar.</figcaption></figure>
    <div><h4>El barrio también forma parte del viaje</h4><p>Antes de proponerte un hotel, miraríamos cómo encaja su ubicación con tus planes y con la forma en que te gusta viajar.</p>
    <p class="mu-peq"><b>Qué miraríamos juntos</b></p><ul class="listado"><li><span><b>Tu día a día:</b> alojamiento, visitas y desplazamientos.</span></li><li><span><b>El entorno:</b> qué ambiente te apetece al volver.</span></li><li><span><b>La habitación:</b> distribución y necesidades.</span></li><li><span><b>Las condiciones:</b> qué incluye la estancia.</span></li></ul>
    <fieldset class="mu-campo"><legend>Una elección con efecto visible: ¿qué ambiente prefieres?</legend>
      ${[['lively', 'Me apetece un entorno animado'], ['calm', 'Prefiero un entorno tranquilo']].map(([v, t]) => `<label class="mu-op"><input type="radio" name="mu-amb" value="${v}" ${E.selected_environment === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}
      <label class="mu-op"><input type="radio" name="mu-amb" value="" ${E.selected_environment ? '' : 'checked'}><span>Todavía no lo tengo claro</span></label></fieldset>
    <p class="mu-ok" id="mu-ok-amb" role="status" aria-live="polite"></p>
    <p class="peq suave">Esta elección no cambia noches, hoteles, precios ni disponibilidad.</p>
    <p><button type="button" class="btn sec2" data-cerrar="alojamiento">Cerrar</button></p></div></div>`;

  const esquema = () => { const r = RUTAS[vista()]; const n = noches(r); return `<ol class="mu-esq" aria-label="Reparto de noches">${r.tramos.map((t) => `<li style="flex:${t[1]}"><b>${t[1]}</b><span>${t[0]}</span><small>${t[2]}</small></li>`).join('')}</ol>
    <p class="mu-meta"><b>${r.tramos.length} bases · ${r.tramos.length - 1} cambios de base · ${n} noches</b><br>Día 13: fin de la estancia, sin noche adicional. Esquema de secuencia, sin escala ni horarios.</p>`; };
  const panRuta = () => `<div class="mu-cols"><div><h4>Las noches importan tanto como las paradas</h4><p>Comparar dos repartos permite ver qué se conserva, qué cambia y a qué se renuncia.</p>
    <fieldset class="mu-campo"><legend>Elige un reparto para ver el efecto</legend>
      ${[['with_hakone', 'Mantener Hakone'], ['more_kyoto', 'Más tiempo en Kioto']].map(([v, t]) => `<label class="mu-op"><input type="radio" name="mu-rut" value="${v}" ${E.selected_route === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
    <p class="peq suave" id="mu-base-nota"></p><div id="mu-esq">${esquema()}</div>
    <p id="mu-efecto" class="mu-ok" role="status" aria-live="polite"></p>
    <p class="peq suave">Las dos variantes son muestras editables. Mostrar la base no equivale a elegirla.</p>
    <p><button type="button" class="btn sec2" data-cerrar="ruta">Cerrar</button></p></div>
    <figure class="mu-fig">${art('kyoto', 'Foto de archivo: calle de Kioto con la pagoda de Yasaka. Imagen ilustrativa del destino.')}<figcaption>Imagen ilustrativa del destino.</figcaption></figure></div>`;

  const panPrep = () => `<div class="mu-cols mu-cols1"><div class="mu-4">${[
    ['Alojamientos', 'Cada noche debe encajar con la ruta y con tu forma de viajar.', 'Primero revisaríamos el reparto de noches. En este ejemplo son 5 + 1 + 5 + 1. Si eliges más Kioto, se elimina la noche de Hakone y Kioto pasa a seis. Después concretaríamos contigo el hotel, la habitación y las condiciones de cada estancia.'],
    ['Desplazamientos', 'El número de paradas también cambia la organización.', 'Con Hakone hay tres cambios de base; sin esa parada, dos. Revisaríamos las conexiones y el equipaje antes de concretar los trayectos. Aquí ves la secuencia del viaje; los horarios y billetes se definirían para tus fechas.'],
    ['Visitas y experiencias', 'Distinguiríamos tus planes libres de las actividades que necesitan gestión.', 'En Kioto, por ejemplo, repartiríamos tus prioridades entre las noches disponibles y dejaríamos espacio libre. Para cada experiencia que te interese, la propuesta indicaría si es un plan por tu cuenta o un servicio gestionado y qué incluye.'],
    ['Documentación y atención', 'Sabrías qué se ha contratado y a quién acudir.', 'La propuesta detallaría los servicios y el alcance de la atención. Tras confirmar las reservas, se prepararían sus documentos e instrucciones en los formatos acordados. Esta muestra enseña el proceso; no contiene reservas ni fija canales u horarios de asistencia.'],
  ].map(([t, f, d], i) => `<div class="mu-sub"><h4>${t}</h4><p><b>${f}</b></p><button type="button" class="link-btn" aria-expanded="false" aria-controls="mu-d-${i}" id="mu-db-${i}">Ver el porqué</button><p class="suave" id="mu-d-${i}" hidden>${d}</p><p class="mu-estado">Se concreta en tu propuesta</p></div>`).join('')}</div>
    <p><button type="button" class="btn sec2" data-cerrar="preparado">Cerrar</button></p></div>`;

  const panTuyo = () => {
    const hay = E.selected_route || E.selected_environment;
    const fila = (k, v, mod) => `<li><span><small>${k}</small><b>${v}</b></span><button type="button" class="link-btn" data-ir="${mod}">Cambiar</button></li>`;
    return `<div class="mu-resu"><h4>Lo que te ha interesado</h4><p class="mu-gran">Un punto de partida para hablar de tu viaje</p>
      ${hay ? `<ul class="mu-lista">${E.selected_route ? fila('Ruta elegida', esc(RUTAS[E.selected_route].nombre === 'Más tiempo en Kioto' ? 'Una noche más en Kioto' : 'Mantener Hakone'), 'ruta') : ''}${E.selected_environment ? fila('Ambiente elegido', ENTORNO[E.selected_environment], 'alojamiento') : ''}</ul>` : '<p>Todavía no has elegido preferencias. Puedes seguir explorando o continuar sin ellas.</p>'}
      <p class="peq suave">El ejemplo tiene 12 noches; tu duración puede ser otra.</p>
      <p class="mu-acc"><a class="btn" id="mu-cta" href="${href('disenad-vuestro-viaje/')}?desde=muestra">Quiero que preparéis mi viaje así</a><button type="button" class="btn sec2" id="mu-reset">Restablecer ejemplo</button></p>
      <p class="peq suave">Llevaremos estas preferencias al siguiente paso para que puedas revisarlas. No se envía nada: en el configurador seguirás teniendo tus fechas, viajeros y duración.</p></div>
      <p><button type="button" class="btn sec2" data-cerrar="hazlo-tuyo">Cerrar</button></p>`;
  };

  const PAN = { alojamiento: panAloj, ruta: panRuta, preparado: panPrep, 'hazlo-tuyo': panTuyo };

  const pistas = () => {
    $('#mu-h-alojamiento').textContent = E.selected_environment ? ENTORNO[E.selected_environment] + ' elegido' : 'El barrio también forma parte del viaje';
    $('#mu-h-ruta').textContent = E.selected_route ? (E.selected_route === 'more_kyoto' ? 'Una noche más en Kioto; Hakone queda fuera de esta versión' : 'Reparto con Hakone elegido') : 'Tokio 5 · Hakone 1 · Kioto 5 · Osaka 1';
    $('#mu-h-preparado').textContent = 'Alojamientos, desplazamientos, experiencias y documentación';
    $('#mu-h-hazlo-tuyo').textContent = (E.selected_route || E.selected_environment) ? 'Tus elecciones, listas para llevar' : 'Todavía sin elecciones: puedes continuar igual';
    const r = RUTAS[vista()];
    $('#mu-linea').textContent = r.tramos.map((t) => t[0] + ' ' + t[1]).join(' · ') + (E.selected_route ? '' : ' (reparto de partida del ejemplo)');
    ctx.muestra = { sample_id: SAMPLE_ID, schema_version: 1, preview_route: vista(), selected_route: E.selected_route, selected_environment: E.selected_environment, resumen: textoMuestra() };
  };

  const abrir = (id, foco) => {
    const b = $('#mu-b-' + id), p = $('#mu-p-' + id); if (!b) return;
    if (!p.innerHTML.trim() || id === 'hazlo-tuyo') { p.innerHTML = PAN[id](); ligarPanel(id); }
    p.hidden = false; b.setAttribute('aria-expanded', 'true'); b.querySelector('.mu-ver').textContent = 'Cerrar';
    if (foco) { b.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); b.focus({ preventScroll: true }); }
  };
  const cerrar = (id) => {
    const b = $('#mu-b-' + id), p = $('#mu-p-' + id); const dentro = p.contains(document.activeElement);
    p.hidden = true; b.setAttribute('aria-expanded', 'false'); b.querySelector('.mu-ver').textContent = 'Ver'; if (dentro) b.focus({ preventScroll: true });
  };
  const refrescarTuyo = () => { const p = $('#mu-p-hazlo-tuyo'); if (!p.hidden) { p.innerHTML = PAN['hazlo-tuyo'](); ligarPanel('hazlo-tuyo'); } };

  function ligarPanel(id) {
    const p = $('#mu-p-' + id);
    p.querySelectorAll('[data-cerrar]').forEach((x) => x.addEventListener('click', () => cerrar(x.dataset.cerrar)));
    if (id === 'alojamiento') {
      p.querySelectorAll('input[name=mu-amb]').forEach((i) => i.addEventListener('change', () => {
        E.selected_environment = i.value || null; guardar(); pistas(); refrescarTuyo();
        $('#mu-ok-amb').textContent = E.selected_environment ? 'Preferencia añadida a tu resumen' : 'Preferencia quitada de tu resumen';
        vivo($('#mu-ok-amb').textContent);
      }));
      if (E.selected_environment) $('#mu-ok-amb').textContent = 'Preferencia añadida a tu resumen';
    }
    if (id === 'ruta') {
      const pintar = () => { $('#mu-esq').innerHTML = esquema(); $('#mu-base-nota').textContent = E.selected_route ? '' : 'Reparto inicial del ejemplo; todavía no has elegido una variante.'; };
      pintar();
      p.querySelectorAll('input[name=mu-rut]').forEach((i) => i.addEventListener('change', () => {
        E.selected_route = i.value; guardar(); pistas(); pintar(); refrescarTuyo();
        const t = i.value === 'more_kyoto' ? 'Una noche más en Kioto; Hakone queda fuera de esta versión. Kioto empieza el día 6. Se conservan 12 noches.' : 'Hakone se mantiene como parada intermedia. Se conservan 12 noches.';
        $('#mu-efecto').textContent = t; vivo(t);
      }));
    }
    if (id === 'preparado') p.querySelectorAll('[id^=mu-db-]').forEach((b) => b.addEventListener('click', () => { const d = $('#' + b.getAttribute('aria-controls')); const ab = d.hidden; d.hidden = !ab; b.setAttribute('aria-expanded', String(ab)); b.textContent = ab ? 'Cerrar el porqué' : 'Ver el porqué'; }));
    if (id === 'hazlo-tuyo') {
      p.querySelectorAll('[data-ir]').forEach((x) => x.addEventListener('click', () => abrir(x.dataset.ir, true)));
      const rs = $('#mu-reset'); if (rs) rs.addEventListener('click', () => { E.selected_route = null; E.selected_environment = null; guardar(); ['alojamiento', 'ruta'].forEach((m) => { const q = $('#mu-p-' + m); q.innerHTML = ''; if (!q.hidden) { q.innerHTML = PAN[m](); ligarPanel(m); } }); pistas(); refrescarTuyo(); vivo('Ejemplo restablecido. Vuelves al reparto de partida y sin preferencias.'); const b = $('#mu-reset'); if (b) b.focus(); });
      const c = $('#mu-cta'); if (c) c.addEventListener('click', () => { pistas(); });
    }
  }

  root.querySelectorAll('.mu-cab').forEach((b) => b.addEventListener('click', () => { const id = b.id.slice(5); if (b.getAttribute('aria-expanded') === 'true') cerrar(id); else abrir(id, false); }));
  pistas();
  const irHash = () => { if (location.hash === '#hazlo-tuyo' && document.getElementById('mu-root')) abrir('hazlo-tuyo', true); };
  window.removeEventListener('hashchange', window.__muHash || (() => {})); window.__muHash = irHash; window.addEventListener('hashchange', irHash);
  ctx.accion = { t: 'Ver mi resumen', url: location.pathname + '#hazlo-tuyo' };
  irHash();
}
