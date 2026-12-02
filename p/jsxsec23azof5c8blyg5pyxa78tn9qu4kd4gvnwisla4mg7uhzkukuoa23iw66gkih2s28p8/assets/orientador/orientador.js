/* Motor del orientador de traslado. Sin dependencias, sin almacenamiento, sin datos personales ni analítica. */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const refs = (fs) => fs.map((f) => `<a class="or-ref" href="#fuente-${f}" aria-label="Fuente ${f.slice(1)}">${f.slice(1)}</a>`).join('');

import { gracia } from './gracia.js';
export function iniciar(D, raiz, base) {
  const resp = {};
  raiz.innerHTML = `
  <p class="or-intro">${esc(D.intro)}</p>
  <form class="or-form" aria-describedby="or-estado" onsubmit="return false">
    ${D.preguntas.map((p) => `<fieldset class="or-p"><legend>${esc(p.t)}</legend><div class="or-ops">${p.ops.map(([v, t]) => `<label class="or-op"><input type="radio" name="${p.id}" value="${v}"><span>${esc(t)}</span></label>`).join('')}</div></fieldset>`).join('')}
  </form>
  <p id="or-estado" class="or-estado" role="status" aria-live="polite"></p>
  <div id="or-res"></div>`;
  const res = raiz.querySelector('#or-res'), est = raiz.querySelector('#or-estado');

  function calcular() {
    const PRE = { zona: 'z', eq: 'e', prio: 'p' };
    const claves = D.preguntas.map((p) => `${p.k || PRE[p.id] || p.id}:${resp[p.id]}`);
    return Object.keys(D.opciones).map((id) => {
      let total = 0; const motivos = [];
      for (const c of claves) { const x = D.puntos[id][c]; if (x) { total += x[0]; motivos.push({ peso: x[0], t: x[1], f: x[2] }); } }
      return { id, total, motivos };
    }).sort((a, b) => b.total - a.total || (D.orden ? D.orden.indexOf(a.id) - D.orden.indexOf(b.id) : 0));
  }
  function tarjeta(r, i, nose) {
    const o = D.opciones[r.id];
    const pos = r.motivos.filter((m) => m.peso > 0), neg = r.motivos.filter((m) => m.peso < 0);
    return `<article class="or-card ${i === 0 && !nose ? 'or-top' : ''}">
      <p class="or-etq">${nose ? 'Opción' : i === 0 ? ((D.etq || {}).top || 'Mira esta primero') : ((D.etq || {}).alt || 'Alternativa')}</p>
      <h3>${esc(o.n)}</h3>
      <p class="or-r">${esc(o.r)} ${refs(o.f)}</p>
      ${pos.length ? `<ul class="or-si">${pos.map((m) => `<li>${esc(m.t)} ${refs(m.f)}</li>`).join('')}</ul>` : ''}
      ${neg.length ? `<ul class="or-no">${neg.map((m) => `<li>${esc(m.t)} ${refs(m.f)}</li>`).join('')}</ul>` : ''}
      ${o.coste ? `<p class="or-coste"><b>Coste, en relación con las demás:</b> ${esc(o.coste)} ${refs(o.cf)}</p>` : ''}
    </article>`;
  }
  function pintar() {
    const completo = D.preguntas.every((p) => resp[p.id]);
    if (!completo) {
      const f = D.preguntas.filter((p) => !resp[p.id]).length;
      est.textContent = f === D.preguntas.length ? '' : `Te falta${f > 1 ? 'n' : ''} ${f} pregunta${f > 1 ? 's' : ''}.`;
      res.innerHTML = ''; return;
    }
    const nose = !D.sinNose && resp.zona === 'nose';
    let lista = calcular();
    const mostrar = nose ? lista.filter((r) => !(D.sinZona || ['taxi']).includes(r.id)).slice(0, 4) : lista.filter((r) => r.total > 0 || r.id === lista[0].id).slice(0, 3);
    est.textContent = nose ? 'Sin saber la zona, no podemos recomendar una sola opción.' : `Te recomendamos mirar ${mostrar.length === 1 ? ((D.unidad || {}).una || 'esta opción') : ((D.unidad || {}).det || 'estas') + ' ' + mostrar.length + ' ' + ((D.unidad || {}).varias || 'opciones')}.`;
    res.innerHTML = `${nose ? `<aside class="or-aviso"><b>Antes de elegir traslado, elige la zona.</b> Cada tren y autobús llega bien a unos barrios y mal a otros. <a href="${base}${D.zonaGuia.r}">${esc(D.zonaGuia.t)}</a></aside>` : ''}
    <div class="or-cards">${mostrar.map((r, i) => tarjeta(r, i, nose)).join('')}</div>
    <aside class="or-aviso or-nota">${D.nota ? D.nota : '<b>Qué no te decimos aquí:</b> el precio actual y los horarios. Las páginas oficiales consultadas el 29/11/2026 no dan tarifas completas y las cifras de otras webs no coinciden entre sí. Comprueba la tarifa y la hora en la web de la empresa antes de decidir.'}${D.avisoExtra ? ' ' + esc(D.avisoExtra) : ''}</aside>
    <p class="or-cierre">${(D.botones || [{ t: D.guia.t, r: D.guia.r }, { t: 'Encajarlo en mi ruta', r: 'encuentra-tu-ruta/', sec: 1 }]).map((b) => `<a class="or-btn${b.sec ? ' or-sec' : ''}" href="${base}${b.r}">${esc(b.t)}</a>`).join(' ')}</p>`;
  }
  raiz.addEventListener('change', (e) => { if (e.target.name) { resp[e.target.name] = e.target.value; pintar(); } });
  gracia(raiz);
  /* fuentes */
  const FUENTES = D.fuentes; const usadas = Object.keys(FUENTES);
  raiz.insertAdjacentHTML('afterend', `<section class="or-fuentes" aria-labelledby="or-ft"><h2 id="or-ft">Fuentes y fecha de comprobación</h2><p>Consultadas el 29/11/2026. ${esc(D.oficiales)}; el resto son referencias no oficiales y se indican así.</p><ol>${usadas.map((k) => `<li id="fuente-${k}"><span class="or-n">${k.slice(1)}</span><div><a href="${FUENTES[k].u}">${esc(FUENTES[k].t)}</a><p>${esc(FUENTES[k].n)}</p></div></li>`).join('')}</ol></section>`);
}
