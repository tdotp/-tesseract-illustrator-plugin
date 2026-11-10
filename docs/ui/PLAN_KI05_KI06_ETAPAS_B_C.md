# Plan de la siguiente fase: KI-05/KI-06, etapa B y etapa C

**Fecha:** 2026-11-09 · **Estado:** propuesta del 2026-11-09. **`dev.6` (B/C acotadas) y H0 autorizados el mismo día; el resto sigue reservado** (ver §7).

**Base:** el baseline de interfaz `3.0.1-dev.5` (`e45abed`) y el RC instalado (`b36f3d89…`).

**Alcance de la preparación:** solo lectura de `src/`, `ui/`, `experimental/`, las pruebas y la documentación. No toqué geometría, motores, código de producto, el plugin original ni `TesserArt_Validator`.

**Sobre este archivo:** se preparó en `.scratch/plan/` y se trasladó a `docs/ui/` por la autorización del 2026-11-09, tras comprobar que no contiene información sensible. Las secciones 1 a 6 son la propuesta original, sin cambios; la §7 registra lo que se decidió.

**Etiquetas:**
- **[MEDIDO]:** lo prueba un test o un fixture existente.
- **[CÓDIGO]:** leído en el código.
- **[INFERENCIA]:** pendiente de medir en la tarea H0.

## 0. Reglas que condicionan las tres líneas

| Regla | Efecto |
|---|---|
| Línea de producto D-0 | Todo cambio en `src/` es una diferencia autorizada y exacta en `tests/lib/d0.mjs`. La batería histórica (commit congelado) no cambia |
| Baseline `dev.5` congelado | Cada entrega es una versión nueva (`dev.6`, `dev.7`…) con su huella `producto-3.0.1-dev.N.SHA256SUMS`, y `dev.5` no se toca |
| GLB de control `cd799b59…` | B y C no deben alterarlo. KI-06 sí cambia el GLB de los modelos **con** huecos, así que va en una versión aparte |
| CEP real | Cada versión requiere su validación en Illustrator, con preflight, instalación temporal y restauración del RC |

## 1. Diagnóstico de KI-05 y KI-06: huecos y ventanas

### 1.1 Mecanismo en el motor legacy, el de producción por defecto

**Paneles** (`src/core/legacy/panels.js:74-98`) [CÓDIGO]:
- Las caras salen de la topología de cortes cerrados y pliegues.
- Cada cara se filtra por el **centroide de su anillo exterior**: tiene que caer dentro de una carcasa y fuera de todo hueco (`:79-82`).
- El panel guarda solo `vertices`, es decir, su anillo exterior. Los huecos quedan en `contourInfo.holes`, sin asignar a ningún panel.

**KI-05, ventana centrada** [MEDIDO, `known-issues.test.mjs`, fixture `hueco-centrado`]:
- El centroide del anillo exterior cae dentro de la ventana, así que el panel entero se descarta.
- Por KI-09, en su lugar se cuela la cara exterior: 6400 mm² en vez de los 2 paneles correctos, que suman 5600 mm².

**KI-06, el hueco no se resta** [MEDIDO, fixture `hueco-descentrado`, con +200 mm²; CONFIRMADO en CEP real con N0-B el 2026-10-25]. El hueco falta en tres sitios:
- **Escena:** `new THREE.ExtrudeGeometry(shape, …)` sin `shape.holes` (`src/scene/panel-meshes.js:60`).
- **Arte:** el overlay usa `ShapeGeometry(shape)`, también sin huecos (`src/scene/artwork.js:63`), así que el arte taparía la ventana aunque el panel la tuviera.
- **GLB:** se construye desde la escena (`src/export/glb-*.js`), así que también sale sin hueco.

### 1.2 Mecanismo en el motor experimental (selector F2A-3, modo activo)

**KI-05 está corregido:** el adaptador coincide con el oráculo en el caso del hueco centrado [MEDIDO, `docs/fase2/F2A2_INFORME.md`, tabla de diferencias esperadas].

**KI-06 persiste:**
- El contrato `PanelModel v1` expone solo el anillo exterior y el área **bruta**; DP-6 está aplazada.
- Los huecos ya están calculados por panel en `f2a2.paneles[i].huecos`, como anillos CW de tipo `hueco`, `crease` o `mixto`, pero la escena no los lee (decisión D-F2A2-4).

**Conclusión:** KI-05 depende del motor; KI-06 depende del **contrato y de la escena**, sea cual sea el motor. Son dos correcciones distintas.

### 1.3 Efectos colaterales de restar huecos

| Área | Efecto | Riesgo |
|---|---|---|
| Etiquetas | La etiqueta va en el centroide, así que con ventana centrada flotaría dentro del hueco | Medio: anclar en un punto interior (polo de inaccesibilidad) |
| Selección | El raycast atravesará el hueco, que es lo correcto | Bajo |
| Arte | Hay que restar el hueco en el overlay; las UV por artboard no cambian | Medio: z-fighting y bordes del hueco |
| Pivotes de plegado | Dependen de las aristas de pliegue, no de los huecos | Bajo [INFERENCIA] |
| Base por defecto | Hoy es la mayor área bruta; pasar a neta (DP-6) puede cambiar la base y con ella todo el árbol | Alto: mantener la bruta en esta línea |
| GLB | Cambia solo en modelos con huecos; los demás deben dar los mismos bytes | Controlable con huellas |
| Triangulación | Huecos que tocan el borde o que son casi degenerados pueden romper el earcut de three r132 | Medio: limitar a huecos interiores estrictos y medir antes |
| Huecos cruzados por un pliegue (`crease`/`mixto`) | No son anillos interiores: el arreglo los convierte en muescas del contorno de dos paneles | Por medir en H0 [INFERENCIA] |

### 1.4 Orden técnico propuesto: línea H

| Paso | Contenido | Toca | Tamaño |
|---|---|---|---|
| **H0** | Diagnóstico medido, solo lectura. Fixtures de hueco centrado, descentrado, varias ventanas, ventana junto a un pliegue y hueco cruzado por un pliegue, más N0-B y la Caja Botánica, en legacy y experimental. Resultado: tabla de qué huecos son interiores, qué paneles cambian y el área neta esperada | Nada | S |
| **H1** | **Decisión sobre KI-05.** (a) Resolverlo con el motor experimental (puerta 2B y criterios §5 del plan maestro), sin parchear el legacy. **Recomendada:** evita dos correcciones divergentes. (b) Parche mínimo del legacy en la línea de producto: un punto interior representativo en lugar del centroide, registrado en D-0. Puede cambiar otros casos por su acoplamiento con KI-09 | Decisión | — |
| **H2** | Contrato `PanelModel v1.1`: `holes` opcional por panel (anillos CW en las mismas coordenadas), retrocompatible porque sin `holes` todo sigue igual. El motor experimental lo rellena desde `f2a2`; para el legacy, una función pura de asignación de huecos interiores, o nada si se elige (a) | `experimental/integracion`, contrato y pruebas de contrato | M |
| **H3** | Escena: `shape.holes` en la extrusión y en el overlay de arte; etiqueta en un punto interior | `src/scene/` (D-0) | M |
| **H4** | GLB: misma geometría; huella nueva solo para los modelos con huecos; validador sin errores | `src/export/` solo si hace falta | S |
| **H5** | `3.0.1-dev.7` en CEP real con N0-B y un troquel con ventana centrada | Instalación temporal | M |

**Dependencias:**
- H2 depende de H0 y de H1.
- H3 depende de H2.
- H4 y H5 dependen de H3.
- Con la opción (a), corregir KI-05 en producción depende además de promover el motor experimental, que es otra línea y otra autorización.

**Pruebas:**
- **Node:**
  - área de la malla igual al área neta esperada en cada fixture
  - GLB de los modelos sin huecos igual byte a byte, incluido `cd799b59…`
  - validador GLB sin errores
  - KI-05 y KI-06 corregidos en la línea de producto y **preservados** en la histórica, como se hizo con KI-37
- **Banco:** máscara exacta que demuestra que el fondo se ve a través del hueco, en Blanco, Kraft y Gris; etiqueta fuera del hueco.
- **Contrato:** sin `holes`, el comportamiento es idéntico byte a byte al de v1.
- **CEP real:** la perforación se ve a simple vista en N0-B, con el GLB inspeccionado.

## 2. Etapa B: Plegado

**Ya resuelto en A2:**
- visor 3D real
- plegado general persistente
- lista de base y de pliegues
- Shift+clic y Alt+clic sin errores
- leyenda «Pliegue seleccionado»
- indicador «Crease selection» oculto (`ui/index.html:117`, nodo de contrato oculto)

| Paso | Contenido | Dónde | Necesita |
|---|---|---|---|
| **B1** | Shift+clic cambia la base **sin saltar a Material**. Hoy lo provoca `setActiveTab('material')` en `src/ui/picking.js:21` | `src/` (D-0, una línea) | Autorización de `src/` |
| **B2** | KI-39: el aviso global no debe tapar la fila de herramientas del visor | `ui/` | Decisión de UX: desplazar, acortar o cerrar el aviso al interactuar |
| **B3** | Aviso al cambiar la base, porque reinicia el plegado (D3 del kit). En B, solo un aviso no bloqueante; la confirmación D2/D3 corresponde a G | `ui/`; la vía de Shift+clic pasa por `src/ui/fold-controls.js` | Decisión de texto y forma |
| **B4** | Signo unificado: el plegado general muestra +60° y el pliegue seleccionado −60°. Cambia solo la presentación, no el modelo | `src/` (la convención vive ahí) | Decisión de convención y autorización de `src/` |
| **B5** | Etiquetas visibles tras confirmar la base y etiqueta temporal al seleccionar un pliegue | `src/scene/labels.js` y `ui/` | Autorización de `src/` |
| **B6** | Estilos en línea de los controles de plegado hoy vencidos con `!important`: pasarlos a clases | `src/ui/fold-controls.js` (D-0) | Opcional; también se puede hacer en F |

**Orden recomendado:** B1 → B2 → B3 → B4 → B5 → B6.
- B1 y B2 son pequeños y sin riesgo de GLB.
- B4 y B5 tocan la convención y las etiquetas, así que van después de decidirlas.

**Riesgos:**
- B4 puede romper pruebas que leen el texto de los ángulos; hay que hacer el inventario antes.
- B1 cambia un flujo que verifica `a9-texto-identico`; se registra en `d0.mjs`.
- KI-29: Alt+clic elige el pliegue más cercano a la cámara dentro de un umbral de 40. Queda fuera salvo que lo pidas.

**Pruebas:**
- **Banco con ratón real:** Shift+clic deja la pestaña activa; el aviso no tapa las herramientas; el aviso de base aparece.
- **Productos y regresiones:** producto + experimental + histórica sin cambios.
- **GLB:** `cd799b59…` idéntico.

## 3. Etapa C: Material

**Ya resuelto en A2:**
- muestras con los colores reales
- campo de espesor con dos decimales y coma: lo visible de KI-14
- aviso «El espesor debe ser mayor que 0»

| Paso | Contenido | Dónde |
|---|---|---|
| **C1** | **Conservar pose y cámara al cambiar material.** Hoy `applyMaterialPreset(…, true)` reconstruye todo con `build3DFromPanels`, que hace `clearAllMeshes` y reinicia `foldRoot`, y después llama a `fitCamera3D()` (`src/ui/controller.js:21-40`). Propuesta: cambiar solo los colores y materiales de las mallas, sin reconstruir | `src/ui/controller.js` (D-0) |
| **C2** | **Conservar pose y cámara al cambiar espesor.** El espesor sí exige reconstruir la geometría (`:225-246`). Propuesta: guardar ángulos por pliegue, base y cámara (posición, objetivo y zoom), reconstruir, restaurar y no reencuadrar si la cámara era manual (`ui/scripts/visor.js`, modo automático) | `src/ui/controller.js` (D-0) y `ui/` |
| **C3** | KI-14 interno: el estado en inglés usa `toFixed(1)` (`controller.js:217,246` y `fold-controls.js:94`); la traducción visible ya usa 2 decimales. Opcional, porque solo es registro interno | `src/` (D-0) |
| **C4** | Error «El espesor debe ser mayor que 0» junto al campo, como pide el kit, además del aviso global | `ui/` |

**Alternativa a tocar `src/`:** envolver el flujo en `experimental/integracion/controller-cep.js`, como se hizo con KI-30. Duplicaría lógica y dependería de detalles internos. **No la recomiendo.**

**Orden recomendado:** C1 → C2 → C4 → C3. C1 es la mayor ganancia de uso con el menor riesgo.

**Riesgos:**
- La identidad de los pliegues tras reconstruir tiene que ser estable: mismo `panelData`, mismo orden y mismos ids. Hay que verificarlo antes de restaurar ángulos.
- El espesor desplaza los pivotes; los ángulos siguen siendo válidos, pero hay que comprobar que no haya saltos.
- No debe volver KI-30, el reinicio de base al cambiar de documento o de motor, que es correcto.

**Pruebas:**
- **Banco con ratón real:** fijar ángulos, orbitar, cambiar material y espesor. Los ángulos y la cámara (esféricas y objetivo) deben quedar iguales dentro de una tolerancia, y el modo de encuadre debe respetarse.
- **GLB:** el exportado tras el cambio debe ser igual al de una construcción nueva con el mismo espesor, ángulos y base. `cd799b59…` debe salir idéntico sin cambios.
- **Regresiones:** baterías completas.
- **CEP real:** la versión final.

## 4. Orden global recomendado

1. **`3.0.1-dev.6` = C1 + C2 + B1 + B2 (+ C4).** Es interfaz y estado, sin cambiar el GLB, así que `cd799b59…` sigue sirviendo de oráculo. Lleva una validación CEP.
2. **H0, en cualquier momento,** porque es solo lectura. Con su resultado decides H1.
3. **B3, B4 y B5,** tras decidir la convención de signo, el aviso de base y las etiquetas. Pueden ir en `dev.6` o en una `dev.6.x`.
4. **`3.0.1-dev.7` = H2 + H3 + H4.** Es la única que cambia el GLB, y lo hace solo en modelos con huecos. Lleva su propia validación CEP con N0-B.
5. **KI-05 en producción** según H1: promoción del motor experimental (2B) o parche D-0.

**Motivo:** separar el trabajo que cambia el GLB del que no lo cambia mantiene un oráculo binario estable para B y C, y aísla el riesgo geométrico en una versión propia.

## 5. Decisiones y autorizaciones que necesito

| # | Decisión | Opciones | Recomendación |
|---|---|---|---|
| 1 | Autorizar cambios en `src/` dentro de la línea D-0 para B y C | Sí / No (el envoltorio experimental es peor) | Sí, con la lista exacta en `d0.mjs` |
| 2 | Vía para KI-05 | (a) motor experimental, (b) parche legacy | (a) |
| 3 | Contrato `PanelModel v1.1` con `holes` | Sí / aplazar | Sí, opcional y retrocompatible |
| 4 | Base por defecto con área bruta o neta (DP-6) | Bruta / neta | Bruta en esta línea |
| 5 | Convención de signo visible (B4) | La del plegado general / la del pliegue | Decisión de producto |
| 6 | KI-39 | Desplazar, acortar o cerrar al interactuar | Decisión de UX |
| 7 | Aviso de cambio de base (B3) | Aviso no bloqueante / confirmación (G) | Aviso en B, confirmación en G |

## 6. Riesgos transversales

| Riesgo | Mitigación |
|---|---|
| Regresión del GLB en modelos sin huecos | Huella `cd799b59…` y equivalencias históricas en cada versión |
| Divergencia entre los motores legacy y experimental | Pruebas de contrato y comparación en H0; no corregir KI-05 dos veces |
| Pruebas de texto idéntico de F1 | Toda diferencia en `src/` va en `d0.mjs`; la batería histórica corre en el commit congelado |
| Validación CEP: Illustrator abierto durante las baterías | Comprobar el proceso principal antes de las baterías y otra vez antes de restaurar |
| Alcance que crece hacia D-G | Cada paso cerrado en su versión; nada de E, F ni G sin encargo |

**Fuera de esta propuesta:** KI-07 (curvas), KI-19 (paneles pequeños), KI-38, las etapas D a G, la promoción del motor, la distribución y el push.

## 7. Autorización del 2026-11-09: decisiones y límites de alcance

**Aceptado:** Ebony A2 completada, con `3.0.1-dev.5` como baseline validado de interfaz. Antes de tocar la geometría se hace una intervención funcional aislada.

### 7.1 Autorizado: `3.0.1-dev.6`, solo B y C acotadas

| # | Alcance | Paso de este plan |
|---|---|---|
| 1 | Shift+clic no navega inesperadamente a Materiales | B1 |
| 2 | Preservar pose, base y cámara al cambiar el preset de material, sin reconstruir el modelo si no hace falta | C1 |
| 3 | Preservar pose, base y cámara al cambiar el espesor, aunque haya que reconstruir la geometría | C2 |
| 4 | KI-39: los mensajes globales no tapan las herramientas del visor | B2 |
| 5 | Aviso contextual discreto al cambiar de base, sin bloquear controles | B3, solo el aviso |
| 6 | Controles de plegado general e individual sincronizados | Nuevo |

**Condiciones:**
- Se permiten cambios en `src/` y `ui/` estrictamente necesarios y protegidos por pruebas, registrados en `tests/lib/d0.mjs`.
- No se tocan los algoritmos de topología, triangulación, clasificación de paneles, construcción de huecos ni exportación GLB.
- No se alteran los módulos legacy históricos.
- **Contrato de estado,** definido y probado antes de cambiar material o espesor:
  - documento y modelo de origen
  - índice de base
  - árbol y ángulos de plegado
  - pliegue seleccionado
  - orientación, posición y zoom de la cámara
  - estado del autoencuadre
  - material y espesor nuevos

  No se restauran índices de panel sobre otro documento o modelo incompatible.
- **Convención de ángulos:**
  - se conserva el signo interno del motor
  - la interfaz distingue el plegado general del ángulo local del pliegue seleccionado
  - no se invierten valores ni signos para que dos controles coincidan
  - la convención se documenta para una decisión posterior

  **B4 no se autoriza.**
- **KI-39:**
  - los mensajes no tapan controles críticos de cámara, etiquetas, navegación ni plegado
  - no se resuelve desactivando `pointer-events` de forma indiscriminada
  - se verifica con eventos de puntero reales
  - los errores importantes siguen visibles
- **Pruebas de `dev.6`:**
  - plegado a 0°, 60° y 90° antes y después de cambiar material
  - cambio de material con cámara orbitada y zoom manual
  - cambio de espesor con plegado parcial y base distinta
  - cambio repetido entre los tres materiales
  - preservación de la selección
  - notificaciones superpuestas y controles del visor
  - sin fugas ni oyentes duplicados
  - GLB idéntico cuando el estado exportable es idéntico, y actualizado cuando cambian propiedades exportadas
  - goldens históricos sin cambios y sin relajar pruebas
  - huella nueva de `dev.6`, conservando la de `dev.5`

### 7.2 Autorizado: H0, solo en lectura, pruebas y prototipos aislados

- **Casos, en legacy y experimental:**
  - hueco centrado
  - hueco descentrado
  - varios huecos en un panel
  - huecos anidados
  - huecos próximos al borde
  - contornos interiores por cortes frente a contornos delimitados por pliegues
  - mallas con Artwork
  - GLB con geometría perforada
- **No todo anillo interior es una perforación:** antes de restar geometría hay que definir cómo se interpreta cada tipo (`hueco`, `crease`, `mixto`).
- **Prototipo aislado de Three.js:** extrusión, paredes interiores y superficie de arte perforada, sin modificar los módulos vigentes.
- **Registro:** área neta, triangulación, normales, UV, integridad de la malla y conformidad del GLB.

### 7.3 Reservado: no autorizado

- Cambiar el contrato `PanelModel v1`.
- Promover el motor experimental como predeterminado.
- Cambiar la política de base por área bruta o neta.
- Implementar KI-05 o KI-06 en el producto.
- Crear `dev.7`.
- B4 (unificar el signo visible), B5 y B6.

### 7.4 Control de versiones e instalación

- Commits locales separados para código, pruebas y documentación.
- Repositorio limpio al terminar.
- Sin push, merge ni despliegue.
- Sin instalación en Illustrator, ni temporal ni permanente, sin una autorización posterior.
- RC instalado, plugin original y `TesserArt_Validator` intactos.

**Parada:** antes de instalar en Illustrator y antes de implementar `dev.7`.
