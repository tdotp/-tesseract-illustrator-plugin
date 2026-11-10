# Ebony dev.6: procedimiento de validación en CEP

**Estado:** preparado, **sin ejecutar**. El RC sigue instalado (`b36f3d89…`).

**Condiciones para empezar:**
- tu autorización expresa, con fecha
- documentos guardados
- Illustrator cerrado

**Versión a probar:** `3.0.1-dev.6`, `main.js` `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` (`tests/golden/producto-3.0.1-dev.6.SHA256SUMS`).

**Protocolo:** es el de `dev.5` (`EBONY_A2_DEV5_VALIDACION_CEP.md`), con dos cambios: el comando `estado` sustituye a `visor`, y la comprobación de Illustrator se repite antes de las baterías y antes de restaurar.

## Piezas

| Pieza | Comprobación | Límite |
|---|---|---|
| Conductor `tools/a4/ebony-cep.mjs`, comando `estado` | Ensayo en banco con escala 1,25 (resultado en el informe de `dev.6`) | Chrome headless, no CEP |
| Comandos `identidad`, `preparar`, `glb`, `tamanos` y `etiquetas` | Los mismos que validaron `dev.5` el 2026-11-09 | — |
| Copia, retirada e instalación | Las de `dev.5` con otra huella y otra carpeta de copia (`cep-rollback-dev6`) | Se preparan solo tras tu autorización |
| Restauración | `ROLLBACK=.scratch/ebony/cep-rollback-dev6 .scratch/ebony/restaurar-rc.sh` | La misma que restauró el RC el 2026-11-09 |
| Aislamiento tras restaurar | `TESS_DIST_EXP_DIR` con **ruta absoluta** a `release/tesseract-v3-3.0.0-rc.1/extension` y `tools/verify-isolation.sh --experimental-instalado` | Con ruta relativa da una falsa alarma |

## Secuencia

| # | Quién | Paso |
|---|---|---|
| 1 | Tú | Guardar y cerrar tus documentos, salir de Illustrator y autorizar con fecha |
| 2 | Yo | **Preflight de solo lectura.** Comprueba: procesos, puerto 8089, huellas del slot RC, copias del 2026-11-03 y del 2026-11-09, plugin original, `TesserArt_Validator`, snapshot, `PlayerDebugMode`, repositorio y build. Si algo difiere, me detengo |
| 3 | Yo | **Respaldo exacto** del RC en `cep-rollback-dev6`, comparado con el slot y con las copias anteriores; retirar el RC; instalar `dev.6`; comprobar `main.js` en disco y que el plugin original y el validador no cambian |
| 4 | Tú | Abrir Illustrator **sin documentos** y el panel experimental |
| 5 | Yo | Comprobar el código **en memoria**: `identidad --esperado=d8bcceb9` |
| 6 | Yo | Abrir el N0-A desechable: `run-nivel0.mjs a4-open N0-A` |
| 7 | Yo | **Estado de interacción:** `ebony-cep.mjs estado` |
| 8 | Tú | Revisar las capturas reales `estado-*` |
| 9 | Yo | **GLB de control:** `preparar --plegado=60` y `glb`. Debe dar `cd799b59…` y 0 errores |
| 10 | Yo y tú | **Ventanas flotantes:** `tamanos` y `etiquetas`. Lanzo el observador **solo** cuando vayas a redimensionar |
| 11 | Yo | Cerrar N0-A sin guardar |
| 12 | Tú | Salir de Illustrator. Compruebo que el proceso principal terminó |
| 13 | Yo | Retirar `dev.6` y ejecutar las tres baterías con el slot vacío, comprobando antes que Illustrator sigue cerrado |
| 14 | Yo | **Restauración exacta** del RC, comprobando antes otra vez que Illustrator está cerrado. Después: huellas, `diff -r`, `SHA256SUMS`, permisos, snapshot y `verify-isolation.sh` |
| 15 | Tú y yo | Reabrir el panel y confirmar en memoria `b36f3d89…` |

Si alguna huella o condición de integridad falla, me detengo y restauro el RC.

## Alcance y criterios

| # | Punto | Cómo se comprueba en CEP | Aprueba si |
|---|---|---|---|
| 1 | Shift+clic | Clic real con Shift sobre un panel desde Plegado | La base cambia, la pestaña sigue en Plegado y aparece «Base cambiada a Pn. El plegado se reinició.» |
| 2 | Material conserva la pose | Plegado a 60° por clic; C3 seleccionado; órbita y zoom reales; clic en Kraft | Las filas de pliegue, la base, el pliegue seleccionado y el plegado general no cambian; la caja del modelo en el lienzo es idéntica |
| 3 | Material repetido | Gris, Blanco y Kraft dos veces | Pose y caja idénticas; un oyente por control |
| 4 | Espesor conserva la pose | Base P4 por la lista, plegado general a 45°, pliegue seleccionado a 20°, cámara del usuario, espesor 1,50 mm y vuelta a 0,25 mm | Filas, base, pliegue seleccionado y general sin cambios. Caja del modelo: a 1,50 mm se desplaza como mucho 3 px (la silueta es más gruesa) y al volver a 0,25 mm es idéntica |
| 5 | Sincronía | Pliegue a 20° con el general a 45°, y luego el general a 30° por clic | Muestra «Mixto» y después «+30°» |
| 6 | KI-39 | Mensaje de material visible; elemento bajo el puntero y clics reales en Etiquetas y Ayuda de gestos, dos veces cada uno | Las tres herramientas son «propio»; los clics les llegan; el mensaje sigue visible |
| 7 | Aviso de base | Cambio por la lista | Aviso informativo, sin bloquear |
| 8 | «Encuadrar» | Clic real tras la cámara del usuario | La caja del modelo cambia, porque recupera el automático |
| 9 | Consola y selección | DevTools durante toda la prueba | 0 errores |
| 10 | GLB de control | Diálogo nativo, sombra a 60° con N0-A | `cd799b59…` y 0 errores. `dev.6` no cambia el GLB de un estado exportable idéntico |
| 11 | Ventanas flotantes | 501×701, 601×701 y 601×799 | Visor ≥ 50 %, sin desbordes, mensaje bajo las herramientas |

**Límite conocido:** en CEP no hay acceso al estado interno. La cámara se compara con la caja del modelo en el lienzo, que es idéntica si no se reencuadra, y los ángulos con las filas de pliegue. El banco sí compara el estado interno completo (`tests/producto/ebony-estado.test.mjs`).

## Fuera de alcance

KI-38, KI-05, KI-06, B4 (signo visible), B5, B6 y las etapas D a G.
