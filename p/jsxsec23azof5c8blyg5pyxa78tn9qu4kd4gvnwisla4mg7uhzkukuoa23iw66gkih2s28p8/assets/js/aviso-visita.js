/* Aviso de visita de la propuesta privada: sin cookies, sin IP, sin datos personales.
   Quien administra se excluye entrando una vez con ?yo=1 (queda guardado solo en su navegador; ?yo=0 lo quita). */
(function () {
  try {
    if (/[?&]yo=1/.test(location.search)) localStorage.setItem('jp_yo', '1');
    if (/[?&]yo=0/.test(location.search)) localStorage.removeItem('jp_yo');
    if (localStorage.getItem('jp_yo')) return;
  } catch (e) {}
  if (/^(localhost|127\.)/.test(location.hostname)) return;
  if (window.top !== window.self || /[?&]incrustado=1/.test(location.search)) return;
  var S = sessionStorage, vis = !document.hidden, last = Date.now(), act = 0, mx = 0, path = location.pathname;
  function g(k, d) { try { return JSON.parse(S.getItem(k)) || d; } catch (e) { return d; } }
  function s(k, v) { try { S.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var TM = location.pathname.match(/^(\/p\/[^\/]+\/)/), TU = (TM ? TM[1] : '/') + 'api/t';
  function post(o) {
    try {
      var b = JSON.stringify(o);
      if (navigator.sendBeacon) navigator.sendBeacon(TU, new Blob([b], { type: 'text/plain' }));
      else fetch(TU, { method: 'POST', body: b, keepalive: true });
    } catch (e) {}
  }
  /* El tiempo se apunta en la ruta que se esté viendo en ese momento (la web de muestra cambia de ruta sin recargar). */
  function tick() {
    var n = Date.now(); if (vis) act += n - last; last = n;
    if (act >= 1000) { var m = g('jp_vt', {}), sec = Math.floor(act / 1000); m[path] = (m[path] || 0) + sec; act -= sec * 1000; s('jp_vt', m); }
    path = location.pathname;
  }
  if (!g('jp_vz', 0)) { s('jp_vz', 1); post({ e: 'start', p: location.pathname }); }
  setInterval(tick, 1000);
  function summary() {
    tick(); var now = Date.now(); if (now - g('jp_vs', 0) < 120000) return; s('jp_vs', now);
    var m = g('jp_vt', {}), a = [], t = 0; for (var k in m) { a.push([k, m[k]]); t += m[k]; }
    if (!t) return; post({ e: 'end', t: a, n: t, d: g('jp_vm', 0) });
  }
  document.addEventListener('visibilitychange', function () { tick(); vis = !document.hidden; last = Date.now(); if (document.hidden) summary(); });
  addEventListener('pagehide', summary);
  addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (h > 0) { var p = Math.round(scrollY / h * 100); if (p > mx) { mx = p; s('jp_vm', p); } }
  }, { passive: true });
})();
