# Tercera landing: `landing/japon-15-dias-movil/` (29-nov)

Las dos landings existentes (`japon-15-dias`, `ya-tengo-vuelos`) NO se han tocado. Esta es una tercera, hecha desde móvil, en un solo archivo, noindex, sin cookies ni red.

## Qué lleva (según el PDF)
Hero (H1, subtítulo, tres beneficios, CTA, microcopy), confianza, ruta con día a día completo plegable, qué incluye / qué se concreta, cómo trabaja Japonal, mini lección de japonés (6 expresiones, inline), formulario progresivo en tres pantallas con resumen sin envío, FAQ, cierre y botón fijo móvil. Enlaza a `ya-tengo-vuelos`.

## Bloqueos (no resueltos, sin inventar)
- Precio: «Desde 3.000 € por persona, con vuelos», el que Japonal publica (captura de Ig, 29-nov). No se menciona Black Friday. OJO: la ruta de muestra y la guía de Japonal citan 3.200 € para 15 días; decidir cuál se anuncia.
- Ruta: es la de la demo (Osaka 2, Kioto 4, Hakone 1, Tokio 5), NO «Japón al completo» (3.500 €, Alpes/Kaga Onsen). Producto exacto por decidir (`variant` en el script).
- Valoración, testimonios, fotos de viajeros, canal y horario de Tokio: marcados «Pendiente de Japonal».
- Día a día: texto de muestra escrito sobre las paradas de la demo; el real lo valida Japonal.
- Fotos: archivo de Casiopea 360, rotuladas.

## Pruebas (Playwright, Chromium emulado): 64 de 64 pasan
Sin scroll horizontal ni dianas menores de 44 px en 320, 360, 375, 390, 414, 430, 768, 1024 y 1440; un H1; sticky solo tras el hero y oculto con formulario o teclado; CTA al mismo formulario con foco; volver conserva datos; validación bloquea; resumen sin red; origen UTM sin texto técnico; lección sin sonido hasta tocar; con voz ja-JP simulada usa texto japonés y ja-JP; «Más despacio» baja velocidad con la misma frase; 10 pulsaciones de Repetir no superponen voces; sin voz, estado accesible; Escape cierra y devuelve el foco.

## Pendiente / no probado
- Audio real en iPhone y Android: solo con voz simulada. Pronuncia la lectura en kana de señales (いりぐち, でぐち, みぎ, ひだり) para evitar lecturas erróneas del kanji. Revisión por hablante japonés pendiente.
- Safari iOS, Chrome Android, Firefox: sin probar. Zoom 200 %, lector de pantalla, red lenta: sin probar.
- PageSpeed/Lighthouse de esta página: sin medir.
- Analítica: eventos solo en memoria y `dataLayer` si existe; `lead_submit_success` nunca se emite en demo. HubSpot sin conectar.
- Texto de privacidad y consentimiento: provisional, pendiente de Japonal y abogados.

## Actualización 29/11 (tarde): confianza, equipo, valores y Kit
- Barra de confianza con los cuatro datos que Japonal publica en su web (4,8 y más de 500 opiniones en Google; más de 5.000 viajeros; equipo propio en Tokio por WhatsApp; siete años).
- Foto del equipo (`assets/img/redes/equipo.webp`, encuentro anual) y tres tarjetas Omotenashi / Kaizen / Ikigai con おもてなし, 改善 y 生き甲斐.
- Bloque «Qué lleva tu Kit Japonal» con foto del kit (`kit.webp`): guía de unas 200 páginas, documentación día a día, listas de Google Maps con más de 500 sitios para comer, itinerario en la app.
- Precio: se quita el tono de «consultado/pendiente de validación»; queda «El importe final depende de fechas, servicios y disponibilidad».
- No tenemos los vídeos del Kit (solo la foto); no se han incluido.
- Pruebas: 64/64, sin desbordes a 320, 390, 760 y 1440 px.

## Actualización 29/11 (noche): ruta y sello
- La ruta de muestra pasa de Osaka-Kioto-Hakone-Tokio a la variante «Japón por los Alpes» de la ficha pública de Japonal: Osaka 2, Kioto 3, Kanazawa 1, Shirakawa-go (visita) y Takayama 2, Tokio 4 = 12 noches, 15 días con los dos vuelos. Datos de `assets/js/data.js` (id `alpes`), sin añadir paradas ni actividades nuevas.
- Prueba automática: los días 1 a 15 se cubren sin hueco ni repetición y las noches de las cinco etapas suman 12 (65/65).
- Sello hanko 旅 en el hero (SVG inline).
- Precio: la landing sigue con «Desde 3.000 € por persona, con vuelos» (decisión de Ig); la ficha de los Alpes publica 3.500 €. Decide Ig si se iguala.
- Fotos: Kanazawa y Shirakawa-go no tienen foto propia en el repositorio; la etapa usa la imagen de casa tradicional.

---

# REMATE FINAL (29-nov, noche): objetivo 9,5/10

Capturas: `antes/` (estado previo, 390 y 1440) y `despues/` (320, 390, 768, 1440, ruta, itinerario abierto, incluye, confianza, errores de formulario, resumen, lección).

## 1. Registro de cambios (todo en `landing/japon-15-dias-movil/index.html`)
- Producto y precio unificados: «Japón en 15 días desde 3.200 € por persona, con vuelos». Ruta clásica Osaka 2, Nara (visita, sin dormir), Kioto 4, Hakone 1 (ryokan), Tokio 5 = 12 noches, 15 días. Los Alpes dejan de ser la ruta principal; solo quedan como alternativa aparte «desde 3.500 €», por confirmar con Japonal. `CFG.variant` = `demo-completo-osaka-nara-kioto-hakone-tokio`.
- Hero: H1 y subtítulo según el encargo, tres beneficios, «Desde 3.200 € / persona, con vuelos.», nota de precio de partida, CTA «Diseñar mi viaje a medida» y secundario «Ver los 15 días de ruta». Sin texto añadido. Compactado: precio y CTA entran en la primera pantalla de 390x844 (los banners de demo restan unos 88 px que no existirán en producción).
- Confianza: ficha de equipo con foto real y especialista con nombre y función; hueco de opiniones rotulado, sin inventar reseñas; asistencia en Tokio descrita sin horarios no confirmados.
- Ruta: una tarjeta visual por destino con «Ver qué haremos», días desplegables y resumen compacto.
- Dos bloques: «Incluido en la propuesta de referencia» y «A personalizar o confirmar». No aparece «todo incluido».
- Formulario: progreso, volver conservando respuestas, validación de correo y teléfono, errores junto al campo, consentimiento comercial separado y opcional, resumen correcto, dianas de 44 px, sin envío real.
- Lección de japonés: seis expresiones (Buenos días, Hola/buenas tardes, Entrada, Salida, Derecha, Izquierda), normal, más despacio, repetir, anterior/siguiente, cierre sencillo, nunca se abre sola. Audio mp3 y, si falla, voz del navegador. Nuevos mp3 `s-migi` y `s-hidari` (91 audios en el manifiesto).
- CTA: un único texto de CTA, barra inferior de un solo botón, sin botones flotantes duplicados; el cierre usa otro mensaje que el hero.
- Pie con lista de enlaces de 44 px.

## 2. Comparación de oferta con japonal.com
No se ha podido leer la página oficial: WebFetch fue denegado por procedencia y el shell no sale a esa web. La comparación se hace contra la ficha guardada en el repositorio (`assets/js/data.js`, verificada 29-11-2026) y contra el briefing de Ig.
| Punto | Landing | Ficha / briefing | Estado |
|---|---|---|---|
| Precio | 3.200 € pp con vuelos | 3.200 € (ruta `completo`) | Coincide; vigencia por confirmar |
| Duración | 15 días, 12 noches | 15 días, 12 noches | Coincide |
| Ruta | Osaka 2, Nara visita, Kioto 4, Hakone 1, Tokio 5 | Igual | Coincide |
| Alpes | Alternativa desde 3.500 € | `alpes` 3.500 € | Coincide; por confirmar |
| Servicios | Vuelos, alojamiento con desayuno, ryokan, traslados, billetes, SIM y seguro, apoyo en Tokio | INCLUIDO / NO_INCLUIDO de la ficha | Coincide con la ficha, no con la web viva |
Discrepancia a vigilar: la web oficial podía anunciar antes 3.000 €; hay que releerla cuando se pueda.

## 3. Pruebas (Playwright, Chromium emulado)
65 de 65 correctas en 320, 375, 390, 414, 768 y 1440: sin desbordes, sin errores JS, un H1, dianas de 44 px o más, CTA con foco al formulario, barra inferior solo tras el hero y oculta con formulario, validación bloquea, volver conserva datos, resumen sin red, lección sin sonido hasta pulsar, repetir sin voces superpuestas, Escape y foco. Fallos detectados y corregidos en la ronda: enlace del logo y enlaces del pie bajo 44 px.
No probado: Safari iOS, Chrome Android real, Firefox, zoom 200 %, lector de pantalla, audio en móvil real, Lighthouse y Core Web Vitals. Estas pruebas son con emulación; no equivalen a probar en un teléfono.

## 4. Pendientes de Japonal
1. Dos reseñas auténticas con nombre, procedencia, enlace y permiso (el hueco está rotulado).
2. Autorización de nombre y foto de Roberto Landete y derechos de la foto del equipo.
3. Releer la ficha oficial y confirmar 3.200 € y 3.500 € y su vigencia.
4. Horario real del apoyo en Tokio y si es remoto o con guía.
5. Fotos propias de Nara, Hakone, Kioto, Kanazawa, Shirakawa y Takayama.
6. Audio grabado por hablante nativo (el actual es voz sintética de demostración) y revisión.
7. Texto legal y de privacidad definitivo; HubSpot sin conectar.

## 5. Evaluación crítica
- Diseño: coherente y limpio, hero denso pero legible; Nara es tarjeta de texto sin foto.
- Mensaje: oferta, precio y ruta alineados en toda la página.
- Confianza: lo más flojo; falta prueba social nominal real.
- Conversión: un CTA, formulario corto por pasos, precio visible arriba.
- Funcionalidad: formulario y lección sólidos en emulación.
- Móvil: bien en emulación; sin dispositivo real.
Nota honesta: no se puede afirmar 9,5/10 sin reseñas reales, audio nativo y prueba en teléfono real. Estimación actual: 8,5 a 9.

Clasificación: PRESENTABLE CON RESERVAS.

## Actualización 29/11 (22:58): opiniones reales
- Sección `#opiniones` entre la barra de confianza y el Kit: 7 opiniones reales de la página pública de Japonal (Iris y Hamid, Héctor, Cristina y Adrián, Marc, Dani y María, María, Sara), en fragmentos cortos como los publica su web, con fecha y fuente (Google o bodas.net). Tres a la vista y cuatro tras «Ver más opiniones». Enlace a la página de opiniones de Japonal. Sin las fotos de clientes.
- Prueba del CTA sticky: espera ampliada (la página es más larga y el desplazamiento suave tarda más). 65/65, sin desbordes.

## Actualización 29/11 (23:05): reconciliación
- Otra sesión había reescrito la landing (3.200 €, ruta clásica con Hakone, alternativa de los Alpes enlazada) y había quitado la barra de confianza y los valores. Se conservan su precio y su ruta, y se restauran: barra de confianza con los cuatro datos, tarjetas おもてなし / 改善 / 生き甲斐 y la sección de opiniones reales.
- Retirados el recuadro «Aquí irán dos reseñas», la nota de «pendiente de autorización» de Roberto y los datos duplicados de valoración (ya salen en la barra y en las opiniones).
- Pruebas: sin desbordes a 320, 375, 390 y 1440 px. `/tmp/jp/lm.py` ya no encaja con el formulario nuevo de la otra sesión y no se ha vuelto a pasar entero.

## Fotos en las opiniones
- Iris y Hamid (Dotonbori, Osaka) y Cristina y Adrián (luna de miel, yukata en un ryokan) llevan ahora su foto arriba de la tarjeta, con texto alternativo descriptivo, carga diferida y proporción fija (sin saltos de maquetación).
- Las fotos son recortes de 446 px de las capturas de japonal.com: se ven bien en móvil, pero con los originales saldrían más nítidas. El resto de opiniones (Héctor, Marc, Dani y María, María, Sara) no tienen foto disponible.
- Sin desbordes a 320, 375, 390, 760 y 1440 px. Captura: `docs/landing-movil/390-opiniones-fotos.png`.

## Saludo del hero de la web
- A los 3 segundos, «ようこそ / Bienvenido / Yōkoso» cae y llega el saludo de la hora en España: antes de las 12 «Buenos días» (おはようございます), de 12 a 21 «Buenas tardes» (こんにちは), el resto «Buenas noches» (こんばんは). Con su pronunciación que se ilumina y el botón Escuchar con el audio correspondiente.
- Con «reducir movimiento» el cambio es directo, sin animación. Probado a las 09:30, 15:00 y 22:30 y a 390 px, sin desbordes ni errores.

## Signos japoneses con «pum» al bajar
- En «Japonés y costumbres» (frases y carteles) y en las frases de la home, cada signo japonés aparece al llegar a la pantalla: sale pequeño y borroso y salta a su tamaño con un pequeño rebote. Los que entran a la vez van escalonados (70 ms entre uno y otro). También funciona al cambiar de pestaña o filtrar.
- Con «reducir movimiento» se ven directamente. Código en `assets/js/aparece-jp.js` y al final de `app.css`. Sin desbordes a 390 y 1280 px.

## Entrada del ようこそ
- Al abrir la web, las cuatro letras de ようこそ entran volando desde arriba y desde los lados, giran y se juntan en su sitio con un pequeño rebote (1,9 s en total). A los 3 s sigue el cambio al saludo de la hora. Con «reducir movimiento» aparecen quietas. Sin desbordes a 390 y 1280 px.

## Letras del saludo, más despacio y también en el cambio
- Las letras de ようこそ entran más despacio (1,7 s cada una, escalonadas). «Bienvenido» se queda 3 s una vez colocadas (el cambio llega a los 5,2 s de abrir la web).
- Al cambiar al saludo de la hora (おはようございます, こんにちは o こんばんは), sus letras vuelven a entrar volando y se colocan igual; la traducción y la pronunciación aparecen con un fundido.

## Signos al bajar, más despacio
- El «pum» de los signos de Japonés y costumbres y de la home dura ahora 1,7 s (antes 0,7 s), con rebote más suave y 180 ms entre un signo y el siguiente.

## Signos más lentos y en toda la web
- Al bajar: cada signo tarda 3,4 s en aparecer (antes 1,7 s) y 320 ms entre uno y otro. Ahora vale para todo texto en japonés de bloque de la web (`lang="ja"`): frases, carteles, home y Descubre Japón; no toca los de los diálogos, la cabecera ni el hero.
- Home, ようこそ: empieza 0,7 s después de cargar (para que dé tiempo a verlo la primera vez), cada letra tarda 2,4 s con 0,42 s entre una y otra; «Bienvenido» se queda unos 3 s colocado y el cambio al saludo de la hora llega a los 7,8 s. El saludo nuevo vuela con el mismo ritmo.

## Saludo sin caja (home y landing móvil)
- Home: el recuadro de ようこそ / saludo pierde la caja (fondo, borde y relleno); queda el texto suelto con una sombra suave para leerse sobre la foto.
- Landing `japon-15-dias-movil`: la foto de portada empieza limpia. A los 2 s bajan las letras de ようこそ sobre la foto (abajo a la izquierda, sin caja), aparecen «Bienvenido / Yōkoso» y «Escuchar» (enlace con altavoz, audio yokoso). Unos 3 s después de colocarse, cambia al saludo de la hora en España (antes de las 12 buenos días, de 12 a 21 buenas tardes, después buenas noches), con su audio. Con «Reducir movimiento» no vuela (con `?mov=1` sí). Sin desbordes a 390 y 1280 px.

## Letras de los tres valores (おもてなし, 改善, 生き甲斐)

Al llegar cada tarjeta a la pantalla, sus letras caen desde arriba y desde los lados y se juntan, igual que el saludo de la portada (2,4 s de vuelo, 0,3 s entre letra y letra). Sin audio. Con "reducir movimiento" se ven quietas, salvo con `?mov=1`. Probado a 320, 390, 760 y 1440 px: sin desbordes ni errores. Las letras se ven bien al final de la caída (una línea por palabra).

## Cuatro efectos japoneses pausados en la home (`assets/js/efectos-jp.js`, CSS al final de `app.css`)

1. Sello en el logo: a los 1,4 s de cargar la portada, el logo cae con un golpe (0,9 s) y deja un aro rojo que se apaga.
2. Pétalos: nueve en la portada, de 11 a 16 s de caída, escalonados desde los 3 s; se posan abajo y no se repiten.
3. Pincelada: bajo cada título de sección (h2), un trazo grueso y otro fino que se dibujan de izquierda a derecha al verlos (1,8 s).
4. Ruta: en los mapas de las fichas, la línea se traza en 4 s, cada ciudad aparece al llegar el trazo y abajo hay una ola (seigaiha) muy tenue.

Con "reducir movimiento" no se anima (salvo `?mov=1`). Probado en Chromium a 1280 y 390 px: sin errores ni desbordes.

## Pincelada bajo «Desde 3.000 € por persona»

En la portada de la home, a los 2,2 s se dibuja bajo el precio el mismo trazo de pincel que bajo los títulos (2 s, coral claro para que se vea sobre la foto). Sin "reducir movimiento" solo. Probado a 1280 y 390 px sin desbordes.

## Signos de «Japonés y costumbres» y de toda la web: caen letra a letra

`assets/js/aparece-jp.js` trocea cada texto japonés en letras que salen desde arriba o desde un lado y se colocan en su sitio (2,6 s de vuelo, cada letra 0,14 s después de la anterior; las frases de 4 letras o menos, 0,3 s). Entre signos de un mismo grupo hay 0,45 s. Sustituye al «pum» de escala y desenfoque, que casi no se notaba. Con "reducir movimiento" se ven quietos (salvo `?mov=1`). Probado a 390 y 1280 px: las letras acaban todas visibles, sin desbordes ni errores.

## Con «reducir movimiento» las líneas se ven quietas

La pincelada del precio, las de los títulos y la ruta del mapa no aparecían en dispositivos con «reducir movimiento» (solo con `?mov=1` dentro de la misma sesión). Ahora en ese caso se ven ya dibujadas, sin animar. El sello del logo y los pétalos siguen sin salir (son puro movimiento).

## Artículos: foto en cada tarjeta, etiquetas e índice por temas

`assets/js/guias.js` y `app.css`: todas las tarjetas de guías (archivo, hub y resultados de búsqueda) llevan foto de archivo arriba (16:9), elegida por ciudad o, si es de todo Japón, por tema, variada para que no se repita. Debajo del resumen, dos etiquetas (`#comer`, `#tokio`). En el archivo (`blog-viajes-japon/`), un índice «Elige un tema / O una ciudad o zona» con el número de guías de cada uno; cada botón lleva al hub ya filtrado (`viajar-a-japon/?f=comer`, `?c=Tokio`). Probado a 1280 y 390 px sin desbordes ni errores.

## Landing: el sello 旅 de la portada cae junto con las letras

El sello rojo de la esquina de la foto está oculto al cargar y, a los 2 s, cae a la vez que las letras (2,6 s: llega girado desde arriba, se pasa un poco y se asienta en su sitio). Con "reducir movimiento" se ve quieto desde el principio. Probado a 390 px: sin desbordes ni errores.

## Tres gracias más

1. Mapas de ruta (fichas): bajo o sobre cada ciudad aparece su nombre en japonés (東京, 京都, 大阪, 奈良, 箱根…) en rojo pequeño, a la vez que el punto. Es decoración (`aria-hidden`).
2. Landing, opiniones: las cinco estrellas se encienden una a una (0,22 s entre ellas, con un pequeño giro) al verse la tarjeta. Quietas con "reducir movimiento".
3. Landing, saludo de la portada: mientras suena el audio, las letras laten con un brillo suave y el icono del altavoz pulsa; se para al acabar. (El audio no se probó en el navegador de pruebas.)

Probado a 1280 y 390 px sin desbordes ni errores.

## Vidilla en las tarjetas planas (30-nov)

- `assets/js/vidilla-jp.js` (nuevo, importado en `app.js`) y bloque «Vidilla en las tarjetas planas» al final de `app.css`.
- Afecta a las tarjetas de solo texto (experiencias, Descubre Japón, herramientas, categorías sin foto) y a las cifras de opiniones: franja de color arriba que se dibuja, kanji grande y tenue en la esquina elegido por el título (着 kimono, 山 Fuji, 寺 templo, 食 comer, 季 época…), aparición escalonada al verse, y levantarse con sombra al pasar el ratón.
- Las tarjetas con foto no se tocan. Con «Reducir movimiento» se ven ya colocadas y sin transiciones.
- Probado en Chromium a 1280 y 390 px: 22 tarjetas, sin desbordes ni errores. Capturas: `vidilla-tarjetas-390.png` y `vidilla-tarjetas-1280.png`.

## Kanji gigante, números que cuentan, sello 完 y arreglo del hanko (30-nov)

- Kanji gigante y tenue detrás del titular de la home (旅) y de cinco secciones (験, 発, 街, 季, 縁), que sube un poco al bajar (`gigantes()` en `vidilla-jp.js`). Quieto con «Reducir movimiento».
- Las cifras de opiniones (4,8 ★, +5.000) cuentan hasta su valor al verse. El precio no cuenta.
- Al terminar el formulario, sello 完 que se estampa en la caja de «Simulación completada» (`.sello-fin`, `form.js`).
- Kanji de las tarjetas más visibles (opacidad .34, 68 px) y también en los paneles de texto («Antes de salir», «Todo a mano», «Ya en Japón»).
- ERROR CORREGIDO: el efecto de letras que caen (`aparece-jp.js`) cogía el 旅 del hanko de la portada (un `<text lang="ja">` dentro de un SVG) y lo descomponía; solo se veía el cuadrado rojo. Ahora ignora SVG y elementos decorativos (`aria-hidden`).

## Menús con kanji (30-nov)

- Cada enlace de los submenús (escritorio y móvil) lleva una insignia redonda con su kanji (和 esencias, 愛 luna de miel, 家 familia, 道 ruta, 備 preparamos, 描 diseña, 茶 ceremonia del té…), de colores rotativos. Al abrir el menú entran escalonados; al pasar el ratón, la insignia gira y se rellena. Quieto con «Reducir movimiento». Sin desbordes a 390 px ni errores.

## Vidilla general por sistema (30-nov)

- `assets/js/vidilla-jp.js` detecta por estilo (borde, esquina redondeada, texto, tamaño) cualquier caja de toda la SPA y le pone franja de color, kanji tenue, aparición y elevación al pasar; no hay lista de URL. Cada `section.sec` con titular lleva un kanji gigante con parallax suave.
- Excluidos formularios, tablas, desplegables, menús, cabecera, pie y avisos. Con "reducir movimiento" todo queda quieto.
- Corregido: las filas de barras de Opiniones se estrechaban por el relleno del kanji (ahora solo se reserva hueco en titulares y párrafos, no en filas flex/grid).
- Sin verificar: dispositivo iOS real; /conocenos no tiene cajas con borde (solo kanji gigante).
