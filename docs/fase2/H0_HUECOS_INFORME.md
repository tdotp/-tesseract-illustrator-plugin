# H0: diagnóstico aislado de huecos y ventanas (KI-05 y KI-06)

**Fecha:** 2026-11-09 · **Autorización:** H0 del 2026-11-09, solo lectura, pruebas y prototipos aislados.
**Integración en el producto:** ninguna. `src/scene`, `src/export`, el contrato `PanelModel v1`, los motores y la política de base no cambian.

**Herramienta:** `tests/h0/h0-huecos.mjs`. Ninguna batería la recorre.
- Lee el motor legacy (`src/core`) y el adaptador del núcleo exacto (`experimental/plegado`).
- Construye su **propia** escena con three.js r132 real en Node.
- Exporta esa escena con el exportador vigente de `src/export`, usado solo en lectura.

**Evidencia:** `docs/fase2/evidencia/h0/h0-huecos.json` y `h0-huecos.md`.

## 1. Resultado

1. **El motor experimental ya sabe dónde está cada anillo interior.** En los 12 casos da paneles, área bruta y neta, y anillos interiores con su tipo: `hueco`, `crease` o `mixto`. El legacy da un resultado distinto en **11 de los 12**; solo coincide en el hueco cruzado por un pliegue, que no tiene anillo interior. *Corrección del 2026-11-10: la primera versión de este informe decía «7 de los 12»; el recuento sobre `evidencia/h0/h0-huecos.json` da 11.*
2. **Three.js r132 construye bien la geometría perforada con su API estándar:**
   - `Shape.holes` con `ExtrudeGeometry` para el sólido, con sus paredes interiores
   - `ShapeGeometry` para la superficie de arte

   En los 12 casos las mallas salen cerradas y orientadas, con la característica de Euler esperada, normales bien orientadas, área neta exacta, UV coherentes y arte que no cubre el hueco. El GLB sale con **0 errores** del comprobador y sin triángulos degenerados.
3. **No todo anillo interior es una perforación.**
   - `hueco` vacío: perforación de la hoja.
   - `crease` y `mixto`: región que ocupa **otro panel**. En plano no se ve el fondo a través de ella; solo se abre al plegar ese panel.

   En los 12 casos cada anillo se clasificó sin ambigüedad. No hubo ninguno incoherente.

## 2. Casos y comparación de motores

Áreas en mm². Lo que hay en cada anillo se determinó buscando un panel del propio modelo cuyo contorno coincide en área y contiene el centroide del anillo.

| Caso | Legacy | Experimental, área neta | Anillos interiores → interpretación |
|---|---|---|---|
| Hueco centrado (KI-05) | 3200 / **6400**: el panel se pierde y se cuela la cara exterior | 2400 / 3200 | `hueco` 800, vacío → perforación |
| Hueco descentrado (KI-06) | 3200 / 3200: **no resta** el hueco | 3000 / 3200 | `hueco` 200 → perforación |
| Varios huecos | 3200 / 3200: no resta ninguno | 2675 / 3200 | 3 × `hueco` (200, 300, 25) → perforaciones |
| Anidados: hueco, isla y hueco en la isla | 3200 / **6400**: pierde la isla y se cuela la cara exterior | 1400 / 3200 / 184 | `hueco` 1800 con la isla P2 → perforación con isla; `hueco` 16 en P2 → perforación |
| Hueco a 0,3 mm del contorno | 2791 / 3200: **15 mm² menos** (el hueco se suelda al borde, KI-33) | 2806 / 3200 | `hueco` 394 → perforación |
| Hueco a 0,6 mm del contorno | 2782 / 3200: **30 mm² menos** | 2812 / 3200 | `hueco` 388 → perforación |
| Hueco a 0,3 mm del pliegue | 2891 / **3215**: la franja pasa al otro panel | 2906 / 3200 | `hueco` 294 → perforación |
| Hueco cruzado por el pliegue | 3000 / 3000 | 3000 / 3000 | Ninguno: el hueco es una **muesca** del contorno de cada panel, no un anillo interior |
| Contorno de pliegues dentro del panel | 3200 / 3200: **no crea** el panel interior | 2400 / 3200 / 800 | `crease` 800 ocupado por P2 → región de otro panel |
| Solapa: corte en U cerrado por un pliegue | 3200 / 3200: el legacy **ignora los cortes abiertos** (`cutLines`) | 2400 / 3200 / 800 | `mixto` 800 ocupado por P2 → región de otro panel |
| N0-B real (`ill-real-caja-simple`) | 3000 / 3000: **no resta** el hueco | 2900 / 3000 | `hueco` 100 → perforación |
| Compuesto real (`ill-real-compuesto`) | 3000 / 3000 | 2900 / 3000 | `hueco` 100 → perforación |

**Conclusión sobre los motores:**
- **KI-05 y KI-06:** el legacy los tiene, y también los efectos de cercanía de KI-33 y KI-18.
- **Contornos de pliegues y solapas:** el legacy no construye el panel interior.
- **Motor experimental:** corrige todo esto, pero no lo expone en `PanelModel v1`. Los anillos viven solo en `f2a2.paneles[i].huecos`.

## 3. Interpretación propuesta de cada tipo de anillo

Es la regla que habría que fijar **antes** de restar geometría. Todavía no está aprobada.

| Tipo, según el adaptador | Qué es | Malla del panel | ¿Se ve a través en plano? | Arte |
|---|---|---|---|---|
| `hueco`, sin panel dentro | Perforación de la hoja (ventana, troquel interior) | Se resta, con paredes interiores | Sí | Perforado |
| `hueco` con una isla dentro | Perforación; la isla es una pieza aparte | Se resta; la isla es su propio panel y su propia malla | Sí, alrededor de la isla | Perforado |
| `crease`, ocupado por otro panel | Panel interior unido por pliegues | Se resta del panel exterior para no duplicar material con el interior | No: lo cubre el panel interior | Perforado en el exterior; el interior lleva el suyo |
| `mixto`, ocupado por otro panel | Solapa (corte y pliegue) | Se resta del panel exterior | No en plano; se abre al plegar la solapa | Igual que `crease` |
| Cualquier tipo, sin coherencia | Ocupación ambigua | **No se resta**: diagnóstico y malla como hoy | — | — |

**Por qué hay que restar también `crease` y `mixto`:** si se dejaran, el panel exterior y el interior ocuparían la misma región.
- La superficie se pintaría por duplicado.
- El GLB llevaría material doble.
- Al plegar el panel interior seguiría viéndose cartón detrás.

Que **no** sean perforaciones solo importa para el diagnóstico, para el texto que vea el usuario y para cualquier métrica de «área perforada».

## 4. Prototipo: geometría, arte y GLB

Construcción **aislada** a partir del modelo experimental, con los anillos interiores de cada panel restados. Espesor 0,25 mm y arte a +0,08 mm, como en el producto.

| Comprobación | Cómo | Resultado, 12 casos |
|---|---|---|
| Área neta | Suma de los triángulos de la cara superior y de la inferior frente a `areaNeta` | Igual dentro de la precisión float32 en coordenadas reales; la mayor diferencia es **3,9e-4 mm²** (3,88e-4, panel 1 de N0-B y de `ill-real-compuesto`) ¹ |
| Paredes | Área de los triángulos verticales frente a (perímetro exterior + perímetros de los huecos) × espesor | Iguales (diferencia ≤ 3e-6 mm², también float32) |
| Triangulación | Triángulos degenerados (área < 1e-10) | 0 |
| Integridad de la malla | Cada arista dirigida tiene su opuesta y no se repite: variedad cerrada y orientada | Cerrada en todos los paneles |
| Topología | χ = V − A + C frente a 2 − 2h (h = huecos del panel) | Coincide; por ejemplo, χ = −4 con 3 huecos |
| Normales | Un punto desplazado según la normal queda fuera del sólido y el opuesto dentro, en cada triángulo | 0 mal orientadas, incluidas las paredes de los huecos |
| Superficie de arte | Área, UV con la fórmula de `applyArtUVs` (`u = (x − left)/ancho`, `v = (top − y)/alto`) y cobertura en una rejilla de 1600 muestras desplazada | Área neta con la misma diferencia máxima, 3,9e-4 mm² ¹; 0 UV incoherentes; **0 muestras del hueco cubiertas** y 0 de material sin cubrir |
| GLB | Exportador vigente de `src/export` sobre la escena del prototipo y comprobador independiente (`tests/lib/glb-conformidad.mjs`) | 0 errores y 0 degenerados. Con huecos el GLB crece, por ejemplo de 24 a 54 triángulos en un hueco rectangular. Sin anillos interiores, el GLB tiene el mismo tamaño y los mismos triángulos que la referencia (caso del pliegue cruzado; no se comparó byte a byte) |

¹ *Corrección del 2026-11-10 (auditoría de preparación CEP de `dev.6`): la primera versión de esta tabla decía «la mayor diferencia es 6,6e-5 mm²» y «área neta exacta». Ese valor es el del panel 0 de N0-B; el máximo de `evidencia/h0/h0-huecos.json` sobre los 12 casos es 3,88e-4 mm² (`errorArea` del panel 1 de `real-caja-simple (N0-B)` y de `real-compuesto`, en el sólido y en el arte). Sigue siendo error de redondeo float32 y no cambia ninguna conclusión. La evidencia, el prototipo y sus pruebas no se modificaron.*

**Límites del prototipo:**
- Solo se probó three.js r132 en Node, no CEP ni Chromium 99.
- El lienzo es simulado, así que la comprobación del PNG del GLB se omite, igual que en `glb-node.test.mjs`.
- No pliega: los pivotes dependen de las aristas de pliegue y no de los huecos. Comprobarlo con el plegado real es tarea de `dev.7`.
- No mide el rendimiento con muchos huecos ni con contornos curvos (KI-07).

## 5. Implicaciones para el plegado y la exportación

| Tema | Implicación | Riesgo |
|---|---|---|
| Árbol y pivotes | No cambian: dependen de las adyacencias por pliegue | Bajo |
| Base por defecto | Hoy es la mayor área **bruta**. Restar huecos no cambia la base mientras la política siga siendo bruta (DP-6, reservada) | Ninguno sin cambiar la política |
| Etiquetas | Se anclan en el centroide del contorno exterior; con la ventana centrada, la etiqueta caería en el hueco | Medio: anclar en un punto interior |
| Selección con Shift+clic | El rayo atravesará el hueco | Correcto |
| GLB de control `cd799b59…` (N0-A, sin huecos) | N0-A no tiene anillos interiores: no debe cambiar | Comprobable byte a byte |
| GLB de N0-B | Cambia: aparece la perforación | Esperado; huella nueva |
| Legacy | Para restar huecos necesita asignárselos a cada panel; hoy no lo hace, y además pierde paneles (KI-05) | Alto si se intenta parchear el legacy |

## 6. Siguiente

La propuesta técnica para `dev.7` está en `docs/fase2/DEV7_PROPUESTA_HUECOS.md`.

**Decisiones reservadas, sin autorizar:**
- contrato
- motor predeterminado
- política de base
- KI-05 y KI-06 en el producto
- `dev.7`
