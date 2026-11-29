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
