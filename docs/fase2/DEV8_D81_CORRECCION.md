# dev.8 · D8-1: corrección de la precisión del espesor (3.0.1-dev.8.1)

**Fecha:** 2026-11-19 · **Autorización:** del usuario, misma fecha: «exclusivamente una corrección puntual del problema de precisión del espesor», con prueba de regresión, baterías y revalidación en Illustrator real con respaldo y rollback; sin refactorizar módulos ajenos, sin corregir color, sin B3, sin push y sin promover dev.8.
**Commit de la corrección:** `1f83f82` (local). **Versión:** `3.0.1-dev.8.1`, `main.js` de producto `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b`, bundle normal `e52c37ea…`.
**Evidencia:** [`evidencia/dev8-d81/`](evidencia/dev8-d81/). Antecedente: [`DEV8_VALIDACION_CEP.md`](DEV8_VALIDACION_CEP.md) §5 (D8-1).

## Veredicto

**D8-1 queda CORREGIDO y verificado en banco y en Illustrator CEP real.** Los nueve cartones conservan su espesor nominal exacto en la interfaz; aplicar sin editar no lo altera; el GLB de control mide 0,425 mm en sus 11 paneles. RC restaurado y confirmado en memoria (§5). **dev.8.1 no se promovió en esta entrega.** Después, con autorización del usuario del mismo día, se promovió a **`3.0.1-rc.1`**: [`../release/TESSERACT_V3_RC_3.0.1-rc.1.md`](../release/TESSERACT_V3_RC_3.0.1-rc.1.md).

## 1. Diagnóstico (requisito 1)

| | |
|---|---|
| **Causa exacta** | `syncMaterialInputs` ([`src/ui/views.js`](../../src/ui/views.js)) copiaba el espesor aplicado al control real `#thickness-input` con `S.currentThicknessMm.toFixed(2)`. Para 0,425, `toFixed(2)` da `"0.42"` (0,425 en coma flotante es 0,42499999…) |
| **Efecto visible** | El campo visible de Ebony (`#thickness-visible`) refleja el control real (`ui/scripts/shell.js`, `reflejarEspesor`): mostraba **0,42** con 0,425 mm aplicados |
| **Efecto sobre el valor real** | Cualquier «Aplicar» sin editar relee el control: `#apply-thickness-btn` hacía `parseFloat("0.42")` y dejaba **0,42 mm**. Confirmar el campo visible aplicaba su texto «0,42» |
| **Efectos secundarios** | Las flechas ↑/↓ partían de 0,42 y redondeaban a 2 decimales (0,425 → **0,47**, no 0,475). Volver a pulsar la muestra comparaba 0,42 con 0,425 y reaplicaba el espesor (reconstrucción innecesaria) |
| **Lo que no estaba afectado** | El espesor real tras pulsar la muestra (0,425, GLB de dev.8 = 0,4250 mm), el mensaje («Espesor aplicado: 0,425 mm», compuesto desde `S`), la geometría y el GLB |

Reproducción antes de corregir (banco, prueba nueva): control `"0.42"`, visible `"0,42"`, flecha → 0,47, `0,4257` → control `"0.43"`. Las cuatro aserciones fallaban.

## 2. Corrección (requisitos 2, 3 y 5)

| Archivo | Cambio |
|---|---|
| `src/ui/views.js` · `syncMaterialInputs` | Si 2 decimales representan el valor exacto, se escribe como siempre (`"0.25"`, `"3.20"`); si lo redondearían, el valor exacto (`"0.425"`). Ida y vuelta sin pérdida: `parseFloat(control) === S.currentThicknessMm` |
| `ui/scripts/shell.js` · flechas del campo | Redondeo a 0,001 mm en lugar de 0,01 (0,425 ± 0,05 = 0,475 / 0,375); con valores de 2 decimales, el mismo resultado que antes |

El campo visible ya formateaba hasta 3 decimales (`mm2`, dev.8): con el control exacto muestra 0,425. **Sin cambios** en geometría, Artwork, perforaciones, plegado, exportador GLB, color ni otros módulos. Registro D-0: `syncMaterialInputs` añadida a `D0_FUNCIONES_CAMBIADAS` con su motivo.

**Versión y huellas.** La guarda D-0 exige una huella nueva con otra versión para un bundle distinto: `3.0.1-dev.8.1` (goldens `producto-3.0.1-dev.8.1` y `dist-3.0.1-dev.8.1`; solo cambia `main.js`). Las huellas de dev.8 validadas en CEP (`9cfd48a9…`, `24730220…`) **se conservan** y una prueba nueva comprueba que son las de `1d94cc1`.

## 3. Los nueve cartones (requisito 4)

| Preset | Nominal | Control real | Campo visible | 2 decimales exactos |
|---|---|---|---|---|
| Paperboard 320 | 0,32 | `0.32` | 0,32 | sí |
| **Paperboard 425** | **0,425** | **`0.425`** (antes `0.42`) | **0,425** (antes 0,42) | **no: el único afectado** |
| Paperboard 520 | 0,52 | `0.52` | 0,52 | sí |
| Paperboard 620 | 0,62 | `0.62` | 0,62 | sí |
| Corrugated F | 0,80 | `0.80` | 0,80 | sí |
| Corrugated E | 1,60 | `1.60` | 1,60 | sí |
| Corrugated B | 3,20 | `3.20` | 3,20 | sí |
| Corrugated C | 4,00 | `4.00` | 4,00 | sí |
| Corrugated A | 4,80 | `4.80` | 4,80 | sí |

Los presets lisos (white, kraft, gray) no fijan espesor. Un espesor escrito por el usuario con más decimales (p. ej. 0,4257) se conserva exacto al aplicar sin editar y se muestra con 3 decimales (0,426).

## 4. Pruebas (requisitos 6 y 7)

**Prueba de regresión nueva:** [`tests/producto/dev8-d81-espesor.test.mjs`](../../tests/producto/dev8-d81-espesor.test.mjs) (bundle de producto en Chrome sin interfaz, puente CEP simulado): **4/4** tras la corrección; **4/4 fallaban** antes, con los mismos valores que en CEP.
1. Paperboard 425: control `0.425`, visible `0,425`; «Aplicar» real sin editar, confirmación del campo visible sin editar y nueva pulsación de la muestra no cambian 0,425 (la muestra ya no reaplica el espesor).
2. Los nueve cartones: valor exacto, texto esperado y aplicar sin editar (botón real y campo visible) sin cambios.
3. Flechas 0,425 → 0,475 → 0,425; valores de 2 decimales con el texto y el paso de siempre (0,25 → 0,30; 1,2 → `1.20`).
4. 0,4257 se conserva al aplicar sin editar; «abc», 25 y 0,05 se rechazan o se limitan como siempre.

**Baterías en banco (RC instalado, repositorio con la corrección):**

| Batería | Resultado |
|---|---|
| `run-all.sh` | Node 660/664 (3 E1 del RC instalado); navegador todo verde; **producto 231/231** (226 de dev.8 + 4 de D8-1 + 1 de conservación de dev.8) |
| `run-experimental.sh` | 520/521 (1 E1 del RC instalado) |
| `run-historico.sh` | 659/663 (3 E1 del RC instalado); navegador verde |

Los 4 fallos E1 (aislamiento CEP con el RC en el slot) son los conocidos y esperados, idénticos a los de dev.8; con el slot vacío no aparecen (§5).

**Scripts CEP de dev.8.1** (`.scratch/ebony/cep-dev81-*`, `restaurar-rc-dev81.sh`, `baterias-vacio-dev81.sh`, derivados en **un solo paso** con sustituciones explícitas, respaldo nuevo `cep-rollback-dev81`, referencia previa `cep-rollback-dev8`): ensayo de rechazos **26/26** (slot, extensiones y respaldos sin cambios) y de baterías **12/12**. Cosmético: las cabeceras de sus registros siguen diciendo «cep-dev8-paso1», «baterías dev.8» (solo se sustituyeron nombres de archivo, huellas y rutas).

## 5. Revalidación en Illustrator CEP real (requisito 7)

**Entorno:** Illustrator 31.0.0, CEP 12.1.1, Chromium 99.0.4844.84, escala 1,25, panel 601×701, documento desechable N0-A (11 paneles), motor legacy.

| Hora (UTC) | Paso | Resultado |
|---|---|---|
| 15:54 | `cep-dev81-paso1.sh` ensayo y real (2026-11-19) | `PASO 1 CORRECTO`, 92 OK; respaldo `cep-rollback-dev81` verificado |
| 15:57 | Identidad en memoria | `955a3b9a…`, coincide (302 069 B), 0 errores |
| 15:58 | Conductor D8-1 (`herramientas/cep-d81.mjs.txt`) | **APRUEBA** (abajo) |
| 15:59 | GLB de control Paperboard 425 a 60° (diálogo manual) | `de06d53e…`, 1 285 948 B, conforme, 0 errores |
| — | N0-A cerrado sin guardar; el usuario sale de Illustrator | — |
| 16:00 | `cep-dev81-retirar.sh` ensayo y real | `RETIRADA CORRECTA`, slot vacío |
| 16:00–16:27 | `baterias-vacio-dev81.sh` (slot vacío, Illustrator cerrado) | `ESTADO GLOBAL: CORRECTO`: `all` 16:00:19→16:14:18, `experimental` 16:14:18→16:14:53, `historico` 16:14:53→16:26:51, las tres CORRECTA; Node 663/664 (1 omitida, 0 fallos), experimental 521/521, **producto 231/231**; **sin los 4 E1** |
| 16:27 | `restaurar-rc-dev81.sh` ensayo y real | `RESTAURACIÓN CORRECTA`, 36 OK, 0 fallos; SHA256SUMS interno del slot verificado |
| 16:27 | Verificación independiente del disco | slot = respaldo del RC (árbol `ecf2b3d4…`), `main.js` `b36f3d89…`, `drwx------`; plugin original `2fc430e9…` y TesserArt_Validator `2bae95d0…` intactos; solo esas dos extensiones junto al slot |
| 21:27 | Identidad en memoria del RC (el usuario reabre Illustrator sin documentos y el panel) | `b36f3d89…`, **coincide** (229 866 B), marcador RC, 0 errores (`cep/medidas/identidad-rc-restaurado.json`) |

**Estado final:** dev.8.1 retirada del slot; el RC `3.0.0-rc.1` vuelve a ocupar `tesseract-v3-experimental` y está confirmado en memoria. Respaldos `cep-rollback-dev7`, `cep-rollback-dev8` y `cep-rollback-dev81` conservados. Registros en `registros/` (incluidos `restaurar-*.txt`, `baterias-vacio.txt` y `baterias-vacio/`), anonimizados (`~` en lugar de la carpeta del usuario).

**Conductor D8-1** (`cep/medidas/d81-N0-A.json`; el espesor real se lee del mensaje del panel, compuesto desde `S.currentThicknessMm`):

| Comprobación | Resultado |
|---|---|
| 9 cartones: control real y campo visible tras la muestra | exactos (tabla §3), 9/9 |
| «Aplicar» real (`#apply-thickness-btn`) sin editar | «Espesor aplicado: X mm» = nominal, 9/9; Paperboard 425 → **0,425 mm** |
| Confirmación del campo visible sin editar | control = nominal, 9/9 |
| Flechas desde 0,425 | ↑ «0,475» (0,475 mm aplicados), ↓ «0,425» |
| Errores de consola | 0 |
| Captura | `cep/capturas/N0-A-paperboard425-tras-aplicar-sin-editar.png`: campo «0,425 mm» y mensaje «Espesor aplicado: 0,425 mm.» |

**GLB de control** (Paperboard 425 tras «Aplicar» sin editar, 60°; `cep/medidas/glb-espesor-paneles.json`, herramienta `herramientas/glb-espesor-paneles.mjs.txt`, plano por mínimos cuadrados de todos los vértices de cada cara): **11/11 paneles a 0,425 mm**, distancia de cada vértice entre 0,425 y 0,425 mm. Con la dev.8 sin corregir, el mismo «Aplicar» habría dado 0,42 mm.

## 6. Qué no se hizo

Sin cambios de geometría, Artwork, perforaciones, plegado, exportador GLB ni color; sin refactorizar módulos ajenos; sin B3; sin push; sin promoción. Las huellas de dev.8, dev.7 y anteriores se conservan. Plugin original y TesserArt_Validator verificados intactos en cada script. **La promoción de dev.8.1 queda a decisión del usuario.**
