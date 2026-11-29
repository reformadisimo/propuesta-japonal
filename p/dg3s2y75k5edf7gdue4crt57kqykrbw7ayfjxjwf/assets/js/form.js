import { RUTAS, FAQ_SOLICITUD, OPCIONES_CONFIGURADOR } from './data.js';
import { art, icono } from './art.js';
import { esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';

/* Los datos personales viven solo en esta variable (memoria). Nunca van a la URL, a localStorage, a sessionStorage ni al registro. */
const VACIO = () => ({ tipo: '', adultos: 2, menores: 0, edades: '', fechas: '', salida: '', regreso: '', mes: '', anio: '', duracion: '', ciudad: '', vuelos: '', intereses: [], presupuesto: '', incluyeVuelos: '', notas: '', nombre: '', correo: '', canal: '', telefono: '', momento: '', privacidad: false, ruta: '' });
export let brief = VACIO();
const S = { paso: 1, fase: 'form', volver: false, simError: false, errores: {}, conocidos: {}, hecho: false, preparando: false };
export function resetBrief() { brief = VACIO(); Object.assign(S, { paso: 1, fase: 'form', volver: false, simError: false, errores: {}, conocidos: {}, preparando: false }); ctx.conf = {}; }

const TITULO_PASO = ['Tu idea', 'Fechas y duración', 'Preferencias', 'Contacto y resumen'];
const L = {
  tipo: { primera: 'Primera vez en Japón', luna: 'Luna de miel', familia: 'Viaje en familia', otro: 'Otro viaje a Japón' },
  fechas: { concretas: 'Tengo fechas concretas', mes: 'Tengo un mes aproximado', nolose: 'Aún no lo sé' },
  duracion: { 10: '10 días', 12: '12 días', 15: '15 días', mas15: 'Más de 15 días', decidir: 'Por decidir' },
  vuelos: { no: 'No', si: 'Sí', valorando: 'Aún lo estoy valorando' },
  int: { cultura: 'Cultura y templos', gastro: 'Gastronomía', natura: 'Naturaleza', anime: 'Anime y videojuegos', relax: 'Relax', explorando: 'Todavía estoy explorando' },
  pres: { lt3000: 'Menos de 3.000 €', '3-4': '3.000-4.000 €', '4-5': '4.000-5.000 €', gt5: 'Más de 5.000 €', orienten: 'Prefiero que me orientéis' },
  inc: { si: 'Sí', no: 'No', decidir: 'Por decidir' },
  canal: { correo: 'Correo electrónico', telefono: 'Teléfono', whatsapp: 'WhatsApp' },
};
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const idsRuta = () => [...RUTAS.map((r) => r.id), 'conf-b'];
const nombreRuta = (id) => id === 'conf-b' ? OPCIONES_CONFIGURADOR.B.titulo + ' (variante conceptual, pendiente de validar)' : (RUTAS.find((r) => r.id === id) || {}).titulo || '';

export function vistaSolicitud() {
  return `
  <section class="sec" style="padding-top:28px"><div class="w">
    <p style="margin:0 0 16px"><a class="enlace" href="${href('japon-viajes/')}">← Volver a las rutas</a></p>
    <div class="form-grid"><div>
      <p class="ante">Tu viaje empieza aquí</p><h1>Empecemos por lo que te ilusiona.</h1>
      <p class="lead">Cuéntanos lo esencial. Le damos forma juntos. No hace falta tenerlo todo decidido.</p>
      <ol class="prog" id="prog" aria-label="Progreso de la solicitud"></ol>
      <div id="bn-ruta"></div>
      <div class="aviso-demo" role="note"><strong>Vista de demostración.</strong> No se envía información. <button type="button" class="link-btn" id="ejemplo">Rellenar con datos de ejemplo</button>
        <label style="display:block;margin-top:6px"><input type="checkbox" id="simerr"> Simular un fallo en el siguiente intento de preparar el resumen</label></div>
      <div class="panel" id="panel-form"><div class="resumen-err" id="resumen-err" role="alert" tabindex="-1" hidden>Revisa los campos marcados</div>
        <form id="solicitud" novalidate><div id="paso"></div><div class="nav-form" id="navform"></div></form>
        <p id="estado" role="status" aria-live="polite" style="margin:14px 0 0;font-weight:700"></p></div>
      <div id="cierre" hidden></div>
    </div>
    <aside class="lateral" aria-label="Qué esperar"><h2 style="font-size:22px">Tu viaje empieza aquí</h2><div class="img">${art('garden', 'Ilustración de ejemplo: jardín japonés con linterna de piedra')}</div>
      <ul><li>${icono('pin')}Una ruta a tu medida</li><li>${icono('chat')}Apoyo en español</li><li>${icono('cal')}Sin reservar en este paso</li></ul></aside></div>
    <div style="max-width:860px;margin-top:40px"><h2>Dudas sobre la solicitud</h2><div class="acc" id="acc-sol">${FAQ_SOLICITUD.map(([q, a], i) => `<h3><button type="button" aria-expanded="false" aria-controls="fs-${i}" id="fs-b${i}">${esc(q)}${icono('chevron')}</button></h3><div class="pan" id="fs-${i}" role="region" aria-labelledby="fs-b${i}" hidden><p>${esc(a)}</p></div>`).join('')}</div>
    <p class="peq suave">Esta solicitud no confirma una reserva. Si tu itinerario requiere un diseño especial, te explicaremos las condiciones antes de empezar.</p></div>
  </div></section>`;
}

/* ---- Pasos ---- */
const radio = (name, val, txt, checked) => `<label class="opt"><input type="radio" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span class="caja">${txt}</span></label>`;
const check = (name, val, txt, checked) => `<label class="opt chk"><input type="checkbox" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span class="caja">${txt}</span></label>`;
const err = (f) => `<p class="err" id="e-${f}" hidden></p>`;
const stepper = (f, v, etq, min) => `<div class="stepper"><button type="button" data-st="${f}" data-d="-1" aria-label="Quitar: ${etq}" ${v <= min ? 'aria-disabled="true"' : ''}>${icono('menos')}</button><output id="v-${f}" aria-live="polite" aria-label="${etq}">${v}</output><button type="button" data-st="${f}" data-d="1" aria-label="Añadir: ${etq}">${icono('mas')}</button></div>`;
const conocido = (k) => S.conocidos[k] ? `<p class="ayuda-t">Lo has elegido en el configurador. Puedes cambiarlo.</p>` : '';

function paso1() {
  const b = brief;
  return `<fieldset class="campo" aria-describedby="a-tipo e-tipo"><legend>¿Cómo será tu viaje?</legend><p class="ayuda-t" id="a-tipo">Elige lo que mejor lo describe. Después podrás añadir los detalles.</p>
    <div class="opts">${Object.entries(L.tipo).map(([v, t]) => radio('tipo', v, t, b.tipo === v)).join('')}</div>${err('tipo')}</fieldset>
  <div class="campo"><span class="lbl" id="l-adultos">Personas adultas</span>${conocido('adultos')}${stepper('adultos', b.adultos, 'personas adultas', 1)}${err('adultos')}</div>
  <div class="campo"><span class="lbl" id="l-menores">Menores de edad <span class="suave" style="font-weight:400">(opcional)</span></span>${stepper('menores', b.menores, 'menores de edad', 0)}</div>
  <div class="campo" id="c-edades" ${b.menores > 0 ? '' : 'hidden'}><label for="edades">Edades durante el viaje <span class="suave" style="font-weight:400">(opcional)</span></label><input type="text" id="edades" name="edades" value="${esc(b.edades)}" placeholder="Por ejemplo: 6 y 10 años" autocomplete="off"></div>`;
}
function paso2() {
  const b = brief; const anios = [2026, 2027, 2028];
  return `<fieldset class="campo" aria-describedby="e-fechas"><legend>¿Cuándo te gustaría ir?</legend><p class="ayuda-t">Las fechas aproximadas también sirven para empezar.</p>
    <div class="opts">${Object.entries(L.fechas).map(([v, t]) => radio('fechas', v, t, b.fechas === v)).join('')}</div>${err('fechas')}</fieldset>
  <div id="c-concretas" ${b.fechas === 'concretas' ? '' : 'hidden'}><div class="campo"><label for="salida">Fecha de salida</label><input type="date" id="salida" name="salida" value="${esc(b.salida)}" aria-describedby="e-salida">${err('salida')}</div>
    <div class="campo"><label for="regreso">Fecha de regreso</label><input type="date" id="regreso" name="regreso" value="${esc(b.regreso)}" aria-describedby="e-regreso">${err('regreso')}</div></div>
  <div id="c-mes" ${b.fechas === 'mes' ? '' : 'hidden'}><div class="campo"><label for="mes">Mes aproximado</label><select id="mes" name="mes" aria-describedby="e-mes"><option value="">Elige un mes</option>${MESES.map((m, i) => `<option value="${i + 1}" ${b.mes == i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select>${err('mes')}</div>
    <div class="campo"><label for="anio">Año</label><select id="anio" name="anio" aria-describedby="e-anio"><option value="">Elige un año</option>${anios.map((a) => `<option value="${a}" ${b.anio == a ? 'selected' : ''}>${a}</option>`).join('')}</select>${err('anio')}</div></div>
  <fieldset class="campo" aria-describedby="a-dur e-duracion"><legend>Duración aproximada</legend><p class="ayuda-t" id="a-dur">Cuenta también los días de vuelo.</p>${conocido('duracion')}
    <div class="opts">${Object.entries(L.duracion).map(([v, t]) => radio('duracion', v, t, b.duracion === v)).join('')}</div>${err('duracion')}</fieldset>
  <div class="campo"><label for="ciudad">Ciudad de salida <span class="suave" style="font-weight:400">(opcional)</span></label><input type="text" id="ciudad" name="ciudad" value="${esc(b.ciudad)}" placeholder="Desde dónde te gustaría volar" autocomplete="off"></div>
  <fieldset class="campo" aria-describedby="e-vuelos"><legend>¿Ya tienes vuelos?</legend><div class="opts">${Object.entries(L.vuelos).map(([v, t]) => radio('vuelos', v, t, b.vuelos === v)).join('')}</div>${err('vuelos')}</fieldset>`;
}
function paso3() {
  const b = brief;
  return `<fieldset class="campo"><legend>Lo que te apetece vivir <span class="suave" style="font-weight:400">(opcional)</span></legend><p class="ayuda-t">Puedes seleccionar varias ideas o dejar que te orientemos.</p>${conocido('intereses')}
    <div class="opts">${Object.entries(L.int).map(([v, t]) => check('intereses', v, t, b.intereses.includes(v))).join('')}</div></fieldset>
  <fieldset class="campo" aria-describedby="a-pres e-presupuesto"><legend>Presupuesto orientativo por persona</legend><p class="ayuda-t" id="a-pres">Es una orientación para preparar la conversación.</p>
    <div class="opts">${Object.entries(L.pres).map(([v, t]) => radio('presupuesto', v, t, b.presupuesto === v)).join('')}</div>${err('presupuesto')}
    <p class="aviso-demo" id="nota-bajo" role="note" ${b.presupuesto === 'lt3000' ? '' : 'hidden'}>Las rutas publicadas parten de 3.000 € por persona, con vuelos. Te orientamos sobre opciones posibles, sin simular una oferta disponible.</p></fieldset>
  <fieldset class="campo" aria-describedby="e-incluyeVuelos"><legend>En esa cantidad, ¿incluyes los vuelos?</legend><div class="opts">${Object.entries(L.inc).map(([v, t]) => radio('incluyeVuelos', v, t, b.incluyeVuelos === v)).join('')}</div>${err('incluyeVuelos')}</fieldset>
  <div class="campo"><label for="notas">¿Algo que debamos tener en cuenta? <span class="suave" style="font-weight:400">(opcional)</span></label><p class="ayuda-t" id="a-notas">Lugares que te ilusionan, ritmo de viaje o cualquier detalle que quieras compartir. No escribas datos médicos detallados.</p><textarea id="notas" name="notas" aria-describedby="a-notas" maxlength="1000">${esc(b.notas)}</textarea></div>`;
}
const filaResu = (t, items, paso) => `<div class="g"><h4>${t}<button type="button" class="link-btn" data-edit="${paso}" aria-label="Editar: ${t}">Editar</button></h4><dl>${items.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`;
const vv = (x) => x ? esc(x) : '<span class="suave" style="font-weight:400">Sin indicar</span>';
function resumenHtml() {
  const b = brief; const fechas = b.fechas === 'concretas' ? `${esc(b.salida)} a ${esc(b.regreso)}` : b.fechas === 'mes' ? `${MESES[b.mes - 1] || ''} de ${esc(b.anio)}` : b.fechas === 'nolose' ? 'Aún no lo sé' : '';
  return `<div class="resu">
    ${filaResu('Tu viaje', [['Tipo', vv(L.tipo[b.tipo])], ['Personas', `${b.adultos} adulta${b.adultos > 1 ? 's' : ''}${b.menores ? ` y ${b.menores} menor${b.menores > 1 ? 'es' : ''}` : ''}`], ['Ruta', vv(nombreRuta(b.ruta))]], 1)}
    ${filaResu('Fechas y duración', [['Fechas', vv(fechas)], ['Duración', vv(L.duracion[b.duracion])], ['Vuelos', vv(L.vuelos[b.vuelos])]], 2)}
    ${filaResu('Preferencias', [['Intereses', b.intereses.length ? b.intereses.map((i) => L.int[i]).join(', ') : vv('')], ['Presupuesto', vv(L.pres[b.presupuesto])], ['Incluye vuelos', vv(L.inc[b.incluyeVuelos])]], 3)}</div>`;
}
function paso4() {
  const b = brief; const tel = b.canal === 'telefono' || b.canal === 'whatsapp';
  return `<h3 style="font-size:20px">Revisa tu idea</h3>${resumenHtml()}
  <div class="campo"><label for="nombre">Nombre</label><input type="text" id="nombre" name="nombre" value="${esc(b.nombre)}" autocomplete="name" aria-describedby="e-nombre">${err('nombre')}</div>
  <div class="campo"><label for="correo">Correo electrónico</label><input type="email" id="correo" name="correo" value="${esc(b.correo)}" autocomplete="email" inputmode="email" aria-describedby="e-correo">${err('correo')}</div>
  <fieldset class="campo" aria-describedby="e-canal"><legend>Canal preferido</legend><div class="opts">${Object.entries(L.canal).map(([v, t]) => radio('canal', v, t, b.canal === v)).join('')}</div>${err('canal')}</fieldset>
  <div class="campo"><label for="telefono">Teléfono con prefijo <span class="suave" style="font-weight:400" id="tel-op">${tel ? '' : '(opcional)'}</span></label><p class="ayuda-t" id="a-tel">Necesario si eliges teléfono o WhatsApp.</p><input type="tel" id="telefono" name="telefono" value="${esc(b.telefono)}" autocomplete="tel" inputmode="tel" placeholder="+34 600 000 000" aria-describedby="a-tel e-telefono">${err('telefono')}</div>
  <div class="campo"><label for="momento">País, zona horaria o momento que te viene bien <span class="suave" style="font-weight:400">(opcional)</span></label><input type="text" id="momento" name="momento" value="${esc(b.momento)}" autocomplete="off"></div>
  <div class="campo"><label class="opt chk" style="display:block"><input type="checkbox" name="privacidad" ${b.privacidad ? 'checked' : ''} aria-describedby="e-privacidad"><span class="caja" style="font-weight:600">He leído la <a href="${href('privacidad/')}" target="_blank" rel="noopener">política de privacidad</a><span class="sr"> (se abre en otra pestaña)</span></span></label>${err('privacidad')}<p class="ayuda-t" style="margin-top:6px">El texto y el tratamiento se revisan antes de producción.</p></div>
  <p class="peq suave">Esta solicitud no confirma una reserva.</p>`;
}
const PASOS = [paso1, paso2, paso3, paso4];

/* ---- Validación ---- */
const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
const telOk = (s) => /^(\+|00)\s?\d[\d\s().-]{6,18}\d$/.test(s.trim());
function validar(p) {
  const b = brief, e = [];
  if (p === 1) { if (!b.tipo) e.push(['tipo', 'Elige el tipo de viaje que más se acerque a tu idea']); if (!(b.adultos >= 1)) e.push(['adultos', 'Indica cuántas personas adultas viajaréis']); }
  if (p === 2) {
    if (!b.fechas) e.push(['fechas', 'Indica cuándo te gustaría ir']);
    if (b.fechas === 'concretas') { if (!b.salida) e.push(['salida', 'Indica la fecha de salida']); if (!b.regreso) e.push(['regreso', 'Indica la fecha de regreso']); else if (b.salida && b.regreso <= b.salida) e.push(['regreso', 'La fecha de regreso debe ser posterior a la de salida']); }
    if (b.fechas === 'mes') { if (!b.mes) e.push(['mes', 'Indica el mes aproximado']); if (!b.anio) e.push(['anio', 'Indica el año']); }
    if (!b.duracion) e.push(['duracion', 'Elige una duración aproximada']);
    if (!b.vuelos) e.push(['vuelos', 'Indica si ya tienes vuelos']);
  }
  if (p === 3) { if (!b.presupuesto) e.push(['presupuesto', 'Elige un tramo orientativo']); if (!b.incluyeVuelos) e.push(['incluyeVuelos', 'Indica si incluyes los vuelos en esa cantidad']); }
  if (p === 4) {
    if (!b.nombre.trim()) e.push(['nombre', 'Escribe tu nombre']);
    if (!emailOk(b.correo)) e.push(['correo', 'Escribe un correo electrónico válido']);
    if (!b.canal) e.push(['canal', 'Elige cómo prefieres que te contactemos']);
    if ((b.canal === 'telefono' || b.canal === 'whatsapp') && !telOk(b.telefono)) e.push(['telefono', 'Añade un número con prefijo para este canal de contacto']);
    if (!b.privacidad) e.push(['privacidad', 'Confirma que has leído la política de privacidad']);
  }
  return e;
}
function pintarErrores(lista) {
  $$('.err').forEach((x) => { x.hidden = true; x.textContent = ''; }); $$('[aria-invalid]').forEach((x) => x.removeAttribute('aria-invalid'));
  lista.forEach(([f, m]) => { const p = $('#e-' + f); if (p) { p.textContent = m; p.hidden = false; } $$(`[name="${f}"]`).forEach((i) => i.setAttribute('aria-invalid', 'true')); });
  const r = $('#resumen-err'); r.hidden = !lista.length;
  if (lista.length) { const [f] = lista[0]; const el = $(`[name="${f}"]`) || $('#paso input'); r.focus(); setTimeout(() => el && el.focus(), 0); }
}

/* ---- Pintado ---- */
function pintarProgreso() {
  $('#prog').innerHTML = TITULO_PASO.map((t, i) => `<li ${S.paso === i + 1 ? 'aria-current="step"' : ''} class="${S.paso > i + 1 ? 'hecho' : ''}"><span class="n">${S.paso > i + 1 ? '✓' : i + 1}</span><span>${t}</span></li>`).join('');
}
function pintarRuta() {
  const b = $('#bn-ruta'); if (!b) return;
  if (!brief.ruta && !S.mostrarSelector) { b.innerHTML = `<p class="peq" style="margin:0 0 14px">No hace falta tener una ruta para empezar. <button type="button" class="link-btn" id="elegir-ruta">Elegir una ruta</button></p>`; return; }
  b.innerHTML = `<div class="banner-ruta"><span>${brief.ruta ? `Ruta elegida: <b>${esc(nombreRuta(brief.ruta))}</b>` : 'Elige una ruta de partida'}</span><span><label class="sr" for="cambia-ruta">Cambiar la ruta elegida</label><select id="cambia-ruta" style="min-height:44px"><option value="">Sin ruta elegida</option>${idsRuta().map((id) => `<option value="${id}" ${brief.ruta === id ? 'selected' : ''}>${esc(nombreRuta(id))}</option>`).join('')}</select></span></div>`;
}
function pintarPaso(foco) {
  pintarProgreso(); pintarRuta();
  $('#paso').innerHTML = `<h2 id="paso-h" tabindex="-1" style="font-size:26px"><span class="ante" style="display:block;margin-bottom:6px">Paso ${S.paso} de 4 · ${TITULO_PASO[S.paso - 1]}</span>${['¿Cómo imaginas este viaje?', '¿Cuándo te gustaría ir?', '¿Qué no te quieres perder?', '¿Cómo seguimos contigo?'][S.paso - 1]}</h2>${PASOS[S.paso - 1]()}`;
  const volver = S.volver && S.paso < 4;
  $('#navform').innerHTML = `${S.paso > 1 ? '<button type="button" class="btn sec2" id="atras">Atrás</button>' : '<span></span>'}<button type="submit" class="btn" id="siguiente">${S.paso === 4 ? 'Ver resumen de demostración' : volver ? 'Volver al resumen' : 'Continuar'}</button>`;
  pintarErrores([]); $('#estado').textContent = foco ? `Paso ${S.paso} de 4 · ${TITULO_PASO[S.paso - 1]}` : '';
  if (foco) $('#paso-h').focus({ preventScroll: false });
}
function actualizarCondicionales() {
  const b = brief; const set = (id, v) => { const e = $(id); if (e) e.hidden = !v; };
  set('#c-edades', b.menores > 0); set('#c-concretas', b.fechas === 'concretas'); set('#c-mes', b.fechas === 'mes'); set('#nota-bajo', b.presupuesto === 'lt3000');
  const t = $('#tel-op'); if (t) t.textContent = (b.canal === 'telefono' || b.canal === 'whatsapp') ? '' : '(opcional)';
}

function preparar() {
  if (S.preparando) return; /* evita doble activación */
  for (let p = 1; p <= 3; p++) { const e = validar(p); if (e.length) { S.paso = p; pintarPaso(false); pintarErrores(e); return; } }
  S.preparando = true; S.fase = 'preparando';
  const btn = $('#siguiente'); btn.disabled = true; btn.setAttribute('aria-disabled', 'true'); $('#estado').textContent = 'Preparando tu resumen…';
  setTimeout(() => {
    S.preparando = false;
    if (S.simError) { S.simError = false; $('#simerr').checked = false; S.fase = 'error'; btn.disabled = false; btn.removeAttribute('aria-disabled'); $('#estado').innerHTML = `<span class="err" style="display:block">No se ha podido preparar el resumen. Inténtalo de nuevo.</span><button type="button" class="btn sec2" id="reintentar" style="margin-top:8px">Reintentar</button>`; $('#reintentar').focus(); return; }
    S.fase = 'cierre'; log('brief_demo_completed', { tipo: brief.tipo, ruta: brief.ruta || 'ninguna' }); pintarCierre();
  }, 900);
}
function pintarCierre() {
  $('#panel-form').hidden = true; $('#prog').hidden = true; const c = $('#cierre'); c.hidden = false;
  c.innerHTML = `<div class="cierre"><h2 id="cierre-h" tabindex="-1">Simulación completada. No se ha enviado ninguna solicitud.</h2><p style="margin:0">Así quedaría el resumen de tu idea. Esta solicitud no confirma una reserva, y la demo no conecta con ningún sistema.</p></div>
  <div class="panel"><h3>Resumen de demostración</h3>${resumenHtml().replace(/<button[^>]*data-edit[^>]*>.*?<\/button>/g, '')}</div>
  <div class="acciones" style="margin-top:20px"><a class="btn" href="${href('japon-viajes/')}">Volver a explorar Japón</a><a class="btn sec2" href="${href('como-trabajamos/')}">Conocer cómo trabajamos</a><button type="button" class="btn sec2" id="reiniciar">Reiniciar demostración</button></div>`;
  $('#cierre-h').focus();
}

function rellenarEjemplo() {
  Object.assign(brief, { tipo: 'luna', adultos: 2, menores: 0, edades: '', fechas: 'mes', mes: 4, anio: 2027, duracion: '15', ciudad: 'Madrid', vuelos: 'valorando', intereses: ['cultura', 'gastro'], presupuesto: '3-4', incluyeVuelos: 'si', notas: '', nombre: 'Persona de ejemplo', correo: 'ejemplo@example.com', canal: 'correo', telefono: '', momento: '', privacidad: true });
  S.paso = 1; S.volver = false; pintarPaso(true); $('#estado').textContent = 'Datos de ejemplo cargados. Solo en memoria.';
}

export function initForm() {
  const q = new URLSearchParams(location.search); const r = q.get('ruta'); if (r && idsRuta().includes(r)) brief.ruta = r;
  if (ctx.conf && ctx.conf.dur !== undefined && !ctx.confAplicado) {
    const c = ctx.conf; ctx.confAplicado = true;
    if (['10', '12', '15'].includes(c.dur)) { brief.duracion = c.dur; S.conocidos.duracion = true; }
    if (c.con === 'pareja') { brief.adultos = 2; S.conocidos.adultos = true; } else if (c.con === 'solo') { brief.adultos = 1; S.conocidos.adultos = true; }
    const m = { cultura: 'cultura', gastronomia: 'gastro', naturaleza: 'natura', anime: 'anime', relax: 'relax', nose: 'explorando' };
    if (c.int && c.int.length) { brief.intereses = c.int.map((x) => m[x]).filter(Boolean); S.conocidos.intereses = true; }
  }
  if (S.fase === 'cierre') { pintarProgreso(); pintarCierre(); } else pintarPaso(false);
  const f = $('#solicitud');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); if (S.preparando) return;
    const er = validar(S.paso); if (er.length) { pintarErrores(er); return; }
    log('brief_step_completed', { paso: S.paso });
    if (S.paso === 4) { preparar(); return; }
    if (S.volver) { S.paso = 4; S.volver = false; } else S.paso++;
    pintarPaso(true);
  });
  f.addEventListener('input', (e) => {
    const t = e.target; if (!t.name) return; const n = t.name;
    if (t.type === 'checkbox' && n === 'intereses') { const set = new Set(brief.intereses); t.checked ? set.add(t.value) : set.delete(t.value); brief.intereses = Object.keys(L.int).filter((k) => set.has(k)); }
    else if (t.type === 'checkbox') brief[n] = t.checked; else if (t.type === 'radio') { if (t.checked) brief[n] = t.value; } else if (n in brief) brief[n] = t.type === 'number' ? Number(t.value) : t.value;
    const p = $('#e-' + n); if (p && !p.hidden) { p.hidden = true; $$(`[name="${n}"]`).forEach((i) => i.removeAttribute('aria-invalid')); }
    actualizarCondicionales();
  });
  f.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') { brief[e.target.name] = e.target.value; } });
  f.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.st) { const k = b.dataset.st, d = Number(b.dataset.d), min = k === 'adultos' ? 1 : 0; brief[k] = Math.min(20, Math.max(min, brief[k] + d)); $('#v-' + k).textContent = brief[k]; $$(`[data-st="${k}"][data-d="-1"]`).forEach((x) => (brief[k] <= min ? x.setAttribute('aria-disabled', 'true') : x.removeAttribute('aria-disabled'))); actualizarCondicionales(); return; }
    if (b.id === 'atras') { S.paso--; S.volver = false; pintarPaso(true); }
    if (b.dataset.edit) { S.volver = true; S.paso = Number(b.dataset.edit); pintarPaso(true); }
  });
  $('#estado').addEventListener('click', (e) => { if (e.target.id === 'reintentar') preparar(); });
  $('#bn-ruta').addEventListener('click', (e) => { if (e.target.id === 'elegir-ruta') { S.mostrarSelector = true; pintarRuta(); $('#cambia-ruta').focus(); } });
  $('#bn-ruta').addEventListener('change', (e) => { if (e.target.id === 'cambia-ruta') { brief.ruta = e.target.value; const u = href('disenad-vuestro-viaje/') + (brief.ruta ? '?ruta=' + brief.ruta : ''); history.replaceState(history.state, '', u); pintarRuta(); $('#cambia-ruta').focus(); if (S.paso === 4) { $('#paso').querySelector('.resu').outerHTML = resumenHtml(); } } });
  $('#ejemplo').addEventListener('click', rellenarEjemplo);
  $('#simerr').addEventListener('change', (e) => { S.simError = e.target.checked; });
  $('#cierre').addEventListener('click', (e) => { if (e.target.id === 'reiniciar') { resetBrief(); $('#cierre').hidden = true; $('#panel-form').hidden = false; $('#prog').hidden = false; $('#simerr').checked = false; pintarPaso(true); } });
  $$('#acc-sol button').forEach((b) => b.addEventListener('click', () => { const a = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!a)); $('#' + b.getAttribute('aria-controls')).hidden = a; }));
}
