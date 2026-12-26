# dev.7: resolución de F2 y F3, revisión visual B2/D1 y base P0/P1

**Fecha:** 2026-11-11 · **Autorización:** del usuario (misma fecha), limitada a herramientas de análisis, pruebas y documentación.
**Parte de:** [`DEV7_VALIDACION_CEP.md`](DEV7_VALIDACION_CEP.md) (validación CEP real; F2 binario en FALLA).
**Sin cambios en:** código funcional de dev.7, motores, exportador, goldens, RC instalado, plugin original y `TesserArt_Validator`. Illustrator no se abrió y dev.7 no se instaló.

> **Cierre (2026-11-11, decisión del usuario):** B2 y D1 **aprobados visualmente**; criterio de equivalencia geométrica de F2 **aceptado**, con el resultado binario FALLA conservado. **dev.7 cerrada, APROBADA CON RESERVAS:** [`DEV7_CIERRE.md`](DEV7_CIERRE.md). Las casillas «Tu decisión» del §4 quedan resueltas por esa decisión.

## Resumen

| Punto | Resultado |
|---|---|
| F2, comparación binaria (criterio original) | **FALLA**: se conserva sin reescribir |
| F2, comparación geométrica multiplataforma (criterio nuevo) | **EQUIVALENTE** |
| Causa de la discrepancia de F2 | **No demostrada** (hipótesis: precisión numérica entre entornos) |
| F3 por categoría (GLB activo de dev.7) | Paneles: **aprueban, con la reserva KI-40**. Paredes interiores: **aprueban**. Arte: **aprueba**. Puentes de bisagra: **aprueban**; sus aristas abiertas son **intencionales** por contrato. Otra: **0 mallas** |
| Los 18 bordes abiertos de N0-A | Contornos de **3 puentes** (`foldBridgeBottom`, nodos 14, 16 y 22; 6 aristas cada uno) que `glb-huecos.mjs` tomó por paneles. Ningún panel tiene bordes abiertos |
| B2 / D1 | Hojas de revisión preparadas. **Pendientes de tu aprobación visual**; no se marcan como aprobadas |
| Base P0/P1 | **Determinista**, pero un empate nominal de áreas se decide por los últimos bits de las coordenadas. No es una incidencia de no determinismo |
| Suite de producto | **214/214** (177 + 37 nuevas) |
| Recomendación | **Aprobar dev.7 con reservas**, sujeta a tu aprobación visual de B2/D1 y a que aceptes el criterio geométrico de F2 (§8) |

## 1. Comparador geométrico multiplataforma

**Herramienta:** [`tools/a4/glb-equivalencia.mjs`](../../tools/a4/glb-equivalencia.mjs). **Pruebas:** [`tests/producto/dev7-glb-equivalencia.test.mjs`](../../tests/producto/dev7-glb-equivalencia.test.mjs), 18/18.

Es un **segundo** criterio. El resultado binario se informa siempre aparte (`binarioIgual`) y no se modifica.

**Lo que exige sin ninguna tolerancia:**
- **JSON del GLB idéntico:** estructura, jerarquía, mallas, materiales, accessors, bufferViews e imágenes. La única excepción serían los `min`/`max` de los accessors NORMAL, si existieran.
- **Chunk BIN de igual longitud e idéntico byte a byte fuera de los accessors NORMAL.** Así quedan cubiertos posiciones, índices, UV, imágenes y cualquier otro dato. Si algún accessor NORMAL se usara también para otra cosa, se rechaza: no se le puede aplicar tolerancia.
- **Mismas mallas, triángulos, áreas y topología.** Se recalculan y se informan.

**Lo que admite en las normales**, con umbrales derivados del formato float32 y no del GLB observado:

| Comprobación | Umbral | Justificación |
|---|---|---|
| Finitud | 0 NaN o infinitos | — |
| Unitarias, en los dos GLB | \|‖n‖ − 1\| ≤ √3·2⁻²⁵ ≈ 5,16e-8 | El exportador normaliza en float64 y escribe float32 una sola vez. Cada componente con \|c\| < 1 se redondea con error ≤ ½ ulp ≤ 2⁻²⁵ |
| Diferencia por componente | ≤ 2⁻²⁴ ≈ 5,96e-8 | Es el mayor paso float32 para \|c\| < 1. Dos resultados float64 a ambos lados de un punto medio float32 acaban en float32 vecinos a esa distancia como máximo |
| Ángulo | ≤ 2·√3·2⁻²⁴ rad ≈ 2,06e-7 rad (1,18e-5°) | Cota de 2·asin(‖Δn‖/2), con un factor 2 por vectores no exactamente unitarios. Se mide con atan2(‖a×b‖, a·b) |
| Orientación | Misma semiesfera, y el mismo signo de n·(normal del triángulo) en cada vértice de los dos GLB | — |

**Control de los umbrales:**
- Sobre los **60 GLB versionados**, el peor \|‖n‖ − 1\| es **3,93e-8**, por debajo de la cota teórica de 5,16e-8.
- Solo 3 GLB anteriores a D-0 no la cumplen, porque contienen **18 normales nulas**: el defecto KI-02, ya corregido. El control detecta un defecto real conocido.

**Pruebas:**

| Tipo | Caso | Resultado |
|---|---|---|
| Positivo | Identidad | Equivalente y binario igual |
| Positivo | **F2 real** (CEP frente a banco) | Equivalente; binario distinto |
| Positivo | Ruido de redondeo modelado: dos valores float64 a 1 ulp, a ambos lados de un punto medio float32 | Equivalente, con \|Δc\| = 2⁻²⁴ exactamente |
| Negativo | El mismo par a 2 ulps float32 | Rechaza |
| Negativo | Componente + 2⁻²² | Rechaza |
| Negativo | Normal invertida | Rechaza (semiesfera y orientación) |
| Negativo | Normal unitaria girada 1e-5 rad | Rechaza (ángulo) |
| Negativo | NaN | Rechaza |
| Negativo | Normal × (1 + 1e-6) | Rechaza (no unitaria) |
| Negativo | Posición + 1 ulp | Rechaza |
| Negativo | Dos índices permutados | Rechaza |
| Negativo | UV + 1 ulp | Rechaza |
| Negativo | Un byte de la imagen del arte | Rechaza |
| Negativo | Color de un material | Rechaza (estructura) |
| Negativo | Orden de los nodos | Rechaza (estructura) |
| Negativo | Un triángulo menos | Rechaza (estructura) |
| Negativo | Otro modelo | Rechaza (estructura) |

## 2. Resultado de F2 con los dos criterios

| | Resultado |
|---|---|
| **F2 binario** | **FALLA**: `a41b81d2…` ≠ `e873a319…` (se conserva) |
| **F2 geométrico** | **EQUIVALENTE** ([`f2-equivalencia-geometrica.json`](evidencia/dev7-cep/medidas/f2-equivalencia-geometrica.json)) |
| Estructura y BIN fuera de las normales | Idénticos: posiciones, índices, UV e imágenes, byte a byte |
| Mallas y triángulos | 37 y 406 en ambos. Áreas (55 924,26 mm²) y topología idénticas |
| Normales | 1074 por archivo. **60** vectores distintos, con **un** componente cada uno, **todos en `mesh_6.NORMAL`**. 0 no finitas, 0 no unitarias, 0 semiesferas opuestas, 0 cambios de orientación |
| Magnitud | \|Δc\| máx. = **5,55e-17** (el componente casi nulo `1,3578362e-10` frente a `1,3578368e-10`). Ángulo máx. = **5,55e-17 rad**. Unos 9 órdenes por debajo de los umbrales |
| Causa | **No demostrada** |

**Fe de erratas de `DEV7_VALIDACION_CEP.md` §3:** el «ángulo máximo de 0,0098°» que se informó allí es un **artefacto de medida**. Se calculó con acos(a·b), que está mal condicionado cerca de 1 en float64: la imprecisión de la norma (~1e-8) se convierte en ~1,7e-4 rad. Con atan2, el ángulo real es 5,55e-17 rad. La conclusión no cambia; la cifra, sí. Se añade la nota en el informe original sin reescribirlo.

## 3. F3: clasificación de mallas

**Herramienta:** [`tools/a4/glb-clasificar.mjs`](../../tools/a4/glb-clasificar.mjs). **Pruebas:** [`tests/producto/dev7-glb-clasificar.test.mjs`](../../tests/producto/dev7-glb-clasificar.test.mjs), 15/15. **Datos:** [`f3-clasificacion.json`](evidencia/dev7-cep/medidas/f3-clasificacion.json).

`tools/a4/glb-huecos.mjs` (el instrumento de la validación CEP) **no se modifica**.

### 3.1 Método

**Fuentes del contrato:** `src/scene/panel-meshes.js`, `artwork.js`, `crease-visuals.js` y `src/export/glb-scene.js`.

**Cada malla recibe exactamente una categoría, con su evidencia.** Ninguna se excluye.

| Categoría | Cómo se reconoce | Qué se le exige |
|---|---|---|
| Panel sólido | Sin textura; firma de extrusión: tapas en dos planos paralelos separados por el espesor y paredes perpendiculares | 0 bordes realmente abiertos, 0 aristas repetidas, 0 triángulos duplicados; tapas iguales y bien orientadas; paredes de altura igual al espesor. Orientación por contrato: la normal de cada pared coincide con la normal exterior (b−a)×n de la arista de contorno de su tapa, sin sondas, que dan falsos positivos en micro-paredes. Uniones en T → reserva KI-40 |
| Pared interior | Subcategoría del panel: paredes sobre un lazo de hueco | Banda completa por hueco, bien orientada (normal hacia el vacío) |
| Superficie de arte | `baseColorTexture` y nombre que no es de puente | Plana; a 0,08 mm (`ART_*_OFFSET`) de la cara de un panel; contorno abierto = los lazos de esa cara (exterior y huecos); ningún triángulo fuera del material |
| Tira o puente de bisagra | Nodo `foldBridgeTop` / `foldBridgeBottom` (el rol que exporta `glb-scene.js`), con estructura de 6 vértices y 4 triángulos. Con el nombre pero sin la estructura → «otra» | 1 lazo de 6 aristas abiertas, 3 aristas interiores manifold, sentido coherente, y los dos carriles a 0,003 mm (`FOLD_BRIDGE_*_Z`) fuera de la cara de **dos paneles distintos**, con su punto medio sobre el material |
| Otra | Todo lo demás | Se informa con el motivo |

**Topología:**
- **Soldadura exacta** por identidad de los float32 escritos, sin cuantizar.
- **Uniones en T** reconocidas geométricamente (τ = 1e-4 mm).

**Contrato de los puentes** (`crease-visuals.js`, `buildRibbonStripGeometry`):
- Cinta de 3 filas × 2 vértices: la del borde del panel padre, la del pliegue y la del borde del hijo.
- Material `DoubleSide`.
- Solo existe cuando el pliegue supera 2° (`CREASE_HINGE_SHOW_THRESHOLD_DEG`).

Es una **lámina de una sola cara geométrica**, no un sólido. Sus 6 aristas de contorno son **abiertas por diseño**.

### 3.2 Veredicto F3 por categoría (GLB de CEP)

| GLB | Paneles | Paredes interiores | Arte | Puentes | Otra |
|---|---|---|---|---|---|
| N0-A activo 60° (`a41b81d2…`) | 13, **0 fallos**; 0 abiertas, 0 repetidas; 6 uniones en T en `mesh_0` (**KI-40**) | — (sin huecos) | — | 24, **0 fallos**; 144 aristas abiertas = 24 × 6, intencionales | 0 |
| N0-H activo plano | 2, 0 fallos | 1 hueco (800 mm²), 8 triángulos, 0 mal orientados | — | — (0°) | 0 |
| N0-B activo plano | 2, 0 fallos | 1 hueco, 8 triángulos, 0 mal orientados | 4, 0 fallos (lazos 2 + 2 + 1 + 1; 0 triángulos sobre el hueco; offset 0,08 mm) | — (0°) | 0 |
| N0-B activo 60° | 2, 0 fallos | Ídem | 4, 0 fallos | 2 con textura, 0 fallos | 0 |
| N0-A sombra 60° (legacy, `cd799b59…`) | 11; 1 con fallo: `mesh_9` = **KI-41** (6 aristas repetidas; 2 paredes duplicadas de 4,875 mm² = 4 triángulos) | — | — | 20; **4 con un carril fuera del material** (§3.4) | 0 |

**Comparación con la referencia de banco** (`e873a319…`): la misma clasificación y los **mismos contornos abiertos de los 24 puentes**, en cantidad, coordenadas y sentido. No se aprueban por coincidir con la referencia: cada uno cumple el contrato por sí mismo.

**Verificación de los negativos:** el clasificador detecta todos estos casos:
- un triángulo menos en un panel;
- una pared interior invertida;
- un puente renombrado: pasa a «otra», con fallo;
- un carril desplazado 1 mm;
- un triángulo de puente invertido;
- un arte separado 0,5 mm de su cara;
- un arte con el anillo colapsado, que tapa el hueco.

### 3.3 Los 18 bordes abiertos de N0-A, explicados

`glb-huecos.mjs` considera «panel» cualquier malla sin textura con más de 1 mm² de cara orientada a +Y.

**En la caja plegada a 60°:**
- solo reconoce **2 de los 13 paneles** reales (los que quedan horizontales);
- además toma por paneles **3 puentes** `foldBridgeBottom` (nodos 14, 16 y 22), cuya media cinta queda horizontal (3,36–3,45 mm²).

Cada puente tiene sus **6 aristas de contorno abiertas por diseño**: 3 × 6 = **18**. En el GLB de sombra son 2 puentes × 6 = **12**.

**Ningún panel sólido tiene bordes abiertos** (§3.2).

**Las «aristas repetidas» de `glb-huecos` tampoco son reales:** su cuantización a 1e-4 mm fusiona vértices distintos que distan 1,8e-5–4,8e-5 mm, las astillas descritas en el informe de KI-40. Pasa en los nodos 3 y 11. Con soldadura exacta salen 0.

**Por qué F3 sobre N0-A era NO CONCLUYENTE:** el criterio se aplicó con un instrumento cuyo alcance no cubre modelos plegados.

### 3.4 Observaciones del legacy (no son de dev.7)

En la sombra (legacy, motor predeterminado, GLB byte a byte el del RC y de dev.6), **4 puentes** (nodos 15, 16, 21 y 22) tienen un carril en el plano de la cara de su panel pero **fuera de su material**:
- a **0,16 mm** del panel 6;
- a **0,41 mm** del panel 7.

El experimental no tiene ninguno. Es una característica del legacy, anterior a dev.7 y sin causa investigada (posible relación con su contorno, KI-04/KI-41). No se corrige. Se registra aquí para que no se atribuya a dev.7.

### 3.5 Veredicto F3

**Para el GLB del motor experimental (dev.7):**
- **Paneles:** APRUEBAN, con la reserva KI-40.
- **Paredes interiores:** APRUEBAN.
- **Arte:** APRUEBA.
- **Puentes:** APRUEBAN.
- **Otra:** ninguna.

**Para el legacy:** KI-41 y la observación §3.4, ambos preexistentes.

## 4. B2 y D1: revisión visual

Las hojas se han preparado a partir de las capturas CEP reales ya obtenidas: [`evidencia/dev7-cep/revision-visual/`](evidencia/dev7-cep/revision-visual/).

**No se marcan como aprobadas: necesitan tu revisión.**

**B2, N0-H** · [`B2-N0H-etiquetas.png`](evidencia/dev7-cep/revision-visual/B2-N0H-etiquetas.png): sin etiquetas, con etiquetas y detalle ×2.

| Criterio | Observación del agente (no vinculante) | Tu decisión |
|---|---|---|
| Etiqueta P0 sobre material sólido | Sobre la franja de material entre el borde exterior y la ventana, junto al pliegue (posición calculada: (69,99; 89,99) mm, holgura ≥ 9,9 mm) | ☐ |
| Legibilidad | Rótulo rojo «P0» y gris «P1», nítidos | ☐ |
| Sin superposición sobre la ventana | La etiqueta queda fuera de la ventana | ☐ |

**D1, N0-B** · [`D1-N0B-arte.png`](evidencia/dev7-cep/revision-visual/D1-N0B-arte.png): plano con arte, detalle ×4 de la ventana, +60°, +90°, −60°, vuelta a 0°, espesor 1,50 mm y plano de referencia.

| Criterio | Observación del agente (no vinculante) | Respaldo numérico | Tu decisión |
|---|---|---|---|
| Arte sobre las superficies correctas | Frontal (verde) en las caras superiores; posterior (naranja) visible en la cara trasera del panel que se levanta a +60° y +90° | Arte a 0,08 mm de su cara (§3.2) | ☐ |
| Ventana abierta | Se ve el fondo a través de la ventana, en plano y a −60° | `d_arteNoTapa` APRUEBA; ventana = 1 | ☐ |
| Sin texturas sobre la perforación | Ninguna en el detalle ×4 | 0 triángulos de arte sobre el hueco; los lazos del arte coinciden con los de la cara | ☐ |
| Plano y plegado coinciden | Mismos paneles, arte y ventana en 0°, ±60°, 90° y al volver a 0° | Ventana = 1 al volver a 0° (C3) | ☐ |

## 5. Base predeterminada P0/P1 (N0-H)

**Pruebas:** [`tests/producto/dev7-base-defecto.test.mjs`](../../tests/producto/dev7-base-defecto.test.mjs), 4/4, de caracterización. **Datos:** [`p0p1-modelos.txt`](evidencia/dev7-cep/medidas/p0p1-modelos.txt).

**Regla del experimental** (`experimental/plegado/arbol.js`, `baseDefecto`, decisión D7-5/DP-6: área bruta): elige la mayor área bruta con comparación **estricta**. **Solo con igualdad exacta** desempata por el menor vértice mínimo. **Está especificada y es determinista**: la misma entrada da siempre la misma base (prueba de 100 repeticiones).

**N0-H:** dos paneles de 40 × 80 mm, con áreas brutas **nominalmente** iguales (3200 mm²).

| Coordenadas de entrada | Δ área (perforado − otro) | Base |
|---|---|---|
| mm exactos (banco) | 0 → desempate por vértice mínimo | **P1** |
| px del SVG × 0,352778 en float64 (tres orientaciones de y) | −4,5e-13 mm² | **P1** |
| px redondeados a float32 antes de × 0,352778 | **+2,15e-4 mm²** | **P0**, como en CEP |

**Diagnóstico:**
- **No hay no determinismo.** La política no reconoce como empate un empate **nominal**: si la extracción introduce una diferencia en los últimos bits, el desempate especificado ni siquiera llega a aplicarse y gana el panel con el área ligeramente mayor.
- **Por qué CEP elige P0:** que Illustrator guarde las coordenadas en precisión simple (float32) es una **hipótesis consistente** con lo observado, **no demostrada**. El GLB de CEP no permite decidirlo: la diferencia de anchos, 1,35e-6 mm, está por debajo de la resolución float32 a esa escala, 3,7e-6 mm. Para demostrarlo habría que leer la extracción en Illustrator, y esta intervención no lo permite.
- **N0-B** muestra lo mismo: en CEP, base P0 = el perforado, con áreas brutas de 3000 y 3000 mm².
- **El legacy** usa `getDefaultBaseIndex`: el primero con área estrictamente mayor, de modo que ante un empate gana el índice 0.
- **No se cambia la política ni el motor.**

Queda pendiente una decisión tuya: si un empate nominal debe resolverse con una tolerancia de área. No se registra como incidencia de no determinismo porque no lo es; se propone como observación O-1, ya caracterizada.

## 6. Matriz de aceptación de dev.7 (actualizada)

| Id | Escenario | Estado |
|---|---|---|
| A1–A4 | Identidad, legacy inicial, activación, vuelta al legacy | APRUEBA (CEP) |
| B1 | KI-05 | APRUEBA (CEP) |
| B2 | Etiqueta sobre material | **Pendiente de tu revisión visual** (hoja preparada) |
| B3 | Clic en el vacío | APRUEBA (CEP) |
| C1–C4 | KI-06, cantos interiores, plegado, base | APRUEBA (CEP) |
| D1 | Artwork frontal y trasero | Numérico APRUEBA (CEP + F3 arte). **Visual pendiente de tu revisión** |
| D2, E1 | Material y espesor | APRUEBA (CEP) |
| F1 | GLB perforado | APRUEBA (CEP) |
| F2 | Sin huecos = referencias | Sombra: APRUEBA (byte a byte). Activo: **binario FALLA** (se conserva); **geométrico EQUIVALENTE** (criterio nuevo, pendiente de tu aceptación) |
| F3 | Integridad por categoría | Experimental: **APRUEBA con reserva KI-40**. Legacy: KI-41 y §3.4 (preexistentes) |
| G1–G3 | Reconstrucciones, construcción inválida, consola | APRUEBA (CEP) |
| — | Regresión de dev.6; ventanas flotantes | APRUEBA (CEP); O-4 sin verificar a 799 px de alto |
| O-1 | Base P0/P1 | Caracterizada: determinista, sensible a empates nominales; política sin cambios |
| O-2, O-3 | Instrumento y operación | Diálogo de guardar frágil; un reintento autorizado |
| R-a | GPU en CEP | Sin medir (reserva de dev.6) |

## 7. Estado de Git

- Rama `main`, sin remotos. Sin push, merge ni deploy.
- **Commits locales de esta intervención:** herramientas y pruebas; evidencia; y documentación.
- **Archivos nuevos:**
  - `tools/a4/glb-equivalencia.mjs`
  - `tools/a4/glb-clasificar.mjs`
  - `tests/producto/dev7-glb-equivalencia.test.mjs`, `dev7-glb-clasificar.test.mjs` y `dev7-base-defecto.test.mjs`
  - en la evidencia: `medidas/f2-equivalencia-geometrica.json`, `f3-clasificacion.json`, `p0p1-modelos.*` y `revision-visual/`
- **Modificados:** solo documentación: este informe, la fe de erratas en `DEV7_VALIDACION_CEP.md` y HANDOFF §43.
- **Suite de producto:** 214/214. `d0.test` intacto: ningún cambio en `src/`, `ui/`, `panel/`, `reference/`, `experimental/` ni `tools/build/`.

## 8. Recomendación

**Aprobar dev.7 con reservas.** No se necesita ninguna corrección funcional. Antes de la aprobación formal:
1. **Tu revisión visual de B2 y D1** (§4).
2. **Tu aceptación del criterio geométrico de F2** (§1) como criterio para comparaciones entre entornos JavaScript distintos. El resultado binario sigue registrado como FALLA.

**Reservas que se mantienen:**

| Reserva | Detalle |
|---|---|
| F2 binario | No reproducible entre entornos; causa no demostrada |
| KI-40 | Uniones en T; bloquea la promoción del experimental, no dev.7 |
| O-1 | Empates nominales de área bruta decididos por redondeo |
| R-a | GPU en CEP sin medir |
| Legacy, motor predeterminado | Sigue con KI-05, KI-06, KI-41 y la observación §3.4 |
| Instrumento | Exportación por diálogo frágil (O-2): usar `--manual` |
