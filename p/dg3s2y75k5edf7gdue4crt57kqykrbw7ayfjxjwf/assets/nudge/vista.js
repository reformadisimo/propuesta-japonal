/* Dibujo de la tarjeta. Una sola función, la usan el motor y el catálogo de diseños. Sin lógica de activación. */
import { FAMILIAS } from './config.js';

const I = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
export const ICONOS = {
  brujula: I('<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/>'),
  moneda: I('<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5 12 12l3.5-4.5M12 12v5M9 13.2h6M9 15.6h6"/>'),
  calendario: I('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><circle cx="12" cy="15" r="1.7"/>'),
  mapa: I('<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
  tren: I('<rect x="5" y="3.5" width="14" height="13" rx="3.5"/><path d="M5 11h14M8.5 20l1.8-3.5M15.5 20l-1.8-3.5"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>'),
  ruta: I('<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16"/>'),
};
const FLECHA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CRUZ = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 15 6-6 6 6"/></svg>';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* variante: 'tarjeta' (por defecto) o 'barra' (una línea que se expande al pulsar; para móviles pequeños) */
export function dibujarTarjeta(m, { href1 = '#', href2 = '#', variante = 'tarjeta', abierta = false } = {}) {
  const f = FAMILIAS[m.familia];
  const barra = variante === 'barra';
  return `<aside class="nj ${barra ? 'nj-barra' : ''} ${barra && abierta ? 'nj-abierta' : ''}" role="region" aria-label="Una ayuda para decidir" data-nj="${esc(m.id)}" data-fam="${m.familia}">
  <span class="nj-onda" aria-hidden="true"></span>
  <button type="button" class="nj-x" data-nj-cerrar aria-label="Cerrar esta ayuda">${CRUZ}</button>
  <div class="nj-cab"><span class="nj-ico" aria-hidden="true">${ICONOS[f.icono]}</span><p class="nj-eye">Una ayuda para decidir<span> · ${esc(f.etiqueta)}</span></p></div>
  <h2 class="nj-t">${esc(m.titulo)}</h2>
  ${barra ? `<button type="button" class="nj-abrir" data-nj-abrir aria-expanded="${abierta ? 'true' : 'false'}"><span class="nj-sr">Ver la ayuda completa</span>${CHEV}</button>` : ''}
  <div class="nj-cuerpo">
    <p class="nj-p">${esc(m.texto)}</p>
    <div class="nj-acc">
      <a class="nj-cta" href="${esc(href1)}" data-nj-cta="1">${esc(m.cta)}${FLECHA}</a>
      <button type="button" class="nj-no" data-nj-cerrar>Ahora no</button>
    </div>
    ${m.cta2 ? `<a class="nj-cta2" href="${esc(href2)}" data-nj-cta="2">${esc(m.cta2)}</a>` : ''}
  </div>
</aside>`;
}
