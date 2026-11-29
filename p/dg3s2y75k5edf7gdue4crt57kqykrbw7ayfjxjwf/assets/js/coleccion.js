/* Selecciones con criterio (piloto editorial, demo): dos colecciones, «Comer Japón» y «Barrios y aficiones».
   Base: PDF «Estrategia de contenido más allá del blog» (29/11/2026). Reglas: no se inventan lugares, visitas, precios,
   testimonios ni autores; una pieza solo se muestra con lo que consta en su fuente; todo está «pendiente» hasta que Japonal
   lo valide; guardar una idea no es una reserva y no se envía nada sin la solicitud confirmada. */
import { esc, href, $, $$, log } from './util.js';
import { ctx } from './ctx.js';

/* Estados editoriales (instrucción 6). Ninguna pieza de la demo pasa de «pendiente de comprobación». */
export const ESTADOS = {
  borrador: { t: 'Borrador', d: 'Encargo editorial: aún no hay recorrido ni selección comprobados.' },
  pendiente: { t: 'Pendiente de comprobación', d: 'Los datos tienen fuente y fecha, pero Japonal todavía no los ha revisado ni aprobado.' },
  revisado: { t: 'Revisado', d: 'Una persona identificada de Japonal ha comprobado los datos y el criterio.' },
  publicado: { t: 'Publicado', d: 'Revisado, con responsable y autorización de imágenes o testimonios.' },
};
/* Tipos de comprobación: cada modalidad se identifica. */
export const COMPROBACION = { documental: 'Revisión documental (web oficial)', visita: 'Visita de una persona de Japonal', conversacion: 'Conversación con el local' };

/* Modelo de una ficha de lugar y de un plan por afición (instrucción 2). Los campos sin comprobar quedan en null: no se rellenan. */
export const FICHAS = [{
  id: 'F-tempura-kondo', tipo: 'ficha', coleccion: 'comer-japon', slug: 'seleccion/comer-japon/tempura-kondo',
  titulo: 'Tempura Kondo', ciudad: 'Tokio', barrio: 'Ginza', ocasion: 'Comida a la que dedicar tiempo',
  estado: 'pendiente', comprobacion: 'documental', fuente: 'Web oficial del restaurante (tempura-kondo.com/en/)', fecha: '29/11/2026', responsable: null,
  relaciones: ['P-libros-cafe'],
  datos: [
    ['Menú de almuerzo', 'Desde 13.200 ¥, con 2 horas de servicio.'],
    ['Menú de cena', 'Desde 22.000 ¥, con 2 horas y 30 minutos.'],
    ['Impuestos', 'Incluidos, según la web del restaurante.'],
    ['Platos', 'No se presupone que ambos menús incluyan los mismos platos.'],
    ['Reservas', 'El teléfono atiende en japonés. Para visitantes internacionales, la web remite a su socio oficial My Concierge Japan. Comprobar condiciones y posibles cargos al reservar.'],
  ],
  sinComprobar: ['Qué pedir', 'Dieta y alergias', 'Accesibilidad', 'Otra elección cercana'],
  reverso: [['Lo que te va a gustar', 'Dedicar una parte del día a la comida.'], ['Lo que conviene saber', 'El tiempo de servicio condiciona la agenda.'], ['Cuándo elegiríamos otra cosa', 'Si buscas una pausa rápida.']],
  nota: 'Ejemplo documental, pendiente de selección por Japonal. Es una propuesta editorial a partir de las condiciones publicadas, no una reseña basada en una visita. Las tres frases del reverso son criterio editorial inferido: Japonal debe aprobarlas antes de firmarlas.',
}];
export const PLANES = [{
  id: 'P-libros-cafe', tipo: 'plan', coleccion: 'barrios-y-aficiones', slug: 'seleccion/barrios-y-aficiones/manana-entre-libros-y-cafe',
  titulo: 'Una mañana entre libros y café', ciudad: 'Tokio', barrio: null, ocasion: 'Disfrutar de un barrio con tiempo para curiosear',
  estado: 'borrador', comprobacion: null, fuente: 'Encargo editorial ilustrativo (PDF de estrategia)', fecha: '29/11/2026', responsable: null, relaciones: [],
  duracion: 'De dos a cuatro horas (objetivo del formato, no comprobado para este plan)',
  falta: ['Barrio y paradas', 'Recorrido revisado: distancias y tiempos', 'Una pausa gastronómica con ficha propia', 'Condición que importa: horario, ritmo o reserva', 'Qué queda fuera', 'Responsable y fecha de revisión'],
  nota: 'Encargo aún no validado: no describe un recorrido comprobado ni establecimientos seleccionados.',
}];
const OTROS_ENCARGOS = [['Cerámica que quieres llevarte a casa', 'Entender qué buscar y dedicar tiempo a elegir.'], ['Una tarde de arquitectura y diseño', 'Mirar la ciudad a través de edificios y espacios.'], ['Osaka más allá de la foto de Dotonbori', 'Conocer otro ambiente y sentarse a comer.']];

const COLECCIONES = {
  'comer-japon': { t: 'Comer Japón', lead: 'Una selección acotada para entender qué comida te apetece, cuánto espacio ocupa en el día y cómo encaja en tu viaje.', ante: 'Selecciones con criterio · Piloto' },
  'barrios-y-aficiones': { t: 'Barrios y aficiones', lead: 'Planes de dos a cuatro horas construidos alrededor de un deseo reconocible: pocas paradas próximas, una pausa gastronómica y una razón que las une.', ante: 'Selecciones con criterio · Piloto' },
};

const aviso = (t) => `<p class="aviso-demo" role="note"><strong>Vista de demostración.</strong> ${t}</p>`;
const chip = (e) => `<span class="estado estado-${e}" title="${esc(ESTADOS[e].d)}">${esc(ESTADOS[e].t)}</span>`;
const guardada = (id) => (ctx.ideas || []).some((i) => i.id === id);
const migas = (...p) => `<nav class="migas" aria-label="Migas de pan"><a href="${href()}">Inicio</a> › <a href="${href('viajar-a-japon/')}">Blog y guías</a>${p.map((x) => ` › ${x}`).join('')}</nav>`;

/* CTA contextual (instrucción 5): reutiliza las ideas guardadas, sin reserva ni envío. */
function cta(p) {
  const g = guardada(p.id);
  return `<div class="gfin"><h2>¿Te gustaría algo así en tu viaje?</h2>
    <p>Lo guardamos como idea. Si quieres, la compartirás con tu especialista al confirmar tu solicitud: él valora si encaja, qué servicio presta Japonal y si hay coste o disponibilidad. No es una reserva ni se envía nada ahora.</p>
    <div class="acciones"><button type="button" class="btn" data-incluir="${p.id}" aria-pressed="${g}">${g ? 'Añadido a tu viaje · Quitar' : 'Me gustaría incluir algo así en mi viaje'}</button><a class="btn sec2" href="${href('disenad-vuestro-viaje/')}">Seguir al configurador</a></div>
    <p id="inc-msg" class="peq suave" role="status" aria-live="polite">${g ? 'Idea guardada. Puedes decidir qué compartir en el configurador.' : ''}</p></div>`;
}
function ligarCta(p) {
  const b = $('[data-incluir]'); if (!b) return;
  b.addEventListener('click', () => {
    ctx.ideas = ctx.ideas || []; const i = ctx.ideas.findIndex((x) => x.id === p.id);
    if (i >= 0) { ctx.ideas.splice(i, 1); log('idea_removed', { id: p.id }); } else { ctx.ideas.push({ id: p.id, titulo: p.titulo + (p.barrio ? ` (${p.barrio}, ${p.ciudad})` : ` (${p.ciudad})`), slug: p.slug, compartir: true }); log('idea_saved', { id: p.id, origen: 'seleccion' }); }
    const g = guardada(p.id); b.textContent = g ? 'Añadido a tu viaje · Quitar' : 'Me gustaría incluir algo así en mi viaje'; b.setAttribute('aria-pressed', String(g));
    $('#inc-msg').textContent = g ? 'Idea guardada. Puedes decidir qué compartir en el configurador. No es una reserva.' : 'Idea quitada.';
  });
}

/* Tres miradas: «El reverso de la postal». */
const reverso = (f) => `<aside class="reverso" aria-labelledby="rev-t"><h2 id="rev-t">El reverso de la postal</h2><p class="peq suave">Una condición concreta que cambia la elección. Criterio editorial inferido, pendiente de aprobación de Japonal.</p><dl>${f.reverso.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></aside>`;

const tarjetaPieza = (p, extra = '') => `<li class="gt"><a class="gt-a" href="${href(p.slug + '/')}"><span class="gt-meta">${p.tipo === 'ficha' ? 'Ficha de lugar' : 'Plan por afición'} · ${esc(p.ciudad)}${p.barrio ? ' · ' + esc(p.barrio) : ''}</span><span class="gt-t">${esc(p.titulo)}</span><span class="gt-r">${esc(p.ocasion)}</span>${chip(p.estado)}</a>${extra}</li>`;
const hueco = (t, d) => `<li class="gt hueco"><div class="gt-a"><span class="gt-meta">Hueco reservado</span><span class="gt-t">${esc(t)}</span><span class="gt-r">${esc(d)}</span></div></li>`;

function vistaColeccion(id) {
  const c = COLECCIONES[id]; const comer = id === 'comer-japon';
  const piezas = comer ? FICHAS : PLANES;
  const cuerpo = comer
    ? `<h2>Fichas</h2><ul class="gl">${FICHAS.map((f) => tarjetaPieza(f)).join('')}${hueco('Ficha pendiente de selección por Japonal', 'Tokio. Un lugar elegido y comprobado por el equipo.')}${hueco('Ficha pendiente de selección por Japonal', 'Kioto u Osaka. Un lugar elegido y comprobado por el equipo.')}</ul>
      <p class="suave">El objetivo propuesto a 90 días es de 30 fichas, con material validado por Japonal; hoy solo existe la ficha documental de arriba. Los huecos se rellenan cuando haya un lugar, una fuente y una persona que lo revise, nunca antes.</p>
      <h2>Relacionado</h2><ul class="gl">${PLANES.map((p) => tarjetaPieza(p)).join('')}</ul>
      <p class="peq suave">Guías ya existentes para organizar las comidas: <a href="${href('l/comer-en-japon/')}">Comer en Japón, sin complicarte el viaje</a> · <a href="${href('l/donde-comer-en-tokio/')}">Dónde comer en Tokio</a>.</p>`
    : `<h2>Planes</h2><ul class="gl">${PLANES.map((p) => tarjetaPieza(p)).join('')}</ul>
      <h2>Otros encargos que aún no se han validado</h2><ul class="gl">${OTROS_ENCARGOS.map(([t, d]) => hueco(t, d)).join('')}</ul>
      <p class="suave">Son ejemplos del encargo, no recorridos comprobados ni establecimientos seleccionados. Un plan se publica con una intención, un recorrido revisado, una condición que importa, una fecha y una persona responsable.</p>
      <h2>Relacionado</h2><ul class="gl">${FICHAS.map((f) => tarjetaPieza(f)).join('')}</ul>
      <p class="peq suave">Guía existente para elegir zonas: <a href="${href('l/barrios-tokio/')}">Barrios de Tokio</a>.</p>`;
  const html = `<section class="sec"><div class="w" style="max-width:980px">${migas(`<span aria-current="page">${esc(c.t)}</span>`)}
    <p class="ante">${esc(c.ante)}</p><h1>${esc(c.t)}</h1><p class="lead">${esc(c.lead)}</p>
    ${aviso('Primera entrega del piloto: una colección pequeña que ya permite elegir. Ningún lugar ni plan ha sido revisado todavía por Japonal; cada pieza muestra su estado. Las cifras de volumen son objetivos propuestos, no un compromiso.')}
    ${cuerpo}
    <p class="peq" style="margin-top:20px"><a class="enlace" href="${href('asi-preparamos-tu-viaje/')}">Mira cómo daríamos forma a tu viaje</a> · <a class="enlace" href="${href('seleccion/inventario/')}">Inventario editorial de esta demo</a></p></div></section>`;
  return { titulo: `${c.t} | Japonal`, html };
}

function vistaFicha(f) {
  const html = `<section class="sec"><div class="w" style="max-width:820px">${migas(`<a href="${href('seleccion/comer-japon/')}">Comer Japón</a>`, `<span aria-current="page">${esc(f.titulo)}</span>`)}
    <p class="ante">Ficha de lugar · ${esc(f.barrio)}, ${esc(f.ciudad)}</p><h1>${esc(f.titulo)}</h1><p class="lead">${esc(f.ocasion)}.</p>
    <p>${chip(f.estado)}</p>
    ${aviso(esc(f.nota))}
    <h2>Datos comprobados</h2><dl class="datos">${f.datos.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    <p class="peq suave"><b>Sin comprobar, por eso no se muestran:</b> ${f.sinComprobar.map(esc).join(', ')}.</p>
    ${reverso(f)}
    <div class="gantes"><h2>Trazabilidad</h2><dl><dt>Tipo de comprobación</dt><dd>${esc(COMPROBACION[f.comprobacion])}. No es una visita.</dd><dt>Fuente</dt><dd>${esc(f.fuente)}, consultada el ${f.fecha}.</dd><dt>Revisor</dt><dd><strong>Pendiente de asignar por Japonal.</strong> La firma solo se añade tras su revisión y aprobación.</dd><dt>Estado</dt><dd>${esc(ESTADOS[f.estado].t)}: ${esc(ESTADOS[f.estado].d)}</dd></dl></div>
    <h2>Dónde encaja</h2><p class="suave">Esta ficha se conectará con un plan de barrio cuando Japonal lo valide. Por ahora está relacionada con el encargo «<a href="${href(PLANES[0].slug + '/')}">${esc(PLANES[0].titulo)}</a>», que sigue en borrador.</p>
    ${cta(f)}
    <p style="margin-top:24px"><a class="enlace" href="${href('seleccion/comer-japon/')}">Volver a Comer Japón</a></p></div></section>`;
  return { titulo: `${f.titulo}: ficha documental | Japonal`, html, post: () => ligarCta(f) };
}

function vistaPlan(p) {
  const html = `<section class="sec"><div class="w" style="max-width:820px">${migas(`<a href="${href('seleccion/barrios-y-aficiones/')}">Barrios y aficiones</a>`, `<span aria-current="page">${esc(p.titulo)}</span>`)}
    <p class="ante">Plan por afición · ${esc(p.ciudad)}</p><h1>${esc(p.titulo)}</h1><p class="lead">${esc(p.ocasion)}.</p>
    <p>${chip(p.estado)}</p>
    ${aviso(esc(p.nota))}
    <div class="gantes"><h2>Qué es este plan</h2><dl><dt>Duración</dt><dd>${esc(p.duracion)}</dd><dt>Ciudad</dt><dd>${esc(p.ciudad)}. El barrio se fija cuando Japonal lo elija.</dd></dl></div>
    <h2>Lo que falta para publicarlo</h2><ul class="falta">${p.falta.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="suave">Mientras tanto no se enseña ninguna parada, horario ni precio: no hay material comprobado. Esta página existe para que se vea la forma del plan y qué debe tener antes de publicarse.</p>
    <p class="peq suave">Fuente del encargo: ${esc(p.fuente)}. Responsable: <strong>pendiente de asignar por Japonal</strong>.</p>
    ${cta(p)}
    <p style="margin-top:24px"><a class="enlace" href="${href('seleccion/barrios-y-aficiones/')}">Volver a Barrios y aficiones</a></p></div></section>`;
  return { titulo: `${p.titulo}: encargo en borrador | Japonal`, html, post: () => ligarCta(p) };
}

/* Inventario revisable (instrucción 8). Qué existe, qué se conserva, qué se amplía y qué falta. */
function vistaInventario() {
  const filas = [
    ['Guías de comida existentes (8 piezas en la familia «Comer en Japón»)', 'Se conservan con su URL', 'Se amplían: enlazar a las selecciones', 'Fichas de establecimientos verificadas'],
    ['Artículo de Osaka con restaurantes reales (fechado el 19/11/2024)', 'Se conserva', 'Revisar fecha y datos antes de reutilizarlo', 'Revisión de Japonal'],
    ['Guía de diez barrios de Tokio con mapa', 'Se conserva', 'Base de «Barrios y aficiones»', 'Planes con paradas comprobadas'],
    ['Catálogo de experiencias', 'Se conserva', 'Segunda fase: dossiers de experiencia', 'Proveedores comprobables'],
    ['Guardar, retirar y elegir qué compartir', 'Se conserva sin cambios', 'Se reutiliza en el CTA contextual', '-'],
    ['Muestra interactiva y «Revisa la ruta que tienes en mente»', 'Se conservan', 'Se enlazan desde las colecciones', '-'],
    ['Kit privado (guía de unas 200 páginas, Maps con más de 500 lugares)', 'No auditado', 'Solo con permiso de Japonal', 'Permiso y revisión'],
  ];
  const html = `<section class="sec"><div class="w" style="max-width:980px">${migas(`<span aria-current="page">Inventario editorial</span>`)}
    <p class="ante">Selecciones con criterio · Piloto</p><h1>Inventario editorial de esta demo</h1><p class="lead">Qué existe, qué se conserva, qué se amplía y qué falta. El plan del blog (tres actualizaciones y dos artículos nuevos condicionados por semana) se mantiene aparte.</p>
    ${aviso('Esta página es interna de la demo: no forma parte de la web de Japonal.')}
    <div class="tabla-sc"><table class="inv"><thead><tr><th scope="col">Pieza</th><th scope="col">Decisión</th><th scope="col">Uso en el piloto</th><th scope="col">Falta</th></tr></thead><tbody>${filas.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h2>Piezas de la primera entrega</h2><ul class="falta"><li>1 ficha documental (Tempura Kondo): <strong>pendiente de comprobación</strong>; fuente oficial, 29/11/2026; sin revisor.</li><li>1 plan (Una mañana entre libros y café): <strong>borrador</strong>; sin recorrido ni paradas.</li><li>2 huecos de ficha y 3 encargos de plan: reservados, sin contenido.</li></ul>
    <h2>Lo que necesita una decisión de Japonal</h2><ul class="falta"><li>Tres fichas reales (Tokio, Kioto, Osaka), cada una con lugar, fuente, fecha y quién la revisa.</li><li>Un plan con barrio, paradas y recorrido comprobado, y quién firma.</li><li>Aprobar o cambiar las tres frases del «reverso de la postal» de Tempura Kondo.</li><li>Permiso para auditar el Kit privado.</li><li>Autorización de imágenes o testimonios, si se usan.</li><li>Dedicación y presupuesto, que se acuerdan por separado.</li></ul>
    <h2>Estados editoriales</h2><dl class="datos">${Object.entries(ESTADOS).map(([k, v]) => `<dt>${chip(k)}</dt><dd>${esc(v.d)}</dd>`).join('')}</dl>
    <h2>Cambios de URL</h2><p class="suave">Ninguno. Las URLs actuales de Japonal no cambian; las selecciones son páginas nuevas de esta demo.</p>
    <h2>Mantenimiento propuesto</h2><p class="suave">Revisión mensual de fichas destacadas y antes de incorporarlas a un presupuesto; revisión completa trimestral y adicional cuando se anuncie un cambio. La fecha solo cambia tras una revisión real.</p>
    <h2>Pruebas pendientes</h2><p class="suave">Prueba con cinco viajeros potenciales y comprobación en móvil real. Los problemas que impidan elegir se resuelven antes de ampliar. Cinco personas sirven para descubrir problemas, no para proyectar una tasa de conversión.</p>
    <p style="margin-top:24px"><a class="enlace" href="${href('seleccion/comer-japon/')}">Volver a Comer Japón</a></p></div></section>`;
  return { titulo: 'Inventario editorial | Japonal', html };
}

export function vistaSeleccion(p) {
  if (p === 'seleccion/inventario') return vistaInventario();
  const m = p.match(/^seleccion\/(comer-japon|barrios-y-aficiones)$/); if (m) return vistaColeccion(m[1]);
  const f = FICHAS.find((x) => x.slug === p); if (f) return vistaFicha(f);
  const pl = PLANES.find((x) => x.slug === p); if (pl) return vistaPlan(pl);
  return null;
}
