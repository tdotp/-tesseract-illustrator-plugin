# Ebony dev.6: estado de interacción y materiales (B y C acotadas)

**Fecha:** 2026-11-09 (autorización 2026-11-09) · **Versión:** `3.0.1-dev.6` · **Estado:** implementada y probada **en banco**. **No instalada en Illustrator.**
**Base:** el baseline de interfaz `3.0.1-dev.5` (`e45abed`), que se conserva con su huella.

## 1. Qué cambia

| # | Alcance autorizado | Antes, en `dev.5` | Ahora, en `dev.6` | Dónde |
|---|---|---|---|---|
| 1 | Shift+clic | Cambiaba la base y llevaba a la pestaña Material | Cambia la base y se queda en la pestaña activa | `src/ui/picking.js` (una línea menos) |
| 2 | Cambiar el preset de material | Reconstruía todo el modelo: plegado a 0°, cámara reencuadrada | Solo cambia los colores de las mallas existentes; nada más se mueve | `src/ui/controller.js` (`applyMaterialPreset`) |
| 3 | Cambiar el espesor | Reconstruía: plegado a 0°, cámara reencuadrada (base y selección sí se conservaban) | Reconstruye la geometría y restaura el plegado del mismo modelo; la cámara no se toca | `src/ui/fold-controls.js` (`captureFoldView` y `restoreFoldView`), `src/ui/controller.js` y `src/main.js` (cableado) |
| 4 | KI-39 | El aviso tapaba Encuadrar, Etiquetas y Ayuda de gestos | En la vista 3D el aviso va bajo esa fila (y bajo la ayuda de gestos si está abierta) | `ui/scripts/shell.js` y `ui/app.css` |
| 5 | Aviso al cambiar de base | Solo con Shift+clic, «Base cambiada a Pn.»; con la lista, nada | Desde la lista y desde Shift+clic: «Base cambiada a Pn. El plegado se reinició.» Es informativo y breve, en el canal único de mensajes, y no bloquea nada | `ui/scripts/mensajes.js` |
| 6 | Plegado general e individual sincronizados | El general seguía en +60° aunque un pliegue estuviera a 10° | Si todos los pliegues comparten ángulo, el general muestra ese valor; si difieren, «Mixto». Mover el general los iguala, como antes | `ui/scripts/shell.js` |

**Sin cambios:**
- topología, triangulación, clasificación de paneles y construcción de huecos
- exportación GLB
- módulos legacy (`src/core`)
- `panel/`, goldens históricos, el plugin original y `TesserArt_Validator`

**Decisión de diseño:** la cámara se conserva **sin guardar ni restaurar nada**, porque material y espesor dejan de llamar a `fitCamera3D()`.
- El visor de `dev.5` interpretaba cualquier sustitución de la órbita como «el motor reencuadró» y volvía al automático.
- Ahora la órbita es la misma.
- En modo manual la cámara no se mueve. En automático sigue encuadrando, porque el espesor está en la firma del modelo.

## 2. Contrato de estado

Se definió y probó **antes** de cambiar material o espesor (`tests/producto/estado-vista.test.mjs`).

| Elemento | Material | Espesor |
|---|---|---|
| Documento y modelo de origen | No cambian: no hay reconstrucción | Se **comprueban**: mismo `currentDocIdentity` y el mismo objeto `currentPanelData` |
| Índice de base | Igual | Comprobado igual; no se restaura si difiere |
| Árbol de plegado | Igual | Se comprueba con la firma padre→hijo y el signo de cada arista |
| Ángulos de plegado | Iguales | Restaurados, copia de la instantánea |
| Pliegue seleccionado | Igual | Restaurado |
| Deslizador general (ALL) | Igual | Restaurado (valor y rótulo) |
| Filas de pliegue (valor, texto y rótulo con su signo) | Iguales | Restauradas **tal cual**, sin recalcularlas |
| Confirmación de base | Igual | Restaurada |
| Cámara: orientación, posición y zoom | Igual: no se reencuadra | Igual: no se reencuadra |
| Autoencuadre | Se conserva el modo (manual o automático) | Se conserva el modo; en automático se adapta al nuevo espesor |
| Material y espesor nuevos | Aplicados | Aplicados |

**Corrección durante la implementación:** la primera versión recalculaba las filas con `updatePerCreaseRow`, una función heredada que reescribe el signo del rótulo (por ejemplo, `C1 P8→P9 −` pasaba a `+`). Lo detectó la caracterización A9 (H4). Ahora las filas se restauran exactamente y la prueba C2 del banco lo exige.

**Regla de seguridad:** `restoreFoldView` devuelve `false` y **no restaura ningún índice** si cambian el documento, el modelo, la base, el árbol o el número de pliegues. En ese caso el plegado queda como lo dejó la reconstrucción, plano, que es el comportamiento anterior. Las cinco variantes están probadas.

## 3. Convención de ángulos: documentada, sin cambios

| Magnitud | Definición en el motor | Dónde se ve |
|---|---|---|
| Ángulo interno del pliegue *i* | `S.foldAngles[i]`: giro del panel hijo alrededor del eje del pliegue, en el sentido a→b de su segmento (`src/fold/folding.js`) | No se muestra |
| Signo del pliegue *i* | `S.foldSigns[i]` = ±1: de qué lado del eje queda el hijo (`computeFoldSign`, `src/core/legacy/fold-tree.js`) | — |
| Ángulo local mostrado | `interno × signo` (`signedDisplayAngle`): para cualquier pliegue, el mismo número dobla hacia el mismo lado físico | «Pliegue seleccionado», filas de pliegue |
| Plegado general | Fija el mismo ángulo **interno** en todos los pliegues (el ALL real) | Barra «Plegado general» |

**Consecuencia:** con el general a +60°, un pliegue de signo −1 muestra −60° como ángulo local. Es coherente con el motor y **no se tocó**: no se invierte ningún valor ni signo geométrico.

**Decisión pendiente (B4, no autorizada):** cómo presentarlo. Las opciones son:
- (a) dejarlo como está y explicarlo en la ayuda;
- (b) mostrar en el general el ángulo local que resulta en cada pliegue;
- (c) redefinir el general en el espacio del ángulo local, lo que **cambiaría la pose resultante** y exige otra autorización.

## 4. Comparativa antes y después

Medida en banco, con ratón real y los mismos escenarios en `dev.5` (un clon de `e45abed`) y en `dev.6`. Herramienta: `tests/tools/ebony-dev6-comparativa.mjs`. Evidencia: `docs/ui/evidencia/dev6-comparativa/` (JSON y capturas).

| Escenario | `dev.5` | `dev.6` |
|---|---|---|
| Shift+clic desde Plegado | Pestaña → Material | Pestaña → Plegado |
| Material a Kraft con plegado a 60°, C3 seleccionado, órbita y zoom | Ángulos a 0, general 0°, cámara reencuadrada | Ángulos 60, general +60°, C3, cámara idéntica |
| Espesor a 1,5 mm con base P4, general 45° y pliegue a 20° | Ángulos a 0, cámara reencuadrada (base y selección se conservaban) | Ángulos (−20, 45, …), base P4, selección y cámara idénticas; general «Mixto» |
| Pliegue a 10° con el general a 60° | General «+60°» | General «Mixto» |
| Cambio de base por la lista | Sin aviso | «Base cambiada a P2. El plegado se reinició.» |
| Mensaje de material frente a las herramientas del visor | Las tres tapadas por el mensaje | Las tres accesibles («propio») |
| Errores de consola | 0 | 0 |

## 5. Pruebas nuevas

**`tests/producto/estado-vista.test.mjs`, 8 pruebas, Node.** El contrato de estado:
- restauración con el mismo modelo
- la instantánea es una copia
- no restaura sobre otro modelo, otro documento, otra base, otro árbol ni otro número de pliegues
- sin instantánea o sin modelo no hace nada

**`tests/producto/ebony-estado.test.mjs`, 12 pruebas, banco con ratón real.** Cubre lo autorizado:

| Pedido | Prueba |
|---|---|
| Plegado a 0°, 60° y 90° antes y después del material | C1 a 0°, 60° y 90°: estado y cámara idénticos, mismas mallas (UUID) y color nuevo |
| Material con cámara orbitada y zoom manual | C1 con la cámara del usuario: no se mueve ni de inmediato ni después; plegar no la mueve; «Encuadrar» sigue funcionando |
| Espesor con plegado parcial y base distinta | C2 con base P4, 45° y 20°: estado, cámara y filas de pliegue idénticos, y nueva profundidad de extrusión; vuelta al espesor inicial. C2 en automático: sigue encuadrado |
| Cambio repetido entre los tres materiales | 3 ciclos: estado, mallas, memoria de GPU (geometrías y texturas) y oyentes estables |
| Preservación de la selección | Incluida en C1 y C2 |
| Notificaciones superpuestas y controles del visor | KI-39 a 501×701 y 601×799: sin solape, clic real en las tres herramientas, el mensaje no se cierra, el menú lo empuja debajo. Un error persistente sigue visible y no tapa nada |
| Sin fugas ni oyentes duplicados | C1 repetido (memoria y oyentes) y C2 con 6 reconstrucciones de espesor (memoria estable) |
| GLB idéntico con estado exportable idéntico | Kraft aplicado en el sitio = Kraft construido desde cero; volver a Blanco = GLB inicial; volver al espesor inicial = GLB inicial |
| GLB actualizado si cambia lo exportado | Material y espesor cambian el GLB, y el nuevo coincide con una construcción desde cero en el mismo estado |
| Aviso de base | Lista y Shift+clic, sin tapar herramientas ni el plegado general |
| Shift+clic | Desde Plegado y desde Artwork |
| Sincronía | «Mixto», general que iguala, todos iguales por sus filas y reinicio |

**Pruebas existentes:** ninguna se relajó; las de caracterización F1 declaran sus diferencias exactas (§7). `ebony-visor.test.mjs` pasa sin cambios, incluida su prueba de material, que ya pedía conservar la orientación.

**Comportamiento eliminado:** el reencuadre automático al cambiar de material. Lo pedía la autorización (conservar la cámara).

## 6. Regresiones y huellas

Baterías ejecutadas en secuencia con el RC instalado e Illustrator cerrado. Registros en `.scratch/dev6/run3-*.txt`, que git ignora.

| Batería | Resultado | Línea base con el RC |
|---|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida | Igual |
| Navegador | 148/148 (52 + 13 + 31 + 32 + 4 + 6 + 3 + 7) | Igual |
| Producto | **153/153** (132 + 8 del contrato + 12 del banco de `dev.6` + 1 de huellas) | 132/132 en `dev.5` |
| Experimental | 464 pasan, 1 falla | Igual |
| Histórica, Node | 659 pasan, 3 fallan, 1 omitida | Igual |
| Histórica, navegador | 148/148 | Igual |

**Clasificación:** los 4 fallos distintos son los de aislamiento E1 de siempre con el RC instalado: el dry-run del instalador, los residuos del instalador, `verify-isolation.sh` y el aislamiento de extensiones. No hay fallos reales y no se modificó ningún golden histórico.

**Huellas:**

| Huella | `main.js` | Estado |
|---|---|---|
| `tests/golden/producto-3.0.1-dev.6.SHA256SUMS` | `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` | Nueva: cambian `main.js` y `app.css` |
| `tests/golden/dist-3.0.1-dev.6.SHA256SUMS` (build normal) | `e08e852a…` | Nueva: solo cambia `main.js`. `DIST_PIN` apunta aquí |
| `producto-3.0.1-dev.5` | `15b3606c…` | **Conservada**; una prueba lo exige contra `e45abed` |
| `dist-3.0.1-dev.1` y `dist-a9` | — | Conservadas |

**GLB:**
- **Referencias del visor:** `ebony-visor.test.mjs` sigue dando `ffafe55f…` (sombra plano) y `cd799b59…` (sombra a 60°).
- **Banco de `dev.6`:** el mismo estado exportable da el mismo GLB, y uno distinto da el GLB de una construcción desde cero.

**Ensayo del comando CEP `estado`:** en banco, con escala 1,25 y el bundle `d8bcceb9…`, todos los puntos del procedimiento pasan, con 0 errores de consola y 0 errores de selección. A 1,5 mm la caja del modelo se desplaza 1 px por la silueta más gruesa, y vuelve a ser idéntica a 0,25 mm.

## 7. Diferencias autorizadas registradas (D-0)

En `tests/lib/d0.mjs`, comparadas como listas exactas por las pruebas de texto idéntico de F1 en la línea de producto:

| Tipo | Elementos |
|---|---|
| Funciones cambiadas, con motivo | `applyMaterialPreset`, `createController`, `bindEvents`, `pickPanelFromEvent`, `createFoldControls` |
| Funciones nuevas | `foldTreeKey`, `captureFoldView` y `restoreFoldView` (`ui/fold-controls.js`) |
| Manejadores cambiados | El de «Apply thickness» |
| Líneas de `main.js` | Cableado de `captureFoldView` y `restoreFoldView` |

**Caracterización F1 del navegador:** las pruebas que comparan el bundle con el baseline (A6, A7, A9 y el puente CEP) declaran las diferencias de `dev.6` como funciones **exactas** que derivan el resultado esperado del propio baseline:
- `logflowProductoDev6`
- `inventarioProductoDev6`
- `h1ProductoDev6`
- `h2ProductoDev6`
- `h4ProductoDev6`
- `puenteProductoDev6`
- `D0_DEV6_MANEJADORES_H1`

| Prueba | Diferencia declarada |
|---|---|
| A6 (registro) | El paso «preset» ya no escribe sus 3 líneas de reconstrucción |
| A7 (inventario) | El paso «preset» ya no pasa por «3D model ready»; nodos, recursos y `userData` idénticos |
| A9 H1 | El preset no recrea `#fold-panel`: 25 registros de escucha menos en «preset», «atrás» y «reconstruir»; cambia el manejador de «Apply thickness» |
| A9 H2 y puente | Sin el estado intermedio «3D model ready» ni las líneas de reconstrucción del preset |
| A9 H4 | Tras el espesor, el DOM de plegado es el de antes del espesor; tras el preset no cambia |

Son las únicas diferencias: cualquier otra hace fallar la prueba. `panel/` y la referencia F1 siguen comparándose por igualdad exacta. La batería histórica (commit congelado) no cambia.

## 8. Pendiente

- **Validación CEP real:** `docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md`, que requiere una autorización nueva.
- **No autorizado:** B4 (signo visible), B5, B6, KI-38 y `dev.7`.
