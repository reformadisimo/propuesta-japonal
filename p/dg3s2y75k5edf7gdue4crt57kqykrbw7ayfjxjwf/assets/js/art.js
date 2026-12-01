/* Ilustraciones de ejemplo (SVG propios). Sustituyen a las fotografías hasta que haya imágenes autorizadas del equipo, el Kit y la app.
   No son fotos de un lugar ni de un servicio entregado. */

const BASE_IMG = (document.querySelector('meta[name="base-demo"]')?.content || '/') + 'assets/img/f/';
const U = (() => { let n = 0; return () => 'g' + (++n); })();

const sakura = (cx, cy, s = 1) => {
  let o = '';
  const pts = [[0,0,34],[-30,12,26],[28,10,28],[-12,-18,24],[16,-20,22],[-44,-2,18],[46,-4,18],[0,26,22]];
  pts.forEach(([dx, dy, r], i) => { o += `<circle cx="${cx + dx * s}" cy="${cy + dy * s}" r="${r * s}" fill="${i % 2 ? '#F2B8C6' : '#F7CFD8'}" opacity=".92"/>`; });
  return o;
};
const maple = (cx, cy, s = 1) => {
  let o = '';
  [[0,0,32,'#C8452B'],[-26,10,24,'#E0742E'],[26,8,26,'#B53422'],[-8,-20,22,'#E89A3C'],[18,-18,20,'#D4572C']].forEach(([dx, dy, r, c]) => { o += `<circle cx="${cx + dx * s}" cy="${cy + dy * s}" r="${r * s}" fill="${c}" opacity=".95"/>`; });
  return o;
};
const pine = (x, y, s = 1) => `<rect x="${x - 3 * s}" y="${y}" width="${6 * s}" height="${26 * s}" fill="#5A4636"/><path d="M${x - 24 * s} ${y + 4 * s} L${x} ${y - 38 * s} L${x + 24 * s} ${y + 4 * s}Z" fill="#3F6B4A"/><path d="M${x - 20 * s} ${y - 14 * s} L${x} ${y - 52 * s} L${x + 20 * s} ${y - 14 * s}Z" fill="#4C7C57"/>`;
const pagoda = (x, y, s = 1) => {
  let o = `<rect x="${x - 3 * s}" y="${y - 150 * s}" width="${6 * s}" height="${24 * s}" fill="#3A2E2A"/>`;
  [0, 1, 2, 3, 4].forEach((i) => {
    const w = (70 - i * 9) * s, yy = y - i * 26 * s;
    o += `<rect x="${x - w * .38}" y="${yy - 22 * s}" width="${w * .76}" height="${22 * s}" fill="#8C3E2C"/>`;
    o += `<path d="M${x - w * .62} ${yy - 20 * s} Q${x} ${yy - 36 * s} ${x + w * .62} ${yy - 20 * s} L${x + w * .5} ${yy - 12 * s} L${x - w * .5} ${yy - 12 * s}Z" fill="#2F2825"/>`;
  });
  return o;
};
const house = (x, y, w, h, c = '#6B4A38') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 8} ${y} L${x + w / 2} ${y - 22} L${x + w + 8} ${y}Z" fill="#33292A"/><rect x="${x + w * .18}" y="${y + h * .3}" width="${w * .2}" height="${h * .4}" fill="#F3D9A4" opacity=".85"/><rect x="${x + w * .6}" y="${y + h * .3}" width="${w * .2}" height="${h * .4}" fill="#F3D9A4" opacity=".7"/>`;
const lantern = (x, y, s = 1) => `<rect x="${x - 10 * s}" y="${y + 40 * s}" width="${20 * s}" height="${10 * s}" fill="#8A8782"/><rect x="${x - 5 * s}" y="${y + 18 * s}" width="${10 * s}" height="${24 * s}" fill="#9B9893"/><rect x="${x - 14 * s}" y="${y}" width="${28 * s}" height="${20 * s}" fill="#B4B1AB"/><path d="M${x - 20 * s} ${y} L${x} ${y - 14 * s} L${x + 20 * s} ${y}Z" fill="#7E7B76"/>`;
const mount = (pts, c, o = 1) => `<path d="${pts}" fill="${c}" opacity="${o}"/>`;

const ESCENAS = {
  kyoto: () => `<defs><linearGradient id="K1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8D8C6"/><stop offset="1" stop-color="#FCEFE0"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#K1)"/>${mount('M0 190 L90 150 L170 185 L250 140 L330 180 L400 150 L400 300 L0 300Z', '#C9B9B2', .55)}
    ${pagoda(262, 200, 1.05)}${house(20, 170, 90, 90)}${house(310, 185, 80, 80, '#5C4033')}
    <path d="M150 300 L190 215 L250 215 L330 300Z" fill="#D8C2A6"/>${sakura(70, 52, 1.5)}${sakura(360, 40, 1)}${sakura(200, 20, .8)}`,
  fuji: () => `<defs><linearGradient id="F1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC7E8"/><stop offset="1" stop-color="#E6F0F2"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#F1)"/>${mount('M40 215 L200 55 L360 215Z', '#5F7FA3')}${mount('M148 108 L200 55 L252 108 L228 100 L212 116 L196 98 L172 118Z', '#F4F7FA')}
    <rect y="215" width="400" height="85" fill="#7FA8C4"/><path d="M0 215 Q100 205 200 215 T400 215 L400 232 L0 232Z" fill="#3F6B4A"/>${maple(60, 60, 1.6)}${maple(350, 90, 1.1)}`,
  bamboo: () => { let o = `<rect width="400" height="300" fill="#DCE9C9"/><rect y="200" width="400" height="100" fill="#B9CFA0"/>`; const xs = [20,60,95,140,180,225,262,305,345,385]; xs.forEach((x, i) => { const w = 12 + (i % 3) * 5; o += `<rect x="${x}" y="0" width="${w}" height="300" fill="${i % 2 ? '#6E9A52' : '#4F7C3E'}"/>`; for (let y = 30; y < 300; y += 55) o += `<rect x="${x - 1}" y="${y + i * 7 % 20}" width="${w + 2}" height="4" fill="#3D6330"/>`; }); return o + `<path d="M150 300 Q190 240 230 300Z" fill="#E7D9BD"/>`; },
  temple: () => `<rect width="400" height="300" fill="#F4E6D3"/>${mount('M0 180 L120 140 L240 175 L400 130 L400 300 L0 300Z', '#9DB28C', .7)}
    <rect x="150" y="150" width="190" height="90" fill="#C13A2B"/><path d="M130 150 Q245 110 360 150 L345 168 L145 168Z" fill="#2F2825"/>${[170,215,260,305].map((x) => `<rect x="${x}" y="168" width="10" height="72" fill="#A92F22"/>`).join('')}
    ${lantern(80, 190, 1)}${pine(40, 210, 1.2)}${pine(375, 215, 1)}<rect y="240" width="400" height="60" fill="#CDBB9B"/>`,
  alpes: () => `<defs><linearGradient id="A1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CBE6"/><stop offset="1" stop-color="#F0E6D2"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#A1)"/>${mount('M0 170 L90 80 L170 160 L260 60 L360 160 L400 120 L400 300 L0 300Z', '#7C8FA8')}${mount('M70 100 L90 80 L110 104 L96 98 L88 108Z', '#fff')}${mount('M232 82 L260 60 L288 90 L268 84 L258 96Z', '#fff')}
    <rect y="210" width="400" height="90" fill="#C9B26A"/><path d="M100 245 L190 150 L280 245Z" fill="#B58C3D"/><path d="M110 245 L190 165 L270 245Z" fill="#D2AE5E"/><rect x="140" y="235" width="100" height="45" fill="#6B4A38"/><rect x="170" y="248" width="14" height="18" fill="#F3D9A4"/><rect x="200" y="248" width="14" height="18" fill="#F3D9A4"/>
    ${maple(40, 150, 1.3)}${maple(360, 170, 1.4)}`,
  garden: () => `<defs><linearGradient id="G1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E1B8"/><stop offset="1" stop-color="#E9F0DA"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#G1)"/>${house(250, 120, 130, 80)}<ellipse cx="170" cy="240" rx="170" ry="48" fill="#6FA6A0"/><ellipse cx="170" cy="240" rx="120" ry="28" fill="#8DBDB5" opacity=".7"/>
    ${lantern(110, 140, 1.1)}${maple(50, 80, 1.6)}${maple(360, 60, 1.3)}${pine(300, 215, 1)}<ellipse cx="220" cy="250" rx="30" ry="6" fill="#4F8B85"/>`,
  tokyo: () => `<defs><linearGradient id="T1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2A4C"/><stop offset="1" stop-color="#C96A5A"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#T1)"/>${[[20,150,40],[70,120,34],[110,170,38],[290,140,40],[335,105,36],[365,160,30]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${300 - y}" fill="#1F1E38"/>${[0,1,2,3,4].map((i) => `<rect x="${x + 6}" y="${y + 12 + i * 20}" width="6" height="8" fill="#F5D480" opacity=".8"/>`).join('')}`).join('')}
    <path d="M200 40 L180 270 L220 270Z" fill="#D8442C"/><path d="M200 40 L190 150 L210 150Z" fill="#F0644A"/><rect x="170" y="130" width="60" height="6" fill="#F3D9A4"/><rect y="270" width="400" height="30" fill="#17162B"/>`,
  onsen: () => `<defs><linearGradient id="O1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D5B5"/><stop offset="1" stop-color="#F6EEDC"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#O1)"/>${mount('M0 170 L110 90 L220 160 L320 100 L400 150 L400 300 L0 300Z', '#8FA58A', .85)}${house(60, 150, 190, 90, '#7A5239')}
    <ellipse cx="300" cy="245" rx="90" ry="22" fill="#86B6B2"/>${[0,1,2].map((i) => `<path d="M${285 + i * 16} 225 q-8 -14 0 -26 q8 -12 0 -24" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>`).join('')}
    ${maple(350, 90, 1.2)}${pine(30, 215, 1.1)}<rect y="240" width="400" height="60" fill="#CDBB9B" opacity=".55"/>`,
  kit: () => `<rect width="400" height="300" fill="#F3EADD"/><rect x="40" y="50" width="170" height="210" rx="10" fill="#E8D7BD" transform="rotate(-6 125 155)"/><rect x="55" y="68" width="140" height="170" rx="6" fill="#FFFDF8" transform="rotate(-6 125 155)"/>${[0,1,2,3,4,5].map((i) => `<rect x="${72}" y="${90 + i * 22}" width="${90 - (i % 3) * 14}" height="6" rx="3" fill="#E3D5C3" transform="rotate(-6 125 155)"/>`).join('')}
    <rect x="235" y="40" width="110" height="220" rx="18" fill="#2A2422"/><rect x="243" y="56" width="94" height="188" rx="8" fill="#FBF6EE"/><rect x="252" y="68" width="76" height="34" rx="6" fill="#A83A2A" opacity=".9"/>${[0,1,2,3].map((i) => `<rect x="252" y="${114 + i * 30}" width="76" height="22" rx="5" fill="#F3EADD"/>`).join('')}
    <circle cx="330" cy="255" r="26" fill="#C94F3C" opacity=".85"/>${sakura(70, 40, .7)}`,
  mapa: () => `<rect width="400" height="300" fill="#F3EADD"/><path d="M0 220 Q120 190 250 215 T400 205 L400 300 L0 300Z" fill="#CFE0E3"/>`,
};

/* Fotografías de archivo (Artlist / ArtGrid, licencia de Casiopea 360). No son de Japonal ni de sus viajes. */
const FOTO = { kyoto: ['kioto-yasaka', 'Kioto, calle de madera con la pagoda de Yasaka'], fuji: ['fuji-chureito', 'El Fuji al amanecer junto a la pagoda de Chureito'], bamboo: ['bambu', 'Bosque de bambú de Arashiyama, Kioto'], temple: ['fushimi', 'Torii de Fushimi Inari, Kioto'], alpes: ['fuji-lago', 'El Fuji sobre el lago Kawaguchi'], garden: ['koto', 'Sala de tatami con jardín, Japón'], tokyo: ['tokio', 'Calle de Tokio con la Torre de Tokio al fondo'], onsen: ['onsen', 'Aguas termales con vapor, Japón'], osaka: ['osaka', 'El castillo de Osaka'], senso: ['sensoji', 'Templo Senso-ji, Asakusa, Tokio'], asakusa: ['asakusa', 'Calle de Asakusa con el Skytree'], torre: ['torre', 'La Torre de Tokio de noche'], kiyomizubosque: ['kiyomizu-bosque', 'Pabellón rojo entre el bosque, Kioto'], shinjuku: ['shinjuku', 'Tokio al anochecer desde las alturas, con el parque de Shinjuku'], kimono: ['kimono', 'Mujer en kimono en un jardín de Kamakura'], jizo: ['jizo', 'Estatua con gorro rojo en un jardín de Kamakura'], izakaya: ['izakaya', 'Callejón con farolillo de una izakaya, Tokio'], kiyomizu: ['kiyomizu', 'Pagoda de tres pisos de Kiyomizudera, Kioto'], dotonbori: ['dotonbori', 'Canal de Dotonbori, Osaka'], noche: ['kioto-noche', 'Kioto de noche, cerezos junto al canal'] };
export function art(kind, alt = '', cls = '') {
  const ph = FOTO[kind];
  if (ph) {
    const a = alt ? `alt="${alt.replace(/"/g, '&quot;').replace(/^Ilustración de ejemplo:? ?/i, 'Foto de archivo: ')}"` : 'alt=""';
    return `<img class="art foto ${cls}" src="${BASE_IMG}${ph[0]}-640.webp" srcset="${BASE_IMG}${ph[0]}-640.webp 640w, ${BASE_IMG}${ph[0]}.webp 1280w" sizes="(min-width:760px) 600px, 100vw" ${/\bprio\b/.test(cls) ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${a}>`;
  }
  const f = ESCENAS[kind] || ESCENAS.kyoto;
  const a = alt ? `role="img" aria-label="${alt.replace(/"/g, '&quot;')}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="art ${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" ${a}>${f().replace(/id="(\w+)"/g, (m, id) => m).trim()}</svg>`;
}

/* Fotos de la home que se mueven: clips sacados del vídeo corporativo (imagen de archivo). Si el clip no coincide con la foto, se usa su primer fotograma como base. */
const CLIP = { kimono: ['idea-luna-de-miel.mp4', 'una mujer en kimono', null], kiyomizu: ['v-kiyomizu.mp4', 'la pagoda de Kiyomizudera', 'v-kiyomizu'], alpes: ['v-fuji.mp4', 'el Fuji sobre el lago', 'v-fuji'], senso: ['v-senso.mp4', 'el templo Senso-ji al anochecer', 'v-senso'], garden: ['v-koto.mp4', 'una cocina de tatami con jardín', 'v-koto'], izakaya: ['v-izakaya.mp4', 'un callejón de izakayas', 'v-izakaya'] };
export function artV(kind, alt = '', cls = '') {
  const c = CLIP[kind]; if (!c) return art(kind, alt, cls);
  let h = c[2] ? `<img class="art foto ${cls}" src="${BASE_IMG}${c[2]}.webp" width="640" height="480" loading="lazy" decoding="async" ${alt ? `alt="${alt.replace(/"/g, '&quot;')}"` : `alt="${(FOTO[kind] || [0, ''])[1] ? 'Foto de archivo: ' + FOTO[kind][1] : ''}"`}>` : art(kind, alt, cls);
  return h.replace('<img ', `<img data-mp4="${c[0]}" data-et="${c[1]}" `);
}

/* Icono lineal sencillo para chips y listas */
export function icono(n) {
  const p = {
    ruta: '<path d="M4 18c4 0 4-12 8-12s4 12 8 12"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="18" r="1.6"/>',
    kit: '<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M9 6V4h6v2"/>',
    tokio: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 15c3 0 6 1.5 6 5"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    doc: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
    avion: '<path d="M3 13l18-8-5 15-4-6z"/>',
    cierra: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
  }[n] || '';
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
}
