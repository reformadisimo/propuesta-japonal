/* Muestra interactiva «Así daríamos forma a tu viaje». Viaje de ejemplo: 12 noches, sin precios, sin reservas, sin envíos.
   Estado y continuidad en el adaptador compartido (muestra-estado.js); aquí solo se pinta y se reacciona. */
import { ctx } from './ctx.js';
import { pintarDock } from './globales.js';
import { estado, elegir, incluir, reiniciar, almacenamientoDisponible, resumenTexto, RUTAS, ENTORNO, noches } from './muestra-estado.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Tarjeta de entrada (portada y Cómo trabajamos). */
export const tarjetaMuestra = (href) => `<section class="sec" id="muestra-entrada"><div class="w"><div class="mu-entrada">
  <div><h2>Mira cómo daríamos forma a tu viaje</h2><p class="lead">Explora una ruta de ejemplo, prueba dos decisiones y descubre qué tendríamos en cuenta al prepararla contigo.</p>
  <p><a class="btn" href="${href('asi-preparamos-tu-viaje/')}">Explorar el viaje</a></p></div></div></div></section>`;

const MOD = [
  { id: 'alojamiento', n: '01', t: 'Alojamiento' },
  { id: 'ruta', n: '02', t: 'Ruta' },
  { id: 'preparado', n: '03', t: 'Preparación' },
  { id: 'hazlo-tuyo', n: '04', t: 'Tu punto de partida' },
];

const CONSEJO = {
  calm: ['Un lugar donde desconectar al final del día', 'Priorizaríamos el descanso y comprobaríamos que la ubicación permita llegar cómodamente a tus visitas. Revisaríamos también la habitación y el ruido del entorno.'],
  lively: ['Vida de barrio, cuidando también el descanso', 'Buscaríamos un entorno con opciones para salir al volver de tus visitas. Después comprobaríamos la habitación, el ruido de la calle y las conexiones con tus planes.'],
  dudoso: ['Podemos decidirlo después', 'Cuando sepamos qué te apetece visitar, compararemos ubicaciones y veremos qué ambiente encaja mejor contigo.'],
};
const REVISAR = [['Ubicación', 'Cómo conecta con tus visitas.'], ['Entorno', 'Qué te apetece encontrar al volver.'], ['Habitación', 'Cómo encaja con tus necesidades.'], ['Condiciones', 'Qué incluye y qué conviene revisar.']];

const TITULO_RUTA = { with_hakone: 'Una pausa en Hakone', more_kyoto: 'Más tiempo en Kioto' };
const CARTA = {
  with_hakone: { aporta: 'Una pausa de naturaleza entre Tokio y Kioto, con la posibilidad de valorar una experiencia de baños termales.', cambia: 'La ruta tiene cuatro bases y tres cambios de alojamiento. Kioto conserva cinco noches y habrá que organizar una parada más.' },
  more_kyoto: { aporta: 'Añades una noche para repartir visitas y ratos libres desde una misma base, sin sumar otro alojamiento al recorrido.', cambia: 'Hakone queda fuera. Kioto pasa a seis noches y el viaje queda en tres bases, con dos cambios de alojamiento.' },
};
const FRASE_RUTA = { more_kyoto: 'Kioto pasa de cinco a seis noches. El ejemplo conserva 12 noches.', with_hakone: 'Hakone se mantiene como parada. El ejemplo conserva 12 noches.' };

const FICHA = {
  with_hakone: ['Una parada en Hakone. Un cambio de ambiente dentro del viaje.', 'Te interesa mantener una noche en Hakone.', 'Añade una parada distinta entre Tokio y Kioto y un cambio de alojamiento respecto a la alternativa.', 'Qué experiencia te atrae y cómo encajarían el equipaje y las conexiones.'],
  more_kyoto: ['Una noche más en Kioto. Un cambio de alojamiento menos.', 'Te interesa dedicar una noche más a Kioto.', 'Permite repartir los planes desde una misma base y evita un cambio de alojamiento.', 'Qué visitas priorizarías y cuánto espacio libre te apetece dejar.'],
  none: ['Una ruta abierta. Dos formas de repartir el viaje.', 'Todavía no has elegido una variante.', 'El reparto que ves sirve para comparar posibilidades.', 'Valorar si prefieres una parada en Hakone o dedicar una noche más a Kioto.'],
};
const PREP = [
  ['Alojamientos que encajan con la ruta', 'Noches, ubicación y habitación, pensadas en conjunto.', 'Revisaríamos el reparto de noches y después la ubicación, la habitación, el régimen de comidas y las condiciones de cada estancia. La propuesta concretaría los alojamientos y los servicios incluidos.'],
  ['Desplazamientos con sentido', 'Conectar las etapas y revisar qué implica cada cambio.', 'Comprobaríamos las conexiones entre bases y cómo organizar el equipaje. Para tus fechas, la propuesta especificaría qué transportes y traslados se gestionan y cuáles quedan por tu cuenta.'],
  ['Experiencias que te interesan', 'Distinguir los planes libres de los que necesitan reserva.', 'Ordenaríamos tus prioridades y revisaríamos qué conviene gestionar antes. Cada experiencia propuesta indicaría qué incluye, sus condiciones y el espacio que ocupa en la ruta.'],
  ['La información para viajar', 'Saber qué está contratado y a quién acudir.', 'La propuesta detallaría los servicios y el alcance de la atención. Tras confirmar las reservas, se prepararían sus documentos e instrucciones en los formatos acordados contigo.'],
];

const COMBO = {
  'with_hakone|calm': ['Una parada distinta y un entorno tranquilo', 'Revisaríamos cómo encajan esa parada, las conexiones y el entorno del alojamiento con tus planes.', 'Concretar fechas, duración y el tipo de experiencia que te atrae en Hakone.'],
  'with_hakone|lively': ['Una parada distinta y vida de barrio', 'Combinaríamos tus prioridades de ubicación con el descanso en la habitación y la organización entre bases.', 'Concretar fechas, duración y dónde te apetece encontrar más ambiente.'],
  'more_kyoto|calm': ['Más tiempo en Kioto y un entorno tranquilo', 'Podemos repartir tus planes con una base más estable y revisar ubicaciones que encajen con tus visitas.', 'Concretar fechas, duración y tus prioridades para los días en Kioto.'],
  'more_kyoto|lively': ['Más tiempo en Kioto y vida de barrio', 'Revisaríamos el reparto de planes y las ubicaciones, cuidando también el descanso en la habitación.', 'Concretar fechas, duración y el ambiente que buscas en cada ciudad.'],
};
const PARCIAL = {
  none: ['Tu viaje sigue abierto', 'Todavía no has elegido preferencias. Puedes seguir explorando o contarnos qué te gustaría vivir en Japón.'],
  with_hakone: ['Te atrae una parada en Hakone', 'Conservaríamos esa idea como punto de partida. El ambiente del alojamiento lo podemos decidir después.'],
  more_kyoto: ['Te atrae dedicar más tiempo a Kioto', 'La idea es repartir tus planes desde una misma base durante más tiempo. El ambiente del alojamiento sigue abierto.'],
  calm: ['El descanso cuenta al elegir dónde alojarte', 'Nos llevamos tu preferencia por un entorno tranquilo. La ruta podemos decidirla cuando conozcamos tus prioridades.'],
  lively: ['Te apetece encontrar vida de barrio', 'Nos llevamos tu preferencia por un entorno animado. La ruta sigue abierta para adaptarla a tus prioridades.'],
};
const FILA_RUTA = { with_hakone: ['Una pausa en Hakone', 'Un cambio de ambiente dentro del viaje.'], more_kyoto: ['Más tiempo en Kioto', 'Un cambio de alojamiento menos.'] };
const FILA_ENT = { calm: ['Un entorno tranquilo', 'Descanso y conexiones con tus visitas.'], lively: ['Un entorno animado', 'Vida de barrio, cuidando también el descanso.'] };

export function vistaMuestra({ href, art }) {
  const html = `<div id="mu-root">
  <section class="hero"><div class="w"><div>
    <p class="ante">Japón, a tu manera</p>
    <h1>Así daríamos forma a tu viaje a Japón</h1>
    <p class="lead">Dónde dormir y cómo repartir las noches cambia la forma de vivir un viaje. Prueba dos decisiones y descubre cómo te ayudaríamos a elegir.</p>
    <p class="mu-cifra"><b>12 noches · 13 días en Japón</b><span>La duración de los vuelos internacionales se cuenta aparte.</span></p>
    <p class="mu-pasos-lin" aria-hidden="true">Alojamiento · Ruta · Preparación · Tu punto de partida</p>
    <p><a class="btn" href="#mu-decisiones" id="mu-explorar">Explorar el viaje</a></p>
    <p class="mu-etiqueta">Viaje de ejemplo. Lo adaptamos contigo.</p>
  </div><div class="hero-img">${art('temple', 'Foto de archivo: torii de Fushimi Inari, Kioto. Imagen del destino.')}</div></div></section>
  <section class="sec ancla" id="mu-decisiones"><div class="w mu-w">
    <h2 class="sr">Alojamiento, ruta, preparación y tu punto de partida</h2>
    <div class="mu-mods">${MOD.map((m) => `<article class="mu-mod" id="mu-m-${m.id}"><h3><button type="button" class="mu-cab" id="mu-b-${m.id}" aria-expanded="false" aria-controls="mu-p-${m.id}"><span class="mu-num">${m.n}</span><span class="mu-tx"><b>${m.t}</b><small id="mu-h-${m.id}"></small></span><span class="mu-ver" aria-hidden="true">Ver</span></button></h3><div class="mu-pan" id="mu-p-${m.id}" role="region" aria-labelledby="mu-b-${m.id}" hidden></div></article>`).join('')}</div>
  </div></section>
  <p id="mu-vivo" class="sr" role="status" aria-live="polite"></p></div>`;
  return { html, post: () => initMuestra(href, art) };
}

function initMuestra(href, art) {
  const E = estado(); const root = document.getElementById('mu-root'); const $ = (s, r = root) => r.querySelector(s);
  const vivo = (t) => { const v = $('#mu-vivo'); v.textContent = ''; setTimeout(() => { v.textContent = t; }, 30); };
  const sel = () => E.selection;
  const rutaVista = () => sel().route || 'with_hakone';
  const enAbierto = new Set(); let ambDuda = !!ctx.muestraAmbDuda;
  const sinMov = matchMedia('(prefers-reduced-motion: reduce)');

  const foto = (tipo, alt, pie) => `<figure class="mu-fig">${art(tipo, alt)}<figcaption>${pie}</figcaption></figure>`;

  /* ---------- 01 Alojamiento ---------- */
  const consejoHtml = () => {
    const k = sel().environment || (ambDuda ? 'dudoso' : null); const c = k ? CONSEJO[k] : null;
    return `<div class="mu-aviso-consejo" id="mu-consejo">${c ? `<p class="mu-peq mu-cap">Así orientaríamos la búsqueda</p><h5>${c[0]}</h5><p>${c[1]}</p><p class="mu-sig"><b>Después de elegir</b><br>Contigo concretaríamos la zona y el alojamiento.</p>` : ''}</div>`;
  };
  const panAloj = () => `<div class="mu-cols">${foto('tokyo', 'Foto de archivo: calle de Tokio. Imagen del destino.', 'Imagen del destino. El alojamiento lo elegiríamos contigo.')}
    <div><h4>El barrio también forma parte del viaje</h4><p>Además de la habitación, miraríamos cómo encaja la zona con tus planes, los desplazamientos y el momento de volver a descansar.</p>
    <fieldset class="mu-campo"><legend>¿Qué ambiente te apetece al volver?</legend>
      ${[['lively', 'Un entorno animado'], ['calm', 'Un entorno tranquilo'], ['', 'Todavía no lo tengo claro']].map(([v, t]) => `<label class="mu-op"><input type="radio" name="mu-amb" value="${v}" ${v ? (sel().environment === v ? 'checked' : '') : (!sel().environment && ambDuda ? 'checked' : '')}><span>${t}</span></label>`).join('')}</fieldset>
    ${consejoHtml()}
    <p class="mu-peq mu-cap">Qué revisaríamos</p><ul class="mu-rev">${REVISAR.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
    <p><button type="button" class="btn sec2" data-cerrar="alojamiento">Cerrar</button></p></div></div>`;

  /* ---------- 02 Ruta ---------- */
  let repartoAbierto = false;
  const ciudadesHtml = () => {
    const k = rutaVista(); const r = RUTAS[k];
    const titulo = sel().route ? (k === 'more_kyoto' ? 'Tu reparto con más Kioto' : 'Tu reparto con Hakone') : 'El reparto de partida';
    return `<p class="mu-frase" id="mu-frase">${sel().route ? FRASE_RUTA[k] : ''}</p>
      <h5 class="mu-rt">${titulo}</h5><div class="mu-barra" aria-hidden="true">${r.tramos.map((t) => `<i style="flex:${t[1]}"></i>`).join('')}</div>
      <ol class="mu-ciud" aria-label="Noches por ciudad">${r.tramos.map((t) => `<li><b class="mu-cn">${t[0]}</b><span class="mu-nn">${t[1]} ${t[1] === 1 ? 'noche' : 'noches'}</span></li>`).join('')}</ol>
      <p><button type="button" class="btn sec2" id="mu-rep-b" aria-expanded="${repartoAbierto}" aria-controls="mu-reparto">${repartoAbierto ? 'Ocultar el reparto día a día' : 'Ver el reparto día a día'}</button></p>
      <div id="mu-reparto" ${repartoAbierto ? '' : 'hidden'}><table class="mu-tabla"><caption class="sr">Reparto día a día</caption><thead><tr><th scope="col">Etapa</th><th scope="col">Días</th><th scope="col">Noches</th></tr></thead><tbody>${r.tramos.map((t) => `<tr><th scope="row">${t[0]}</th><td>${t[2].replace('Días ', '').replace('Día ', '').replace(' a ', '-')}</td><td>${t[1]}</td></tr>`).join('')}<tr><th scope="row">Fin de estancia</th><td>13</td><td>0</td></tr></tbody><tfoot><tr><th scope="row">Total</th><td colspan="2">${noches(r)} noches · ${r.tramos.length} bases</td></tr></tfoot></table></div>`;
  };
  const cartaHtml = (k) => { const c = CARTA[k]; return `<label class="mu-card" data-k="${k}"><input type="radio" name="mu-rut" value="${k}" ${sel().route === k ? 'checked' : ''}>
    <span class="mu-tag" aria-hidden="true"></span><span class="mu-ct"><b>${TITULO_RUTA[k]}</b>
    <span class="mu-par"><b>Qué aporta</b> ${c.aporta}</span><span class="mu-par"><b>Qué cambia</b> ${c.cambia}</span></span></label>`; };
  const panRuta = () => `<div><h4 class="mu-h4">Mantener Hakone o más tiempo en Kioto</h4><p>Dos formas de repartir un viaje de ejemplo de 12 noches.</p>
    <fieldset class="mu-campo mu-cartas"><legend class="sr">Elige cómo repartir las noches</legend><div class="mu-pareja">${cartaHtml('with_hakone')}${cartaHtml('more_kyoto')}</div></fieldset>
    <div id="mu-ciud-w">${ciudadesHtml()}</div>
    <p><button type="button" class="btn sec2" data-cerrar="ruta">Cerrar</button></p></div>`;
  const ligarReparto = (p) => { const b = p.querySelector('#mu-rep-b'); if (!b) return; b.addEventListener('click', () => {
    repartoAbierto = !repartoAbierto; const d = p.querySelector('#mu-reparto'); d.hidden = !repartoAbierto; b.setAttribute('aria-expanded', String(repartoAbierto));
    b.textContent = repartoAbierto ? 'Ocultar el reparto día a día' : 'Ver el reparto día a día';
  }); };
  const marcarCartas = (p) => p.querySelectorAll('.mu-card').forEach((c) => { const k = c.dataset.k; const el = sel().route === k; c.classList.toggle('on', el); c.classList.toggle('otra', !!sel().route && !el); c.querySelector('.mu-tag').textContent = el ? 'Opción elegida' : (sel().route ? 'Otra posibilidad' : ''); });

  /* ---------- 03 Preparación ---------- */
  const panPrep = () => { const f = FICHA[sel().route || 'none'];
    return `<div class="mu-prep"><p>Cada decisión tiene un motivo y detalles que conviene resolver. Esta ficha muestra cómo trabajaríamos sobre el ejemplo que estás explorando.</p>
    <div class="mu-ficha"><p class="mu-cap">Así se convierte una idea en un viaje</p><h4>${f[0]}</h4>
      <div class="mu-3"><div><b>La decisión</b><p>${f[1]}</p></div><div><b>Por qué puede encajar</b><p>${f[2]}</p></div><div><b>Qué revisaríamos contigo</b><p>${f[3]}</p></div></div></div>
    <div class="mu-4">${PREP.map(([t, l, d], i) => `<div class="mu-sub"><h4>${t}</h4><p>${l}</p><button type="button" class="link-btn" aria-expanded="${enAbierto.has(i)}" aria-controls="mu-d-${i}" id="mu-db-${i}">${enAbierto.has(i) ? 'Cerrar detalle' : 'Ver qué revisaríamos'}</button><p class="suave mu-det" id="mu-d-${i}" ${enAbierto.has(i) ? '' : 'hidden'}>${d}</p></div>`).join('')}</div>
    <p><button type="button" class="btn sec2" data-cerrar="preparado">Cerrar</button></p></div>`; };

  /* ---------- 04 Tu punto de partida ---------- */
  const fila = (a, b, mod) => `<li><span><b>${a}</b><small>${b}</small></span><button type="button" class="link-btn" data-ir="${mod}" aria-label="Cambiar: ${a}">Cambiar</button></li>`;
  const stripRuta = (k) => { const r = RUTAS[k]; return `<div class="mu-barra" aria-hidden="true">${r.tramos.map((t) => `<i style="flex:${t[1]}"></i>`).join('')}</div><ol class="mu-ciud mu-ciud-c" aria-label="Noches por ciudad">${r.tramos.map((t) => `<li><b class="mu-cn">${t[0]}</b><span class="mu-nn">${t[1]} ${t[1] === 1 ? 'noche' : 'noches'}</span></li>`).join('')}</ol>`; };
  const panTuyo = () => {
    const r = sel().route, a = sel().environment; const ok = almacenamientoDisponible();
    const [t, tx] = r && a ? COMBO[r + '|' + a] : (r ? PARCIAL[r] : a ? PARCIAL[a] : PARCIAL.none);
    return `<div class="mu-resu"><div class="mu-res-foto"><p class="mu-cap">Tu punto de partida</p><h4 class="mu-gran">${r || a ? 'Así empieza tu viaje' : t}</h4>
      ${foto('kyoto', 'Foto de archivo: calle de Kioto con la pagoda de Yasaka. Imagen del destino.', 'Imagen del destino. No identifica un alojamiento ni una reserva.')}
      <p class="mu-meta"><b>12 noches · 13 días en Japón</b><br>Viaje de ejemplo. Lo adaptamos contigo.<br><span class="suave">Tu viaje puede tener otra duración.</span></p>
      <p><button type="button" class="link-btn" id="mu-reset">Empezar de nuevo</button></p></div>
      <div class="mu-res-cuerpo"><p class="mu-gran2">${r || a ? t : ''}</p><p>${tx}</p>
      ${r ? stripRuta(r) : ''}
      <ul class="mu-lista">${r ? fila(FILA_RUTA[r][0], FILA_RUTA[r][1], 'ruta') : ''}${a ? fila(FILA_ENT[a][0], FILA_ENT[a][1], 'alojamiento') : ''}</ul>
      <p class="mu-por"><b>Por concretar:</b> fechas, duración y prioridades.</p>
      ${ok ? '' : '<p class="mu-aviso" role="note"><b>Llévate este punto de partida</b><br>No hemos podido guardar el resumen para la siguiente página. Puedes copiarlo y continuar.</p>'}
      <p class="mu-acc"><a class="btn mu-cta-pag" id="mu-cta" href="${href('disenad-vuestro-viaje/')}">Preparar mi viaje con Japonal</a>${ok ? '' : '<button type="button" class="btn sec2" id="mu-copiar-m">Copiar el resumen</button>'}<button type="button" class="btn sec2" data-cerrar="hazlo-tuyo">Cerrar</button></p>
      <p class="mu-ok" id="mu-ok-res" role="status" aria-live="polite"></p></div></div>`;
  };

  const PAN = { alojamiento: panAloj, ruta: panRuta, preparado: panPrep, 'hazlo-tuyo': panTuyo };

  const pistas = () => {
    const s = sel();
    $('#mu-h-alojamiento').textContent = s.environment ? CONSEJO[s.environment][0] : 'El barrio también forma parte del viaje';
    $('#mu-h-ruta').textContent = s.route ? TITULO_RUTA[s.route] : 'Mantener Hakone o más tiempo en Kioto';
    $('#mu-h-preparado').textContent = 'Cada decisión tiene un motivo y detalles que conviene resolver';
    $('#mu-h-hazlo-tuyo').textContent = s.route && s.environment ? COMBO[s.route + '|' + s.environment][0] : (s.route ? PARCIAL[s.route][0] : s.environment ? PARCIAL[s.environment][0] : PARCIAL.none[0]);
  };

  const urlResumen = location.pathname + '#hazlo-tuyo';
  /* Una sola acción principal: el dock existente. Con el resumen abierto, su botón es «Preparar mi viaje con Japonal». */
  const actualizarAccion = () => {
    const ab = !$('#mu-p-hazlo-tuyo').hidden;
    ctx.accion = ab ? { t: 'Preparar mi viaje con Japonal', h: 'disenad-vuestro-viaje/', incluye: true } : { t: 'Ver mi resumen', url: urlResumen };
    pintarDock();
  };
  const abrir = (id, foco) => {
    const b = $('#mu-b-' + id), p = $('#mu-p-' + id); if (!b) return;
    if (!p.innerHTML.trim() || id === 'hazlo-tuyo' || id === 'preparado') { p.innerHTML = PAN[id](); ligarPanel(id); }
    p.hidden = false; b.setAttribute('aria-expanded', 'true'); b.querySelector('.mu-ver').textContent = 'Cerrar';
    if (foco) { b.scrollIntoView({ block: 'start', behavior: sinMov.matches ? 'auto' : 'smooth' }); b.focus({ preventScroll: true }); }
    if (id === 'hazlo-tuyo') actualizarAccion();
  };
  const cerrar = (id) => {
    const b = $('#mu-b-' + id), p = $('#mu-p-' + id); const dentro = p.contains(document.activeElement);
    p.hidden = true; b.setAttribute('aria-expanded', 'false'); b.querySelector('.mu-ver').textContent = 'Ver'; if (dentro) b.focus({ preventScroll: true });
    if (id === 'hazlo-tuyo') actualizarAccion();
  };
  const refrescar = () => ['preparado', 'hazlo-tuyo'].forEach((m) => { const p = $('#mu-p-' + m); if (!p.hidden && !p.contains(document.activeElement)) { p.innerHTML = PAN[m](); ligarPanel(m); } });

  function ligarPanel(id) {
    const p = $('#mu-p-' + id);
    p.querySelectorAll('[data-cerrar]').forEach((x) => x.addEventListener('click', () => cerrar(x.dataset.cerrar)));
    if (id === 'alojamiento') p.querySelectorAll('input[name=mu-amb]').forEach((i) => i.addEventListener('change', () => {
      elegir('environment', i.value); ambDuda = !i.value; ctx.muestraAmbDuda = ambDuda; pistas();
      $('#mu-consejo').outerHTML = consejoHtml(); refrescar();
      const k = i.value || 'dudoso'; vivo('Consejo actualizado. ' + CONSEJO[k][0] + '.');
    }));
    if (id === 'ruta') {
      marcarCartas(p); ligarReparto(p);
      p.querySelectorAll('input[name=mu-rut]').forEach((i) => i.addEventListener('change', () => {
        elegir('route', i.value); pistas(); marcarCartas(p); $('#mu-ciud-w').innerHTML = ciudadesHtml(); ligarReparto(p); refrescar(); vivo(FRASE_RUTA[i.value]);
      }));
    }
    if (id === 'preparado') p.querySelectorAll('[id^=mu-db-]').forEach((b) => b.addEventListener('click', () => {
      const i = +b.id.slice(6); const d = $('#' + b.getAttribute('aria-controls')); const ab = d.hidden; d.hidden = !ab; b.setAttribute('aria-expanded', String(ab));
      b.textContent = ab ? 'Cerrar detalle' : 'Ver qué revisaríamos'; if (ab) enAbierto.add(i); else enAbierto.delete(i);
    }));
    if (id === 'hazlo-tuyo') {
      p.querySelectorAll('[data-ir]').forEach((x) => x.addEventListener('click', () => abrir(x.dataset.ir, true)));
      const rs = $('#mu-reset'); if (rs) rs.addEventListener('click', () => {
        reiniciar(); ambDuda = false; ctx.muestraAmbDuda = false;
        ['alojamiento', 'ruta'].forEach((m) => { const q = $('#mu-p-' + m); q.innerHTML = ''; if (!q.hidden) { q.innerHTML = PAN[m](); ligarPanel(m); } });
        pistas(); refrescar(); const ok = $('#mu-ok-res'); const t = 'Puedes explorar de nuevo. Hemos quitado las preferencias de este ejemplo.'; if (ok) ok.textContent = t; vivo(t); const b = $('#mu-reset'); if (b) b.focus();
      });
      const cm = $('#mu-copiar-m'); if (cm) cm.addEventListener('click', async () => {
        const t = resumenTexto(sel()); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (_) { /* sin portapapeles */ }
        $('#mu-ok-res').textContent = ok ? 'Resumen copiado.' : 'No se ha podido copiar. ' + t;
      });
      /* El CTA guarda una copia explícita de la selección (included) antes de navegar; sin elecciones queda idle. */
      const c = $('#mu-cta'); if (c) c.addEventListener('click', () => { incluir(); });
    }
  }

  root.querySelectorAll('.mu-cab').forEach((b) => b.addEventListener('click', () => { const id = b.id.slice(5); if (b.getAttribute('aria-expanded') === 'true') cerrar(id); else abrir(id, false); }));
  /* Una foto que falla no bloquea las decisiones. */
  root.addEventListener('error', (e) => { const im = e.target; if (!im || im.tagName !== 'IMG') return; const f = im.closest('figure'); if (f) { const c = f.querySelector('figcaption'); if (c) c.textContent = 'Puedes seguir explorando las decisiones aunque esta imagen no esté disponible.'; } im.style.display = 'none'; }, true);
  pistas();
  /* «Explorar el viaje»: abre alojamiento, muestra su pregunta bajo la cabecera y deja el foco en el bloque. No toca la selección. */
  const explorar = () => {
    abrir('alojamiento', false);
    const fs = $('#mu-p-alojamiento .mu-campo'); if (!fs) return;
    fs.scrollIntoView({ block: 'start', behavior: sinMov.matches ? 'auto' : 'smooth' });
    const r = fs.querySelector('input:checked') || fs.querySelector('input'); if (r) r.focus({ preventScroll: true });
    vivo('Alojamiento abierto. ¿Qué ambiente te apetece al volver?');
  };
  const ex = $('#mu-explorar'); if (ex) ex.addEventListener('click', (e) => { e.preventDefault(); explorar(); });
  const irHash = () => {
    if (!document.getElementById('mu-root')) return;
    if (location.hash === '#hazlo-tuyo') abrir('hazlo-tuyo', true);
    else if (location.hash === '#mu-decisiones') explorar();
  };
  window.removeEventListener('hashchange', window.__muHash || (() => {})); window.__muHash = irHash; window.addEventListener('hashchange', irHash);
  document.removeEventListener('click', window.__muDock || (() => {}));
  window.__muDock = (e) => { const d = e.target.closest && e.target.closest('.dk-main'); if (d && ctx.accion && ctx.accion.incluye) incluir(); };
  document.addEventListener('click', window.__muDock);
  ctx.accion = { t: 'Ver mi resumen', url: urlResumen };
  irHash();
}
