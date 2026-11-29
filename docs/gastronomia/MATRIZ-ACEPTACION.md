# Japón a la carta: matriz de aceptación (29 nov 2026)

Criterios del Plan Maestro (pág. 14), con el resultado real. «Pasa» solo si lo he comprobado; «parcial» si se comprobó una parte; «pendiente» si no se ha probado o no existe.

| Criterio | Resultado | Evidencia o motivo |
|---|---|---|
| Test editable y resultados coherentes | Pasa | Test de 6 pasos; se pueden cambiar filtros sin rehacerlo; recuentos comprobados contra los datos (Kioto 6, okonomiyaki en Osaka 7, Kanazawa 12, udon 2) |
| Cero coincidencias con explicación | Pasa | Con un filtro imposible o una alergia se muestra qué falta y no se relaja la alergia |
| Alergia desconocida no recomendada | Pasa | Con alergia o dieta, ningún local se recomienda; solo aparece aparte «por consultar» si el usuario lo pide |
| Mapa y lista sincronizados | Pasa | Seleccionar un punto del mapa selecciona la ficha; 35 puntos sin solapes de etiqueta |
| Filtros con teclado | Pendiente | Los puntos del mapa tienen tabindex y rol de botón; no se ha hecho recorrido completo con teclado ni lector de pantalla |
| Móvil | Parcial | Sin desbordes a 360 y 1280 px en Chrome simulado; falta dispositivo real, Safari y Firefox |
| Datos sin duplicados | Parcial | El cargador de Overture deduplica por nombre y distancia y está probado con datos sintéticos; en la demo no hay duplicados conocidos entre los 35 |
| Cierres y errores | Pendiente | Los estados de cierre y de error de conexión solo existen como regla; no hay datos en vivo |
| Favoritos y retorno | Pasa | Se guardan en la sesión del navegador y se recuperan en el buscador |
| Ningún envío de datos sensibles | Parcial | No hay ninguna llamada de red con datos del test y todo se guarda en sessionStorage; falta una revisión con herramientas de red |
| Claves fuera del cliente | No aplica | No hay ninguna clave ni conexión |
| Presupuesto y bloqueo de exceso | Pendiente | Documentado en CUENTAS-LICENCIAS-PRESUPUESTO.md; no hay adaptador con límite implementado |
| Licencia y atribución por campo | Parcial | El cargador guarda licencia y procedencia por registro, no por campo |
| noindex privado | Pasa | Etiqueta noindex en las páginas de Japón a la carta |
| Protección de las 224 URLs | Parcial | El rastreo de 137 páginas de la demo no da enlaces rotos ni errores; no se ha contrastado campo a campo con las 224 originales |
| API operativa | No aplica | Ninguna conexión externa activa; no se declara ninguna |

## Partes del Plan Maestro no construidas
- Modelo de datos con tablas (restaurante, registro de fuente, nota editorial, hecho de servicio, hecho dietético, adaptadores en directo): solo está el cargador de Overture, sin base de datos.
- Páginas de regiones y de platos, «Japón por sabores» con las 47 prefecturas, «Selecciones de Japonal».
- «Comer con necesidades especiales», con las tarjetas bilingües del JNTO y el botón «Mostrar mi necesidad al personal» (requiere texto validado por un experto en japonés).
- Botón «Abrir reserva oficial», «Cerca de mí» y «Buscar en esta zona».
- Solicitar a Japonal sus listas de más de 500 establecimientos.
- Enlaces en ambos sentidos con /viajar-a-japon/comida-japon/ y /l/comer-en-japon/.
