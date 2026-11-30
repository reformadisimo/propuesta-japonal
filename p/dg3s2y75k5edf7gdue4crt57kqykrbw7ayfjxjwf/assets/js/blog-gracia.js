/* Gracia del blog y las guías (demo): pétalos, kanji, sellos numerados, subrayado que se dibuja, barra de lectura con pétalo,
   aparición al bajar y tiempo de lectura real. Solo decoración: no cambia ni mueve texto. Respeta «reducir movimiento». */
import { esc, href } from './util.js';

export const KANJI = { plan: '計', ciudades: '街', rutas: '道', comer: '食', exp: '体験', cuando: '時' };
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fuentes oficiales comprobadas (29-30 nov 2026). Solo enlaces a páginas institucionales; no se copia su texto. */
export const FUENTES = {
  exteriores: ['Recomendaciones de viaje a Japón (Ministerio de Asuntos Exteriores de España)', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Japon'],
  embajada: ['Embajada de España en Tokio: localización, contacto y emergencia consular', 'https://www.exteriores.gob.es/Embajadas/tokio/es/Paginas/index.aspx'],
  desastres: ['Preparación ante desastres en Japón (Embajada de España en Tokio)', 'https://www.exteriores.gob.es/Embajadas/tokio/es/ViajarA/Paginas/Preparaci%C3%B3n-ante-desastres.aspx'],
  jnto: ['Preguntas frecuentes para planificar el viaje (Organización Nacional de Turismo de Japón, en español)', 'https://www.japan.travel/es/plan/faq/'],
  embJp: ['Embajada de Japón en España', 'http://www.es.emb-japan.go.jp/']
};
export function fuentesPara(fam, slug = '') {
  const k = ['exteriores', 'jnto'];
  if (/tifon|lluvia|tsuyu|terremoto|nieve|invierno/.test(slug) || fam === 'rutas') k.push('desastres');
  if (fam === 'plan' || fam === 'ciudades' || /telefon|aeropuerto|visado|requisitos/.test(slug)) k.push('embajada');
  if (fam === 'plan') k.push('embJp');
  return [...new Set(k)].map((x) => FUENTES[x]);
}
export const bloqueFuentes = (fam, slug) => `<aside class="bg-fuentes" aria-label="Fuentes oficiales"><h2>Para comprobar los datos que cambian</h2><p>Horarios, tarifas, requisitos de entrada y avisos de seguridad se confirman en la fuente oficial antes de viajar.</p><ul>${fuentesPara(fam, slug).map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}<span class="vh"> (se abre en otra pestaña)</span></a></li>`).join('')}</ul></aside>`;

/* Enlaces internos dentro del texto: una vez por palabra y como mucho cuatro por guía. Solo hacia guías y páginas que existen en la demo. */
const AUTO = [
  [/\b(Fushimi Inari)\b/, 'l/fushimi-inari-taisha/'], [/\b(Senso-ji|Sensoji|Sensō-ji)\b/, 'l/templo-sensoji/'], [/\b(Kiyomizu(?:-dera|dera)?)\b/, 'l/kiyomizudera/'],
  [/\b(Shibuya)\b/, 'l/cruce-de-shibuya/'], [/\b(Himeji)\b/, 'l/himeji/'], [/\b(Kamakura)\b/, 'l/kamakura-y-enoshima/'], [/\b(Nikko|Nikkō)\b/, 'l/nikko-en-un-dia-templos-cascadas-y-naturaleza-cerca-de-tokio/'],
  [/\b(Koyasan|Kōyasan)\b/, 'l/koyasan-alojate-en-un-templo-budista-en-japon/'], [/\b(Kumano Kodo)\b/, 'l/guia-kumano-kodo/'], [/\b(Gion)\b/, 'l/barrio-gion-geishas/'],
  [/\b(Hokkaido|Hokkaidō)\b/, 'l/viaje-a-hokkaido/'], [/\b(Kyushu|Kyūshū)\b/, 'l/ruta-por-kyushu/'], [/\b(Shikoku)\b/, 'l/ruta-por-shikoku/'], [/\b(Golden Week)\b/, 'l/golden-week/'],
  [/\b(tifones?)\b/i, 'l/tifones-en-japon/'], [/\b(momiji)\b/i, 'l/prevision-momiji/'], [/\b(Japan Rail Pass|JR Pass)\b/, 'l/subida-precio-japan-rail-pass/'],
  [/\b(goshuin)\b/i, 'l/goshuin-sellos-templos-japon/'], [/\b(omamori)\b/i, 'l/omamori-amuleto-japones/'], [/\b(kintsugi)\b/i, 'l/kintsugi/'], [/\b(bonsái|bonsai)\b/i, 'l/bonsai/'],
  [/\b(origami)\b/i, 'l/origami/'], [/\b(matcha)\b/i, 'l/matcha/'], [/\b(takoyaki)\b/i, 'l/takoyaki/'], [/\b(okonomiyaki)\b/i, 'l/okonomiyaki/'], [/\b(wagyu)\b/i, 'l/carne-wagyu-kobe/'],
  [/\b(karaoke)\b/i, 'l/karaoke-japon/'], [/\b(izakayas?)\b/i, 'l/izakayas-tabernas-japonesas/'], [/\b(sushi)\b/i, 'l/como-comer-sushi/'], [/\b(kimonos?)\b/i, 'l/kimono/'], [/\b(sakura|cerezos?)\b/i, 'l/sakura-en-japon/']
];
export function enlazar(textoEsc, propio = '', tope = 4, usados = new Set()) {
  let out = textoEsc;
  for (const [re, ruta] of AUTO) {
    if (usados.size >= tope) break;
    if (ruta === propio || usados.has(ruta)) continue;
    const m = re.exec(out); if (!m) continue;
    const i = m.index; if (/<[^>]*$/.test(out.slice(0, i))) continue;
    out = out.slice(0, i) + `<a class="bg-in" href="${href(ruta)}">${m[0]}</a>` + out.slice(i + m[0].length);
    usados.add(ruta);
  }
  return out;
}
export const minutosLectura = (palabras) => Math.max(1, Math.round(palabras / 200));

export const petalos = (n = 7) => `<span class="bg-pet" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--x:${8 + i * 13}%;--d:${(i * 1.7) % 9}s;--t:${9 + (i % 4) * 2}s;--s:${.7 + (i % 3) * .25}"></i>`).join('')}</span>`;

/* Activa lo que depende del navegador: aparición al bajar, sellos, barra de lectura y kanji en las familias. */
export function graciaBlog(raiz = document) {
  const q = (s) => [...raiz.querySelectorAll(s)];
  const sin = quieto();
  q('.gfam-a').forEach((a) => { if (a.querySelector('.bg-kj')) return; const id = (a.getAttribute('href') || '').split('#fam-')[1]; const k = KANJI[id]; if (k) a.insertAdjacentHTML('afterbegin', `<span class="bg-kj" aria-hidden="true">${k}</span>`); });
  q('.fr-s h2').forEach((h, i) => { if (!h.dataset.n) { h.dataset.n = String(i + 1).padStart(2, '0'); h.classList.add('bg-h'); } });
  const objetivos = q('.fr-s, .gt, .gfam li, .gfin, .gl-l li, .bg-fuentes, .bg-web');
  if (sin || !('IntersectionObserver' in window)) { objetivos.forEach((e) => e.classList.add('bg-vis')); } else {
    objetivos.forEach((e) => e.classList.add('bg-rv'));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('bg-vis'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    objetivos.forEach((e) => io.observe(e));
  }
  const art = raiz.querySelector('article.fr'); document.querySelector('.bg-prog')?.remove();
  if (art) {
    document.body.insertAdjacentHTML('beforeend', '<div class="bg-prog" aria-hidden="true"><b></b><i></i></div>');
    const barra = document.querySelector('.bg-prog'); const b = barra.querySelector('b'); const p = barra.querySelector('i');
    const f = () => { const r = art.getBoundingClientRect(); const t = Math.min(1, Math.max(0, (-r.top) / Math.max(1, r.height - innerHeight))); b.style.transform = `scaleX(${t})`; p.style.left = (t * 100) + '%'; barra.style.opacity = r.bottom < 0 ? 0 : 1; };
    addEventListener('scroll', f, { passive: true }); f();
    new MutationObserver(() => { if (!document.body.contains(art)) { barra.remove(); removeEventListener('scroll', f); } }).observe(document.getElementById('main') || document.body, { childList: true });
  }
}
