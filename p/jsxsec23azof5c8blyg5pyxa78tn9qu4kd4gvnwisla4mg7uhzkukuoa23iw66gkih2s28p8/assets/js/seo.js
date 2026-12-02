/* Metadatos por ruta: descripcion, canonical, Open Graph y datos estructurados.
   La demo sigue en noindex; en el sitio real solo hay que cambiar ORIGEN. */
const ORIGEN = 'https://www.japonal.com';
const poner = (sel, crear, attrs) => { let e = document.head.querySelector(sel); if (!e) { e = document.createElement(crear); document.head.appendChild(e); } Object.keys(attrs).forEach((k) => e.setAttribute(k, attrs[k])); return e; };
const limpiar = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const recorta = (t, n = 155) => { t = limpiar(t); if (t.length <= n) return t; const c = t.slice(0, n - 1); return c.slice(0, c.lastIndexOf(' ')) + '…'; };
export function aplicarSeo(raiz, titulo, ruta) {
  try {
    const h1 = raiz.querySelector('h1');
    const lead = raiz.querySelector('.lead') || raiz.querySelector('p:not(.ante):not(.nota)');
    let base = lead ? limpiar(lead.textContent) : (h1 ? limpiar(h1.textContent) : titulo);
    if (/^Página \d+ de \d+/.test(base)) base = 'Cuaderno de viaje de Japonal: guías, rutas, comida y consejos prácticos para preparar tu viaje a Japón con calma.';
    if (base.length < 110) { for (const p of raiz.querySelectorAll('main p, p')) { const t = limpiar(p.textContent); if (t.length > 40 && !base.includes(t)) { base += ' ' + t; if (base.length >= 110) break; } } }
    const desc = recorta(base);
    const url = ORIGEN + '/' + String(ruta || '').replace(/^\/+|\/+$/g, '') + (ruta ? '/' : '');
    const foto = raiz.querySelector('img[src*="/img/"]');
    const img = foto ? new URL(foto.getAttribute('src'), location.href).href : '';
    poner('meta[name="description"]', 'meta', { name: 'description', content: desc });
    poner('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    const og = { 'og:type': /^(l|articulo)\//.test(ruta) ? 'article' : 'website', 'og:site_name': 'Japonal', 'og:locale': 'es_ES', 'og:title': titulo, 'og:description': desc, 'og:url': url };
    if (img) og['og:image'] = img;
    Object.keys(og).forEach((k) => poner(`meta[property="${k}"]`, 'meta', { property: k, content: og[k] }));
    poner('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: img ? 'summary_large_image' : 'summary' });
    const g = [{ '@type': 'TravelAgency', name: 'Japonal', url: ORIGEN, areaServed: 'ES', knowsLanguage: 'es' }];
    const migas = [...raiz.querySelectorAll('.migas a, .migas [aria-current]')];
    if (migas.length > 1) g.push({ '@type': 'BreadcrumbList', itemListElement: migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: limpiar(m.textContent), ...(m.getAttribute('href') ? { item: new URL(m.getAttribute('href'), ORIGEN + '/').href.replace(location.origin, ORIGEN) } : {}) })) });
    if (/^(l|articulo)\//.test(ruta) && h1) g.push({ '@type': 'Article', headline: limpiar(h1.textContent), description: desc, mainEntityOfPage: url, author: { '@type': 'Organization', name: 'Japonal' }, publisher: { '@type': 'Organization', name: 'Japonal' }, ...(img ? { image: img } : {}) });
    poner('script#ld-japonal', 'script', { id: 'ld-japonal', type: 'application/ld+json' }).textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': g });
  } catch (e) { /* nunca romper la pagina por los metadatos */ }
}
