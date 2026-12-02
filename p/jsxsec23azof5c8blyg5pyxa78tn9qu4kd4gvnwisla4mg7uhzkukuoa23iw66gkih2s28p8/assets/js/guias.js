/* Guías de Japón (demo): hub con buscador y familias, archivo paginado, plantilla de artículo y guía práctica de comer.
   Reglas: ningún enlace sale de la demo (se usa href()); no se inventan datos, autores, precios ni disponibilidad;
   guardar una idea NO es una reserva y nada se envía en la demo. Los filtros se guardan en la URL solo como ?q=&f=&c= (sin crear páginas indexables). */
import { FAMILIAS, CIUDADES, ARTICULOS, H2, EMPIEZA, SINONIMOS } from './guias-datos.js';
import { esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';
import { art } from './art.js';
import { vistaSeleccion } from './coleccion.js';
import { vistaFrases } from './frases.js';
import { vistaTelefonos } from './telefonos.js';
import { vistaIdioma, vistaDinero, vistaPreguntas } from './viajar-info.js';
import { vistaTransporte } from './transporte.js';
import { vistaJaponesCostumbres } from './japones.js';
import { vistaDescubre } from './descubre.js';
import { vistaExperiencias } from './experiencias.js';
import { vistaGuiaL } from './guias-l.js';
import { graciaBlog, bloqueFuentes, KANJI } from './blog-gracia.js';

const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const demoUrl = (a) => href(a.slug + '/');
const fam = (id) => FAMILIAS.find((f) => f.id === id);
const porSlug = (s) => ARTICULOS.find((a) => a.slug === s);
const POR_PAGINA = 12;
const aviso = (t) => `<p class="aviso-demo" role="note"><strong>Vista de demostración.</strong> ${t}</p>`;
const ETQ = { existente: 'Guía existente · se mejora', condicionada: 'Propuesta condicionada' };

/* ---------- Búsqueda ---------- */
function buscar(q, f, c) {
  const toks = norm(q).split(/[^a-z0-9]+/).filter(Boolean);
  let items = ARTICULOS.map((a, i) => {
    let score = 0; const t = norm(a.t), ciu = norm(a.ciudad), k = norm(a.k), r = norm(a.r);
    for (const tok of toks) {
      const alts = [tok, ...(SINONIMOS[tok] || [])]; let best = 0;
      for (const w of alts) { if (t.includes(w)) best = Math.max(best, 4); else if (ciu.includes(w) || k.includes(w)) best = Math.max(best, 2); else if (r.includes(w)) best = Math.max(best, 1); }
      if (!best) return null; score += best;
    }
    if (f && a.fam !== f) return null; if (c && a.ciudad !== c) return null;
    return { a, score, i };
  }).filter(Boolean);
  if (toks.length) items.sort((x, y) => y.score - x.score || x.i - y.i);
  return items.map((x) => x.a);
}

/* Fotos de archivo orientativas: cada guía lleva una por ciudad (o por tema si es de todo Japón), variada para que no se repita la misma. */
const FOTOS_CIUDAD = { Tokio: ['shinjuku', 'asakusa', 'tokio', 'sensoji', 'torre'], Kioto: ['kiyomizu', 'fushimi', 'kioto-yasaka', 'kioto-noche', 'bambu'], Osaka: ['dotonbori', 'osaka'], Nara: ['jizo', 'koto'], Hiroshima: ['tortuga', 'koto'], Hakone: ['onsen', 'fuji-chureito'], Fuji: ['fuji-lago', 'fuji-chureito'], Takayama: ['koto', 'kiyomizu-bosque'], Kanazawa: ['koto', 'kimono'] };
const FOTOS_FAM = { plan: ['tokio', 'torre', 'shinjuku'], ciudades: ['asakusa', 'kioto-yasaka', 'dotonbori'], rutas: ['bambu', 'fuji-lago', 'fushimi'], comer: ['izakaya', 'dotonbori', 'kioto-noche'], exp: ['kimono', 'onsen', 'tortuga'], cuando: ['kioto-noche', 'fuji-chureito', 'kiyomizu-bosque'] };
const TODAS_FOTOS = ['shinjuku', 'asakusa', 'tokio', 'sensoji', 'torre', 'kiyomizu', 'fushimi', 'kioto-yasaka', 'kioto-noche', 'bambu', 'dotonbori', 'osaka', 'jizo', 'koto', 'tortuga', 'onsen', 'fuji-chureito', 'fuji-lago', 'kiyomizu-bosque', 'kimono', 'izakaya'];
let ASIG = new Map(); let USOS = new Map(); let PAG = '';
const pagina = () => { const k = location.pathname + location.search; if (k !== PAG) { PAG = k; ASIG = new Map(); USOS = new Map(); Object.values(FOTO_FAM).forEach((f) => USOS.set(f, 1)); } };
/* Cada artículo recibe una foto distinta: primero las de su tema o ciudad, luego cualquier otra no usada. */
const asignar = (L) => { pagina(); L.forEach((a) => { if (ASIG.has(a.e)) return; const pref = [...(a.fam === 'comer' ? FOTOS_FAM.comer : []), ...(FOTOS_CIUDAD[a.ciudad] || []), ...(FOTOS_FAM[a.fam] || FOTOS_FAM.plan)]; const orden = [...new Set([...pref, ...TODAS_FOTOS])]; const f = orden.find((x) => !USOS.get(x)) || null; ASIG.set(a.e, f); if (f) USOS.set(f, 1); }); };
const fotoDe = (a) => { pagina(); if (!ASIG.has(a.e)) asignar([a]); return ASIG.get(a.e); };
const tarjeta = (a, extra = '') => `<li class="gt"><a class="gt-a" href="${demoUrl(a)}">${fotoDe(a) ? `<span class="gt-foto"><b class="gt-kj" aria-hidden="true">${KANJI[a.fam] || '旅'}</b><img src="${new URL('../img/f/' + fotoDe(a) + '-640.webp', import.meta.url).href}" alt="" loading="lazy" decoding="async" width="640" height="400"></span>` : `<span class="gt-foto gt-sin" aria-hidden="true"><b class="gt-kn">${KANJI[a.fam] || '旅'}</b></span>`}<span class="gt-cu"><span class="gt-meta">${esc(fam(a.fam).t)} · ${esc(a.ciudad)}</span><span class="gt-t">${esc(a.t)}</span><span class="gt-r">${esc(a.r)}</span><span class="gt-tags" aria-hidden="true"><i>#${esc(fam(a.fam).t.toLowerCase().replace(/\s+/g, ''))}</i><i>#${esc(norm(a.ciudad).replace(/\s+/g, ''))}</i></span></span></a>${extra}</li>`;

const FOTO_FAM = { plan: 'tokio', ciudades: 'asakusa', rutas: 'bambu', comer: 'izakaya', exp: 'kimono', cuando: 'kioto-noche' }; /* fotos de archivo orientativas */
/* ---------- Hub /viajar-a-japon/ ---------- */
function hub() {
  const sp = new URLSearchParams(location.search); const q0 = sp.get('q') || ''; const f0 = FAMILIAS.some((x) => x.id === sp.get('f')) ? sp.get('f') : ''; const c0 = CIUDADES.includes(sp.get('c')) ? sp.get('c') : '';
  const inicio = EMPIEZA.map((s) => porSlug(s)).filter(Boolean);
  const html = `<section class="sec"><div class="w"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <span aria-current="page">Guías de Japón</span></nav>
  <p class="ante">Descubre y planifica</p><h1>Guías para viajar a Japón</h1>
  <p class="lead">Ideas claras para elegir tu ruta, preparar el viaje y disfrutar cada día.</p>
  ${aviso('Maqueta del hub propuesto. Los títulos y las URLs son los de las guías actuales de Japonal; los resúmenes describen la decisión que resuelve cada guía. Los textos reales se conservan en producción con su URL.')}
  <form class="gbus" id="gform" role="search" aria-label="Buscar en las guías" novalidate>
    <label for="gq">Busca una ciudad, un barrio o una experiencia.</label>
    <div class="gbus-fila"><input type="search" id="gq" name="q" value="${esc(q0)}" autocomplete="off" placeholder="Por ejemplo: Tokio, ramen, onsen" aria-describedby="gcuenta"><button type="button" class="btn sec2" id="gfiltrar" aria-expanded="false" aria-controls="gfiltros">Filtrar <span id="gnfil" class="gn" aria-hidden="true"></span></button></div>
    <div class="gfiltros" id="gfiltros"><fieldset><legend>Tema</legend><div class="chips">${FAMILIAS.map((x) => `<label class="chip"><input type="radio" name="f" value="${x.id}" ${f0 === x.id ? 'checked' : ''}><span>${x.t}</span></label>`).join('')}</div></fieldset>
      <div class="campo"><label for="gc">Ciudad o zona</label><select id="gc" name="c"><option value="">Todas</option>${CIUDADES.map((x) => `<option ${c0 === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      <div class="gfiltros-acc"><button type="button" class="btn sec2" id="glimpiar">Limpiar filtros</button><button type="button" class="btn" id="gcerrar">Ver resultados</button></div></div>
  </form>
  <p id="gcuenta" class="gcuenta" role="status" aria-live="polite"></p>
  <div id="gres" hidden></div>
  <div id="gbase">
  ${tarjetaJR()}
  <h2 id="empieza" style="margin-top:36px">Empieza por aquí</h2>
  <ul class="gl gl3">${(asignar(inicio), inicio).map((a) => tarjeta(a)).join('')}</ul>
  <h2 style="margin-top:44px">Elige por tema</h2><p class="peq suave">Fotos de archivo orientativas. Cada tema reúne todas sus guías.</p>
  <ul class="gfam">${FAMILIAS.map((x) => { const f = FOTO_FAM[x.id]; return `<li><a class="gfam-a gfam-f" href="#fam-${x.id}"><img src="${new URL('../img/f/' + f + '-640.webp', import.meta.url).href}" alt="" loading="lazy" width="640" height="400"><span class="gfam-c"><b>${x.t}</b><small>${x.d}</small></span></a></li>`; }).join('')}</ul>
  ${FAMILIAS.map((x) => { const L = ARTICULOS.filter((a) => a.fam === x.id); return `<section class="gsec" id="fam-${x.id}" aria-labelledby="h-${x.id}"><h2 id="h-${x.id}">${x.t}</h2><p class="suave">${x.d}</p><ul class="gl">${(asignar(L), L).slice(0, 6).map((a) => tarjeta(a)).join('')}</ul>${L.length > 6 ? `<details class="gmas"><summary>Ver las ${L.length - 6} guías restantes de ${x.t.toLowerCase()}</summary><ul class="gl">${(asignar(L), L).slice(6).map((a) => tarjeta(a)).join('')}</ul></details>` : ''}</section>`; }).join('')}
  <div class="gfin"><h2>¿Prefieres que te ayudemos a elegir?</h2><p>Cuéntanos tu idea y te proponemos dos caminos posibles. No hay compromiso ni reserva.</p><div class="acciones"><a class="btn" href="${href('encuentra-tu-ruta/')}">Encuentra tu ruta</a><a class="btn sec2" href="${href('blog-viajes-japon/')}">Abrir el cuaderno de viaje</a></div></div>
  </div></div></section>`;
  const post = () => { setTimeout(() => graciaBlog(document.getElementById('main')), 0);
    const form = $('#gform'), cuenta = $('#gcuenta'), res = $('#gres'), base = $('#gbase'), pan = $('#gfiltros'), bf = $('#gfiltrar');
    const estado = () => ({ q: $('#gq').value.trim(), f: (form.querySelector('input[name=f]:checked') || {}).value || '', c: $('#gc').value });
    let ultimo = null;
    const pintar = (nuevo) => {
      const { q, f, c } = estado(); const clave = JSON.stringify([q, f, c]);
      if (clave === ultimo) return; /* sin cambios: no se vuelve a pintar (evita perder un clic al salir del campo) */
      ultimo = clave; const activos = (q ? 1 : 0) + (f ? 1 : 0) + (c ? 1 : 0);
      $('#gnfil').textContent = (f ? 1 : 0) + (c ? 1 : 0) || '';
      const sp2 = new URLSearchParams(); if (q) sp2.set('q', q); if (f) sp2.set('f', f); if (c) sp2.set('c', c);
      history.replaceState(history.state, '', location.pathname + (sp2.toString() ? '?' + sp2 : '') + location.hash);
      if (!activos) { res.hidden = true; base.hidden = false; cuenta.textContent = `${ARTICULOS.length} guías`; return; }
      const L = buscar(q, f, c); base.hidden = true; res.hidden = false;
      const etq = [q && `«${esc(q)}»`, f && fam(f).t, c].filter(Boolean).join(' · ');
      cuenta.innerHTML = `${L.length} ${L.length === 1 ? 'guía' : 'guías'} · Filtros aplicados: ${etq}`;
      res.innerHTML = L.length ? `<ul class="gl">${(asignar(L), L).map((a) => tarjeta(a)).join('')}</ul><p style="margin-top:16px"><button type="button" class="btn sec2" data-lim>Limpiar filtros</button></p>`
        : `<div class="vacio" style="text-align:left"><h2 style="font-size:24px">No encontramos una guía con esos filtros.</h2><p>Prueba otra ciudad o explora las guías de Japón.</p><div class="acciones"><button type="button" class="btn sec2" data-lim>Limpiar filtros</button><button type="button" class="btn" data-lim>Ver todas las guías</button></div></div>`;
      if (nuevo) log('guides_search', { resultados: L.length, filtros: activos });
    };
    const limpiar = () => { $('#gq').value = ''; $$('input[name=f]', form).forEach((r) => (r.checked = false)); $('#gc').value = ''; pintar(false); $('#gq').focus(); };
    form.addEventListener('submit', (e) => { e.preventDefault(); pintar(true); });
    $('#gq').addEventListener('input', () => pintar(false));
    $('#gq').addEventListener('change', () => pintar(true));
    form.addEventListener('change', (e) => { if (e.target.name === 'f' || e.target.name === 'c') pintar(true); });
    $('#glimpiar').addEventListener('click', limpiar);
    res.addEventListener('click', (e) => { if (e.target.closest('[data-lim]')) limpiar(); });
    const abrir = (v) => { pan.classList.toggle('abierto', v); bf.setAttribute('aria-expanded', String(v)); };
    bf.addEventListener('click', () => abrir(!pan.classList.contains('abierto')));
    $('#gcerrar').addEventListener('click', () => { abrir(false); cuenta.scrollIntoView({ block: 'start' }); bf.focus({ preventScroll: true }); });
    pan.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pan.classList.contains('abierto')) { abrir(false); bf.focus(); } });
    /* Elige por tema: salto explícito a la sección (el ancla nativa fallaba en algunos móviles) */
    $$('.gfam-a').forEach((l) => l.addEventListener('click', (e) => {
      const t = document.getElementById((l.getAttribute('href') || '').slice(1)); if (!t) return;
      e.preventDefault(); e.stopPropagation();
      history.replaceState(history.state, '', location.pathname + location.search + '#' + t.id);
      const h = (document.querySelector('header') || { offsetHeight: 0 }).offsetHeight;
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - h - 12, behavior: 'instant' });
      t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
    }));
    pintar(false);
  };
  return { titulo: 'Guías para viajar a Japón | Japonal', html, post };
}

/* ---------- Archivo /blog-viajes-japon/ ---------- */
function archivo(n) {
  const total = Math.ceil(ARTICULOS.length / POR_PAGINA);
  if (!(n >= 1 && n <= total)) return null;
  const L = ARTICULOS.slice((n - 1) * POR_PAGINA, n * POR_PAGINA);
  const u = (k) => href(k === 1 ? 'blog-viajes-japon/' : `blog-viajes-japon/pagina/${k}/`);
  const pagin = `<nav class="gpag" aria-label="Paginación del archivo">${n > 1 ? `<a class="btn sec2" rel="prev" href="${u(n - 1)}">Anterior</a>` : ''}<ul>${Array.from({ length: total }, (_, i) => `<li><a href="${u(i + 1)}" ${i + 1 === n ? 'aria-current="page"' : ''} aria-label="Página ${i + 1}">${i + 1}</a></li>`).join('')}</ul>${n < total ? `<a class="btn sec2" rel="next" href="${u(n + 1)}">Siguiente</a>` : ''}</nav>`;
  const html = `<section class="sec"><div class="w"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Guías de Japón</a> › <span aria-current="page">Cuaderno de viaje</span></nav>
  <div class="cv-cab"><span class="cv-sello" aria-hidden="true">記</span><div><p class="ante">旅日記 · tabi nikki</p><h1>Cuaderno de viaje${n > 1 ? `, página ${n}` : ''}</h1></div><span class="cv-pet" aria-hidden="true">桜</span></div><p class="lead">Página ${n} de ${total}: artículos ${(n - 1) * POR_PAGINA + 1} a ${(n - 1) * POR_PAGINA + L.length} de ${ARTICULOS.length}.</p>
  <div class="gidx" role="navigation" aria-label="Índice por temas"><p class="gidx-t">Elige un tema</p><ul class="gidx-l">${FAMILIAS.map((x) => `<li><a class="gidx-c" href="${href('viajar-a-japon/')}?f=${x.id}">#${esc(x.t)} <small>${ARTICULOS.filter((a) => a.fam === x.id).length}</small></a></li>`).join('')}</ul><p class="gidx-t">O una ciudad o zona</p><ul class="gidx-l">${CIUDADES.map((x) => `<li><a class="gidx-c gidx-c2" href="${href('viajar-a-japon/')}?c=${encodeURIComponent(x)}">#${esc(x)} <small>${ARTICULOS.filter((a) => a.ciudad === x).length}</small></a></li>`).join('')}</ul></div>
  ${aviso('El archivo real se ordena por fecha de publicación. Aquí no hay fechas porque no se inventan: se ordena por la secuencia del programa editorial. Cada página tiene su propia dirección y su propio contenido.')}
  <ul class="gl" style="margin-top:20px">${(asignar(L), L).map((a) => tarjeta(a)).join('')}</ul>${pagin}
  <p style="margin-top:28px"><a class="enlace" href="${href('viajar-a-japon/')}">Volver a las guías por tema</a></p></div></section>`;
  return { titulo: `Cuaderno de viaje${n > 1 ? `, página ${n}` : ''} | Japonal`, html, post: () => graciaBlog(document.getElementById('main')) };
}

/* ---------- Plantilla de artículo ---------- */
function relacionadas(a) {
  const misma = ARTICULOS.filter((x) => x.slug !== a.slug && (x.ciudad === a.ciudad && a.ciudad !== 'Todo Japón' || x.fam === a.fam));
  misma.sort((x, y) => (y.ciudad === a.ciudad) - (x.ciudad === a.ciudad) || (y.fam === a.fam) - (x.fam === a.fam));
  return misma.slice(0, 3);
}
const guardada = (a) => (ctx.ideas || []).some((i) => i.id === a.e);
function botonGuardar(a) { const g = guardada(a); return `<button type="button" class="btn sec2 gsave" data-guardar="${a.e}" aria-pressed="${g}" ${g ? '' : ''}>${g ? 'Idea guardada · Quitar' : 'Guardar idea'}</button>`; }
/* Páginas estáticas (navegación completa, no SPA) que complementan una guía. */
const ORIENTADORES = {
  'l/donde-alojarse-en-tokio': ['orientador-zona/tokio/', 'Tres preguntas (lo que quieres tener cerca, el ambiente y cómo entras y sales de la ciudad) para saber qué zonas de Tokio mirar primero. Orienta; no recomienda un alojamiento concreto.'],
  'l/aeropuerto-narita-a-tokio': ['orientador-traslado/narita/', 'Tres preguntas (zona, equipaje y prioridad) para saber qué traslado mirar desde Narita. No da tarifas: orienta y remite a las fuentes oficiales.'],
  'l/aeropuerto-haneda-a-tokio': ['orientador-traslado/haneda/', 'Tres preguntas (zona, equipaje y prioridad) para saber qué traslado mirar desde Haneda. No da tarifas: orienta y remite a las fuentes oficiales.'],
};
function articulo(a) {
  const f = fam(a.fam); const rel = relacionadas(a);
  const siguiente = a.fam === 'comer' ? ['Seguir al configurador', 'disenad-vuestro-viaje/'] : a.fam === 'plan' || a.fam === 'cuando' ? ['Pedir una propuesta con tus fechas', 'disenad-vuestro-viaje/'] : ['Encuentra la ruta que encaje', 'encuentra-tu-ruta/'];
  const h2 = H2[a.e] || ['Se define con el especialista y las fuentes oficiales', 'Recomendaciones del equipo, identificadas como tales', 'Qué comprobar antes de decidir'];
  const ori = ORIENTADORES[a.slug] ? `<div class="gfin" style="margin-bottom:18px"><h2>Orientador de muestra</h2><p>${ORIENTADORES[a.slug][1]}</p><div class="acciones"><a class="btn" href="${href(ORIENTADORES[a.slug][0])}">Abrir el orientador</a></div></div>` : '';
  const html = `<section class="sec"><div class="w" style="max-width:880px"><nav class="migas" aria-label="Migas de pan"><a href="${href('viajar-a-japon/')}">Guías de Japón</a> › <a href="${href('viajar-a-japon/')}#fam-${f.id}">${f.t}</a> › <span aria-current="page">${esc(a.ciudad)}</span></nav>
  <p class="ante">${esc(f.t)}</p><h1>${esc(a.t)}</h1><p class="lead">${esc(a.r)}</p>
  ${aviso(`Plantilla de artículo de la demo. El contenido real de esta guía se conserva en Japonal con su URL actual (<code>${esc(a.u)}</code>); la demo muestra la estructura propuesta y no inventa texto, datos, fotografías ni autor.`)}
  <p class="peq suave">Autor o equipo responsable: <strong>pendiente de confirmar por Japonal</strong>. Fecha de revisión: solo cuando haya una actualización real.</p>
  <div class="gantes"><h2>Antes de decidir</h2><dl><dt>Para quién encaja</dt><dd>Lo valida el especialista de Japonal.</dd><dt>Tiempo orientativo</dt><dd>Se indica solo si está comprobado.</dd><dt>Qué comprobar</dt><dd>Fuente oficial y fecha de verificación de horarios, tarifas y reservas.</dd></dl></div>
  <details class="gindice" open><summary>Índice de la guía</summary><ol>${h2.map((x, i) => `<li><a href="#s${i}">${esc(x)}</a></li>`).join('')}</ol></details>
  ${h2.map((x, i) => `<h2 id="s${i}" style="scroll-margin-top:90px">${esc(x)}</h2><p class="suave">Sección de la estructura propuesta. ${H2[a.e] ? 'Orden fijado en el plan editorial.' : 'El contenido se redacta y se revisa por una persona antes de publicar.'}</p>`).join('')}
  ${ori}
  <div class="gfin"><h2>Siguiente paso</h2><p>Cuando sepas qué te encaja, cuéntanoslo. Guardar ideas no es una reserva.</p><div class="acciones"><a class="btn" href="${href(siguiente[1])}">${siguiente[0]}</a>${botonGuardar(a)}</div></div>
  <h2 style="margin-top:36px">Lecturas relacionadas</h2><ul class="gl">${(asignar(rel), rel).map((x) => tarjeta(x)).join('')}</ul>
  <details class="gficha"><summary>Ficha editorial (interna de la demo)</summary><dl><dt>Pieza</dt><dd>${a.e} · semana ${a.sem} del programa</dd><dt>Estado</dt><dd>${ETQ[a.est]}${a.est === 'condicionada' ? ': no se publica sin confirmar hueco, intención y validación' : ''}</dd><dt>URL</dt><dd><code>${esc(a.u)}</code> (no cambia)</dd></dl></details>
  <p style="margin-top:24px"><a class="enlace" href="${href('viajar-a-japon/')}">Volver a las guías</a></p></div></section>`;
  const post = () => { ligarGuardar(); graciaBlog(document.getElementById('main')); };
  return { titulo: `${a.t} | Japonal`, html: html.replace('<div class="gfin"><h2>Siguiente paso', bloqueFuentes(a.fam, a.slug) + '<div class="gfin"><h2>Siguiente paso'), post };
}

function ligarGuardar(refrescar) {
  $$('[data-guardar]').forEach((b) => b.addEventListener('click', () => {
    const a = ARTICULOS.find((x) => x.e === b.dataset.guardar); ctx.ideas = ctx.ideas || [];
    const i = ctx.ideas.findIndex((x) => x.id === a.e);
    if (i >= 0) { ctx.ideas.splice(i, 1); log('idea_removed', { id: a.e }); } else { ctx.ideas.push({ id: a.e, titulo: a.t, slug: a.slug, compartir: true }); log('idea_saved', { id: a.e }); }
    if (refrescar) refrescar(); else { const g = guardada(a); b.textContent = g ? 'Idea guardada · Quitar' : 'Guardar idea'; b.setAttribute('aria-pressed', String(g)); const s = $('#gsave-msg'); if (s) s.textContent = g ? 'Idea guardada. No es una reserva.' : 'Idea quitada.'; }
  }));
}

/* ---------- Comer en Japón (/l/comer-en-japon/) ---------- */
function comer() {
  const a = porSlug('l/comer-en-japon');
  const locales = ARTICULOS.filter((x) => x.fam === 'comer' && x.slug !== a.slug);
  const pintarSel = () => {
    const box = $('#gsel'); const L = ctx.ideas || [];
    box.innerHTML = L.length ? `<p class="suave">Marca lo que decides compartir con tu especialista. Es una preferencia: el equipo valida si puede incorporarla, qué servicio presta y si hay coste o disponibilidad. No hay reserva ni mesa asegurada.</p>
      <ul class="gsel">${L.map((x, i) => `<li><label class="opt chk"><input type="checkbox" data-comp="${i}" ${x.compartir ? 'checked' : ''}><span class="caja"><a href="${href(x.slug + '/')}">${esc(x.titulo)}</a><small class="suave"> · idea editorial guardada</small></span></label><button type="button" class="link-btn" data-quitar="${i}" aria-label="Quitar: ${esc(x.titulo)}">Quitar</button></li>`).join('')}</ul>
      <p class="peq suave">Se compartirán <b>${L.filter((x) => x.compartir).length}</b> de ${L.length}. Se envían solo con la solicitud confirmada, no con cada clic.</p>
      <div class="acciones"><a class="btn" href="${href('disenad-vuestro-viaje/')}">Seguir al configurador</a></div>`
      : `<div class="vacio" style="text-align:left"><h3 style="font-size:22px">Guarda las ideas que te apetece incluir en el viaje.</h3><p>Después podrás compartirlas con tu especialista.</p></div>`;
    $$('[data-comp]', box).forEach((c) => c.addEventListener('change', () => { ctx.ideas[+c.dataset.comp].compartir = c.checked; pintarSel(); }));
    $$('[data-quitar]', box).forEach((c) => c.addEventListener('click', () => { const t = ctx.ideas.splice(+c.dataset.quitar, 1)[0]; log('idea_removed', { id: t.id }); pintarSel(); refrescarBotones(); $('#gsel-t').focus(); }));
  };
  const refrescarBotones = () => $$('[data-guardar]').forEach((b) => { const x = ARTICULOS.find((y) => y.e === b.dataset.guardar); const g = guardada(x); b.textContent = g ? 'Idea guardada · Quitar' : 'Guardar idea'; b.setAttribute('aria-pressed', String(g)); });
  const html = `<section class="sec"><div class="w" style="max-width:980px"><nav class="migas" aria-label="Migas de pan"><a href="${href('viajar-a-japon/')}">Guías de Japón</a> › <a href="${href('viajar-a-japon/')}#fam-comer">Comer en Japón</a> › <span aria-current="page">Guía práctica</span></nav>
  <p class="ante">Comer en Japón</p><h1>Comer en Japón, sin complicarte el viaje</h1><p class="lead">Organiza tus comidas por zonas, presupuesto y forma de reservar.</p>
  ${aviso('Las tarjetas representan artículos de Japonal, no restaurantes verificados ni reservas. Una ficha de establecimiento solo se publicará con nombre, ubicación, canal oficial, especialidad, rango en yenes fechado, condiciones de reserva y última revisión; lo que no esté validado se omite.')}
  <nav class="gindice" aria-label="Índice de la guía"><ol><li><a href="#antes">Antes de elegir</a></li><li><a href="#donde">Dónde comer</a></li><li><a href="#reservar">Cómo reservar</a></li><li><a href="#seleccion">Tu selección</a></li></ol></nav>
  <h2 id="antes" style="scroll-margin-top:90px">Antes de elegir</h2><p class="suave">Parte de la ciudad y el barrio en los que estarás, y piensa en cómo encaja una comida en el recorrido del día. Para platos y cultura culinaria, ve a <a class="enlace" href="${href('viajar-a-japon/comida-japon/')}">Qué comer en Japón</a>. Para probar un buscador de restaurantes de ejemplo, con filtros y mapa, abre <a class="enlace" href="${href('gastronomia-japon/')}">Japón a la carta</a>.</p>
  <h2 id="donde" style="scroll-margin-top:90px">Dónde comer</h2><p class="suave">Guías locales para cada zona. Guarda las que te apetezca incluir.</p>
  <ul class="gl">${(asignar(locales), locales).slice(0, 8).map((x) => tarjeta(x, botonGuardar(x))).join('')}</ul>
  <aside class="gantes" aria-labelledby="sel-t"><h2 id="sel-t">Selecciones con criterio (piloto)</h2><p class="suave">Una ficha con fuente y fecha, y un plan por afición. Ninguna está revisada todavía por Japonal y se indica su estado.</p><p class="acciones"><a class="btn sec2" href="${href('seleccion/comer-japon/')}">Comer Japón</a><a class="btn sec2" href="${href('seleccion/tokio-a-tu-gusto/')}">Tokio, a tu gusto</a><a class="btn sec2" href="${href('frases-en-japones/')}">Frases en japonés</a></p></aside>
  <h2 id="reservar" style="scroll-margin-top:90px">Cómo reservar</h2><p class="suave">Las condiciones de reserva de cada lugar se comprueban con su canal oficial y se indica la fecha de verificación. Japonal no confirma mesas automáticamente.</p>
  <h2 id="seleccion" style="scroll-margin-top:90px" tabindex="-1"><span id="gsel-t" tabindex="-1">Tu selección</span></h2><p id="gsave-msg" class="sr" role="status" aria-live="polite"></p><div id="gsel"></div>
  <p class="peq suave" style="margin-top:24px">Michelin: cualquier cifra debe citar edición y fuente y no convertirse en disponibilidad actual. En esta demo no se muestra ninguna.</p>
  <details class="gficha"><summary>Ficha editorial (interna de la demo)</summary><dl><dt>Pieza</dt><dd>${a.e} · semana ${a.sem}</dd><dt>URL</dt><dd><code>${esc(a.u)}</code> (no cambia)</dd></dl></details></div></section>`;
  const post = () => { pintarSel(); ligarGuardar(() => { pintarSel(); refrescarBotones(); }); graciaBlog(document.getElementById('main')); };
  return { titulo: 'Comer en Japón, sin complicarte el viaje | Japonal', html, post };
}

/* ---------- Resolvedor ---------- */
const SLUG_JR = 'l/subida-precio-japan-rail-pass';
const tarjetaJR = () => `<aside class="jr-dest" aria-labelledby="jr-t"><div><p class="ante">Guía de muestra</p><h3 id="jr-t">¿Te compensa el Japan Rail Pass?</h3><p>Cuatro rutas calculadas con billetes sueltos y pases regionales para decidir sin pagar de más. Las tarifas se validan con las fuentes oficiales antes de publicar.</p></div><a class="btn" href="${href(SLUG_JR + '/')}">Leer la guía</a></aside>`;
function vistaJR() {
  const html = `<section class="sec"><div class="w"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">Japan Rail Pass</span></nav>
  <h1 class="sr">Japan Rail Pass: precios y cuándo merece la pena</h1>
  <p class="aviso-demo" role="note"><strong>Artículo de muestra.</strong> Las tarifas siguen pendientes de validar con las fuentes oficiales; mantiene la URL de la guía actual.</p>
  <iframe class="jr-marco" id="jr-marco" title="Japan Rail Pass: precios y cuándo merece la pena" src="${href('articulo/japan-rail-pass/')}?incrustado=1" loading="lazy"></iframe></div></section>`;
  const post = () => { const f = document.getElementById('jr-marco'); if (!f) return; const aj = () => { try { const d = f.contentDocument; if (d && d.documentElement) f.style.height = Math.ceil(d.documentElement.scrollHeight) + 'px'; } catch (_) { /* mismo origen: no debería fallar */ } };
    f.addEventListener('load', () => { aj(); try { new ResizeObserver(aj).observe(f.contentDocument.documentElement); } catch (_) { /* sin ResizeObserver */ } }); };
  return { html, titulo: 'Japan Rail Pass: precios y cuándo merece la pena | Japonal', post };
}
export function vistaGuias(p) {
  if (p === SLUG_JR) return vistaJR();
  if (p === 'viajar-a-japon') return hub();
  if (p === 'blog-viajes-japon') return archivo(1);
  const m = p.match(/^blog-viajes-japon\/pagina\/(\d+)$/); if (m) return Number(m[1]) === 1 ? null : archivo(Number(m[1]));
  if (p === 'japones-y-costumbres') return vistaJaponesCostumbres();
  if (p === 'experiencias-japon' || p.startsWith('experiencias-japon/')) return vistaExperiencias(p);
  if (p === 'descubre-japon') return vistaDescubre();
  if (p === 'telefonos-utiles-japon') return vistaTelefonos();
  if (p === 'viajar-a-japon/que-idioma-se-habla-en-japon') return vistaIdioma();
  if (p === 'viajar-a-japon/dinero-japon') return vistaDinero();
  if (p === 'viajar-a-japon/preguntas-frecuentes') return vistaPreguntas();
  if (p === 'como-moverte-por-japon') return vistaTransporte();
  if (p === 'frases-en-japones') { try { history.replaceState(null, '', location.pathname + location.search + '#frases'); } catch (_) { /* sin historial */ } const v = vistaJaponesCostumbres(); return { ...v, titulo: 'Frases en japonés para tu viaje | Japonal' }; }
  const sel = vistaSeleccion(p); if (sel) return sel;
  if (p === 'l/comer-en-japon') return comer();
  const gl = vistaGuiaL(p); if (gl) return gl;
  const a = porSlug(p); if (a) return articulo(a);
  return null;
}


/* ---------- Bloque «Blog» de la portada ---------- */
export function blogHome() {
  const dest = [...EMPIEZA.map((s) => porSlug(s)), ...['cuando', 'exp', 'ciudades'].map((f) => ARTICULOS.find((a) => a.fam === f && !EMPIEZA.includes(a.slug)))].filter(Boolean).slice(0, 6);
  return `<section class="sec blog-home" id="blog" style="border-top:1px solid var(--linea)"><div class="w">
    <p class="ante">Blog y guías</p><h2>Guías para preparar tu viaje a Japón</h2>
    <p class="lead">${ARTICULOS.length} guías para decidir mejor: qué ver, cuándo ir, cómo comer y cómo moverte.</p>
    <ul class="gfam" style="margin-top:20px">${FAMILIAS.map((x) => `<li><a class="gfam-a gfam-f" href="${href('viajar-a-japon/')}#fam-${x.id}"><img src="${new URL('../img/f/' + FOTO_FAM[x.id] + '-640.webp', import.meta.url).href}" alt="" loading="lazy" width="640" height="400"><span class="gfam-c"><b>${x.t}</b><small>${x.sub}</small></span></a></li>`).join('')}</ul>
    ${tarjetaJR()}
    <ul class="gl gl3">${(asignar(dest), dest).map((a) => tarjeta(a)).join('')}</ul>
    <p class="acciones"><a class="btn" href="${href('viajar-a-japon/')}">Ver todas las guías</a><a class="btn sec2" href="${href('blog-viajes-japon/')}">Abrir el cuaderno de viaje</a></p>
  </div></section>`;
}

export function graciaBlogHome() { graciaBlog(document.getElementById('blog') || document); }
