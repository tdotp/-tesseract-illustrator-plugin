# Ebony A2: consolidación de dev.5 y validación CEP preparada

**Fecha:** 2026-11-06 · **Versión:** `3.0.1-dev.5` · **Estado:** consolidada y validada **en banco**. **No instalada en Illustrator.** La validación real requiere tu autorización expresa.

## 1. Commits y repositorio

| Commit | Contenido |
|---|---|
| `046e082` | Código: calibración final del visor (rejilla, etiquetas, luz) y versión `3.0.1-dev.5` |
| `56f9d70` | Pruebas: materiales, legibilidad de etiquetas, recursos únicos; huella `producto-3.0.1-dev.5.SHA256SUMS` |
| Este commit | Documentación, evidencia de banco y comando `visor` del conductor CEP |

**Comprobaciones:**
- La huella de `dev.4` y su evidencia siguen intactas.
- `src/`, `panel/`, `reference/`, `experimental/`, los goldens históricos, el plugin original, `TesserArt_Validator` y el RC instalado (`b36f3d89…`) no cambian.
- Sin push.
- Árbol limpio tras este commit.

**Cambios respecto a la propuesta aprobada:**
- **Etiquetas:** la comprobación final de legibilidad obligó a un ajuste, descrito en el apartado 3.
- **Sin más cambios:** iluminación, rejilla y materiales quedan con los valores aprobados.

## 2. Regresiones

El RC está instalado.

| Batería | Resultado | Línea base con RC |
|---|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida | Igual |
| Navegador | 148/148 | Igual |
| Producto | 132/132 (122 + 10 del visor) | 129/129 en `dev.4` |
| Experimental | 464 pasan, 1 falla | Igual |
| Histórica, Node | 659 pasan, 3 fallan, 1 omitida | Igual |
| Histórica, navegador | 148/148 | Igual |

**Clasificación:** los 4 fallos distintos son de aislamiento (E1) y exigen el slot vacío: el dry-run del instalador, los residuos del instalador, `verify-isolation.sh` y el aislamiento de extensiones. Son los mismos de siempre con el RC instalado. No hay fallos reales, y no se modificó ninguna prueba histórica.

**Verificaciones adicionales en banco** (`tests/producto/ebony-visor.test.mjs`, 10/10):

| Verificación | Resultado |
|---|---|
| 42 escenarios de encuadre y plegado: ocupación 55–85 %, sin recortes, libre de la fila de herramientas | 42/42 |
| Iluminación sin saturación (menos del 10 % de blanco puro) | 42/42, con 0 % de blanco puro |
| Suelo bajo el punto más bajo del modelo | 42/42 |
| Arrastre del plegado sin saltos; cámara del usuario; «Encuadrar» | Pasa |
| Material, pestaña y redimensionado | Pasa |
| Etiquetas y selección (Shift+clic, Alt+clic, 0 errores de selección) | Pasa |
| Blanco, Kraft y Gris dentro de los criterios; luz cálida solo con Kraft | Pasa |
| Recursos únicos tras reconstruir dos veces: 3 luces, 1 rejilla, 1 niebla, un oyente de clic por control | Pasa |
| Inspector: jerarquía, relleno desde 0° y todo alcanzable a 501×701 y 601×799 | Pasa |

**Sin pruebas nuevas de Artwork:** no se añadieron pruebas específicas de Artwork ni de Kraft; las existentes siguen en las baterías.

## 3. Legibilidad de las etiquetas

**Problema:** con la propuesta aprobada, el cuerpo de letra equivalente en pantalla iba de 4,2 a 7,9 px CSS. Al escalar con la escena, las del fondo eran ilegibles a escala 1,25.

**Ajuste tipográfico mínimo:** las etiquetas pasan a tener tamaño constante en pantalla (`sizeAttenuation` desactivado en sus materiales de presentación), con un cuerpo de **10 px CSS (12,5 px físicos)** a cualquier distancia.

**Lo que se mantiene:**
- la pastilla compacta ajustada al texto, el peso medio y el borde fino
- la base seleccionada en crimson
- el interruptor
- que se generen igual que antes y que no bloqueen la selección

| Tamaño, escala 1,25 | Cuerpo mínimo y máximo | Ángulos |
|---|---|---|
| 501×701 | 10,0 / 10,0 px CSS (12,5 físicos) | 0°, 30°, 60°, 90°, 120°, 180°, −90° |
| 601×799 | 10,0 / 10,0 px CSS (12,5 físicos) | Los mismos |

**Comprobación visual:** las capturas `a2-dev5/materiales/*-white-60-etiquetas.png` muestran las 11 etiquetas legibles, P0 diferenciada y ninguna pastilla grande. La medida analítica coincide con el render.

## 4. Integridad de GLB

| Comprobación | Resultado |
|---|---|
| Sombra plano y sombra 60° en banco, con etiquetas encendidas y cámara movida | Byte a byte iguales a las referencias `ffafe55f…` y `cd799b59…` |
| GLB de producto: sombra y activo, plano, 60° y con arte | 0 errores del comprobador; equivalencia con los históricos reales y con el RC (`producto-navegador`) |
| Materiales exportados | Sin cambios: la luz por material solo afecta a la presentación |

## 5. Capturas finales

Son **de banco**, en `docs/ui/evidencia/a2-dev5/`:

| Archivo | Contenido |
|---|---|
| `materiales/{501x701,601x799}-{white,kraft,gray}-{60,90}.png` | Tres materiales a 60° y 90°, escala 1,25, resolución original |
| `materiales/*-white-60-etiquetas.png` | Todas las etiquetas en ambos tamaños |
| `dev5-{tamaño}-{0,60,90,-90}.png` y `dev5-medidas.json` | Los 42 escenarios medidos |
| `etiquetas-legibilidad.txt` | Cuerpo de letra en pantalla, por tamaño y ángulo |

La comparativa de la calibración aprobada está en `docs/ui/evidencia/a2-dev4-calibracion/`; ahí se retiraron las capturas idénticas a otras carpetas.

## 6. Procedimiento de validación CEP de dev.5

Es el protocolo de `dev.2` y `dev.3`. **No se instala nada sin tu autorización expresa** y sin que hayas guardado tus documentos y salido de Illustrator.

| # | Quién | Paso | Herramienta |
|---|---|---|---|
| 1 | Tú | Guardar y cerrar tus documentos, salir de Illustrator y autorizar con fecha | — |
| 2 | Yo | **Preflight de solo lectura:** procesos, puerto 8089, huellas del slot, copia del 2026-11-03, plugin original, `TesserArt_Validator`, snapshot, `PlayerDebugMode`, repositorio y build. Si algo difiere, me detengo | `.scratch/ebony/preflight-dev3.sh` |
| 3 | Yo | **Respaldo exacto** del RC en `cep-rollback-dev5`, comparado con el slot y con la copia del 2026-11-03; retirada del RC; instalación de `dev.5`; comprobación de `main.js` `15b3606c…` en disco y de que plugin original y validador no cambian | `.scratch/ebony/cep-dev5-paso1.sh <fecha>` |
| 4 | Tú | Abrir Illustrator **sin documentos** y el panel experimental | — |
| 5 | Yo | **Bundle en memoria:** `15b3606c…` | `ebony-cep.mjs identidad --esperado=15b3606c…` |
| 6 | Yo | Abrir el N0-A desechable | `run-nivel0.mjs a4-open N0-A` |
| 7 | Yo | **Visor real:** Blanco, Kraft y Gris a 60° y 90° con el plegado general por clic real; métricas del lienzo; etiquetas; órbita, zoom y «Encuadrar»; Shift+clic y Alt+clic | `ebony-cep.mjs visor` |
| 8 | Tú | Revisar las capturas reales `visor-*` | — |
| 9 | Yo | **GLB de control:** sombra 60° con N0-A, que debe dar `cd799b59…` y 0 errores | `ebony-cep.mjs preparar --plegado=60` y `glb` |
| 10 | Yo | Cerrar N0-A sin guardar | `run-nivel0.mjs a4-close` |
| 11 | Tú | Salir de Illustrator | — |
| 12 | Yo | Retirar `dev.5` y ejecutar las tres baterías con el slot vacío | `a4-experimental.sh uninstall` y `tests/run-*.sh` |
| 13 | Yo | **Restauración exacta** del RC desde la copia verificada; huellas, `diff -r`, `SHA256SUMS` y snapshot | `ROLLBACK=.scratch/ebony/cep-rollback-dev5 .scratch/ebony/restaurar-rc.sh` |
| 14 | Tú y yo | Reabrir el panel; **identidad en memoria** `b36f3d89…` | `ebony-cep.mjs identidad --esperado=b36f3d89…` |

**Ensayos realizados:**
- **Comando `visor`:** ensayado en banco con escala 1,25, con 0 errores de consola y 0 errores de selección. En los 6 casos de material, el modelo ocupa en el lienzo entre el 35 % y el 45 % del ancho y el 72 % del alto, sin tocar los bordes y sin blanco puro.
- **Paso 3:** sin fecha se detiene sin hacer nada.
- **Secuencia retirar, instalar y restaurar:** ensayada con `dev.3` en un HOME temporal; la de `dev.5` es la misma con otra huella.

**Criterios de aprobación en CEP:**
- **Bundle:** el código en memoria coincide.
- **Consola y selección:** 0 errores en ambas.
- **Lienzo:** sin blanco puro y sin tocar bordes.
- **Revisión visual:** la haces tú con las capturas reales.
- **GLB:** idéntico a `cd799b59…`.
- **Restauración:** RC restaurado con huellas e identidad en memoria.

## Pendiente

- Tu autorización para la validación real de `dev.5`.
- **KI-39**, pendiente de UX.
- **Fuera de alcance:** KI-05, KI-06 y B-G.
