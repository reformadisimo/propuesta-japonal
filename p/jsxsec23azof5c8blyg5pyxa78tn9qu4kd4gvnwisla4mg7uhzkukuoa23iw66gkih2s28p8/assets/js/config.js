import { OPCIONES_CONFIGURADOR as O } from './data.js';
import { art, icono } from './art.js';
import { esc, href, $, $$, kjCiudad, numJp } from './util.js';
import { ctx, instantanea, consumirRetorno } from './ctx.js';

const DUR = [['', 'Todavía no lo sé'], ['10', '10 días'], ['12', '12 días'], ['15', '15 días']];
const CON = [['', 'Todavía no lo sé'], ['pareja', 'En pareja'], ['familia', 'En familia'], ['amigos', 'Con amigos'], ['solo', 'Solo/a'], ['otra', 'Otra composición']];
const INT = [['cultura', 'Cultura y templos'], ['gastronomia', 'Gastronomía'], ['naturaleza', 'Naturaleza'], ['anime', 'Anime y videojuegos'], ['relax', 'Relax']];
const RIT = [['', 'Todavía no lo sé'], ['tranquilo', 'Ritmo tranquilo'], ['equilibrado', 'Ritmo equilibrado'], ['intenso', 'Ritmo intenso']];
const lab = (arr, v) => (arr.find((x) => x[0] === v) || [, ''])[1];

function leer() {
  const q = new URLSearchParams(location.search);
  if (![...q.keys()].length) { const r = consumirRetorno('conf', location.pathname); if (r) { q.set('dur', r.dur || ''); q.set('con', r.con || ''); q.set('int', (r.int || []).join(',')); q.set('ritmo', r.ritmo || ''); q.set('op', r.op || ''); } } const ok = (arr, v) => arr.some((x) => x[0] === v) ? v : '';
  const ints = (q.get('int') || '').split(',').filter((v) => INT.some((x) => x[0] === v));
  return { dur: ok(DUR, q.get('dur') || ''), con: ok(CON, q.get('con') || ''), int: INT.map((x) => x[0]).filter((v) => ints.includes(v)), ritmo: ok(RIT, q.get('ritmo') || ''), op: ['A', 'B'].includes(q.get('op')) ? q.get('op') : '' };
}
function url(c) {
  const q = new URLSearchParams(); if (c.dur) q.set('dur', c.dur); if (c.con) q.set('con', c.con); if (c.int.length) q.set('int', c.int.join(',')); if (c.ritmo) q.set('ritmo', c.ritmo); if (c.op) q.set('op', c.op);
  const s = q.toString(); return href('encuentra-tu-ruta/') + (s ? '?' + s : '');
}
const expA = (c) => c.int.some((i) => ['naturaleza', 'relax'].includes(i)) ? 'Incluye una noche en un ryokan con onsen en Hakone, que encaja con tu interés por la naturaleza y el relax.' : 'Más variedad de paisajes: suma Hakone y una noche tradicional en ryokan al recorrido.';
const expB = (c) => c.ritmo === 'tranquilo' ? 'Una base menos y una noche más en Kioto: menos cambios de alojamiento, a un ritmo más tranquilo.' : c.int.includes('cultura') ? 'Cinco noches en Kioto dan más tiempo para templos, jardines y calles.' : 'Una base menos y más tiempo para explorar Kioto.';

function tarjeta(k, c) {
  const o = O[k]; const sel = c.op === k; const noches = o.estancias.reduce((s, e) => s + e[1], 0);
  return `<article class="opcion" aria-labelledby="op-${k}"><div class="img"><b class="op-kj" lang="ja" aria-hidden="true">${k === 'A' ? '道' : '縁'}</b>${art(o.arte, 'Ilustración de ejemplo de la opción ' + k)}</div><div class="cuerpo">
    <span class="etq"><b class="op-n" lang="ja" aria-hidden="true">${k === 'A' ? '甲' : '乙'}</b>Opción ${k}</span><h2 id="op-${k}" style="font-size:26px;margin:0">${o.titulo}</h2><p class="suave" style="margin:0">${o.texto}</p>
    <p style="margin:4px 0"><b>${k === 'A' ? expA(c) : expB(c)}</b></p>
    <ul class="estancias" aria-label="Estancias de la opción ${k}">${o.estancias.map(([n, d]) => `<li class="es-f" style="--d:${d}"><span class="es-kj" lang="ja" aria-hidden="true">${kjCiudad(n)}</span><span class="es-n">${n}</span><span class="es-b" aria-hidden="true">${Array.from({ length: d }, () => '<i></i>').join('')}</span><span class="es-t">${d} ${d === 1 ? 'noche' : 'noches'}</span></li>`).join('')}</ul>
    <p class="peq suave" style="margin:0">${o.estancias.length} bases · ${noches} noches · 15 días con vuelos</p>
    ${k === 'B' ? `<p class="concepto" role="note">${o.estado}</p>` : `<p class="peq suave">${o.estado} <a href="${href('japon-viajes/japon-al-completo/')}">Ver la ficha pública</a></p>`}
    <button type="button" class="btn ${k === 'A' ? 'sec2' : ''}" data-op="${k}" aria-pressed="${sel}">${sel ? 'Elegida: ' : ''}${k === 'A' ? 'Ver esta propuesta' : 'Me interesa esta opción'}</button></div></article>`;
}
const tabla = () => `<div class="tabla-w" tabindex="0" role="region" aria-label="Tabla desplazable"><table><caption>Qué cambia entre A y B</caption><thead><tr><th scope="col">Dato</th><th scope="col">A · ${O.A.titulo}</th><th scope="col">B · ${O.B.titulo}</th></tr></thead><tbody>
  <tr><th scope="row">Noches en Japón</th><td>12</td><td>12</td></tr><tr><th scope="row">Bases de alojamiento</th><td>4</td><td>3</td></tr>
  <tr><th scope="row">Osaka</th><td>2 noches</td><td>2 noches</td></tr><tr><th scope="row">Kioto</th><td>4 noches</td><td>5 noches</td></tr>
  <tr><th scope="row">Hakone</th><td>1 noche</td><td>No incluida</td></tr><tr><th scope="row">Tokio</th><td>5 noches</td><td>5 noches</td></tr>
  <tr><th scope="row">Noche en ryokan</th><td>Sí, como en la ficha pública</td><td>No contemplada en esta variante</td></tr>
  <tr><th scope="row">Estado</th><td>Ruta pública</td><td>Variante conceptual, por validar</td></tr></tbody></table></div>
  <p class="peq suave">B implica una base menos y más tiempo en Kioto. No se promete que sea más barata: ambas suman 12 noches.</p>`;

function resumenSeleccion(c) {
  const filas = [['Duración', lab(DUR, c.dur)], ['Con quién', lab(CON, c.con)], ['Intereses', c.int.length ? c.int.map((v) => lab(INT, v)).join(', ') : 'Todavía no lo sé'], ['Ritmo', lab(RIT, c.ritmo)], ['Opción', c.op ? `${c.op} · ${O[c.op].titulo}${c.op === 'B' ? ' (variante conceptual)' : ''}` : 'Sin elegir']];
  const ruta = c.op === 'A' ? 'completo' : c.op === 'B' ? 'conf-b' : '';
  return `<div class="panel" id="sel"><h2 style="font-size:24px">Tu selección</h2><div class="resu" style="grid-template-columns:1fr"><div class="g"><dl>${filas.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v || 'Todavía no lo sé')}</dd>`).join('')}</dl></div></div>
    <div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}${ruta ? '?ruta=' + ruta : ''}">${ruta ? 'Pedir una propuesta con esta ruta' : 'Pedir una propuesta'}</a><button type="button" class="btn sec2" id="guardar">Guardar mi selección</button><button type="button" class="link-btn" id="imprimir">Imprimir</button></div>
    <p class="peq suave" style="margin:0">${ruta ? 'Se abrirá la solicitud con tu selección precargada; solo preguntaremos lo que falte.' : 'Elige una opción para precargarla en la solicitud.'} El resumen que se guarda es local y no incluye datos personales.</p></div>`;
}

export function vistaConfigurador() {
  const html = `
  <section class="sec"><div class="w"><p class="ante">Herramienta de orientación</p><h1>Dos formas de imaginar tu Japón.</h1><p class="lead">Compara lo que cambia y elige tu punto de partida. «Todavía no lo sé» es una respuesta válida.</p>
    <div class="conf"><aside aria-label="Tus preferencias"><div class="panel"><h2 style="font-size:22px">Tus preferencias</h2>
      <div class="campo"><label for="c-dur">Duración aproximada</label><select id="c-dur">${DUR.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>
      <div class="campo"><label for="c-con">¿Con quién viajas?</label><select id="c-con">${CON.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>
      <fieldset class="campo"><legend>Lo que te apetece</legend><div style="display:grid;gap:8px">${INT.map(([v, t]) => `<label class="opt chk"><input type="checkbox" name="c-int" value="${v}"><span class="caja">${t}</span></label>`).join('')}</div></fieldset>
      <div class="campo"><label for="c-rit">Ritmo</label><select id="c-rit">${RIT.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>
      <button type="button" class="link-btn" id="c-reset">Cambiar respuestas</button></div></aside>
    <div><div id="c-ctx"></div><p id="c-msg" role="status" aria-live="polite" class="sr"></p><div id="c-res"></div></div></div></div></section>`;
  const post = () => {
    let c = leer();
    const desde = new URLSearchParams(location.search).get('desde');
    const ctxTxt = { familia: 'Vienes de «Japón en familia». Hemos marcado «En familia» y un ritmo tranquilo, que pone primero la opción con menos cambios de alojamiento. Puedes cambiarlo a la izquierda.', kioto: 'Vienes de un lugar de Kioto. Hemos marcado «Cultura y templos»: la opción B suma una noche más en Kioto. Puedes cambiarlo a la izquierda.' }[desde];
    if (ctxTxt) { const x = document.getElementById('c-ctx'); if (x) x.innerHTML = `<p class="aviso-demo" role="note" style="margin:0 0 16px">${ctxTxt}</p>`; }
    if (c.dur || c.con || c.int.length || c.ritmo || c.op) history.replaceState(history.state, '', url(c));
    window.addEventListener('jp:antes-de-salir', () => { if (document.getElementById('c-res')) instantanea.conf = { dur: c.dur, con: c.con, int: [...c.int], ritmo: c.ritmo, op: c.op }; });
    const sync = () => { $('#c-dur').value = c.dur; $('#c-con').value = c.con; $('#c-rit').value = c.ritmo; $$('[name=c-int]').forEach((i) => (i.checked = c.int.includes(i.value))); };
    const pintar = (anuncia) => {
      ctx.conf = { dur: c.dur, con: c.con, int: [...c.int], ritmo: c.ritmo, op: c.op };
      const sinCompat = c.dur === '10' || c.dur === '12';
      let r = '';
      if (sinCompat) {
        r = `<div class="vacio" style="text-align:left"><h2 style="font-size:26px">Todavía no tenemos una combinación validada para ${c.dur} días</h2><p>Las dos opciones de ejemplo son de 15 días. Para ${c.dur} días puedes mirar la ruta pública y, si prefieres, te orientamos.</p>
          <div class="acciones"><a class="btn" href="${href(c.dur === '10' ? 'japon-viajes/esencias-de-japon/' : 'viaje-a-japon-de-12-dias/')}">Ver ${c.dur === '10' ? 'Esencias de Japón' : 'Japón imprescindible'}</a><a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Quiero que me orientéis</a></div></div>`;
      } else {
        const orden = c.ritmo === 'tranquilo' ? ['B', 'A'] : ['A', 'B'];
        r = `<div class="conf-res">${orden.map((k) => tarjeta(k, c)).join('')}</div>
          ${c.int.includes('anime') ? '<p class="aviso-demo">Anime y videojuegos: lo planteamos con tu especialista. Ambas opciones tienen 5 noches en Tokio.</p>' : ''}
          ${c.con === 'familia' ? '<p class="aviso-demo">Si viajáis en familia, indica las edades en la solicitud; la ruta se ajusta con tu especialista.</p>' : ''}
          <h2 style="font-size:26px;margin-top:28px">Comparar con claridad</h2>${tabla()}`;
      }
      r += `<div style="margin-top:24px">${resumenSeleccion(c)}</div><p class="peq suave" style="margin-top:14px">Ejemplos de orientación. Un especialista confirma la ruta y el presupuesto.</p>`;
      $('#c-res').innerHTML = r;
      if (anuncia) $('#c-msg').textContent = sinCompat ? 'Resultados actualizados: sin combinación validada para esa duración.' : 'Resultados actualizados: dos opciones de ejemplo.';
    };
    const cambiar = () => {
      c.dur = $('#c-dur').value; c.con = $('#c-con').value; c.ritmo = $('#c-rit').value; c.int = INT.map((x) => x[0]).filter((v) => $$('[name=c-int]').some((i) => i.value === v && i.checked));
      history.replaceState(history.state, '', url(c)); pintar(true);
    };
    sync(); pintar(false);
    ['#c-dur', '#c-con', '#c-rit'].forEach((s) => $(s).addEventListener('change', cambiar)); $$('[name=c-int]').forEach((i) => i.addEventListener('change', cambiar));
    $('#c-reset').addEventListener('click', () => { c = { dur: '', con: '', int: [], ritmo: '', op: '' }; sync(); history.replaceState(history.state, '', url(c)); pintar(true); $('#c-dur').focus(); });
    $('#c-res').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.op) { c.op = b.dataset.op; history.replaceState(history.state, '', url(c)); pintar(true); $(`[data-op="${c.op}"]`).focus(); $('#c-msg').textContent = `Elegiste la opción ${c.op}.`; }
      if (b.id === 'imprimir') window.print();
      if (b.id === 'guardar') {
        const t = ['Japonal · Mi selección (resumen local de orientación, sin datos personales)', '', 'Duración: ' + (lab(DUR, c.dur) || 'Todavía no lo sé'), 'Con quién: ' + (lab(CON, c.con) || 'Todavía no lo sé'), 'Intereses: ' + (c.int.map((v) => lab(INT, v)).join(', ') || 'Todavía no lo sé'), 'Ritmo: ' + (lab(RIT, c.ritmo) || 'Todavía no lo sé'), 'Opción: ' + (c.op ? c.op + ' · ' + O[c.op].titulo + (c.op === 'B' ? ' (variante conceptual, pendiente de validar)' : '') : 'Sin elegir'), '', 'Ejemplos de orientación. Un especialista confirma la ruta y el presupuesto.'].join('\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' })); a.download = 'japonal-mi-seleccion.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        $('#c-msg').textContent = 'Resumen guardado en tu dispositivo.';
      }
    });
  };
  return { html, post };
}
