/* Cómo moverte por Japón, paso a paso (demo). Ilustraciones propias en SVG (no son planos ni fotos de terceros).
   Datos de fuentes citadas al pie, consultadas el 29-11-2026. Sin enlaces salientes: fuentes como texto. */
import { esc, href, $, $$ } from './util.js';

const guFoto = (k, alt) => `<figure class="gu-foto"><img src="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href}" srcset="${new URL('../img/f/' + k + '-640.webp', import.meta.url).href} 640w, ${new URL('../img/f/' + k + '.webp', import.meta.url).href} 1400w" sizes="(max-width:900px) 100vw, 900px" alt="${alt} (imagen de archivo)" width="900" height="300" loading="lazy"></figure><style>.gu-foto{margin:0 0 18px}.gu-foto img{display:block;width:100%;height:clamp(150px,26vw,300px);object-fit:cover;border-radius:16px}</style>`;

const ACC = 'var(--accion,#c0392b)';
const svg = (alt, cuerpo) => `<svg class="tp-svg" viewBox="0 0 320 170" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="170" rx="16" fill="#f4efe6"/>${cuerpo}</svg>`;
const suelo = '<rect x="0" y="140" width="320" height="30" fill="#e3dccd"/>';
const ondas = (x, y) => `<g fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round"><path d="M${x} ${y}q8 -8 16 0"/><path d="M${x - 6} ${y - 8}q14 -14 28 0"/><path d="M${x - 12} ${y - 16}q20 -20 40 0"/></g>`;
const tarjeta = (x, y, r = 0) => `<g transform="rotate(${r} ${x + 45} ${y + 28})"><rect x="${x}" y="${y}" width="90" height="56" rx="9" fill="${ACC}"/><rect x="${x + 8}" y="${y + 10}" width="22" height="16" rx="3" fill="#f6d77a"/><text x="${x + 62}" y="${y + 46}" font-family="sans-serif" font-weight="800" font-size="16" fill="#fff">IC</text></g>`;
const flecha = (x1, y1, x2, y2, c = '#2e8b57') => `<g stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path d="M${x2 - 10} ${y2 - 9}L${x2} ${y2}L${x2 - 10} ${y2 + 9}"/></g>`;
const maquina = (txt) => `<rect x="105" y="22" width="110" height="118" rx="12" fill="#d9e1ea"/><rect x="118" y="36" width="84" height="38" rx="6" fill="#1f2d3d"/><text x="160" y="63" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="24" fill="#fff">${txt}</text><rect x="125" y="92" width="70" height="8" rx="4" fill="#9fb0c2"/><rect x="125" y="110" width="30" height="18" rx="4" fill="#9fb0c2"/><rect x="165" y="110" width="30" height="18" rx="4" fill="#9fb0c2"/>`;

const ESC = {
  ic: svg('Una tarjeta IC recargable con ondas de lectura', `${suelo}${tarjeta(115, 62, -8)}${ondas(160, 52)}`),
  recargar: svg('Una máquina automática donde se recarga la tarjeta', `${suelo}${maquina('¥')}<g transform="translate(60 100)">${tarjeta(0, 0, 0).replace('width="90"', 'width="60"')}</g>${flecha(140, 112, 150, 112)}`),
  barrera: svg('Una barrera de estación: se acerca la tarjeta al lector y se pasa', `${suelo}<rect x="62" y="56" width="40" height="84" rx="8" fill="#9fb0c2"/><rect x="218" y="56" width="40" height="84" rx="8" fill="#9fb0c2"/><rect x="68" y="46" width="28" height="14" rx="4" fill="${ACC}"/>${ondas(82, 40)}${flecha(120, 110, 200, 110)}`),
  billete: svg('Un billete de papel entrando en la ranura de la barrera', `${suelo}<rect x="80" y="60" width="70" height="80" rx="8" fill="#9fb0c2"/><rect x="90" y="86" width="50" height="8" rx="4" fill="#1f2d3d"/><rect x="195" y="70" width="70" height="40" rx="5" fill="#fff" stroke="#c9bfa9"/><line x1="205" y1="84" x2="255" y2="84" stroke="#c9bfa9" stroke-width="3"/><line x1="205" y1="96" x2="240" y2="96" stroke="#c9bfa9" stroke-width="3"/>${flecha(170, 90, 150, 90, ACC)}`),
  app: svg('Un móvil con una ruta marcada entre dos estaciones', `${suelo}<rect x="115" y="14" width="90" height="146" rx="14" fill="#1f2d3d"/><rect x="122" y="28" width="76" height="118" rx="6" fill="#fff"/><polyline points="140,50 140,84 176,84 176,122" fill="none" stroke="${ACC}" stroke-width="5" stroke-linejoin="round"/><circle cx="140" cy="50" r="8" fill="#2e8b57"/><circle cx="176" cy="122" r="8" fill="${ACC}"/>`),
  compañias: svg('Tres líneas de colores distintos que representan compañías distintas', `${suelo}<g fill="none" stroke-width="9" stroke-linecap="round"><path d="M30 120H120Q150 120 160 90T210 50H290" stroke="#2e8b57"/><path d="M30 90H100Q140 90 170 110T290 110" stroke="#2d6cdf"/><path d="M30 55H140Q170 55 190 80T290 85" stroke="${ACC}"/></g>`),
  anden: svg('Un tren parado en el andén junto a la línea amarilla de seguridad', `<rect x="0" y="100" width="320" height="70" fill="#d9d2c2"/><rect x="0" y="146" width="320" height="8" fill="#f5c542"/><rect x="30" y="30" width="260" height="76" rx="14" fill="#fff" stroke="#9fb0c2" stroke-width="3"/><rect x="30" y="64" width="260" height="10" fill="#2d6cdf"/><g fill="#cfe3f5"><rect x="48" y="40" width="38" height="20" rx="4"/><rect x="100" y="40" width="38" height="20" rx="4"/><rect x="182" y="40" width="38" height="20" rx="4"/><rect x="234" y="40" width="38" height="20" rx="4"/></g><rect x="142" y="38" width="36" height="66" fill="#9fb0c2"/>`),
  ajuste: svg('Máquina de ajuste de tarifa antes de salir de la estación', `${suelo}${maquina('+¥')}${flecha(60, 110, 98, 110, ACC)}`),
  ico_bus: svg('Un autobús con dos puertas: una de entrada y otra de salida', `${suelo}<rect x="30" y="40" width="260" height="92" rx="16" fill="#fff" stroke="#9fb0c2" stroke-width="3"/><rect x="30" y="92" width="260" height="10" fill="${ACC}"/><g fill="#cfe3f5"><rect x="110" y="52" width="40" height="30" rx="4"/><rect x="160" y="52" width="40" height="30" rx="4"/><rect x="210" y="52" width="40" height="30" rx="4"/></g><rect x="52" y="52" width="34" height="76" rx="4" fill="#cfe3f5" stroke="#2e8b57" stroke-width="3"/><rect x="258" y="52" width="26" height="76" rx="4" fill="#cfe3f5" stroke="${ACC}" stroke-width="3"/><circle cx="90" cy="134" r="14" fill="#1f2d3d"/><circle cx="240" cy="134" r="14" fill="#1f2d3d"/><text x="69" y="36" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#2e8b57">A</text><text x="271" y="36" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="${ACC}">B</text>`),
  pago_bus: svg('Un lector de tarjeta cerca del conductor del autobús', `${suelo}<rect x="120" y="30" width="80" height="110" rx="10" fill="#9fb0c2"/><rect x="132" y="46" width="56" height="26" rx="5" fill="${ACC}"/>${ondas(160, 40)}${tarjeta(210, 80, -10).replace('width="90"', 'width="70"')}`),
  boton: svg('Un botón de parada en el autobús', `${suelo}<rect x="110" y="20" width="14" height="120" rx="5" fill="#9fb0c2"/><circle cx="180" cy="80" r="40" fill="${ACC}"/><circle cx="180" cy="80" r="30" fill="none" stroke="#fff" stroke-width="4"/><text x="180" y="88" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="22" fill="#fff">STOP</text>`),
  taxi: svg('Un taxi cuya puerta trasera izquierda se abre sola, sin tocarla', `${suelo}<path d="M40 120V92Q40 78 56 76L96 50H214L254 76Q280 80 280 100V120Z" fill="#1d3a6b"/><path d="M104 56H146V76H88Z" fill="#cfe3f5"/><path d="M156 56H208L240 76H156Z" fill="#cfe3f5"/><rect x="132" y="38" width="56" height="12" rx="4" fill="#f5c542"/><rect x="152" y="78" width="46" height="42" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><circle cx="90" cy="122" r="16" fill="#1f2d3d"/><circle cx="230" cy="122" r="16" fill="#1f2d3d"/><g stroke="${ACC}" stroke-width="5" stroke-linecap="round"><line x1="262" y1="22" x2="292" y2="52"/><line x1="292" y1="22" x2="262" y2="52"/></g>`),
  taxi_dir: svg('Un móvil que muestra la dirección para enseñarla al conductor', `${suelo}<rect x="110" y="16" width="100" height="140" rx="14" fill="#1f2d3d"/><rect x="118" y="30" width="84" height="112" rx="6" fill="#fff"/><circle cx="160" cy="70" r="16" fill="${ACC}"/><circle cx="160" cy="70" r="6" fill="#fff"/><line x1="130" y1="108" x2="190" y2="108" stroke="#c9bfa9" stroke-width="6"/><line x1="130" y1="124" x2="170" y2="124" stroke="#c9bfa9" stroke-width="6"/>`),
  taximetro: svg('Un taxímetro con la tarifa inicial', `${suelo}<rect x="70" y="40" width="180" height="84" rx="12" fill="#1f2d3d"/><text x="160" y="96" text-anchor="middle" font-family="monospace" font-weight="800" font-size="44" fill="#7cf29a">¥500</text><rect x="90" y="106" width="140" height="6" rx="3" fill="#355070"/>`),
  pago_taxi: svg('Pagar el taxi sin propina: solo lo que marca el taxímetro', `${suelo}<g fill="#f5c542" stroke="#c99a1d" stroke-width="3"><circle cx="110" cy="100" r="24"/><circle cx="160" cy="112" r="24"/></g><rect x="190" y="70" width="80" height="50" rx="6" fill="#fff" stroke="#c9bfa9" stroke-width="3"/><g stroke="${ACC}" stroke-width="5" stroke-linecap="round"><line x1="40" y1="40" x2="70" y2="70"/><line x1="70" y1="40" x2="40" y2="70"/></g>`),
  shink: svg('Un tren de alta velocidad blanco con franja azul', `<rect x="0" y="136" width="320" height="34" fill="#e3dccd"/><path d="M20 120V88Q20 66 44 64H210Q262 68 300 110V120Z" fill="#fff" stroke="#9fb0c2" stroke-width="3"/><rect x="20" y="96" width="272" height="9" fill="#2d6cdf"/><g fill="#cfe3f5"><rect x="46" y="74" width="30" height="14" rx="3"/><rect x="90" y="74" width="30" height="14" rx="3"/><rect x="134" y="74" width="30" height="14" rx="3"/><rect x="178" y="74" width="30" height="14" rx="3"/></g>`),
  dosbarreras: svg('Dos juegos de barreras: primero las de la estación y luego las del tren de alta velocidad', `${suelo}<g fill="#9fb0c2"><rect x="40" y="70" width="26" height="70" rx="6"/><rect x="100" y="70" width="26" height="70" rx="6"/><rect x="194" y="70" width="26" height="70" rx="6"/><rect x="254" y="70" width="26" height="70" rx="6"/></g><circle cx="83" cy="46" r="14" fill="${ACC}"/><text x="83" y="52" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#fff">1</text><circle cx="237" cy="46" r="14" fill="#2d6cdf"/><text x="237" y="52" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#fff">2</text>${flecha(130, 112, 190, 112)}`),
  reserva: svg('Un asiento reservado en el tren', `${suelo}<path d="M120 130V60Q120 44 138 44H170Q188 44 188 60V96H212V130Z" fill="${ACC}"/><rect x="204" y="90" width="12" height="40" rx="4" fill="#9a2d20"/><rect x="226" y="40" width="64" height="40" rx="6" fill="#fff" stroke="#c9bfa9" stroke-width="3"/><text x="258" y="68" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="20" fill="#1f2d3d">12A</text>`),
};

const TABS = [
  { id: 'ic', n: 'Tarjeta IC', s: 'Tu llave para todo', pasos: [
    ['Qué es', 'Una tarjeta recargable que sirve en la mayoría de trenes, metros y autobuses. Así no compras un billete cada vez ni calculas tarifas. Las más conocidas son Suica y PASMO.', 'ic'],
    ['Cómo conseguirla', 'Para turistas hay la Welcome Suica, sin depósito y válida hasta 28 días, en algunos puntos de la zona de Tokio. En mayo de 2026 llegó la Tourist PASMO. También hay versión para el móvil. Confirma en la web oficial qué hay disponible cuando viajes.', 'ic'],
    ['Cómo recargarla', 'En casi todas las estaciones hay máquinas automáticas: eliges recargar, metes la tarjeta y el dinero. Recarga antes de que se te acabe el saldo.', 'recargar'],
    ['Cómo usarla', 'En la barrera, apoya la tarjeta en el lector de arriba durante un segundo, al entrar y al salir. Se descuenta el precio solo. Si no hay saldo suficiente, la barrera no se abre: recarga y vuelve a pasar.', 'barrera'],
  ], aviso: 'Pagar tocando con la tarjeta bancaria en la barrera solo funciona en algunas compañías y no en la mayoría de las líneas JR. No cuentes con ello.' },
  { id: 'tren', n: 'Tren y metro', s: 'Lo que más usarás', pasos: [
    ['Hay varias compañías', 'En una misma ciudad conviven compañías distintas. En Tokio verás JR, Tokyo Metro y Toei; en Osaka, JR, Hankyu, Hanshin y Keihan. El precio depende de la compañía. Con tarjeta IC no tienes que preocuparte por ello.', 'compañias'],
    ['Planifica con una app', 'Una app te dice qué línea coger, dónde cambiar y cuánto cuesta. Recomiendan la app de JNTO, Japan Travel by NAVITIME, Japan Transit Planner by Jorudan y Google Maps.', 'app'],
    ['Entra en la estación', 'Con tarjeta IC, acércala al lector de la barrera. Con billete de papel, lo compras en la máquina, lo metes en la ranura, cruzas y lo recoges al otro lado.', 'billete'],
    ['Espera en el andén', 'Mira el cartel del andén para comprobar dirección y tipo de tren antes de subir. Dentro del tren, no hables por teléfono ni en voz alta, y no pierdas de vista tu equipaje.', 'anden'],
    ['Sal y ajusta si hace falta', 'Si pagaste de menos con billete de papel, hay una máquina de ajuste de tarifa antes de la salida. Si no hay, se paga la diferencia en la ventanilla de la barrera.', 'ajuste'],
  ], aviso: 'Para trayectos entre ciudades, mira la pestaña Shinkansen.' },
  { id: 'bus', n: 'Autobús y tranvía', s: 'Para donde no llega el metro', pasos: [
    ['Mira si acepta tarjeta IC', 'No todos los autobuses aceptan tarjeta IC. Busca el símbolo IC en la parada. En Kioto, por ejemplo, un servicio concreto no la acepta.', 'pago_bus'],
    ['Fíjate en las puertas', 'Las puertas cambian según la ciudad y el tipo de autobús: en algunos se sube por detrás y se baja por delante, y en otros al revés. Observa qué hacen los demás antes de subir.', 'ico_bus'],
    ['Paga', 'Con tarjeta IC, acércala al lector al subir y, si el precio depende de la distancia, otra vez al bajar. En efectivo, coges un billete numerado al subir y pagas al bajar según tu número. Si no tienes monedas, suele haber una máquina de cambio.', 'pago_bus'],
    ['Avisa de tu parada', 'La parada se anuncia por megafonía. Cuando oigas la tuya, pulsa el botón. Espera a que el autobús pare del todo antes de levantarte y no sueltes el equipaje.', 'boton'],
  ], aviso: 'En algunos tranvías la entrada y la salida también son puertas separadas.' },
  { id: 'taxi', n: 'Taxi', s: 'Cómodo, pero caro', pasos: [
    ['No toques la puerta', 'La puerta trasera izquierda la abre y la cierra el conductor. Levanta la mano, espera a que pare, déjale hueco para abrir y sube por ese lado.', 'taxi'],
    ['Enséñale dónde vas', 'Lo más fácil es enseñarle la dirección en el móvil o en papel. También puedes pedirlo con una app: GO, Uber o S.Ride en Tokio.', 'taxi_dir'],
    ['Mira el taxímetro', 'En Tokio (23 distritos), desde el 20 de abril de 2026, la tarifa es de 500 yenes los primeros 1.000 metros y 100 yenes más cada 232 metros. Hay recargo nocturno de un 20 % entre las 22:00 y las 5:00. Abajo tienes una calculadora.', 'taximetro'],
    ['Paga sin propina', 'Pagas lo que marca el taxímetro más los peajes, y nada más: la propina confunde. En Tokio casi todos los taxis aceptan pago sin efectivo y el efectivo siempre vale. Si no te dan recibo, pídelo.', 'pago_taxi'],
  ], aviso: 'Desde el aeropuerto de Narita puedes pedir un precio cerrado a tu destino: así sabes lo que pagas.' },
  { id: 'shin', n: 'Shinkansen', s: 'Entre ciudades', pasos: [
    ['El tren bala', 'Es el tren de alta velocidad para ir de una ciudad a otra, por ejemplo de Tokio a Kioto. Sale de las mismas estaciones grandes que los trenes normales, pero con andenes aparte.', 'shink'],
    ['Dos juegos de barreras', 'Para llegar al andén del shinkansen pasas por un segundo juego de barreras, bien señalizado. La barrera de la estación no basta.', 'dosbarreras'],
    ['Asiento reservado', 'Puedes reservar plaza por internet en las líneas Tokaido, Sanyo y Kyushu y pasar por la barrera con esa reserva. Reservar te da un asiento fijo y evita ir de pie.', 'reserva'],
  ], aviso: 'Billetes, asientos y pases tienen su propia guía: Reservar Shinkansen y Japan Rail Pass, más abajo.' },
];

const QUIZ = [
  ['Moverme dentro de una ciudad grande', 'Metro o tren con tarjeta IC.', 'ic'],
  ['Ir de una ciudad a otra lejana (Tokio a Kioto)', 'Shinkansen. Reserva asiento si quieres ir sentado.', 'shin'],
  ['Llegar a un sitio donde no hay estación cerca', 'Autobús. Comprueba si acepta tarjeta IC.', 'bus'],
  ['Es muy tarde, llevo maletas o estoy perdido', 'Taxi. Sale caro, pero te lleva a la puerta. Enseña la dirección en el móvil.', 'taxi'],
  ['Salgo del aeropuerto con las maletas', 'Taxi con precio cerrado, o tren y metro con tarjeta IC. Mira la guía de tu aeropuerto.', 'tren'],
];
const LISTA = ['Decidir qué tarjeta IC usaré (Welcome Suica, Tourist PASMO o la del móvil)', 'Descargar una app de rutas y probarla', 'Llevar algo de efectivo para autobuses y billetes sueltos', 'Guardar la dirección de mi alojamiento en el móvil para enseñarla al taxista', 'Mirar las guías de mi aeropuerto y del Shinkansen'];
const FUENTES = [
  'JNTO (Organización Nacional de Turismo de Japón): cómo viajar en tren y autobús, guía del tren, taxis y Japan Magazine sobre transporte (2026)',
  'Kioto: guía oficial de turismo, transporte público (compañías, tarjeta IC, autobús)',
  'Japan Airlines: guía de transporte en Japón',
  'Turismo de Tokio: guía de taxis (revisión de tarifas del 20 de abril de 2026) y GO Taxi',
  'Discover Kyoto: taxis en Kioto',
  'japan-guide.com y Live Japan: guías de uso del tren y la tarjeta IC (apoyo; no son fuentes oficiales)',
];

const E = { tab: 'ic', paso: 0, q: null, km: 7, noche: false };
const tabDe = (id) => TABS.find((t) => t.id === id) || TABS[0];
const yenes = (n) => new Intl.NumberFormat('es-ES').format(n) + ' yenes';
export const tarifa = (km, noche) => {
  const m = Math.round(km * 1000);
  const base = m <= 1000 ? 500 : 500 + 100 * Math.floor((m - 1000) / 232);
  return noche ? Math.round(base * 1.2) : base;
};

function panel() {
  const t = tabDe(E.tab); const [ti, d, e] = t.pasos[E.paso];
  const pts = t.pasos.map((_, i) => `<button type="button" class="tp-pt" data-paso="${i}" aria-label="Paso ${i + 1}" aria-current="${i === E.paso ? 'step' : 'false'}"></button>`).join('');
  return `<div class="tp-card"><div class="tp-ilus">${ESC[e]}</div>
    <div class="tp-txt"><p class="tp-num">Paso ${E.paso + 1} de ${t.pasos.length}</p><h3>${esc(ti)}</h3><p>${esc(d)}</p></div>
    <div class="tp-nav"><button type="button" class="btn sec2" data-ir="-1" ${E.paso === 0 ? 'disabled' : ''}>Anterior</button><div class="tp-pts">${pts}</div><button type="button" class="btn" data-ir="1" ${E.paso === t.pasos.length - 1 ? 'disabled' : ''}>Siguiente</button></div>
    ${t.aviso ? `<p class="tp-aviso">${esc(t.aviso)}</p>` : ''}</div>`;
}
const quiz = () => `<div class="tp-quiz"><div class="tp-q-b">${QUIZ.map((q, i) => `<button type="button" class="jc-chip" data-q="${i}" aria-pressed="${E.q === i}">${esc(q[0])}</button>`).join('')}</div>
  <p class="tp-q-r" role="status" aria-live="polite">${E.q === null ? 'Elige una situación y te digo qué usar.' : `<b>${esc(QUIZ[E.q][1])}</b> <button type="button" class="tp-ver" data-ver="${QUIZ[E.q][2]}">Ver cómo se hace</button>`}</p></div>`;
const calc = () => `<div class="tp-calc"><label for="tp-km"><b>Distancia del trayecto: <span id="tp-kmv">${E.km}</span> km</b></label>
  <input id="tp-km" type="range" min="1" max="30" step="1" value="${E.km}"><label class="tp-noche"><input id="tp-noche" type="checkbox" ${E.noche ? 'checked' : ''}> Entre las 22:00 y las 5:00 (recargo del 20 %)</label>
  <p class="tp-res">Aproximadamente <b id="tp-pre">${yenes(tarifa(E.km, E.noche))}</b></p>
  <p class="peq suave">Solo para los 23 distritos de Tokio con un taxi estándar. No incluye peajes ni el cobro por ir parado en atascos. Manda el taxímetro. Las guías de viaje apuntan entre 2.500 y 3.000 yenes para unos 7 km de día.</p></div>`;

export function vistaTransporte() {
  const h = (location.hash || '').replace('#', ''); if (TABS.some((t) => t.id === h)) { E.tab = h; E.paso = 0; }
  const html = `<section class="sec tp"><div class="w" style="max-width:900px">
    <nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">Cómo moverte por Japón</span></nav>
    ${guFoto('osaka', 'Osaka de noche')}<p class="ante">Guía de ejemplo</p><h1>Cómo moverte por Japón, paso a paso</h1>
    <p class="lead">Tarjeta IC, tren, metro, autobús, taxi y Shinkansen explicados sin tecnicismos y con dibujos.</p>
    <p class="aviso-demo" role="note"><strong>Demo.</strong> Información consultada el 29 de noviembre de 2026 en las fuentes del final. Precios y condiciones cambian: confírmalos antes de viajar. Los dibujos son ilustraciones propias; no son planos ni fotografías.</p>
    <div class="jc-tabs tp-tabs" role="tablist" aria-label="Medio de transporte">${TABS.map((t) => `<button type="button" role="tab" class="jc-tab" id="tp-t-${t.id}" data-tab="${t.id}" aria-selected="${t.id === E.tab}"><span>${esc(t.n)}</span><small>${esc(t.s)}</small></button>`).join('')}</div>
    <div id="tp-panel" role="tabpanel" tabindex="-1">${panel()}</div>
    <h2>¿Qué uso en cada caso?</h2><div id="tp-quiz">${quiz()}</div>
    <h2>¿Cuánto me costará un taxi en Tokio?</h2><div id="tp-calc">${calc()}</div>
    <h2>Planos y redes: cómo orientarte</h2>
    <p>No copiamos los planos oficiales porque tienen derechos de autor: tampoco te hacen falta para empezar. Las apps de ruta (ver paso 2 de Tren y metro) te dicen la línea, el cambio y el precio. En las estaciones también hay planos de la red en inglés.</p>
    <div class="tp-rejilla"><div class="tp-c"><h3>Tokio</h3><p class="suave">JR, Tokyo Metro y Toei.</p></div><div class="tp-c"><h3>Osaka</h3><p class="suave">JR, Hankyu, Hanshin y Keihan.</p></div></div>
    <h2>Antes de salir</h2><ul class="tp-lista" id="tp-lista">${LISTA.map((l, i) => `<li><label><input type="checkbox" data-c="${i}"> <span>${esc(l)}</span></label></li>`).join('')}</ul>
    <p class="peq suave">Las marcas se pierden al cerrar la página.</p>
    <h2>Para profundizar</h2>
    <ul class="tp-lista tp-mas"><li><a href="${href('l/tarjeta-suica-japon/')}">Suica para viajar por Japón</a></li><li><a href="${href('l/reservar-shinkansen/')}">Reservar Shinkansen</a></li><li><a href="${href('l/viajar-en-tren-por-japon/')}">Viajar en tren por Japón</a></li><li><a href="${href('l/subida-precio-japan-rail-pass/')}">Japan Rail Pass: qué cambió</a></li><li><a href="${href('l/aeropuerto-narita-a-tokio/')}">De Narita a Tokio</a> y <a href="${href('l/aeropuerto-haneda-a-tokio/')}">de Haneda a Tokio</a></li><li><a href="${href('telefonos-utiles-japon/')}">Teléfonos útiles en Japón</a></li></ul>
    <h2 id="fuentes">Fuentes</h2><ul class="peq suave">${FUENTES.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
  </div></section>`;
  return { titulo: 'Cómo moverte por Japón, paso a paso | Japonal', html, post: montar };
}

function montar() {
  const raiz = $('.tp'); if (!raiz) return;
  const pint = () => { $('#tp-panel').innerHTML = panel(); };
  raiz.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { E.tab = b.dataset.tab; E.paso = 0; $$('.tp-tabs .jc-tab').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.tab === E.tab))); pint(); }
    else if (b.dataset.ir) { const t = tabDe(E.tab); E.paso = Math.max(0, Math.min(t.pasos.length - 1, E.paso + Number(b.dataset.ir))); pint(); }
    else if (b.dataset.paso) { E.paso = Number(b.dataset.paso); pint(); }
    else if (b.dataset.q !== undefined) { E.q = E.q === Number(b.dataset.q) ? null : Number(b.dataset.q); $('#tp-quiz').innerHTML = quiz(); }
    else if (b.dataset.ver) { E.tab = b.dataset.ver; E.paso = 0; $$('.tp-tabs .jc-tab').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.tab === E.tab))); pint(); $('.tp-tabs').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  });
  raiz.addEventListener('input', (ev) => {
    if (ev.target.id === 'tp-km') E.km = Number(ev.target.value);
    else if (ev.target.id === 'tp-noche') E.noche = ev.target.checked;
    else return;
    $('#tp-kmv').textContent = E.km; $('#tp-pre').textContent = yenes(tarifa(E.km, E.noche));
  });
}
