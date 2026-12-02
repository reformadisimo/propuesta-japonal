import { FICHAS, CATEGORIAS, REVISION } from './datos.js';
const norm = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ETQ = { verificada: 'Verificada con fuente oficial', parcial: 'Parcial: hay puntos por validar', pendiente: 'Propuesta sin construir' };
const [dd, mm, yy] = REVISION.split('/').map(Number);
const CADUCADA = (Date.now() - new Date(yy, mm - 1, dd).getTime()) / 864e5 > 180;
const PARADAS = ['el','la','los','las','de','del','mi','un','una','a','en','que','y','con','para','por','lo'];
const catT = (id) => (CATEGORIAS.find((c) => c.id === id) || {}).t || '';

function enlace(u, t, extra) {
  const ext = /^https?:/.test(u);
  return `<a href="${esc(u)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}${extra || ''}>${esc(t)}${ext ? ' <span class="bs-vh">(se abre en una pestaña nueva)</span>' : ''}</a>`;
}

function ficha(f, abierta) {
  const t = f.tool;
  const btnTool = t.sinEnlace ? `<span class="bs-btn bs-off" aria-disabled="true">Herramienta: ${esc(t.n)} (sin enlace verificado)</span>`
    : `<a class="bs-btn" href="${esc(t.url)}"${/^https?:/.test(t.url) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${t.interna ? 'Abrir el orientador' : 'Abrir la herramienta'}: ${esc(t.n)}${/^https?:/.test(t.url) ? ' <span class="bs-vh">(se abre en una pestaña nueva)</span>' : ''}</a>`;
  const dos = t.dos ? `<a class="bs-btn bs-sec" href="${esc(t.dos.url)}" target="_blank" rel="noopener noreferrer">${esc(t.dos.n)} <span class="bs-vh">(se abre en una pestaña nueva)</span></a>` : '';
  const rel = (f.rel || []).map((id) => FICHAS.find((x) => x.id === id)).filter(Boolean).map((x) => `<a href="#${x.id}" data-ir="${x.id}">${esc(x.titulo)}</a>`).join(' · ');
  const extra = [f.alt2 && enlace(f.alt2.url, f.alt2.n), f.interno && enlace(f.interno.url, f.interno.n)].filter(Boolean).join(' · ');
  return `<article class="bs-f${f.emergencia ? ' bs-em' : ''}" id="${f.id}" data-cat="${f.cat}">
<details${abierta ? ' open' : ''}><summary><span class="bs-cat">${esc(catT(f.cat))}</span><span class="bs-h">${esc(f.titulo)}</span><span class="bs-sit">${esc(f.situ)}</span></summary>
<div class="bs-body">
<p class="bs-est bs-${f.estado}">${ETQ[f.estado]} · revisada el ${REVISION}${CADUCADA ? ' · puede estar desactualizada' : ''}</p>
<p class="bs-tool"><strong>Herramienta:</strong> ${esc(t.n)} · ${t.of ? 'oficial' : 'no oficial'} · ${esc(t.plat)}</p>
<h3>Cómo se hace</h3><ol>${f.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
<h3>Ojo con esto</h3><ul>${f.ojo.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
<p><strong>Alternativa:</strong> ${esc(f.alt)}</p>
${f.nota ? `<p class="bs-nota">${esc(f.nota)}</p>` : ''}
<div class="bs-acc">${btnTool}${dos}<button type="button" class="bs-btn bs-sec" data-copiar="${f.id}">Copiar enlace a esta ficha</button></div>
${extra ? `<p class="bs-rel">${extra}</p>` : ''}
${rel ? `<p class="bs-rel"><strong>Relacionadas:</strong> ${rel}</p>` : ''}
${f.fuentes.length ? `<div class="bs-fu"><strong>Fuentes</strong><ul>${f.fuentes.map((s) => `<li>${enlace(s.u, s.t)} <em>${s.oficial ? 'oficial' : 'no oficial'}</em></li>`).join('')}</ul></div>` : '<div class="bs-fu"><strong>Fuentes</strong><p>Sin fuente oficial verificada todavía.</p></div>'}
</div></details></article>`;
}

export function iniciar(raiz) {
  const cats = [{ id: 'todas', t: 'Todas' }, ...CATEGORIAS];
  raiz.innerHTML = `
<div class="bs-sos" role="region" aria-label="Emergencias"><strong>Emergencia en Japón:</strong> policía <a href="tel:110">110</a> · bomberos y ambulancia <a href="tel:119">119</a> · Japan Visitor Hotline <a href="tel:+81-50-3816-2787">+81-50-3816-2787</a> (24 h, inglés, chino y coreano). <a href="#seguridad" data-ir="seguridad">Ver ficha completa</a></div>
<div class="bs-busq"><label for="bs-q">¿Qué necesitas resolver?</label><input id="bs-q" type="search" autocomplete="off" placeholder="Prueba: maleta, taxi, cajero, andén, sin datos"><p id="bs-n" class="bs-n" role="status" aria-live="polite"></p></div>
<div class="bs-chips" id="bs-chips" role="group" aria-label="Categorías">${cats.map((c, i) => `<button type="button" class="bs-chip${i === 0 ? ' on' : ''}${i > 6 ? ' bs-mas' : ''}" data-c="${c.id}" aria-pressed="${i === 0}">${esc(c.t)}</button>`).join('')}<button type="button" class="bs-chip bs-vermas" id="bs-vm" aria-expanded="false">Ver todas</button></div>
<div id="bs-l">${FICHAS.map((f) => ficha(f, false)).join('')}</div>
<div id="bs-vacio" class="bs-vacio" hidden><p><strong>No hemos encontrado nada con eso.</strong> Prueba con otra palabra o <button type="button" id="bs-limpiar">quita los filtros</button>.</p></div>`;
  let cat = 'todas';
  const q = raiz.querySelector('#bs-q'), n = raiz.querySelector('#bs-n'), vacio = raiz.querySelector('#bs-vacio');
  const hay = FICHAS.map((f) => ({ id: f.id, h: norm([f.titulo, f.situ, f.sin, catT(f.cat), f.tool.n].join(' ')) }));
  function filtrar() {
    const tk = norm(q.value).split(/\s+/).filter((w) => w && !PARADAS.includes(w));
    let vis = 0;
    FICHAS.forEach((f, i) => {
      const ok = (cat === 'todas' || f.cat === cat) && tk.every((t) => hay[i].h.includes(t));
      const el = raiz.querySelector('#' + f.id);
      el.hidden = !ok; if (ok) vis++;
    });
    vacio.hidden = vis > 0;
    n.textContent = vis === 1 ? '1 ficha' : vis + ' fichas';
  }
  q.addEventListener('input', filtrar);
  raiz.querySelector('#bs-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'bs-vm') { const o = raiz.querySelector('#bs-chips').classList.toggle('bs-abierto'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Ver menos' : 'Ver todas'; return; }
    cat = b.dataset.c;
    raiz.querySelectorAll('.bs-chip[data-c]').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    filtrar();
  });
  raiz.querySelector('#bs-limpiar').addEventListener('click', () => { q.value = ''; cat = 'todas'; raiz.querySelectorAll('.bs-chip[data-c]').forEach((x, i) => { x.classList.toggle('on', i === 0); x.setAttribute('aria-pressed', i === 0); }); filtrar(); q.focus(); });
  function ir(id, enfocar) {
    const el = raiz.querySelector('#' + id); if (!el) return;
    if (el.hidden) { q.value = ''; cat = 'todas'; raiz.querySelectorAll('.bs-chip[data-c]').forEach((x, i) => { x.classList.toggle('on', i === 0); x.setAttribute('aria-pressed', i === 0); }); filtrar(); }
    el.querySelector('details').open = true;
    el.scrollIntoView({ block: 'start' });
    if (enfocar) el.querySelector('summary').focus({ preventScroll: true });
  }
  raiz.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-ir]'); if (a) { e.preventDefault(); history.replaceState(null, '', '#' + a.dataset.ir); ir(a.dataset.ir, true); return; }
    const c = e.target.closest('[data-copiar]'); if (!c) return;
    const url = location.href.split('#')[0] + '#' + c.dataset.copiar;
    const txt = c.textContent;
    try {
      if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: 'Japón en el bolsillo', url }); return; }
      await navigator.clipboard.writeText(url); c.textContent = 'Enlace copiado';
    } catch (err) {
      const t = document.createElement('input'); t.value = url; document.body.appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} t.remove();
      c.textContent = ok ? 'Enlace copiado' : 'No se pudo copiar: ' + url;
    }
    setTimeout(() => { c.textContent = txt; }, 3000);
  });
  filtrar();
  if (location.hash.length > 1) ir(decodeURIComponent(location.hash.slice(1)), false);
  window.addEventListener('hashchange', () => ir(decodeURIComponent(location.hash.slice(1)), false));
}
