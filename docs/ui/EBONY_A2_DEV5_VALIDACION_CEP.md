# Ebony A2: validación final de dev.5 en CEP

**Fecha:** 2026-11-09 (autorización 2026-11-09)
**Versión probada:** `3.0.1-dev.5`, código `046e082`, `main.js` `15b3606c…`
**Repositorio:** `b37508e` al empezar
**Entorno:** Illustrator 30.8.2 real, CEP 12.1.1, Chromium 99.0.4844.84, escala 1,25

## Resultado

Todos los puntos del alcance pasan en Illustrator real, con 0 errores de consola y 0 errores de selección. Las etiquetas de 10 px CSS se leen en la ventana mínima (501×701) y en la de trabajo (601×701). El GLB de control es idéntico byte a byte al de `dev.2` y `dev.3`.

`dev.5` está retirada. El RC está restaurado con todas sus huellas, y su código está confirmado en memoria. Hubo una incidencia en la batería histórica: 1 fallo transitorio que no se reproduce (ver «Incidencias»).

Toda la evidencia de este informe es de **CEP real**, en `docs/ui/evidencia/a2-dev5-cep/`. La de banco (Chrome) sigue aparte, en `a2-dev5/`.

## Antes de instalar

| Comprobación | Resultado |
|---|---|
| Illustrator | Esperé a tu confirmación; proceso principal cerrado y puerto 8089 libre |
| Preflight, repetido tras tu confirmación | Sin diferencias: slot RC, copia del 2026-11-03, plugin original, `TesserArt_Validator`, snapshot, `PlayerDebugMode`, repositorio y build |
| Copia nueva del RC (`cep-rollback-dev5`) | Idéntica al slot y a la copia del 2026-11-03 |
| Bundle instalado | `main.js` en disco `15b3606c…`; plugin original y validador idénticos |
| **Código en memoria** | `15b3606c…`, coincide, 0 errores de consola (`medidas/identidad-dev5.json`) |

Documento usado: N0-A desechable, cerrado sin guardar.

## Resultados funcionales en CEP real

Todos los clics son entrada de confianza de CDP, que atraviesa el hit-test de CEP. Las métricas se leen del lienzo real. «Ancho» y «alto» son la ocupación del modelo en el visor.

### Encuadre y plegado general

Material Blanco, ventana de 601×701:

| Plegado | Ancho | Alto | Toca borde | Blanco puro | Captura |
|---|---|---|---|---|---|
| 0° | 75,1 % | 69,5 % | No | 0 % | `visor-blanco-0` |
| +60° | 43,0 % | 71,5 % | No | 0 % | `visor-blanco-60` |
| +90° | 33,2 % | 71,3 % | No | 0 % | `visor-blanco-90` |
| −90° | 31,7 % | 71,5 % | No | 0 % | `visor-blanco--90` |

### Materiales, sin saturación

Luminancia del modelo: percentiles p10, p50 y p90 (0–255).

| Material | 60° | 90° | Blanco puro |
|---|---|---|---|
| Blanco | 114, 129, 248 | 127, 127, 168 | 0 % |
| Kraft | 89, 101, 190 | 98, 98, 124 | 0 % |
| Gris | 101, 194, 203 | 99, 99, 122 | 0 % |

En los seis casos la ocupación es de 33–43 % de ancho y 71 % de alto, sin tocar el borde. Capturas: `visor-{white,kraft,gray}-{60,90}`.

**Kraft frente a Artwork:** no se evaluó la fidelidad de color, como indicaste.

### Resto del alcance

| Alcance | Resultado | Evidencia |
|---|---|---|
| Rejilla, horizonte y suelo | Inspección visual de las capturas: la rejilla se ve tenue y se desvanece hacia el horizonte; el modelo no la atraviesa a ningún ángulo. La posición del suelo se midió en banco, 42/42 | Capturas de encuadre |
| Base y pliegue | Shift+clic fijó la base en P2 y Alt+clic seleccionó el pliegue C5; 0 errores de selección | `medidas/visor.json` |
| Órbita y zoom manuales | Funcionan, y la cámara manual se respeta | `visor-camara-manual` |
| «Encuadrar» | Recupera el encuadre desde la cámara manual: 79,5 % de ancho y 71,7 % de alto, sin tocar el borde | `visor-encuadrar` |
| Etiquetas a 601×701 | P0–P10 se leen, con P0 en crimson | `visor-etiquetas-60` |
| Etiquetas a 501×701, la ventana mínima | P0–P10 se leen, con P0 en crimson | `dev5-flotante-501x701-etiquetas` |
| Interruptor de etiquetas | Enciende y apaga (`aria-pressed` true y false) en ambos tamaños; a 601×701, la captura con las etiquetas apagadas es idéntica byte a byte a la de antes de encenderlas | `medidas/visor.json`, `medidas/etiquetas-501x701.json` |
| Inspector y navegación | Las cuatro secciones tienen el visor completo, la barra de plegado, las pestañas y el pie visibles, sin desborde horizontal | `visor-inspector-*`, `tamanos/` |
| Recursos únicos | Tras reconstruir dos veces, los oyentes de clic son los mismos (1 por control y 2 en `tab-btn-material`, como en el diseño) y el lienzo es idéntico | `medidas/visor.json` |
| Consola | 0 errores en `visor`, `glb`, `tamanos`, `etiquetas` e identidad | `medidas/*.json` |

**Legibilidad de las etiquetas:** cumplen a 10 px CSS en los tamaños reales de CEP, así que no hay defecto que registrar y no se tocaron.

### Ventanas flotantes reales

| Ventana | Visor | Barra, pie y pestañas | Desborde | Capturas |
|---|---|---|---|---|
| 601×799, máxima | 51,7 % | Visibles | Ninguno | `tamanos/dev5-flotante-601x799-*` |
| 601×701, de trabajo | 50,6 % | Visibles | Ninguno | `tamanos/dev5-flotante-601x701-*` |
| 501×701, mínima | 50,6 % | Visibles | Ninguno | `tamanos/dev5-flotante-501x701-*` |

### GLB de control

| Comprobación | Resultado |
|---|---|
| Pieza | Sombra a 60° con N0-A, exportada por el diálogo nativo |
| Archivo | `cd799b59…`, 54 672 bytes, 0 errores del verificador |
| Comparación | Igual byte a byte a `glb-sombra60.glb` y a `real-sombra-60.glb` |
| Conclusión | La nueva presentación (luces, rejilla, niebla y etiquetas) no entra en el GLB |

Evidencia: `glb-hoja-guardar` y `medidas/glb.json`.

## Incidencias

1. **El observador de tamaños expiró.** El primer intento llegó a su límite de 2 horas sin que se redimensionara el panel, y solo dejó 601×701. Lo relancé cuando ibas a redimensionar y capturó 601×799 y 501×701.
2. **N0-A ya estaba cerrado.** Al ir a cerrarlo, Illustrator no tenía ningún documento abierto, así que no quedó nada sin guardar.
3. **Illustrator se reabrió durante las baterías.** Ocurrió a las 12:39, durante la batería general. La batería histórica, que corrió con Illustrator abierto, dio **1 fallo**: «el instalador no deja residuos…».
   - **No se reproduce:**
     - En un clon limpio del commit histórico, la prueba pasó 5 de 5 veces y la suite Node completa dio 0 fallos.
     - Repetida entera con Illustrator cerrado, la batería histórica dio todo en verde.
     - No quedaron residuos `/tmp/tess-iso.*`.
   - **Clasificación:** transitorio, coincidente con la reapertura de Illustrator y ajeno a `dev.5`, que ya estaba retirada. El clon histórico tampoco contiene `ui/`.
   - Detuve la restauración hasta que volviste a salir de Illustrator.
4. **Falsa alarma de `verify-isolation.sh`.** El primer intento falló porque le pasé `TESS_DIST_EXP_DIR` con ruta relativa. Con la ruta absoluta sale en verde. No era un defecto del producto.

## Pruebas con el slot vacío

| Batería | Resultado |
|---|---|
| Node | 663 pasan, 0 fallan, 1 omitida |
| Navegador | Todo en verde |
| Producto | 132/132 |
| Experimental | 465/465 |
| Histórica, primer intento (Illustrator abierto) | Node: 661 pasan, 1 falla, 1 omitida; navegador en verde |
| **Histórica, repetida (Illustrator cerrado)** | **Node: 662 pasan, 0 fallan, 1 omitida; navegador en verde** |

Los 4 fallos de aislamiento E1 que aparecen con el RC instalado no aparecen con el slot vacío, como se esperaba. Registros: `medidas/vacio-run-*.txt`.

## Restauración

Restauré con `ditto` desde la copia verificada de hoy (`medidas/restauracion.txt`).

| Comprobación | Resultado |
|---|---|
| Copia y `rc.tar` antes de restaurar | Coinciden |
| `diff -r` contra la copia de hoy y contra la del 2026-11-03 | Sin diferencias |
| Árbol `ecf2b3d4…`, `main.js` `b36f3d89…`, manifest, `.debug` y `SHA256SUMS` | Coinciden |
| Permisos del slot | `drwx------` |
| Plugin original y `TesserArt_Validator` | Sin cambios |
| Snapshot final frente al inicial | Idénticos |
| `PlayerDebugMode` | 1, sin cambios |
| `verify-isolation.sh --experimental-instalado` | En verde (`medidas/aislamiento-rc.txt`) |
| **Código en memoria tras reabrir el panel** | `b36f3d89…`, coincide, marcador RC, 0 errores de consola (`medidas/identidad-rc-restaurado.json`) |

`dev.5` no queda instalada.

## Estado del repositorio

- **Commits locales:**
  - el comando `visor` ampliado (encuadre, inspector y recursos) y el nuevo comando `etiquetas` de `tools/a4/ebony-cep.mjs`
  - este informe y su evidencia
- **Sin push.**
- **Sin cambios:**
  - código de producto (`src/`, `ui/`, `panel/`)
  - goldens
  - geometría, KI-05 y KI-06
  - plugin original y `TesserArt_Validator`
- **Privacidad de la evidencia:**
  - rutas personales anonimizadas como `~`
  - sin datos personales en las capturas
  - las capturas idénticas byte a byte se omitieron; el README de la evidencia las enumera

**Residuos declarados:**
- `/private/tmp/tesseract_ebony/dev5-sombra-60.glb`
- caché de CEP
- copias de seguridad en `.scratch/ebony/cep-rollback*`
- salidas en `tests/results/ebony-cep/`, que git ignora

## Pendiente

- **Cierre definitivo de Ebony A2:** queda presentado para tu decisión.
- **KI-39:** pendiente de UX.
- **Fuera de alcance:** KI-38, KI-05, KI-06 y B-G.
