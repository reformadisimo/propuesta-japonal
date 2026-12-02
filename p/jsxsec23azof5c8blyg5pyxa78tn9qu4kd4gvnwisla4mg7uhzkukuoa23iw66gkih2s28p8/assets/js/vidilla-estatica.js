/* Vidilla para páginas estáticas. Se carga con <script defer src=".../vidilla-estatica.js">. No toca el contenido: solo añade capas decorativas aria-hidden. ?mov=1 fuerza el movimiento. */
(function () {
  'use strict';
  var d = document, de = d.documentElement;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]mov=1/.test(location.search);
  if (quieto) de.classList.add('ve-quieto');
  var COL = ['#A83A2A', '#2F4A6B', '#5F7F4F', '#B8892D'];
  var MAP = {
    resumen: '旅', vision: '目', entendido: '解', recorrido: '道', preparado: '備', 'muestras-detalle': '見', universo: '宙', 'a-la-carta': '選', contenido: '文', ayudas: '助', movil: '携', evidencias: '証', recuperar: '戻', competencia: '競', 'evidencias-detalle': '証', mercado: '市', cuota: '円', marca: '印', coherencia: '和', plan: '計', 'plan-detalle': '計', captacion: '客', quienes: '人', 'quienes-detalle': '人', alternativa: '別', hablemos: '話', preguntas: '問'
  };
  var TXT = [[/comer|comida|restaur|gastro|ramen|sushi/, '食'], [/tren|jr|transporte|traslado/, '電'], [/tokio|kioto|osaka|ciudad|barrio|zona/, '街'], [/ruta|excursion|recorrido|viaje/, '道'], [/precio|cuota|coste|pago/, '円'], [/opini|resena|valoracion|reputacion/, '評'], [/pregunta|dudas|faq/, '問'], [/equipo|personas|quienes/, '人'], [/correo|mensaje|crm/, '文'], [/estacion|cuando|otono|primavera|flor/, '季'], [/porque|por que|razon/, '因'], [/propuesta|plan/, '案'], [/hablemos|contacto|chat/, '話']];
  var RES = ['旅', '和', '桜', '福', '縁', '波', '月', '花'], rot = 0;
  var sin = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var kan = function (id, t) {
    if (id && MAP[id]) return MAP[id];
    var s = sin(t || ''); for (var i = 0; i < TXT.length; i++) if (TXT[i][0].test(s)) return TXT[i][1];
    return RES[rot++ % RES.length];
  };
  var mk = function (tag, cls, txt) { var e = d.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (txt) { e.textContent = txt; e.lang = 'ja'; } return e; };
  var io = !quieto && 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('ve-on'); x.target.classList.remove('ve-pre'); io.unobserve(x.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) : null;
  var armar = function (e) { if (io) { e.classList.add('ve-pre'); io.observe(e); } else e.classList.add('ve-on'); };
  var R = function (a, b) { return a + Math.random() * (b - a); };
  var petalos = function (host, n) {
    if (quieto || host.querySelector(':scope > .ve-pet')) return;
    var l = mk('div', 've-pet');
    for (var i = 0; i < n; i++) { var p = d.createElement('i'); p.className = 've-p'; p.style.cssText = '--x:' + R(4, 94).toFixed(0) + '%;--d:' + R(0, 9).toFixed(1) + 's;--t:' + R(9, 14).toFixed(1) + 's;--s:' + R(8, 14).toFixed(0) + 'px'; l.appendChild(p); }
    host.insertBefore(l, host.firstChild);
  };
  var TR = '<svg class="ve-tr" viewBox="0 0 230 12" aria-hidden="true"><path d="M3 7C38 1 76 11 116 5S190 3 227 7"/></svg>';
  var cs = function (e) { return getComputedStyle(e); };

  function secciones() {
    var main = d.querySelector('main') || d.body;
    var ss = [].slice.call(main.querySelectorAll('section')).filter(function (s) { return !s.closest('dialog,details,[hidden]'); });
    var hosts = ss.length ? ss : [main];
    hosts.forEach(function (s, i) {
      if (s.dataset.ve) return; s.dataset.ve = '1';
      var h = s.querySelector('h2,h1'); var k = kan(s.id, h && h.textContent);
      s.classList.add('ve-h');
      var g = mk('span', 've-gk' + (i % 2 ? ' ve-izq' : ''), k); s.insertBefore(g, s.firstChild); armarGk(s, g);
      var eb = s.querySelector('.eyebrow');
      if (eb && !eb.querySelector('.ve-sl')) { var sl = mk('span', 've-sl', k); eb.insertBefore(sl, eb.firstChild); armar(eb); }
      if (h && h.tagName === 'H2' && !h.nextElementSibling?.classList?.contains('ve-tr') && !h.closest('.hero-in,.hero')) {
        var w = d.createElement('div'); w.innerHTML = TR; var svg = w.firstChild; h.insertAdjacentElement('afterend', svg); armar(svg);
      }
      if (/\bch\b/.test(s.className) || s.id === 'resumen') petalos(s.classList.contains('hero') ? s.querySelector('.hero-in') || s : s, 7);
    });
    var hero = d.querySelector('.hero-in');
    if (hero && !hero.querySelector('.ve-sg')) { hero.classList.add('ve-h'); [['s1', '旅'], ['s2', '桜'], ['s3', '福']].forEach(function (a) { var e = mk('span', 've-sg ' + a[0], a[1]); hero.appendChild(e); }); }
  }
  function armarGk(s, g) { if (io) { s.classList.add('ve-pre'); io.observe(s); } else s.classList.add('ve-on'); }

  var CAJAS = '.card, .panel, .tw, .cifra, .hip, .plat, .caja, .tarj, .sueno, .disc>div, .stat3>*, .plats>*, .demos>*, .fase3>*, .tres>*';
  function cajas() {
    var cand = [].slice.call(d.querySelectorAll(CAJAS)).filter(function (e) { return !e.dataset.vec && !e.closest('dialog,[hidden],.hero-in,header,nav') && e.getBoundingClientRect().width > 150 && e.getBoundingClientRect().height > 90 && e.textContent.trim().length > 0; });
    var set = new Set(cand);
    cand.filter(function (e) { return !(e.parentElement && e.parentElement.closest(CAJAS) && set.has(e.parentElement.closest(CAJAS))); }).forEach(function (e, i) {
      e.dataset.vec = '1';
      var st = cs(e); if (st.position === 'static') e.classList.add('ve-c'); else e.classList.add('ve-c');
      var idx = [].indexOf.call(e.parentElement ? e.parentElement.children : [], e);
      e.style.setProperty('--vc', COL[Math.max(0, idx) % COL.length]); e.style.setProperty('--vd', Math.min(Math.max(0, idx), 6) * 0.1 + 's');
      var h = e.querySelector('h2,h3,h4,b,strong'); var r = e.getBoundingClientRect();
      e.style.setProperty('--ks', Math.round(Math.max(36, Math.min(58, r.width * 0.16))) + 'px');
      e.appendChild(mk('span', 've-ln')); e.appendChild(mk('span', 've-k', kan(null, h ? h.textContent : e.textContent.slice(0, 40))));
      armar(e);
    });
  }

  function clic() {
    if (quieto) return;
    d.addEventListener('click', function (ev) {
      var t = ev.target.closest && ev.target.closest('a.go, .btn, button.btn, a.btn'); if (!t) return;
      for (var i = 0; i < 7; i++) { var p = d.createElement('i'); p.className = 've-b'; p.style.left = ev.clientX + 'px'; p.style.top = ev.clientY + 'px'; p.style.setProperty('--dx', R(-70, 70).toFixed(0) + 'px'); p.style.setProperty('--dy', R(-80, 50).toFixed(0) + 'px'); p.style.setProperty('--r', R(-300, 300).toFixed(0) + 'deg'); d.body.appendChild(p); setTimeout(function (x) { return function () { x.remove(); }; }(p), 950); }
    }, true);
  }


  var SK = ['#A83A2A', '#2F4A6B', '#5F7F4F', '#B8892D'];
  function sellos() {
    var n = 0;
    [].slice.call(d.querySelectorAll('.panel h3, .card h3, .disc h3, .dos h3, .tres h3, .fase3 h3, .grid2 h3, .plats h3, .demos h3')).forEach(function (h) {
      if (h.dataset.vhs || h.closest('dialog,[hidden],header,nav,.hero-in,.sueno')) return; h.dataset.vhs = '1';
      var sp = mk('span', 've-hs', kan(null, h.textContent)); sp.style.setProperty('--vc', SK[n % 4]); sp.style.setProperty('--vd', '.15s'); n++;
      h.insertBefore(sp, h.firstChild); armar(sp);
    });
    [].slice.call(d.querySelectorAll('details:not(.cap):not(.capa) > summary')).forEach(function (sm) {
      if (sm.dataset.vhs) return; sm.dataset.vhs = '1';
      var sp = mk('span', 've-hs', '問'); sm.insertBefore(sp, sm.firstChild);
      var w = sm.firstChild; sm.classList.add('ve-sum');
    });
    [].slice.call(d.querySelectorAll('details.cap > summary')).forEach(function (sm) {
      if (sm.dataset.vhs) return; sm.dataset.vhs = '1';
      var sp = mk('span', 've-hs', '見'); sm.insertBefore(sp, sm.firstChild); sm.classList.add('ve-sum');
    });
  }
  function listas() {
    [].slice.call(d.querySelectorAll('.panel ul, .card ul, .dos ul, .cap-in ul')).forEach(function (ul) {
      if (ul.dataset.vul || ul.closest('nav,header,dialog,.hero-in,table,#idx') || ul.classList.contains('refs')) return; ul.dataset.vul = '1';
      ul.classList.add('ve-ul');
      [].slice.call(ul.children).forEach(function (li, i) { if (li.tagName !== 'LI') return; li.classList.add('ve-li'); li.style.setProperty('--vd', Math.min(i, 8) * 0.09 + 's'); armar(li); });
    });
  }
  // el diagrama Casiopea 360: tras desplegarse, los frentes dan una vuelta alrededor del 360 y se paran
  function orbita() {
    if (quieto || !('IntersectionObserver' in window)) return;
    d.querySelectorAll('svg.ve-hub').forEach(function (svg) {
      var nodos = [].slice.call(svg.querySelectorAll('.ve-nd')).slice(0, 7), lineas = [].slice.call(svg.querySelectorAll('.ve-l')).slice(0, 7);
      var HX = 260, HY = 185, RX = 185, RY = 135, vis = false, listo = false, info, t0 = null, prev = null, fase = 0;
      function paso(t) {
        if (!vis) { prev = null; return; }
        if (prev === null) prev = t; var dt = Math.min(64, t - prev); prev = t;
        if (t0 === null) t0 = t; var rampa = Math.min(1, (t - t0) / 2200); fase += dt * rampa * 2 * Math.PI / 30000;
        info.forEach(function (n) {
          var a = n.a0 + fase, nx = HX + RX * Math.cos(a), ny = HY + RY * Math.sin(a);
          n.g.style.transition = 'none'; n.g.style.translate = (nx - n.cx).toFixed(1) + 'px ' + (ny - n.cy).toFixed(1) + 'px';
          n.l.style.transition = 'none'; n.l.setAttribute('d', 'M' + HX + ' ' + HY + 'L' + nx.toFixed(1) + ' ' + ny.toFixed(1));
        });
        requestAnimationFrame(paso);
      }
      var o = new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting;
        if (!vis) return;
        if (listo) { prev = null; requestAnimationFrame(paso); return; }
        listo = true;
        setTimeout(function () {
          info = nodos.map(function (g, i) { var b = g.getBBox(); var cx = b.x + b.width / 2, cy = b.y + b.height / 2; return { g: g, cx: cx, cy: cy, l: lineas[i], a0: Math.atan2((cy - HY) / RY, (cx - HX) / RX) }; });
          requestAnimationFrame(paso);
        }, 3600);
      }, { threshold: .3 });
      o.observe(svg);
    });
  }

  function losas() {
    d.querySelectorAll('.vs .a svg').forEach(function (svg) {
      if (svg.getAttribute('data-ls')) return; svg.setAttribute('data-ls', '1');
      var rs = [].slice.call(svg.querySelectorAll('rect'));
      if (!rs.length) return;
      var NS = 'http://www.w3.org/2000/svg';
      var br = svg.querySelector('path[d^="M266 28"]'); if (br) br.setAttribute('class', 've-br');
      rs.forEach(function (r, i) {
        var g = d.createElementNS(NS, 'g'); g.setAttribute('class', 've-ls'); g.style.setProperty('--i', i);
        var sig = [], n = r.nextElementSibling;
        while (n && n.tagName !== 'rect') { var nx = n.nextElementSibling; if (n !== br) sig.push(n); n = nx; }
        r.parentNode.insertBefore(g, r); g.appendChild(r); sig.forEach(function (q) { g.appendChild(q); });
      });
      if (quieto || !('IntersectionObserver' in window)) return;
      var caja = svg.closest('.a') || svg.parentNode, hecho = false;
      svg.classList.add('ve-ls-pre');
      var o = new IntersectionObserver(function (es) {
        if (hecho || !es[0].isIntersecting) return; hecho = true; o.disconnect();
        svg.classList.add('ve-ls-on');
        rs.forEach(function (r, i) {
          setTimeout(function () { caja.classList.remove('ve-tiembla'); void caja.offsetWidth; caja.classList.add('ve-tiembla'); }, 500 + i * 520 + 330);
        });
        setTimeout(function () { caja.classList.remove('ve-tiembla'); }, 500 + rs.length * 520 + 900);
      }, { threshold: .35 });
      o.observe(svg);
    });
  }

  function ir() { secciones(); cajas(); d.querySelectorAll('svg.ve-hub').forEach(armar); sellos(); listas(); orbita(); losas(); clic(); setTimeout(cajas, 1200); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ir); else ir();
})();
