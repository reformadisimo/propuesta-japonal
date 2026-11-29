/* Los signos japoneses (carteles y frases de «Japonés y costumbres» y las frases de la home) aparecen con un «pum» al llegar a la pantalla. */
const SEL = '[lang="ja"]';
const vale = (el) => !el.closest('dialog, .hs, header, nav, .jp-pre') && getComputedStyle(el).display !== 'inline';
/* Con «Reducir movimiento» activado en el dispositivo no se anima; con ?mov=1 en la dirección se fuerza la animación para enseñar la demo. */
try { if (/[?&]mov=1/.test(location.search)) sessionStorage.setItem('jp-mov', '1'); if (/[?&]mov=0/.test(location.search)) sessionStorage.removeItem('jp-mov'); if (sessionStorage.getItem('jp-mov')) document.documentElement.classList.add('mov'); } catch (_) { /* sin almacenamiento */ }
const quieto = () => !document.documentElement.classList.contains('mov') && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !quieto()) {
  let lote = 0; let t = 0;
  const io = new IntersectionObserver((es) => {
    const vis = es.filter((e) => e.isIntersecting);
    vis.forEach((e, i) => { const el = e.target; io.unobserve(el); el.style.setProperty('--jp-d', `${Math.min(i, 8) * 320}ms`); el.classList.add('jp-on'); });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.2 });
  const marcar = (raiz) => {
    const l = raiz.matches && raiz.matches(SEL) ? [raiz] : []; raiz.querySelectorAll && l.push(...raiz.querySelectorAll(SEL));
    l.forEach((el) => { if (el.dataset.jp || !vale(el)) return; el.dataset.jp = '1'; el.classList.add('jp-pre'); io.observe(el); });
  };
  const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && marcar(n))));
  const arrancar = () => { marcar(document.body); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.body) arrancar(); else document.addEventListener('DOMContentLoaded', arrancar);
}
