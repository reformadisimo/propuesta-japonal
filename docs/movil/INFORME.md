# Móvil primero: informe de entrega (29-nov)

Estado: mejora parcial. No se declara 9,5 ni terminado. Todo medido en laboratorio (Chromium emulado), nada en dispositivo real ni en campo.

## Hecho
- Portada: precio visible («Desde 3.000 € por persona, con vuelos, orientativo») y dos caminos (Voy a viajar / Estoy en Japón).
- Zonas táctiles de 44 px en enlaces sueltos de páginas independientes (rutas con fallos: 174 a 8 de 206).
- Test «Descubre tu viaje»: sin el dock compitiendo; una pregunta por pantalla.
- Logo en WebP (24 KB).
- Propuesta: muestra móvil verificable (capítulo 2, `#movil-primero`), 4 capturas reales a 390 px enlazadas a la demo.

## Comprobaciones (P0, 320/360/375/390/430 px, Chromium emulado)
| Prueba | Resultado |
|---|---|
| Sin scroll horizontal a 390 px en 206 rutas | Pasa |
| Flujos portada, menú, ficha, volver; test, atrás; buscar; bolsillo, emergencias sin GPS (65 comprobaciones) | Pasa |
| Propuesta: 59 comprobaciones, axe | Pasa |
| iOS Safari y Android Chrome reales | Pendiente (solo Ig) |
| Aa 200 % en toda la demo | Pendiente (solo propuesta comprobada) |
| Teclado abierto, cookies, chat, barras fijas solapadas | Pendiente |
| Red lenta o cortada | Pendiente |
| Lector de pantalla | Pendiente |
| Regresión de escritorio / inventario | Parcial (inventario de la propuesta) |

## Lighthouse móvil (simulado, local)
Portada: rendimiento 69 a 73, LCP 8,9 s (objetivo 2,5 s: NO cumplido), TBT 260 ms, CLS 0, 1.668 a 1.611 KB. Ficha y test: LCP 8-9 s. Bolsillo: 100, LCP 1,4 s. Causas probables sin tratar: CSS bloqueante (112 KB), módulos de datos cargados al inicio, SPA con render en cliente, vídeo de portada.

## No hecho
Barra inferior Inicio/Buscar/Explorar/Mi viaje, menú con buscador arriba, ficha con acción única y etapas plegables, filtros de gastronomía en panel inferior, resultados de búsqueda agrupados con retorno a posición, srcset/AVIF, carga diferida de datos y vídeo.

## Capturas
`antes/` y `despues/` a 390 px en esta carpeta.
