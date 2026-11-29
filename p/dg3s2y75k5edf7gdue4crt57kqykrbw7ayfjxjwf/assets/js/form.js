import { RUTAS, FAQ_SOLICITUD, OPCIONES_CONFIGURADOR } from './data.js';
import { art, icono } from './art.js';
import { esc, href, $, $$, log } from './util.js';
import { ctx, instantanea, consumirRetorno } from './ctx.js';
import { aplicarTest, resumenEquipo } from './test-viaje.js';
import { estado as muEstado, incluido as muIncluido, excluir as muExcluir, resumenIncluido, resumenTexto, filasPreferencias, almacenamientoDisponible } from './muestra-estado.js';

/* Contrato japonal.lead.v1 (simulación local). Los datos personales viven solo en memoria: nunca van a la URL, a localStorage ni al registro. Solo las preferencias no personales (NO_PERSONAL) se guardan en sessionStorage para sobrevivir a una recarga. */
const VACIO = () => ({ comp: '', adultos: 2, menores: 0, bebes: 0, intereses: [], ritmo: '', precision: '', salida: '', regreso: '', mes: '', anio: '', estacion: '', flexible: false, durModo: '', durN: '', vuelos: '', ciudad: '', pres: '', notas: '', nombre: '', apellido: '', correo: '', canal: '', telefono: '', privacidad: false, marketing: false, ruta: '', alt: '', ejemplo: false });
export let brief = VACIO();
const CLAVE_SS = 'jp-solicitud-v1';
const S = { sub: 0, fase: 'form', volver: false, simError: false, preparando: false, conocidos: {}, avisoVuelos: false, recibo: null, payload: null };
export function resetBrief() { ctx.ideas = []; brief = VACIO(); Object.assign(S, { sub: 0, fase: 'form', volver: false, simError: false, preparando: false, conocidos: {}, avisoVuelos: false, recibo: null, payload: null }); ctx.conf = {}; ctx.confAplicado = false; try { sessionStorage.removeItem(CLAVE_SS); } catch (e) { /* sin almacenamiento */ } }

const SECC = ['Tu idea', 'Fechas y duración', 'Preferencias y presupuesto', 'Contacto y resumen'];
const L = {
  comp: { couple: 'En pareja', honeymoon: 'Luna de miel', family: 'En familia', friends: 'Con amigos', solo: 'Solo/a', unknown: 'Todavía no lo sé' },
  int: { culture: 'Cultura y templos', gastronomy: 'Gastronomía', nature: 'Naturaleza', history: 'Historia', anime: 'Anime y videojuegos', shopping: 'Compras', wellness: 'Relax y bienestar', theme_parks: 'Parques temáticos' },
  ritmo: { relaxed: 'Tranquilo', balanced: 'Equilibrado', intensive: 'Intenso', unknown: 'Todavía no lo sé' },
  prec: { exact: 'Tengo fechas concretas', month: 'Tengo un mes aproximado', season: 'Tengo una estación en mente', unknown: 'Aún no lo sé' },
  est: { spring: 'Primavera', summer: 'Verano', autumn: 'Otoño', winter: 'Invierno' },
  dur: { total: 'Días en total, contando los vuelos', destino: 'Días en Japón', noches: 'Noches en Japón', orienten: 'Prefiero que me orientéis' },
  vuelos: { incluir: 'Aún no, y quiero incluirlos', comprados: 'Ya los tengo comprados', decidir: 'Aún lo estoy decidiendo' },
  pres: { bajo: 'Menos de 3.000 €', t1: '3.000-3.500 €', t2: '3.500-4.500 €', t3: '4.500-6.000 €', t4: 'Más de 6.000 €', orienta: 'Necesito orientación' },
  canal: { correo: 'Correo electrónico', telefono: 'Teléfono', whatsapp: 'WhatsApp' },
};
const RANGO = { bajo: [0, 3000], t1: [3000, 3500], t2: [3500, 4500], t3: [4500, 6000], t4: [6000, null] };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const idsRuta = () => [...RUTAS.map((r) => r.id), 'conf-b'];
const nombreRuta = (id) => id === 'conf-b' ? OPCIONES_CONFIGURADOR.B.titulo + ' (variante conceptual, pendiente de validar)' : (RUTAS.find((r) => r.id === id) || {}).titulo || '';
const personas = () => brief.adultos + brief.menores + brief.bebes;

/* ---- Recomendación curada, reglas deterministas, sin porcentajes ni disponibilidad ---- */
function recomendar() {
  const b = brief; const n = Number(b.durN) || 0; const tot = b.durModo === 'total' ? n : 0;
  const relajado = b.ritmo === 'relaxed'; const cultura = b.intereses.includes('culture') || b.intereses.includes('history');
  if (tot > 20 || (b.durModo === 'noches' && n > 16) || (b.durModo === 'destino' && n > 18)) return { vacio: 'larga', items: [] };
  let ids;
  if (b.durModo === 'total' && tot <= 10) ids = ['esencias', 'imprescindible'];
  else if (b.durModo === 'total' && tot <= 13) ids = ['imprescindible', 'completo'];
  else ids = ['completo', relajado || cultura ? 'conf-b' : 'imprescindible'];
  if (b.comp === 'honeymoon' && !ids.includes('luna')) ids[1] = 'luna';
  const prov = !(b.durModo === 'total');
  const items = ids.map((id) => {
    const why = [];
    if (id === 'completo') { why.push('Es la estructura pública de 15 días: 12 noches en Osaka, Kioto, Hakone y Tokio, con Nara de paso.'); if (b.intereses.some((i) => ['nature', 'wellness'].includes(i))) why.push('Incluye una noche en ryokan con onsen en Hakone, que encaja con lo que te atrae.'); }
    if (id === 'conf-b') { why.push(relajado ? 'Tres bases en lugar de cuatro y cinco noches en Kioto: menos cambios de alojamiento, a un ritmo más tranquilo.' : 'Cinco noches en Kioto dan más tiempo para templos, jardines y calles.'); why.push('Es una variante conceptual: pendiente de validar con operaciones.'); }
    if (id === 'imprescindible') why.push('Grandes ciudades y una noche en ryokan, en 12 días.');
    if (id === 'esencias') why.push('Osaka, Kioto y Tokio: una primera mirada a Japón en 10 días.');
    if (id === 'luna') why.push('Ruta pensada para celebrar el viaje en pareja, a vuestra manera.');
    const r = id === 'conf-b' ? null : RUTAS.find((x) => x.id === id);
    return { id, titulo: id === 'conf-b' ? OPCIONES_CONFIGURADOR.B.titulo : r.titulo, why, desde: r ? r.desde : null, conceptual: id === 'conf-b', bases: id === 'completo' ? '4 bases · 12 noches · 15 días con vuelos' : id === 'conf-b' ? '3 bases · 12 noches · 15 días con vuelos' : '', prov };
  });
  return { vacio: '', items };
}

export function vistaSolicitud() {
  return `
  <section class="sec" style="padding-top:28px"><div class="w">
    <p class="sol-top"><a class="enlace" href="${href('japon-viajes/')}">← Volver a las rutas</a><span class="peq suave">Vista de demostración: no se envía información.</span></p>
    <div class="form-grid"><div>
      <h1 class="sol-h1">Empecemos por tu viaje</h1>
      <p class="sol-lead">Cuéntanos lo esencial. Lo demás lo decidimos contigo.</p>
      <ol class="prog" id="prog" aria-label="Progreso de la solicitud"></ol>
      <div id="bn-ruta"></div>
      <div id="bn-muestra"></div>
      <details class="mini-resu" id="mini-resu"><summary>Tu idea, a mano</summary><div id="mini-cuerpo"></div></details>
      <div class="panel" id="panel-form"><div class="resumen-err" id="resumen-err" role="alert" tabindex="-1" hidden>Revisa los campos marcados</div>
        <form id="solicitud" novalidate><div id="paso"></div><div class="nav-form" id="navform"></div></form>
        <p id="estado" role="status" aria-live="polite" style="margin:14px 0 0;font-weight:700"></p></div>
      <div id="cierre" hidden></div>
      <details class="opc-demo" id="opc-demo"><summary>Opciones de demostración</summary><div class="opc-demo-c"><p class="peq suave" style="margin:0 0 8px">Solo para revisar la demo; no formarían parte de una versión de producción.</p>
        <p style="margin:0 0 8px"><button type="button" class="link-btn" id="ejemplo">Rellenar con datos de ejemplo</button></p>
        <label style="display:block"><input type="checkbox" id="simerr"> Simular un fallo en el siguiente intento de preparar el resumen</label></div></details>
    </div>
    <aside class="lateral" aria-label="Qué esperar"><h2 style="font-size:20px">Qué esperar</h2>
      <ul><li>${icono('pin')}Una ruta a tu medida</li><li>${icono('chat')}Apoyo en español</li><li>${icono('cal')}Sin reservar en este paso</li></ul></aside></div>
    <div style="max-width:860px;margin-top:40px"><h2>Dudas sobre la solicitud</h2><div class="acc" id="acc-sol">${FAQ_SOLICITUD.map(([q, a], i) => `<h3><button type="button" aria-expanded="false" aria-controls="fs-${i}" id="fs-b${i}">${esc(q)}${icono('chevron')}</button></h3><div class="pan" id="fs-${i}" role="region" aria-labelledby="fs-b${i}" hidden><p>${esc(a)}</p></div>`).join('')}</div>
    <p class="peq suave">Esta solicitud no confirma una reserva. Si tu itinerario requiere un diseño especial, te explicaremos las condiciones antes de empezar.</p></div>
  </div></section>`;
}

/* ---- Piezas ---- */
const KJ = { couple: '二', honeymoon: '愛', family: '家', friends: '友', solo: '一', unknown: '旅' };
const radio = (name, val, txt, checked) => `<label class="opt"><input type="radio" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span class="caja">${name === 'comp' && KJ[val] ? `<span class="ok" lang="ja" aria-hidden="true">${KJ[val]}</span>` : ''}${txt}</span></label>`;
const check = (name, val, txt, checked) => `<label class="opt chk"><input type="checkbox" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span class="caja">${txt}</span></label>`;
const err = (f) => `<p class="err" id="e-${f}" hidden></p>`;
const stepper = (f, v, etq, min) => `<div class="stepper"><button type="button" data-st="${f}" data-d="-1" aria-label="Quitar: ${etq}" ${v <= min ? 'aria-disabled="true"' : ''}>${icono('menos')}</button><output id="v-${f}" aria-live="polite" aria-label="${etq}">${v}</output><button type="button" data-st="${f}" data-d="1" aria-label="Añadir: ${etq}">${icono('mas')}</button></div>`;
const conocido = (k) => S.conocidos[k] ? `<p class="ayuda-t">Lo has elegido ${S.desdeTest ? 'en el test' : 'en el configurador'}. Puedes cambiarlo.</p>` : '';
const op = (t) => `<span class="suave" style="font-weight:400">${t}</span>`;

function sub0() {
  const b = brief;
  return `<fieldset class="campo" aria-describedby="e-comp"><legend class="sr">¿Con quién viajas?</legend>${conocido('comp')}<div class="opts">${Object.entries(L.comp).map(([v, t]) => radio('comp', v, t, b.comp === v)).join('')}</div>${err('comp')}</fieldset>
  <div class="campo"><span class="lbl"><span class="lk" lang="ja" aria-hidden="true">大人</span>Personas adultas</span>${conocido('adultos')}${stepper('adultos', b.adultos, 'personas adultas', 1)}${err('adultos')}</div>
  <div class="campo"><span class="lbl"><span class="lk" lang="ja" aria-hidden="true">子</span>Menores de 2 a 17 años ${op('(opcional)')}</span>${stepper('menores', b.menores, 'menores de edad', 0)}</div>
  <div class="campo"><span class="lbl"><span class="lk" lang="ja" aria-hidden="true">赤</span>Bebés de menos de 2 años ${op('(opcional)')}</span>${stepper('bebes', b.bebes, 'bebés', 0)}</div>
  ${b.menores + b.bebes > 0 ? '<p class="ayuda-t">Con menores, tu especialista ajusta la ruta y las condiciones. No multiplicamos tarifas de adulto por cada niño.</p>' : ''}`;
}
function sub1() {
  const b = brief;
  return `<fieldset class="campo"><legend>Lo que te apetece vivir ${op('(opcional)')}</legend><p class="ayuda-t">Puedes marcar varias ideas o dejar que te orientemos.</p>${conocido('intereses')}
    <div class="opts">${Object.entries(L.int).map(([v, t]) => check('intereses', v, t, b.intereses.includes(v))).join('')}</div>
    <p style="margin:10px 0 0"><button type="button" class="link-btn" id="int-nolose">No lo sé todavía</button></p></fieldset>
  <fieldset class="campo"><legend>¿A qué ritmo te gusta viajar? ${op('(opcional)')}</legend>${conocido('ritmo')}<div class="opts">${Object.entries(L.ritmo).map(([v, t]) => radio('ritmo', v, t, b.ritmo === v)).join('')}</div></fieldset>`;
}
function sub2() {
  const b = brief; const anios = [2026, 2027, 2028];
  const selAnio = (v) => `<select id="anio" name="anio" aria-describedby="e-anio"><option value="">Elige un año</option>${anios.map((a) => `<option value="${a}" ${v == a ? 'selected' : ''}>${a}</option>`).join('')}</select>`;
  return `<fieldset class="campo" aria-describedby="e-precision"><legend>¿Cuándo te gustaría ir?</legend><p class="ayuda-t">Unas fechas aproximadas también sirven para empezar.</p>${conocido('fechas')}
    <div class="opts">${Object.entries(L.prec).map(([v, t]) => radio('precision', v, t, b.precision === v)).join('')}</div>${err('precision')}</fieldset>
  <div id="c-exact" ${b.precision === 'exact' ? '' : 'hidden'}><div class="campo"><label for="salida">Fecha de salida</label><input type="date" id="salida" name="salida" value="${esc(b.salida)}" aria-describedby="e-salida">${err('salida')}</div>
    <div class="campo"><label for="regreso">Fecha de regreso</label><input type="date" id="regreso" name="regreso" value="${esc(b.regreso)}" aria-describedby="e-regreso">${err('regreso')}</div></div>
  <div id="c-month" ${b.precision === 'month' ? '' : 'hidden'}><div class="campo"><label for="mes">Mes aproximado</label><select id="mes" name="mes" aria-describedby="e-mes"><option value="">Elige un mes</option>${MESES.map((m, i) => `<option value="${i + 1}" ${b.mes == i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select>${err('mes')}</div>
    <div class="campo"><label for="anio">Año</label>${selAnio(b.anio)}${err('anio')}</div></div>
  <div id="c-season" ${b.precision === 'season' ? '' : 'hidden'}><fieldset class="campo" aria-describedby="e-estacion"><legend>Estación</legend><div class="opts">${Object.entries(L.est).map(([v, t]) => radio('estacion', v, t, b.estacion === v)).join('')}</div>${err('estacion')}</fieldset>
    <div class="campo"><label for="anio-s">Año</label><select id="anio-s" name="anio" aria-describedby="e-anio"><option value="">Elige un año</option>${anios.map((a) => `<option value="${a}" ${b.anio == a ? 'selected' : ''}>${a}</option>`).join('')}</select></div></div>
  <div class="campo" id="c-flex" ${b.precision && b.precision !== 'unknown' ? '' : 'hidden'}><label class="opt chk" style="display:block"><input type="checkbox" name="flexible" ${b.flexible ? 'checked' : ''}><span class="caja">Tengo flexibilidad con las fechas</span></label></div>`;
}
function sub3() {
  const b = brief; const cuenta = b.durModo && b.durModo !== 'orienten';
  const unidad = b.durModo === 'noches' ? 'noches' : 'días';
  return `<fieldset class="campo" aria-describedby="a-dur e-durModo"><legend>¿Cuánto tiempo quieres viajar?</legend><p class="ayuda-t" id="a-dur">Elige la unidad que te resulte más natural. No hacemos la conversión por ti: un especialista la ajusta contigo.</p>${conocido('dur')}
    <div class="opts">${Object.entries(L.dur).map(([v, t]) => radio('durModo', v, t, b.durModo === v)).join('')}</div>${err('durModo')}</fieldset>
  <div class="campo" id="c-durn" ${cuenta ? '' : 'hidden'}><label for="durN">¿Cuántos <span id="u-dur">${unidad}</span>?</label><input type="number" id="durN" name="durN" min="1" max="60" inputmode="numeric" value="${esc(b.durN)}" aria-describedby="e-durN">${err('durN')}</div>
  <p class="aviso-demo" id="n-orienten" role="note" ${b.durModo === 'orienten' ? '' : 'hidden'}>Sin problema. Te proponemos una duración según lo que quieras ver y tus fechas.</p>`;
}
function sub4() {
  const b = brief;
  return `<fieldset class="campo" aria-describedby="e-vuelos"><legend>¿Ya tienes los vuelos?</legend>${conocido('vuelos')}<p class="ayuda-t">Lo preguntamos antes del presupuesto porque cambia lo que significa esa cantidad.</p>
    <div class="opts">${Object.entries(L.vuelos).map(([v, t]) => radio('vuelos', v, t, b.vuelos === v)).join('')}</div>${err('vuelos')}</fieldset>
  <div class="campo"><label for="ciudad">Ciudad de salida ${op('(opcional)')}</label><input type="text" id="ciudad" name="ciudad" value="${esc(b.ciudad)}" placeholder="Desde dónde te gustaría volar" autocomplete="off"></div>`;
}
function sub5() {
  const b = brief; const comprados = b.vuelos === 'comprados';
  const claves = comprados ? ['orienta'] : ['bajo', 't1', 't2', 't3', 't4', 'orienta'];
  const ref = b.vuelos === 'decidir' ? 'Aún no has decidido lo de los vuelos: te orientamos con y sin ellos.' : 'Importes por persona, con vuelos incluidos.';
  return `${S.avisoVuelos ? '<p class="aviso-demo" role="status">Has cambiado lo de los vuelos, así que hemos limpiado el presupuesto para que lo elijas de nuevo con el criterio correcto.</p>' : ''}
  <fieldset class="campo" aria-describedby="a-pres e-pres"><legend>Presupuesto orientativo por persona</legend>${conocido('pres')}<p class="ayuda-t" id="a-pres">${comprados ? 'Con los vuelos ya comprados, no podemos comparar tramos con vuelos. Te orientamos sobre el resto del viaje, sin inventar descuentos.' : ref + ' Es una orientación para preparar la conversación.'}</p>
    <div class="opts">${claves.map((v) => radio('pres', v, L.pres[v], b.pres === v)).join('')}</div>${err('pres')}
    <p class="aviso-demo" id="nota-bajo" role="note" ${b.pres === 'bajo' ? '' : 'hidden'}>Las rutas publicadas parten de 3.000 € por persona, con vuelos. Te explicamos qué opciones caben, sin simular una oferta que no existe.</p></fieldset>
  <div class="campo"><label for="notas">¿Algo que debamos tener en cuenta? ${op('(opcional)')}</label><p class="ayuda-t" id="a-notas">Lugares que te ilusionan o cualquier detalle. No escribas datos médicos detallados.</p><textarea id="notas" name="notas" aria-describedby="a-notas" maxlength="1000">${esc(b.notas)}</textarea></div>`;
}
const filaResu = (t, items, sub) => `<div class="g"><h4>${t}${sub !== undefined ? `<button type="button" class="link-btn" data-edit="${sub}" aria-label="Editar: ${t}">Editar</button>` : ''}</h4><dl>${items.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`;
const vv = (x) => x ? esc(x) : '<span class="suave" style="font-weight:400">Sin indicar</span>';
function textoFechas() {
  const b = brief;
  const base = b.precision === 'exact' ? `${b.salida} a ${b.regreso}` : b.precision === 'month' ? `${MESES[b.mes - 1] || ''} de ${b.anio}` : b.precision === 'season' ? `${(L.est[b.estacion] || '').toLowerCase()} de ${b.anio}` : b.precision === 'unknown' ? 'Aún no lo sé' : '';
  return base && b.precision !== 'unknown' && b.flexible ? base + ' (flexible)' : base;
}
function textoDur() { const b = brief; if (!b.durModo) return ''; if (b.durModo === 'orienten') return 'Prefiero que me orientéis'; return `${b.durN} ${b.durModo === 'noches' ? 'noches en Japón' : b.durModo === 'destino' ? 'días en Japón' : 'días en total'} (provisional)`; }
/* Ideas guardadas en las guías (en memoria). Solo viajan las que la persona deja marcadas para compartir; van en notes, sin ampliar el contrato. */
const ideasCompartidas = () => (ctx.ideas || []).filter((i) => i.compartir);
function notasPayload(b) { const n = b.notas.trim(); const ids = ideasCompartidas().map((i) => i.titulo); return [n, resumenIncluido(), ids.length ? 'Ideas guardadas de las guías: ' + ids.join('; ') : ''].filter(Boolean).join('\n') || null; }
function resumenHtml(edit = true) {
  const b = brief; const e = (n) => edit ? n : undefined;
  const gente = `${b.adultos} adulto${b.adultos > 1 ? 's' : ''}${b.menores ? `, ${b.menores} menor${b.menores > 1 ? 'es' : ''}` : ''}${b.bebes ? `, ${b.bebes} bebé${b.bebes > 1 ? 's' : ''}` : ''}`;
  return `<div class="resu">
    ${filaResu('Tu idea', [['Viaje', vv(L.comp[b.comp])], ['Personas', gente], ['Intereses', b.intereses.length ? esc(b.intereses.map((i) => L.int[i]).join(', ')) : vv('')], ['Ritmo', vv(L.ritmo[b.ritmo])], ['Ruta de partida', vv(nombreRuta(b.ruta))]], e(0))}
    ${filaResu('Fechas y duración', [['Fechas', vv(textoFechas())], ['Duración', vv(textoDur())]], e(2))}
    ${filaResu('Vuelos y presupuesto', [['Vuelos', vv(L.vuelos[b.vuelos])], ['Salida', vv(b.ciudad)], ['Presupuesto', vv(L.pres[b.pres])]], e(4))}
    ${ideasCompartidas().length ? filaResu('Ideas de las guías', [['Compartes', esc(ideasCompartidas().map((i) => i.titulo).join('; '))]], undefined) : ''}</div>`;
}
function sub6() {
  const r = recomendar(); const b = brief;
  let cuerpo;
  if (r.vacio) cuerpo = `<div class="vacio" style="text-align:left"><h3 style="font-size:22px">Para esa duración no tenemos una ruta validada</h3><p>Nuestras rutas de catálogo van de 10 a 15 días. Un viaje más largo se diseña con tu especialista. Puedes seguir y lo vemos contigo.</p></div>`;
  else cuerpo = `<fieldset class="campo"><legend class="sr">Elige un punto de partida</legend><div class="recs">${r.items.map((x) => `<label class="rec"><input type="radio" name="alt" value="${x.id}" ${b.alt === x.id ? 'checked' : ''}><span class="caja"><b style="font-size:20px">${esc(x.titulo)}</b><ul class="porque">${x.why.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>${x.bases ? `<span class="peq suave">${x.bases}</span>` : ''}${x.conceptual ? '<span class="concepto">Variante conceptual, pendiente de validar. No es un producto actual.</span>' : x.desde ? `<span class="peq suave">Referencia pública desde ${x.desde.toLocaleString('es-ES')} € por persona, con vuelos. Es una orientación, no una cotización.</span>` : ''}${x.prov ? '<span class="peq suave">Duración por confirmar con tu especialista.</span>' : ''}</span></label>`).join('')}</div>
    <p style="margin:10px 0 0"><label class="opt chk" style="display:block"><input type="checkbox" name="altNinguna" ${b.alt === 'ninguna' ? 'checked' : ''}><span class="caja">Ninguna me convence del todo, prefiero que me orientéis</span></label></p></fieldset>`;
  return `<p class="ayuda-t">Dos caminos posibles según lo que nos has contado. No es una oferta ni hay disponibilidad en tiempo real.</p>${cuerpo}<h3 style="font-size:20px;margin-top:22px">Revisa tu idea</h3>${resumenHtml()}`;
}
function sub7() {
  const b = brief; const tel = b.canal === 'telefono' || b.canal === 'whatsapp';
  return `<div class="campo"><label for="nombre">Nombre</label><input type="text" id="nombre" name="nombre" value="${esc(b.nombre)}" autocomplete="given-name" aria-describedby="e-nombre">${err('nombre')}</div>
  <div class="campo"><label for="apellido">Apellidos ${op('(opcional)')}</label><input type="text" id="apellido" name="apellido" value="${esc(b.apellido)}" autocomplete="family-name"></div>
  <div class="campo"><label for="correo">Correo electrónico</label><input type="email" id="correo" name="correo" value="${esc(b.correo)}" autocomplete="email" inputmode="email" aria-describedby="e-correo">${err('correo')}</div>
  <fieldset class="campo" aria-describedby="e-canal"><legend>Canal preferido</legend><div class="opts">${Object.entries(L.canal).map(([v, t]) => radio('canal', v, t, b.canal === v)).join('')}</div>${err('canal')}</fieldset>
  <div class="campo" id="c-tel" ${tel ? '' : 'hidden'}><label for="telefono">Teléfono con prefijo</label><input type="tel" id="telefono" name="telefono" value="${esc(b.telefono)}" autocomplete="tel" inputmode="tel" placeholder="+34 600 000 000" aria-describedby="e-telefono">${err('telefono')}</div>
  <div class="campo"><label class="opt chk" style="display:block"><input type="checkbox" name="privacidad" ${b.privacidad ? 'checked' : ''} aria-describedby="e-privacidad"><span class="caja" style="font-weight:600">He leído la <a href="${href('privacidad/')}" target="_blank" rel="noopener">política de privacidad</a><span class="sr"> (se abre en otra pestaña)</span></span></label>${err('privacidad')}</div>
  <div class="campo"><label class="opt chk" style="display:block"><input type="checkbox" name="marketing" ${b.marketing ? 'checked' : ''}><span class="caja" style="font-weight:600">Quiero recibir ideas e inspiración de viaje por correo ${op('(opcional)')}</span></label><p class="ayuda-t" style="margin-top:6px">Es independiente de la solicitud y puedes darte de baja cuando quieras.</p></div>
  <p class="peq suave">Esta solicitud no confirma una reserva. El texto de privacidad se revisa antes de producción.</p>`;
}
const SUBS = [
  { sec: 0, t: '¿Con quién viajas?', r: sub0 }, { sec: 0, t: '¿Qué te ilusiona?', r: sub1 },
  { sec: 1, t: '¿Cuándo te gustaría ir?', r: sub2 }, { sec: 1, t: '¿Cuánto tiempo?', r: sub3 },
  { sec: 2, t: '¿Y los vuelos?', r: sub4 }, { sec: 2, t: '¿Qué presupuesto tienes en mente?', r: sub5 },
  { sec: 3, t: 'Así lo vemos, hasta ahora', r: sub6 }, { sec: 3, t: '¿Cómo seguimos contigo?', r: sub7 },
];

/* ---- Validación ---- */
const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
const telOk = (s) => /^(\+|00)\s?\d[\d\s().-]{6,18}\d$/.test(s.trim());
function validar(i) {
  const b = brief, e = [];
  if (i === 0) { if (!b.comp) e.push(['comp', 'Elige cómo viajas, o «Todavía no lo sé»']); if (!(b.adultos >= 1)) e.push(['adultos', 'Indica cuántas personas adultas viajaréis']); }
  if (i === 2) {
    if (!b.precision) e.push(['precision', 'Indica cuándo te gustaría ir, o «Aún no lo sé»']);
    if (b.precision === 'exact') { if (!b.salida) e.push(['salida', 'Indica la fecha de salida']); if (!b.regreso) e.push(['regreso', 'Indica la fecha de regreso']); else if (b.salida && b.regreso <= b.salida) e.push(['regreso', 'El regreso debe ser posterior a la salida']); }
    if (b.precision === 'month') { if (!b.mes) e.push(['mes', 'Indica el mes aproximado']); if (!b.anio) e.push(['anio', 'Indica el año']); }
    if (b.precision === 'season') { if (!b.estacion) e.push(['estacion', 'Elige una estación']); if (!b.anio) e.push(['anio', 'Indica el año']); }
  }
  if (i === 3) {
    if (!b.durModo) e.push(['durModo', 'Elige una opción, o «Prefiero que me orientéis»']);
    else if (b.durModo !== 'orienten') { const n = Number(b.durN); if (!Number.isInteger(n) || n < 1 || n > 60) e.push(['durN', 'Escribe un número entero entre 1 y 60']); }
  }
  if (i === 4) { if (!b.vuelos) e.push(['vuelos', 'Indica si ya tienes vuelos']); }
  if (i === 5) { if (!b.pres) e.push(['pres', 'Elige un tramo o «Necesito orientación»']); }
  if (i === 7) {
    if (!b.nombre.trim()) e.push(['nombre', 'Escribe tu nombre']);
    if (!emailOk(b.correo)) e.push(['correo', 'Escribe un correo electrónico válido']);
    if (!b.canal) e.push(['canal', 'Elige cómo prefieres que te contactemos']);
    if ((b.canal === 'telefono' || b.canal === 'whatsapp') && !telOk(b.telefono)) e.push(['telefono', 'Añade un número con prefijo para este canal']);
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

/* ---- Contrato: payload y recibo ---- */
const ESTACION_MES = { 12: 'winter', 1: 'winter', 2: 'winter', 3: 'spring', 4: 'spring', 5: 'spring', 6: 'summer', 7: 'summer', 8: 'summer', 9: 'autumn', 10: 'autumn', 11: 'autumn' };
export function buildPayload() {
  const b = brief; const n = Number(b.durN) || null; const unk = b.durModo === 'orienten' || !b.durModo;
  const scope = b.vuelos === 'incluir' ? 'include_flights' : b.vuelos === 'comprados' ? 'exclude_flights' : 'undecided';
  const rng = RANGO[b.pres]; const decl = !!rng;
  const exactYear = b.precision === 'exact' && b.salida ? Number(b.salida.slice(0, 4)) : null;
  const id = b.ejemplo ? 'req-demo-jp-001-v1' : 'req-demo-' + (S.reqId || (S.reqId = Math.random().toString(36).slice(2, 10))) + '-v1';
  return {
    schema_version: 'japonal.lead.v1', mode: 'demo', demo_case_id: b.ejemplo ? 'DEMO-JP-001' : null, request_id: id, journey_id: b.ejemplo ? 'journey-demo-jp-001' : 'journey-' + id.slice(4), brand: 'japonal',
    destinations: { primary: 'JP', additional: [] }, companionship: b.comp || 'unknown',
    travelers: { adults: b.adultos, children: b.menores, infants: b.bebes },
    date_precision: b.precision || 'unknown',
    travel_dates: { year: b.precision === 'exact' ? exactYear : (b.precision === 'month' || b.precision === 'season') ? Number(b.anio) || null : null, season: b.precision === 'season' ? b.estacion : b.precision === 'exact' && b.salida ? ESTACION_MES[Number(b.salida.slice(5, 7))] : null, month: b.precision === 'month' ? Number(b.mes) || null : null, exact_start: b.precision === 'exact' ? b.salida || null : null, exact_end: b.precision === 'exact' ? b.regreso || null : null, flexible: !!b.flexible },
    duration_total_days: b.durModo === 'total' ? n : null, nights_in_destination: b.durModo === 'noches' ? n : null, duration_in_destination_days: b.durModo === 'destino' ? n : null,
    duration_status: unk ? 'unknown' : 'provisional',
    flight_status: b.vuelos === 'comprados' ? 'already_booked' : b.vuelos === 'incluir' ? 'not_booked' : 'unknown', flight_scope: scope,
    origin: { city: b.ciudad.trim() || null, airport_iata: null },
    budget: { status: decl ? 'range' : 'unknown', currency: 'EUR', basis: 'per_person', min: decl ? rng[0] : null, max: decl ? rng[1] : null, flight_scope: scope, is_declared: decl,
      group_reference: decl && rng[0] ? { min: rng[0] * b.adultos, max: rng[1] ? rng[1] * b.adultos : null, adults: b.adultos, is_quote: false } : null },
    interests: [...b.intereses], pace: b.ritmo || 'unknown', notes: notasPayload(b),
    contact: null,
    consent: { privacy_acknowledged: null, privacy_notice_version: null, marketing_opt_in: false, marketing_notice_version: null, attribution_consent: false },
    source: { origin: S.desdeFicha ? 'trip_detail' : 'how_it_works', utm: null, referrer_domain: null },
    route_selection: { catalog_route_id: b.alt && !['ninguna', 'conf-b'].includes(b.alt) ? b.alt : b.ruta && b.ruta !== 'conf-b' ? b.ruta : null, recommendation_ids: recomendar().items.map((x) => x.id), is_quote: false },
  };
}
const RECIBOS = new Map();
/* Simulación local: sin POST, sin CRM, sin correo. Mismo request_id y mismo payload dan el mismo recibo. */
export function submitInquiry(p) {
  const k = p.request_id + '|' + JSON.stringify(p);
  if (RECIBOS.has(k)) return Promise.resolve(RECIBOS.get(k));
  const rec = { schema_version: 'japonal.lead.v1', request_id: p.request_id, status: 'demo_completed', delivery_status: 'not_attempted', inquiry_id: null, opportunity_id: null, errors: [] };
  RECIBOS.set(k, rec); log('lead_demo_completed', { caso: p.demo_case_id || 'libre' });
  return new Promise((res) => setTimeout(() => res(rec), 700));
}

/* ---- Pintado ---- */
function pintarProgreso() {
  const sec = S.fase === 'cierre' ? 4 : SUBS[S.sub].sec;
  $('#prog').innerHTML = SECC.map((t, i) => { const est = i < sec ? 'completada' : i === sec ? 'actual' : 'pendiente'; return `<li ${i === sec ? 'aria-current="step"' : ''} class="${i < sec ? 'hecho' : ''}"><span class="n" aria-hidden="true">${i < sec ? '✓' : i + 1}</span><span>${t}<span class="sr"> (${est})</span></span></li>`; }).join('');
}
function pintarRuta() {
  const b = $('#bn-ruta'); if (!b) return;
  if (S.rutaDesconocida && !brief.ruta && !S.mostrarSelector) { b.innerHTML = '<p class="peq" role="status" style="margin:0 0 14px"><b>No encontramos esa ruta.</b> Puedes empezar sin ruta o <button type="button" class="link-btn" id="elegir-ruta">elegir una de las disponibles</button>.</p>'; return; }
  if (!brief.ruta && !S.mostrarSelector) { b.innerHTML = `<p class="peq" style="margin:0 0 14px">No hace falta tener una ruta para empezar. <button type="button" class="link-btn" id="elegir-ruta">Elegir una ruta</button></p>`; return; }
  b.innerHTML = `<div class="banner-ruta"><span>${brief.ruta ? `Partimos de: <b>${esc(nombreRuta(brief.ruta))}</b>` : 'Elige una ruta de partida'}</span><span><label class="sr" for="cambia-ruta">Cambiar la ruta elegida</label><select id="cambia-ruta" style="min-height:44px"><option value="">Sin ruta elegida</option>${idsRuta().map((id) => `<option value="${id}" ${brief.ruta === id ? 'selected' : ''}>${esc(nombreRuta(id))}</option>`).join('')}</select></span></div>`;
}
function pintarMini() { const m = $('#mini-cuerpo'); if (m) m.innerHTML = resumenHtml(false); }
function pintarPaso(foco) {
  const d = SUBS[S.sub]; pintarProgreso(); pintarRuta(); pintarMini();
  const n = S.sub + 1;
  $('#paso').innerHTML = `<h2 id="paso-h" tabindex="-1" style="font-size:26px"><span class="ante" style="display:block;margin-bottom:6px">${SECC[d.sec]} · pregunta ${n} de ${SUBS.length}</span>${d.t}</h2>${d.r()}`;
  const ultimo = S.sub === SUBS.length - 1; const volver = S.volver && !ultimo;
  $('#navform').innerHTML = `${S.sub > 0 ? '<button type="button" class="btn sec2" id="atras">Atrás</button>' : '<span></span>'}<button type="submit" class="btn" id="siguiente">${ultimo ? 'Ver resumen de demostración' : volver ? 'Volver al resumen' : 'Continuar'}</button>`;
  pintarErrores([]); $('#estado').textContent = foco ? `${SECC[d.sec]}, pregunta ${n} de ${SUBS.length}` : '';
  if (foco) $('#paso-h').focus({ preventScroll: false });
}
function condicionales() {
  const b = brief; const set = (id, v) => { const e = $(id); if (e) e.hidden = !v; };
  set('#c-exact', b.precision === 'exact'); set('#c-month', b.precision === 'month'); set('#c-season', b.precision === 'season'); set('#c-flex', b.precision && b.precision !== 'unknown');
  set('#c-durn', b.durModo && b.durModo !== 'orienten'); set('#n-orienten', b.durModo === 'orienten'); set('#nota-bajo', b.pres === 'bajo'); set('#c-tel', b.canal === 'telefono' || b.canal === 'whatsapp');
  const u = $('#u-dur'); if (u) u.textContent = b.durModo === 'noches' ? 'noches' : 'días';
  pintarMini();
}

function preparar() {
  if (S.preparando) return;
  for (let i = 0; i < SUBS.length; i++) { const e = validar(i); if (e.length) { S.sub = i; pintarPaso(false); pintarErrores(e); return; } }
  S.preparando = true; S.fase = 'preparando';
  const btn = $('#siguiente'); btn.disabled = true; btn.setAttribute('aria-disabled', 'true'); $('#estado').textContent = 'Preparando tu resumen…';
  if (S.simError) { setTimeout(() => { S.preparando = false; S.simError = false; $('#simerr').checked = false; S.fase = 'error'; btn.disabled = false; btn.removeAttribute('aria-disabled'); $('#estado').innerHTML = `<span class="err" style="display:block">No se ha podido preparar el resumen. Inténtalo de nuevo.</span><button type="button" class="btn sec2" id="reintentar" style="margin-top:8px">Reintentar</button>`; $('#reintentar').focus(); }, 500); return; }
  const p = buildPayload();
  submitInquiry(p).then((rec) => { S.preparando = false; S.fase = 'cierre'; try { sessionStorage.removeItem(CLAVE_SS); } catch (e) { /* sin almacenamiento */ } S.payload = p; S.recibo = rec; pintarCierre(); });
}
function seleccionLocal() {
  const p = S.payload || buildPayload();
  return ['Japonal · Mi selección (preferencias locales, sin datos personales)', '', 'Viaje: ' + (L.comp[brief.comp] || ''), 'Personas: ' + personas(), 'Fechas: ' + (textoFechas() || 'por decidir'), 'Duración: ' + (textoDur() || 'por decidir'), 'Vuelos: ' + (L.vuelos[brief.vuelos] || ''), 'Presupuesto: ' + (L.pres[brief.pres] || ''), 'Intereses: ' + (brief.intereses.map((i) => L.int[i]).join(', ') || 'sin indicar'), 'Ruta de partida: ' + (nombreRuta(p.route_selection.catalog_route_id || brief.alt) || 'sin ruta'), '', 'Orientación, no cotización. No confirma una reserva.'].join('\n');
}
function pintarCierre() {
  $('#panel-form').hidden = true; $('#prog').hidden = true; pintarProgreso(); const c = $('#cierre'); c.hidden = false;
  const p = S.payload, r = S.recibo;
  c.innerHTML = `<div class="cierre"><span class="sello-fin" aria-hidden="true" lang="ja">完</span><h2 id="cierre-h" tabindex="-1">Simulación completada. No se ha enviado ninguna solicitud.</h2><p style="margin:0">Así quedaría el resumen de tu idea. Esta solicitud no confirma una reserva, y la demo no conecta con ningún sistema.</p></div>
  <div class="panel"><h3>Resumen de demostración</h3>${resumenHtml(false)}</div>
  ${resumenEquipo(p, brief)}
  <details class="panel" style="margin-top:16px"><summary style="font-weight:700;cursor:pointer">Ver qué recibiría el sistema (contrato japonal.lead.v1)</summary><p class="peq suave">Sin datos de contacto: en la demo no se transmiten.</p><pre class="json" tabindex="0">${esc(JSON.stringify(p, null, 2))}</pre><p class="peq suave" style="margin-bottom:6px">Recibo simulado</p><pre class="json" tabindex="0">${esc(JSON.stringify(r, null, 2))}</pre></details>
  <div class="acciones" style="margin-top:20px"><a class="btn" href="${href('japon-viajes/')}">Volver a explorar Japón</a><button type="button" class="btn sec2" id="guardar-sel">Guardar selección</button><a class="btn sec2" href="${href('como-trabajamos/')}">Conocer cómo trabajamos</a><button type="button" class="btn sec2" id="reiniciar">Reiniciar demostración</button></div><p id="msg-guardar" role="status" aria-live="polite" class="peq suave"></p>`;
  $('#cierre-h').focus();
}

/* Caso de ejemplo DEMO-JP-001: Lucía y Diego */
function rellenarEjemplo() {
  Object.assign(brief, { comp: 'couple', adultos: 2, menores: 0, bebes: 0, intereses: ['culture', 'gastronomy'], ritmo: 'relaxed', precision: 'season', estacion: 'autumn', anio: '2027', mes: '', salida: '', regreso: '', flexible: true, durModo: 'total', durN: '15', vuelos: 'incluir', ciudad: 'Madrid', pres: 't2', notas: '', nombre: 'Lucía', apellido: '', correo: 'ejemplo@example.com', canal: 'correo', telefono: '', privacidad: true, marketing: false, alt: 'completo', ejemplo: true });
  S.sub = 6; S.volver = false; S.avisoVuelos = false; pintarPaso(true); $('#estado').textContent = 'Caso de ejemplo cargado (Lucía y Diego). Solo en memoria.';
}

/* Contexto de la muestra: lo lee el adaptador compartido en cada carga (también al recargar); no depende de que la muestra se haya abierto antes. */
function pintarMuestra(aviso) {
  const b = $('#bn-muestra'); if (!b) return;
  const sel = muIncluido(); const ok = almacenamientoDisponible();
  if (!sel) {
    const ex = muEstado().handoff.status === 'excluded';
    b.innerHTML = (aviso || (ex && S.muQuitado)) ? `<p class="aviso-demo" role="status">${esc(aviso || 'Estas preferencias ya no acompañan tu solicitud. No hemos cambiado tus otras respuestas.')}</p>` : '';
    return;
  }
  const filas = filasPreferencias(sel);
  b.innerHTML = `<div class="banner-ruta mu-banner" role="group" aria-label="Preferencias del viaje de ejemplo"><span><b>Seguimos desde lo que te ha gustado</b><br><span class="peq">Estas son las preferencias que elegiste en el viaje de ejemplo.</span>
    <span class="mu-chips">${filas.map((f) => `<span class="mu-chip">${esc(f)}</span>`).join('')}</span>
    <span class="peq">Ahora puedes elegir tus fechas, viajeros y duración.</span><br><span class="peq suave">Estas preferencias no rellenan ni cambian tus fechas, viajeros o duración.</span>
    ${aviso ? `<br><span class="peq" role="status">${esc(aviso)}</span>` : ''}${ok ? '' : '<br><span class="peq" role="note">Puedes seguir explorando. Esta sesión no puede conservar las preferencias al recargar. Puedes copiar el resumen antes de continuar.</span>'}
    <span class="mu-copia" id="mu-copia" hidden><span class="peq">No se ha podido copiar. Selecciona el texto del resumen y cópialo.</span><br><textarea readonly rows="3" class="mu-ta" aria-label="Resumen de tus preferencias">${esc(resumenTexto(sel))}</textarea></span></span>
    <span><button type="button" class="btn sec2" id="mu-quitar">Quitar estas preferencias</button> <a class="btn sec2" href="${href('asi-preparamos-tu-viaje/')}">Volver al viaje de ejemplo</a> <button type="button" class="btn sec2" id="mu-copiar">Copiar mis preferencias</button><span class="sr" role="status" id="mu-av"></span></span></div>`;
  $('#mu-copiar').addEventListener('click', async () => {
    let c = false; try { await navigator.clipboard.writeText(resumenTexto(sel)); c = true; } catch (_) { /* sin portapapeles */ }
    $('#mu-av').textContent = c ? 'Resumen copiado.' : 'No se ha podido copiar. Selecciona el texto del resumen y cópialo.';
    if (!c) { const w = $('#mu-copia'); w.hidden = false; const t = w.querySelector('textarea'); t.focus(); t.select(); } else { $('#mu-copia').hidden = true; }
  });
  $('#mu-quitar').addEventListener('click', () => { muExcluir(); S.muQuitado = true; pintarMuestra(); const e = $('#estado'); if (e) e.textContent = 'Estas preferencias ya no acompañan tu solicitud. No hemos cambiado tus otras respuestas.'; });
}
const NO_PERSONAL = ['comp', 'adultos', 'menores', 'bebes', 'intereses', 'ritmo', 'precision', 'salida', 'regreso', 'mes', 'anio', 'estacion', 'flexible', 'durModo', 'durN', 'vuelos', 'pres', 'ruta', 'alt'];
window.addEventListener('jp:antes-de-salir', () => {
  if (!document.getElementById('panel-form') || brief.ejemplo || S.fase !== 'form') return;
  const d = {}; NO_PERSONAL.forEach((k) => { d[k] = Array.isArray(brief[k]) ? [...brief[k]] : brief[k]; }); instantanea.form = { brief: d, sub: S.sub, conocidos: { ...S.conocidos } };
});
function guardarSesion() {
  try {
    if (!document.getElementById('panel-form') || brief.ejemplo || S.fase !== 'form') { sessionStorage.removeItem(CLAVE_SS); return; }
    const d = {}; NO_PERSONAL.forEach((k) => { d[k] = Array.isArray(brief[k]) ? [...brief[k]] : brief[k]; });
    sessionStorage.setItem(CLAVE_SS, JSON.stringify({ brief: d, sub: S.sub, conocidos: { ...S.conocidos } }));
  } catch (e) { /* sin almacenamiento: la solicitud sigue funcionando */ }
}
export function initForm() {
  let rf = consumirRetorno('form', location.pathname);
  if (!rf) { try { const g = JSON.parse(sessionStorage.getItem(CLAVE_SS) || 'null'); if (g && g.brief) rf = g; } catch (e) { rf = null; } }
  if (rf && rf.brief) { NO_PERSONAL.forEach((k) => { if (k in rf.brief) brief[k] = rf.brief[k]; }); S.sub = Math.max(0, Math.min(+rf.sub || 0, 6)); S.conocidos = rf.conocidos || {}; S.restaurado = true; }
  const q = new URLSearchParams(location.search); const r0 = q.get('ruta');
  const r = r0 && ({ 'alpes-japoneses': 'alpes', 'japon-al-completo': 'completo', 'esencias-de-japon': 'esencias' }[r0] || r0);
  S.rutaDesconocida = !!(r0 && !idsRuta().includes(r));
  if (r && idsRuta().includes(r)) { brief.ruta = r; S.desdeFicha = true; }
  if (ctx.conf && ctx.conf.dur !== undefined && !ctx.confAplicado) {
    const c = ctx.conf; ctx.confAplicado = true;
    if (['10', '12', '15'].includes(c.dur)) { brief.durModo = 'total'; brief.durN = c.dur; S.conocidos.dur = true; }
    const cm = { pareja: 'couple', familia: 'family', amigos: 'friends', solo: 'solo' };
    if (cm[c.con]) { brief.comp = cm[c.con]; S.conocidos.comp = true; if (c.con === 'solo') { brief.adultos = 1; S.conocidos.adultos = true; } }
    const m = { cultura: 'culture', gastronomia: 'gastronomy', naturaleza: 'nature', anime: 'anime', relax: 'wellness' };
    if (c.int && c.int.length) { brief.intereses = c.int.map((x) => m[x]).filter(Boolean); S.conocidos.intereses = true; }
    const rm = { tranquilo: 'relaxed', equilibrado: 'balanced', intenso: 'intensive' };
    if (rm[c.ritmo]) { brief.ritmo = rm[c.ritmo]; S.conocidos.ritmo = true; }
  }
  if (!S.restaurado && ctx.test && ctx.test.paso >= 1) { const sp = aplicarTest(brief, S); if (sp !== null) { S.sub = Math.max(S.sub, sp); if (!brief.notas && ctx.test.hotel === 'si') brief.notas = 'Prefiero cambiar poco de hotel.'; } }
  { const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}; pintarMuestra(muIncluido() && nav.type === 'reload' ? 'Hemos recuperado tus preferencias del viaje de ejemplo.' : ''); }
  if (S.fase === 'cierre') pintarCierre(); else pintarPaso(false);
  const f = $('#solicitud');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); if (S.preparando) return;
    const er = validar(S.sub); if (er.length) { pintarErrores(er); return; }
    log('brief_step_completed', { paso: S.sub + 1 });
    if (S.sub === SUBS.length - 1) { preparar(); return; }
    if (S.volver) { S.sub = 6; S.volver = false; } else S.sub++;
    pintarPaso(true);
  });
  ['input', 'change', 'click'].forEach((t) => f.addEventListener(t, () => setTimeout(guardarSesion, 0)));
  f.addEventListener('input', (e) => {
    const t = e.target; if (!t.name) return; const n = t.name;
    if (n === 'altNinguna') { brief.alt = t.checked ? 'ninguna' : ''; if (t.checked) $$('[name=alt]').forEach((i) => (i.checked = false)); return; }
    if (n === 'alt') { brief.alt = t.value; const x = $('[name=altNinguna]'); if (x) x.checked = false; return; }
    if (t.type === 'checkbox' && n === 'intereses') { const set = new Set(brief.intereses); t.checked ? set.add(t.value) : set.delete(t.value); brief.intereses = Object.keys(L.int).filter((k) => set.has(k)); }
    else if (t.type === 'checkbox') brief[n] = t.checked;
    else if (t.type === 'radio') { if (t.checked) { const antes = brief[n]; brief[n] = t.value; if (n === 'vuelos' && antes && antes !== t.value && brief.pres) { const cambia = (antes === 'comprados') !== (t.value === 'comprados') || antes === 'decidir' || t.value === 'decidir'; if (cambia) { brief.pres = ''; S.avisoVuelos = true; } } } }
    else if (n in brief) brief[n] = t.value;
    if (n === 'pres') S.avisoVuelos = false;
    const p = $('#e-' + n); if (p && !p.hidden) { p.hidden = true; $$(`[name="${n}"]`).forEach((i) => i.removeAttribute('aria-invalid')); }
    condicionales();
  });
  f.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') { brief[e.target.name] = e.target.value; pintarMini(); } });
  f.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.st) { const k = b.dataset.st, d = Number(b.dataset.d), min = k === 'adultos' ? 1 : 0; brief[k] = Math.min(20, Math.max(min, brief[k] + d)); $('#v-' + k).textContent = brief[k]; $$(`[data-st="${k}"][data-d="-1"]`).forEach((x) => (brief[k] <= min ? x.setAttribute('aria-disabled', 'true') : x.removeAttribute('aria-disabled'))); pintarMini(); return; }
    if (b.id === 'int-nolose') { brief.intereses = []; $$('[name=intereses]').forEach((i) => (i.checked = false)); $('#estado').textContent = 'Sin intereses marcados. Te orientaremos.'; pintarMini(); return; }
    if (b.id === 'atras') { S.sub--; S.volver = false; pintarPaso(true); }
    if (b.dataset.edit !== undefined) { S.volver = true; S.sub = Number(b.dataset.edit); pintarPaso(true); }
  });
  $('#estado').addEventListener('click', (e) => { if (e.target.id === 'reintentar') preparar(); });
  $('#bn-ruta').addEventListener('click', (e) => { if (e.target.id === 'elegir-ruta') { S.mostrarSelector = true; pintarRuta(); const f = $('#cambia-ruta'); if (f) f.focus(); } });
  $('#bn-ruta').addEventListener('change', (e) => { if (e.target.id === 'cambia-ruta') { brief.ruta = e.target.value; S.rutaDesconocida = false; const u = href('disenad-vuestro-viaje/') + (brief.ruta ? '?ruta=' + brief.ruta : ''); history.replaceState(history.state, '', u); pintarRuta(); pintarMini(); const f = $('#cambia-ruta') || $('#elegir-ruta'); if (f) f.focus(); } });
  $('#ejemplo').addEventListener('click', rellenarEjemplo);
  $('#simerr').addEventListener('change', (e) => { S.simError = e.target.checked; });
  $('#cierre').addEventListener('click', (e) => {
    if (e.target.id === 'reiniciar') { resetBrief(); $('#cierre').hidden = true; $('#panel-form').hidden = false; $('#prog').hidden = false; $('#simerr').checked = false; pintarPaso(true); }
    if (e.target.id === 'guardar-sel') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([seleccionLocal()], { type: 'text/plain;charset=utf-8' })); a.download = 'japonal-mi-seleccion.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 500); $('#msg-guardar').textContent = 'Selección guardada en tu dispositivo, sin datos personales.'; }
  });
}
