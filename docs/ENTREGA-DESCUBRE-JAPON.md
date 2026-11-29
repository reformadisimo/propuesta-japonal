# Entrega: Descubre Japón (demo privada), 29-nov-2026

URL: /descubre-japon/ (una sola URL; cada experiencia es un ancla). Demo privada, noindex, sin registro, sin envío de datos. Todo el contenido es BORRADOR pendiente de revisión editorial de Japonal.

## Estado por experiencia
| Ancla | Experiencia | Estado | Notas |
|---|---|---|---|
| #un-dia | 01 Un día en Japón | Construida, revisar | 12 momentos, 3 perfiles, comparación |
| #una-casa | 02 Casa japonesa | Construida, revisar | 21 objetos, 3 tipos de vivienda, 5 zonas |
| #supermercado | 03 Supermercado | Construida, revisar | 30 productos, filtros; sin precios; aviso de alérgenos |
| #maquinas | 04 Máquinas | Construida, revisar | 3 simulaciones etiquetadas «Simulación» |
| #templo-santuario | 05 Templo o santuario | Construida, revisar | 12 elementos, sin puntuación |
| #veinte-objetos | 06 Japón en 20 objetos | Construida, revisar | Sin fotos (derechos pendientes) |
| #doce-meses | 07 Doce meses | Construida, revisar | Patrones generales, sin temperaturas ni previsiones |
| #aficiones | 08 Tu universo japonés | Construida, revisar | 18 lugares reales, sin precios ni horarios |
| #sabrias-reaccionar | 09 ¿Sabrías reaccionar? | Construida, revisar | 8 situaciones con fuentes oficiales y fecha de revisión 29-nov-2026 |
| #festivales | 10 El Japón que celebra | Construida, revisar | Solo épocas habituales; ninguna fecha de año concreto |

## Reglas del plan maestro cumplidas
Sin datos, precios, fechas ni estadísticas inventados; ilustraciones sin fotos documentales simuladas; simulaciones etiquetadas; seguridad solo con fuentes oficiales y fecha; sin cuentas, puntos ni rankings; intereses guardados solo en el navegador (clave jp-descubre-v1); un H1 por vista; contenido en el HTML renderizado.

## Fuentes de «¿Sabrías reaccionar?» (consulta selectiva, 29-nov-2026)
- JNTO Safety tips (terremoto, tsunami, avisos JMA): https://www.jnto.go.jp/safety-tips/eng/index.html
- JNTO Staying safe in Japan (koban, informe policial): https://www.japan.travel/en/plan/emergencies/
- JNTO Japan Visitor Hotline: https://www.japan.travel/en/plan/hotline/
- Exteriores de Japón (110 y 119): https://www.mofa.go.jp/j_info/visit/visa/pdfs/leaflet_living_en.pdf
- JNTO salud: https://www.japan.travel/en/practical-coronavirus-information/in-case-of-emergency/
- Embajada de España en Tokio: https://www.exteriores.gob.es/Embajadas/Tokio/es/ViajarA/Paginas/Recomendaciones-de-viaje.aspx
Algunas páginas tienen antigüedad: comprobar que los teléfonos (línea de ayuda al visitante y objetos perdidos) siguen vigentes antes de publicar.

## Archivos tocados (bajo p/<ruta privada>/assets/)
js/descubre.js, js/descubre-datos.js (nuevos), js/guias.js (ruta), js/app.js (menú «Descubre Japón» y bloque de tres tarjetas en la portada), js/globales.js (búsqueda y revelado), css/app.css; api/_conocimiento.js (entrada del asistente). También, fuera de Descubre Japón: voz MP3 en móvil, fotos de ambientación en señales.

## Medición
Se registran en el log local de la demo: descubre_open, descubre_item, descubre_save. No hay analítica real conectada (es demo). Eventos recomendados por el plan para producción: descubre_view, experience_open, item_open, quiz_complete, interest_save, selection_copy, linked_guide_open, configurator_open (hoy solo existen los tres primeros equivalentes).

## Comprobaciones hechas
Navegador automatizado a 390 y 1280 px: cada experiencia carga, filtros e interacciones responden, sin errores de consola, sin scroll horizontal, un H1, botones con nombre. No hecho: prueba en iPhone/Android reales, lector de pantalla, medición de rendimiento, comprobación en Vercel desplegado.

## Pendiente (no verificado o no hecho)
- Revisión editorial y de japonés por nativo de todos los textos; revisión legal de los avisos.
- Fotos o ilustraciones propias con derechos; hoy no hay imágenes en las experiencias.
- Comprobar teléfonos de la experiencia 09 y revisar los 18 lugares de la 08.
- Meta description por vista (la demo es una SPA y solo fija el título).
- Enlazar linked_guide_open con guías reales y un enlace al configurador cuando Japonal confirme la URL.
- Integración con CRM y correos de seguimiento (los intereses guardados hoy no salen del navegador).
- Prioridad P0 de la auditoría del sitemap: «Experiencias» como entrada principal del menú, hub y 11 fichas (ver PENDIENTES.md).
