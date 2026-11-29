/* Home: «Aprende a decir buenos días en japonés» (con voz) y acceso a las herramientas interactivas.
   Voz: en móvil, MP3 de demostración (voz sintética); en ordenador con voz japonesa, la del dispositivo. */
import { esc, href, $, $$ } from './util.js';

const SALUDOS = [
  { id: 'p01', es: 'Buenos días', jp: 'おはようございます。', ro: 'Ohayō gozaimasu.' },
  { id: 'p02', es: 'Hola / buenas tardes', jp: 'こんにちは。', ro: 'Konnichiwa.' },
  { id: 'p03', es: 'Buenas noches (al saludar)', jp: 'こんばんは。', ro: 'Konbanwa.' },
  { id: 'p04', es: 'Muchas gracias', jp: 'ありがとうございます。', ro: 'Arigatō gozaimasu.' },
];
const SIL = /(?:ch|sh|ts|[bcdfghjklmnprstwyz])*[aeiouāēīōū](?:n(?![aeiouāēīōū]))?|n|\s+|./gi;
const sil = (t) => (String(t).match(SIL) || []).map((x) => (/^\s+$/.test(x) ? ' ' : `<span class="jc-sil" aria-hidden="true">${esc(x)}</span>`)).join('');
const HERR = [
  ['Japonés y costumbres', 'Frases, carteles, cómo comportarte y práctica con escenas.', 'japones-y-costumbres/'],
  ['Descubre Japón', 'Diez experiencias interactivas para entender el día a día.', 'descubre-japon/'],
  ['Descubre tu Japón en 60 segundos', 'Seis preguntas y dos rutas posibles.', 'descubre-tu-viaje/'],
  ['Cuántos días dedicar a una ciudad', 'Planificador para Tokio, Kioto y Osaka.', 'planificador-ciudad/'],
  ['Qué época encaja contigo', 'Comparador estacional.', 'comparador-estacional/'],
  ['Dónde comer según lo que te apetece', 'Explorador de comida por barrio.', 'explorador-comida/'],
  ['Qué excursión te compensa', 'Revisor de excursiones desde Tokio, Kioto y Osaka.', 'revisor-excursion/'],
  ['En qué zona de Tokio dormir', 'Selector de zona con fuentes oficiales.', 'orientador-zona/tokio/'],
  ['Japón en el bolsillo', 'Quince problemas del viaje y la herramienta adecuada.', 'japon-en-el-bolsillo/'],
];

/* Cada letra lleva su punto de salida (arriba y a los lados) y su turno; se juntan al llegar. */
const letras = (txt, lento) => { const l = [...txt]; const paso = lento ? 0.62 : (l.length <= 4 ? 0.42 : 0.2); return l.map((c, i) => { const lado = i % 2 ? 1 : -1; const x = lado * (60 + ((i * 47) % 110)); const y = -(150 + ((i * 53) % 90)); const r = lado * (20 + ((i * 17) % 25)); return `<span class="hs-c" style="--x:${x}px;--y:${y}px;--r:${r}deg;--d:${((lento ? 0.9 : 0.7) + i * paso).toFixed(2)}s${lento ? ';--t:3.8s' : ''}">${c}</span>`; }).join(''); };
export function signoHero() {
  return `<div class="hs" data-hjc><span class="hs-jp" lang="ja">${letras('ようこそ', true)}</span><span class="hs-t"><span class="hs-es">Bienvenido</span><span class="hj-ro hs-ro" lang="ja-Latn" aria-label="Se pronuncia: Yōkoso">${sil('Yōkoso')}</span></span>
    <button type="button" class="hs-b" data-hj="yokoso" data-t="ようこそ" data-l="0" aria-label="Escuchar: ようこそ, bienvenido">${'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor"/><path d="M17 8.5a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>'}<span>Escuchar</span></button><span class="sr hj-m" role="status" aria-live="polite"></span></div>`;
}
export function homeJapones() {
  return `<section class="sec alt" id="aprende-japones"><div class="w">
    <p class="ante">Pruébalo ahora</p><h2>Aprende a decir buenos días en japonés.</h2>
    <p class="lead">Pulsa y escucha. Es una voz sintética de demostración; con Japonal practicas frases útiles antes de viajar.</p>
    <ul class="hj-l">${SALUDOS.map((s) => `<li class="hj-f" data-hjc><div><span class="hj-es">${esc(s.es)}</span><span class="hj-jp" lang="ja">${esc(s.jp)}</span><span class="hj-ro" lang="ja-Latn" aria-label="Se pronuncia: ${esc(s.ro)}">${sil(s.ro)}</span></div>
      <div class="hj-b"><button type="button" class="btn sec2" data-hj="${s.id}" data-t="${esc(s.jp)}" data-l="0" aria-label="Escuchar: ${esc(s.es)}">Escuchar</button><button type="button" class="btn sec2" data-hj="${s.id}" data-t="${esc(s.jp)}" data-l="1" aria-label="Escuchar más despacio: ${esc(s.es)}">Más despacio</button></div></li>`).join('')}</ul>
    <p class="peq suave hj-m" id="hj-msg" role="status" aria-live="polite"></p>
    <p style="margin-top:14px"><a class="btn" href="${href('japones-y-costumbres/')}">Ver todas las frases, carteles y costumbres</a></p>
    <h3 style="margin-top:44px">Todas las herramientas para preparar tu viaje</h3>
    <div class="rejilla" style="margin-top:16px">${HERR.map((h) => `<article class="tarj"><div class="cuerpo"><h3>${esc(h[0])}</h3><p class="suave" style="margin:0">${esc(h[1])}</p><div class="pie"><a class="enlace" href="${href(h[2])}">Probar<span class="sr">: ${esc(h[0])}</span></a></div></div></article>`).join('')}</div>
  </div></section>`;
}

let rep = null; let tok = 0; let raf = 0; let activo = null;
const pintar = (frac) => {
  if (!activo) return; const sp = activo.querySelectorAll('.jc-sil');
  if (frac === null) { activo.classList.remove('oyendo'); sp.forEach((e) => e.classList.remove('on')); return; }
  activo.classList.add('oyendo'); const n = Math.ceil(Math.min(1, frac) * sp.length); sp.forEach((e, i) => e.classList.toggle('on', i < n));
};
const fin = () => { cancelAnimationFrame(raf); clearInterval(raf); pintar(null); activo = null; };
const jaVoces = () => { try { return (window.speechSynthesis && speechSynthesis.getVoices().filter((v) => /^ja/i.test(v.lang))) || []; } catch (_) { return []; } };
/* Saludo del hero: 3 s «Bienvenido / Yōkoso» y después el saludo de la hora en España (antes de las 12 buenos días, de 12 a 21 buenas tardes, el resto buenas noches), con su audio. */
const saludoHora = () => {
  let h = 12; try { h = Number(new Intl.DateTimeFormat('es-ES', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Madrid' }).format(new Date())); } catch (_) { h = new Date().getHours(); }
  return h >= 6 && h < 12 ? SALUDOS[0] : h >= 12 && h < 21 ? SALUDOS[1] : SALUDOS[2];
};
const cambiarSigno = () => {
  const hs = document.querySelector('.hs[data-hjc]'); if (!hs || hs.dataset.cambiado) return; hs.dataset.cambiado = '1';
  const s = saludoHora(); const jp = hs.querySelector('.hs-jp'); const es = hs.querySelector('.hs-es'); const ro = hs.querySelector('.hs-ro'); const b = hs.querySelector('.hs-b');
  const poner = () => {
    jp.innerHTML = letras(s.jp.replace('。', '')); jp.style.fontSize = s.jp.length > 6 ? 'clamp(20px,3.4vw,28px)' : '';
    es.textContent = s.es.replace('Hola / b', 'B').replace(/ \(.*\)/, ''); ro.innerHTML = sil(s.ro.replace('.', '')); ro.setAttribute('aria-label', `Se pronuncia: ${s.ro}`);
    b.dataset.hj = s.id; b.dataset.t = s.jp; b.setAttribute('aria-label', `Escuchar: ${s.jp}, ${s.es.toLowerCase()}`);
  };
  const quieto = !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (quieto) { poner(); return; }
  hs.classList.add('hs-cae'); setTimeout(() => { poner(); hs.classList.remove("hs-cae"); hs.classList.add("hs-sube"); setTimeout(() => hs.classList.remove("hs-sube"), 900); }, 600);
};
export function homeJaponesPost() {
  setTimeout(cambiarSigno, 9300);
  $$('[data-hj]').forEach((b) => b.addEventListener('click', () => {
    const lento = b.dataset.l === '1'; const my = ++tok; const cont = b.closest('[data-hjc]'); const msg = (t) => { const m = (cont && cont.querySelector('.hj-m')) || $('#hj-msg'); if (m) m.textContent = t; };
    try { if (rep) { rep.pause(); rep = null; } speechSynthesis.cancel(); } catch (_) { /* sin audio */ }
    fin(); activo = cont.querySelector('.hj-ro');
    const movil = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
    const v = jaVoces();
    if (v.length && !movil) {
      const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = 'ja-JP'; u.voice = v[0]; u.rate = lento ? 0.45 : 0.75;
      u.onerror = () => my === tok && msg('No se ha podido reproducir el audio en este dispositivo.');
      u.onstart = () => { if (my !== tok) return; const t0 = Date.now(); const dur = b.dataset.t.length * (lento ? 260 : 150); clearInterval(raf); raf = setInterval(() => { if (my !== tok) { clearInterval(raf); return; } const f = (Date.now() - t0) / dur; pintar(f); if (f >= 1) fin(); }, 80); };
      u.onend = () => { if (my === tok) fin(); };
      speechSynthesis.speak(u); msg(lento ? 'Voz de tu dispositivo, más despacio.' : 'Voz de tu dispositivo, velocidad normal.'); return;
    }
    try {
      rep = new Audio(new URL(`../audio/mp3/${b.dataset.hj}-${lento ? 'lento' : 'normal'}.mp3?v=3`, import.meta.url).href);
      rep.onplaying = () => { if (my !== tok) return; msg(lento ? 'Voz sintética de demostración, más despacio.' : 'Voz sintética de demostración, velocidad normal.'); const r = rep; const tic = () => { if (my !== tok || !r) return; if (r.duration > 0) pintar(r.currentTime / r.duration); raf = requestAnimationFrame(tic); }; cancelAnimationFrame(raf); raf = requestAnimationFrame(tic); };
      rep.onended = () => { if (my === tok) fin(); };
      rep.onerror = () => msg('No se ha podido reproducir el audio en este dispositivo. Lee la pronunciación escrita.');
      const p = rep.play(); if (p && p.catch) p.catch(() => msg('No se ha podido reproducir el audio en este dispositivo. Lee la pronunciación escrita.'));
    } catch (_) { msg('No se ha podido reproducir el audio en este dispositivo.'); }
  }));
}
