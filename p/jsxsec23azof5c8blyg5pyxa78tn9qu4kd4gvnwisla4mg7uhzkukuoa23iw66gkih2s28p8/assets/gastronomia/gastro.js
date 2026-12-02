import { REST, BANDAS, COCINAS, FECHA } from './datos.js';
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BASE = document.documentElement.dataset.base || '../../';
const PESOS = { cocina: 30, cerca: 25, presu: 20, situ: 15, evid: 10 };
const CIUDADES = ['Tokio', 'Osaka', 'Kioto', 'Kanazawa'];
const NOMBRE_COC = Object.fromEntries(COCINAS);
const S = { ciudad: '', barrio: '', cocina: [], presu: 'flex', comida: 'cena', dieta: 'ninguna', situ: [], momento: 'planificar', porConsultar: false, modo: 'filtros', paso: 0, sel: null };
let FAV = [];
try { FAV = JSON.parse(sessionStorage.getItem('gc_fav') || '[]'); } catch (_) { FAV = []; }
const guardarFav = () => { try { sessionStorage.setItem('gc_fav', JSON.stringify(FAV)); } catch (_) { /* sin almacenamiento */ } };
const q = new URLSearchParams(location.search);
if (CIUDADES.includes(q.get('ciudad'))) S.ciudad = q.get('ciudad');
if (q.get('cocina') && NOMBRE_COC[q.get('cocina')]) S.cocina = [q.get('cocina')];
if (BANDAS.some((b) => b[0] === q.get('presu'))) S.presu = q.get('presu');
if (q.get('barrio')) S.barrio = q.get('barrio').slice(0, 40);

const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const PASOS = [
  ['Zona', () => `<div class="gc-f"><label for="g-ciudad">Ciudad</label><select id="g-ciudad"><option value="">Todas</option>${CIUDADES.map((c) => `<option ${S.ciudad === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
    <div class="gc-f"><label for="g-barrio">Barrio o estación (opcional)</label><input id="g-barrio" type="text" maxlength="40" value="${esc(S.barrio)}" autocomplete="off" placeholder="Por ejemplo, Namba o Katamachi"></div>
    <p class="gc-n"><button type="button" class="gc-b2" disabled>Cerca de mí</button> No activo en la demo: no pedimos tu ubicación.</p>`],
  ['Qué te apetece probar', () => `<p class="gc-n">Elige hasta tres opciones.</p><div class="gc-ch">${COCINAS.map(([k, t]) => `<label class="gc-c"><input type="checkbox" name="coc" value="${k}" ${S.cocina.includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}<label class="gc-c"><input type="checkbox" id="g-igual" ${S.cocina.length ? '' : 'checked'}><span>Me da igual</span></label></div>`],
  ['Presupuesto por persona', () => `<div class="gc-ch">${BANDAS.map(([k, t]) => `<label class="gc-c"><input type="radio" name="pre" value="${k}" ${S.presu === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
    <div class="gc-ch" style="margin-top:10px">${[['almuerzo', 'Almuerzo'], ['cena', 'Cena']].map(([k, t]) => `<label class="gc-c"><input type="radio" name="com" value="${k}" ${S.comida === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
    <p class="gc-n">Franjas orientativas, no precios garantizados. Solo se filtra con las etiquetas de precio que da la fuente.</p>`],
  ['Dieta y alergias', () => `<div class="gc-ch">${[['ninguna', 'Sin restricciones'], ['pref', 'Una preferencia (vegetariano, vegano, halal, sin gluten)'], ['alergia', 'Una alergia o intolerancia concreta']].map(([k, t]) => `<label class="gc-c"><input type="radio" name="die" value="${k}" ${S.dieta === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
    <p class="gc-n">Esta respuesta no sale de tu navegador: no se envía, no se guarda y no va a la dirección de la página. Una preferencia o alergia se trata como requisito de seguridad: si no hay confirmación del local, no se recomienda.</p>`],
  ['Situación', () => `<div class="gc-ch">${[['barrio', 'Ambiente de barrio'], ['ingles', 'Atención o menú en inglés'], ['familias', 'Apto para familias']].map(([k, t]) => `<label class="gc-c"><input type="checkbox" name="sit" value="${k}" ${S.situ.includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div><p class="gc-n">Solo, en pareja o en grupo no cambia el orden: la fuente no distingue esos casos.</p>`],
  ['Momento', () => `<div class="gc-ch">${[['ahora', 'Ahora'], ['hoy', 'Hoy'], ['fecha', 'Una fecha'], ['planificar', 'Planificar']].map(([k, t]) => `<label class="gc-c"><input type="radio" name="mom" value="${k}" ${S.momento === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div><p class="gc-n">No mostramos «abierto ahora»: la demo no tiene un horario validado en directo. Los horarios indicados por las fuentes turísticas están en cada ficha, para confirmar.</p>`],
];

function evaluar() {
  const dura = [], res = [], fuera = [];
  for (const r of REST) {
    const motivos = [], conf = [];
    if (S.ciudad && r.ciudad !== S.ciudad) { fuera.push([r, `Está en ${r.ciudad}, no en ${S.ciudad}.`]); continue; }
    if (S.cocina.length) { const ok = S.cocina.filter((c) => r.cocina.includes(c)); if (!ok.length) { fuera.push([r, r.cocina.length ? 'La cocina no coincide.' : 'No consta qué cocina sirve.']); continue; } motivos.push('Cocina: ' + ok.map((c) => NOMBRE_COC[c]).join(', ')); }
    if (S.presu !== 'flex') { if (!r.banda) { fuera.push([r, 'No hay una etiqueta de precio confirmada para esta franja.']); continue; } if (!r.banda.includes(S.presu)) { fuera.push([r, 'La etiqueta de precio de la fuente no encaja con esta franja.']); continue; } motivos.push('Precio: la fuente lo etiqueta en esta franja'); }
    if (S.dieta !== 'ninguna' && !S.porConsultar) { fuera.push([r, 'No hay confirmación de dieta o alergias: no se recomienda.']); continue; }
    // puntuación con pesos renormalizados
    let sc = 0, tw = 0;
    if (S.cocina.length) { tw += PESOS.cocina; sc += PESOS.cocina * (S.cocina.filter((c) => r.cocina.includes(c)).length / S.cocina.length); }
    if (S.barrio) { const m = norm(r.barrio).includes(norm(S.barrio)) || norm(S.barrio).includes(norm(r.barrio)); tw += PESOS.cerca; sc += m ? PESOS.cerca : 0; if (m) motivos.push('Barrio: ' + r.barrio); }
    else if (S.ciudad) { tw += PESOS.cerca; sc += PESOS.cerca * 0.6; motivos.push('Ciudad: ' + r.ciudad); }
    if (S.presu !== 'flex') { tw += PESOS.presu; sc += PESOS.presu; }
    if (S.situ.length) { const ok = S.situ.filter((s) => r.situ.includes(s)); tw += PESOS.situ; sc += PESOS.situ * (ok.length / S.situ.length); if (ok.length) motivos.push('Situación: ' + ok.map((s) => ({ barrio: 'ambiente de barrio', ingles: 'inglés indicado', familias: 'apto para familias' }[s])).join(', ')); }
    tw += PESOS.evid; sc += PESOS.evid * (r.info / 5);
    conf.push('Horario, precio actual y reserva: confirmar con el local o la fuente.');
    if (r.tipo !== 'ficha') conf.push('Es ' + (r.tipo === 'zona' ? 'una zona' : 'un conjunto') + ': hay que elegir un local concreto.');
    if (r.idiomaNota) conf.push(r.idiomaNota);
    conf.push('Alergias e ingredientes: no verificados.');
    (S.dieta !== 'ninguna' ? dura : res).push({ r, motivos, conf, pts: tw ? Math.round((sc / tw) * 100) : 0 });
  }
  res.sort((a, b) => b.pts - a.pts); dura.sort((a, b) => b.pts - a.pts);
  return { res, dura, fuera };
}

const nivel = (n) => ['', 'Muy básico', 'Básico', 'Básico', 'Algo más', 'Completo'][n] || 'Básico';
const tarj = (e, i) => { const r = e.r, fav = FAV.includes(r.id); return `<article class="gc-t" id="t-${r.id}" data-id="${r.id}">
  <p class="gc-et">${r.tipo === 'ficha' ? 'Candidato a ficha' : r.tipo === 'zona' ? 'Zona' : 'Conjunto'} · ${esc(r.ciudad)} · ${esc(r.barrio)}</p>
  <h3>${esc(r.nombre)}</h3><p>${esc(r.resumen)}</p>
  <p class="gc-pq"><b>Por qué encaja:</b> ${e.motivos.length ? esc(e.motivos.join(' · ')) : 'Coincide con tus filtros actuales.'}</p>
  <details><summary>Qué debes confirmar</summary><ul>${e.conf.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></details>
  <p class="gc-pq">Nivel de información: <b>${nivel(r.info)}</b> · Datos de ${esc(r.fuente.n)}, consultados el ${FECHA}</p>
  <div class="gc-ac">${r.tipo === 'ficha' ? `<a class="gc-b" href="${esc(r.id)}/">Ver ficha</a>` : ''}<button type="button" class="gc-b2" data-fav="${r.id}" aria-pressed="${fav}">${fav ? 'Guardado en tu mapa' : 'Guardar'}</button><a class="gc-b2" href="${esc(r.fuente.u)}" target="_blank" rel="noopener">Consultar fuente oficial<span class="sr"> (se abre en otra pestaña)</span></a></div>
  <p class="gc-pq">Reserva: sin enlace oficial verificado.</p></article>`; };

function esquema(lista) {
  const ciudades = CIUDADES.filter((c) => lista.some((e) => e.r.ciudad === c));
  if (!ciudades.length) return '';
  return `<div class="gc-mapas">${ciudades.map((c) => {
    const pts = lista.filter((e) => e.r.ciudad === c); const all = REST.filter((r) => r.ciudad === c);
    const la = all.map((r) => r.coords[0]), lo = all.map((r) => r.coords[1]);
    const mnla = Math.min(...la) - 0.012, mxla = Math.max(...la) + 0.012, mnlo = Math.min(...lo) - 0.012, mxlo = Math.max(...lo) + 0.012;
    const X = (v) => 30 + ((v - mnlo) / (mxlo - mnlo)) * 240, Y = (v) => 110 - ((v - mnla) / (mxla - mnla)) * 90;
    return `<figure class="gc-m"><svg viewBox="0 0 300 130" role="group" aria-label="Esquema de zonas de ${c}"><rect x="1" y="1" width="298" height="128" rx="12" fill="#FFFDF8" stroke="#E3D5C3"/>${(() => { const vistos = {}, etiq = {}; return pts.map((e) => { const r = e.r, k = r.coords.join(','), n = (vistos[k] = (vistos[k] || 0) + 1) - 1, ang = n * 2.4, x0 = X(r.coords[1]) + (n ? Math.cos(ang) * 9 : 0), y0 = Y(r.coords[0]) + (n ? Math.sin(ang) * 9 : 0), x = Math.min(285, Math.max(15, x0)), y = Math.min(118, Math.max(12, y0)), on = S.sel === r.id, izq = x > 170, primera = !etiq[r.barrio] && (etiq[r.barrio] = 1); return `<g class="gc-pt" tabindex="0" role="button" aria-label="${esc(r.nombre)}, ${esc(r.barrio)}" aria-pressed="${on}" data-id="${r.id}"><circle cx="${x}" cy="${y}" r="${on ? 10 : 6}" fill="${on ? '#2A2422' : '#A83A2A'}"/>${primera ? `<text x="${izq ? x - 12 : x + 12}" y="${y + 4}" text-anchor="${izq ? 'end' : 'start'}" font-size="10" fill="#2A2422">${esc(r.barrio.length > 22 ? r.barrio.slice(0, 21) + '…' : r.barrio)}</text>` : ''}</g>`; }).join(''); })()}</svg><figcaption>${c}: esquema de zonas. Posición aproximada del barrio, no es un mapa de calles.</figcaption></figure>`;
  }).join('')}</div>`;
}

function pintarResultados() {
  const { res, dura, fuera } = evaluar(); const out = $('#g-res');
  let h = `<h2 id="g-rt" tabindex="-1">${res.length ? `${res.length} ${res.length === 1 ? 'coincidencia' : 'coincidencias'}` : 'Sin coincidencias con estos filtros'}</h2>`;
  if (S.dieta !== 'ninguna') h += `<div class="gc-aviso" role="note"><strong>Alergia o dieta indicada.</strong> Ninguno de los candidatos tiene confirmación de ingredientes ni de contaminación cruzada, así que no se recomienda ninguno como compatible. Nunca relajamos esta condición por comodidad o precio. <a href="https://www.japan.travel/es/es/story/alergias-medicacion-y-dietas/" target="_blank" rel="noopener">Tarjetas y consejos oficiales de JNTO<span class="sr"> (se abre en otra pestaña)</span></a>.<label class="gc-c" style="margin-top:10px"><input type="checkbox" id="g-pc" ${S.porConsultar ? 'checked' : ''}><span>Mostrar aparte los lugares «por consultar»</span></label></div>`;
  if (dura.length) h += `<h3>Por consultar con el local (no confirmados para tu dieta)</h3><div class="gc-ls">${dura.map(tarj).join('')}</div>`;
  if (!res.length && S.dieta === 'ninguna') h += `<p>Qué falta: ${fuera.length ? 'estos candidatos quedan fuera.' : 'no hay candidatos.'}</p><ul>${fuera.map(([r, m]) => `<li><b>${esc(r.nombre)}</b>: ${esc(m)}</li>`).join('')}</ul><p><button type="button" class="gc-b2" id="g-flex">Probar con presupuesto flexible y cualquier cocina</button></p>`;
  const todos = res.length ? res : [];
  if (todos.length) h += `<div class="gc-dos"><div><h3>Primeras coincidencias</h3><div class="gc-ls" id="g-lista">${todos.slice(0, 3).map(tarj).join('')}</div>${todos.length > 3 ? `<h3>El resto de la lista</h3><div class="gc-ls">${todos.slice(3).map(tarj).join('')}</div>` : ''}</div><div><h3>Dónde están</h3>${esquema(todos)}</div></div>`;
  h += `<p class="gc-n">Muestra con ${REST.length} candidatos de ejemplo (${REST.filter((r) => r.tipo === 'ficha').length} fichas posibles y ${REST.filter((r) => r.tipo !== 'ficha').length} zonas o conjuntos). No es un directorio completo ni una selección de los mejores.</p>`;
  out.innerHTML = h;
  document.getElementById('g-estado').textContent = `${res.length} coincidencias`;
}

function pintarFav() {
  const el = $('#g-fav'); const l = FAV.map((id) => REST.find((r) => r.id === id)).filter(Boolean);
  el.innerHTML = `<h2>Tu mapa de sabores</h2>${l.length ? `<ul class="gc-fl">${l.map((r) => `<li><span>${esc(r.nombre)} · ${esc(r.barrio)}, ${esc(r.ciudad)}</span><button type="button" class="gc-b2" data-quitar="${r.id}">Quitar<span class="sr"> ${esc(r.nombre)}</span></button></li>`).join('')}</ul><p><button type="button" class="gc-b2" id="g-copiar">Copiar la lista para compartir</button> <span id="g-ok" role="status"></span></p>` : '<p class="gc-n">Todavía no has guardado nada. Se guarda solo en esta pestaña, sin cuenta, y se borra al cerrarla.</p>'}`;
}

function pintarForm() {
  const f = $('#g-form'); const test = S.modo === 'test';
  f.innerHTML = PASOS.map(([t, fn], i) => `<fieldset class="gc-p" ${test && i !== S.paso ? 'hidden' : ''}><legend>${test ? `Pregunta ${i + 1} de 6 · ` : `${i + 1}. `}${t}</legend>${fn()}</fieldset>`).join('')
    + (test ? `<div class="gc-ac"><button type="button" class="gc-b2" id="g-atras" ${S.paso === 0 ? 'disabled' : ''}>Atrás</button>${S.paso < 5 ? '<button type="button" class="gc-b" id="g-sig">Continuar</button>' : '<button type="button" class="gc-b" id="g-ver">Ver resultados</button>'}</div>` : '');
  $('#g-modo').textContent = test ? 'Ver todos los filtros' : 'Hacer el test paso a paso';
  $('#g-modo').setAttribute('aria-pressed', String(test));
  const pr = $('#g-prog'); pr.hidden = !test; pr.value = S.paso + 1;
}
function leer() {
  S.ciudad = $('#g-ciudad') ? $('#g-ciudad').value : S.ciudad;
  S.barrio = $('#g-barrio') ? $('#g-barrio').value.trim() : S.barrio;
  const cs = [...document.querySelectorAll('input[name=coc]:checked')].map((i) => i.value); if (cs.length) S.cocina = cs.slice(0, 3);
  const pre = document.querySelector('input[name=pre]:checked'); if (pre) S.presu = pre.value;
  const com = document.querySelector('input[name=com]:checked'); if (com) S.comida = com.value;
  const die = document.querySelector('input[name=die]:checked'); if (die) S.dieta = die.value; if (S.dieta === 'ninguna') S.porConsultar = false;
  if (document.querySelector('input[name=sit]') ) S.situ = [...document.querySelectorAll('input[name=sit]:checked')].map((i) => i.value);
  const mom = document.querySelector('input[name=mom]:checked'); if (mom) S.momento = mom.value;
}
export function iniciar() {
  pintarForm(); pintarResultados(); pintarFav();
  const root = document.body;
  root.addEventListener('change', (e) => {
    if (e.target.id === 'g-igual') { S.cocina = []; pintarForm(); pintarResultados(); return; }
    if (e.target.name === 'coc') { const ch = [...document.querySelectorAll('input[name=coc]:checked')]; if (ch.length > 3) { e.target.checked = false; document.getElementById('g-estado').textContent = 'Máximo tres opciones'; return; } S.cocina = ch.map((i) => i.value); const ig = $('#g-igual'); if (ig) ig.checked = !S.cocina.length; pintarResultados(); return; }
    if (e.target.id === 'g-pc') { S.porConsultar = e.target.checked; pintarResultados(); return; }
    if (e.target.closest('#g-form')) { leer(); pintarResultados(); if (e.target.name === 'die') pintarResultados(); }
  });
  root.addEventListener('input', (e) => { if (e.target.id === 'g-barrio') { S.barrio = e.target.value.trim(); pintarResultados(); } });
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button,[data-id]'); if (!t) return;
    if (t.id === 'g-modo') { leer(); S.modo = S.modo === 'test' ? 'filtros' : 'test'; S.paso = 0; pintarForm(); return; }
    if (t.id === 'g-sig') { leer(); S.paso++; pintarForm(); $('#g-form legend:not([hidden])') ; document.querySelector('fieldset:not([hidden]) input,fieldset:not([hidden]) select')?.focus(); return; }
    if (t.id === 'g-atras') { leer(); S.paso--; pintarForm(); document.querySelector('fieldset:not([hidden]) input,fieldset:not([hidden]) select')?.focus(); return; }
    if (t.id === 'g-ver') { leer(); S.modo = 'filtros'; pintarForm(); pintarResultados(); $('#g-rt').focus(); $('#g-rt').scrollIntoView(); return; }
    if (t.id === 'g-flex') { S.presu = 'flex'; S.cocina = []; S.dieta = 'ninguna'; pintarForm(); pintarResultados(); return; }
    if (t.dataset.fav) { const id = t.dataset.fav; FAV = FAV.includes(id) ? FAV.filter((x) => x !== id) : FAV.concat(id); guardarFav(); pintarResultados(); pintarFav(); return; }
    if (t.dataset.quitar) { FAV = FAV.filter((x) => x !== t.dataset.quitar); guardarFav(); pintarResultados(); pintarFav(); return; }
    if (t.id === 'g-copiar') { const txt = 'Mi mapa de sabores en Japón:\n' + FAV.map((id) => { const r = REST.find((x) => x.id === id); return '- ' + r.nombre + ' (' + r.barrio + ', ' + r.ciudad + ')'; }).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { $('#g-ok').textContent = 'Lista copiada'; }, () => { $('#g-ok').textContent = 'No se pudo copiar'; }); return; }
    if (t.dataset.id && t.closest('.gc-pt')) { S.sel = S.sel === t.dataset.id ? null : t.dataset.id; pintarResultados(); const c = document.getElementById('t-' + S.sel); if (c) { c.classList.add('gc-sel'); c.scrollIntoView({ block: 'center' }); } }
  });
  root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gc-pt')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
}
