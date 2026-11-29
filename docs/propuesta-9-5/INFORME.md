# Propuesta privada, rediseño 9,5 (29-nov)

Archivo cambiado: `p/<id>/propuesta/index.html` (generado desde `antes/index.original.html`). Nuevas: `assets/propuesta/muestra-*.webp` (7 capturas de la demo, 800x500). Evidencias: `antes/` y `despues/` (capturas a 1440, 1024, 768, 390 y 320 px, más 390 al 200 % y panel Aa).

## Qué cambia
- Lectura inicial en seis capítulos (Japonal, Muestras, Oportunidad, Cómo trabajaríamos, Casiopea 360, Hablemos). Todo el material anterior sigue en desplegables cerrados dentro de cada capítulo, con sus ids originales.
- Portada, visión antes/durante/después, seis plataformas con su estado real, galería de seis muestras con capas de enlace a las demos existentes, diagnóstico con escenario visible y editable, plan de 90 días, quién, cierre con contacto.
- «Aa · Ajustes de lectura»: 100/125/150/175/200 %, A−/A+, restablecer, lectura cómoda; clave `japonal.propuesta.reading.v1`; teclado y Escape; sin bloquear el zoom.
- Textos corregidos según el PDF (títulos de universo, coherencia y alternativa; fila Kumano retirada; seguro; «no usa cookies» matizado: solo guarda la preferencia Aa y el retorno).
- Arreglo estructural: un `</div>` sobrante en la sección original de la cuota dejaba el `.w` sin cerrar.

## Medido
- Palabras visibles en la lectura inicial: 1.253 (objetivo 1.200–1.600). Antes: 4.632.
- ids: 0 perdidos de 79 originales (52 nuevos). Enlaces: 0 perdidos de 83. Desplegables: 22 originales, 35 ahora.
- Reflujo sin desbordamiento horizontal: 1440, 1024, 768, 390 y 320 px x 5 niveles de texto (25 combinaciones): 25/25.
- Escenario: 0 % = 1.988; 50 % = 13.621; 100 % = 25.254. Reset a 50 %.
- 17 anclas profundas (incluida #marca, bloque añadido por otro chat el mismo día y conservado dentro del capítulo 3; #grafico, #competencia, #mercado, #cuota, #muestra-kumano, #contenido, #ayudas, #alternativa, #frentes, #d90, #preguntas, #coherencia, #universo, #a-la-carta, #movil, #captacion): abren sus desplegables y quedan bajo la cabecera.
- axe-core (WCAG 2 A/AA, 2.1 AA, 2.2 AA) con todo abierto: 0 violaciones a 1440, 390, 390 al 200 % y 1024 al 150 %. Es una prueba automática; no es certificación ni sustituye la revisión manual.
- 0 errores de JS.

## Pendiente (no hecho por mí)
- Prueba de comprensión con tres personas (30 s y 3 min): la hace Ig.
- Contraste revisado solo con axe; falta repaso manual y con lector de pantalla real.
- Con texto al 175 y 200 % la cabecera deja de ser fija a propósito (para no tapar contenido).
- No se ha publicado nada en producción; la demo sigue noindex.
- Gráfico de 26 meses: se redibuja al abrir su desplegable; probado que abre sin errores, no se ha comparado píxel a píxel con el original.
