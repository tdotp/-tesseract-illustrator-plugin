# Ebony dev.6: validación en Illustrator CEP real

**Fecha:** 2026-11-10 · **Autorización:** 2026-11-10, efectiva tras la confirmación del usuario de documentos guardados e Illustrator cerrado.
**Versión validada:** `3.0.1-dev.6`, `main.js` `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a`.
**Procedimiento:** `EBONY_DEV6_PROCEDIMIENTO_CEP.md`, revisión 2 (repositorio en `b3fce4f`).
**Entorno:** Illustrator 30.8.2, CEP 12.1.1, Chromium 99.0.4844.84, three.js r132, macOS, escala 1,25, panel flotante.
**Evidencia:** `docs/ui/evidencia/dev6-cep/`. Todo es **CEP real**, salvo lo marcado como banco.

**Veredicto: APROBADA CON RESERVAS.** · **Cierre:** el usuario cerró dev.6 el 2026-11-11 (`EBONY_DEV6_CIERRE.md`).
- Los 11 puntos obligatorios del procedimiento aprueban en Illustrator real, ninguno como no concluyente.
- El RC está restaurado y confirmado en memoria.
- Las reservas no son fallos, sino límites de evidencia (§9): en CEP no se pueden medir los recursos GPU ni el GLB a 1,50 mm, que quedan con evidencia de banco.

## 1. Cronología (UTC)

| Hora | Paso | Resultado |
|---|---|---|
| 19:05 | Preflight | Detenido: Illustrator abierto y sin confirmación. No se tocó nada |
| 19:11 | Confirmación del usuario. Huellas de los 6 scripts y `cep-dev6-paso1.sh --ensayo` | 6 × OK; `ENSAYO CORRECTO` |
| 19:11 | `cep-dev6-paso1.sh --autorizado-por-usuario=2026-11-10` | `PASO 1 CORRECTO` (§2) |
| 19:14 | Identidad en memoria de dev.6 | `d8bcceb9…`, coincide |
| 19:15 | N0-A abierto; `estado` | Global APRUEBA |
| 19:16 | `preparar --plegado=60`, `glb` y `material` | GLB `cd799b59…` dos veces |
| 19:17 | `etiquetas` a 601×701 y `tamanos` | Correctos |
| 19:29–19:39 | Mensaje bajo las herramientas, por tamaño | Aprueba en 4 tamaños tras corregir el estímulo (§8) |
| antes de 19:50 | N0-A cerrado sin guardar; el usuario sale de Illustrator | 0 documentos; proceso principal terminado |
| 19:50 | `cep-dev6-retirar.sh` (ensayo y real) | `RETIRADA CORRECTA`, slot vacío |
| 19:50–20:17 | `baterias-vacio-dev6.sh` | `ESTADO GLOBAL: CORRECTO` |
| 20:17 | `restaurar-rc-dev6.sh` (ensayo y real) | `RESTAURACIÓN CORRECTA` |
| 21:01 | Identidad en memoria del RC | `b36f3d89…`, coincide, marcador RC |

## 2. Instalación temporal y respaldo

- **Comprobaciones previas:** las de `registros/cep-paso1.txt`, todas OK.
  - repositorio limpio
  - construcción limpia = golden
  - `dist-experimental` = golden y sin `.debug`
  - slot = RC: árbol, `main.js`, manifest, `.debug`, permisos y `SHA256SUMS`
  - original y validador intactos
  - tres respaldos anteriores verificados
  - `PlayerDebugMode` = 1
- **Respaldo `cep-rollback-dev6`:**
  - idéntico al slot y a los respaldos del 3, 5 y 9 de noviembre;
  - `rc.tar` con sha256 `672577da…`;
  - snapshot igual al del 2026-11-09.
- **Retirada del RC e instalación de dev.6:** Illustrator se comprobó cerrado justo antes de cada una; ambas salieron con 0.
  - slot = golden de dev.6 salvo `.debug`, con el puerto 8089;
  - el plugin original y `TesserArt_Validator` no cambiaron.

## 3. Identidad del código en memoria

`Debugger.getScriptSource` del `main.js` cargado por CEP (`medidas/identidad-dev6.json`):
- sha256 `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a`, 281 702 bytes
- extensión `com.tato.tesseract.v3.experimental.panel`
- marcadores Ebony y plegado general, sin el marcador RC
- 0 errores de consola

## 4. Escenarios CEP (`medidas/estado.json`, N0-A)

**Lienzo:** 748×442 px físicos (599×354 CSS), DPR 1,25, ventana 601×701.

| # | Punto | Medida real | Veredicto |
|---|---|---|---|
| 1 | Shift+clic | Base P0 → P2 (distinta), pestaña Plegado → Plegado, «Base cambiada a P2. El plegado se reinició.», meta «base P2», filas de 30° a 0°, general «0°» | APRUEBA |
| 2 | Material conserva la pose | Filas `-60 60 60 -60 60 -60 60 -60 -60 -60`, base P2, «Pliegue C3 · P7 → P9 · -60°» y «+60°» idénticos con Kraft y al volver a Blanco. Caja con Blanco antes y después: `[233,107,533,325]` en ambos casos (0 px) | APRUEBA |
| 3 | Material repetido | 2 × Gris, Kraft y Blanco: pose y caja idénticas (0 px); un oyente por control (6 controles) | APRUEBA |
| 4 | Espesor | Base P4, filas `20 45 -45 45 45 -45 45 -45 -45 -45` (signos y valores conservados), «Mixto», «Pliegue C0 · P4 → P5 · +20°». A 1,50 mm la caja se desplaza 2 px (tolerancia 3); al volver a 0,25 mm, 0 px | APRUEBA |
| 5 | Sincronía | «Mixto» con el pliegue a 20° y el general a 45°; «+30°» tras el general a 30° | APRUEBA |
| 6 | KI-39 | Encuadrar, Etiquetas y Ayuda de gestos son «propio» con «Material aplicado: Kraft.» visible; 2 clics registrados en cada una; el mensaje sigue visible | APRUEBA |
| 7 | Aviso de base por la lista | P2 → P4 (distinta), aviso informativo exacto, meta «base P4», filas a 0°, general «0°», pestaña sin cambios | APRUEBA |
| 8 | «Encuadrar» | Caja `[268,87,533,328]` → `[203,75,544,390]`: 65 px | APRUEBA |
| 9 | Consola y selección | 0 errores de consola y 0 errores de selección | APRUEBA |
| 10a | GLB de control | `cd799b59ef81eccd9b344b795f2f14ad9b0041cbb3ff7a54bbbd3202cf019b1f`, 54 672 bytes, 0 errores | APRUEBA |
| 10b | GLB tras cambiar el material (R4) | Ver §5 | APRUEBA |
| 11 | Ventanas flotantes | Ver §6 | APRUEBA |

**Medida de la cámara (R6):**
- **Controles de sensibilidad:** las dos órbitas manuales movieron la caja 65 y 47 px, y «Encuadrar» 65 px.
- **Tolerancia de espesor:** 3 px, por debajo de 1/4 del efecto de «Encuadrar» (65/4 ≈ 16 px).
- **Rejilla:** brillo máximo fuera de la silueta 55, por debajo del umbral de 70. Etiquetas apagadas en todas las medidas.
- **Silueta:** 36 615 píxeles; el 23 % está entre 60 y 80 de brillo.
- **Confirmado en CEP:** Kraft frente a Blanco mueve la caja 1 px sin mover la cámara (`cajaConKraftPx` = 1, informativo). Por eso la cámara se compara siempre con el mismo material.

**Capturas reales:** `capturas/estado-*.png`. `estado-2-material-kraft.png` era idéntica byte a byte a `estado-3-mensaje-y-herramientas.png` y no se conserva.

## 5. GLB

| Archivo | Estado | SHA-256 | Bytes | Errores |
|---|---|---|---|---|
| `dev6-sombra-60.glb` | Tras `preparar --plegado=60` (control) | `cd799b59ef81eccd9b344b795f2f14ad9b0041cbb3ff7a54bbbd3202cf019b1f` | 54 672 | 0 |
| `dev6-sombra-60-tras-material.glb` | Mismo estado, sin recargar, tras Blanco → Kraft → Blanco con clics reales | `cd799b59ef81eccd9b344b795f2f14ad9b0041cbb3ff7a54bbbd3202cf019b1f` | 54 672 | 0 |

**R4 (`medidas/material-r4.json`).**

Precondiciones, todas verdaderas:
- modelo en 3D
- una sola construcción desde la recarga
- Blanco
- ALL = 60

Referencia, Kraft y vuelta a Blanco:
- **Idénticos en todo:** filas `-60 -60 -60 -60 -60 -60 60 60 -60 60`, «+60°», base P0, espesor 0,25, «No art» y meta.
- **Construcciones:** 1 en las tres.
- **Cambios exportables:** ninguno.
- **Clics:** reales, con 0 errores.

No se ajustó ningún parámetro.

**Conservación:**
- Ambos GLB son idénticos byte a byte al ya versionado `docs/release/evidencia/maduracion/glb/real-sombra-60.glb`; por eso no se añade una tercera copia al repositorio.
- Las copias locales están en `.scratch/dev6/glb/`, que no está versionado. Las huellas, en `medidas/glb.SHA256SUMS`.

## 6. Ventanas flotantes y posición del mensaje

| Tamaño | Visor | Desborde | Barra, pestañas y pie | Mensaje bajo las herramientas (y del mensaje / fondo de las herramientas) | Herramientas reciben el puntero |
|---|---|---|---|---|---|
| 601×799 | 51,7 % | Ninguno | Visibles | Sí (141 / 132) | Las 3 |
| 601×701 | 50,6 % | Ninguno | Visibles | Sí (141 / 132) | Las 3 |
| 501×701 | 50,6 % | Ninguno | Visibles | Sí (141 / 132) | Las 3 |
| 501×799 | — | — | — | Sí (141 / 132), medida adicional | Las 3 |

- **Fuentes:** `medidas/tamanos.json` (las cuatro secciones en cada tamaño) y `medidas/mensaje-tamanos.json`. Capturas en `tamanos/` y `capturas/mensaje-dev6-*.png`.
- **Captura duplicada:** la de 601×701 era idéntica byte a byte a `capturas/material-2-blanco.png` (mismo estado de referencia), así que solo se conserva esta.
- **Etiquetas a 601×701:** se encienden y se apagan por clic real, con 0 errores (`medidas/etiquetas-601x701.json`).

## 7. Recursos y consola

- **Errores:** 0 de consola en identidad, `estado`, `glb` (×2), `material`, `etiquetas`, `tamanos` y la medida del mensaje; 0 errores de selección.
- **Oyentes:** uno por control tras 8 cambios de material, medidos antes del paso de espesor (`labels-toggle`, `fit-view`, `app-menu-trigger`, `global-message-close`, `apply-thickness-btn`, `material-preset`).
- **Reconstrucciones:** el material no reconstruye (1 construcción en R4).
- **Desbordes:** ninguno, ni controles bloqueados, en los tres tamaños.
- **Recursos GPU:** no se pueden medir en CEP (ver §9).

## 8. Retirada, baterías y rollback

- **Retirada de dev.6** (`registros/cep-retirar*.txt`): Illustrator comprobado cerrado al empezar y justo antes de borrar; el slot era dev.6 exacta; salida 0; slot vacío; protegidas intactas.
- **Baterías con el slot vacío** (`registros/baterias/`; `resumen.tsv`, `ESTADO`, `SHA256SUMS`):

| Batería | Salida | Línea de éxito | Marcadores de fallo | Detalle |
|---|---|---|---|---|
| General | 0 | `TODO EN VERDE` | 0 | Node 664: 663 pasan, 1 omitida, 0 fallos; navegador 148/148; producto 153/153; dry-run del instalador correcto |
| Experimental | 0 | `EXPERIMENTAL EN VERDE` | 0 | 465/465 |
| Histórica | 0 | `HISTÓRICO EN VERDE` | 0 | Node 663: 662 pasan, 1 omitida; navegador 148/148 |

  **ESTADO GLOBAL: CORRECTO.** Con el slot vacío no aparece ninguno de los 4 fallos E1 de aislamiento. Illustrator estuvo cerrado y el slot vacío antes y después de cada batería.
- **Restauración del RC** (`registros/cep-restaurar*.txt` y `registros/respaldo-dev6/`):
  - `main.js` `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428`
  - árbol `ecf2b3d4…`, manifest `c760989a…` y `.debug` `9cb00705…`
  - permisos `drwx------`
  - `SHA256SUMS` interno y `diff -r` con el respaldo, correctos
  - snapshot final = inicial
  - `verify-isolation.sh --experimental-instalado`, con ruta absoluta, en verde
  - original `2fc430e9…` y validador `2bae95d0…` intactos
- **RC en memoria tras reabrir** (`medidas/identidad-rc-restaurado.json`): `b36f3d89…`, 229 866 bytes, marcador RC, coincide, 0 errores.

## 9. Incidencias, repeticiones y limitaciones

**Incidencias.** Ninguna es del producto.

| # | Incidencia | Tratamiento |
|---|---|---|
| I-1 | Preflight con Illustrator abierto y sin confirmación | Detenido sin modificar nada; se reanudó tras la confirmación |
| I-2 | La herramienta local de medida del mensaje volvió a pulsar «Blanco» con Blanco activo. Como el estado no cambiaba, no apareció ningún mensaje y dos medidas resultaron inválidas (`mensaje: null`) | Se descartaron, no se cuentan como aprobadas (`medidas/mensaje-tamanos-intento1-sin-estimulo.json`). Se repitieron con Kraft → Blanco y aprueban |
| I-3 | Esa misma herramienta resolvía la raíz con `URL.pathname` («%20») y escribió sus resultados en una carpeta nueva `Tesseract%20v3` junto al proyecto | Se comprobó que solo contenía sus 6 archivos, se movieron a `tests/results/ebony-cep/` y se borró la carpeta. Herramienta corregida con `fileURLToPath` |
| I-4 | Dos pasos por 501×701 sin estabilizar (menos de 1,3 s) | Repetidos a petición; medidos |
| I-5 | Al cerrar N0-A, el evento Apple agotó su tiempo (−1712) | La comprobación posterior da 0 documentos; cierre sin guardar confirmado |

**Limitaciones y reservas:**
- **R-a. Recursos GPU.** En CEP no hay acceso a `renderer.info` ni al estado interno. La estabilidad de geometrías, texturas y memoria tras repetir materiales y 6 reconstrucciones de espesor es evidencia de **banco** (`tests/producto/ebony-estado.test.mjs`, 153/153 hoy). En CEP real solo constan los oyentes y la ausencia de errores.
- **R-b. GLB a 1,50 mm y con espesor restaurado.** No se exportó en CEP. Que «solo cambia la geometría del grosor» consta en CEP por la pose y la caja (2 px a 1,50 mm y 0 px al volver a 0,25 mm). La igualdad del GLB con una construcción desde cero y la vuelta al GLB inicial es evidencia de banco.
- **R-c. Sin artwork.** N0-A no tiene artwork («No art»): la cadena material + artwork no se ejercitó en CEP.
- Las medidas de cámara son de la caja en el lienzo; no sustituyen al estado interno del banco, ni a la inversa.

**Fuera de alcance:** KI-38, KI-05, KI-06, B4, B5, B6, las etapas D a G y dev.7.

## 10. Estado final

- **Slot experimental:** RC `3.0.0-rc.1` (`b36f3d89…`), confirmado en disco y en memoria.
- **dev.6:** no está instalada.
- **Plugin original y `TesserArt_Validator`:** sin cambios.
- **Respaldo `cep-rollback-dev6`:** se conserva en `.scratch/ebony/`.
- **Repositorio:** sin push, merge ni despliegue.
