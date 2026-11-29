/* Descubre Japón (demo): una sola URL con diez experiencias en anclas. Solo «Un día en Japón» tiene contenido; el resto se declara «en preparación».
   Guardar un interés es local al navegador, no envía nada. Sin cuentas, sin puntos, sin datos personales. */
import { esc, href, $, $$, log } from './util.js';
import { CATS, EXPERIENCIAS, PERFILES, DIA, ZONAS, TIPOS_CASA, CASA, SUPER_CATS, SUPER } from './descubre-datos.js';

const K = 'jp-descubre-v1';
let mem = []; let okAlm = true;
const leer = () => { try { const v = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(v) ? v : []; } catch (_) { okAlm = false; return mem; } };
const escribir = (l) => { mem = l; try { localStorage.setItem(K, JSON.stringify(l)); okAlm = true; } catch (_) { okAlm = false; } };
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const E = { q: '', cat: '', perfil: 'oficina', i: 0, comp: false, otro: 'estudiante', tipo: 'u', zona: 'genkan', obj: null, sc: '', sd: '', st: '', sll: false, sp: null };
const PF = Object.fromEntries(PERFILES.map((p) => [p[0], p]));
const clave = (p) => ({ estudiante: 'e', oficina: 'o', familia: 'f' }[p]);

const tarjeta = (x) => `<li class="dj-c" data-cat="${x.cat}" data-id="${x.id}"><a href="#${x.id}" data-exp="${x.id}" class="dj-ca">
  <span class="dj-n">${x.n}</span><span class="dj-t">${esc(x.t)}</span><span class="dj-i">${esc(x.intro)}</span>
  <span class="dj-e ${x.estado === 'revisar' ? 'ok' : ''}">${x.estado === 'revisar' ? 'Disponible en la demo' : 'En preparación'}</span></a></li>`;

function guardarBtn(id, txt) {
  const g = leer().includes(id);
  return `<button type="button" class="btn sec2 dj-g" data-g="${esc(id)}" data-txt="${esc(txt)}" aria-pressed="${g ? 'true' : 'false'}">${g ? 'Guardado en Mi Japón por descubrir' : 'Guardar interés'}</button>`;
}

function momento() {
  const m = DIA[E.i]; const k = clave(E.perfil); const k2 = clave(E.otro);
  const col = (p, kk) => `<div class="dj-col"><h4>${esc(PF[p][1])}</h4><p>${esc(m[kk])}</p></div>`;
  return `<div class="dj-fase dj-${m.fase}"><p class="dj-h">${m.h}</p><h3>${esc(m.t)}</h3></div>
    ${E.comp ? `<div class="dj-comp">${col(E.perfil, k)}${col(E.otro, k2)}</div>` : `<p class="dj-que">${esc(m[k])}</p>`}
    <dl class="dj-dl"><dt>Qué lo condiciona</dt><dd>${esc(m.cond)}</dd><dt>Dato cultural</dt><dd>${esc(m.dato)}</dd></dl>
    <div class="dj-acc"><button type="button" class="btn sec2" data-comp aria-pressed="${E.comp}">${E.comp ? 'Quitar comparación' : 'Comparar con otro perfil'}</button>
    ${E.comp ? `<label class="dj-lab">Comparar con <select id="dj-otro">${PERFILES.filter((p) => p[0] !== E.perfil).map((p) => `<option value="${p[0]}" ${E.otro === p[0] ? 'selected' : ''}>${esc(p[1])}</option>`).join('')}</select></label>` : ''}
    ${guardarBtn('un-dia:' + m.h, `Un día en Japón · ${m.h} ${m.t}`)}</div>`;
}

function unDia() {
  return `<p class="aviso-demo" role="note"><strong>Recreación didáctica.</strong> No describe a todos los japoneses ni es estadística: son ejemplos orientativos, redactados como demostración y pendientes de revisión editorial y de fuentes.</p>
  <div class="dj-per" role="group" aria-label="Perfil">${PERFILES.map((p) => `<button type="button" class="jc-chip" data-perfil="${p[0]}" aria-pressed="${E.perfil === p[0]}"><b>${esc(p[1])}</b><small>${esc(p[2])}</small></button>`).join('')}</div>
  <div class="dj-lin" role="group" aria-label="Hora del día">${DIA.map((m, i) => `<button type="button" class="dj-hb dj-${m.fase}" data-i="${i}" aria-pressed="${E.i === i}"><span>${m.h}</span></button>`).join('')}</div>
  <div id="dj-mom" tabindex="-1" aria-live="polite">${momento()}</div>
  <p class="dj-no"><strong>No todo Japón vive igual.</strong> Cambia el perfil o compáralo: la misma hora puede ser muy distinta según la edad, la ciudad y el hogar.</p>`;
}


/* ---------- 02 · Casa ---------- */
function casa() {
  const lista = CASA.filter((o) => o.z === E.zona && o.tipos.includes(E.tipo));
  const tipoT = TIPOS_CASA.find((t) => t[0] === E.tipo);
  const fichas = lista.map((o) => { const ab = E.obj === o.id; return `<li class="dj-o"><button type="button" class="dj-ob" data-obj="${o.id}" aria-expanded="${ab}"><span class="dj-on">${esc(o.n)}</span><span lang="ja" class="dj-oj">${esc(o.jp)}</span><span class="dj-or" lang="ja-Latn">${esc(o.ro)}</span></button>
    ${ab ? `<div class="dj-od"><p><strong>Qué es.</strong> ${esc(o.que)}</p><p><strong>Para qué sirve.</strong> ${esc(o.uso)}</p><p class="dj-haz"><strong>Qué haces tú.</strong> ${esc(o.haz)}</p>${guardarBtn('una-casa:' + o.id, 'Casa · ' + o.n)}</div>` : ''}</li>`; }).join('');
  return `<p class="aviso-demo" role="note"><strong>Demostración.</strong> Un recorrido orientativo: no todos los hogares son iguales ni todos tienen tatami. Una vivienda y un alojamiento turístico no son lo mismo. Contenido pendiente de revisión editorial.</p>
  <h3>1 · Elige dónde estás</h3><div class="dj-per" role="group" aria-label="Tipo de vivienda">${TIPOS_CASA.map((t) => `<button type="button" class="jc-chip" data-tipo="${t[0]}" aria-pressed="${E.tipo === t[0]}"><b>${esc(t[1])}</b><small>${esc(t[2])}</small></button>`).join('')}</div>
  <h3>2 · Elige una zona</h3><div class="dj-lin" role="group" aria-label="Zona de la casa">${ZONAS.map((z) => `<button type="button" class="dj-zb" data-zona="${z[0]}" aria-pressed="${E.zona === z[0]}">${esc(z[1])}</button>`).join('')}</div>
  <h3>3 · Toca un objeto</h3><p class="peq suave">${esc(tipoT[1])}: ${lista.length ? lista.length + (lista.length === 1 ? ' objeto' : ' objetos') + ' en esta zona.' : ''}</p>
  ${lista.length ? `<ul class="dj-ol">${fichas}</ul>` : `<p class="dj-prep">En este tipo de alojamiento no es habitual encontrar objetos de esta zona. Prueba con otra zona u otro tipo.</p>`}`;
}

/* ---------- 03 · Supermercado ---------- */
const sFiltro = () => SUPER.filter((p) => (!E.sc || p.c === E.sc) && (!E.sd || p.d === E.sd) && (!E.st || p.t === E.st) && (!E.sll || p.ll));
function supermercado() {
  const l = sFiltro(); const chip = (k, v, t, act) => `<button type="button" class="jc-chip" data-sf="${k}" data-v="${v}" aria-pressed="${act}">${esc(t)}</button>`;
  const tarjetas = l.map((p) => { const ab = E.sp === p.id; return `<li class="dj-p"><button type="button" class="dj-pb" data-prod="${p.id}" aria-expanded="${ab}"><span class="dj-pn">${esc(p.n)}</span><span lang="ja" class="dj-oj">${esc(p.jp)}</span><span class="dj-or" lang="ja-Latn">${esc(p.ro)}</span></button>
    ${ab ? `<div class="dj-od"><p><strong>Qué es.</strong> ${esc(p.que)}</p><p><strong>Cómo se toma.</strong> ${esc(p.come)}</p><p><strong>Qué mirar en el envase.</strong> ${esc(p.mira)}</p><p><strong>Dónde encaja.</strong> ${esc(p.encaja)}</p>
    <p class="dj-al"><strong>Alérgenos:</strong> lo que indicamos es orientativo. La etiqueta del producto manda; si tienes alguna alergia, compruébala siempre.</p>${guardarBtn('supermercado:' + p.id, 'Supermercado · ' + p.n)}</div>` : ''}</li>`; }).join('');
  return `<p class="aviso-demo" role="note"><strong>Demostración.</strong> Treinta productos de ejemplo, sin precios ni compra real. Los ingredientes son orientativos: no garantizamos que un producto esté libre de ningún alérgeno. Contenido pendiente de revisión editorial.</p>
  <h3>Filtra como si recorrieras los pasillos</h3>
  <div class="jc-chips" role="group" aria-label="Categoría">${chip('sc', '', 'Todo', !E.sc)}${SUPER_CATS.map((c) => chip('sc', c[0], c[1], E.sc === c[0])).join('')}</div>
  <div class="jc-chips" role="group" aria-label="Sabor">${chip('sd', 'd', 'Dulce', E.sd === 'd')}${chip('sd', 's', 'Salado', E.sd === 's')}</div>
  <div class="jc-chips" role="group" aria-label="Temperatura">${chip('st', 'f', 'Frío', E.st === 'f')}${chip('st', 'c', 'Caliente', E.st === 'c')}${chip('st', 'a', 'Ambiente', E.st === 'a')}</div>
  <div class="jc-chips"><button type="button" class="jc-chip" data-sll aria-pressed="${E.sll}">Para llevar</button><button type="button" class="btn sec2" data-slimpiar>Quitar filtros</button></div>
  <p class="jc-n" role="status" aria-live="polite">${l.length} ${l.length === 1 ? 'producto' : 'productos'}</p>
  ${l.length ? `<ul class="dj-pl">${tarjetas}</ul>` : '<p class="dj-prep">Ningún producto cumple esos filtros a la vez. Quita alguno.</p>'}`;
}

const CUERPO = { 'un-dia': unDia, 'una-casa': casa, supermercado };
function seccion(x) {
  const cuerpo = CUERPO[x.id] ? `<div class="dj-cuerpo" id="dj-cuerpo-${x.id}">${CUERPO[x.id]()}</div>` : `<p class="dj-prep">Esta experiencia aún no está construida. No la publicamos hasta tener contenido verificado, fuentes y derechos de imagen: preferimos una tarjeta honesta a una página vacía.</p>`;
  return `<section class="dj-s" id="${x.id}" data-sec="${x.id}" hidden aria-labelledby="dj-h-${x.id}"><p class="dj-vol"><a href="#" data-todas class="btn sec2">Todas las experiencias</a></p>
    <p class="ante">${x.n} · ${esc(CATS.find((c) => c[0] === x.cat)[1])}</p><h2 id="dj-h-${x.id}" tabindex="-1">${esc(x.t)}</h2><p class="lead">${esc(x.intro)}</p>${cuerpo}
    <div class="dj-pie">${guardarBtn(x.id, x.t)}<span class="dj-sig">${(() => { const i = EXPERIENCIAS.indexOf(x); const a = EXPERIENCIAS[i - 1], b = EXPERIENCIAS[i + 1]; return `${a ? `<a href="#${a.id}" data-exp="${a.id}">« ${esc(a.t)}</a>` : ''}${b ? `<a href="#${b.id}" data-exp="${b.id}">${esc(b.t)} »</a>` : ''}`; })()}</span></div></section>`;
}

export function vistaDescubre() {
  const html = `<section class="sec dj"><div class="w" style="max-width:1100px">
  <nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <span aria-current="page">Descubre Japón</span></nav>
  <div id="dj-ind"><p class="ante">Cultura y vida cotidiana</p><h1>Descubre Japón</h1><p class="lead">El Japón que todavía no conoces. Explora cómo vive, come, celebra y se expresa un país fascinante antes de viajar.</p>
  <p class="aviso-demo" role="note"><strong>Demo.</strong> Una experiencia está construida («Un día en Japón»); las otras nueve están anunciadas como en preparación. Sin registro y sin enviar datos.</p>
  <div class="dj-bus" role="search"><label for="dj-q">Busca un tema</label><input type="search" id="dj-q" placeholder="Por ejemplo: baño, bentō, festival" autocomplete="off"></div>
  <div class="jc-chips" role="group" aria-label="Filtrar por tema">${CATS.map(([v, t]) => `<button type="button" class="jc-chip" data-cat="${v}" aria-pressed="${E.cat === v}">${esc(t)}</button>`).join('')}</div>
  <p id="dj-n" class="jc-n" role="status" aria-live="polite"></p>
  <ul class="dj-ul" id="dj-ul">${EXPERIENCIAS.map(tarjeta).join('')}</ul>
  <p class="dj-vacio" id="dj-vacio" hidden>No hay experiencias con ese tema. Prueba otra palabra o quita el filtro.</p>
  <p class="dj-her"><a class="btn sec2" href="${href('japones-y-costumbres/')}">Aprende japonés y entiende las señales</a> <span class="suave">Herramienta hermana, no una undécima experiencia.</span></p>
  <p class="dj-sel"><button type="button" class="btn sec2" id="dj-ver">Ver Mi Japón por descubrir (<span id="dj-cnt">0</span>)</button></p>
  <dialog id="dj-dlg" class="jc-dlg" aria-labelledby="dj-dlg-t"></dialog></div>
  ${EXPERIENCIAS.map(seccion).join('')}
  <p class="peq suave" style="margin-top:24px">También: <a href="${href('viajar-a-japon/')}">Guías de Japón</a> · <a href="${href('como-moverte-por-japon/')}">Cómo moverte por Japón</a> · <a href="${href('telefonos-utiles-japon/')}">Teléfonos útiles</a></p></div></section>`;
  return { titulo: 'Descubre Japón: cultura, vida cotidiana y experiencias interactivas | Japonal', html, post: montar };
}

function montar() {
  const raiz = $('.dj'); if (!raiz) return;
  const cuenta = () => { const c = $('#dj-cnt'); if (c) c.textContent = String(leer().length); };
  const filtrar = () => {
    const t = norm(E.q).split(/\s+/).filter(Boolean); let n = 0;
    $$('.dj-c').forEach((li) => { const x = EXPERIENCIAS.find((e) => e.id === li.dataset.id); const b = norm(x.t + ' ' + x.intro + ' ' + x.clave);
      const ok = (!E.cat || x.cat === E.cat) && t.every((w) => b.includes(w)); li.hidden = !ok; if (ok) n++; });
    $('#dj-n').textContent = `${n} ${n === 1 ? 'experiencia' : 'experiencias'}`; $('#dj-vacio').hidden = n > 0;
  };
  const pintaDia = () => { const s = $('#un-dia'); if (!s) return; $('#dj-mom').innerHTML = momento();
    $$('[data-perfil]', s).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.perfil === E.perfil))); $$('.dj-hb', s).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === E.i))); };
  const mostrar = () => {
    const id = decodeURIComponent((location.hash || '').slice(1)); const hay = EXPERIENCIAS.some((x) => x.id === id);
    $('#dj-ind').hidden = hay; $$('.dj-s').forEach((s) => { s.hidden = s.dataset.sec !== id; });
    if (hay) { log('descubre_open', { id }); const h = $('#dj-h-' + id); if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start' }); } } else window.scrollTo(0, 0);
    $$('.dj-g').forEach((b) => { const g = leer().includes(b.dataset.g); b.setAttribute('aria-pressed', String(g)); b.textContent = g ? 'Guardado en Mi Japón por descubrir' : 'Guardar interés'; });
  };
  window.addEventListener('hashchange', mostrar); filtrar(); cuenta(); mostrar();
  $('#dj-q').addEventListener('input', (e) => { E.q = e.target.value; filtrar(); });
  raiz.addEventListener('click', (e) => {
    const t = e.target; const c = t.closest('[data-cat]'); if (c && c.tagName === 'BUTTON') { E.cat = c.dataset.cat; $$('.jc-chip[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === E.cat))); filtrar(); return; }
    if (t.closest('[data-todas]')) { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); mostrar(); return; }
    const p = t.closest('[data-perfil]'); if (p) { E.perfil = p.dataset.perfil; if (E.otro === E.perfil) E.otro = PERFILES.find((x) => x[0] !== E.perfil)[0]; pintaDia(); return; }
    const h = t.closest('.dj-hb'); if (h) { E.i = Number(h.dataset.i); pintaDia(); return; }
    if (t.closest('[data-comp]')) { E.comp = !E.comp; pintaDia(); return; }
    const rep = (id, sel) => { const c = $('#dj-cuerpo-' + id); if (!c) return; c.innerHTML = CUERPO[id](); if (sel) { const f = c.querySelector(sel); if (f) f.focus({ preventScroll: true }); } };
    const tp = t.closest('[data-tipo]'); if (tp) { E.tipo = tp.dataset.tipo; E.obj = null; rep('una-casa', '[data-tipo="' + E.tipo + '"]'); return; }
    const zn = t.closest('[data-zona]'); if (zn) { E.zona = zn.dataset.zona; E.obj = null; rep('una-casa', '[data-zona="' + E.zona + '"]'); return; }
    const ob = t.closest('[data-obj]'); if (ob) { E.obj = E.obj === ob.dataset.obj ? null : ob.dataset.obj; if (E.obj) log('descubre_item', { id: 'casa:' + E.obj }); rep('una-casa', '[data-obj="' + ob.dataset.obj + '"]'); return; }
    const sf = t.closest('[data-sf]'); if (sf) { const k = sf.dataset.sf, v = sf.dataset.v; if (k === 'sc') E.sc = v; else E[k] = E[k] === v ? '' : v; E.sp = null; rep('supermercado', '[data-sf="' + k + '"][data-v="' + v + '"]'); return; }
    if (t.closest('[data-sll]')) { E.sll = !E.sll; E.sp = null; rep('supermercado', '[data-sll]'); return; }
    if (t.closest('[data-slimpiar]')) { E.sc = E.sd = E.st = ''; E.sll = false; E.sp = null; rep('supermercado', '[data-sf]'); return; }
    const pr = t.closest('[data-prod]'); if (pr) { E.sp = E.sp === pr.dataset.prod ? null : pr.dataset.prod; if (E.sp) log('descubre_item', { id: 'super:' + E.sp }); rep('supermercado', '[data-prod="' + pr.dataset.prod + '"]'); return; }
    const g = t.closest('.dj-g'); if (g) { const l = leer(); const id = g.dataset.g; const n = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]; escribir(n); if (n.includes(id)) log('descubre_save', { id }); mostrar(); cuenta(); return; }
    if (t.closest('#dj-ver')) { abrirSel(); }
  });
  raiz.addEventListener('change', (e) => { if (e.target.id === 'dj-otro') { E.otro = e.target.value; pintaDia(); } });
  const NOMBRES = () => { const m = {}; EXPERIENCIAS.forEach((x) => { m[x.id] = x.t; }); DIA.forEach((d) => { m['un-dia:' + d.h] = `Un día en Japón · ${d.h} ${d.t}`; }); CASA.forEach((o) => { m['una-casa:' + o.id] = 'Casa · ' + o.n; }); SUPER.forEach((p) => { m['supermercado:' + p.id] = 'Supermercado · ' + p.n; }); return m; };
  function abrirSel() {
    const d = $('#dj-dlg'); const l = leer(); const nom = NOMBRES();
    d.innerHTML = `<div class="jc-d"><h2 id="dj-dlg-t" tabindex="-1">Mi Japón por descubrir</h2>${l.length ? `<ul>${l.map((id) => `<li>${esc(nom[id] || id)}</li>`).join('')}</ul><p class="peq suave">Se guarda solo en este navegador: puede desaparecer si borras los datos o cambias de dispositivo.${okAlm ? '' : ' Aquí no se ha podido guardar; se pierde al recargar.'}</p><div class="dj-acc"><button type="button" class="btn" id="dj-copiar">Copiar la lista</button><button type="button" class="btn sec2" id="dj-vaciar">Vaciar</button></div><p id="dj-cm" class="peq suave" role="status"></p>` : '<p>Aún no has guardado nada. Usa «Guardar interés» en cualquier experiencia o momento.</p>'}
      <form method="dialog" class="jc-cerrar"><button class="btn sec2">Cerrar</button></form></div>`;
    d.showModal();
    const cp = $('#dj-copiar'); if (cp) cp.onclick = async () => { const txt = 'Mi Japón por descubrir:\n' + l.map((id) => '- ' + (nom[id] || id)).join('\n'); try { await navigator.clipboard.writeText(txt); $('#dj-cm').textContent = 'Lista copiada.'; log('descubre_copy', { n: l.length }); } catch (_) { $('#dj-cm').textContent = 'No se pudo copiar. Selecciona el texto de la lista a mano.'; } };
    const va = $('#dj-vaciar'); if (va) va.onclick = () => { escribir([]); d.close(); cuenta(); mostrar(); };
  }
}
