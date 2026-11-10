# Ebony dev.6: procedimiento de validación en CEP

**Estado:** revisión 2 (2026-11-10), **ejecutada el 2026-11-10**: resultado en `EBONY_DEV6_VALIDACION_CEP.md`. El RC está restaurado (`b36f3d89…`).
**Revisión 2:** resuelve las reservas R1–R6 de la auditoría de preparación del 2026-11-10 (veredicto previo: APTO CON RESERVAS). No cambia el producto, la versión, el bundle, los motores, la interfaz ni los goldens.

**Condiciones para empezar:**
- tu autorización expresa, con fecha
- documentos guardados
- Illustrator cerrado

**Versión a probar:** `3.0.1-dev.6`, `main.js` `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` (`tests/golden/producto-3.0.1-dev.6.SHA256SUMS`).

## 1. Herramientas

`.scratch/` no está versionado: los scripts locales solo existen en esta máquina. Antes de usarlos se comprueba su identidad (paso 2 de la secuencia).

| Herramienta | Versionada | Función |
|---|---|---|
| `.scratch/ebony/cep-dev6-comun.sh` | No | Constantes con las huellas **completas** (las de dev.6 se contrastan con el golden al cargarse), rutas absolutas y comprobaciones compartidas: Illustrator (R3), puerto, slot RC, protegidas, respaldos |
| `.scratch/ebony/cep-dev6-paso1.sh` | No | R1: comprobaciones de solo lectura → respaldo nuevo `cep-rollback-dev6` → retirada del RC → instalación de dev.6. `--ensayo` no escribe nada |
| `.scratch/ebony/cep-dev6-retirar.sh` | No | R3: retira **solo** dev.6 exacta (nunca el RC), con Illustrator comprobado dos veces. `--ensayo` |
| `.scratch/ebony/baterias-vacio-dev6.sh` | No | R2: las tres baterías en secuencia con el slot vacío y códigos de salida reales |
| `.scratch/ebony/restaurar-rc-dev6.sh` | No | R3: envuelve `restaurar-rc.sh` (sin cambios) y añade la comprobación de Illustrator, el slot vacío, el respaldo y `verify-isolation.sh` con ruta absoluta. `--ensayo` |
| `.scratch/ebony/restaurar-rc.sh` | No | Restauración ya validada el 2026-11-03, -05 y -09. **Sin cambios** |
| `tools/a4/ebony-cep.mjs` | Sí | Conductor del panel real: `estado` (R5, R6) y el comando nuevo `material` (R4) |
| `tools/a4/a4-experimental.sh` | Sí | Instalador genérico. **Sin cambios.** No comprueba si Illustrator está abierto: **invocarlo directamente (`install` o `uninstall`) no está autorizado en esta validación**; solo a través de `cep-dev6-paso1.sh` y `cep-dev6-retirar.sh` |

**Huellas de los scripts locales** (comprobar con `shasum -a 256 -c`, desde `.scratch/ebony/`):

```
dd5ac3248c267fc80627ebb5c4bf6d00ab779b0c9fa381cb333fd88015d73705  cep-dev6-comun.sh
d8ca915658240362872701fba6823b325d349a7445c66f1c33c7732d029d8bc9  cep-dev6-paso1.sh
8e787377ccf048e91de5fa2fecf62efed298b9c124923441d0a31a2e78ed0974  cep-dev6-retirar.sh
4cd02abef56b1f44af904cb57aa43429a54d52b377697503c3d318568eafc1eb  restaurar-rc-dev6.sh
ff1a55bb59f43adae885a055fa68980054ea1f5667502f177f7fe80120e5616f  baterias-vacio-dev6.sh
3cc922aaa54399b695586c0c8ec397aed3b854f029894f5d84572ef692292a83  restaurar-rc.sh
```

### 1.1 Diferencias con el procedimiento de dev.5

| # | dev.5 (`cep-dev5-paso1.sh`, `baterias-vacio.sh`, `restaurar-rc.sh`) | dev.6, revisión 2 |
|---|---|---|
| R1 | Huellas truncadas a 16 caracteres; rutas relativas al directorio de trabajo; el nuevo respaldo solo se comparaba con el del 2026-11-03; `huellas.txt` copiado del primer respaldo | Huellas completas, contrastadas con el golden; rutas absolutas y repositorio comprobado; comparación con los **tres** respaldos anteriores (2026-11-03, -05 y -09), con su `rc.tar` verificado; `huellas.txt` medido de nuevo; snapshot comparado con el del 2026-11-09; `mkdir` sin `-p` (nunca reutiliza un respaldo); el bundle se verifica con una construcción en un directorio temporal, sin reescribir `dist-experimental/`; tras instalar, el slot debe ser el golden salvo `.debug`, con el puerto 8089. Si la instalación falla, retira lo instalado y restaura el RC |
| R2 | `salida=$?` se leía **después** de `$(date)`: siempre 0 (por eso el fallo transitorio de la batería histórica del 2026-11-09 figuró como `salida=0`). Escribía `dev5-run-*.txt` | El código se captura en la línea siguiente a la batería; cada batería debe dar 0, **y** su registro debe tener su línea de éxito y ningún marcador de fallo (`✖`, `CON FALLOS`, `HAY FALLOS`); Illustrator cerrado y slot vacío antes y después de cada una; resultados en `.scratch/dev6/baterias-vacio-<UTC>/` (carpeta nueva, `resumen.tsv`, `ESTADO`, `SHA256SUMS`); salida 1 si algo falla |
| R3 | La comprobación de Illustrator solo existía al principio del paso 1 y en `restaurar-rc.sh` (sin anclar); la retirada de dev.5 se hacía llamando al instalador directamente | Comprobación anclada al ejecutable principal (y al nombre exacto del proceso) **inmediatamente antes** de retirar el RC, de instalar dev.6, de retirar dev.6 y de restaurar el RC, además de al empezar cada script. Si Illustrator está abierto, salida 3 sin tocar nada |
| R4 | El GLB de control se exportaba tras recargar el panel; el material aplicado sin reconstruir no llegaba al GLB en CEP | Comando `material`: Kraft → Blanco con clics reales y sin recargar ni reconstruir; si algo exportable cambia, no exporta; el GLB debe dar `cd799b59…` |
| R5 | Shift+clic podía dejar la base en P4 y el cambio «por la lista» a P4 era entonces P4→P4 | Shift+clic exige una base **distinta**; la lista elige una base distinta de la actual (P4 si se puede); ambos con el modelo plegado, para que el reinicio sea observable |
| R6 | La cámara se medía con la caja de píxeles de brillo ≥ 70, sin control de sensibilidad y comparando Blanco con Kraft | Ver §4: lienzo y DPR registrados, rejilla y etiquetas excluidas y comprobadas, cámara comparada siempre con el **mismo material**, controles de sensibilidad y veredicto NO CONCLUYENTE |
| — | `glb` leía un archivo anterior si el destino ya existía | `glb` se niega si el destino existe (el diálogo pediría reemplazarlo) |

## 2. Secuencia

Cualquier `ALTO`, `FALLA` o `NO CONCLUYENTE` detiene la secuencia. Si dev.6 ya está instalada, se sigue igualmente por 13 → 14 → 16 (retirar y restaurar el RC) antes de analizar nada.

| # | Quién | Paso | Debe dar |
|---|---|---|---|
| 1 | Tú | Guardar y cerrar tus documentos, salir de Illustrator y autorizar con fecha | — |
| 2 | Yo | `cd .scratch/ebony && shasum -a 256 -c` con las huellas de §1 | 6 × `OK` |
| 3 | Yo | `bash .scratch/ebony/cep-dev6-paso1.sh --ensayo` | `ENSAYO CORRECTO` |
| 4 | Yo | `bash .scratch/ebony/cep-dev6-paso1.sh --autorizado-por-usuario=AAAA-MM-DD` | `PASO 1 CORRECTO` |
| 5 | Tú | Abrir Illustrator **sin documentos** y el panel experimental | — |
| 6 | Yo | `node tools/a4/ebony-cep.mjs identidad --esperado=d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` | `coincide: true`, 0 errores |
| 7 | Yo | `node tools/illustrator/run-nivel0.mjs a4-open N0-A` (se niega si hay documentos abiertos) | N0-A abierto |
| 8 | Yo | `node tools/a4/ebony-cep.mjs estado` | `global: APRUEBA` (§3, puntos 1 a 9) |
| 9 | Tú | Revisar las capturas reales `estado-*` | — |
| 10a | Yo | `node tools/a4/ebony-cep.mjs preparar --plegado=60` y `node tools/a4/ebony-cep.mjs glb --nombre=dev6-sombra-60.glb` | `cd799b59…`, 0 errores |
| 10b | Yo | **Sin recargar:** `node tools/a4/ebony-cep.mjs material --nombre=dev6-sombra-60-tras-material.glb` | `veredicto: APRUEBA` (`cd799b59…`, 0 errores) |
| 11 | Yo y tú | Ventanas flotantes: `tamanos --etiqueta=dev6-flotante` (lo lanzo **solo** cuando vayas a redimensionar; termina con `tests/results/ebony-cep/STOP`) y `etiquetas --etiqueta=dev6-<tamaño>` | §3, punto 11 |
| 12 | Yo | `node tools/illustrator/run-nivel0.mjs a4-close` (solo cierra `N0-*`, sin guardar) | — |
| 13 | Tú | Salir de Illustrator. Compruebo que el proceso principal terminó | — |
| 14 | Yo | `bash .scratch/ebony/cep-dev6-retirar.sh --ensayo` y después `--autorizado-por-usuario=AAAA-MM-DD` | `RETIRADA CORRECTA` |
| 15 | Yo | `bash .scratch/ebony/baterias-vacio-dev6.sh` | `ESTADO GLOBAL: CORRECTO` |
| 16 | Yo | `bash .scratch/ebony/restaurar-rc-dev6.sh --ensayo` y después `--autorizado-por-usuario=AAAA-MM-DD` | `RESTAURACIÓN CORRECTA` |
| 17 | Tú y yo | Reabrir el panel; `identidad --esperado=b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428` | `coincide: true` |
| 18 | Yo | Informe único, evidencia anonimizada en `docs/ui/evidencia/dev6-cep/` (separada de la de banco) y commits locales. Me detengo | — |

**Rollback:** el estado de reposo es el RC. Restaurar solo desde `cep-rollback-dev6` verificado (`restaurar-rc-dev6.sh`). Si no pudiera restaurarse: detenerse y, con autorización, usar las copias del 2026-11-03, -05 o -09 (idénticas) o reconstruir desde `git archive 7258524` o `release/tesseract-v3-3.0.0-rc.1/`.

## 3. Alcance y criterios

El conductor da un veredicto por punto (`veredictos` en `tests/results/ebony-cep/estado-*.json`): `APRUEBA`, `FALLA` o `NO CONCLUYENTE`. Solo `APRUEBA` cuenta como aprobado.

| # | Punto | Cómo se comprueba en CEP | Aprueba si |
|---|---|---|---|
| 1 | Shift+clic (`c1_shiftClic`) | Modelo plegado a 30°, clic real con Shift desde Plegado sobre un panel que **no** es la base | Base anterior ≠ nueva; la lista y «… · base Pn» la muestran; la pestaña sigue en Plegado; aparece «Base cambiada a Pn. El plegado se reinició.»; todas las filas pasan a 0° |
| 2 | Material conserva la pose (`c2_*`) | Plegado a 60° por clic, C3 seleccionado, órbita y zoom reales, clic en Kraft y vuelta a Blanco | Filas, base, pliegue seleccionado y general iguales con Kraft y tras volver; caja del modelo **con Blanco antes y después** idéntica (0 px) |
| 3 | Material repetido (`c3_*`) | Gris, Kraft y Blanco dos veces (termina en Blanco) | Pose y caja idénticas; un oyente por control |
| 4 | Espesor conserva la pose (`c4_*`) | Base distinta por la lista, general a 45°, pliegue seleccionado a 20°, cámara del usuario, 1,50 mm y vuelta a 0,25 mm | Filas, base, pliegue y general sin cambios. Caja: a 1,50 mm, desplazamiento ≤ 3 px (la silueta engorda); de vuelta a 0,25 mm, idéntica (0 px) |
| 5 | Sincronía (`c5_sincronia`) | Pliegue a 20° con el general a 45°; después el general a 30° por clic | «Mixto» y después «+30°» |
| 6 | KI-39 (`c6_ki39`) | Mensaje de material visible; elemento bajo el puntero y clics reales en Etiquetas y Ayuda de gestos, dos veces cada uno | Las tres herramientas son «propio»; 2 clics registrados en cada una; el mensaje sigue visible |
| 7 | Aviso de base (`c7_avisoBase`) | Cambio por la lista a una base **distinta** de la actual, con el modelo plegado | Base anterior ≠ nueva; aviso informativo «Base cambiada a Pn. El plegado se reinició.»; meta actualizada; filas a 0° y general «0°»; la pestaña no cambia |
| 8 | «Encuadrar» (`c8_encuadrar`) | Clic real tras la cámara del usuario | La caja cambia ≥ 12 px |
| 9 | Consola y selección (`c9_consola`) | DevTools durante toda la prueba | 0 errores |
| 10a | GLB de control | Diálogo nativo, sombra a 60° con N0-A, tras `preparar` | `cd799b59…` y 0 errores |
| 10b | GLB tras cambio de material (R4) | Desde el estado de 10a **sin recargar**: comprobación de una sola construcción, Blanco, ALL = 60 y espesor; Kraft → Blanco con clics reales; nada exportable cambia (filas, base, general, ALL, espesor, arte, meta, pliegue seleccionado, número de construcciones) | `cd799b59…` y 0 errores. Si alguna precondición o comprobación falla, el comando **no exporta** (`NO EJECUTADO` o `FALLA`); no se retoca el estado para forzar la coincidencia. El GLB y su huella se guardan aparte (`/private/tmp/tesseract_ebony/dev6-sombra-60-tras-material.glb` y `material-*.json`) |
| 11 | Ventanas flotantes | 501×701, 601×701 y 601×799 | Visor ≥ 50 %, sin desbordes, mensaje bajo las herramientas |

## 4. Medición de la cámara en CEP (R6)

En CEP no hay acceso al estado interno. La cámara se compara con la **caja del modelo en el lienzo** (píxeles con brillo ≥ 70); los ángulos, con las filas de pliegue. Son medidas **de CEP**, distintas de las del banco, que compara el estado interno completo (`tests/producto/ebony-estado.test.mjs`, `estado-vista.test.mjs`) y no sirve como evidencia CEP.

| Aspecto | Regla |
|---|---|
| Lienzo y DPR | Se registran el tamaño del lienzo en píxeles físicos y en CSS, el `devicePixelRatio` y la ventana (`lienzo` en el JSON) |
| Silueta | Paneles, bisagras y pliegue resaltado: brillo ≥ 70 sobre el fondo del visor (`#151414`, brillo 21) |
| Rejilla | `#55514F` con opacidad 0,38 ⇒ brillo ≈ 45–55. En cada medida, `maxFueraSilueta` (brillo máximo fuera de la caja ampliada 3 px) debe ser < 70; si no, la medida no es válida |
| Overlays DOM | Mensaje, ayuda y menú no están en el lienzo WebGL; la lectura del lienzo no los ve |
| Etiquetas | Son sprites **dentro** del lienzo: se exige «Etiquetas» apagado y se esperan 2,3 s tras cada cambio de base (la etiqueta temporal de la base dura 2 s) |
| Mismo material | La silueta por brillo depende del color: en el ensayo de banco del 2026-11-10, Kraft frente a Blanco movió la caja 1 px **sin** mover la cámara (el 23 % de la silueta está entre 60 y 80 de brillo). Por eso la cámara se compara siempre con el mismo material antes y después; la medida con Kraft queda como dato informativo (`cajaConKraftPx`) |
| Controles de sensibilidad | Las dos órbitas manuales deben mover la caja (≥ 2 px) y «Encuadrar» ≥ 12 px |
| Tolerancia de espesor | 3 px a 1,50 mm (en banco: 1 px). Se justifica solo si queda ≤ 1/4 del efecto de «Encuadrar» (≥ 12 px; en banco, 67 px). La comprobación decisiva es la vuelta a 0,25 mm, con 0 px |
| Veredicto | `FALLA` si la caja se mueve más que la tolerancia; `APRUEBA` solo si además las medidas son válidas y los controles pasan; en cualquier otro caso, `NO CONCLUYENTE`, **nunca** `APRUEBA` |

## 5. Ensayos de las herramientas (2026-11-10, sin instalar nada)

| Ensayo | Resultado |
|---|---|
| Sintaxis (`bash -n`, `node --check`) | Correcta en los 5 scripts nuevos y en el conductor |
| R2: 12 casos simulados (baterías falsas y slot simulado en un directorio temporal) | 12/12: correcto ⇒ CORRECTO y 0; fallo de una batería, éxito impreso con salida 3, salida 0 con «DRY-RUN CON FALLOS», tubería con `pipefail` que sale 5, fallo seguido de `date`, sin línea de éxito, primera fallida y el resto correctas, Illustrator que se abre durante una batería y slot no vacío ⇒ FALLIDO y 1; carpeta de resultados existente ⇒ rechazo sin sobrescribir; los registros de dev.5 quedan intactos. El patrón antiguo da `salida=0` con una batería que sale 1 |
| R1 y R3: 26 casos, en `--ensayo` o sobre copias del RC en un directorio temporal | 26/26: el ensayo real da `ENSAYO CORRECTO`; rechazos por fecha inválida, opción desconocida, respaldo dev.6 existente, slot que no es dev.6 (retirada), respaldo inexistente, `--respaldo` en modo real, Illustrator abierto (proceso simulado con la ruta del ejecutable principal) en los tres scripts y en la guarda previa a la retirada del RC, `main.js` alterado en 1 byte, permisos 755, sin `.debug`, archivo añadido, `rc.tar.sha256` incorrecto, copia distinta de la referencia y repositorio con cambios. El slot, las extensiones y los respaldos no cambiaron |
| R6: reglas de veredicto, 10 casos | 10/10, incluidos los `NO CONCLUYENTE` por control fallido, etiquetas, rejilla ≥ 70, borde y lienzo vacío |
| Conductor en banco (Chrome headless, escala 1,25, CEP simulado; no es CEP), tres ejecuciones, la última con el conductor definitivo | `estado`: global APRUEBA las tres veces, con resultados idénticos (base 0→2 por Shift+clic y 2→4 por la lista; espesor 1 px; Encuadrar 67 px; rejilla 55). `material` sin `preparar`: `NO EJECUTADO`; tras `preparar --plegado=60`: ciclo correcto sin reconstruir y sin cambios exportables. La exportación por el diálogo nativo solo existe en CEP |

## 6. Límites conocidos

- En CEP no hay acceso al estado interno (§4).
- El ensayo de banco usa `--sin-escala`: la conversión de coordenadas por DPR de CEP es la de los auxiliares que validaron dev.5 el 2026-11-09.
- `tests/run-all.sh`, línea 8: `tools/install.sh --dry-run | tail -1` sin `pipefail` no marca el fallo en ese paso. La prueba Node «dry-run correcto» sí lo detecta, y `baterias-vacio-dev6.sh` rechaza el marcador «DRY-RUN CON FALLOS». No se modifica (la batería histórica usa el texto congelado).
- Con la pantalla bloqueada los menús de Illustrator se desactivan; a veces hay que reiniciarlo para que el panel aparezca.

## 7. Fuera de alcance

KI-38, KI-05, KI-06, B4 (signo visible), B5, B6, las etapas D a G y dev.7.
