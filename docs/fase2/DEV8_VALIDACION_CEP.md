# dev.8: validación en Illustrator CEP real (cartones texturizados)

**Fecha:** 2026-11-19 · **Autorización:** del usuario, fechada el 2026-11-19 (instalación temporal y validación; sin cambios de arquitectura, de color ni de motores, sin promoción a estable y sin push).
**Versión validada:** `3.0.1-dev.8`, `main.js` `9cfd48a96404eb5a1db979b6315009d01dc539cb4c91c299ab1c5299c2abfc3d` (repositorio en `1d94cc1`, árbol limpio).
**Procedimiento:** el de dev.7 ([`DEV7_PROCEDIMIENTO_CEP.md`](DEV7_PROCEDIMIENTO_CEP.md), rev. 2) con los scripts derivados `cep-dev8-*` (`.scratch/ebony/`, ensayados: rechazos 26/26, baterías 12/12) y el respaldo `cep-rollback-dev8`.
**Entorno:** **Illustrator 31.0.0** (dev.7 se validó en 30.8.2), CEP 12.1.1, Chromium 99.0.4844.84, three.js r132, macOS, escala 1,25, panel flotante 601×701.
**Evidencia:** [`evidencia/dev8-cep/`](evidencia/dev8-cep/), separada de la de banco (`evidencia/dev8-banco/`). Todo es **CEP real** salvo lo marcado como visor externo.

## Veredicto

**dev.8 APRUEBA la validación CEP, con reservas** (§5). Los nueve materiales funcionan en Illustrator real con arte, perforación y plegado; los GLB texturizados son conformes y se ven correctamente en un visor glTF externo; no hay regresión frente a dev.7 en ninguna de las pruebas repetidas (§4). El RC está restaurado y confirmado en memoria (§1, §6). **La promoción de dev.8 queda a decisión del usuario**: este informe no la propone ni la ejecuta.

| Condición de la autorización | Resultado |
|---|---|
| 1. Documentos guardados e Illustrator cerrado antes de empezar | **CUMPLIDA**: confirmación del usuario y comprobación de procesos antes de `paso1` y antes de retirar |
| 2. RC intacto y rollback funcional y comprobable | **CUMPLIDA**: respaldo `cep-rollback-dev8` verificado (idéntico a `cep-rollback-dev7`); restauración ejecutada y RC `b36f3d89…` en memoria |
| 3. Nueve materiales, espesores, canales, Artwork Front/Back, plegado y perforaciones | **APRUEBA**, con la reserva D8-1 (campo de espesor visible con 2 decimales) |
| 4. GLB de Paperboard y Corrugated, comprobados en un visor compatible | **APRUEBA**: conformes (0 errores), espesores exactos, y bien representados en three.js 0.170 `GLTFLoader` |
| 5. Comparación con dev.7 | **Sin regresión**: `estado` 13/13, `huecos` N0-B 10/10 y GLB liso byte a byte igual |
| 6. Capturas, resultados y errores | Registrados en `evidencia/dev8-cep/`; 0 errores de consola del panel |
| 7. Restaurar el estado anterior, sin dejar dev.8 instalada | **CUMPLIDA**: dev.8 retirada, slot vacío verificado, RC restaurado |

## 1. Cronología (UTC)

| Hora | Paso | Resultado |
|---|---|---|
| ≈13:05 | Preflight | Illustrator cerrado; HEAD `1d94cc1`, árbol limpio; `dist-experimental` = golden de dev.8 |
| 13:08 | `cep-dev8-paso1.sh --ensayo` | `ENSAYO CORRECTO` |
| 13:08 | `cep-dev8-paso1.sh --autorizado-por-usuario=2026-11-19` | `PASO 1 CORRECTO`, 83 OK; respaldo `cep-rollback-dev8` creado y verificado |
| 13:13 | Identidad en memoria | `9cfd48a9…`, coincide (301 989 B, 1 script), 0 errores, `hostVersion` 31.0.0 |
| 13:14 | N0-A: `estado` | APRUEBA, 13/13 |
| 13:14–13:15 | N0-A: GLB sombra a 60° (manual) | `cd799b59…`, **byte a byte** igual al de dev.7 y del RC |
| 13:15–13:16 | N0-A: recorrido de los 9 materiales (`cep-materiales.mjs`) | 9/9 aplicados; fila Canal solo en Corrugated; 0 errores |
| 13:19 | N0-B: `huecos --doc=N0-B --arte` | APRUEBA, 10/10 |
| 13:19–13:20 | N0-B: recorrido de los 9 materiales con arte y motor experimental activo | 9/9; arte cargado desde capas; 0 errores |
| 13:21–13:29 | N0-B: GLB Paperboard 425 y Corrugated B a 60° (diálogo manual) | Conformes, 0 errores (§3) |
| ≈13:30–13:34 | Análisis de los GLB y visor externo (fuera de Illustrator) | Espesores 0,4250 / 3,2000 mm; representación correcta |
| — | N0-B cerrado sin guardar; el usuario sale de Illustrator | Sin documentos abiertos; proceso terminado |
| 13:35 | `cep-dev8-retirar.sh` (ensayo y real) | `RETIRADA CORRECTA`, slot vacío |
| 13:35–14:02 | `baterias-vacio-dev8.sh` | `ESTADO GLOBAL: CORRECTO` (all, experimental, histórico) |
| 14:02 | `restaurar-rc-dev8.sh` (ensayo y real) | `RESTAURACIÓN CORRECTA`, 36 OK, `fallo=0` |
| 15:14 | Identidad en memoria del RC (el usuario reabre Illustrator y el panel) | `b36f3d89…`, coincide (229 866 B), marcador RC, 0 errores |

## 2. Materiales en CEP real (condición 3)

Conductor: `herramientas/cep-materiales.mjs.txt` (clic real en cada muestra, plegado por el control general, captura y lectura del DOM). Resultados: `medidas/materiales-N0-A.json`, `medidas/materiales-N0-B-arte.json`; hojas `capturas/hoja-cep-N0-A.png` (solo visor) y `capturas/hoja-cep-N0-B.png` (panel completo).

| Comprobación | N0-A (sin arte) | N0-B (arte real, experimental activo) |
|---|---|---|
| 9 materiales: muestra pulsada, píldora y preset | APRUEBA (9/9) | APRUEBA (9/9) |
| Espesor aplicado (mensaje) | 0,32 · 0,425 · 0,52 · 0,62 · 0,80 · 1,60 · 3,20 · 4,00 · 4,80 mm | ídem |
| Paperboard: frente blanco, dorso y canto gris | APRUEBA (visual) | APRUEBA (visual; GLB §3) |
| Corrugated: kraft en caras, sección ondulada en cantos y bordes de la ventana | APRUEBA (visual) | APRUEBA (visual; GLB §3) |
| Fila «Canal» solo con Corrugated | APRUEBA | APRUEBA |
| Canal vertical ↔ horizontal (Corrugated B, 60°, vista general y de cerca) | APRUEBA: el canto cambia de onda a bandas y viceversa | APRUEBA |
| Plegado 0°, 60° y 90° con cartón | APRUEBA | APRUEBA |
| Artwork Front/Back sobre el cartón | — | APRUEBA: frente (verde) y dorso (naranja) en su cara, sin tapar la ventana (`d_arteNoTapa` APRUEBA) |
| Perforación (ventana de N0-B) con cartón | — | APRUEBA: ventana abierta, con paredes del canto texturizadas |
| Vuelta a White | APRUEBA: material liso restaurado | APRUEBA |
| Errores de consola | 0 | 0 |

## 3. GLB (condición 4)

| GLB | Bytes | SHA-256 | Conformidad |
|---|---|---|---|
| `dev8-n0a-sombra-60.glb` (liso, legacy) | 54 672 | `cd799b59ef81eccd9b344b795f2f14ad9b0041cbb3ff7a54bbbd3202cf019b1f` | 0 errores; igual a dev.7 y al RC |
| `dev8-n0b-paperboard425-60.glb` | 1 516 276 | `38a0fba9ab1409b7eedcb03587061ef051cee2825adf26f9e69fb91904d61fd8` | 0 errores |
| `dev8-n0b-corrugatedB-60.glb` | 2 487 964 | `11147b6567eaaa5e56a482075f2ea2c9c3118f3fc31684044084d3538105006d` | 0 errores |

Estructura de los dos texturizados: 12 mallas (2 paneles × frente, dorso y canto; 4 de arte; 2 puentes del pliegue) y 6 materiales (2 de cartón con tinte base 0,949 y normal 0,863; 2 de arte en `BLEND`). Imágenes: Paperboard, blanco y gris 1024²; Corrugated, kraft 1024² y sección 2048×64; arte 3176×2264.

**Geometría medida** (`medidas/glb-geometria-cartones.json`, herramienta `herramientas/glb-geometria-cartones.mjs.txt`):

| | Paperboard 425 | Corrugated B |
|---|---|---|
| Espesor entre frente y dorso, panel base y panel plegado | **0,4250 / 0,4250 mm** | **3,2000 / 3,2000 mm** |
| Área del frente y del dorso, panel base (con ventana) / plegado | 2900 / 3000 mm² | 2900 / 3000 mm² |
| Perímetro del canto (área / espesor), panel base / plegado | 260 / 220 mm | 260 / 220 mm |
| Texturas por superficie | dorso gris, frente blanco, canto gris | kraft, kraft, sección |

260 mm es el contorno exterior de 220 mm más los 40 mm de la ventana: las paredes interiores de la perforación están en el canto de ambos GLB.

**Visor externo:** three.js 0.170 `GLTFLoader` en Chrome sin interfaz (`visor/hoja-visor-glb.png`, `visor/visor.json`, herramientas `visor.html.txt` y `visor-capturar.mjs.txt`). Ambos cargan sin errores (12 mallas, 6 materiales). Con arte: frente verde y dorso naranja en su cara. Sin arte (ocultando sus mallas): Paperboard blanco y gris; Corrugated kraft en las dos caras con la onda en los cantos, el pliegue y la ventana; el primer plano de una esquina muestra la sección corrugada con su escala.

**Limitación de herramienta, no defecto del GLB:** `tools/a4/glb-clasificar.mjs` (dev.7, F3) clasifica como «arte» cualquier malla con textura. Con los paneles de cartón texturizados informa 0 paneles y 10 mallas de «arte» y 2 puentes con fallos, porque las compara con una lista de paneles vacía (`medidas/glb-clasificar-*-limitacion.json`). Por eso la geometría de los paneles se midió con la herramienta específica de arriba. La herramienta no se ha modificado (fuera de la autorización).

## 4. Comparación con dev.7 (condición 5)

| Prueba (mismo conductor, mismo documento) | dev.7 (2026-11-11, Illustrator 30.8.2) | dev.8 (2026-11-19, Illustrator 31.0.0) |
|---|---|---|
| `estado` N0-A | APRUEBA 13/13 | APRUEBA 13/13, mismas medidas (desplazamientos 0, 0, 2 y 0 px) |
| GLB sombra N0-A a 60° | `cd799b59…` | `cd799b59…` **byte a byte** |
| `huecos` N0-B con arte | APRUEBA 10/10 | APRUEBA 10/10 (legacy 0 ventanas; experimental 1; estabilidad y selección iguales) |
| Errores de consola | 0 | 0 |
| Huellas de dev.7 en el repositorio | — | conservadas y comprobadas por `tests/producto/d0.test.mjs` |

No se repitieron en CEP N0-H, los GLB planos de `glb-huecos` ni los tamaños de ventana: dev.8 no toca motores geométricos, perforaciones, plegado ni el maquetado (D-0 lo comprueba en las baterías), y N0-B ya ejerce la perforación con el motor experimental.

## 5. Hallazgos y reservas (condición 6)

| Id | Hallazgo | Tipo | Estado |
|---|---|---|---|
| **D8-1** | Con Paperboard 425, el campo de espesor visible muestra **0,42** aunque el espesor aplicado es **0,425 mm** (mensaje «Espesor aplicado: 0,425 mm» y GLB 0,4250 mm). Causa: `syncMaterialInputs` del controlador redondea `#thickness-input` a 2 decimales. Si el usuario pulsa después «Aplicar espesor» sin tocar el campo, se aplicaría 0,42 mm. Los demás espesores tienen 2 decimales y no se ven afectados | Defecto menor de UI (presentación) | **Corregido en `3.0.1-dev.8.1`** (commit `1f83f82`, 2026-11-19), revalidado en CEP real: [`DEV8_D81_CORRECCION.md`](DEV8_D81_CORRECCION.md) |
| D8-2 | La barra de estado muestra el espesor con 1 decimal («Thickness applied: 0.4mm»); comportamiento heredado, no introducido por dev.8 | Observación | Sin cambio |
| D8-3 | Los GLB de cartón pesan 1,5–2,5 MB (el liso, 55 KB): llevan las texturas incrustadas, reconvertidas a PNG por el exportador | Observación de tamaño | Sin cambio |
| D8-4 | `glb-clasificar.mjs` no reconoce paneles texturizados (§3) | Limitación de herramienta | Sin cambio; medido aparte |
| D8-5 | En un visor glTF estándar el cartón se ve algo distinto que en el panel: glTF interpreta las texturas de color como sRGB y el panel las usa en `LinearEncoding` a propósito (dependencia F0, sin corregir por indicación del usuario) | Dependencia conocida (F0) | Sin cambio |
| D8-6 | Illustrator se actualizó a 31.0.0 entre dev.7 y dev.8; el panel carga y funciona igual | Entorno | Registrado |
| O-1 | Resource Timing de CEF no lista las texturas `file://`; la carga se verificó visualmente y por el GLB | Instrumento | — |
| O-2 | En el GLB de Paperboard, la espera automática del conductor agotó el tiempo mientras el usuario guardaba en el diálogo; el archivo se guardó bien | Instrumento | — |

## 6. Retirada, baterías y restauración (condiciones 2 y 7)

| Paso | Resultado | Registro |
|---|---|---|
| `cep-dev8-retirar.sh --ensayo` | `ENSAYO CORRECTO`; respaldo `cep-rollback-dev8` íntegro e idéntico a `cep-rollback-dev7` | `registros/retirar-y-baterias.txt` |
| `cep-dev8-retirar.sh --autorizado-por-usuario=2026-11-19` | Illustrator cerrado justo antes; `RETIRADA CORRECTA`, slot vacío | ídem |
| `baterias-vacio-dev8.sh` | all 13:35→13:49, experimental 13:49→13:50, histórico 13:50→14:02: salida 0, 0 marcadores de fallo, Illustrator cerrado y slot vacío en las tres. `ESTADO GLOBAL: CORRECTO` | `registros/baterias-vacio-resumen.tsv` |
| `restaurar-rc-dev8.sh --ensayo` | `ENSAYO CORRECTO: el respaldo es restaurable` | `registros/restaurar-ensayo.txt` |
| `restaurar-rc-dev8.sh --autorizado-por-usuario=2026-11-19` | `RESTAURACIÓN CORRECTA`, 36 OK, `fallo=0` | `registros/restaurar-real.txt` |
| Verificación independiente (fuera de los scripts) | slot: árbol `ecf2b3d4…` = respaldo, `main.js` `b36f3d89…`, permisos `drwx------`; plugin original `2fc430e9…` y TesserArt_Validator `2bae95d0…` intactos; solo esos dos plugins de Tesseract en el directorio de usuario | — |
| Identidad en memoria | `b36f3d89…`, 229 866 B, 1 script, marcador RC, `hostVersion` 31.0.0, 0 errores | `medidas/identidad-rc-restaurado.json` |

**Estado final:** RC `3.0.0-rc.1` instalado y cargado; dev.8 **no** instalada; los respaldos `cep-rollback-dev7` y `cep-rollback-dev8` se conservan.

## 7. Qué no se hizo

Sin cambios de producto, arquitectura, color, motores ni goldens; sin promoción a estable; sin push. Plugin original y TesserArt_Validator verificados intactos en cada paso de los scripts. La decisión de promover dev.8 queda pendiente del usuario.
