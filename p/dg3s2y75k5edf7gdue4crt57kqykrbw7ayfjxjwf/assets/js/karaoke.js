/* Karaoke de la demo para voz del dispositivo (sin currentTime): las letras se encienden en rojo, una a una, mientras suena. */
let est = null;
export function karaokeStop() { if (!est) return; cancelAnimationFrame(est.raf); est.els.forEach((e) => { if (e.dataset.kt !== undefined) { e.textContent = e.dataset.kt; delete e.dataset.kt; e.classList.remove('karing'); } }); est = null; }
export function karaoke(els, durMs) {
  karaokeStop(); els = els.filter(Boolean);
  const listas = els.map((el) => { el.dataset.kt = el.textContent; el.textContent = ''; el.classList.add('karing'); return [...el.dataset.kt].map((c) => { const s = document.createElement('span'); s.className = 'kc'; s.textContent = c; el.appendChild(s); return s; }); });
  const me = est = { els, raf: 0 }; const t0 = performance.now();
  const f = (now) => { if (est !== me) return; const p = Math.min(1, (now - t0) / durMs); listas.forEach((l) => { const k = Math.floor(p * l.length + .0001); l.forEach((c, i) => { c.classList.toggle('on', i < k); c.classList.toggle('ahora', i === k - 1 && p < 1); }); }); if (p < 1) me.raf = requestAnimationFrame(f); else setTimeout(() => { if (est === me) karaokeStop(); }, 1200); };
  me.raf = requestAnimationFrame(f);
  return me;
}
