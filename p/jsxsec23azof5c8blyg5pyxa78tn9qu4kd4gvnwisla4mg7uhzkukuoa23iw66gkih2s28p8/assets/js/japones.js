/* Japonés y costumbres para tu viaje (demo): cuatro herramientas conectadas en un solo hub.
   Qué quieres decir (40 frases + 8 respuestas), Qué significa este cartel (40), Cómo comportarme (12) y Ensaya una situación (4 escenas).
   Contenido: brief de Casiopea 360 del 29-11-2026 (js/japones-datos.js). Sin revisión nativa ni aprobación del cliente.
   AUDIO: todavía no hay grabaciones (assets/audio/manifest.json las lista como pendientes). Mientras tanto, «Escuchar» usa la voz
   japonesa del dispositivo (Web Speech), identificada como demostración, y avisa si el dispositivo no tiene voz japonesa. */
import { karaoke, karaokeStop } from './karaoke.js';
import { esc, href, $, $$, log } from './util.js';
import { FRASES, RESPUESTAS, SENALES, COSTUMBRES, ESCENAS, FUENTES } from './japones-datos.js';
const guFoto = (k, alt) => `<figure class="gu-foto"><img src="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href}" srcset="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href} 640w, ${new URL('../img/f/' + k + '.webp', import.meta.url).href} 1400w" sizes="(max-width:900px) 100vw, 900px" alt="${alt} (imagen de archivo)" width="900" height="300" loading="lazy"></figure><style>.gu-foto{margin:0 0 18px}.gu-foto img{display:block;width:100%;height:clamp(150px,26vw,300px);object-fit:cover;border-radius:16px}</style>`;

const ESENCIALES = ['p01', 'p04', 'p05', 'p16', 'p35', 'p36', 'S01', 'S02', 'S07', 'S20', 'S30', 'S38', 'C01', 'C03', 'C06'];
const FCAT = { saludos: 'Saludos y cortesía', restaurante: 'En el restaurante', transporte: 'Moverte', hotel: 'En el alojamiento', compras: 'De compras', comunicacion: 'Para entenderte', personal: 'Lo que te pueden decir' };
const SCAT = { orientarse: 'Orientarte', estacion: 'Estaciones y trenes', aeropuerto: 'Aeropuerto', servicios: 'Servicios', banos: 'Aseos', comer_comprar: 'Comer y comprar', avisos: 'Avisos y normas' };
const TABS = [
  { id: 'frases', t: 'Qué quieres decir', s: 'Frases útiles para escuchar' },
  { id: 'senales', t: 'Qué significa este cartel', s: 'Reconoce y entiende el aviso' },
  { id: 'costumbres', t: 'Cómo comportarme', s: 'Gestos y contexto cultural' },
  { id: 'practica', t: 'Ensaya una situación', s: 'Practica con opciones sencillas' },
];
const TIPO_T = { frase: 'Frase', respuesta: 'Respuesta', senal: 'Cartel', costumbre: 'Costumbre' };

const ITEMS = [
  ...FRASES.map((x) => ({ ...x, tipo: 'frase', catT: FCAT[x.cat] })),
  ...RESPUESTAS.map((x) => ({ ...x, tipo: 'respuesta', catT: FCAT.personal })),
  ...SENALES.map((x) => ({ ...x, tipo: 'senal', catT: SCAT[x.cat] })),
  ...COSTUMBRES.map((x) => ({ ...x, tipo: 'costumbre', catT: x.cat })),
];
const POR_ID = Object.fromEntries(ITEMS.map((x) => [x.id, x]));

const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/* Alias en español: la búsqueda trabaja con intención, no es un traductor libre. */
const ALIAS = [
  ['bano', 'aseo', 'wc', 'lavabo', 'toilet', 'toire'],
  ['cuenta', 'pagar', 'pago', 'cobrar', 'caja', 'cobro', 'reji'],
  ['tren', 'estacion', 'metro', 'anden', 'billete', 'ticket', 'tarifa'],
  ['comer', 'comida', 'restaurante', 'carta', 'menu', 'mesa'],
  ['hotel', 'alojamiento', 'recepcion', 'checkin', 'check-in', 'habitacion', 'ryokan'],
  ['foto', 'fotos', 'fotografia', 'fotografiar', 'camara', 'grabar'],
  ['fumar', 'tabaco', 'fumadores'],
  ['ayuda', 'socorro', 'urgencia', 'emergencia'],
  ['taxi', 'coche'],
  ['wifi', 'wi-fi', 'internet'],
  ['dinero', 'cambio', 'cajero', 'atm', 'efectivo', 'tarjeta'],
  ['equipaje', 'maleta', 'consigna', 'taquilla', 'locker'],
  ['zapatos', 'calzado', 'descalzo'],
  ['propina', 'propinas'],
  ['onsen', 'termas', 'termal'],
  ['saludo', 'hola', 'buenos', 'gracias', 'adios'],
  ['aeropuerto', 'vuelo', 'avion', 'puerta'],
];
const expandir = (t) => { const g = ALIAS.filter((a) => a.some((x) => x === t || (t.length >= 3 && x.startsWith(t)))); return [t, ...g.flat()]; };
const termTxt = (x) => x.terminos ? Object.values(x.terminos).flat().map((t) => [t.jp, t.ro, t.es, t.nota].join(' ')).join(' ') : '';
const blobP = (x) => norm([x.es, x.ro, x.jp, x.loc, x.catT, x.variantes, x.titulo, x.cat, termTxt(x)].filter(Boolean).join(' '));
const blobS = (x) => norm([x.nota, x.donde, x.significa, x.accion, x.contrastes, x.que, x.porque, x.matiz].filter(Boolean).join(' '));
for (const x of ITEMS) { x._p = blobP(x); x._s = blobS(x); }
function buscar(q, lista) {
  const toks = norm(q).split(/[\s,.;:]+/).filter((t) => t.length >= 1);
  if (!toks.length) return lista;
  const cumple = (b) => toks.every((t) => expandir(t).some((v) => b.includes(v)));
  const a = lista.filter((x) => cumple(x._p));
  if (a.length >= 3) return a;
  return [...a, ...lista.filter((x) => !a.includes(x) && cumple(x._p + ' ' + x._s))];
}

/* ---------- Estado (se conserva mientras dure la sesión de la página) ---------- */
const E = { ab: {}, tab: 'frases', q: '', cat: '', tipo: '', guardados: false, esc: null, paso: 0, ok: 0, intentos: 0 };
const K_GUARD = 'jp-guardados-v1';
let memGuard = []; let almacenOk = true;
const leerGuard = () => { try { const v = JSON.parse(localStorage.getItem(K_GUARD) || '[]'); return Array.isArray(v) ? v : []; } catch (_) { almacenOk = false; return memGuard; } };
const escribirGuard = (l) => { memGuard = l; try { localStorage.setItem(K_GUARD, JSON.stringify(l)); almacenOk = true; } catch (_) { almacenOk = false; } };
const esGuard = (id) => leerGuard().includes(id);

/* ---------- Audio de demostración (voz del dispositivo) ---------- */
const voces = () => { try { return (window.speechSynthesis && speechSynthesis.getVoices().filter((v) => /^ja/i.test(v.lang))) || []; } catch (_) { return []; } };
let ultimo = null; let reproductor = null;
const idPorTexto = (t) => { const x = Object.values(POR_ID).find((y) => y.loc === t); return x ? x.id : null; };
function progreso(frac) {
  const el = document.getElementById('jc-d-ro'); if (!el) return;
  const sp = el.querySelectorAll('.jc-sil');
  if (frac === null) { el.classList.remove('oyendo'); sp.forEach((e) => e.classList.remove('on')); return; }
  el.classList.add('oyendo'); const n = Math.ceil(Math.min(1, frac) * sp.length);
  sp.forEach((e, i) => e.classList.toggle('on', i < n));
}
let tok = 0;
let raf = 0; const finProg = () => { cancelAnimationFrame(raf); clearInterval(raf); progreso(null); };
function hablarVoz(texto, lento, msg) {
  karaokeStop();
  if (!('speechSynthesis' in window)) { msg('Este navegador no puede reproducir audio. Lee la frase y su pronunciación escrita.'); return; }
  const v = voces();
  if (!v.length) { msg('No se ha podido reproducir el audio en este dispositivo. Lee la frase y su pronunciación escrita.'); return; }
  try {
    const my = ++tok; finProg(); speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto); u.lang = 'ja-JP'; u.voice = v[0]; u.rate = lento ? 0.45 : 0.75;
    u.onstart = () => { if (my !== tok) return; msg(lento ? 'Voz de tu dispositivo, más despacio.' : 'Voz de tu dispositivo, velocidad normal.'); clearInterval(raf); const t0 = Date.now(); const dur = texto.length * (lento ? 260 : 150); raf = setInterval(() => { if (my !== tok) { clearInterval(raf); return; } const f = (Date.now() - t0) / dur; progreso(f); if (f >= 1) finProg(); }, 80); };
    u.onend = () => { if (my !== tok) return; finProg(); }; u.onerror = () => { if (my !== tok) return; msg('No se ha podido reproducir el audio en este dispositivo.'); };
    speechSynthesis.speak(u);
  } catch (_) { msg('No se ha podido reproducir el audio en este dispositivo.'); }
}
/* Primero la voz japonesa del dispositivo, como al principio; si no tiene, el MP3 de demostración (voz sintética). */
function hablar(texto, lento, msg) {
  ultimo = { texto, lento };
  const id = idPorTexto(texto);
  const movil = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
  if (!id || (voces().length && !movil)) { hablarVoz(texto, lento, msg); return; }
  try {
    parar(); const my = ++tok;
    const url = new URL(`../audio/mp3/${id}-${lento ? "lento" : "normal"}.mp3?v=3`, import.meta.url).href;
    reproductor = new Audio(url);
    reproductor.onplaying = () => my === tok && msg(lento ? 'Voz sintética de demostración, más despacio.' : 'Voz sintética de demostración, velocidad normal.');
    reproductor.onended = () => { if (my !== tok) return; finProg(); };
    const tic = () => { if (!reproductor || my !== tok) return; const d = reproductor.duration; if (d > 0) progreso(reproductor.currentTime / d); raf = requestAnimationFrame(tic); };
    reproductor.addEventListener('playing', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tic); });
    reproductor.onerror = () => msg('No se ha podido reproducir el audio en este dispositivo.');
    const pr = reproductor.play(); if (pr && pr.catch) pr.catch(() => msg('No se ha podido reproducir el audio en este dispositivo.'));
  } catch (_) { msg('No se ha podido reproducir el audio en este dispositivo.'); }
}
const parar = () => { karaokeStop(); finProg(); try { if (reproductor) { reproductor.pause(); reproductor = null; } } catch (_) { /* sin audio */ } try { speechSynthesis.cancel(); } catch (_) { /* sin síntesis */ } };

/* ---------- Piezas de pantalla ---------- */
const jp = (s, c = '') => `<span class="jc-jp ${c}" lang="ja">${esc(s)}</span>`;
const SIL = /(?:ch|sh|ts|[bcdfghjklmnprstwyz])*[aeiouāēīōū](?:n(?![aeiouāēīōū]))?|n|\s+|./gi;
const roGrande = (s) => `<p class="jc-ro-g" id="jc-d-ro" lang="ja-Latn" aria-label="Se pronuncia: ${esc(s)}">${(String(s).match(SIL) || []).map((t) => (/^\s+$/.test(t) ? ' ' : `<span class="jc-sil" aria-hidden="true">${esc(t)}</span>`)).join('')}</p>`;
const ro = (s) => `<span class="jc-ro" lang="ja-Latn">${esc(s)}</span>`;
const fuentesHtml = (lista) => `<ul class="jc-fuentes">${String(lista || '').split(', ').map((c) => { const k = c.split(' ·')[0].trim(); const adap = /adaptación/.test(c) ? ' (adaptada)' : ''; return `<li>${esc(FUENTES[k] || k)}${adap}</li>`; }).join('')}</ul>`;

function filaFrase(x) {
  return `<li class="jc-it"><button type="button" class="jc-ficha" data-ver="${x.id}">
    <span class="jc-es">${esc(x.es)}</span>${jp(x.jp)}${ro(x.ro)}</button>
    <button type="button" class="btn sec2 jc-oir" data-oir="${x.id}" aria-label="Escuchar: ${esc(x.es)}">Escuchar</button></li>`;
}
function filaSenal(x) {
  return `<li class="jc-it jc-it-s"><button type="button" class="jc-ficha" data-ver="${x.id}">
    ${jp(x.jp, 'jc-cartel')}<span class="jc-es">${esc(x.es)}</span>${ro(x.ro)}</button></li>`;
}
function filaCostumbre(x) {
  return `<li class="jc-it jc-it-c"><button type="button" class="jc-ficha" data-ver="${x.id}">
    <span class="jc-cat">${esc(x.cat)}</span><span class="jc-es">${esc(x.titulo)}</span><span class="jc-que">${esc(x.que)}</span></button></li>`;
}
const fila = (x) => (x.tipo === 'senal' ? filaSenal(x) : x.tipo === 'costumbre' ? filaCostumbre(x) : filaFrase(x));
const tipoDe = (x) => (x.tipo === 'respuesta' ? 'frase' : x.tipo);

function chips(opciones, actual, nombre) {
  return `<div class="jc-chips" role="group" aria-label="Filtrar">${opciones.map(([v, t]) => `<button type="button" class="jc-chip" data-${nombre}="${esc(v)}" aria-pressed="${actual === v ? 'true' : 'false'}">${esc(t)}</button>`).join('')}</div>`;
}

const KANJI = { saludos: '挨', restaurante: '食', transporte: '駅', hotel: '宿', compras: '買', comunicacion: '話', personal: '聞',
  orientarse: '道', estacion: '電', aeropuerto: '空', servicios: '案', banos: '湯', comer_comprar: '店', avisos: '注',
  'Presentaciones': '礼', 'Reservas': '予', 'Restaurantes': '食', 'Restaurantes y compras': '店', 'Transporte': '駅', 'En la calle': '道', 'Baños y alojamientos': '湯', 'Alojamientos y visitas': '宿', 'Visitas culturales': '寺', 'Visitas y fotografía': '写', 'Cuando tienes dudas': '問',
  frase: '話', senal: '標', costumbre: '礼' };
const acordeon = (clave, titulo, n, cuerpo, porDefecto) => {
  const ab = E.ab[clave] === undefined ? porDefecto : E.ab[clave];
  return `<details class="jc-ac" data-ac="${esc(clave)}"${ab ? ' open' : ''}><summary><span class="jc-ac-k" aria-hidden="true">${KANJI[clave.split(':')[1]] || '日'}</span><span class="jc-ac-t">${esc(titulo)}</span><span class="jc-ac-n">${n}</span></summary><div class="jc-ac-c">${cuerpo}</div></details>`;
};

function listaTab() {
  const guard = leerGuard();
  const filtraGuard = (l) => (E.guardados ? l.filter((x) => guard.includes(x.id)) : l);
  if (E.tab === 'practica') return `<div class="jc-pr">${ESCENAS.map((s) => `<article class="jc-pr-c"><h3>${esc(s.titulo)}</h3><p class="suave">${esc(s.intro)}</p>
    <p class="peq suave">3 pasos. Sin nota ni examen.</p><button type="button" class="btn" data-esc="${s.id}">Empezar la escena</button></article>`).join('')}</div>`;
  let base;
  if (E.tab === 'frases') base = ITEMS.filter((x) => x.tipo === 'frase' || x.tipo === 'respuesta');
  else if (E.tab === 'senales') base = ITEMS.filter((x) => x.tipo === 'senal');
  else base = ITEMS.filter((x) => x.tipo === 'costumbre');
  const catsF = E.tab === 'frases' ? Object.entries(FCAT) : E.tab === 'senales' ? Object.entries(SCAT) : [];
  let l = filtraGuard(E.cat ? base.filter((x) => x.cat === E.cat) : base);
  const filtros = catsF.length ? chips([['', 'Todas'], ...catsF], E.cat, 'cat') : '';
  const todos = !!E.cat;
  const grupos = E.tab === 'frases' ? catsF.map(([k, t]) => [k, t, l.filter((x) => x.cat === k)])
    : E.tab === 'senales' ? catsF.map(([k, t]) => [k, t, l.filter((x) => x.cat === k)])
    : [...new Set(l.map((x) => x.cat))].map((k) => [k, k, l.filter((x) => x.cat === k)]);
  const ulc = E.tab === 'senales' ? 'jc-ul-s' : E.tab === 'costumbres' ? 'jc-ul-c' : '';
  const cuerpo = grupos.filter(([, , g]) => g.length).map(([k, t, g], i) => acordeon(E.tab + ':' + k, t, g.length, `<ul class="jc-ul ${ulc}">${g.map(fila).join('')}</ul>`, todos || i === 0)).join('');
  return `${filtros}<p class="jc-n" role="status" aria-live="polite">${l.length} ${l.length === 1 ? 'resultado' : 'resultados'}${E.cat ? ` en «${esc(catsF.find(([k]) => k === E.cat)?.[1] || '')}»` : ''}</p>${l.length ? cuerpo : vacio()}`;
}
function listaBusqueda() {
  const guard = leerGuard();
  let l = buscar(E.q, ITEMS);
  if (E.guardados) l = l.filter((x) => guard.includes(x.id));
  const tipos = [['', 'Todo'], ['frase', 'Frases'], ['senal', 'Carteles'], ['costumbre', 'Costumbres']];
  const cuenta = (t) => l.filter((x) => !t || tipoDe(x) === t).length;
  const lf = E.tipo ? l.filter((x) => tipoDe(x) === E.tipo) : l;
  const ch = tipos.map(([v, t]) => [v, `${t} (${cuenta(v)})`]);
  const filtros = chips(ch, E.tipo, 'tipo');
  const grupos = ['frase', 'senal', 'costumbre'].map((t) => { const g = lf.filter((x) => tipoDe(x) === t); if (!g.length) return ''; return acordeon('b:' + t, t === 'frase' ? 'Frases' : t === 'senal' ? 'Carteles' : 'Costumbres', g.length, `<ul class="jc-ul ${t === 'senal' ? 'jc-ul-s' : t === 'costumbre' ? 'jc-ul-c' : ''}">${g.map(fila).join('')}</ul>`, true); }).join('');
  return `${filtros}<p class="jc-n" role="status" aria-live="polite">${lf.length} ${lf.length === 1 ? 'resultado' : 'resultados'} para «${esc(E.q)}»</p>${lf.length ? grupos : vacio()}`;
}
const vacio = () => `<div class="jc-vacio"><p><strong>No hay nada con esa búsqueda${E.guardados ? ' entre tus guardados' : ''}.</strong></p>
  <p class="suave">Prueba con una palabra más corta, sin acentos, o con una de estas:</p>
  <p class="jc-ej">${['baño', 'cuenta', 'tren', 'carta', 'recepción', 'fumar'].map((t) => `<button type="button" class="jc-chip" data-ej="${t}">${t}</button>`).join('')}</p>
  <p><button type="button" class="btn sec2" data-limpiar="1">Quitar filtros y búsqueda</button></p></div>`;

const grupoTerm = (t, k, tit) => (t && t[k] && t[k].length) ? `<dt>${tit}</dt><dd><ul class="jc-con">${t[k].map((e) => `<li>${jp(e.jp)} <span class="jc-ro" lang="ja-Latn">${esc(e.ro)}</span> · <b>${esc(e.es)}</b>. <span class="suave">${esc(e.nota)}</span></li>`).join('')}</ul></dd>` : '';
function esenciales() {
  return `<details class="jc-ese jc-ese-d"><summary>Ver las 15 esenciales <span class="suave">para tu primer día</span></summary>
    <ul class="jc-ese-l">${ESENCIALES.map((id) => { const x = POR_ID[id]; const t = x.tipo === 'costumbre' ? x.titulo : x.es; return `<li><button type="button" class="jc-ese-b" data-ver="${id}"><span class="jc-ese-tipo">${TIPO_T[x.tipo]}</span>${x.tipo === 'costumbre' ? '' : jp(x.jp, 'jc-ese-jp')}<span class="jc-ese-es">${esc(t)}</span></button></li>`; }).join('')}</ul></details>`;
}

function cuerpoPanel() {
  const q = E.q.trim();
  if (q) return listaBusqueda();
  return `${E.tab === 'frases' && !E.cat && !E.guardados ? esenciales() : ''}${listaTab()}`;
}

export function vistaJaponesCostumbres() {
  const h = (location.hash || '').replace('#', '');
  if (TABS.some((t) => t.id === h)) E.tab = h;
  const html = `<section class="sec jc"><div class="w" style="max-width:1000px">
    <nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">Japonés y costumbres</span></nav>
    ${guFoto('izakaya', 'Callejón con farolillo de una izakaya, Tokio')}<p class="ante">Guía de viaje</p><h1>Japonés y costumbres para tu viaje</h1>
    <p class="lead">Escucha frases útiles, reconoce carteles y practica situaciones cotidianas.</p>
    <p class="aviso-demo" role="note"><strong>Demo.</strong> El audio es la voz de tu dispositivo o, si no tiene voz japonesa, una voz sintética de demostración; no es una grabación de Japonal; las grabaciones revisadas por una persona nativa llegarán después. Los carteles son texto didáctico, no señales oficiales.</p>
    <div class="jc-barra"><label class="campo-b" for="jc-q"><span class="sr">¿Qué necesitas?</span><input id="jc-q" type="search" placeholder="¿Qué necesitas? Ej.: baño, cuenta" autocomplete="off" value="${esc(E.q)}"></label>
      <button type="button" class="btn sec2" id="jc-limpiar" ${E.q || E.cat || E.tipo || E.guardados ? '' : 'hidden'}>Limpiar</button>
      <button type="button" class="jc-chip jc-guard" id="jc-solog" aria-pressed="${E.guardados ? 'true' : 'false'}">Guardados (<span id="jc-ng">${leerGuard().length}</span>)</button></div>
    <p id="jc-aviso-alm" class="peq suave" ${almacenOk ? 'hidden' : ''}>Este navegador no permite guardar fichas: se conservan solo mientras tengas esta página abierta.</p>
    <p id="jc-msg" class="peq suave" role="status" aria-live="polite"></p>
    <div class="jc-tabs" role="tablist" aria-label="Cuatro herramientas">${TABS.map((t) => `<button type="button" role="tab" class="jc-tab" id="jc-t-${t.id}" data-tab="${t.id}" aria-selected="${E.tab === t.id && !E.q.trim() ? 'true' : 'false'}" aria-controls="jc-panel" tabindex="${E.tab === t.id ? 0 : -1}"><b>${esc(t.t)}</b><small>${esc(t.s)}</small></button>`).join('')}</div>
    <div id="jc-panel" role="tabpanel" aria-live="off" tabindex="-1">${cuerpoPanel()}</div>
    <div class="gantes"><h2>En una urgencia</h2><p class="suave">En Japón, la policía es el 110 y la ambulancia y los bomberos, el 119.</p></div>
    <p class="peq suave">Para más vocabulario de siempre, mira las <a href="${href('frases-en-japones/')}">frases básicas por situaciones</a>. ¿Quieres un viaje pensado con calma? <a href="${href('como-trabajamos/')}">Así preparamos tu viaje</a>.</p>
    <dialog id="jc-dlg" class="jc-dlg" aria-labelledby="jc-dlg-t"></dialog>
    <dialog id="jc-grande" class="fr-dlg jc-grande" aria-labelledby="jc-g-es"><p id="jc-g-es" class="fr-dlg-es"></p><p id="jc-g-jp" class="fr-dlg-jp" lang="ja"></p><p id="jc-g-ro" class="fr-dlg-ro" lang="ja-Latn"></p><form method="dialog"><button class="btn" autofocus>Volver</button></form></dialog>
    </div></section>`;
  const post = () => montar();
  return { titulo: 'Japonés y costumbres para tu viaje | Japonal', html, post };
}

/* ---------- Ficha ---------- */
const CONTEXTO = {
  S02: ['Salida', 'En una estación o un centro comercial, sobre la puerta o colgado del techo, a menudo con una flecha.', 'Busca el cartel en alto y sigue la flecha.'],
  S07: ['Control de billetes', 'Junto a los tornos de entrada y salida de una estación.', 'Pasa tu billete o tarjeta por el torno; si no se abre, acude al mostrador.'],
  S10: ['Embarque / andén / parada', 'En una estación o parada, indicando el punto donde se espera el transporte.', 'Lee qué transporte indica antes de esperar.'],
  S20: ['Aseos', 'En directorios y carteles de pasillo de estaciones, comercios y edificios.', 'Busca el directorio del piso y sigue la señal hasta la puerta.'],
  S30: ['Caja', 'Sobre el mostrador de pago de tiendas, restaurantes y supermercados.', 'Acércate con tu compra y espera a que te indiquen.'],
  S31: ['Solo efectivo', 'En la entrada o junto a la caja de algunos locales pequeños.', 'Ten efectivo a mano o pregunta antes de pedir.'],
  S38: ['Prohibido entrar', 'En el límite de zonas privadas, de obras o de servicio.', 'No cruces el límite; busca otra entrada.'],
  S39: ['Prohibido fotografiar o grabar', 'En museos, templos, tiendas y zonas con restricciones de imagen.', 'Guarda la cámara y el móvil si ves el aviso; si dudas, pregunta.']
};
function escenaTipo(x) {
  const c = CONTEXTO[x.id]; if (!c) return '';
  return `<figure class="jc-esc"><div class="jc-esc-c" aria-hidden="true"><span class="jc-esc-l">${esc(c[0])}</span><span class="jc-esc-s" lang="ja">${esc(x.jp)}</span></div><figcaption><b>Dónde mirar:</b> ${esc(c[1])} <b>Qué hacer:</b> ${esc(c[2])} <span class="jc-esc-e">Ejemplo ilustrativo, no es una fotografía ni una señal oficial.</span></figcaption></figure>`;
}
function fichaHtml(x) {
  const g = esGuard(x.id);
  const acciones = (x.tipo !== 'costumbre')
    ? `<div class="jc-d-oir"><button type="button" class="btn" data-acc="oir">Escuchar</button><button type="button" class="btn sec2" data-acc="lento">Más despacio</button><button type="button" class="btn sec2" data-acc="repetir">Repetir</button></div>` : '';
  const grande = x.tipo !== 'costumbre' ? `<button type="button" class="btn sec2" data-acc="grande">Mostrar en grande</button>` : '';
  const guardar = `<button type="button" class="btn sec2" data-acc="guardar" aria-pressed="${g ? 'true' : 'false'}">${g ? 'Guardada' : 'Guardar'}</button>`;
  let cuerpo = '';
  if (x.tipo === 'frase' || x.tipo === 'respuesta') {
    cuerpo = `<p class="ante">${x.tipo === 'respuesta' ? 'Lo que te pueden decir' : esc(x.catT)}</p><h2 id="jc-dlg-t" class="jc-d-es" tabindex="-1">${esc(x.es)}</h2>${jp(x.jp, 'jc-d-jp')}${roGrande(x.ro)}${acciones}
      <p class="jc-d-nota">${esc(x.nota)}</p><p class="peq suave">Texto que lee la voz: <span lang="ja">${esc(x.loc)}</span></p>`;
  } else if (x.tipo === 'senal') {
    const con = x.contrastes ? `<ul class="jc-con">${x.contrastes.split('; ').map((c) => { const [a, b] = c.split(' = '); return `<li>${jp(a)} <span class="suave">significa</span> ${esc(b || '')}</li>`; }).join('')}</ul>` : '';
    cuerpo = `<p class="ante">Cartel · ${esc(x.catT)}</p><div class="jc-d-cartel">${jp(x.jp, 'jc-d-jp')}</div><h2 id="jc-dlg-t" class="jc-d-es" tabindex="-1">${esc(x.es)}</h2>${roGrande(x.ro)}${acciones}
      ${escenaTipo(x)}<dl class="jc-dl"><dt>Dónde lo verás</dt><dd>${esc(x.donde)}</dd><dt>Qué significa</dt><dd>${esc(x.significa)}</dd><dt>Qué hacer</dt><dd>${esc(x.accion)}</dd>
      ${x.variantes ? `<dt>Otras formas de escribirlo</dt><dd lang="ja">${esc(x.variantes)}</dd>` : ''}${grupoTerm(x.terminos, 'equivalentes', 'También puedes verlo como')}${grupoTerm(x.terminos, 'relacionados', 'Palabras relacionadas')}${con ? `<dt>No lo confundas con</dt><dd>${con}</dd>` : ''}</dl>
      ${x.foto ? `<figure class="jc-amb"><img src="${esc(new URL("../img/f/"+x.foto.src, import.meta.url).href)}" alt="${esc(x.foto.alt)}" loading="lazy" width="720"><figcaption class="peq suave">Imagen de ambientación (vídeo de archivo): no muestra el cartel real. Foto real pendiente.</figcaption></figure>` : ''}<p class="peq suave">Texto didáctico: no es una fotografía ni una señal oficial. Lo que lee la voz: <span lang="ja">${esc(x.loc)}</span></p>`;
  } else {
    cuerpo = `<p class="ante">${esc(x.cat)}</p><h2 id="jc-dlg-t" class="jc-d-es" tabindex="-1">${esc(x.titulo)}</h2>
      <dl class="jc-dl"><dt>Qué hacer</dt><dd>${esc(x.que)}</dd><dt>Por qué</dt><dd>${esc(x.porque)}</dd><dt>Ten en cuenta</dt><dd>${esc(x.matiz)}</dd></dl>`;
  }
  return `<div class="jc-d">${cuerpo}<div class="jc-d-acc">${grande}${guardar}</div><p id="jc-d-msg" class="peq suave" role="status" aria-live="polite"></p>
    <details class="jc-det"><summary>Contexto y fuentes</summary><p class="peq suave">Esta ficha está recogida de fuentes públicas y adaptada. Si vas a depender de un dato, confírmalo allí donde estés.</p>${fuentesHtml(x.fuente)}</details>
    <form method="dialog" class="jc-cerrar"><button class="btn sec2">Cerrar</button></form></div>`;
}

let abierta = null;
function abrirFicha(id) {
  const x = POR_ID[id]; if (!x) return;
  abierta = x; ultimo = null; parar();
  const d = $('#jc-dlg'); d.innerHTML = fichaHtml(x);
  log('jp_ficha', { id });
  if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  d.scrollTop = 0; const t = $('#jc-dlg-t'); if (t) t.focus({ preventScroll: true });
}

/* ---------- Práctica ---------- */
const idsDe = (s) => String(s || '').replace(/\./g, '').split(',').map((t) => t.trim()).filter((t) => POR_ID[t]);
function tarjetaCartel(id) { const s = POR_ID[id]; return `<div class="jc-d-cartel" role="img" aria-label="Cartel: ${esc(s.jp)}">${jp(s.jp, 'jc-d-jp')}</div><p class="peq suave">Cartel de ejemplo.</p>`; }
function pasoHtml() {
  const esc0 = ESCENAS.find((s) => s.id === E.esc); const p = esc0.pasos[E.paso];
  const rec = [];
  if (p.mostrar) rec.push(tarjetaCartel(p.mostrar));
  if (p.escuchar) rec.push(`<p><button type="button" class="btn sec2" data-hablar="${p.escuchar}">Escuchar a quien te atiende</button> <button type="button" class="btn sec2" data-hablar-lento="${p.escuchar}">Más despacio</button></p>
    <details class="jc-det"><summary>Ver lo que dicen</summary><p>${jp(POR_ID[p.escuchar].jp)}<br>${ro(POR_ID[p.escuchar].ro)}<br>${esc(POR_ID[p.escuchar].es)}</p></details>`);
  const ops = p.opciones.map((o, i) => { const f = o.frase ? POR_ID[o.frase] : null; return `<li><button type="button" class="jc-op" data-op="${i}"><span class="jc-op-l">${esc(o.etiqueta)}</span>${f ? `${jp(f.jp)}${ro(f.ro)}` : ''}</button></li>`; }).join('');
  return `<p class="ante">${esc(esc0.titulo)} · Paso ${E.paso + 1} de ${esc0.pasos.length}</p><h2 id="jc-dlg-t" class="jc-d-es">${esc(p.enunciado)}</h2>${rec.join('')}
    <ul class="jc-ops" role="group" aria-label="Respuestas posibles">${ops}</ul>
    ${p.ayuda ? `<p><button type="button" class="btn sec2" data-ayuda="1">Necesito una pista</button></p><p id="jc-ayuda" class="jc-ayuda" hidden>${esc(p.ayuda)} <span class="suave">Pedir una pista no cuenta como error.</span></p>` : ''}
    <div id="jc-res" role="status" aria-live="polite"></div><p id="jc-s-msg" class="peq suave" role="status" aria-live="polite"></p>`;
}
function pintarEscena() {
  const cont = $('#jc-panel'); const s = ESCENAS.find((x) => x.id === E.esc);
  cont.innerHTML = `<div class="jc-run"><p class="jc-volver"><button type="button" class="btn sec2" data-salir="1">Volver a las situaciones</button></p><div id="jc-paso">${pasoHtml()}</div></div>`;
  cont.querySelector('#jc-paso').scrollIntoView?.({ block: 'start' }); void s;
}
function elegir(i) {
  const s = ESCENAS.find((x) => x.id === E.esc); const p = s.pasos[E.paso]; const o = p.opciones[i];
  const btns = $$('.jc-op'); const res = $('#jc-res');
  btns[i].setAttribute('aria-pressed', 'true');
  if (!o.ok) {
    E.intentos++; btns[i].classList.add('jc-no'); btns[i].disabled = true;
    res.innerHTML = `<p class="jc-fb jc-fb-no"><strong>Otra opción.</strong> ${esc(o.explica)}</p><p class="peq suave">Elige otra: practicar no es un examen.</p>`;
    log('jp_practica', { paso: p.id, ok: 0 }); return;
  }
  btns.forEach((b) => { b.disabled = true; }); btns[i].classList.add('jc-si');
  const ultimo = E.paso === s.pasos.length - 1;
  const rel = idsDe(p.relacionar);
  const despues = p.despues.map(([k, id]) => (k === 'oir' ? `<p><button type="button" class="btn sec2" data-hablar="${id}">Oír la respuesta de quien te atiende</button></p>` : tarjetaCartel(id))).join('');
  res.innerHTML = `<p class="jc-fb jc-fb-si"><strong>Adecuada.</strong> ${esc(o.explica)}</p>${despues}
    ${rel.length ? `<p class="peq suave">Para repasar:</p><p class="jc-ej">${rel.map((id) => `<button type="button" class="jc-chip" data-ver="${id}">${esc(POR_ID[id].tipo === 'costumbre' ? POR_ID[id].titulo : POR_ID[id].es)}</button>`).join('')}</p>` : ''}
    <p><button type="button" class="btn" data-sig="1">${ultimo ? 'Terminar la escena' : 'Siguiente paso'}</button></p>`;
  log('jp_practica', { paso: p.id, ok: 1 });
  E._fallo = false;
}
function siguiente() {
  const s = ESCENAS.find((x) => x.id === E.esc);
  if (E.paso < s.pasos.length - 1) { E.paso++; E.intentos = 0; E._fallo = false; $('#jc-paso').innerHTML = pasoHtml(); $('#jc-paso').scrollIntoView?.({ block: 'start' }); return; }
  const cierre = s.pasos[s.pasos.length - 1].cierre;
  const rel = [...new Set(s.pasos.flatMap((p) => idsDe(p.relacionar)))];
  $('#jc-paso').innerHTML = `<p class="ante">${esc(s.titulo)}</p><h2 id="jc-dlg-t" class="jc-d-es">Escena terminada</h2><p>${esc(cierre)}</p>
    <p class="peq suave">Puedes repasar las fichas relacionadas:</p><p class="jc-ej">${rel.map((id) => `<button type="button" class="jc-chip" data-ver="${id}">${esc(POR_ID[id].tipo === 'costumbre' ? POR_ID[id].titulo : POR_ID[id].es)}</button>`).join('')}</p>
    <p><button type="button" class="btn" data-esc="${s.id}">Repetir la escena</button> <button type="button" class="btn sec2" data-salir="1">Elegir otra situación</button></p>`;
  log('jp_escena_fin', { id: s.id });
}

/* ---------- Montaje y eventos ---------- */
function montar() {
  const panel = $('#jc-panel'); const q = $('#jc-q');
  try { speechSynthesis.getVoices(); } catch (_) { /* sin síntesis */ }
  const msg = (t) => { const a = $('#jc-d-msg'); const b = $('#jc-s-msg'); const c = $('#jc-msg'); [a, b].forEach((e) => { if (e) e.textContent = t; }); if (!a && !b && c) c.textContent = t; };
  const refrescar = () => {
    const hay = E.q.trim();
    $('#jc-limpiar').hidden = !(hay || E.cat || E.tipo || E.guardados);
    $('#jc-solog').setAttribute('aria-pressed', E.guardados ? 'true' : 'false'); $('#jc-ng').textContent = leerGuard().length;
    $('#jc-aviso-alm').hidden = almacenOk;
    $$('.jc-tab').forEach((b) => { const on = b.dataset.tab === E.tab && !hay; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = b.dataset.tab === E.tab ? 0 : -1; });
    panel.innerHTML = cuerpoPanel();
    if (hay) log('jp_buscar', { n: buscar(E.q, ITEMS).length });
  };
  const limpiar = () => { E.q = ''; E.cat = ''; E.tipo = ''; E.guardados = false; q.value = ''; refrescar(); };
  const irTab = (t) => { E.tab = t; E.cat = ''; E.esc = null; E.q = ''; q.value = ''; E.tipo = ''; try { history.replaceState(history.state, '', location.pathname + location.search + '#' + t); } catch (_) { /* sin historial */ } refrescar(); log('jp_tab', { tab: t }); };

  q.addEventListener('input', (e) => { E.q = e.target.value; E.tipo = ''; E.esc = null; refrescar(); });
  $('#jc-limpiar').addEventListener('click', limpiar);
  $('#jc-solog').addEventListener('click', () => { E.guardados = !E.guardados; refrescar(); });
  $$('.jc-tab').forEach((b) => { b.addEventListener('click', () => { irTab(b.dataset.tab); try { $('.jc-tabs').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (_) { /* sin scroll */ } }); b.addEventListener('keydown', (e) => {
    const i = TABS.findIndex((t) => t.id === b.dataset.tab); let n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % TABS.length; if (e.key === 'ArrowLeft') n = (i + TABS.length - 1) % TABS.length;
    if (n >= 0) { e.preventDefault(); irTab(TABS[n].id); $(`#jc-t-${TABS[n].id}`).focus(); }
  }); });

  panel.addEventListener('toggle', (e) => { const d = e.target; if (d && d.dataset && d.dataset.ac) E.ab[d.dataset.ac] = d.open; }, true);
  panel.addEventListener('click', (e) => {
    const t = e.target;
    const v = t.closest('[data-ver]'); if (v) { abrirFicha(v.dataset.ver); return; }
    const o = t.closest('[data-oir]'); if (o) { const x = POR_ID[o.dataset.oir]; log('jp_audio', { id: x.id, lento: 0 }); hablar(x.loc, false, (m) => { $('#jc-msg').textContent = m; }); const fl = o.closest('.jc-it'); if (fl) karaoke([fl.querySelector('.jc-jp'), fl.querySelector('.jc-ro')], x.loc.length * 170 + 700); return; }
    const c = t.closest('[data-cat]'); if (c) { E.cat = c.dataset.cat; refrescar(); return; }
    const ti = t.closest('[data-tipo]'); if (ti) { E.tipo = ti.dataset.tipo; refrescar(); return; }
    const ej = t.closest('[data-ej]'); if (ej) { E.q = ej.dataset.ej; q.value = E.q; refrescar(); return; }
    if (t.closest('[data-limpiar]')) { limpiar(); return; }
    const es = t.closest('[data-esc]'); if (es) { E.esc = es.dataset.esc; E.paso = 0; E.ok = 0; E.intentos = 0; E._fallo = false; log('jp_escena_inicio', { id: E.esc }); pintarEscena(); return; }
    if (t.closest('[data-salir]')) { parar(); E.esc = null; refrescar(); return; }
    const op = t.closest('[data-op]'); if (op) { const i = Number(op.dataset.op); const s = ESCENAS.find((x) => x.id === E.esc); if (!s.pasos[E.paso].opciones[i].ok) E._fallo = true; elegir(i); return; }
    if (t.closest('[data-sig]')) { parar(); siguiente(); return; }
    if (t.closest('[data-ayuda]')) { const a = $('#jc-ayuda'); a.hidden = false; log('jp_ayuda', { paso: ESCENAS.find((x) => x.id === E.esc).pasos[E.paso].id }); return; }
    const h = t.closest('[data-hablar]'); if (h) { const x = POR_ID[h.dataset.hablar]; log('jp_audio', { id: x.id, lento: 0 }); hablar(x.loc, false, msg); return; }
    const hl = t.closest('[data-hablar-lento]'); if (hl) { const x = POR_ID[hl.dataset.hablarLento]; log('jp_audio', { id: x.id, lento: 1 }); hablar(x.loc, true, msg); }
  });

  const dlg = $('#jc-dlg');
  dlg.addEventListener('click', (e) => {
    const t = e.target;
    if (t === dlg) { dlg.close(); return; }
    const a = t.closest('[data-acc]');
    if (a && abierta) {
      const k = a.dataset.acc; const m = (x) => { const el = $('#jc-d-msg'); if (el) el.textContent = x; };
      if (k === 'oir') { log('jp_audio', { id: abierta.id, lento: 0 }); hablar(abierta.loc, false, m); }
      if (k === 'lento') { log('jp_audio', { id: abierta.id, lento: 1 }); hablar(abierta.loc, true, m); }
      if (k === 'repetir') { if (ultimo) hablar(ultimo.texto, ultimo.lento, m); else hablar(abierta.loc, false, m); }
      if (k === 'grande') { $('#jc-g-es').textContent = abierta.es; $('#jc-g-jp').textContent = abierta.jp; $('#jc-g-ro').textContent = abierta.ro || ''; const g = $('#jc-grande'); if (g.showModal) g.showModal(); else g.setAttribute('open', ''); log('jp_grande', { id: abierta.id }); }
      if (k === 'guardar') {
        const l = leerGuard(); const i = l.indexOf(abierta.id);
        if (i >= 0) l.splice(i, 1); else l.push(abierta.id);
        escribirGuard(l); a.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true'); a.textContent = i >= 0 ? 'Guardar' : 'Guardada';
        $('#jc-ng').textContent = l.length; $('#jc-aviso-alm').hidden = almacenOk;
        m(almacenOk ? (i >= 0 ? 'Quitada de tus guardados.' : 'Guardada en este navegador.') : 'Este navegador no permite guardar: se conserva solo con la página abierta.');
        log('jp_guardar', { id: abierta.id, on: i >= 0 ? 0 : 1 });
      }
    }
  });
  dlg.addEventListener('close', () => { parar(); if (E.guardados && !E.q.trim()) refrescar(); });
  if (E.esc) pintarEscena();
}
