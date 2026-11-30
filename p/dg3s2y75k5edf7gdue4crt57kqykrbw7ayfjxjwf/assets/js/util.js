export const BASE = document.querySelector('meta[name=base-demo]').content;
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const href = (p = '') => BASE + p;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Registro local en memoria: solo identificadores y valores enumerados (nunca nombre, correo, teléfono ni texto libre). */
export const REGISTRO = [];
export function log(evento, datos = {}) { REGISTRO.push({ t: new Date().toISOString().slice(11, 19), evento, ...datos }); }

/* Vidilla de rutas: números y ciudades en japonés (solo decoración, aria-hidden). */
const KN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
export const numJp = (n) => { n = Number(n); if (!(n > 0) || n > 99) return ''; if (n <= 10) return KN[n]; if (n < 20) return '十' + KN[n - 10]; const d = Math.floor(n / 10), u = n % 10; return KN[d] + '十' + KN[u]; };
const CIUDADES = [[/osaka/, '大阪'], [/kioto|kyoto/, '京都'], [/tokio|tokyo/, '東京'], [/hakone/, '箱根'], [/kanazawa/, '金沢'], [/shirakawa/, '白川郷'], [/takayama/, '高山'], [/nara/, '奈良'], [/himeji/, '姫路'], [/hiroshima/, '広島'], [/miyajima/, '宮島'], [/nikko/, '日光'], [/kamakura/, '鎌倉'], [/kumano/, '熊野'], [/fuji/, '富士'], [/okinawa/, '沖縄'], [/nagoya/, '名古屋'], [/kobe/, '神戸'], [/sapporo/, '札幌'], [/fukuoka/, '福岡']];
export const kjCiudad = (t) => { const s = String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); const f = CIUDADES.find(([r]) => r.test(s)); return f ? f[1] : ''; };
const KEXP = [[/kimono/, '着'], [/te\b|ceremonia/, '茶'], [/fuji/, '富'], [/teamlab|arte digital/, '光'], [/samurai|katana/, '侍'], [/sumo/, '相'], [/parque|universal|nintendo/, '遊'], [/ryokan|onsen/, '湯'], [/cocina|sushi|ramen|gastro/, '食'], [/nara|ciervo/, '鹿']];
export const kjExp = (t) => { const s = String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); const f = KEXP.find(([r]) => r.test(s)); return f ? f[1] : '旅'; };
