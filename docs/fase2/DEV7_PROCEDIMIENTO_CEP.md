# dev.7: procedimiento de validación en Illustrator CEP

**Estado:** revisión 2 (2026-11-11), **ejecutada el 2026-11-11**: resultado en [`DEV7_VALIDACION_CEP.md`](DEV7_VALIDACION_CEP.md) (F2 en FALLA; dev.7 no aprobada). El RC está restaurado (`b36f3d89…`).
**Candidata:** `3.0.1-dev.7`, **aprobada como candidata de banco** el 2026-11-11.
**Base:** el procedimiento de dev.6 (revisión 2, ejecutado y aprobado el 2026-11-10), con las mismas garantías.

**Condiciones para empezar:**
- tu autorización expresa, con fecha
- documentos guardados
- Illustrator cerrado

## 1. Candidata congelada

| Elemento | Valor | Comprobación (2026-11-11) |
|---|---|---|
| Repositorio | `main`, sin remotos, árbol limpio | Antes de la preparación: HEAD `f130fc8`; dev.7 = 10 commits, de `28b9ad7` a `f130fc8` |
| Código de dev.7 | `9a19bcb` (adaptador), `ba30f91` y `fc9c742` (escena) | Sin cambios de código de producto después; esta preparación solo toca herramientas, pruebas y documentación |
| Bundle de producto | `main.js` `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b` (`tests/golden/producto-3.0.1-dev.7.SHA256SUMS`) | Un **clon limpio** de `f130fc8` lo reconstruye igual: `SHA256SUMS` completo idéntico |
| Build normal | `main.js` `a60a37d8468358347f0ded329c7c184a64f72650ba021188bb3f635c2e8c6e58` (`tests/golden/dist-3.0.1-dev.7.SHA256SUMS`) | Ídem |
| GLB perforados de banco | `n0b-activo-plano` `3ab1252d…`, `n0b-activo-60` `b3beb9f1…`, `hueco-centrado-activo-60` `4d5c03b6…`, `anidados-activo-60` `bfbf698a…` (`docs/fase2/evidencia/dev7/glb/SHA256SUMS`) | `shasum -c`: OK |
| Huellas anteriores | dev.6 (`d8bcceb9…`), dev.5, dev.1 y `dist-a9` | Ninguna cambia desde `11e799d`; dev.7 solo **añade** dos goldens |

## 2. Herramientas

**Locales** (`.scratch/`, no versionadas): se comprueban con `shasum -a 256 -c` desde `.scratch/ebony/` antes de usarlas.

```
1dccba72067515a4d75185d015e07df7f258d3ef7ee510734e1986389856b37b  cep-dev7-comun.sh
0a8898e17b72e74d494b94138efa06907e00481af74fffe9b4f4178cc7afc1d6  cep-dev7-paso1.sh
a7410912d15d9b0588664ae705cfe4289f24b1991bf1af53be6af46c6641deb4  cep-dev7-retirar.sh
bcc98cd03fb13109c0824e46bc40acc040a7b4b38f5d2ef914f084e69436e9dc  restaurar-rc-dev7.sh
2a321fd668c1a3cf3448ecd1808f9a67bf30450065585de3674f7694de1c317f  baterias-vacio-dev7.sh
3cc922aaa54399b695586c0c8ec397aed3b854f029894f5d84572ef692292a83  restaurar-rc.sh
f7a6efbce588501bb1f3d7cbf245d033679c127589af130b43b4e300b9869eb7  ensayos-dev7/probar-rechazos-dev7.sh
e971718bdb8e6cd1c5114de909094bdc3a7f9ee0687275c7a5c09aee44b31e7e  ensayos-dev7/probar-baterias-dev7.sh
d90213aef70421f9fc2b9d7c46c85b1e5302d069e4aee9fb8ae55c6bd6ec7651  banco-dev7-huecos.mjs
```

**Diferencias con los scripts de dev.6, que no cambian:**
- **Huellas:** las de dev.7, completas y contrastadas con su golden al cargar.
- **Respaldo:** nuevo, `cep-rollback-dev7`, que nunca se reutiliza (`mkdir` sin `-p`). Se compara con los **cuatro** respaldos previos del RC (3, 5, 9 y 10 de noviembre), que aquí solo se leen.
- **Snapshot inicial:** se compara con el de la validación de dev.6.
- **Retirada y restauración:** se comparan con el respaldo de dev.6.
- **Resultados:** en directorios nuevos (`.scratch/dev7/…`).

**Se conservan:**
- Illustrator comprobado de forma anclada antes de **cada** retirada, instalación y restauración, con salida 3 sin tocar nada.
- Rechazo ante cualquier discrepancia **antes** de modificar el slot.
- Códigos de salida fiables: la batería se lee en la línea siguiente.
- Verificación final del plugin original y de `TesserArt_Validator`.
- El instalador genérico `tools/a4/a4-experimental.sh` no cambia. **Invocarlo directamente no está autorizado**: solo a través de `cep-dev7-paso1.sh` y `cep-dev7-retirar.sh`.

**Versionadas:**

| Herramienta | Commit | Función |
|---|---|---|
| `tools/a4/ebony-cep.mjs` | `7f73cf4`, `d467387` | Comandos nuevos `huecos --doc=N0-H\|N0-B [--arte]` (escenarios A–E y G) y `glb-huecos --doc --nombre` (F); `preparar --activo` (control sin huecos del modo activo) |
| `tools/a4/glb-huecos.mjs` | `7f73cf4` | Análisis de un GLB exportado: paneles, áreas de la cara superior, degenerados, estanqueidad (uniones en T, bordes abiertos, aristas repetidas), aparte de la conformidad |
| `tools/illustrator/docs-dev7.mjs`, `make-docs-dev7.mjs` y `docs-dev7/` | `ecbe705` | Documento desechable **N0-H** y su `expected.json` |
| `tools/illustrator/run-nivel0.mjs` | `ecbe705` | `a4-open N0-H` y `a4-close`. `minimal` y `rest` del Nivel 0 conservan su lista exacta |

### 2.1 Ensayos de las herramientas (sin instalar nada)

| Ensayo | Resultado |
|---|---|
| Rechazos y guardas, 26 casos (`probar-rechazos-dev7.sh`), en `--ensayo` o sobre copias del RC | 26/26: fecha inválida, opción desconocida, respaldo dev.7 existente, slot que no es dev.7, respaldo inexistente, `--respaldo` en modo real, Illustrator abierto (proceso simulado) en los tres scripts y en la guarda previa a la retirada, copias alteradas (`main.js`, permisos, `.debug`, archivo añadido, `rc.tar`, distinta de la referencia) y repositorio sucio. El slot, las extensiones y los respaldos no cambiaron |
| Baterías con fallos simulados, 12 casos (`probar-baterias-dev7.sh`) | 12/12. Los registros de dev.5 y de dev.6 quedan intactos |
| Caso real | El primer ensayo del paso 1 **se detuvo**: `dist-experimental/` aún contenía dev.6 (`d8bcceb9…`). La guarda funcionó; de ahí el paso 3 de la secuencia |
| `huecos` en banco (Chrome headless, escala 1,25; **no es CEP**) | N0-H y N0-B: global APRUEBA, 9 veredictos. Legacy: 0 ventanas; experimental: 1. Selección: el clic por la ventana no cambia la base; sobre el material elige el panel perforado. Vuelta a sombra, reactivación y fallback visible ante una construcción inválida; un oyente por control; 0 errores |
| `preparar --activo` en banco | Construye con el experimental (13 paneles en la caja botánica, frente a 11 del legacy) |
| Analizador de GLB | `tests/producto/dev7-herramientas.test.mjs`. N0-B plano: 2900 y 3000 mm², estancos. Distingue KI-40 y KI-41 de un fallo de conformidad |

## 3. Documento N0-H (KI-05)

**Origen:** generado y reproducible (`make-docs-dev7.mjs`); no depende de ningún archivo de cliente. `tests/producto/dev7-n0h.test.mjs` lo comprueba.

| Aspecto | Valor |
|---|---|
| Archivo | `tools/illustrator/docs-dev7/N0-H_ventana_centrada.svg` (SHA-256 `f45eac5d…`); mesa de 120 × 120 mm; capas Cuts (arriba) y Creases |
| Coordenadas (mm) | Contorno (20, 20)–(100, 100). Pliegue x = 60, de y = 20 a 100. Ventana (70, 40)–(90, 80). 1 px = 1 pt = 0,352778 mm. Simétrico en y |
| Esperado con el experimental | 2 paneles. **P0** (derecho): 3200 brutos y **2400 netos**, anillo `hueco` de 800 mm², vacío, nivel 1; su centroide (80, 60) cae en la ventana. **P1**: 3200. Base por defecto: P1 |
| Etiqueta | P0: (69,994; 89,988), sobre material y con ≥ 9,9 mm de holgura (fuera de la ventana). P1: su centroide |
| Selección | Shift+clic en el centro de la ventana: ningún panel. Sobre el material de P0 (por ejemplo, (65, 60)): P0 |
| Esperado con el legacy (KI-05) | 2 «paneles» (6400 + 3200): el perforado se pierde y la cara exterior se cuela; sin pliegues; sin perforación |
| Límite | La extracción real puede introducir redondeos de pt a mm (≈ 1e-4 mm). Los GLB de N0-H en CEP son referencias **nuevas** de CEP, no de banco |

## 4. Matriz de pruebas CEP

**Abreviaturas:**
- **H** = `huecos`; **G** = `glb-huecos`; **E** = `estado` (dev.6).
- **Motor S** = sombra (legacy); **Motor X** = experimental activo.
- Todas las mediciones son de CEP real; el banco solo sirvió para ensayar las herramientas (§2.1).

| Id | Escenario | Entrada | Motor | Estado geométrico esperado | Valores medibles | Captura | GLB de referencia | Aprueba si | Rechaza si | Límite de medida |
|---|---|---|---|---|---|---|---|---|---|---|
| A1 | Identidad | Panel abierto | — | — | `identidad --esperado=6dfcd1a4…` | — | — | Coincide, 0 errores | Otro código en memoria | — |
| A2 | Legacy inicial | N0-H / N0-B | S | Sin perforación | Barra `data-modo=sombra`, origen `legacy`, ventanas = 0 (H `a1`) | `huecos-*-1-legacy` | — | Las tres cosas | Modo o origen distintos, o una ventana con el legacy | Las ventanas se miden en el lienzo (regiones encerradas) |
| A3 | Activación explícita y visible | Ídem | S → X | — | Clics reales en «Activar experimental» y «Confirmar»; barra `activo`, origen `experimental`, texto «EXPERIMENTAL» (H `a2`) | `huecos-*-2-activo` | — | Visible y por clic | Activación sin confirmación o sin indicarse | — |
| A4 | Vuelta al legacy sin mezclar | Ídem | X → S → X | — | Origen `legacy` y 0 ventanas tras «Volver a sombra» y reconstruir; `experimental` y 1 ventana al reactivar (H `g`) | — | — | Ídem | Un modelo con el origen equivocado | — |
| B1 | KI-05: ningún panel perdido | N0-H | X | 2 paneles; P0 con 2400 mm² netos | «2 paneles · 1 pliegue» (H `bc`); GLB plano: 2 paneles de 2400 y 3200 mm² (G) | `huecos-N0-H-2-activo` | Nueva (CEP) | Recuento y áreas | Menos paneles, áreas fuera de ±1 %, o un panel de 6400 mm² | El recuento sale del DOM; las áreas, del GLB |
| B2 | Etiqueta sobre material | N0-H | X | P0 en (69,99; 89,99) | Revisión de la captura con las etiquetas encendidas | `huecos-N0-H-2-activo` y una de etiquetas | — | La etiqueta P0 queda fuera de la ventana | La etiqueta sobre la ventana | En CEP no hay acceso al sprite: revisión visual |
| B3 | Clic en el vacío | N0-H | X | Ningún panel en la ventana | Base intacta tras Shift+clic en la ventana; P0 sobre su material (H `b`) | — | — | Ambas | El clic en la ventana elige un panel | Si la base inicial es el perforado, se prueba con otra |
| C1 | KI-06: ventana visible | N0-B | X | 1 perforación de 100 mm² | 1 ventana (H `bc`); GLB plano: 2900 y 3000 mm² (G) | `huecos-N0-B-2-activo` | `3ab1252d…` si la extracción coincide con el fixture | Ventana y áreas | Sin ventana, o un área de 3000 + 3000 | Ídem |
| C2 | Cantos interiores y nada que tape | N0-B | X | Paredes interiores; nada sobre el hueco | La ventana se ve (fondo); GLB estanco salvo KI-40; los triángulos por panel como en el banco (32 y 12) | `huecos-N0-B-3-plegado-*` | — | Ventana y GLB sin bordes abiertos | Una superficie sobre el hueco o un borde abierto | Las paredes se ven en las capturas plegadas |
| C3 | Plegado | N0-B / N0-H | X | Perforación intacta | 60°, 90°, −60° y 0° con capturas; ventana = 1 al volver a 0° (H `c`) | `huecos-*-3-plegado-{60,90,-60,0}` | `b3beb9f1…` (N0-B a 60°) si coincide | Ventana, capturas y 0 errores | Ventana perdida o deformada | — |
| C4 | Cambio de base | Ídem | X | Mismos paneles | Base por la lista; paneles y ventana iguales (H `c`) | — | — | Ídem | Cambian los paneles | — |
| D1 | Artwork frontal y trasero | N0-B (capas Front y Back) | X | El arte no cubre la ventana | `huecos --arte`: la ventana sigue (±10 % de píxeles) con el arte cargado | `huecos-N0-B-4-arte` | — | Ídem y revisión visual de la UV | Arte sobre el hueco | La UV se juzga visualmente en CEP; numéricamente, en banco |
| D2 | Blanco → Kraft → Blanco | N0-B / N0-H | X | Sin reconstruir | Ventana = 1 y caja de cámara igual con el mismo material (H `d`) | — | — | Ídem | Ventana perdida, o la caja se mueve | Medición de cámara de dev.6 (§4 de su procedimiento) |
| E1 | Espesor 1,50 / 0,25 mm | Ídem | X | Paredes con el nuevo espesor | Ventana = 1 a 1,50 y a 0,25; mismos paneles (H `e`) | `huecos-*-5-espesor-1-5` | — | Ídem | Ventana perdida | La pose y la cámara con espesor las cubre `estado` (dev.6, R-b) |
| F1 | GLB perforado | N0-B / N0-H planos | X | Paneles y áreas netas | G: conforme (0 errores), paneles, áreas, 0 degenerados, 0 bordes abiertos; la estanqueidad se informa aparte | — | §1 y nuevas de CEP | Todo | Errores, áreas incorrectas o bordes abiertos | Validador del proyecto, no Khronos (KI-02) |
| F2 | Sin huecos = referencias | N0-A | S y X | — | `preparar --plegado=60` + `glb` = `cd799b59…`; `preparar --activo --plegado=60` + `glb` = `e873a319…` | — | `cd799b59…`, `e873a319…` | Byte a byte | Cualquier diferencia | — |
| F3 | KI-40 | GLB de C1, F1 y F2 | — | Uniones en T posibles (ya en el RC) | G: `uniones`, `abiertas`, `repetidas` | — | — | Informado. **No bloquea** si `abiertas` = 0 | `abiertas` > 0 | Dimension y Khronos: no verificado |
| G1 | Reconstrucciones | Ídem | X | — | 3 reconstrucciones: un oyente por control; ventana = 1 (H `g`) | — | — | Ídem | Oyentes duplicados | — |
| G2 | Construcción inválida | Ídem | X | Fallback atómico al legacy | `simularFallo('buildPanels')`: origen `legacy (fallback)` visible, 0 ventanas, se recupera (H `g`) | — | — | Ídem | Mezcla de modelos o error de consola | Fallo simulado (depuración del selector) |
| G3 | Consola y selección | Todo | — | — | 0 errores de consola y 0 `Pick error` (H `g_consola`) | — | — | Ídem | Cualquier error | — |
| R | Reservas de dev.6 | N0-B (arte) | X | — | D1 y E1 | — | — | **Cierra R-c**; R-a (GPU) sigue sin medirse en CEP | — | — |

**Regla general:** no se aprueba ningún escenario si faltan paneles, aunque el visor no muestre errores. Toda comparación de cámara sin un control de sensibilidad válido es **NO CONCLUYENTE**.

## 5. Secuencia (abortable en cualquier paso)

Todos los comandos del conductor llevan `--salida=tests/results/ebony-cep-dev7`, un directorio nuevo: no se mezclan con los resultados de dev.5 y dev.6. Ante cualquier `ALTO`, `FALLA` o `NO CONCLUYENTE` se detiene la secuencia. Si dev.7 ya está instalada, se sigue igualmente por 14 → 15 → 17 (salir de Illustrator, retirar dev.7 y restaurar el RC) antes de analizar nada. **Nunca** se toca el slot con Illustrator abierto.

| # | Quién | Paso | Debe dar |
|---|---|---|---|
| 1 | Tú | Autorización con fecha; documentos guardados; Illustrator cerrado | — |
| 2 | Yo | `cd .scratch/ebony && shasum -a 256 -c` con las huellas del §2 | 9 × OK |
| 3 | Yo | `node tools/build/build-experimental.mjs` y comprobar `dist-experimental/SHA256SUMS` = golden de dev.7 | `main.js` `6dfcd1a4…` |
| 4 | Yo | `bash .scratch/ebony/cep-dev7-paso1.sh --ensayo` | `ENSAYO CORRECTO` |
| 5 | Yo | `bash .scratch/ebony/cep-dev7-paso1.sh --autorizado-por-usuario=AAAA-MM-DD` (respaldo `cep-rollback-dev7`, retirada del RC e instalación de dev.7) | `PASO 1 CORRECTO` |
| 6 | Tú | Abrir Illustrator **sin documentos** y el panel | — |
| 7 | Yo | `identidad --esperado=6dfcd1a4…` (A1) | Coincide |
| 8 | Yo | N0-A: `run-nivel0.mjs a4-open N0-A`; `preparar --plegado=60` + `glb --nombre=dev7-n0a-sombra-60.glb`; `preparar --activo --plegado=60` + `glb --nombre=dev7-n0a-activo-60.glb` (F2); `estado` (regresión de dev.6); `a4-close` | `cd799b59…`, `e873a319…` y APRUEBA |
| 9 | Yo | N0-H: `a4-open N0-H`; `huecos --doc=N0-H --salida=tests/results/ebony-cep-dev7`; `preparar --activo` + `glb-huecos --doc=N0-H --nombre=dev7-n0h-activo-plano.glb` (B y F1); `a4-close` | APRUEBA |
| 10 | Tú | Revisar las capturas de N0-H (etiqueta P0 fuera de la ventana: B2) | — |
| 11 | Yo | N0-B: `a4-open N0-B`; `huecos --doc=N0-B --arte`; `preparar --activo` + `glb-huecos --doc=N0-B --nombre=dev7-n0b-activo-plano.glb`; `preparar --activo --plegado=60` + `glb --nombre=dev7-n0b-activo-60.glb`; `a4-close` | APRUEBA; referencias de §1 o nuevas |
| 12 | Tú | Revisar las capturas de N0-B (plegado, arte y espesor) | — |
| 13 | Yo y tú | Ventanas flotantes con N0-B en activo (dev.6, punto 11) | Igual que en dev.6 |
| 14 | Tú | Salir de Illustrator; compruebo que el proceso principal terminó | — |
| 15 | Yo | `bash .scratch/ebony/cep-dev7-retirar.sh --ensayo` y después `--autorizado-por-usuario=…` | `RETIRADA CORRECTA` |
| 16 | Yo | `bash .scratch/ebony/baterias-vacio-dev7.sh` (Node, navegador, producto, experimental e histórica; resultados en `.scratch/dev7/baterias-vacio-<UTC>/`) | `ESTADO GLOBAL: CORRECTO` |
| 17 | Yo | `bash .scratch/ebony/restaurar-rc-dev7.sh --ensayo` y después `--autorizado-por-usuario=…` | `RESTAURACIÓN CORRECTA` (árbol, `main.js`, manifest, `.debug`, permisos, `SHA256SUMS`, snapshot, aislamiento con ruta absoluta, original y validador) |
| 18 | Tú y yo | Reabrir el panel; `identidad --esperado=b36f3d89…` | Coincide, marcador RC |
| 19 | Yo | Informe, evidencia anonimizada en `docs/fase2/evidencia/dev7-cep/` (separada de la de banco) y commits locales. Me detengo | — |

**Rollback:**
- **Estado de reposo:** el RC.
- **Fuente de la restauración:** solo `cep-rollback-dev7` verificado.
- **Si no se pudiera restaurar:** detenerse y, con autorización, usar una de las cuatro copias anteriores (idénticas) o reconstruir desde `git archive 7258524` o `release/tesseract-v3-3.0.0-rc.1/`.

## 6. Fuera de alcance

- Promover el motor experimental.
- Corregir KI-40 o KI-41.
- KI-07 (curvas).
- B4–B6 y las etapas D a G.
