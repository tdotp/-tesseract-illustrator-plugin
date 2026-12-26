# dev.8: cartones texturizados (texturas del usuario)

**Fecha:** 2026-11-19 · **Versión:** `3.0.1-dev.8` · **Estado:** implementada y validada **en banco**. **Validación en Illustrator CEP real: ejecutada el 2026-11-19, APRUEBA con reservas** ([`DEV8_VALIDACION_CEP.md`](DEV8_VALIDACION_CEP.md)); RC restaurado. D8-1 corregido en `3.0.1-dev.8.1` ([`DEV8_D81_CORRECCION.md`](DEV8_D81_CORRECCION.md)); promoción pendiente de decisión del usuario.

**Base:** `main` @ `bd07c96` (dev.7 cerrada, aprobada con reservas). Ni el RC ni dev.8 están instalados.

**Alcance:** integrar la biblioteca de texturas de cartón del usuario (`Archivo 2.zip`) en el selector de materiales actual, con espesor, cantos y exportación GLB, sin alterar la geometría, las perforaciones, el arte ni el plegado.

**Sin cambios en:**
- motores (legacy y experimental), triangulación, perforaciones y plegado;
- sistema de arte y renderizador;
- three.js r132;
- goldens históricos (dev.7 y anteriores intactos y comprobados);
- RC instalado, plugin original y `TesserArt_Validator`.

---

## 1. Verificación inicial

| Punto | Estado verificado |
|---|---|
| Repositorio | `main` @ `bd07c96`, árbol limpio, sin remotos |
| Presets de material | `src/config/look.js` `MATERIAL_PRESETS` (white, kraft, gray: solo colores). Selector Ebony: muestras `data-material` → `#material-preset` → `applyMaterialPreset` (`src/ui/controller.js`) → `refreshPanelMaterials` (`src/scene/materials.js`), sin reconstruir (dev.6 C1) |
| Espesor | `S.currentThicknessMm`; campo visible → `#thickness-input` + «Apply» → reconstrucción con el plegado restaurado (dev.6 C2) |
| Paneles | `ExtrudeGeometry` no indexada con `MeshPhongMaterial` DoubleSide (`src/scene/panel-meshes.js`). En r132, el grupo 0 son las tapas (primera mitad z = 0, segunda z = espesor) y el grupo 1 las paredes, incluidas las de las ventanas de dev.7. UV de tapa = (x, y) en mm; UV de pared = proyección al eje dominante (deforma las diagonales) [MEDIDO] |
| Arte | Overlays `ShapeGeometry` + `MeshBasicMaterial` a ±0,08 mm de la cara, con **sus propios UV** (marco de la mesa de trabajo) (`src/scene/artwork.js`) |
| Exportación | `src/export/glb-scene.js` (una entrada por malla, UV = atributo `uv`) y `glb-builder.js` (textura → PNG, sampler REPEAT, `roughness 1`) |
| Liberación | `disposeObject3D` libera geometrías y materiales, **no** sus mapas: una caché de texturas compartida es segura |
| Instalación | Slot `tesseract-v3-experimental` = RC `3.0.0-rc.1` (rollback con los scripts `cep-dev*` y los respaldos `cep-rollback*`) |

## 2. Texturas: originales y versiones de ejecución

Los originales están verificados contra el zip (CRC) y **no se han modificado**. Hay una copia local, sin versionar, en `.scratch/materiales-originales/`.

| Textura | Original | Ejecución (`ui/materiales/`, en el bundle `materiales/`) | Uso |
|---|---|---|---|
| Blanco cálido | 5016×5016 RGB, `ccfea09d…` | `carton-blanco-calido-1024.jpg` (25 KB) | Paperboard: frente |
| Gris reciclado | 5016×5016 RGB, `2ccf3b7c…` | `carton-gris-reciclado-1024.jpg` (216 KB) | Paperboard: dorso y canto |
| Kraft corrugado | 5016×5016 RGB, `7a91fdc1…` | `carton-kraft-corrugado-1024.jpg` (347 KB) | Corrugated: frente y dorso |
| Sección corrugada | 8688×181 **RGBA**, `060938d0…` | `carton-corrugado-seccion-2048x64.jpg` (74 KB) | Corrugated: cantos |

**Cómo se generan:** con `tools/materiales/generar-texturas.py`, reproducible. Comprueba el SHA-256 de cada original y escribe `tools/materiales/manifiesto.json`.
- **Superficies:** 1024² (unos 5,6 MB de GPU cada una con mipmaps), JPEG q90 4:4:4, sin metadatos.
- **Sección:**
  - filas opacas 9–174 (las de fuera son el antialias del borde);
  - **23 periodos completos de onda** (8475 px desde x = 125): la costura difiere 7,7, frente a 10,7 entre columnas vecinas, así que repite sin salto;
  - 2048×64.
- **Proporción de la imagen de la sección:** no se deforma. El UV usa ancho = 51,054·espesor y alto = espesor; los píxeles de la textura no tienen por qué ser cuadrados.

**Constantes medidas en las imágenes** (no supuestas):
- kraft: **36 canales por tesela** (pico de la FFT);
- sección: paso de onda = **2,2197·espesor**.

La tesela del kraft se escala para que sus franjas tengan ese mismo paso: el frente y el canto cuentan los mismos canales.

## 3. Materiales integrados

En `MATERIAL_PRESETS` (`src/config/look.js`), sin duplicados. Las tres entradas lisas son **idénticas** a las de antes y constituyen el modo sin texturas.

| Material | Espesor | Frente | Dorso | Canto |
|---|---:|---|---|---|
| Paperboard 320 µm | 0,320 mm | Blanco cálido | Gris | Gris |
| Paperboard 425 µm | 0,425 mm | Blanco cálido | Gris | Gris |
| Paperboard 520 µm | 0,520 mm | Blanco cálido | Gris | Gris |
| Paperboard 620 µm | 0,620 mm | Blanco cálido | Gris | Gris |
| Corrugated F | 0,8 mm | Kraft | Kraft | Sección |
| Corrugated E | 1,6 mm | Kraft | Kraft | Sección |
| Corrugated B | 3,2 mm | Kraft | Kraft | Sección |
| Corrugated C | 4,0 mm | Kraft | Kraft | Sección |
| Corrugated A | 4,8 mm | Kraft | Kraft | Sección |

**El espesor sigue en el sistema de siempre:** al elegir un cartón, la interfaz pone su espesor nominal en `#thickness-input` y pulsa el «Apply» real, que reconstruye con el plegado restaurado. No depende de la resolución ni de la escala de la textura.

## 4. Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/config/look.js` | 9 presets con `stock` y `thicknessMm`; `STOCK_TEXTURES`, `STOCK_FLUTE_PITCH_PER_THICKNESS`, `STOCK_TINT`, `STOCK_FLUTE_DIRECTIONS` |
| `src/app/state.js` | Campo `currentFluteDirection: 'vertical'` |
| `src/scene/materials.js` | `refreshPanelMaterials`: con un cartón aplica sus materiales; con un preset liso hace lo de siempre, restaurando UV, grupos y material si venía de un cartón. Funciones nuevas: `getStockTexture`, `releaseStockTextures`, `stockTileMm`, `bakeStockUVs`, `makeStockMaterial`, `applyStockToMesh`, `restorePlainMesh`, `disposeMeshMaterials` |
| `src/export/glb-scene.js` | `buildExportSceneMeshes`: un panel de cartón (`userData.stockSignature`) da **una entrada por grupo** con su material. Cualquier otra malla da **la misma entrada de siempre** (la característica N4 de matrices de materiales no cambia) |
| `ui/index.html`, `ui/app.css` | Familias «Paperboard» (4) y «Corrugated» (5) en la pestaña Material; opciones en el `select` real; fila «Canal» (Vertical/Horizontal) solo con corrugado |
| `ui/scripts/shell.js`, `mensajes.js` | Las muestras reenvían a los controles reales y aplican el espesor nominal; el espesor se muestra con tres decimales cuando hacen falta (0,425 mm) |
| `tools/build/build-experimental.mjs`, `tests/lib/d0.mjs` | Versión `3.0.1-dev.8`; diferencias D-0 declaradas (5 funciones cambiadas, 9 nuevas) |
| `tests/lib/a7.mjs`, `tests/lib/dist.mjs`, `tests/producto/d0.test.mjs` | Campo de estado nuevo; huellas vigentes dev.8; **las de dev.7 se conservan y se comprueban** como las de dev.6 |
| `tests/golden/` | **Solo añadidos:** `producto-3.0.1-dev.8.SHA256SUMS` (main.js `9cfd48a9…`, más las 4 texturas) y `dist-3.0.1-dev.8.SHA256SUMS` (main.js `247302208…`) |

**Cómo funciona la capa de materiales** (solo cuando hay un cartón elegido):
- **Grupos:** las tapas de la `ExtrudeGeometry` se reparten en tres grupos: dorso (z = 0), frente (z = espesor) y canto. Cada uno lleva un `MeshPhongMaterial` con su textura, en lugar del Phong liso. **Posiciones, índices y normales no cambian.**
- **UV:**
  - se escriben las coordenadas de material en el atributo `uv`, y las originales se guardan y se restauran exactamente al volver a liso;
  - el arte conserva sus overlays y sus UV;
  - el marco local es el del troquel centrado, común a todos los paneles: la textura continúa de un panel a otro como en una lámina real.
- **Canto corrugado:** `u = (posición · normal al canal) / (51,054·espesor)`, `v = z / espesor`.
  - Un corte **perpendicular** al canal muestra la onda.
  - Uno **paralelo** muestra las bandas de una sección fija.
  - Uno oblicuo muestra la onda alargada en 1/|sen θ|.

  Es la geometría de un corte real, continua en esquinas y en ventanas.
- **Canto de paperboard:** gris isótropo, con u a lo largo de cada pared, sin deformar las diagonales.
- **Texturas:**
  - una por archivo, compartidas por todos los paneles (`RepeatWrapping`, mipmaps, anisotropía ≤ 8);
  - las que el cartón nuevo no usa se liberan en cada cambio, y todas al volver a liso;
  - en el banco: **2 texturas de cartón en GPU como máximo**.
- **Base:** se distingue con un tinte (`#f2f2f2` frente a `#dcdcdc`), igual que `shellBase` frente a `shell`.
- **Aristas y puentes de bisagra:** usan los colores del preset (`line`, `hinge`), por el camino de siempre.

## 5. Orientación del canal: **resuelta**

- **Control:** dirección **vertical u horizontal respecto al troquel plano**, en el estado (`S.currentFluteDirection`) y en la interfaz (fila «Canal»).
- **Qué cambia con ella:**
  - el giro de la textura kraft, cuyas franjas son los canales;
  - el eje perpendicular que define la onda del canto.
- **No exige** tocar contratos geométricos: solo cambian los valores de UV del cartón.
- **Coherencia al plegar:** el marco es el del troquel plano, así que la dirección es coherente al plegar, porque cada panel lleva su UV en su propio marco local.
- **Comprobado en pruebas** (§6) y **en el banco** (§7): con canales verticales, el canto izquierdo muestra la onda; con canales horizontales, ese mismo canto muestra bandas y el otro, la onda.

## 6. Pruebas

**Nuevas** (`tests/producto/dev8-materiales.test.mjs`, 11/11; three.js r132 real en Node con los módulos reales):

| # | Prueba |
|---|---|
| 1 | Presets: 9 cartones con su espesor; las 3 lisas idénticas; texturas = manifiesto (SHA-256) |
| 2 | Selección y cambio entre los 9 y vuelta a liso: frente/dorso/canto con su textura; UV, grupos y material liso restaurados exactamente |
| 3 | Superficies diferenciadas por z y espesor real de cada cartón |
| 4 | Canto corrugado: fórmula exacta, bandas en paralelo, onda en perpendicular, en las dos direcciones |
| 5 | Superficie kraft: dirección y paso (36 canales por tesela) |
| 6 | Ventanas de dev.7: paredes interiores con el canto; arte perforado y sus UV intactos |
| 7 | Plegado a 0°, 60° y 90°: mismos materiales, UV, posiciones y arte |
| 8 | Texturas compartidas, reutilizadas y liberadas; materiales liberados al cambiar |
| 9 | Liberación de las texturas que el cartón nuevo no usa |
| 10 | **Modo liso intacto:** GLB byte a byte igual antes y después de pasar por un cartón |
| 11 | GLB con cartón: una primitiva por superficie con su textura y TEXCOORD_0; arte intacto; 0 errores de conformidad |

**Baterías completas, en secuencia:** ver §9.

## 7. Evidencia visual: **banco, no CEP**

- **Hoja:** [`evidencia/dev8-banco/hoja-materiales-banco.png`](evidencia/dev8-banco/hoja-materiales-banco.png).
- **Capturas y datos:** `evidencia/dev8-banco/capturas/`, `resultado-*.json`, script `banco-materiales.mjs.txt`.
- **Entorno:** bundle de producto en Chrome 157 sin interfaz, DPR 1,25, 601×799, puente CEP simulado, caja botánica real, WebGL2 sobre ANGLE Metal (Apple M1 Max).

| Medida | Resultado |
|---|---|
| Texturas cargadas | 1024² (superficies) y 2048×64 (sección) |
| Espesor aplicado | 0,425 / 3,2 / 1,6 / 4,8 mm, según el cartón |
| Errores de consola | **0** |
| Arte | 22 overlays (11 paneles × Front/Back) **conservados** en todos los cambios |
| Color del arte | Mediana idéntica en liso, Paperboard y Corrugated (verde 39/95/6, azul 33/43/151; ±1 por el muestreo) |
| Memoria | Al volver a liso, las texturas de cartón se liberan (GPU: 4 → 2, las del arte) |

## 8. Exportación GLB

- **Modo liso:** el GLB es **byte a byte** el de antes. Lo demuestran la prueba 10 y las baterías, que comparan los GLB de referencia.
- **Con un cartón:**
  - cada panel se exporta en tres primitivas (frente, dorso y canto), con su textura como `baseColorTexture` (PNG) y su `TEXCOORD_0` de material;
  - el sampler es REPEAT;
  - el tinte va en `baseColorFactor`;
  - el arte sale igual que antes;
  - 0 errores de conformidad (prueba 11).
- **Contrato de exportación:** no cambia para ninguna otra malla. La ampliación es un camino separado, activado solo por `userData.stockSignature`.

## 9. Resultados de las baterías

Las tres en secuencia, el 2026-11-19, con el RC en el slot. Registros en `.scratch/dev8/baterias-final/`.

| Batería | Resultado | Fallos |
|---|---|---|
| `run-all`: Node | 660 aprobadas, 3 fallos, 1 omitida (de 664) | Los **3 E1** del RC instalado: *dry-run*, instalador y `verify-isolation` (esperados con el RC en el slot) |
| `run-all`: navegador y resto | 52, 13, 31, 32, 4, 6, 3, 7: todas aprueban | — |
| `run-all`: **producto** | **226/226** | — |
| `run-experimental` | 520/521 | **1 E1**: aislamiento de extensiones CEP (el RC instalado) |
| `run-historico` | Node 659 aprobadas, 3 fallos, 1 omitida; resto en verde | Los mismos 3 E1 |

**Sin el RC en el slot**, E1 da 0 (comprobado en la validación de dev.7).

**Tres guardas de producto se ajustaron, cada una con su motivo** (ninguna se relaja):

| Guarda | Ajuste |
|---|---|
| `geometry-golden` («constantes iguales al golden») | En `src/` excluye solo los 9 presets declarados en `tests/lib/d0.mjs` `D0_MATERIAL_PRESETS_NUEVOS` (todos o ninguno, en su orden). white, kraft y gray siguen comparándose con el golden de F1 |
| `f2a3-contratos` («alarma estática») | La misma ordenación de `used` en `glb-scene.js` baja de la línea 76 a la 83; `scene/materials.js` no añade ninguna operación que mute en sitio |
| `f2a3-bundle` («control de paridad») | La capa `ui/` son los archivos que existen en `ui/` salvo `scripts/` (antes, una lista fija de tres), así que incluye `ui/materiales/` |

**Ensayos de los scripts CEP de dev.8** (sin instalar nada):

| Ensayo | Resultado |
|---|---|
| `probar-baterias-dev8.sh` | **12/12** |
| `probar-rechazos-dev8.sh` | **26/26** tras el commit `13b6d49` (P1 exige un repositorio limpio); slot, extensiones y respaldos sin cambios; no se creó `cep-rollback-dev8` |

En la derivación de los scripts se corrigió un error propio: las referencias a la validación anterior apuntaban a `cep-rollback-dev8` en vez de a `cep-rollback-dev7`.

**Huellas de los scripts locales de dev.8** (`.scratch/ebony/`, sin versionar):

```
c1c6fc39425123a48309281f5f3284df7c7498128cc2c2791efe760366a44b91  cep-dev8-comun.sh
85dfacac65d2ae1b36c7fac4def0f44993f3c5be95bc594c91e40e6b38cd1a9b  cep-dev8-paso1.sh
13c240b48ca031b5e99050ff050eca7fd57e314672f7ee03d047c27cb191a39e  cep-dev8-retirar.sh
7342ea6491cdb334e52a1e4f572764288d3c0ae3a50ca0125acf4ec6d957a22b  restaurar-rc-dev8.sh
6c045f4ed35c34e0004e240b8fa43fcc1be30f6b41178f6923466dad551ec68e  baterias-vacio-dev8.sh
4452f142e3a43c75f2705926e108a8fa4d1799806035429b9685c32a387217bc  ensayos-dev8/probar-rechazos-dev8.sh
2f252e990a3ecd19fd0a4a1660d035f294869f7a79ebdfd4856c4c6a208a118a  ensayos-dev8/probar-baterias-dev8.sh
```

## 10. Compatibilidad CEP y Chromium 99

- **Medido en banco** (Chrome 157): sin errores y con WebGL2.
- **Lo que no introduce el código:**
  - APIs nuevas de JS ni de CSS;
  - dependencias de red: carga local relativa a `index.html`, como `libs/`;
  - WebGL2 obligatorio (JPEG, mipmaps y texturas potencia de dos).
- **Illustrator CEP real: NO VERIFICADO.** Requiere instalar dev.8 temporalmente. Los scripts `cep-dev8-*` (derivados de los de dev.7, con la huella `9cfd48a9…` y el respaldo nuevo `cep-rollback-dev8`) están preparados en `.scratch/ebony/` y **pendientes de tu autorización expresa y fechada**.

## 11. Limitaciones y pendientes

| # | Punto |
|---|---|
| L1 | **Validación en Illustrator CEP real:** ejecutada el 2026-11-19, APRUEBA con reservas (D8-1 espesor visible 0,42 con 0,425 aplicado): [`DEV8_VALIDACION_CEP.md`](DEV8_VALIDACION_CEP.md). D8-1 corregido en `3.0.1-dev.8.1` y revalidado: [`DEV8_D81_CORRECCION.md`](DEV8_D81_CORRECCION.md) |
| L2 | **Gestión de color (F0, incidencia previa, sin corregir):** el visor sale en lineal sin recodificar. Las texturas de cartón se cargan **a propósito** en `LinearEncoding` para verse con los valores de la imagen, igual que los colores lisos. El arte sigue oscurecido como antes (sin cambios por esta integración). Cuando se corrija F0, hay que pasar estas texturas a sRGB. **Dependencia separada** |
| L3 | **Proporción de la onda:** es la de la imagen (paso = 2,22·espesor) para todos los corrugados. Los pasos reales varían (F ≈ 3,0·e; A ≈ 1,85·e). Se prefirió no deformar la imagen; una escala por tipo de canal sería un ajuste posterior |
| L4 | **Puentes de bisagra:** color liso (`hinge`) sin textura cuando no hay arte, como antes |
| L5 | **Paperboard:** la textura blanca es casi uniforme (media 250/249/248), así que el frente se parece al blanco liso. El canto es una franja gris de 0,32–0,62 mm |
| L6 | **Volver a un preset liso conserva el espesor** del último cartón: los presets lisos nunca fijaron espesor. El usuario puede cambiarlo como siempre |
| L7 | **Memoria y resolución:** 1024² por superficie. Subir a 2048² es un cambio de parámetro en el script de generación |
| L8 | **Originales sin versionar** (111 MB): solo el manifiesto con sus huellas y el script; los originales siguen en `Archivo 2.zip` y en `.scratch/` |

## 12. Commit y rollback

- **Commits locales:** `13b6d49` (implementación, pruebas, texturas y documentación) y este registro de los ensayos. Sin push.
- **Rollback del código:**

  ```bash
  git revert 13b6d49
  ```

  O bien volver a `bd07c96`. dev.7 y sus huellas siguen intactas.
- **Instalación:** no cambia. El RC sigue en el slot. Si se autoriza la validación CEP, el retorno al RC se hace con `restaurar-rc-dev8.sh` desde `cep-rollback-dev8`.
