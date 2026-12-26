# dev.7: geometría perforada (`3.0.1-dev.7`), validada en banco

**Fecha:** 2026-11-11 · **Autorización:** 2026-11-11 (cierre de dev.6 e inicio de dev.7).
**Estado:** implementada y comprobada **en banco**; **aprobada como candidata de banco** el 2026-11-11, pendiente de validación en Illustrator real. **No instalada** y **sin validar en CEP real**. Preparación CEP: `DEV7_PROCEDIMIENTO_CEP.md` (revisión 2); KI-40: `DEV7_KI40_INFORME.md`.
**Base:** `docs/fase2/DEV7_CONTRATO_HUECOS.md` (contrato v1.1), H0 (`H0_HUECOS_INFORME.md`) y las decisiones D1–D5.

## 1. Resultado

Tesseract, con el motor experimental en modo activo:
- reconoce las regiones interiores del troquel y conserva todos los paneles (KI-05);
- genera mallas con perforaciones reales y paredes interiores del espesor (KI-06);
- aplica el arte frontal y trasero sin cubrir las ventanas;
- pliega manteniendo la topología;
- exporta un GLB que representa la geometría perforada.

**Con el legacy, que sigue siendo el motor predeterminado, todo queda como antes:** KI-05 y KI-06 preservados. Los modelos sin regiones interiores no cambian en ningún motor: mismas mallas y mismo GLB.

| Requisito | Dónde | Evidencia de banco |
|---|---|---|
| 1. Reconocer huecos y regiones interiores | Adaptador experimental (contrato v1.1) | 54 pruebas de contrato |
| 2. Conservar todos los paneles | Ídem | Ventana centrada: 2 paneles (el legacy pierde uno). Anidados, triple anidado, región de pliegues y solapa: el panel interior existe |
| 3. Malla con perforaciones reales | `src/scene` | 23 casos: área de caras = neta, variedad cerrada, Euler, normales |
| 4. Paredes interiores con el espesor | `ExtrudeGeometry` con `Shape.holes` | Paredes = (perímetro exterior + anillos) × espesor, a 0,25 y 1,50 mm |
| 5. Arte sin cubrir las ventanas | `src/scene/artwork.js` | 0 muestras de ventana cubiertas y 0 de material sin cubrir, frente y dorso |
| 6. Plegado con la topología correcta | `src/fold/folding.js` sin cambios en el plegado | 0°, 60°, 90° y −60°: transformaciones rígidas y áreas conservadas |
| 7. GLB fiel a la geometría perforada | `src/export`, sin cambios | 0 errores y 0 degenerados; 4 referencias nuevas reproducibles byte a byte |

## 2. Contrato `PanelModel v1.1` (dev.7.0)

Especificación definitiva: `docs/fase2/DEV7_CONTRATO_HUECOS.md` (`28b9ad7`).

**Resumen:** un campo opcional `panels[i].holes` con:
- `id` canónico;
- `vertices` CW y simples, empezando en el vértice mínimo;
- `edges`, `tipo` y `area`;
- `contenido`: los paneles directamente dentro y el área vacía;
- `nivel`.

**Qué permite representar:**
- islas anidadas a cualquier profundidad (árbol de contenido);
- regiones ocupadas por otro panel (pliegues o solapa);
- ventanas parcialmente ocupadas;
- anillos pinzados en un vértice, que se parten por la identidad exacta del vértice del núcleo.

La propiedad binaria `vacio/panel` de §2 ter se sustituyó porque no podía representar una isla dentro de un hueco.

**Compatibilidad sin relajar ninguna prueba:**
- v1.1 solo se produce **por petición explícita**: `adaptarPanelModel(d, { contrato: '1.1' })` o `contratoPanelModel: '1.1'` en el motor o el selector.
- Sin la opción, la salida es v1 exacta, la que fijan las pruebas de F2A-2 (paneles sin campos extra) y F2A-3 (fachada = API directa byte a byte).
- Solo `experimental/integracion/entrada-cep.js` (el bundle de producto) pide v1.1, y solo tiene efecto en modo activo (D1).

**Condición de parada:** no se activó. Los 12 casos de H0 y los 11 adicionales son representables (§8 del contrato).

## 3. Cambios

| Zona | Commit | Cambio |
|---|---|---|
| `experimental/plegado/adaptador.js` e `index.js` | `9a19bcb` | `holes` v1.1. Solo **lee** la topología del núcleo: región al otro lado de cada semiarista, recorrido acotado por el anillo, islas contenidas y paridad. Invariantes H-1…H-7; si alguna falla, `adaptador-incoherente` (fallback atómico al legacy en activo) |
| `experimental/integracion/motor-v1.js`, `selector.js` y `entrada-cep.js` | `9a19bcb` | Opción `contratoPanelModel`; el bundle de producto pide `'1.1'` |
| `src/scene/three-utils.js` | `ba30f91`, `fc9c742` | `shapeFromVerts(verts, holes)` (anillos como `Shape.holes`); `puntoEtiqueta`, `enMaterial`, `dentroDeAnillo` y `holguraEtiqueta` (D4), puras |
| `src/scene/panel-meshes.js` | `ba30f91` | Centra los anillos como el contorno; `userData.originalHoles` solo si existen |
| `src/scene/artwork.js` | `ba30f91` | El arte se perfora con esos anillos |
| `src/fold/folding.js` | `ba30f91`, `fc9c742` | La etiqueta se ancla en `puntoEtiqueta` (el centroide de siempre salvo que caiga en una región excluida) |
| `tools/build/build-experimental.mjs` | `ba30f91` | `VERSION_PRODUCTO = '3.0.1-dev.7'` |

**Sin cambios:**
- `src/core/legacy/`, `src/export/`, `panel/` y `ui/`;
- el motor predeterminado, el núcleo `experimental/geometria/` y los goldens históricos;
- el RC instalado, el plugin original y `TesserArt_Validator`.

**Diferencias de `src/` frente a F1:** declaradas como listas exactas en `tests/lib/d0.mjs`:
- funciones cambiadas: `shapeFromVerts`, `build3DFromPanels`, `createPanelMeshes`, `addArtworkOverlay`, `createArtwork` y `applyFolding`;
- cuatro funciones nuevas;
- un import nuevo.

**Corrección durante la entrega (`fc9c742`):** la primera versión ponía el anclaje en un módulo nuevo, `scene/punto-etiqueta.js`. La batería detectó que incumplía tres reglas de arquitectura de `a7-limites`: inventario exacto, `fold/` solo importa `scene/three-utils.js` y nada de estado de primer nivel. Además, un comentario de `src/` mencionaba el motor, lo que prohíbe el aislamiento F2A-1/F2A-2. Se corrigió moviendo el código; las reglas no se tocaron.

## 4. Pruebas nuevas

| Archivo | Pruebas | Qué fija |
|---|---|---|
| `tests/experimental/dev7-contrato.test.mjs` | 54 | Invariantes H-1…H-7 y firma de 23 casos; v1 sin cambios; v1.1 sin anillos = v1 byte a byte; adyacencias, base (área bruta, D5) y árbol iguales a v1; orden canónico y determinismo frente al orden, el sentido y el punto inicial de los trazados; motor, selector y bundle; geometría inválida (lazo, hueco fuera del contorno, hueco que cruza el contorno, duplicado: modelo coherente con la discrepancia de conservación declarada; degenerado y de área nula: error explícito) |
| `tests/producto/dev7-escena.test.mjs` | 9 | Módulos reales de `src/scene` y `src/fold` con three.js r132 en Node: mallas (área, paredes, variedad, Euler, normales y 0 degenerados); sin material duplicado ni caras sobre ventanas (muestreo 60 × 60); sin anillos, mallas y GLB byte a byte iguales a v1; arte frontal y trasero; plegado a 0°, 60°, 90° y −60° con GLB válido; rayos por las ventanas; etiqueta determinista, independiente del orden y equivariante por traslación |
| `tests/producto/dev7-banco.test.mjs` | 7 | Bundle de producto REAL en Chrome con ratón real y motor activo: KI-05/KI-06 resueltos en el experimental y preservados en el legacy; plegado; cambio de base, material (sin reconstruir) y espesor (vuelta = mismo GLB); artwork frontal y trasero perforado; Shift+clic por la ventana sin cambiar la base y sobre el material, sí; 6 reconstrucciones con geometrías y texturas estables; región de pliegues y solapa; 4 referencias GLB perforadas byte a byte; sin anillos, los GLB de sombra y activo iguales byte a byte a las referencias de maduración |
| `tests/producto/d0.test.mjs` | +1 | La versión cerrada dev.6 conserva sus huellas (`d8bcceb9…`) |

**Casos límite declarados, no tolerados en general:**
- **Pinzamientos** (contorno o anillos que se tocan en un vértice): la única no-variedad admitida es la arista vertical exactamente en ese vértice.
- **Uniones en T** (KI-40): solo en el caso declarado y sin aristas repetidas.

## 5. Comparativa con H0 y con el legacy

Datos completos en `docs/fase2/evidencia/dev7/comparativa-h0.json`. Producto = módulos reales de `src/scene` con el contrato v1.1.

| Caso | Legacy (paneles) | dev.7: paneles y áreas netas | Igual a H0 |
|---|---|---|---|
| Ventana centrada (KI-05) | 2, pero con la cara exterior colada (3200 / 6400) | 2: 2400 / 3200 | Sí |
| Hueco descentrado (KI-06) | 2, sin restar | 2: 3000 / 3200 | Sí |
| Varios huecos | 2, sin restar | 2: 2675 / 3200 | Sí |
| Anidados | 2, pierde la isla | 3: 1400 / 3200 / 184 | Sí |
| Borde a 0,3 / 0,6 mm | 2, suelda el hueco al borde (KI-33) | 2806 / 2812 netos | Sí |
| Pliegue a 0,3 mm | 2, franja en el otro panel | 2906 neto | Sí |
| Cruzado por el pliegue | 2 | 2 (muescas, sin anillos) | Sí |
| Contorno de pliegues / solapa | 2, sin panel interior | 3: 2400 / 3200 / 800 | Sí |
| N0-B real / compuesto real | 2, sin restar | 2: 2900 / 3000 | Sí, salvo el redondeo float32 de H0 (≤ 3e-4 mm²) |

**Detalle de la comparación:**
- **Triángulos por panel:** iguales a los del prototipo H0 en los 12 casos.
- **Triángulos del GLB:** dev.7 da menos porque la comparativa no lleva arte y el GLB de H0 sí (por ejemplo, ventana centrada: 44 de sólidos más 10 de arte = 54 en H0).
- **Estanqueidad y conformidad:** todas las mallas son estancas y los GLB salen con 0 errores.
- **Diferencias con el legacy:** son las mismas de H0 (11 de 12), ahora en el producto con el motor experimental activo. Se conservan como evidencia.

## 6. Matriz de compatibilidad (modelos sin regiones interiores)

| Motor y modelo | Mallas | GLB | Evidencia |
|---|---|---|---|
| Legacy (predeterminado), cualquier troquel | Idénticas a dev.6 (sin `holes`, el código nuevo no añade nada) | Idéntico: `ffafe55f…` y `cd799b59…` byte a byte | `ebony-visor.test.mjs`, `dev7-banco` (referencias), caracterización F1 (A6–A9, puente) |
| Experimental activo, sin anillos | Byte a byte iguales a v1 | Byte a byte igual a v1. Caja botánica real, plano y a 60°: **byte a byte** las referencias de maduración (`6d618320…`, `e873a319…`) | `dev7-escena` (7.2/7.3), `dev7-banco` (referencias), `producto-navegador.test.mjs` (equivalencia semántica con el RC) |
| Experimental activo, panel sin anillos dentro de un modelo con anillos | Byte a byte igual a v1 | — | `dev7-escena` (7.2) |
| Experimental activo, con anillos | Nuevas (perforadas) | Nuevo; 4 referencias en `docs/fase2/evidencia/dev7/glb/` | `dev7-escena` y `dev7-banco` |
| Legacy, troquel con huecos | Sin cambios: KI-05 y KI-06 preservados | Sin cambios | `dev7-banco` (KI-05/KI-06), batería histórica |
| API v1 (`adaptarPanelModel` y motor por defecto) | — | — | Pruebas de F2A-2 y F2A-3 sin tocar: 465 en verde |

## 7. Baterías y huellas

**Baterías** en secuencia, con el RC instalado e Illustrator cerrado (`.scratch/dev7/run2/`, 2026-11-11):

| Batería | Resultado | Antes (dev.6) |
|---|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida | Igual |
| Navegador | 148/148 | Igual |
| Producto | **168/168** (153 + 15 de dev.7) | 153/153 |
| Experimental | **518 pasan, 1 falla** (465 + 54 del contrato) | 464 pasan, 1 falla |
| Histórica | Node 659 pasan, 3 fallan, 1 omitida; navegador 148/148 | Igual |

**Fallos E1 de aislamiento:**
- Son los 4 de siempre: el dry-run del instalador, los residuos del instalador, `verify-isolation.sh` y el aislamiento de extensiones.
- **Causa comprobada en el registro:** «existe una copia tesseract-v3* en el CEP del usuario», es decir, el RC instalado.
- **Contraprueba:** `verify-isolation.sh --experimental-instalado`, con la ruta absoluta del RC, sale con 0.
- No hay fallos nuevos. Las baterías con el slot vacío exigen retirar el RC, que no está autorizado; quedan para la validación CEP.

**Primera pasada:** dio además 3 fallos de arquitectura y 2 de aislamiento, todos reales y causados por dev.7. Se corrigieron en `fc9c742` (§3).

**Pruebas añadidas después de las baterías:** las de referencias GLB (perforadas y de maduración) se añadieron tras la segunda pasada y se ejecutaron aparte, junto con el resto del banco: 7/7.

**Huellas nuevas** (dev.7 está abierta: se regeneraron una vez, en `1319d68`, tras la corrección de arquitectura):

| Huella | `main.js` |
|---|---|
| `tests/golden/producto-3.0.1-dev.7.SHA256SUMS` | `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b` |
| `tests/golden/dist-3.0.1-dev.7.SHA256SUMS` (`DIST_PIN`) | `a60a37d8468358347f0ded329c7c184a64f72650ba021188bb3f635c2e8c6e58` |
| `producto-3.0.1-dev.6`, `dist-3.0.1-dev.6`, dev.5, dev.1 y `dist-a9` | **Conservadas**. Una prueba exige las de dev.6 iguales a `78cdb4b` |

**Referencias GLB nuevas** (`docs/fase2/evidencia/dev7/glb/SHA256SUMS`; motor activo, sin arte, bundle real en banco):

| Referencia | SHA-256 |
|---|---|
| `n0b-activo-plano.glb` | `3ab1252daf56c01dab4d19433536cb4a58a2beab4729379247c035068ddfa4a1` |
| `n0b-activo-60.glb` | `b3beb9f16b4608fa2b1444a64c8fa674a9ead2b3ac13411fa80b9bef083a09f3` |
| `hueco-centrado-activo-60.glb` | `4d5c03b63c67de2257e6ba06d4119bb7cb8c9315029fc608cd197dd46d79965b` |
| `anidados-activo-60.glb` | `bfbf698a52cb64258db39ed6b44a4183636ea9ec3a9c7714c4c4a0c66a4d7b92` |

## 8. Riesgos residuales

| # | Riesgo | Situación | Mitigación o siguiente paso |
|---|---|---|---|
| R7-1 | Solo el motor experimental produce huecos; con el legacy (predeterminado), KI-05 y KI-06 siguen | Por decisión D1 | La promoción del motor es otra decisión, no autorizada. El aviso en Diagnóstico queda pendiente |
| R7-2 | Uniones en T de earcut con vértices colineales (KI-40) | Preexistente en el motor experimental (RC, caja botánica real); dev.7 lo hereda con aristas de huecos colineales. *Corrección del 2026-11-11: no está en el legacy, que tiene otro defecto, KI-41.* Caracterización: `DEV7_KI40_INFORME.md` | Sin bordes abiertos ni grietas en banco y con GLB conforme. La corrección cambiaría los GLB sin huecos: versión posterior; reserva para promover el motor |
| R7-3 | Pinzamientos (contorno o anillos que se tocan en un vértice): arista no-variedad en la línea de pinzamiento | Geometría correcta de un contacto puntual; probado | Ninguna; declarado en las pruebas |
| R7-4 | Sin validación CEP real ni Chromium 99 auténtico | El banco es Chrome headless | Procedimiento propuesto: `DEV7_PROCEDIMIENTO_CEP.md` |
| R7-5 | Rendimiento con muchos huecos o con curvas (KI-07, KI-08) no medido | Fuera de alcance de dev.7 | Medir en una fase posterior |
| R7-6 | Entrada inválida (lazo autointersecado, hueco fuera o que cruza el contorno, duplicado): el núcleo aplica la regla par-impar y declara la discrepancia de conservación, sin mensaje al usuario | Comportamiento coherente y probado | Mostrar `f2a2.conservacion` en Diagnóstico (posterior) |
| R7-7 | Z-fighting entre el arte (+0,08 mm) y los cantos de las ventanas | No se ve en banco | Revisión visual en CEP |
| R7-8 | En el banco, la etiqueta se comprueba en coordenadas del panel; su legibilidad sobre bandas estrechas de material no se ha evaluado visualmente | Algoritmo determinista y probado | Revisión visual en CEP |

## 9. Siguiente paso

El procedimiento propuesto para la validación en Illustrator CEP real está en `docs/fase2/DEV7_PROCEDIMIENTO_CEP.md`. **No se ha ejecutado**: requiere una autorización nueva, con fecha.
