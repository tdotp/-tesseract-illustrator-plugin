# dev.7: validación en Illustrator CEP real

**Fecha:** 2026-11-11 · **Autorización:** del usuario, fechada el 2026-11-11, efectiva tras confirmar documentos guardados e Illustrator cerrado. **Excepción controlada** del usuario (misma fecha) para continuar tras el fallo de F2, limitada a ese fallo.
**Versión validada:** `3.0.1-dev.7`, `main.js` `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b`.
**Procedimiento:** [`DEV7_PROCEDIMIENTO_CEP.md`](DEV7_PROCEDIMIENTO_CEP.md), revisión 2 (repositorio en `7b7499e`).
**Entorno:** Illustrator 30.8.2, CEP 12.1.1, Chromium 99, three.js r132, macOS, escala 1,25, panel flotante.
**Evidencia:** [`evidencia/dev7-cep/`](evidencia/dev7-cep/), anonimizada y **separada** de la de banco (`evidencia/dev7/`). Todo lo de este informe es **CEP real**, salvo lo marcado como banco.

## Veredicto

**dev.7 NO queda aprobada.** Queda **pendiente de la resolución formal de F2** y de las reservas del §6. El RC está restaurado y confirmado en memoria.

> **Nota de cierre (2026-11-11, posterior):** F2 y F3 se resolvieron en [`DEV7_RESOLUCION_F2_F3.md`](DEV7_RESOLUCION_F2_F3.md). El usuario aprobó visualmente B2 y D1 y aceptó el criterio geométrico de F2 (binario FALLA conservado). **dev.7 queda cerrada, APROBADA CON RESERVAS:** [`DEV7_CIERRE.md`](DEV7_CIERRE.md). El veredicto anterior se conserva como registro histórico.

| | Resultado |
|---|---|
| **A. F2 (comparación binaria del GLB activo sin huecos)** | **FALLA** según su criterio vigente (byte a byte con `e873a319…`). Diagnóstico en §3 |
| **B. KI-05 / KI-06 en Illustrator real** | **APRUEBAN.** N0-H: el experimental conserva los 2 paneles (2400 + 3200 mm² netos) donde el legacy pierde el perforado. N0-B: el experimental perfora la ventana (2900 + 3000 mm²), con artwork real que no la tapa |
| **C. Estado global de dev.7** | **Pendiente.** F2 en FALLA; F3 sobre los GLB de N0-A, NO CONCLUYENTE; B2 y D1, a falta de la confirmación visual del usuario; observaciones O-1…O-4 |

## 1. Cronología (UTC)

| Hora | Paso | Resultado |
|---|---|---|
| ≈20:40 | Preflight (condición 1) | **ALTO**: Illustrator seguía abierto (sesión de las 09:15). No se tocó nada |
| ≈20:48 | Confirmación del usuario; preflight repetido | Proceso principal terminado (solo `IllustratorDiagnosys`, tolerado por la guarda); 9 × OK de herramientas; HEAD `7b7499e`, árbol limpio |
| ≈20:49 | `build-experimental.mjs` | `SHA256SUMS` = golden de dev.7; `main.js` `6dfcd1a4…` |
| ≈20:50 | `cep-dev7-paso1.sh --ensayo` | `ENSAYO CORRECTO` (4 respaldos previos íntegros e idénticos al slot) |
| 20:50 | `cep-dev7-paso1.sh --autorizado-por-usuario=2026-11-11` | `PASO 1 CORRECTO`, 74 OK. `cep-rollback-dev7` creado y verificado |
| 21:04 | Identidad en memoria (A1) | `6dfcd1a4…`, coincide; 0 errores |
| 21:05 | N0-A: `preparar --plegado=60` + `glb` (sombra) | `cd799b59…` **byte a byte** |
| 21:05–21:10 | `preparar --activo --plegado=60` + `glb` | 13 paneles; exportación **cancelada** por la automatización del diálogo (instrumento) |
| 21:18–21:19 | Reintento manual autorizado | GLB `a41b81d2…` ≠ `e873a319…`: **F2 FALLA** (§3). Secuencia detenida |
| — | Excepción controlada del usuario | Continuar solo para recoger evidencia de N0-H y N0-B |
| 21:26 | `estado` (regresión de dev.6) | APRUEBA, 13/13; N0-A cerrado sin guardar |
| 21:27 | N0-H: `huecos --doc=N0-H` | APRUEBA, 9/9 |
| 21:28–21:37 | `glb-huecos` N0-H (manual) | Diálogo cerrado sin guardar: **NO EJECUTADO**. Secuencia detenida |
| — | Autorización del usuario: un solo reintento | — |
| 21:38 | `glb-huecos` N0-H, reintento | APRUEBA |
| 21:39 | `etiquetas` N0-H activo (B2); N0-H cerrado | Capturas con y sin etiquetas |
| 21:41 | N0-B: `huecos --doc=N0-B --arte` | APRUEBA, 10/10 |
| 21:44 | `glb-huecos` N0-B plano | APRUEBA |
| 21:45 | `preparar --activo --plegado=60` + `glb` N0-B | Conforme; referencia CEP nueva |
| 21:45–21:47 | `tamanos` (ventanas flotantes) | 4 tamaños × 4 secciones, correctos; N0-B cerrado sin guardar |
| 21:47 | El usuario sale de Illustrator; `cep-dev7-retirar.sh` (ensayo y real) | `RETIRADA CORRECTA`, slot vacío |
| 21:47–22:14 | `baterias-vacio-dev7.sh` | `ESTADO GLOBAL: CORRECTO` |
| 22:14 | `restaurar-rc-dev7.sh` (ensayo y real) | `RESTAURACIÓN CORRECTA`, 36 OK, `fallo=0` |
| 23:32 | Identidad en memoria del RC | `b36f3d89…`, coincide; 0 errores |

Las horas marcadas con «≈» se reconstruyen a partir de la secuencia; el resto sale de los registros.

## 2. Resultados por escenario (matriz A–G)

| Id | Escenario | Resultado | Evidencia |
|---|---|---|---|
| A1 | Identidad | **APRUEBA**: `6dfcd1a4…` en memoria (290 622 B), 1 script, 0 errores | `medidas/identidad-dev7.json` |
| A2 | Legacy inicial | **APRUEBA** (N0-H y N0-B): sombra, origen `legacy`, 0 ventanas | `medidas/huecos-n0h.json`, `huecos-n0b.json` |
| A3 | Activación visible | **APRUEBA**: por clic real, barra `activo`, origen `experimental` | ídem; capturas `huecos-*-2-activo` |
| A4 | Vuelta al legacy | **APRUEBA**: sombra → `legacy` con 0 ventanas; reactivado → `experimental` con 1 | ídem (`estabilidad`) |
| B1 | KI-05 | **APRUEBA**: «2 paneles · 1 pliegue»; GLB plano de 2 paneles con 2400 y 3200 mm² netos, estancos (legacy: «2 paneles · 0 pliegues», 0 ventanas) | `medidas/glb-huecos-n0h.json`, `glb/dev7-n0h-activo-plano.glb` |
| B2 | Etiqueta sobre material | La etiqueta P0 queda sobre el material, entre la ventana y el borde exterior, fuera de la ventana. **Revisión visual del agente; falta la confirmación del usuario** | `capturas/n0h-activo-601x701-etiquetas.png` |
| B3 | Clic en el vacío | **APRUEBA**: con base P0 y con base P1, el clic en la ventana no cambia la base; sobre el material elige P0 | `medidas/huecos-n0h.json` (`seleccion`) |
| C1 | KI-06 | **APRUEBA**: 1 ventana; GLB plano con 2900 y 3000 mm² | `medidas/glb-huecos-n0b.json` |
| C2 | Cantos interiores | **APRUEBA**: paneles estancos, 0 bordes abiertos, 32 y 12 triángulos por panel (como en banco) | ídem; capturas `huecos-N0-B-3-plegado-*` |
| C3 | Plegado | **APRUEBA**: 60°, 90°, −60° y 0°; ventana = 1 al volver a 0° (N0-H y N0-B) | `huecos-*` |
| C4 | Cambio de base | **APRUEBA** | ídem |
| D1 | Artwork frontal y trasero | **APRUEBA** numéricamente (`d_arteNoTapa`). UV: **revisión visual pendiente del usuario** | `capturas/huecos-N0-B-4-arte.png` |
| D2 | Blanco → Kraft → Blanco | **APRUEBA**: ventana = 1, Δ cámara 0 px (tolerancia 0) | `huecos-*` (`d_material`) |
| E1 | Espesor 1,50 / 0,25 mm | **APRUEBA** | `huecos-*`; capturas `*-5-espesor-1-5` |
| F1 | GLB perforado | **APRUEBA** N0-H y N0-B: conformes, áreas correctas, 0 degenerados, 0 bordes abiertos, 0 uniones en T, 0 repetidas | `medidas/glb-huecos-*.json` |
| F2 | Sin huecos = referencias | Sombra: **APRUEBA** (`cd799b59…` byte a byte). Activo: **FALLA** (`a41b81d2…` ≠ `e873a319…`) | §3 |
| F3 | KI-40 | N0-H y N0-B: 0 uniones, 0 abiertas. GLB de N0-A (F2): **NO CONCLUYENTE** (§4) | §4 |
| G1 | Reconstrucciones | **APRUEBA**: un oyente por control | `huecos-*` (`oyentes`) |
| G2 | Construcción inválida | **APRUEBA**: `LEGACY (fallback)` visible, 0 ventanas, recuperación al experimental | `huecos-*` (`estabilidad.invalida`) |
| G3 | Consola y selección | **APRUEBA**: 0 errores de consola y 0 `Pick error` | `huecos-*` (`g_consola`) |
| R | Reservas de dev.6 | R-c (material con artwork): cubierta por D1 + D2 con N0-B y el arte cargado. R-a (GPU): sigue sin medirse en CEP | — |
| — | Regresión de dev.6 (`estado`, N0-A) | **APRUEBA** 13/13 (Shift+clic, aviso de base, material, espesor, sincronía, KI-39, Encuadrar, consola) | `medidas/estado-n0a.json` |
| — | Ventanas flotantes | **APRUEBA**: 601×701, 502×702, 601×799 y 501×799; visor 50,6–51,7 %, 0 desbordes, barra, pie y pestañas visibles en las 4 secciones | `medidas/tamanos.json`, `tamanos/` |

**Referencias GLB nuevas de CEP:** `glb/SHA256SUMS`. N0-H plano `529c2659…`; N0-B plano `86df2431…` y N0-B a 60° `d40a52b5…`. Los dos de N0-B **llevan el artwork real** cargado por `huecos --arte`, por eso no se comparan con las referencias de banco `3ab1252d…` / `b3beb9f1…` (sin arte). Se aprueban por análisis geométrico, como prevé el procedimiento.

## 3. A. F2: incumplimiento de la comparación binaria

**Criterio vigente:** `preparar --activo --plegado=60` + `glb` sobre N0-A = `e873a319…` byte a byte. **No se cumple.** No se cambian el criterio, los goldens ni las tolerancias.

| | Referencia `e873a319…` (banco, Chrome headless) | CEP real `a41b81d2…` |
|---|---|---|
| Tamaño | 68 108 B | 68 108 B |
| JSON del GLB (nodos, mallas, materiales, accessors) | — | **Idéntico** |
| Bytes distintos | — | 60, todos en `mesh_6.NORMAL` (60 de 396 componentes) |
| Posiciones, índices, UV y el resto de mallas | — | Idénticos |

**Comprobación adicional** (fuera de línea, sin alterar el estado de prueba; `medidas/f2-analisis-diferencias.json` y su script):

| Comprobación | Resultado |
|---|---|
| Componentes distintos | Solo los 60 identificados, en 60 vectores normales de `mesh_6` |
| Magnitud | Componentes casi nulos: p. ej. `1.3578362e-10` frente a `1.3578368e-10`, una unidad del último bit de float32 |
| Orientación | Ángulo máximo entre la normal de referencia y la de CEP: **0,0098°** |
| Validez | 1074 normales por archivo: **0** NaN o infinitos, **0** no unitarias |
| Conformidad | 0 errores en ambos GLB |
| Áreas, superficies y mallas | Análisis geométrico (`glb-huecos.mjs`) **idéntico** en ambos |

> **Fe de erratas (2026-11-11, posterior; [`DEV7_RESOLUCION_F2_F3.md`](DEV7_RESOLUCION_F2_F3.md) §2):** el ángulo de 0,0098° de la fila «Orientación» es un artefacto de medida (acos mal condicionado cerca de 1). Medido con atan2, el ángulo máximo real es **5,55e-17 rad**. El resto de la tabla no cambia. F2 se ha evaluado después también con un comparador geométrico: binario FALLA (se conserva), geométrico EQUIVALENTE.

**Hipótesis (no demostrada):** la diferencia procede de la precisión numérica entre entornos: el motor JavaScript de CEP (Chromium 99) frente al Chrome headless del banco, en alguna función matemática que da un último bit distinto. Apoyos: el GLB del legacy sí coincide byte a byte en CEP; antes de hoy no existía ninguna medición en CEP real del GLB activo de este bundle; la única referencia real anterior (`real-activo-60` `c9d0a4de…`) es de otra versión. **No se ha verificado** qué operación produce la diferencia.

**Reintentos:** el primer intento (automático) se canceló por el instrumento; el segundo (manual, autorizado) dio `a41b81d2…`. No se repitió para buscar coincidencia. Los dos GLB originales se conservan sin sobrescribir.

**Resolución pendiente (decisión del usuario):** por ejemplo, fijar una referencia de CEP para el activo, sustituir el criterio por una equivalencia geométrica explícita o investigar la operación de origen. Nada de esto se ha hecho.

## 4. F3 sobre los GLB de N0-A: NO CONCLUYENTE

El analizador `glb-huecos.mjs` informa sobre los GLB de N0-A a 60°: activo 6 uniones en T y **18 bordes abiertos**; sombra 0 uniones, 6 repetidas y **12 bordes abiertos**. Por la letra del criterio (`abiertas > 0` rechaza), no se aprueba.

- **Dónde están:** en las mallas `foldBridgeTop` / `foldBridgeBottom` (tiras de bisagra de 4 triángulos), no en los sólidos de los paneles.
- **Preexistente:** la referencia de banco `e873a319…` da **exactamente** el mismo análisis, y el GLB de sombra es byte a byte la referencia del RC y de dev.6.
- **Alcance del instrumento:** el analizador se diseñó para N0-H y N0-B planos. En la caja plegada solo reconoce 5 de 13 paneles y trata las tiras de bisagra como paneles. Con N0-B a 60° no aparece este efecto.
- Las 6 uniones en T del activo son las ya caracterizadas en KI-40 (caja botánica).

Se detectó al redactar el informe, con el RC ya restaurado: la regla de parada no tuvo efecto práctico. Requiere decisión (alcance del criterio F3 o del analizador); no se ha cambiado nada.

## 5. B. KI-05 y KI-06 en Illustrator real

| | Legacy (predeterminado, sin cambios) | Experimental activo (v1.1) |
|---|---|---|
| **N0-H** (KI-05) | «2 paneles · 0 pliegues», 0 ventanas: el panel perforado se pierde | «2 paneles · 1 pliegue», 1 ventana; GLB: 2400 y 3200 mm² netos, estancos, 0 uniones en T |
| **N0-B** (KI-06) | «2 paneles · 1 pliegue», 0 ventanas: sin perforación | 1 ventana; GLB: 2900 y 3000 mm², estancos; el arte frontal y trasero no tapa la ventana |

Son resultados independientes de F2: se miden en documentos con huecos, con análisis geométrico y sin depender de la comparación binaria de N0-A.

## 6. C. Reservas, observaciones e incidencias del instrumento

| Id | Tipo | Descripción |
|---|---|---|
| F2 | **Fallo de criterio** | §3 |
| F3-N0A | **No concluyente** | §4 |
| B2, D1 | Revisión visual | Capturas enviadas al usuario; falta su confirmación |
| O-1 | Observación (producto) | En N0-H, la base por defecto en activo es **P0** (el perforado); en banco era P1. Áreas brutas empatadas a 3200 mm²; **hipótesis**: el redondeo pt → mm de la extracción real deshace el empate. B3 lo prevé y se probó con las dos bases. Sin verificar |
| O-2 | Instrumento | La automatización por teclado del diálogo nativo «Save As» es **frágil**: una exportación cancelada y los dos GLB automáticos guardados con un **espacio inicial** en el nombre (` dev7-n0a-…glb`). El producto usa la ruta que devuelve el diálogo (`src/app/actions.js:108-114`). Se pasó a modo manual (`--manual`) |
| O-3 | Operación | Un diálogo de N0-H se cerró sin guardar (NO EJECUTADO); se repitió una sola vez, con autorización |
| O-4 | Límite de medida | A 601×799 y 501×799 el mensaje de estado ya se había ocultado (aviso temporal); en esos dos tamaños no se pudo juzgar «mensaje bajo las herramientas» |
| R-a | Reserva de dev.6 | GPU en CEP: sigue sin medirse |
| KI-40, KI-41 | Conocidas | Sin cambios; KI-40 sigue siendo reserva para la promoción |

## 7. Retirada, baterías y restauración

- **Retirada:** `cep-dev7-retirar.sh` (ensayo y real), `RETIRADA CORRECTA`, salida 0.
- **Baterías con el slot vacío** (`registros/baterias/`), en secuencia, con Illustrator cerrado y el slot vacío antes y después de cada una:

| Batería | Resultado |
|---|---|
| `run-all` | salida 0; Node 663 aprobadas, 0 fallos, 1 omitida de 664; producto **177/177**; resto de suites sin fallos |
| `experimental` | **521/521**, 0 fallos (los 4 E1 desaparecen con el slot vacío, como se esperaba) |
| `historico` | salida 0, 0 fallos |
| Global | `ESTADO GLOBAL: CORRECTO` |

- **Restauración:** `restaurar-rc-dev7.sh` (ensayo y real) desde `cep-rollback-dev7`: `RESTAURACIÓN CORRECTA`, 36 OK, `fallo=0`.
- **Comprobación independiente final:**

| Elemento | Huella |
|---|---|
| Slot | árbol `ecf2b3d4…`, `main.js` `b36f3d89…`, permisos `drwx------` |
| Plugin original | `2fc430e9…` (sin cambios) |
| `TesserArt_Validator` | `2bae95d0…` (sin cambios) |
| Respaldos `cep-rollback`, `-dev3`, `-dev5`, `-dev6`, `-dev7` | Los 5 con árbol `ecf2b3d4…` y `rc.tar` OK |
| RC en memoria | `b36f3d89…`, coincide, 0 errores |

- **No se modificó:** código de producto, legacy, herramientas, goldens, plugin original ni validador. Motor experimental no promovido. Sin push, merge ni deploy.

## 8. Límites de la evidencia

- Los ensayos previos (`--ensayo`) de los tres scripts se ejecutaron y dieron `ENSAYO CORRECTO`, pero su salida solo quedó en la sesión; en `registros/` están los registros completos de las ejecuciones reales.
- Las capturas y los JSON se anonimizaron (ruta personal → `~`). Los GLB originales siguen en `/private/tmp/tesseract_ebony/` (fuera del repositorio); las copias del repositorio quitan el espacio inicial del nombre y conservan el contenido (`glb/SHA256SUMS`).
- KI-40 en Dimension y Khronos: sin verificar.
