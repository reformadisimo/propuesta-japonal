# Japón en el bolsillo: verificación y pruebas (29/11/2026)

URL revisable: `/p/<hash>/japon-en-el-bolsillo/` (noindex). Archivos: `japon-en-el-bolsillo/index.html`, `assets/bolsillo/datos.js`, `assets/bolsillo/bolsillo.js`; bloque `#bolsillo` en `propuesta/`.

## Pruebas Q01 a Q14 (Chromium, 320, 375, 430 y 1280 px)
| Q | Estado | Nota |
|---|---|---|
| Q01 | pasa | 15 fichas, buscador, 7 categorías y ancla directa; sin tarjetas vacías |
| Q02 | pasa | maleta, andén, cajero, taxi, hospital, restaurante, perdí el tren, enviar maleta, sin datos |
| Q03 | pendiente | el botón apunta a fuente oficial; falta el desactivado automático si la URL falla (requiere comprobación periódica, ver calendario de mantenimiento) |
| Q04 | pasa | SmartEX recomendado como web desde España; Suica móvil solo iPhone y países sin restricción |
| Q05 | pasa | Google Maps offline sin promesa de transporte público ni a pie |
| Q06 | pasa | la ficha de envío exige comprobar antelación y recepción en el alojamiento |
| Q07 | pasa | 110, 119, hotline JNTO y emergencia consular; sin CTA ni formulario en la ficha |
| Q08 | parcial | copiar y compartir conserva el ancla; falta probar la apertura desde WhatsApp en móvil real |
| Q09 | pasa | sin desbordamiento ni controles fijos que tapen contenido |
| Q10 | parcial | la ficha se conserva por ancla; la categoría elegida no se guarda en la URL |
| Q11 | pasa | enlaces a internet, pagar, takkyubin, japonés y costumbres, parques; rutas de la demo por validar en producción |
| Q12 | pasa | bloque en la propuesta, enlaza a la muestra, sin ratios inventados |
| Q13 | pasa | fecha de revisión visible y aviso si pasan 180 días |
| Q14 | pasa | noindex, sin correo ni leads, sin analítica, sitemap sin tocar |

## Fuentes: confirmado o no
- Hotline JNTO 050-3816-2787 (+81-50-3816-2787), 24 h, inglés, chino y coreano: confirmado (japan.travel). Aparece además un centro TIC 050-3416-0010 desde 1/4/2026, 9:00 a 17:00; no incluido.
- Policía 110 y bomberos/ambulancia 119: confirmado (JNTO).
- Emergencia consular Embajada de España en Tokio +81-80-4368-2817, 24 h, solo españoles con problema grave: confirmado (exteriores.gob.es). Pasaporte perdido: denuncia policial recomendada: confirmado.
- Google Maps sin conexión: sin transporte público, bici ni a pie: confirmado (soporte de Google).
- Welcome Suica Mobile: solo iPhone y Apple Watch, saldo 180 días sin reembolso, restricciones legales en algunos países, tarjeta a nombre propio: confirmado (JR East).
- SmartEX: app lanzada en EE. UU., Australia, Singapur, Hong Kong (y Malasia según GLTJP); disponibilidad en España NO confirmada. FAQ oficial no muestra la respuesta. Pendiente de Japonal.
- GO taxi: registro con SMS; verificación con pasaporte y selfie si no llega (centro de ayuda GO); números extranjeros desde 11/2023 (medios no oficiales). Cargos para extranjeros según medios no oficiales: tratado como aviso.
- Seven Bank: logos aceptados y aviso de que alguna tarjeta puede no funcionar: confirmado (sevenbank.co.jp). Comisiones del emisor: aviso.
- Yamato TA-Q-BIN: sin URL oficial de Yamato verificada; plazos solo de fuentes de aeropuerto y secundarias. No se publican plazos exactos ni precios.
- TableCheck y Tabelog: confirmados. Tabelog para visitantes: solo menús cerrados y tarjeta de crédito registrada (nota de prensa de 2024), inglés, chino y coreano.
- ecbo cloak: servicio privado, app y web en inglés; no es recomendación oficial.
- Disney (cuenta MyDisney, no compatible con algunos dispositivos como tablets) y USJ (entrada con turno inválida si se desinstala la app): confirmado en páginas oficiales.
- Google Translate: sin verificar; la ficha no afirma funciones concretas.
- AEPD y LSSI art. 21 y 22 (consentimiento previo y baja sencilla): confirmado; relevante si Japonal añade captación por correo. La muestra no recoge datos.

## Pendiente de Japonal
SmartEX con tarjeta española; enlace oficial de Yamato y plazos; módulo de conversación (solo propuesta); validar textos y fuentes; decidir si mantienen 7 categorías (el PDF dice seis y detalla siete).
