# Handoff: dev.6, H0 y dev.7

**Fecha:** 2026-11-10 · **Para:** una instancia nueva de Claude **sin** acceso al historial del chat anterior.
**Repositorio:** `Tesseract v3/`, rama `main`, sin remotos. El HEAD exacto lo da `git log -1`; este documento lo añade el commit de handoff que sigue a `b05b884`.
**Regla de lectura:** nada de lo que aquí figura como **pendiente** está validado. No supongas que una fase pendiente se completó.

## 0. Orden de lectura

1. Este documento.
2. [HANDOFF.md](../HANDOFF.md), sobre todo §33 (A2 completada) y §34 (dev.6 y H0). Es el historial completo del proyecto desde la Fase 0.
3. [docs/ui/EBONY_DEV6_INFORME.md](ui/EBONY_DEV6_INFORME.md): qué hace dev.6, contrato de estado, convención de ángulos, pruebas y huellas.
4. [docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md](ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md): cómo validar dev.6 en Illustrator. Está **sin ejecutar**.
5. [docs/fase2/H0_HUECOS_INFORME.md](fase2/H0_HUECOS_INFORME.md): diagnóstico de huecos, con el prototipo aislado.
6. [docs/fase2/DEV7_PROPUESTA_HUECOS.md](fase2/DEV7_PROPUESTA_HUECOS.md): propuesta de dev.7 con las decisiones D1–D5. **No autorizada.**
7. [docs/ui/PLAN_KI05_KI06_ETAPAS_B_C.md](ui/PLAN_KI05_KI06_ETAPAS_B_C.md), §7: la autorización del 2026-11-09 y sus límites.
8. [docs/ui/EBONY_A2_CIERRE.md](ui/EBONY_A2_CIERRE.md): el baseline de interfaz dev.5, congelado.
9. **Contexto de fondo, si hace falta:**
   - [docs/PLAN_MAESTRO_V3.md](PLAN_MAESTRO_V3.md): documento rector.
   - [docs/release/TESSERACT_V3_MADURACION_ROBUSTEZ.md](release/TESSERACT_V3_MADURACION_ROBUSTEZ.md): decisión D-0 y línea de producto.
   - [docs/release/TESSERACT_V3_HANDOFF_AUDITORIA.md](release/TESSERACT_V3_HANDOFF_AUDITORIA.md): el RC `3.0.0-rc.1`.
   - [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md).

## 1. Objetivo de Tesseract V3

Evolucionar el plugin de Illustrator **Tesseract** (panel CEP con three.js r132) hacia una arquitectura modular, con:
- geometría más fiel
- plegado 3D
- materiales y acabados
- visor fluido
- exportación
- integración con Photoshop y Dimension

Todo ello conservando la funcionalidad actual y priorizando estabilidad, rendimiento y compatibilidad ([PLAN_MAESTRO_V3.md](PLAN_MAESTRO_V3.md) §1).

**Restricciones permanentes:**
- Illustrator es el único editor vectorial.
- CEP 12 con Chromium 99 y three.js r132.
- El plugin original instalado y `TesserArt_Validator` **no se tocan nunca**.
- Se trabaja solo sobre la copia aislada de V3.
- Commits sin atribución de IA (sin `Co-Authored-By`).

## 2. Arquitectura y fronteras

| Zona | Qué es | Quién la cambia |
|---|---|---|
| `reference/legacy-baseline/` | Copia congelada del plugin original | Nadie |
| `panel/` | Estáticos del panel de F1 (HTML, CSS, librerías) | Nadie: `d0.test` lo impide |
| `src/` | **Línea de producto** (decisión D-0 del 2026-11-01): F1 modularizado y evolucionado | Solo con diferencias registradas como listas exactas en [`tests/lib/d0.mjs`](../tests/lib/d0.mjs) |
| `src/core/legacy/` | **Motor geométrico legacy**: topología, paneles, árbol, validación | No se ha tocado en dev.6 ni en H0. KI-05, KI-06 y los demás defectos se conservan |
| `experimental/geometria` | Núcleo geométrico exacto (oráculo F2A) | Solo con autorización de Fase 2 |
| `experimental/plegado` | Adaptador al contrato `PanelModel v1` con la extensión `f2a2` (anillos interiores) y el árbol de plegado | Ídem |
| `experimental/integracion` | Selector legacy/experimental (modo sombra por defecto, activo con confirmación), envoltorios `controller-cep.js` y `fold-controls-cep.js`, e interfaz del motor (KI-30) | Ídem |
| `ui/` | **Capa Ebony**: `index.html`, `app.css`, `tokens.css`, `scripts/shell.js`, `visor.js` y `mensajes.js`. Superpuesta a `panel/` solo en el bundle de producto. Solo presentación | Por versión (`dev.N`) |
| `tools/build/build.mjs` | Bundle **normal** (`dist/`, huella `dist-3.0.1-dev.N`) | — |
| `tools/build/build-experimental.mjs` | Bundle **de producto** (`dist-experimental/`): `src/` + selector + `ui/`; sustituye `./ui/controller.js` por `ui/scripts/controller-ebony.js`. Fija `VERSION_PRODUCTO` | — |
| `release/tesseract-v3-3.0.0-rc.1/` | El RC empaquetado, cerrado | Nadie |

**Flujo en el producto:**
1. Extraer el troquel con ExtendScript.
2. `geometryEngine.buildPanels`, por el selector (legacy por defecto).
3. `build3DFromPanels`.
4. `buildFoldUI`.
5. `applyFolding`.
6. GLB desde las mallas de la escena (`src/export`).

## 3. Etapas

| Etapa | Estado |
|---|---|
| Fase 0 y Fase 1 (A0–A9) | Completadas |
| F2.0, F2A-0…F2A-3 | Entregadas o auditadas (ver `HANDOFF.md` §18–§27) |
| RC `3.0.0-rc.1` | Preparado (APTO CON RESERVAS). **Instalado** en el slot experimental; no publicado |
| Línea de producto 3.0.1-dev (D-0) | dev.1 (robustez, KI-37) |
| **Ebony A0–A2** | **COMPLETADA, APROBADA y congelada** el 2026-11-09. Baseline `3.0.1-dev.5`. No se reabre salvo regresión reproducible |
| **Ebony dev.6** (B y C acotadas) | **Implementada y validada en BANCO.** **Pendiente de validación en Illustrator CEP real** |
| **H0** (huecos) | **Prototipo aislado completado; no integrado en el producto** |
| dev.7 (huecos en el producto) | **Propuesta, no autorizada.** Decisiones de dirección D1–D5 registradas |
| B4, B5, B6 y etapas D–G de Ebony | No autorizadas |
| F2B, promoción del motor experimental, distribución y firma | No autorizadas |

## 4. Commits y versiones (verificados en el repositorio el 2026-11-10)

| Versión o hito | Commit(s) | Notas |
|---|---|---|
| dev.5, código | `046e082` | Baseline de interfaz |
| dev.5, pruebas y documentación | `56f9d70`, `b37508e` | — |
| dev.5, validación CEP real | `25846a1` (conductor), `86dc40f` (informe y evidencia) | 2026-11-09; RC restaurado después |
| Cierre de A2 | `e45abed` | 2026-11-09 |
| dev.6, código | `8328546` | `src/ui/{picking,controller,fold-controls}.js`, `src/main.js`, `ui/`, versión |
| dev.6, pruebas | `78cdb4b` | Contrato, banco, diferencias en `d0.mjs`, huellas, H0 y conductor `estado` |
| dev.6, documentación | `b05b884` | Informes, procedimiento, H0 y propuesta de dev.7 |
| Handoff | Commit siguiente a `b05b884` | Este documento, D1–D5 y la corrección de una cifra de H0 |
| RC | `7258524` (fuente) | Para reconstruirlo: `git archive 7258524` |

## 5. Huellas y goldens protegidos

| Elemento | Valor | Regla |
|---|---|---|
| `tests/golden/producto-3.0.1-dev.5.SHA256SUMS` | `main.js` `15b3606c8da875c8c2bbe097c7cb5f40bacf3bf64d972e3df1407d5c085dd522` | Congelada; `d0.test` la compara con `e45abed` |
| `tests/golden/producto-3.0.1-dev.6.SHA256SUMS` | `main.js` `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` | Vigente; reconstruida y comprobada el 2026-11-10 |
| `tests/golden/dist-3.0.1-dev.6.SHA256SUMS` | `main.js` `e08e852a…` | Vigente para el build normal (`DIST_PIN`) |
| `tests/golden/dist-3.0.1-dev.1.SHA256SUMS` | `main.js` `78513c59…` | Cerrada |
| `tests/golden/dist-a9.SHA256SUMS` | `main.js` `e5902a3c…` | Histórica de F1; la reproduce la batería histórica |
| GLB de control | Sombra a 60° con N0-A: `cd799b59…`; sombra plana: `ffafe55f…` | dev.6 no los cambia |
| RC instalado | `main.js` `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428`; árbol `ecf2b3d4…`; manifest `c760989a…`; `.debug` `9cb00705…`; permisos `drwx------` | No tocar sin autorización |
| Plugin original (`/Library/.../extensions/tesseract`) | Árbol `2fc430e9…` | **Nunca** se toca |
| `TesserArt_Validator` | Árbol `2bae95d0…` | **Nunca** se toca |

**Regla:** nunca se reescribe una huella cerrada. Un cambio aprobado lleva una versión nueva con su propia huella.

## 6. Archivos principales

| Archivo | Función |
|---|---|
| `src/ui/controller.js` | Sesión del troquel y eventos. dev.6: el material se aplica sin reconstruir (`applyMaterialPreset`); el espesor captura y restaura el plegado y no reencuadra |
| `src/ui/fold-controls.js` | Controles de plegado. dev.6 añade `captureFoldView`, `restoreFoldView` y `foldTreeKey` |
| `src/ui/picking.js` | Shift+clic (base) y Alt+clic (pliegue). dev.6: Shift+clic ya no cambia de pestaña |
| `src/fold/angles.js` y `src/fold/folding.js` | Ángulo interno, signo por pliegue y giro de los paneles |
| `ui/scripts/shell.js` | Capa Ebony: canal único de mensajes, barra de plegado general («Mixto»), posición del mensaje (KI-39), menú y exportación |
| `ui/scripts/visor.js` | Encuadre adaptativo, luces, rejilla y etiquetas (dev.4/dev.5). La cámara es del usuario si la toca y «Encuadrar» la recupera |
| `ui/scripts/mensajes.js` | Traducción de los estados internos al español, incluido el aviso de base de dev.6 |
| `tests/lib/d0.mjs` | **Única** lista de diferencias autorizadas de `src/` frente a F1, con las de dev.6 |
| `tests/producto/ebony-estado.test.mjs` y `estado-vista.test.mjs` | Pruebas de dev.6: 12 en banco con ratón real y 8 del contrato en Node |
| `tests/tools/ebony-dev6-comparativa.mjs` | Comparativa antes y después en banco |
| `tools/a4/ebony-cep.mjs` | Conductor del panel **real** por DevTools (puerto 8089), con los comandos `identidad`, `preparar`, `glb`, `tamanos`, `etiquetas`, `visor` (dev.5) y **`estado` (dev.6)** |
| `tools/a4/a4-experimental.sh` | Instalación y desinstalación **aislada** del slot `tesseract-v3-experimental` (`preflight`, `snapshot`, `install` y `uninstall` con fecha de autorización) |
| `tools/illustrator/run-nivel0.mjs` | Abre y cierra los documentos desechables N0-A y N0-B |
| `tests/h0/h0-huecos.mjs` | Prototipo aislado de H0. Ninguna batería lo ejecuta |
| `tests/run-all.sh`, `run-experimental.sh` y `run-historico.sh` | Las tres baterías. **Siempre en secuencia**, nunca a la vez |

## 7. Pruebas y regresiones conocidas

**Resultado final del 2026-11-10,** con el RC instalado e Illustrator cerrado:

| Batería | Resultado |
|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida |
| Navegador | **148/148** (52 + 13 + 31 + 32 + 4 + 6 + 3 + 7) |
| Producto | **153/153** |
| Experimental | 464 pasan, 1 falla |
| Histórica, Node | 659 pasan, 3 fallan, 1 omitida |
| Histórica, navegador | 148/148 |

**Fallos conocidos (E1):** los **4** fallos distintos son de aislamiento y aparecen **siempre** que el RC ocupa el slot experimental:
- el dry-run del instalador
- los residuos del instalador
- `verify-isolation.sh`
- el aislamiento de extensiones

Con el slot vacío pasan; por eso las baterías de validación se ejecutan con el slot vacío.

**Caracterización F1:** las pruebas de A6, A7, A9 y el puente CEP comparan el bundle con el baseline. Cada diferencia de dev.6 está declarada como función **exacta** en `d0.mjs` (`logflowProductoDev6`, `inventarioProductoDev6`, `h1…h4ProductoDev6`, `puenteProductoDev6`); cualquier otra diferencia falla. **Lección aprendida:** todo cambio de comportamiento del producto exige derivar así su diferencia, nunca relajar la comparación.

**Otros problemas conocidos:**
- **KI-38:** Escape no llega al panel en CEP.
- **KI-39:** corregido en dev.6, solo en banco.
- **Mensaje breve:** si expira con su botón pulsado, cierra el menú.
- **KI-05 y KI-06:** abiertos en el producto.

Ver [KNOWN_ISSUES.md](KNOWN_ISSUES.md).

## 8. Resultados de H0 y riesgos geométricos

**Casos (12):**
- hueco centrado y hueco descentrado
- varios huecos
- anidados: hueco, isla y hueco en la isla
- hueco a 0,3 y a 0,6 mm del contorno
- hueco a 0,3 mm del pliegue
- hueco cruzado por el pliegue
- contorno de pliegues
- solapa en U cerrada por pliegue
- dos troqueles reales de Illustrator, N0-B (`ill-real-caja-simple`) e `ill-real-compuesto`

**Legacy frente a experimental:** el legacy da un resultado distinto del experimental en **11 de los 12** casos; solo coincide en el hueco cruzado por un pliegue.

> **Corrección de cifra:** la entrega anterior decía «7 de 12»; el recuento sobre la evidencia da 11.

Los fallos del legacy:
- pierde el panel con ventana centrada (KI-05)
- no resta huecos (KI-06)
- suelda huecos cercanos al borde (KI-33)
- traslada franjas al otro panel
- no crea paneles interiores delimitados por pliegues
- ignora los cortes abiertos (`cutLines`)

El experimental resuelve los 12 y clasifica cada anillo interior.

**Interpretación:**
- `hueco` vacío: perforación.
- `hueco` con isla: perforación con una pieza aparte.
- `crease` y `mixto`: región ocupada por otro panel; no es perforación, pero se resta del panel contenedor.

**Prototipo:** three.js r132 en Node, con `Shape.holes`, `ExtrudeGeometry` y `ShapeGeometry`. En los 12 casos:
- mallas cerradas y orientadas
- χ = 2 − 2h
- 0 normales mal orientadas
- área neta exacta y paredes = perímetro × espesor
- UV coherentes y arte sin cubrir el hueco
- GLB del exportador vigente con 0 errores y 0 triángulos degenerados

**Límites al extrapolar al producto:**
- Solo Node: no se probó en CEP ni en Chromium 99, y el PNG es simulado.
- No pliega.
- No mide el rendimiento con muchos huecos ni con curvas (KI-07).
- No usa `src/scene`: la integración real puede encontrar interacciones (etiquetas, selección, arte, KI-30) que el prototipo no ve.
- Los huecos solo existirían con el motor experimental (D1).

**Riesgos:**
- triangulación de huecos casi tangentes
- z-fighting entre el arte y las paredes
- cambio involuntario del GLB en modelos sin huecos (la huella `cd799b59…` lo vigila)
- divergencia entre motores
- expectativa del usuario si el legacy sigue sin huecos

## 9. Decisiones registradas y asuntos abiertos

**Decisiones de dirección para dev.7** (2026-11-10; [DEV7_PROPUESTA_HUECOS.md](fase2/DEV7_PROPUESTA_HUECOS.md) §2 bis y §2 ter). **No autorizan la implementación:**

| # | Decisión |
|---|---|
| D1 | Motor geométrico: preferir el experimental para obtener y clasificar regiones; el legacy sigue intacto y disponible; no se promueve el experimental |
| D2 | Contrato: campo **opcional** `holes` por panel, compatible con v1 (coordenadas, unidades, orientación, propietario, área bruta y neta, consumidores sin soporte). Sin implementar |
| D3 | Un anillo interior puede ser vacío físico u otro panel; el contenedor excluye la región y el panel interior existe aparte; no todo anillo es vacío |
| D4 | Etiquetas: si el centroide cae en un hueco, punto interior válido sobre material, determinista y comprobable |
| D5 | Base: se mantiene el área bruta; el área neta queda como alternativa por evaluar |

**Ya decidido antes:**
- **A2:** cerrada.
- **dev.5:** congelada.
- **dev.6 B/C:** autorizada e implementada.
- **Signo del plegado:** se conserva el interno. La interfaz distingue el plegado general (ángulo interno en todos los pliegues) del ángulo local del pliegue (interno × signo).

**Abierto:**
- validación CEP de dev.6
- B4: cómo presentar el signo
- B5 y B6
- KI-38
- caso límite del mensaje breve
- autorización de dev.7 y de su contrato
- promoción del motor experimental
- política de base neta
- etapas D–G

## 10. Cómo retomar la validación de dev.6

Requiere una **autorización expresa con fecha**. Sigue [EBONY_DEV6_PROCEDIMIENTO_CEP.md](ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md). En resumen:

1. **El usuario** guarda sus documentos, sale de Illustrator y autoriza con fecha.
2. **Preflight de solo lectura.** Comprueba:
   - proceso principal de Illustrator ausente y puerto 8089 libre
   - huellas del slot iguales a las de §5
   - copias de respaldo verificadas
   - plugin original y validador intactos
   - snapshot y `PlayerDebugMode`
   - repositorio limpio
   - `node tools/build/build-experimental.mjs` → `dist-experimental/main.js` = `d8bcceb9…`

   Si algo difiere, **detenerse**.
3. **Respaldo nuevo** del RC en `.scratch/ebony/cep-rollback-dev6`, idéntico al slot y a las copias anteriores, y `rc.tar` con su sha256.
4. **Retirar el RC e instalar dev.6:**
   ```
   tools/a4/a4-experimental.sh uninstall --autorizado-por-usuario=AAAA-MM-DD
   tools/a4/a4-experimental.sh install --autorizado-por-usuario=AAAA-MM-DD --debug-port=8089
   ```
   Después, comprobar el `main.js` en disco.
5. **El usuario** abre Illustrator sin documentos y el panel. Comprobar el código en memoria con `node tools/a4/ebony-cep.mjs identidad --esperado=d8bcceb9`.
6. Abrir N0-A con `node tools/illustrator/run-nivel0.mjs a4-open N0-A` y ejecutar `node tools/a4/ebony-cep.mjs estado`. Después, el GLB: `preparar --plegado=60` y `glb --nombre=dev6-sombra-60.glb`, que debe dar `cd799b59…`. Por último, `tamanos` y `etiquetas`: el observador se lanza **solo** cuando el usuario vaya a redimensionar, porque expira a las 2 h.
7. Cerrar N0-A con `run-nivel0.mjs a4-close`. El usuario sale de Illustrator; **comprobar** que el proceso principal terminó.
8. Retirar dev.6 y ejecutar las **tres baterías en secuencia con el slot vacío**. Antes, comprobar otra vez que Illustrator sigue cerrado.
9. **Restaurar el RC:** `ROLLBACK=.scratch/ebony/cep-rollback-dev6 bash .scratch/ebony/restaurar-rc.sh`. Después:
   ```
   TESS_DIST_EXP_DIR="<ruta ABSOLUTA>/release/tesseract-v3-3.0.0-rc.1/extension" tools/verify-isolation.sh --experimental-instalado
   ```
   Con una ruta relativa da una falsa alarma.
10. El usuario reabre el panel. Comprobar en memoria con `identidad --esperado=b36f3d89`.
11. Informe único, evidencia anonimizada en `docs/ui/evidencia/dev6-cep/` y commits locales. Detenerse.

**Scripts locales:** `.scratch/` lo ignora git, así que sus scripts solo existen en esta máquina:
- `preflight-dev3.sh`, `cep-dev5-paso1.sh`, `restaurar-rc.sh`, `baterias-vacio.sh` y `banco-dev6.mjs`, en `.scratch/ebony/`
- las copias del RC en `cep-rollback/` (2026-11-03) y `cep-rollback-dev5/` (2026-11-09)

Para dev.6 hay que adaptar `cep-dev5-paso1.sh` a `cep-dev6-paso1.sh`: huella `d8bcceb9`, carpeta `cep-rollback-dev6` y comparación con las dos copias anteriores. Si `.scratch/` no existe, se rehacen siguiendo el procedimiento y `tools/a4/a4-experimental.sh`.

**Observaciones de sesiones anteriores:**
- El usuario ha reabierto Illustrator durante las baterías; un fallo transitorio de la batería histórica se debió a eso.
- Con la pantalla bloqueada los menús de Illustrator se desactivan; a veces hay que reiniciarlo para que el panel aparezca en el menú.

## 11. Aislamiento, instalación, rollback y protección del RC

**Instalación:**
- Nunca instalar ni retirar extensiones con Illustrator abierto; comprobar el **proceso principal** (`pgrep -f 'Adobe Illustrator.app/Contents/MacOS/Adobe Illustrator$'`), no solo los auxiliares.
- Solo el slot `~/Library/Application Support/Adobe/CEP/extensions/tesseract-v3-experimental`, con `tools/a4/a4-experimental.sh` y la fecha de la autorización.
- **Nunca** tocar `/Library/.../extensions/tesseract` (el original) ni `TesserArt_Validator`.
- Nunca dejar una versión dev instalada de forma permanente: el estado de reposo es el **RC** (`b36f3d89…`).

**Rollback:**
- Antes de retirar el RC, hacer una copia exacta (`ditto`), compararla con `diff -r` contra el slot y las copias previas y generar `rc.tar` con su sha256.
- Restaurar solo desde una copia verificada y comprobar: árbol, `main.js`, manifest, `.debug`, permisos, `SHA256SUMS` interno, snapshot, `PlayerDebugMode` y la identidad **en memoria** tras reabrir el panel.
- Alternativa de último recurso: reconstruir desde `git archive 7258524`, o usar `release/tesseract-v3-3.0.0-rc.1/`.

**Repositorio:**
- Commits locales separados (código, pruebas y documentación), sin `Co-Authored-By`.
- Sin push, merge ni despliegue sin autorización expresa.
- No hay remoto configurado. El repositorio de auditoría `tdotp/tesseract-v3-audit` es aparte y solo se actualiza si el usuario lo pide; V3 nunca va al repositorio público MIT.

**Pruebas:**
- No se modifican goldens históricos ni se relajan pruebas.
- Las baterías corren en secuencia, nunca dos a la vez y nunca mientras se ejecuta otra herramienta que reconstruya `dist-experimental`.

**Evidencia:**
- Privacidad: rutas personales anonimizadas como `~` y `$TMPDIR`.
- Sin capturas duplicadas byte a byte.
- La evidencia CEP real se identifica como tal y no se mezcla con la de banco.

## 12. Siguiente intervención autorizable (NO ejecutada)

**Primera tarea recomendada:** la **validación en Illustrator CEP real de `3.0.1-dev.6`** según [EBONY_DEV6_PROCEDIMIENTO_CEP.md](ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md).
- Primero, solo lectura: preflight y comprobación de que el estado coincide con §5.
- Después, pedir al usuario la autorización con fecha y la confirmación de que Illustrator está cerrado.
- No instalar nada antes.

**Después, según decida el usuario:**
- aprobación de dev.6
- decisión sobre B4
- autorización de dev.7: contrato `holes` (D2), interpretación D3, etiquetas D4 y pruebas en rojo de los 12 casos de H0 como fixtures de producto

Nada de esto está autorizado todavía.
