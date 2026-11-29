# Japonal demo: checklist vivo de pendientes (29-nov-2026)

Regla de Ig: todo lo que envía se apunta aquí. Cuando pregunte qué falta, se lista desde este archivo.

## A. Descubre Japón (plan maestro, 10 experiencias en una URL)
- [x] Lote A: base, hub, buscador, filtros, Mi Japón por descubrir
- [x] 01 Un día en Japón (borrador, revisar)
- [x] 02 Casa japonesa (borrador, revisar)
- [x] 03 Supermercado (borrador, revisar)
- [~] 05 Templo y santuario, 06 Veinte objetos, 10 Festivales (lote C, código escrito, en pruebas; sin fechas de año concreto)
- [~] 04 Máquinas (lote D, hecho, pendiente revisión)
- [~] 08 Aficiones (lote D, hecho, pendiente revisión de lugares)
- [~] 07 Doce meses (lote E, hecho, pendiente revisión)
- [~] 09 ¿Sabrías reaccionar? (lote E, hecho con fuentes oficiales revisadas el 29-nov; falta revisión editorial y comprobar teléfonos vigentes)
- [~] Lote F: bloque en la home (hecho), entrada del asistente (hecha), QA básico (hecho), documento de entrega docs/ENTREGA-DESCUBRE-JAPON.md (hecho). Falta: meta description por vista, eventos reales, pruebas en móvil real, accesibilidad con lector de pantalla
- [ ] Revisión editorial, fuentes y derechos de fotos de todas (hoy: borrador, sin fotos)

## B. Auditoría Sitemap 224 URLs y rediseño visual (PDF 29-nov, P0)
- [x] Recuperar «Experiencias» como entrada principal del menú, con hub y fichas (hecho 29-nov: `js/experiencias.js`, hub + 10 fichas + parques; resúmenes de una frase de la web real, sin precios; la portada ya enlaza a tres fichas y al hub; falta: desarrollar cada ficha con contenido propio revisado, fotos con derechos, y que las fichas de ruta enlacen a las experiencias)
- [x] Los diez parques temáticos en su página propia (hecho 29-nov, js/experiencias.js) (/experiencias-japon/parques-atracciones-tematicos/), comparables
- [ ] Conservar los 159 artículos /l/ y 65 recursos (URL, contenido, enlaces, metadatos); matriz de 224 URLs y equivalencia
- [x] Menú: Viajes | Experiencias | Guías y blog | Descubre Japón | Cómo trabajamos | Opiniones | Conócenos | Diseña tu viaje (hecho; comprobar menú móvil con la red real de pestañas)
- [ ] Rediseño con más imagen y ritmo (sin postal ni colores estridentes), 7 mockups del PDF
- [ ] Móvil: ninguna entrada se pierde, búsqueda única, sin saturar barras fijas
- [ ] Hub Experiencias con filtros solo con datos verificados
- [ ] Guías: no confundir «60 guías» de la demo con los 159 reales; filtros, búsqueda, miniaturas

## B2. Reestructuración de artículos (idea de Ig, 29-nov, 14:21)
- [ ] Hay artículos del blog (Ig dice 59 de los 159) que no traen visitas: plantearlos como reestructuración, no borrado (fusionar, ampliar o redirigir los que compiten entre sí; mantener URL salvo fusión con redirección 301)
- [ ] Antes de decidir, mirar Analytics y Search Console de Japonal (hoy no hay acceso: pedirlo a Japonal); sin esos datos solo se puede proponer, no decidir
- [ ] En la propuesta: ofrecerlo como servicio de subir visitas de esos artículos, tras análisis previo
- [ ] Aclarar con Ig la cifra: ¿59 de los 159, o 159 en total? (el sitemap da 159 artículos /l/)

## B3. Nuevos PDFs (29-nov, 14:25, «esto para luego»)
- [ ] Apartado «¿Viajar por tu cuenta o con Japonal?» (PDF «Nuevo apartado Viajar por libre vs Japonal»): URL sugerida /viajar-a-japon/por-libre-o-con-japonal/ (comprobar que no exista), 6 bloques (hero, coste real, comparador de dos columnas con importes que mete el viajero, lo que aporta Japonal, cómo trabajamos, FAQ y CTA), enlazado desde el menú, presupuesto, itinerarios, configurador y «Cómo trabajamos». Reglas: nada de «más barato», «ahorras X %», tarifas exclusivas ni cifras inventadas; demo privada
- [ ] Lote 1 de cinco guías interactivas (PDF «Lote 1 cinco guías interactivas, prompt maestro»): E18 dónde alojarse en Tokio, E19 dónde comer en Tokio, E20 viajar con niños, E43 aeropuerto Narita a Tokio, E44 aeropuerto Haneda a Tokio; todo BORRADOR; enlace del configurador /disenad-vuestro-viaje/ NO abría el 29-nov: no incrustarlo, usar contacto o el enlace real que dé Japonal; sin datos inventados (precios, horarios, distancias); fuentes oficiales y fecha de revisión; 3 a 5 enlaces a guías relacionadas

## C. Otros pedidos de Ig
- [ ] AVISO del chat de popups (commit af29482): app.html lleva 2 líneas suyas (assets/nudge/nudge.css y nudge.js): CONSERVARLAS si se reescribe app.html; no cambiar history.pushState; avisarles si se renombra una de estas rutas: l/donde-alojarse-en-tokio, l/barrios-tokio, l/aeropuerto-narita-a-tokio, l/aeropuerto-haneda-a-tokio, viajar-a-japon/cual-es-el-precio-de-un-viaje-a-japon, asi-preparamos-tu-viaje, encuentra-tu-ruta, como-moverte-por-japon. Ver con ?nudge=ya; catálogo en /popups/.
- [ ] Incluir las experiencias de Descubre Japón en el CRM y en los correos de seguimiento (decir al otro chat)
- [ ] Voz en iPhone real: confirmar MP3 móvil (ElevenLabs después de la propuesta)
- [ ] Página «Japón en datos» y página del dinero (efectivo, cajeros, propinas)
- [ ] Revisión por hablante nativo del japonés
- [ ] Pruebas en móvil real
- [ ] Vídeo de la home: sustituir música provisional por pista con licencia, añadir voz y material propio de Japonal cuando lo aprueben (el vídeo está en assets/video; no publicar en redes hasta la aprobación)
- [ ] Documentación al proyecto de Claude
- [ ] Auditoría UX completa
- [ ] Texto real de las guías nuevas (E18-E20, E43, E44 primero) si Ig lo pide
- [ ] Confirmar despliegues READY en Vercel de los últimos commits

## D. PDFs subidos que NO consta que estén aplicados (comprobar uno a uno)
Revisados (29-nov, 14:45):
- [x] 1. Muestra interactiva viaje (prompt, 19 págs; el PDF está subido dos veces, idéntico) y Cierre 9,5: APLICADOS en la demo (`js/muestra.js`, ruta `asi-preparamos-tu-viaje/`, commits 549baa1, 174dcfa, 3f3667e). Falta solo comprobar punto por punto el texto del cierre 9,5 (27 págs) contra muestra.js.
- [x] 2. Remate final 8,8 a 9,5 (13 págs, cinco mejoras): APLICADO según el código (textos literales de la comparación, «Ver el reparto día a día», «Preparar mi viaje con Japonal», validación con sample_id y propiedades propias en `muestra-estado.js`, anclas #mu-decisiones y #hazlo-tuyo; no queda promoción central, solo enlace de cabecera y panel). SIN comprobar todavía en navegador las pruebas R01 a R08 del PDF (320/390/768/1440 px, 200 % de texto, teclado, almacenamiento inválido): pasarlas en la auditoría UX.
- [x] 3. Elementos globales UX (24 págs, 21 elementos, Q01-Q12): APLICADO (commits b20f69f, 1c494eb, 55f68ec; evidencias en el doc del proyecto `claude/Casiopea-Japonal-elementos-globales-UX-evidencias-29-nov.md`, con Q01-Q12 probadas con Playwright). Pendiente de ese PDF: confirmar con Japonal un WhatsApp y la asistencia en viaje; probar teclado virtual y lector de pantalla en móvil físico; ANTHROPIC_API_KEY en el proyecto de Vercel para que el chat responda; /p/<hash>/api/chat sin probar en producción.
- [x] 4. Redes sociales propuesta (28 págs + zip de recursos): APLICADO (commits 73dcfa7, 6102cf1; `js/redes.js`, `js/redes-datos.js`, ruta `redes/` con Instagram, Facebook, LinkedIn y Pinterest; evidencias R01-R12 en el doc del proyecto `claude/Casiopea-Japonal-redes-propuesta-evidencias-29-nov.md`). Pendiente: verificar cuentas reales (R01) y permisos de fotos con Japonal (R10; originales de baja resolución), textos de I10 y opciones de la pegatina, lector de pantalla y zoom real, comprobar en producción. Fase 2 A Corea y Chinalia.
- [x] 5. Configurador mejoras (21 págs, A01-A11, contrato japonal.lead.v1): APLICADO en `js/form.js` (commit 89e968d: cuatro secciones con subpasos, fechas exactas/mes/temporada/por decidir, duración y vuelos antes del presupuesto, «Prefiero que me orientéis», alternativas curadas, recibo simulado en modo demo; 4005245 foco y 44 px). Comprobado solo por búsqueda de frases clave en el código: faltan por pasar A01-A11 uno a uno en navegador (rama de vuelos comprados, atrás sin pérdidas, validaciones). Sigue pendiente lo que el propio PDF dice: producción real (CRM, correo) NO existe; es demo sin envíos. El campo `source.utm` sigue en null (ver redes R11).
- [~] 6. Japonés y costumbres, correcciones (6 págs): P0 APLICADO y comprobado contra los datos (S29 con ro/es/donde correctos; S05, S10 y S28 con `terminos` equivalentes/relacionados; los seis textos de COSTUMBRES C01, C03, C06, C08, C09 y C12 idénticos al PDF; 40 señales y 12 costumbres) y las 15 esenciales plegables («Ver las 15 esenciales»). HECHO (Ig, 29-nov: «coge de ArtGrid y si no, tipográficas»): los clips de ArtGrid/Artlist que hay son panorámicas de ciudad, sin carteles legibles, así que las ocho fichas (S02, S07, S10, S20, S30, S31, S38, S39) llevan escena tipográfica «Ejemplo ilustrativo» con dónde mirar y qué hacer (`CONTEXTO` y `escenaTipo` en js/japones.js); queda pendiente sustituir por foto real propia o autorizada cuando exista. SIN HACER: prueba 07 «Repetir» (posible cruce de fichas, sin reproducir), pruebas en móvil real y revisión por hablante nativo.
- [x] 7. Revisión del primer boceto (15 págs, 5 prioridades): APLICADO (commit bdb2e80). Comprobado hoy en navegador: la variante Alpes muestra Kanazawa y Takayama y NO Hakone ni Nara; la base sí tiene Hakone y Nara, con título y h1 distintos. En el código: configurador compacto («Empecemos por tu viaje», «Opciones de demostración» en form.js), «Tu Kit Japonal», «Guías de Japón» como hub y calculadora de yenes (17.000 ¥ de ejemplo). Sin comprobar: pruebas V01-V06 completas (precio de referencia, CTA y solicitud con Alpes), equipo real y muestras autorizadas del Kit (huecos pendientes de Japonal) y móvil.
- [x] 8. PDF maestro del rediseño (38 págs, Q01-Q18): APLICADO como base de toda la demo (home, explorador/catálogo, ficha, proceso, solicitud, navegación, noindex en el HTML). Comprobado hoy (Q01/Q16 parcial): 11 rutas cargan y recargan a 320 px; arreglado un desbordamiento del botón «Filtrar» en /viajar-a-japon/ a 320 px. Q15: noindex nofollow confirmado en app.html. PENDIENTE de este PDF: pasar Q01-Q18 completas (apaisado 844x390, zoom 400 %, foco, red sin envíos externos, datos personales fuera de almacenamiento) en la auditoría UX; la parte «tres marcas» (A Corea, Chinalia: fase 2) no está hecha.
- [~] 9. Estrategia de contenido más allá del blog (10 págs): PILOTO YA EN LA DEMO (`js/coleccion.js`, commits 40a8014 y b8cbcfa): colecciones «Comer Japón» y «Barrios y aficiones», fichas documentales de Tempura Kondo, Sabouru y Bondy, plan en borrador, «reverso de la postal». El PDF propone 30 fichas y 8 planes en 90 días con fuentes, fechas y revisor real: eso NO se puede inventar ni hacer sin Japonal (visitas, permisos, fuentes). Pendiente: decidir con Japonal qué fichas y quién las valida. AVANCE 29-nov (Ig: «investígalo tú, ya lo revisarán ellos»): añadido un segundo conjunto de Osaka como BORRADOR de propuesta: fichas de Tenjinbashisuji y Nakazakicho (Oficina de Turismo de Osaka, osaka-info.jp) y del mercado de Kuromon (SOLO fuentes secundarias: su web oficial no abre desde aquí), y el plan «Osaka más allá de la foto de Dotonbori» en borrador (falta un sitio concreto donde comer, distancia entre zonas y revisor). Total en la demo: 6 fichas y 2 planes de 30 y 8. Código de `coleccion.js` generalizado (ya no da por hecho que todo es Tokio). Kioto HECHO (29-nov): fichas del mercado de Nishiki y del Nishiki Yatai Mura con la web de la asociación del mercado (kyoto-nishiki.or.jp) y kyoto.travel; sin plan de Kioto (el PDF no propone ninguno concreto). Total: 8 fichas y 2 planes de 30 y 8. Osaka, sitio para comer (29-nov): ficha de Uratemma Kobachiya (izakaya de Ura-Tenma) con la ficha comercial de Tabelog (info del propio local, SIN horario; se puede fumar y no hay zona sin humo, dato posiblemente antiguo); el plan de Osaka lo incluye como posible parada, sin cerrar. Total: 9 fichas y 2 planes de 30 y 8. Tokio, más fichas (29-nov): mercado exterior de Tsukiji (Turismo de Tokio y asociación del mercado) y Yanaka Ginza (Turismo de Tokio; tamaño y escalera de fuentes secundarias), con dos puntos nuevos en el mapa esquemático (9 barrios). Total: 11 fichas y 2 planes de 30 y 8 (5 Tokio, 4 Osaka, 2 Kioto). Siguiente: más fichas de Tokio (hasta 16) con fuente oficial y un plan de cerámica o de arquitectura en borrador; el horario del izakaya solo se confirma con Japonal o con una visita.
Por revisar: SEO plan editorial blog, Estudio estratégico.

Lista original:
Muestra interactiva viaje (prompt y cierre 9,5), Remate final 8,8 a 9,5, Elementos globales UX, Redes sociales propuesta, Configurador mejoras, Correcciones japonés y costumbres, SEO plan editorial blog, Estrategia contenido más allá del blog, Revisión primer boceto, PDF maestro rediseño, Estudio estratégico.

## E. Ayudas contextuales (pop-ups) y herramientas que faltan (Ig 29-nov 15:35: sin prisa, poco a poco, todas)
Hecho: motor, diseños, catálogo `/popups/`, sección `#ayudas` de la propuesta, cuatro escenarios piloto (commits af29482, d6f5fe9). Hoy cada botón lleva a contenido real porque estas herramientas no existen. Cuando exista una, se cambia `destino` y se quita `pendiente` en `assets/nudge/config.js`.
- [x] 1. Orientador de traslado de Narita (E43): HECHO 29-nov, página /orientador-traslado/narita/ (datos en assets/orientador/datos-narita.js, motor reutilizable). Sin tarifas a propósito (fuentes oficiales no las dan y las de terceros discrepan). Pendiente: enlazarlo desde la guía real E43 (lo toca el otro chat); probar en Safari/Firefox/lector de pantalla
- [x] 2. Orientador de traslado de Haneda (E44): HECHO 29-nov, /orientador-traslado/haneda/ (datos-haneda.js; el motor ya es genérico: fuentes y avisos vienen de cada fichero). Fuente oficial = web del aeropuerto; NO se han usado las webs de Tokyo Monorail ni Keikyu (revisarlas si Japonal quiere tarifas). Sin tarifas. Pendiente: enlace desde la guía real E44 (otro chat)
- [x] 3. Selector de zona para dormir en Tokio (E18): HECHO 29-nov, /orientador-zona/tokio/ (datos-zona-tokio.js). Cinco zonas con fuentes oficiales (GO TOKYO, Taito, JR East, Keisei, Haneda). Sin precios de hoteles ni ruido por calles (las guías no los cubren). Aviso: GO TOKYO y la web de Haneda dan tiempos distintos desde Haneda; solo se citan los de cada operador. Pendiente: enlace desde la guía real E18 (otro chat)
- [DESCARTADA por Ig 29-nov 16:03: no hacerla, no meternos en camisa de once varas] 4. Comparador de factores del presupuesto (E01)
- [x] 5. Comparador estacional (otoño y primavera, E04/E37/E38) [HECHO 29-nov: comparador-estacional/, 80 combinaciones probadas; fechas de cerezos y hojas son ejemplos de 2025 y 2026, no promedios; pendiente validar con Japonal y que el otro chat añada la ruta estática]
- [x] 6. Planificador de ciudad: cuántos días dedicar a Tokio, Kioto u Osaka [HECHO 29-nov: planificador-ciudad/, 12 combinaciones probadas; solo Tokio tiene guía oficial con cifra de días, Kioto y Osaka solo guías no oficiales; pendiente validar con Japonal y ruta estática del otro chat]
- [x] 7. Explorador de comida por barrio (E19) [HECHO 29-nov: explorador-comida/, 30 combinaciones probadas sin fugas entre ciudades; sin precios, horarios ni restaurantes; pendiente validar con Japonal y ruta estática del otro chat]
- [ ] 8. Revisor de ruta para excursiones desde Tokio, Kioto y Osaka
- [ ] Al terminar cada una: probar en Chromium y móvil, actualizar `config.js`, el catálogo y el doc del proyecto
- [ ] Pendientes del piloto: Safari, Firefox, lector de pantalla real, teclado virtual real; contrastar la política de Google sobre elementos intrusivos (WebFetch pidió aprobación y nadie contestó); actualizar la revisión jurídica con `#ayudas` y `#muestra-kumano`
- [ ] Aviso al otro chat de las dos líneas en `app.html` (prompt entregado a Ig 15:22; falta confirmar que lo envió)

## F. Blog propio de Casiopea para Japonal (Ig 29-nov 15:28)
- [x] Artículo 1: Kumano Kodō y Camino de Santiago (`articulo/kumano-kodo-camino-de-santiago/`, 14 fuentes, pendiente validación de Japonal). Ojo: el texto que Ig pegó decía hermanados «desde 1998»; lo oficial es acuerdo Tanabe–Santiago 13/05/2014 y programa Dual Pilgrim 1/02/2015
- [ ] Artículo 2: Nakahechi por etapas (lleva al configurador)
- [ ] Artículo 3: cómo conseguir la credencial de Peregrino de los Dos Caminos
- [ ] Ampliar la ficha de Kumano Kodō en «Experiencias» (es del otro chat; coordinar)
- [ ] Colección «Caminos y peregrinaciones» (con Shikoku) solo si los artículos funcionan
- [ ] Propuesta: planteado el blog propio desde el primer día; Analytics dirá qué aporta el actual

## G. PDF «Auditoría UX integral, objetivo 9,5» (18 págs, recibido 29-nov 15:46; Ig: «que no se te olvide nada, poco a poco»)
Estado: GUARDADO, NADA EJECUTADO todavía. Es la auditoría UX completa de la sección C. Reglas del PDF: reparar, verificar y documentar; no rehacer la demo; no tocar japonal.com; no enviar formularios reales; no inventar precios, hoteles, reseñas ni fechas; una prueba «no probada» nunca cuenta como PASS; no decir «9,5» ni «listo» con fallos críticos o pruebas sin ejecutar. Entregables: sitio corregido, registro de cambios, matriz de URLs, checklist con evidencias, GO/NO GO razonado y lista de lo que solo Japonal puede confirmar.
Hallazgos (UX-01 a UX-09):
- [x] UX-01 P0 ARREGLADO 29-nov (comprobado en Chromium, escritorio): REPRODUCIDO a 1024, 1280 y 1816 px («Vi aj es», «Experie ncias»). Causa: `overflow-wrap:anywhere` del body dejaba encoger las etiquetas. Arreglo en `assets/css/app.css` (final del archivo): nowrap en etiquetas, CTA, buscador y logo; menú completo solo desde 1.340 px (contenedor de 1.480 px, relleno y chevrones más justos, «Buscar» solo con icono hasta 1.599 px); de 1.000 a 1.339 px, botón «Menú». Medido: 0 solapes y 0 etiquetas en dos líneas a 1000, 1100, 1339, 1340, 1366, 1440, 1536, 1600, 1816 y 1920; burger abre y Escape cierra con foco recuperado de 320 a 1280 px. `app.js`: si se cruza 1.340 px con el panel móvil abierto, se cierra. SIN probar: móvil real y zoom 200 %. Antes/después: capturas en /tmp, no guardadas en el repo. UX-01 original: (Viajes, Experiencias, Opiniones, Conócenos) partidas dentro de palabras a 1.816 px (nowrap, breakpoint por contenido, nunca word-break:break-all)
- [x] UX-02 P1: los paneles ya tienen fondo opaco, abren por clic, Escape y clic fuera cierran, el foco vuelve al botón y no se salen por abajo (altura máxima corregida; los de Experiencias y Guías llevan scroll interno). SIN hacer todavía: panel ancho en 2-3 columnas con «Ver todos los viajes» y las modalidades del PDF (combinados, manga y anime, Kumano Kodo), que depende de la matriz de URLs (UX-09). UX-02 original: invade la portada (posición, fondo opaco, cierre; clic predecible, aria-expanded/aria-controls, Escape, retorno de foco) ACTUALIZACIÓN 29-nov: mega menú de Viajes hecho (3 columnas: Viajes clásicos, Según quién viaja, Te ayudamos a decidir, y «Ver todos los viajes»; en la lista del móvil entra también «Ver todos los viajes» y las cuatro rutas; probado a 1000, 1100, 1340 y 1600 px, Escape cierra y devuelve el foco). SIN enlazar combinados, manga y anime, Kumano Kodo ni lujo: esas páginas no existen en la demo (ver inventario UX-09); se añaden a la columna cuando existan.
- [x] UX-03 P0 RESUELTO 29-nov (Chromium, 1280 y 390 px): NO estaban vacías. Las 17 secciones de la portada tienen texto, imágenes sin fallos, 0 errores de consola y 0 peticiones fallidas; los vídeos cargan con cartel (preload none, se reproducen al pulsar). Causa de la impresión de hueco: el efecto de aparecer al hacer scroll (`revelar()` en `globales.js`) deja con opacidad 0 todo lo que está bajo la primera pantalla hasta que se ve (68 elementos): una captura de página entera o una revisión sin desplazarse lo ve vacío. Arreglo: `?animacion=0` y la impresión muestran todo (comprobado); con scroll normal nada queda oculto en pantalla. Decisión abierta (Ig): si se prefiere quitar el efecto del todo para la presentación. Cosmético sin tocar: en «Experiencias» de la portada las tres tarjetas ocupan ~930 px y dejan hueco a la derecha. UX-03 original: vídeo/experiencias/blog parecían vacíos en la portada (mirar DOM, carga, lazy-loading, red, consola; no rellenar con contenido nuevo: corregir o retirar a propósito)
- [x] UX-04 P1 (29-nov, NO REPRODUCIDO: ?ruta=luna muestra «Ruta elegida: Luna de miel en Japón» con selector para cambiarla, persiste en recarga, al quitarla (Sin ruta elegida) limpia la URL y no vuelve tras recargar; ?ruta=familia/xyz avisa «No encontramos esa ruta»; atrás/adelante sin banner duplicado; sin errores de consola. Pendiente menor: el rótulo dice «Ruta elegida», no «Viaje que estás explorando»): ?ruta=luna no se refleja en el configurador (resumen editable «Viaje que estás explorando», persiste en recarga, quitar una preferencia no vuelve)
- [x] UX-05 P1 (29-nov, ARREGLADO en globales.js: «viaje con niños» daba cero resultados porque exigía todas las palabras, incluida «con»; ahora ignora palabras vacías, niños/hijos equivalen a familia y, si nada contiene todas las palabras, muestra coincidencias parciales con aviso; el vacío ofrece guías, «Encuentra tu ruta» y pedir ayuda; Ctrl/Cmd+K abre la búsqueda; Esc cierra y devuelve el foco. Probados 17 términos. Sin contenido en la demo para «visado» y «seguro» (dan vacío honesto): son temas a cubrir con guías nuevas, no un fallo del buscador; Tab desde el campo pasa por el botón Cerrar antes que por los resultados, flechas llegan bien): buscador sin pruebas (Kioto, Tokio, onsen, viaje con niños, luna de miel, Narita, presupuesto, ryokan; cero resultados útil; Ctrl/Cmd+K opcional, Escape, foco)
- [x] UX-06 P1 (29-nov, NO REPRODUCIDO: el botón final es «Ver resumen de demostración», la pantalla dice «Simulación completada. No se ha enviado ninguna solicitud.», cero peticiones POST; enviar vacío da «Revisa los campos marcados» y lleva el foco al primer campo): demo sin envío visible: botón simulado con «Esta es una demostración; no enviamos tus datos», nunca «enviado» falso
- [x] UX-07 P1 (29-nov, NO REPRODUCIDO: la FAQ abre con 1 clic, cierra con el 2.º, Enter y Espacio alternan bien; sin doble listener): posible doble listener en la FAQ del configurador (abre y cierra en un clic): prueba de regresión
- [ ] UX-08 P0 verificar: móvil real sin comprobar (320-430 px, teclado virtual)
- [x] UX-09 P0 inventario (HECHO 29-nov, ver apartado «Inventario UX-09» al final de la sección G; quedan por crear las páginas, no el inventario): combinados (Maldivas, Okinawa, Tailandia, Bali), México, financiación, empleo, manga y anime, Kumano Kodo, condiciones: sin mapear a equivalente visible
Trabajo por bloques:
- [ ] Cabecera/menú: mega menú Viajes en 2-3 columnas (clásicos 10/12/15 días; familias y luna de miel; combinados y temáticos), un solo CTA dominante «Diseña tu viaje», buscador accesible, banda de Casiopea como marco de DEMO. Anchos de QA: 320, 360, 390, 430, 768, 1024, 1280, 1440, 1680, 1920, zoom 200 %, horizontal móvil
- [ ] Matriz por URL (13 columnas, CSV): original frente a demo; 36 guías con la MISMA URL, 24 guías nuevas con slug comprobado libre; 11 fichas de experiencias; viajes con duración, itinerario, incluido y no incluido; 301 al equivalente, nunca a portada; contacto reconocible; footer completo (condiciones, financiación si vigente, empleo, México, redes); A Corea y Chinalia solo si Japonal confirma
- [ ] Portada: hero con un CTA principal y uno secundario («Así preparamos tu viaje»), rutas como ejemplos personalizables, prueba social solo contrastada, chat de Tokio marcado «caso ilustrativo»
- [ ] Configurador: acceso directo limpio; desde luna de miel, familia o «Más Kioto» conserva contexto sin imponer duración; atrás y recarga sin duplicar; sin casillas comerciales marcadas; la calculadora de yenes no se vuelca como presupuesto; validación junto al campo; mantener el sentido del formulario HubSpot original (contacto, viajeros, tipo, fecha, duración, vuelos, origen, destinos, presupuesto, comentarios, procedencia)
- [ ] Buscador y guías: sin resultados que salgan de la demo sin aviso, sin legales ni slugs internos primero; categorías, filtros por intención, migas, relacionados, fecha de revisión; entrada por URL profunda sin pasar por la portada
- [ ] Pop-ups: máximo uno por sesión, sin intersticiales al llegar de buscador, no en legales ni con formulario/menú/búsqueda abiertos, una sola capa flotante con prioridad navegación > formulario > ayuda > promoción
- [ ] Contacto/flotantes: un panel plegable en escritorio, una acción fija en móvil; no tapar cookies, campos ni CTA; probar menú+scroll, chat+buscar, teclado móvil, orientación y zoom
- [ ] Accesibilidad WCAG 2.2 AA, Core Web Vitals medidos (LCP, INP, CLS) sin inventar notas
- [ ] SEO: status, título único, descripción, canonical y H1 por URL; robots/noindex de la demo sin afectar a la web pública; /l/ frente a /viajar-a-japon/ sin duplicar; cookies antes de analítica
- [ ] Matriz de 24 pruebas A01-A24 con PASS/FAIL/BLOQUEADA/NO PROBADA y evidencia (A01 cabecera móvil … A24 SEO y 301)
- [ ] Informe final con antes/después en escritorio y móvil, GO/NO GO
A confirmar por Japonal antes de presentar (si falta, el PDF dice qué hacer):
- [ ] Black Friday con vencimiento 30/11/2026 (retirar al vencer o si no se valida; no dejarlo permanente), experiencia regalo y letra pequeña
- [ ] Precios «desde», contratación (antelación, depósitos, cancelación, seguros), atención en Tokio (no afirmar 24/7), alojamiento y logística «según propuesta», prueba social con permisos, oferta secundaria (combinados, manga y anime, Kumano Kodo, México, financiación), canales de contacto exactos
Ya cubierto en parte por otros apartados: popups y orientadores (E), muestra, elementos globales, configurador (D 1-5, comprobar A01-A11 aquí), menú con Experiencias (B).

## H. [HECHO 29-nov, ver docs/BOLSILLO-VERIFICACION.md; falta validar con Japonal y enlaces del otro chat] PDF «Japón en el bolsillo, 15 fichas y propuesta» (22 págs, recibido 29-nov 15:53; Ig: «ya sé que son muchas cosas, no te olvides de nada»)
Reparto decidido por mí (Ig puede cambiarlo): YO construyo la guía como página estática `japon-en-el-bolsillo/` (como los orientadores), con datos en `assets/bolsillo/`, y el bloque de la propuesta. EL OTRO CHAT solo enlaza desde la navegación y añade la ruta estática. JAPONAL valida enlaces, teléfonos y textos. Sin tocar producción, sin enviar datos, noindex.
Inventario (estado: todo [ ] salvo que diga lo contrario):
H1 Decisión estratégica (p.2)
- [ ] Reflejar los cuatro principios en la web: ayudar en el momento exacto; no apropiarse de viajeros ajenos (no pedir datos de reserva, no fingir asistencia, no interrumpir una emergencia con publicidad); utilidad que lleva a recuerdo de marca (posibilidad a medir, no venta asegurada); separar lo contratado (aviso: la guía no da asistencia personalizada a quien no ha contratado)
H2 Arquitectura (p.3)
- [ ] Ruta `/japon-en-el-bolsillo/` bajo el prefijo de la demo, sin redirigir a producción
- [ ] Puerta de entrada: buscador «¿Qué necesitas hacer?» y categorías Moverme, Comer, Entender, Pagar, Equipaje, Entradas, Seguridad (SIETE; el prompt final del PDF dice «seis»: aviso, uso siete porque es la lista que da el PDF), seis opciones visibles en móvil, sin portada enorme
- [ ] Ficha compartible con ancla permanente (`#tren-bala`); subpáginas solo si aportan contenido indexable (la demo es noindex)
- [ ] Tres botones por ficha: abrir herramienta oficial, copiar o compartir enlace, ver alternativa; enlaces a apps solo con compatibilidad confirmada, si no la web
- [ ] Frase visible «Guía gratuita de Japonal. Para cualquier viajero, viaje con quien viaje»; CTA «Diseña tu próximo viaje» DESPUÉS del contenido de bajo riesgo y nunca en seguridad
- [ ] OTRO CHAT: entrada secundaria desde «Descubre Japón», enlace desde «Guías de Japón», ayuda en «Cómo trabajamos», bloques contextuales desde transporte y gastronomía, mención ligera en el pie; ruta estática en la expresión regular de app.js
H3 Mockups (p.4-5): usar como guía visual, no rígida; botones grandes, texto legible al sol, sin diez niveles de menú
- [ ] Buscador por sinónimos en español, sin servidor de IA: «perdí el tren» lleva a la ficha del último tren y taxi; «enviar maleta» a Yamato; «sin datos» a conectividad
H4 Las 15 fichas (p.6-13), cada una con situación, recomendación, alternativa, tres pasos, «Ojo», conexión Japonal y fuente. A VERIFICAR antes de publicar cada afirmación:
- [ ] 01 Conectividad: guía JNTO (eSIM, SIM, Wi-Fi portátil); enlaza a /l/internet-en-japon/ y al Kit
- [ ] 02 Aeropuerto al hotel: Google Maps; alternativa NAVITIME; sin ruta ni precio fijo; enlaza guías de transporte (y mis orientadores Narita/Haneda)
- [ ] 03 Perdido en una estación: Google Maps sin conexión NO da rutas a pie ni de transporte público (comprobar en Google); enlaza a /japones-y-costumbres/#senales
- [ ] 04 Pagar transporte: Welcome Suica Mobile solo iPhone compatible, restricciones por país, sin reembolso asegurado; tarjeta IC física
- [ ] 05 Tokio a Kioto: SmartEX WEB (la app no está en España; comprobar); no cubre todos los trenes; enlaza al artículo JR Pass
- [ ] 06 Taxi: GO Taxi (SMS de verificación, cobertura variable); sin CTA comercial por la noche
- [ ] 07 Comer ahora: Tabelog; alternativa Google Maps y mapa editorial de Japonal; enlaza «Comer Japón»
- [ ] 08 Reservar restaurante: TableCheck solo participantes; prepago, tarjeta y penalización
- [ ] 09 Cartel o carta: Google Translate/Lens; alérgenos y seguridad siempre con confirmación humana; enlaza señales
- [ ] 10 Conversación: módulo de frases y audio de Japonal (NO cambiar la voz, NO ElevenLabs)
- [ ] 11 Efectivo: cajeros Seven Bank; comparar yenes frente a conversión del banco; sin garantía por tarjeta; enlaza guías de yenes
- [ ] 12 Consignas: taquillas de estación y ecbo cloak; enlaza futura guía «Equipaje en Japón»
- [ ] 13 Enviar maleta: Yamato TA-Q-BIN; plazo de 2 a 3 días; no prometer día siguiente
- [ ] 14 Parques: app OFICIAL de Disney o USJ; USJ puede exigir app, conectividad y e-ticket; enlaza el inventario de parques existente
- [ ] 15 Seguridad: 110, 119, JNTO Safety tips, hotline JNTO +81 50 3816 2787, Embajada de España, urgencias consulares +81 80 4368 2817 (COMPROBAR cada teléfono con fecha); cero CTA, cero formulario, no pedir ubicación; enlaza «¿Sabrías reaccionar?»
H5 Conversión sin presión (p.14)
- [ ] Compartir: «¿Te ha servido? Compártelo con quien viaje a Japón» con compartir nativo o copiar enlace con ancla; cierre «¿Te han quedado ganas de volver?» solo en fichas NO urgentes, sin pop-up; nunca «lo usan miles de viajeros»
H6 Medición (p.15): separar descubrimiento, utilidad, recomendación, interés comercial y calidad
- [ ] Documentar el plan de medición en la propuesta; la demo NO envía analítica (Q14); sin porcentajes supuestos
H7 Texto para dirección (p.16)
- [ ] Incorporar el texto tal cual y la frase «Estás en Japón. ¿Qué necesitas resolver?…»; decir qué NO prometemos
H8 Integración en la propuesta (p.17)
- [ ] Bloque «Útiles incluso para quien ya está en Japón» (subtítulo «15 problemas cotidianos; la herramienta adecuada en español; un enlace que se comparte»; botón «Explorar Japón en el bolsillo») tras «Lo que creemos haber entendido» o en «Herramientas que podéis probar»; incluir el texto de la oportunidad de recomendación («debemos comprobarlo, no darlo por hecho»)
H9 Mantenimiento (p.18)
- [ ] Un solo modelo de datos editable (id, slug, categoría, situación, herramientas, pasos, advertencias, links, fecha de revisión, relacionadas, disponibilidad, prioridad, estado); calendario: revisión mensual de seguridad y teléfonos, trimestral de SmartEX, Suica, parques y taxi, semestral del resto; ficha caducada con aviso visible o recomendación despublicada
H10 Condiciones (p.19)
- [ ] No tocar producción; conservar las 224 URLs y 11 experiencias (cifras del PDF, no verificadas por mí); no tocar el audio de Japonés y costumbres; sin app nativa, comunidad, login, chat comercial en emergencia ni feeds inventados; buscador por situación; separar marketing de utilidad; enlaces externos seguros (noopener) con costes, restricciones, idiomas y compatibilidad; anclas, copiar/compartir, estados vacíos, filtros accesibles, controles grandes; accesibilidad AA (contraste, teclado, lector, foco, no solo color); SEO honesto (noindex en demo); sin ejemplos ficticios; en demo sin envíos
H11 Pruebas Q01-Q14 (p.20): todas con pasa/falla/pendiente y evidencia (listado en el doc del proyecto)
H12 Fuentes 01-16 (p.21): revalidar cada enlace con fecha al publicar (incluye AEPD sobre consentimiento comercial)
H13 Entrega (p.22)
- [ ] URL revisable, lista de archivos, Q01-Q14, enlaces pendientes de validar, capturas escritorio y móvil, texto comercial incorporado; no declarar completado lo no comprobado
Pendiente de Japonal: validar cada ficha, quién revisa y con qué calendario; responsable de teléfonos; aprobar el aviso legal de la guía abierta; decidir si se enlaza desde la web real

## Inventario UX-09 (29-nov, comprobado contra el sitemap real de japonal.com y la demo local)
- Sitemap real: 224 URLs (65 principales + 159 en /l/). Archivos: `docs/INVENTARIO-URLS-PRINCIPALES.csv` (estado, equivalente propuesto y quién decide) y `docs/INVENTARIO-GUIAS-L-FALTAN.txt`.
- Principales: 32 con página en la demo, 33 SIN equivalente (muestran «Esta página no existe en la demo»).
- Guías /l/: la demo tiene 54 slugs /l/ y 6 /viajar-a-japon|japon-viajes; solo 30 de los 159 /l/ reales coinciden en slug; faltan 129. 24 guías de la demo son slugs nuevos (aeropuertos, dónde alojarse/comer, etc.).
- Sin equivalente, por tipo: combinados (hub + Maldivas, Okinawa, Dubái, Tailandia, Bali), rutas (manga y anime, Kumano Kodo x2, Navidad, lujo), dinero (3), México (2), financiación, condiciones, preguntas frecuentes, qué idioma se habla, temporadas + 3 landings, experiencia-fuji, Black Friday y Black November (caducan), recomienda, empleo, covid, gracias.
- Una URL cambia de slug y está cubierta: opiniones-viajes-japon -> /opiniones/ (requiere 301 en producción).
- Decisión: no se inventan páginas comerciales (precios, combinados, financiación, México, empleo) sin datos de Japonal; sí puede hacer Casiopea ya: FAQ, idioma, dinero (con verificación), temporadas. Ver el CSV, columna «decide».
