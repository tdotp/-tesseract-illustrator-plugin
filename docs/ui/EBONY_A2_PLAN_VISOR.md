# Ebony A2: plan de ajuste visual del visor y del inspector

**Fecha:** 2026-11-06 · **Base:** `3.0.1-dev.3` (`1bcabbc`) · **Estado:** propuesta. **No se ha modificado código.** Pendiente de tu autorización.

## Alcance

**Se conserva** la cabecera, las etapas, la navegación, la paleta, Materiales, Artwork, el plegado persistente, el pie de exportación y la pantalla de Importación (aprobada).

**Se toca solo** la composición del visor y la jerarquía de los controles de plegado, siempre en la capa de presentación `ui/`.

**No se toca:** `src/`, `panel/`, `experimental/`, la geometría, el plegado, el artwork, la exportación, el plugin original, `TesserArt_Validator`, los goldens históricos ni el RC instalado. Sin push.

## Parámetros actuales del visor

Medidos en `src/scene/viewport.js`, `src/scene/labels.js`, `src/fold/folding.js` y `ui/scripts/shell.js`, y en banco con el troquel real de N0-A.

| Elemento | Valor actual | Dónde |
|---|---|---|
| Cámara | Perspectiva, FOV 45°, near = dist/2000, far = dist×200 | `viewport.js` |
| Órbita inicial | Polar 60° (30° sobre el plano), azimut 45° | `fitCamera3D` |
| Distancia de encuadre | `max(maxDim × 1,8; 180)`; no tiene en cuenta FOV ni proporción | `fitCamera3D` |
| Cuándo se reencuadra | Al construir, cambiar base, material o espesor, y con «Encuadrar». **No al plegar** | `controller.js`, `fold-controls.js` |
| Orientación | El troquel está en el plano XZ (`foldRoot.rotation.x = −90°`); la rejilla, en y = 0 | `folding.js` |
| Luces | Ambiental 0,6, hemisférica 0,65 y direccional 0,8; suman más de 2 | `viewport.js` |
| Material del panel | Phong; blanco `#d9d5cc` y base `#ece7dd` | `look.js`, `panel-meshes.js` |
| Rejilla | `GridHelper` de 1200 mm, celdas de 20 mm, opacidad 0,14 (Ebony); ejes ocultos | `viewport.js`, `shell.js` |
| Fondo | `#151414` sólido | `shell.js` |
| Etiquetas | 11 sprites P0…Pn de 34 × 12,75 mm, siempre delante (`depthTest:false`); tras confirmar base, solo la de la base | `labels.js`, `folding.js` |

Los paneles miden unos 40 mm de ancho, así que cada etiqueta cubre alrededor del 85 % de ese ancho.

## Diagnóstico: por qué N0-A a 60° se ve plano

**No es un defecto de geometría.** Los paneles giran lo esperado: inclinaciones de 0°, 29°, 51°, 60° y 76° a 60°, y 90° en las paredes a 90°. El modelo pasa de 223 mm en plano a 147 mm de alto a 60°, y el GLB de control es idéntico al de versiones anteriores.

El aspecto plano tiene cuatro causas de presentación, medidas en banco:

| # | Causa | Medida |
|---|---|---|
| 1 | **Encuadre fijado con el modelo plano** | Al plegar no se reencuadra: a 60° el modelo ocupa el 12 % del visor (30 % tras «Encuadrar»). A 90° queda recortado por abajo (NDC −1,03) |
| 2 | **Iluminación saturada** | El 91 % de los píxeles del modelo son blanco puro a 60° y a 90°: todas las caras salen iguales y se pierde el volumen |
| 3 | **Pose bajo la rejilla, vista desde arriba** | Con base P0, el plegado positivo lleva las paredes hacia −Y (centro del modelo en y = −61 mm), bajo el plano de la rejilla. La cámara, 30° por encima, ve la cara exterior de P0 y las paredes se alejan de ella |
| 4 | **Etiquetas encima de todo** | 11 etiquetas casi tan anchas como los paneles tapan el modelo |

**Inconsistencia que no es defecto del motor:** la barra general muestra «+60°» mientras el pliegue seleccionado muestra «−60°» con el mismo plegado. La barra usa el ángulo interno y las filas usan el signo de cada pliegue (`signos = [−1,−1,−1,−1,−1,−1,+1,+1,−1,+1]`). Unificar la convención exige tocar `src/ui/fold-controls.js` o `src/fold/angles.js`, fuera de `ui/`: lo dejo como decisión aparte (D-3).

## Propuesta para el visor

Todo en la capa de presentación. La rejilla, la niebla, las luces y las etiquetas no entran en el GLB, que solo exporta mallas; las pruebas byte a byte lo comprobarán.

| # | Ajuste | Cómo, sin tocar `src/` | Objetivo |
|---|---|---|---|
| V-1 | **Encuadre automático por caja envolvente** | En `onBeforeRender`, cuando cambia la firma del modelo (ángulos, base, paneles, espesor) o el tamaño del lienzo, recalcular objetivo y radio desde la esfera envolvente, con FOV vertical y horizontal y un 12 % de margen | Modelo protagonista y sin recortes al plegar ni al cambiar de base |
| V-2 | **Respeto a la cámara del usuario** | Si el usuario orbita o hace zoom, el encuadre automático se suspende; «Encuadrar» lo reactiva | Que el reencuadre nunca pelee con la mano del usuario |
| V-3 | **Iluminación sin saturar** | Ajustar la intensidad de las 3 luces existentes; punto de partida: ambiental 0,25, hemisférica 0,35 y direccional 0,75; se calibra contra el criterio | Caras distinguibles por orientación |
| V-4 | **Suelo bajo el modelo** | La rejilla se coloca en el mínimo Y de la caja envolvente, con tamaño y celda proporcionales al modelo | Que el modelo apoye en el suelo en lugar de atravesarlo |
| V-5 | **Rejilla secundaria, sin horizonte** | Colores Ebony muy tenues y niebla `#151414` que empieza detrás del punto más lejano del modelo; al modelo nunca le alcanza | La rejilla no compite y desaparece la línea de horizonte |
| V-6 | **Etiquetas ocultas por defecto** | Interruptor «Etiquetas» junto a «Encuadrar» y «Ayuda». Tras Shift+clic o Alt+clic se muestran 2 s las etiquetas afectadas | Disponibles cuando importan, sin tapar el modelo |

**Sin cambios:** el fondo `#151414`, el visor Three.js y la órbita, el zoom, el desplazamiento y la selección actuales.

## Propuesta para el inspector

**Medido en banco** (en real coincidía la proporción del visor en todos los tamaños):

| Comprobación | Resultado |
|---|---|
| Acceso con scroll | Con «Pliegues individuales» abierto, los 14 controles de Plegado se alcanzan a 501×701 y a 601×799. Materiales, Artwork y Diagnóstico, también |
| Plegado | Pide 15 px de scroll a 701 de alto |
| Diagnóstico | El registro técnico tiene su propio scroll de 160 px dentro de un inspector de 130 px: un scroll dentro de otro más pequeño |
| Pliegues individuales | Con la lista abierta caben unas 2,5 filas a 501×701 |
| Controles rojos | La barra general y el pliegue seleccionado son crimson y solo los separa la fila de pestañas. Con la lista abierta llegan a verse 4 barras crimson |
| Relleno de las barras | Se pinta desde −180°: a 0° ya se ve medio relleno |

| # | Ajuste | Archivo |
|---|---|---|
| I-1 | La barra persistente pasa a llamarse «Plegado general» y es la única en crimson | `ui/index.html`, `ui/app.css` |
| I-2 | El pliegue seleccionado lleva el rótulo «Pliegue seleccionado», con «C0 · P0 → P1» debajo, y una barra neutra en Gray | `ui/scripts/shell.js`, `ui/scripts/mensajes.js`, `ui/app.css` |
| I-3 | Las filas de «Pliegues individuales» también van en neutro, con sus etiquetas sin cambios | `ui/app.css` |
| I-4 | El relleno de las barras con signo parte de 0°: a 0° no hay relleno | `ui/scripts/shell.js` |
| I-5 | El registro técnico no supera la altura útil del inspector | `ui/app.css` |

No se elimina ninguna capacidad, solo cambian rótulos, color y jerarquía.

## Decisiones previas a ejecutar

- **D-1:** etiquetas ocultas por defecto con interruptor y aparición temporal tras seleccionar, como propongo, o solo con el interruptor.
- **D-2:** reencuadre automático suspendido al orbitar, como propongo, o siempre activo.
- **D-3:** convención de signo de la barra general frente a los pliegues. Unificarla toca `src/`; hasta entonces, I-1 e I-2 solo la hacen explícita con los rótulos.
- **D-4:** versión `3.0.1-dev.4`, conservando la huella de `dev.3`.

## Archivos afectados

| Archivo | Cambio |
|---|---|
| `ui/scripts/visor.js` (nuevo) | Encuadre automático, luces, suelo, niebla y etiquetas, en un módulo aparte de `shell.js` |
| `ui/scripts/shell.js` | Llamada al módulo del visor, relleno desde 0° y rótulos |
| `ui/index.html` | Interruptor «Etiquetas» y rótulo «Plegado general» |
| `ui/app.css` | Barras neutras, jerarquía del pliegue seleccionado y altura del registro |
| `ui/scripts/mensajes.js` | Rótulo del pliegue seleccionado |
| `tools/build/build-experimental.mjs`, `tests/lib/d0.mjs`, `tests/producto/d0.test.mjs` | Versión `dev.4` |
| `tests/golden/producto-3.0.1-dev.4.SHA256SUMS` (nuevo) | Huella nueva |
| `tests/producto/ebony-visor.test.mjs` (nuevo) | Criterios de abajo, con ratón real |
| `tools/a4/ebony-cep.mjs` | Comando `visor` para la validación en CEP |

## Riesgos

| Riesgo | Mitigación |
|---|---|
| El GLB cambia por añadir u ocultar objetos de escena | Solo mallas van al GLB; las pruebas existentes comparan 4 GLB byte a byte |
| El reencuadre automático interfiere con la órbita | V-2 y una prueba de órbita con ratón real |
| Las etiquetas ocultas afectan a la selección | La selección usa las mallas, no los sprites (`picking.js`); las pruebas de Shift y Alt lo confirman |
| Coste por fotograma | La caja envolvente solo se recalcula cuando cambia la firma |
| La niebla tiñe el modelo | Empieza detrás del punto más lejano; una prueba de color lo verifica |
| El banco no es CEP | Validación final en Illustrator real, con nueva autorización |

## Criterios de prueba

Banco a 501×701 y 601×799, y después Illustrator real.

| Criterio | Umbral |
|---|---|
| Ocupación | El modelo cubre del 55 % al 85 % del lado limitante del visor con plegado de 0°, 30°, 60°, 90°, 120°, 180° y −90°, y con 3 bases distintas |
| Sin recortes | Proyección dentro de ±0,95 NDC en todos esos casos |
| Volumen | Menos del 10 % de píxeles del modelo en blanco puro; caras con orientaciones distintas difieren al menos 12 niveles |
| Suelo | Mínimo Y del modelo ≥ y de la rejilla − 0,5 mm; sin línea de horizonte visible |
| Etiquetas | 0 visibles por defecto; el interruptor las muestra; Shift+clic y Alt+clic siguen funcionando |
| Cámara del usuario | Tras orbitar, plegar no mueve la cámara; «Encuadrar» la recupera |
| GLB | Los 4 de control, byte a byte iguales a `dev.3` |
| Inspector | Una sola barra crimson; 0° sin relleno; los 14 controles alcanzables por scroll |
| Regresión | Las 3 baterías; ninguna prueba previa se debilita |
| CEP real | Capturas de las 4 secciones a 60° y 90° en flotante y acoplado, para tu revisión visual |

## Evidencia de este diagnóstico

Está en `docs/ui/evidencia/a2-visor-diagnostico/`. Son capturas y medidas de **banco**, no de CEP, sobre `dev.3`. Las capturas reales y el informe de `dev.3` ya están en el commit `1bcabbc`.
