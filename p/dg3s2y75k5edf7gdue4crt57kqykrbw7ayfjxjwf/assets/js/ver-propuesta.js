/* Botón flotante «Ver la propuesta» (demo para Japonal). Entra desde la izquierda en arco, se queda abajo en el centro;
   la X lo recoge hacia la izquierda y deja una pestaña para volver a sacarlo. Sin dependencias; no sale en marcos ni en la propia propuesta. */
(function () {
  if (window.top !== window.self || /[?&]incrustado=1/.test(location.search)) return;
  var s = document.currentScript; if (!s) return;
  var url = new URL('../../propuesta/', s.src).href;
  if (location.pathname.replace(/\/+$/, '') === new URL(url).pathname.replace(/\/+$/, '')) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cerrado = false; try { cerrado = sessionStorage.getItem('jp-vp-cerrado') === '1'; } catch (e) {}
  var css = document.createElement('style');
  css.textContent =
    '.vp-w{position:fixed;left:50%;bottom:18px;z-index:60;display:inline-flex;align-items:stretch;border-radius:999px;background:#b23a2a;color:#fff;border:2px solid #fff;box-shadow:0 8px 24px rgba(40,20,10,.28);transform:translateX(-50%);font-family:inherit}' +
    '.vp-w a{display:inline-flex;align-items:center;padding:.8rem .4rem .8rem 1.35rem;color:#fff;font:700 1rem/1 inherit;font-family:inherit;text-decoration:none;border-radius:999px 0 0 999px}' +
    '.vp-w button{border:0;background:transparent;color:#fff;font:700 1.1rem/1 inherit;font-family:inherit;padding:0 1rem 0 .7rem;cursor:pointer;border-radius:0 999px 999px 0;opacity:.85}' +
    '.vp-w a:hover,.vp-w a:focus-visible,.vp-w button:hover,.vp-w button:focus-visible{background:#8f2c1f;outline:3px solid #1d2b36;outline-offset:2px;opacity:1}' +
    '.vp-w.vp-in{animation:vpIn 1.5s cubic-bezier(.3,.7,.3,1) both}' +
    '.vp-w.vp-out{animation:vpOut .6s ease-in both}' +
    '.vp-w[hidden]{display:none}' +
    '@keyframes vpIn{0%{transform:translate(calc(-50% - 60vw),30px)}45%{transform:translate(calc(-50% - 18vw),-110px)}70%{transform:translate(calc(-50% + 3vw),-60px)}85%{transform:translate(calc(-50% - 1vw),-8px)}100%{transform:translate(-50%,0)}}' +
    '@keyframes vpOut{0%{transform:translate(-50%,0)}35%{transform:translate(calc(-50% - 8vw),-40px)}100%{transform:translate(calc(-50% - 70vw),20px)}}' +
    '.vp-p{position:fixed;left:0;bottom:22px;z-index:60;border:2px solid #fff;border-left:0;background:#b23a2a;color:#fff;font:700 .85rem/1 inherit;font-family:inherit;padding:.65rem .8rem .65rem .6rem;border-radius:0 999px 999px 0;cursor:pointer;box-shadow:0 6px 18px rgba(40,20,10,.25)}' +
    '.vp-p:hover,.vp-p:focus-visible{background:#8f2c1f;outline:3px solid #1d2b36;outline-offset:2px}.vp-p[hidden]{display:none}' +
    '@media(max-width:640px){.vp-w{bottom:12px}.vp-w a{padding:.7rem .3rem .7rem 1.1rem;font-size:.95rem}.vp-p{bottom:14px}}' +
    '@media(prefers-reduced-motion:reduce){.vp-w.vp-in,.vp-w.vp-out{animation:none}}@media print{.vp-w,.vp-p{display:none}}';
  document.head.appendChild(css);
  var w = document.createElement('div'); w.className = 'vp-w'; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Propuesta de Casiopea 360');
  w.innerHTML = '<a href="' + url + '" aria-label="Ver la propuesta de Casiopea 360 para Japonal">Ver la propuesta →</a><button type="button" aria-label="Recoger el botón de la propuesta">×</button>';
  var p = document.createElement('button'); p.type = 'button'; p.className = 'vp-p'; p.textContent = 'Propuesta ›'; p.setAttribute('aria-label', 'Volver a sacar el botón de la propuesta');
  document.body.appendChild(w); document.body.appendChild(p);
  function guardar(v) { try { sessionStorage.setItem('jp-vp-cerrado', v ? '1' : '0'); } catch (e) {} }
  function entrar() { p.hidden = true; w.hidden = false; w.classList.remove('vp-out'); w.classList.remove('vp-in'); void w.offsetWidth; if (!quieto) w.classList.add('vp-in'); }
  function salir() {
    guardar(true);
    if (quieto) { w.hidden = true; p.hidden = false; return; }
    w.classList.remove('vp-in'); w.classList.add('vp-out');
    setTimeout(function () { w.hidden = true; w.classList.remove('vp-out'); p.hidden = false; }, 600);
  }
  w.querySelector('button').addEventListener('click', salir);
  p.addEventListener('click', function () { guardar(false); entrar(); });
  if (cerrado) { w.hidden = true; p.hidden = false; } else { p.hidden = true; setTimeout(entrar, 900); }
})();
