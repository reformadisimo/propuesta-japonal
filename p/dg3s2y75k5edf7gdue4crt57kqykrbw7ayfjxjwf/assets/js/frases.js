/* Frases en japonés para tu viaje (demo): vocabulario básico por situaciones, con pronunciación para hispanohablantes,
   audio de la voz del dispositivo y modo «Enseñar» (frase grande para mostrar a quien te atiende).
   El audio NO es una grabación de Japonal: es la síntesis de voz del navegador, que depende del dispositivo.
   Pendiente: revisión del texto y grabación por una persona con japonés nativo. */
import { esc, href, $, $$, log } from './util.js';

/* [español, japonés (kana/kanji), romaji, pronunciación para hispanohablantes] */
const SITUACIONES = [
  { id: 'saludos', t: 'Saludos y cortesía', f: [
    ['Buenos días', 'おはようございます', 'ohayō gozaimasu', 'o-ha-yóo go-sa-i-mas'],
    ['Hola (de día)', 'こんにちは', 'konnichiwa', 'kon-ni-chi-ua'],
    ['Buenas noches (al llegar)', 'こんばんは', 'konbanwa', 'kon-ban-ua'],
    ['Gracias', 'ありがとうございます', 'arigatō gozaimasu', 'a-ri-ga-tóo go-sa-i-mas'],
    ['Disculpe (para llamar la atención o pedir paso)', 'すみません', 'sumimasen', 'su-mi-ma-sen'],
    ['Lo siento', 'ごめんなさい', 'gomen nasai', 'go-men na-sa-i'],
    ['Sí', 'はい', 'hai', 'jai'],
    ['No', 'いいえ', 'iie', 'ii-e'],
    ['Encantado', 'はじめまして', 'hajimemashite', 'ha-yi-me-ma-shi-te'],
    ['Adiós', 'さようなら', 'sayōnara', 'sa-yóo-na-ra'],
  ] },
  { id: 'restaurante', t: 'En el restaurante', f: [
    ['Tengo hambre', 'お腹がすきました', 'onaka ga sukimashita', 'o-na-ka ga su-ki-ma-shi-ta'],
    ['Somos dos', '二人です', 'futari desu', 'fu-ta-ri des'],
    ['La carta, por favor', 'メニューをお願いします', 'menyū o onegaishimasu', 'me-nyúu o o-ne-gai-shi-mas'],
    ['¿Tienen carta en inglés?', '英語のメニューはありますか', 'eigo no menyū wa arimasu ka', 'e-i-go no me-nyúu ua a-ri-mas ka'],
    ['Quiero esto, por favor', 'これをください', 'kore o kudasai', 'ko-re o ku-da-sai'],
    ['Agua, por favor', 'お水をください', 'omizu o kudasai', 'o-mi-dsu o ku-da-sai'],
    ['(Antes de comer) Gracias por la comida', 'いただきます', 'itadakimasu', 'i-ta-da-ki-mas'],
    ['Está muy rico', 'おいしいです', 'oishii desu', 'oi-shíi des'],
    ['(Al terminar) Gracias por la comida', 'ごちそうさまでした', 'gochisōsama deshita', 'go-chi-sóo-sa-ma desh-ta'],
    ['¿Puedo pagar con tarjeta?', 'カードは使えますか', 'kādo wa tsukaemasu ka', 'káa-do ua tsu-ka-e-mas ka'],
    ['La cuenta, por favor', 'お会計をお願いします', 'okaikei o onegaishimasu', 'o-ka-i-kéi o o-ne-gai-shi-mas'],
  ] },
  { id: 'transporte', t: 'Moverse', f: [
    ['¿Dónde está el aeropuerto?', '空港はどこですか', 'kūkō wa doko desu ka', 'kúu-koo ua do-ko des ka'],
    ['¿Dónde está la estación?', '駅はどこですか', 'eki wa doko desu ka', 'e-ki ua do-ko des ka'],
    ['¿Dónde está el baño?', 'トイレはどこですか', 'toire wa doko desu ka', 'toi-re ua do-ko des ka'],
    ['Un billete a Kioto, por favor', '京都までの切符をください', 'Kyōto made no kippu o kudasai', 'kyóo-to ma-de no kip-pu o ku-da-sai'],
    ['¿Este tren va a Shinjuku?', 'この電車は新宿に行きますか', 'kono densha wa Shinjuku ni ikimasu ka', 'ko-no den-sha ua shin-yu-ku ni i-ki-mas ka'],
    ['¿A qué hora sale?', '何時に出ますか', 'nanji ni demasu ka', 'nan-yi ni de-mas ka'],
    ['A esta dirección, por favor (taxi)', 'この住所までお願いします', 'kono jūsho made onegaishimasu', 'ko-no yúu-sho ma-de o-ne-gai-shi-mas'],
  ] },
  { id: 'alojamiento', t: 'En el alojamiento', f: [
    ['Tengo una reserva', '予約があります', 'yoyaku ga arimasu', 'yo-ya-ku ga a-ri-mas'],
    ['¿Pueden guardar mi equipaje?', '荷物を預かってもらえますか', 'nimotsu o azukatte moraemasu ka', 'ni-mo-tsu o a-su-kat-te mo-ra-e-mas ka'],
    ['¿Hay wifi?', 'ワイファイはありますか', 'waifai wa arimasu ka', 'wai-fai ua a-ri-mas ka'],
    ['¿A qué hora es el desayuno?', '朝食は何時ですか', 'chōshoku wa nanji desu ka', 'chóo-sho-ku ua nan-yi des ka'],
  ] },
  { id: 'compras', t: 'De compras', f: [
    ['¿Cuánto cuesta?', 'いくらですか', 'ikura desu ka', 'i-ku-ra des ka'],
    ['Solo estoy mirando', '見ているだけです', 'mite iru dake desu', 'mi-te i-ru da-ke des'],
    ['¿Puedo probármelo?', '試着してもいいですか', 'shichaku shite mo ii desu ka', 'shi-cha-ku shi-te mo ii des ka'],
    ['Me quedo con esto', 'これにします', 'kore ni shimasu', 'ko-re ni shi-mas'],
  ] },
  { id: 'ayuda', t: 'Si necesitas ayuda', f: [
    ['No entiendo', 'わかりません', 'wakarimasen', 'wa-ka-ri-ma-sen'],
    ['¿Habla inglés?', '英語を話せますか', 'eigo o hanasemasu ka', 'e-i-go o ha-na-se-mas ka'],
    ['Más despacio, por favor', 'ゆっくりお願いします', 'yukkuri onegaishimasu', 'yuk-ku-ri o-ne-gai-shi-mas'],
    ['Necesito ayuda', '助けてください', 'tasukete kudasai', 'ta-su-ke-te ku-da-sai'],
    ['Llame a un médico, por favor', '医者を呼んでください', 'isha o yonde kudasai', 'i-sha o yon-de ku-da-sai'],
  ] },
];
const TODAS = SITUACIONES.flatMap((s) => s.f.map(([es, jp, ro, pr], i) => ({ id: `${s.id}-${i}`, sit: s.id, es, jp, ro, pr })));
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const voces = () => { try { return (window.speechSynthesis && speechSynthesis.getVoices().filter((v) => /^ja/i.test(v.lang))) || []; } catch (_) { return []; } };
let lento = false;
import { karaoke, karaokeStop } from './karaoke.js';
function hablar(jp, aviso, fila) {
  if (!('speechSynthesis' in window)) { aviso('Tu navegador no puede reproducir voz. Lee la pronunciación escrita.'); return; }
  const v = voces();
  if (!v.length) { aviso('Tu dispositivo no tiene voz en japonés instalada. Lee la pronunciación escrita o muestra la frase en pantalla.'); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(jp); u.lang = 'ja-JP'; u.voice = v[0]; u.rate = lento ? 0.45 : 0.75; u.onend = () => karaokeStop(); u.onerror = () => karaokeStop(); speechSynthesis.speak(u); aviso(''); if (fila) karaoke([fila.querySelector('.fr-jp'), fila.querySelector('.fr-ro')], jp.length * (lento ? 340 : 190) + 400); } catch (_) { aviso('No se ha podido reproducir el audio en este dispositivo.'); }
}

const fila = (f) => `<li class="fr" data-f="${f.id}"><div class="fr-txt"><span class="fr-es">${esc(f.es)}</span><span class="fr-jp" lang="ja">${esc(f.jp)}</span><span class="fr-ro">${esc(f.ro)}</span><span class="fr-pr">Se dice: <b>${esc(f.pr)}</b></span></div>
  <div class="fr-acc"><button type="button" class="btn sec2" data-oir="${f.id}" aria-label="Escuchar: ${esc(f.es)}">Escuchar</button><button type="button" class="btn sec2" data-ensenar="${f.id}" aria-label="Enseñar en pantalla: ${esc(f.es)}">Enseñar</button></div></li>`;

export function vistaFrases() {
  const html = `<section class="sec"><div class="w" style="max-width:900px"><nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a> › <span aria-current="page">Frases en japonés</span></nav>
    <p class="ante">Herramienta de la demo</p><h1>Frases en japonés para tu viaje</h1><p class="aviso-demo" role="note">¿Buscas más? Ahora hay <a href="${href('japones-y-costumbres/')}">Japonés y costumbres para tu viaje</a>: 48 frases y respuestas, 40 carteles, 12 costumbres y 4 escenas para practicar.</p><p class="lead">Lo básico para saludar, pedir en un restaurante y moverte, con su pronunciación en español. Escucha cómo suena o enséñasela en pantalla a quien te atiende.</p>
    <p class="aviso-demo" role="note"><strong>Antes de usarla.</strong> El audio es la voz de tu dispositivo, no una grabación de Japonal, y puede variar o no estar disponible; en «Japonés y costumbres» hay audio sintético que suena en cualquier móvil. La pronunciación escrita es una aproximación para hispanohablantes. El texto está pendiente de revisión por una persona con japonés nativo.</p>
    <div class="fr-barra"><label class="campo-b" for="fr-q"><span class="sr">Buscar una frase</span><input id="fr-q" type="search" placeholder="Busca una frase: baño, cuenta, tren…" autocomplete="off"></label>
      <label class="opt chk fr-lento"><input type="checkbox" id="fr-lento"><span class="caja">Audio más lento</span></label></div>
    <p id="fr-msg" class="peq suave" role="status" aria-live="polite"></p>
    <nav class="gindice" aria-label="Situaciones"><ol>${SITUACIONES.map((s) => `<li><a href="#${s.id}">${esc(s.t)}</a></li>`).join('')}</ol></nav>
    <div id="fr-lista">${SITUACIONES.map((s) => `<h2 id="${s.id}" style="scroll-margin-top:90px">${esc(s.t)}</h2><ul class="fr-ul">${TODAS.filter((f) => f.sit === s.id).map(fila).join('')}</ul>`).join('')}</div>
    <p id="fr-vacio" class="suave" hidden>No hay ninguna frase con esa búsqueda.</p>
    <div class="gantes"><h2>En una urgencia</h2><p class="suave">En Japón, la policía es el 110 y la ambulancia y los bomberos, el 119. <a href="${href('telefonos-utiles-japon/')}">Más teléfonos y cómo llamar</a>.</p></div>
    <p class="peq suave">Puedes seguir con <a href="${href('seleccion/comer-japon/')}">Comer Japón</a> o mirar <a href="${href('seleccion/tokio-a-tu-gusto/')}">Tokio, a tu gusto</a>.</p>
    <dialog id="fr-dlg" class="fr-dlg" aria-labelledby="fr-dlg-es"><p id="fr-dlg-es" class="fr-dlg-es"></p><p id="fr-dlg-jp" class="fr-dlg-jp" lang="ja"></p><p id="fr-dlg-ro" class="fr-dlg-ro"></p><form method="dialog"><button class="btn" autofocus>Cerrar</button></form></dialog>
    </div></section>`;
  const post = () => {
    const msg = (t) => { $('#fr-msg').textContent = t; };
    try { speechSynthesis.getVoices(); } catch (_) { /* sin síntesis */ }
    const por = (id) => TODAS.find((f) => f.id === id);
    $('#fr-lista').addEventListener('click', (e) => {
      const o = e.target.closest('[data-oir]'); const n = e.target.closest('[data-ensenar]');
      if (o) { const f = por(o.dataset.oir); log('frase_audio', { id: f.id }); hablar(f.jp, msg, o.closest('.fr')); }
      if (n) { const f = por(n.dataset.ensenar); log('frase_ensenar', { id: f.id }); $('#fr-dlg-es').textContent = f.es; $('#fr-dlg-jp').textContent = f.jp; $('#fr-dlg-ro').textContent = f.ro; const d = $('#fr-dlg'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    });
    $('#fr-lento').addEventListener('change', (e) => { lento = e.target.checked; });
    $('#fr-q').addEventListener('input', (e) => {
      const q = norm(e.target.value).trim(); let n = 0;
      $$('.fr').forEach((li) => { const f = por(li.dataset.f); const ok = !q || [f.es, f.ro, f.pr].some((x) => norm(x).includes(q)); li.hidden = !ok; if (ok) n++; });
      $$('.fr-ul').forEach((ul) => { const v = [...ul.children].some((li) => !li.hidden); ul.hidden = !v; const h = ul.previousElementSibling; if (h) h.hidden = !v; });
      $('#fr-vacio').hidden = n > 0;
    });
  };
  return { titulo: 'Frases en japonés para tu viaje | Japonal', html, post };
}
