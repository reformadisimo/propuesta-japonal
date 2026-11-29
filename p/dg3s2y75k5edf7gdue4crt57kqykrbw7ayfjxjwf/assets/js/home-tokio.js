/* Home: «Ahora en Tokio». Hora, amanecer, atardecer y fase de la luna son reales (cálculo astronómico y reloj del dispositivo).
   Temperatura, lluvia, humedad y viento son VALORES DE EJEMPLO de la demo: siguen el clima típico de Tokio por mes y una variación
   estable por día, pero no son una medición. En la web real se conectan a un servicio meteorológico en vivo. */
import { esc, href } from './util.js';

const TZ = 'Asia/Tokyo';
const LAT = 35.68, LON = 139.69;
/* Medias típicas de Tokio por mes (ene..dic), aproximadas */
const MIN = [2, 3, 6, 11, 16, 19, 23, 25, 21, 15, 9, 4];
const MAX = [10, 11, 14, 19, 24, 26, 30, 31, 27, 21, 17, 12];
const HUM = [52, 53, 56, 62, 66, 73, 77, 75, 76, 71, 66, 58];
const LLU = [10, 12, 18, 20, 22, 30, 25, 22, 30, 25, 14, 8];
const ESTACION = [['冬', 'fuyu', 'Invierno'], ['冬', 'fuyu', 'Invierno'], ['春', 'haru', 'Primavera'], ['春', 'haru', 'Primavera'], ['春', 'haru', 'Primavera'], ['夏', 'natsu', 'Verano'], ['夏', 'natsu', 'Verano'], ['夏', 'natsu', 'Verano'], ['秋', 'aki', 'Otoño'], ['秋', 'aki', 'Otoño'], ['秋', 'aki', 'Otoño'], ['冬', 'fuyu', 'Invierno']];
const H_MS = 36e5, D_MS = 864e5;

const hs = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const suave = (f) => f * f * (3 - 2 * f);
const ruido = (t, sal, paso) => { const u = t / paso, d = Math.floor(u), f = suave(u - d); return hs(d + sal) * (1 - f) + hs(d + 1 + sal) * f; };
const jst = (t) => new Date(t + 9 * H_MS);
const horaJst = (t) => (((t + 9 * H_MS) / H_MS) % 24 + 24) % 24;
const doy = (t) => { const d = jst(t); return (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / D_MS; };
const interp = (a, t) => { const p = (doy(t) / 365.25) * 12 - 0.5, i = Math.floor(p), f = p - i; return a[((i % 12) + 12) % 12] * (1 - f) + a[(((i + 1) % 12) + 12) % 12] * f; };

function temp(t) {
  const mn = interp(MIN, t), mx = interp(MAX, t), p = (horaJst(t) - 5 + 24) % 24;
  const x = p <= 9 ? p / 9 : (p - 9) / 15;
  const base = p <= 9 ? mn + (mx - mn) * (1 - Math.cos(Math.PI * x)) / 2 : mx - (mx - mn) * (1 - Math.cos(Math.PI * x)) / 2;
  return base + (ruido(t, 1, D_MS) - 0.5) * 5;
}
const lluvia = (t) => Math.max(0, Math.min(90, Math.round(interp(LLU, t) * (0.4 + 1.6 * ruido(t, 7, 3 * H_MS)) / 5) * 5));
const hora = (t) => horaJst(t);
const humedad = (t) => { const noche = (1 + Math.cos(((hora(t) - 4) / 24) * 2 * Math.PI)) / 2; return Math.max(30, Math.min(95, Math.round(interp(HUM, t) + (ruido(t, 3, D_MS) - 0.5) * 20 + noche * 8 - 4))); };
const viento = (t) => { const h = hora(t), dia = h > 8 && h < 19 ? 1 : 0.6; return Math.max(1, Math.round((2 + ruido(t, 11, 3 * H_MS) * 11) * dia)); };

/* Amanecer y atardecer (fórmulas NOAA simplificadas), en minutos desde medianoche, hora de Japón */
function solar(t) {
  const d = jst(t), N = Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / D_MS);
  const g = (2 * Math.PI / 365) * (N - 1), r = Math.PI / 180;
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(LAT * r) * Math.cos(dec)) - Math.tan(LAT * r) * Math.tan(dec)) / r;
  return { sr: 720 - 4 * (LON + ha) - eqt + 540, ss: 720 - 4 * (LON - ha) - eqt + 540 };
}
const hm = (m) => { const x = Math.round(m), hh = Math.floor(x / 60), mm = x % 60; return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; };

function fase(t) { /* edad de la luna en días y fracción iluminada */
  const edad = ((((t - Date.UTC(2000, 0, 6, 18, 14)) / D_MS) % 29.530588) + 29.530588) % 29.530588;
  return { edad, f: (1 - Math.cos((2 * Math.PI * edad) / 29.530588)) / 2 };
}
function luna(t) {
  const { edad, f } = fase(t), R = 24, rx = Math.abs(1 - 2 * f) * R, creciente = edad < 14.765;
  const luz = `M0 ${-R} A${R} ${R} 0 0 1 0 ${R} A${rx.toFixed(2)} ${R} 0 0 ${f > 0.5 ? 1 : 0} 0 ${-R} Z`;
  return `<svg class="tk-ico" viewBox="-30 -30 60 60" width="64" height="64" aria-hidden="true"><circle r="${R}" fill="rgba(255,255,255,.12)"/><path d="${luz}" fill="#f6f0dc" transform="${creciente ? '' : 'scale(-1 1)'}"/><circle r="${R}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/></svg>`;
}
const sol = (color) => `<svg class="tk-ico" viewBox="-40 -40 80 80" width="72" height="72" aria-hidden="true"><circle r="34" fill="${color}" opacity=".18"/><circle r="24" fill="${color}" opacity=".28"/><circle r="15" fill="${color}"/></svg>`;

const partes = (t, tz) => {
  const o = {};
  new Intl.DateTimeFormat('es-ES', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'long' }).formatToParts(new Date(t)).forEach((p) => { o[p.type] = p.value; });
  return o;
};
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dos = (n) => String(n).padStart(2, '0');

function momento(min, s) { /* fase del día en Tokio */
  if (min < s.sr - 45 || min > s.ss + 45) return 'noche';
  if (min < s.sr + 30) return 'alba';
  if (min > s.ss - 30) return 'ocaso';
  return 'dia';
}
function frase(h) {
  if (h < 5) return 'Es de madrugada. Los konbini, las tiendas abiertas las 24 horas, siguen con las luces encendidas.';
  if (h < 9) return 'Amanece en Tokio. Salen los primeros trenes y los mercados de pescado ya llevan horas en marcha.';
  if (h < 12) return 'Mañana en Tokio: buena hora para templos y jardines, antes de que lleguen los grupos.';
  if (h < 15) return 'Hora de comer. El menú del mediodía (teishoku) suele ser la forma más económica de probar buena cocina.';
  if (h < 18) return 'Tarde en Tokio: hora de pasear por Asakusa, Harajuku o Shibuya.';
  if (h < 22) return 'Cae la noche y se llenan los izakaya, las tabernas japonesas, y las calles de neón.';
  return 'Noche cerrada. Los últimos trenes salen hacia medianoche y Shinjuku sigue encendido.';
}
function ropa(T, ll) {
  const base = T < 8 ? 'Abrigo, bufanda y guantes.' : T < 15 ? 'Abrigo ligero o chaqueta.' : T < 22 ? 'Una chaqueta fina y capas que quitar.' : T < 28 ? 'Ropa ligera.' : 'Ropa muy ligera y agua a mano.';
  return ll >= 40 ? `${base} Y paraguas.` : base;
}
const cond = (ll, n) => (ll >= 50 ? 'Lluvia' : ll >= 30 ? 'Nublado' : ll >= 15 ? 'Parcialmente nublado' : n ? 'Despejado' : 'Soleado');

function grafica(t0) {
  const W = 640, Hh = 190, px = 26, ptop = 34, pbot = 42, N = 48;
  const pts = [];
  for (let i = 0; i <= N; i++) pts.push(temp(t0 + (i * H_MS) / 2));
  const lo = Math.floor(Math.min(...pts)) - 2, hi = Math.ceil(Math.max(...pts)) + 1;
  const X = (i) => px + (i / N) * (W - 2 * px), Y = (v) => ptop + (1 - (v - lo) / (hi - lo)) * (Hh - ptop - pbot);
  const lin = pts.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  const area = `${lin} L${X(N).toFixed(1)} ${Hh - pbot} L${X(0).toFixed(1)} ${Hh - pbot} Z`;
  let etq = '';
  for (let k = 0; k <= 24; k += 4) {
    const i = k * 2, hh = Math.floor(horaJst(t0 + k * H_MS));
    etq += `<text class="tk-gv" x="${X(i).toFixed(1)}" y="${(Y(pts[i]) - 10).toFixed(1)}" text-anchor="${k === 0 ? 'start' : k === 24 ? 'end' : 'middle'}">${Math.round(pts[i])}°</text><text class="tk-gh" x="${X(i).toFixed(1)}" y="${Hh - 16}" text-anchor="${k === 0 ? 'start' : k === 24 ? 'end' : 'middle'}">${k === 0 ? 'ahora' : `${dos(hh)}:00`}</text>`;
  }
  const resumen = `Temperatura en Tokio en las próximas 24 horas, de ${Math.round(Math.min(...pts))} a ${Math.round(Math.max(...pts))} grados. Valores de ejemplo.`;
  return `<svg class="tk-graf" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(resumen)}"><defs><linearGradient id="tkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a458" stop-opacity=".55"/><stop offset="1" stop-color="#e0a458" stop-opacity=".04"/></linearGradient></defs><path d="${area}" fill="url(#tkg)"/><path d="${lin}" fill="none" stroke="#d68b2c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(0).toFixed(1)}" cy="${Y(pts[0]).toFixed(1)}" r="6" fill="#fff" stroke="#d68b2c" stroke-width="3"/>${etq}</svg>`;
}

function datos(t) {
  const p = partes(t, TZ), m = partes(t, 'Europe/Madrid');
  const mesIdx = Number(p.month) - 1, h = Number(p.hour), min = h * 60 + Number(p.minute);
  const s = solar(t), mom = momento(min, s), T = Math.round(temp(t)), ll = lluvia(t);
  const dif = Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Date.UTC(m.year, m.month - 1, m.day, m.hour, m.minute)) / H_MS);
  return { p, mesIdx, h, mom, T, ll, s, dif, hum: humedad(t), vie: viento(t), est: ESTACION[mesIdx], hh: dos(p.hour), mm: dos(p.minute), ss: dos(p.second) };
}

function estrellas() { return Array.from({ length: 16 }, (_, i) => `<i style="left:${Math.round(hs(i + 40) * 96 + 2)}%;top:${Math.round(hs(i + 80) * 62 + 4)}%;animation-delay:${(hs(i + 5) * 4).toFixed(1)}s"></i>`).join(''); }

function pintar(t) {
  const d = datos(t), noche = d.mom === 'noche';
  const icono = noche ? luna(t) : sol(d.mom === 'dia' ? '#ffd45c' : '#ffb05a');
  const dif = Math.abs(d.dif) === 1 ? '1 hora' : `${Math.abs(d.dif)} horas`;
  const dsem = d.p.weekday.charAt(0).toUpperCase() + d.p.weekday.slice(1), fecha = `${dsem} ${d.p.day} de ${MESES[d.mesIdx]}`;
  return `<div class="tk-cielo tk-${d.mom}"><span class="tk-est" lang="ja" aria-hidden="true">${d.est[0]}</span><span class="tk-star" aria-hidden="true">${estrellas()}</span>${icono}
      <p class="tk-lug">Tokio, Japón</p>
      <p class="tk-hora" aria-label="Hora en Tokio: ${d.hh}:${d.mm}"><span data-tk-hm>${d.hh}:${d.mm}</span><small data-tk-s>:${d.ss}</small></p>
      <p class="tk-fecha">${esc(fecha)}</p>
      <p class="tk-temp"><b>${d.T}</b><span>°C</span></p>
      <p class="tk-cond">${cond(d.ll, d.mom !== 'dia')}</p>
      <p class="tk-dif">${esc(dif)} más que en España</p>
      <p class="tk-res"><span>Amanece <b>${hm(d.s.sr)}</b> · Anochece <b>${hm(d.s.ss)}</b></span><span>${esc(ropa(d.T, d.ll))}</span></p>
      <p class="tk-estl"><span lang="ja">${d.est[0]}</span> ${esc(d.est[2])}, <span lang="ja-Latn" class="tk-ro">${d.est[1]}</span></p>
    </div>
    <div class="tk-der">
      <ul class="tk-datos">
        <li><span>Precipitaciones</span><b>${d.ll}%</b></li><li><span>Humedad</span><b>${d.hum}%</b></li><li><span>Viento</span><b>${d.vie} km/h</b></li>
        <li><span>Amanece</span><b>${hm(d.s.sr)}</b></li><li><span>Anochece</span><b>${hm(d.s.ss)}</b></li>
      </ul>
      <p class="tk-gt">Próximas 24 horas</p>
      ${grafica(Math.floor(t / H_MS) * H_MS)}
      <p class="tk-pon"><b>Qué ponerse.</b> ${esc(ropa(d.T, d.ll))}</p>
      <p class="tk-fr">${esc(frase(d.h))}</p>
      <p class="tk-botones"><a class="btn" href="${href('viajar-a-japon/cuando-viajar-a-japon/')}">Cuándo viajar a Japón</a><a class="btn sec2" href="${href('comparador-estacional/')}">Qué época encaja contigo</a></p>
      <p class="tk-nota">La hora, el amanecer, el atardecer y la luna son reales. La temperatura, la lluvia, la humedad y el viento son valores de ejemplo de la demo; en la web real se conectan a datos meteorológicos en vivo.</p>
    </div>`;
}

export function tokioAhora() {
  const t = Date.now(), d = datos(t), dif = Math.abs(d.dif) === 1 ? '1 hora' : `${Math.abs(d.dif)} horas`;
  return `<section class="sec" id="ahora-tokio" aria-labelledby="tk-h"><div class="w">
    <p class="ante">Allí, ahora mismo</p><h2 id="tk-h">Ahora en Tokio.</h2>
    <p class="lead" data-tk-lead>Mientras lees esto, en Tokio son las ${d.hh}:${d.mm}, ${esc(dif)} más que en España.</p>
    <div class="tk" data-tk>${pintar(t)}</div>
    <p class="tk-ver"><button type="button" class="btn sec2" data-tk-ver aria-expanded="false">Ver previsión completa</button></p>
    <p class="tk-fuente peq suave">Hora, amanecer, atardecer y luna: reales. Temperatura, lluvia, humedad y viento: valores de ejemplo de la demo, no meteorología en directo.</p>
  </div></section>`;
}

export function tokioAhoraPost() {
  const raiz = document.querySelector('[data-tk]');
  if (!raiz) return;
  let minuto = -1;
  const bt = document.querySelector('[data-tk-ver]');
  if (bt) bt.addEventListener('click', () => { const ab = raiz.classList.toggle('tk-ab'); bt.setAttribute('aria-expanded', String(ab)); bt.textContent = ab ? 'Ver menos' : 'Ver previsión completa'; });
  const id = setInterval(() => {
    if (!document.body.contains(raiz)) { clearInterval(id); return; }
    const t = Date.now(), m = Math.floor(t / 6e4);
    if (m !== minuto) {
      minuto = m;
      raiz.innerHTML = pintar(t);
      const d = datos(t), dif = Math.abs(d.dif) === 1 ? '1 hora' : `${Math.abs(d.dif)} horas`;
      const l = document.querySelector('[data-tk-lead]');
      if (l) l.textContent = `Mientras lees esto, en Tokio son las ${d.hh}:${d.mm}, ${dif} más que en España.`;
      return;
    }
    const s = raiz.querySelector('[data-tk-s]');
    if (s) s.textContent = `:${dos(partes(t, TZ).second)}`;
  }, 1000);
}
