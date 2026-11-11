# HANDOFF — Tesseract V3 · dev.7 antes de la validación CEP

**Fecha:** 2026-11-11 · **Punto de recuperación principal.** Este documento es autocontenido: un agente nuevo puede retomar el proyecto sin leer conversaciones anteriores.
**Sustituye como punto de entrada a** [`HANDOFF_DEV6_H0_DEV7.md`](HANDOFF_DEV6_H0_DEV7.md), que sigue siendo válido como historia de dev.6 y H0.

---

## 1. Resumen ejecutivo

| Línea | Estado |
|---|---|
| Ebony **dev.5** | Interfaz A2 cerrada y validada en Illustrator real. Baseline de interfaz congelado |
| Ebony **dev.6** | Plegado, materiales, espesor, cámara, Shift+clic y KI-39: validados en Illustrator CEP real el 2026-11-10 y **cerrada** el 2026-11-11, aprobada con reservas de cobertura R-a/R-b/R-c ([cierre](ui/EBONY_DEV6_CIERRE.md)) |
| **dev.7** (`3.0.1-dev.7`) | Geometría perforada completa **solo en banco**. Aprobada como **candidata de banco**. **No validada en Illustrator real. No instalada** |
| Validación CEP de dev.7 | **Preparada** (procedimiento rev. 2, herramientas ensayadas), veredicto de preparación **APTO CON RESERVAS**. **No autorizada, no ejecutada** |
| Motor predeterminado | **Legacy** (modo sombra). El experimental **no** es el predeterminado y no está promovido |
| Instalación | El slot contiene el **RC `3.0.0-rc.1`**, intacto |
| Git | `main` @ `d17f128b97287365a9e7839f72f9d3142c056931` + el commit de este handoff; árbol limpio; **sin remotos**; nada publicado |

**Siguiente intervención:** la validación CEP real de dev.7, **solo** con una autorización expresa y fechada del usuario (§14).

## 2. Arquitectura y componentes principales

| Zona | Qué es | Regla |
|---|---|---|
| `reference/legacy-baseline/` | Copia congelada del plugin original | Nadie la cambia |
| `panel/` | Estáticos del panel de F1 | Nadie: `d0.test` lo impide |
| `src/` | Línea de producto (decisión D-0) | Solo con diferencias exactas registradas en [`tests/lib/d0.mjs`](../tests/lib/d0.mjs) |
| `src/core/legacy/` | Motor legacy (predeterminado) | **Prohibido modificar**. Conserva KI-05, KI-06 y KI-41 |
| `experimental/geometria` | Núcleo geométrico exacto (oráculo F2A) | Solo con autorización |
| `experimental/plegado` | Adaptador a `PanelModel` v1 / **v1.1** y árbol de plegado | Ídem |
| `experimental/integracion` | Selector legacy/experimental (sombra por defecto, activo con confirmación), `motor-v1.js`, `entrada-cep.js` | Ídem |
| `ui/` | Capa Ebony (presentación) | Por versión |
| `src/scene/three-utils.js` | `shapeFromVerts` con anillos; `dentroDeAnillo`, `enMaterial`, `holguraEtiqueta`, `puntoEtiqueta` (dev.7) | Diferencias D-0 registradas |
| `tools/build/build-experimental.mjs` | Bundle **de producto** (`dist-experimental/`), `VERSION_PRODUCTO = '3.0.1-dev.7'` | — |
| `tools/build/build.mjs` | Bundle **normal** (`dist/`) | — |
| `release/tesseract-v3-3.0.0-rc.1/` | RC empaquetado | Cerrado |

**Flujo:** extracción ExtendScript → `geometryEngine.buildPanels` (selector; legacy por defecto) → `build3DFromPanels` → `buildFoldUI` → `applyFolding` → GLB desde las mallas de la escena.

**Activación del experimental en el panel:** `__tessMotorExperimental.activar('ACTIVAR-EXPERIMENTAL')`, o en la pestaña Diagnóstico `.tess-exp-activar` → `.tess-exp-confirmar-si`. Indicadores: `.tess-exp-modo[data-modo]` y `.tess-exp-construccion[data-origen]`. En modo activo el bundle de producto pide `contratoPanelModel: '1.1'`.

## 3. Estado del proyecto por fases

| Fase | Estado |
|---|---|
| F1 (A0–A9) | Cerrada (`1cc1065`) |
| F2.0, F2A-0 … F2A-3 | Entregadas; F2A-3 Entregas 1–2 completadas |
| RC `3.0.0-rc.1` | Preparado, APTO CON RESERVAS, **instalado** en el slot experimental. Publicación estable, distribución, firma y F2B **no autorizadas** |
| `3.0.1-dev.1` (D-0) | Robustez y GLB conforme |
| Ebony A0–A2 (`dev.2`…`dev.5`) | Cerradas; `dev.5` = baseline de interfaz |
| `dev.6` | Cerrada con reservas (validada en CEP real) |
| `dev.7` | Candidata de banco; CEP preparada y pendiente de autorización |
| Etapas B4–B6 y D–G | Sin autorizar |

Plan general: [`PLAN_MAESTRO_V3.md`](PLAN_MAESTRO_V3.md). Historial detallado: [`HANDOFF.md`](../HANDOFF.md) §36–§41.

## 4. Versiones, commits y huellas

**Repositorio:** `/Users/gerardocalambasposada/Documents/Antigravity/Tesseract/Tesseract v3` · rama `main` · sin remotos.

| Commit | Contenido |
|---|---|
| `5ca51c6633a7545fee45d845b11e01b2d1a0b18b` | Cierre de dev.6 |
| `28b9ad7` … `3aa2f68` | Implementación de dev.7 (contrato, adaptador, escena, pruebas, huellas, referencias GLB) |
| `f130fc851086caff214f0417f2c49762eb11b006` | **Candidata dev.7 congelada** (informe de banco) |
| `93330ed`, `11e1eb2` | KI-40: herramientas de caracterización e informe; registro de KI-41 |
| `ecbe705`, `742dfa7` | Documento N0-H y sus pruebas |
| `7f73cf4`, `f19df6f`, `d467387` | Conductor `huecos`, `glb-huecos`, `preparar --activo`; analizador GLB |
| `d17f128b97287365a9e7839f72f9d3142c056931` | Procedimiento CEP rev. 2 y HANDOFF §40 |
| (siguiente) | Este handoff |

Desde `f130fc8` **no hay cambios** en `src/`, `ui/`, `panel/`, `reference/`, `experimental/`, `tools/build/` ni `tests/golden/`.

**Huellas de dev.7** (reproducidas desde un clon limpio de `f130fc8`):

| Artefacto | SHA256 |
|---|---|
| Producto `dist-experimental/main.js` | `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b` |
| Producto `CSXS/manifest.xml` | `ce8eca5e526743d4748c95e903cdb6d7191343081e680f7d887266ccbcd994d3` |
| Build normal `dist/main.js` | `a60a37d8468358347f0ded329c7c184a64f72650ba021188bb3f635c2e8c6e58` |
| Goldens | [`tests/golden/producto-3.0.1-dev.7.SHA256SUMS`](../tests/golden/producto-3.0.1-dev.7.SHA256SUMS), [`tests/golden/dist-3.0.1-dev.7.SHA256SUMS`](../tests/golden/dist-3.0.1-dev.7.SHA256SUMS) |
| Producto dev.6 (referencia) | `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a` |

**Referencias GLB perforadas** ([`fase2/evidencia/dev7/glb/SHA256SUMS`](fase2/evidencia/dev7/glb/SHA256SUMS)):

| GLB | SHA256 |
|---|---|
| `n0b-activo-plano.glb` | `3ab1252daf56c01dab4d19433536cb4a58a2beab4729379247c035068ddfa4a1` |
| `n0b-activo-60.glb` | `b3beb9f16b4608fa2b1444a64c8fa674a9ead2b3ac13411fa80b9bef083a09f3` |
| `hueco-centrado-activo-60.glb` | `4d5c03b63c67de2257e6ba06d4119bb7cb8c9315029fc608cd197dd46d79965b` |
| `anidados-activo-60.glb` | `bfbf698a52cb64258db39ed6b44a4183636ea9ec3a9c7714c4c4a0c66a4d7b92` |

GLB históricos sin anillos: **iguales byte a byte** (p. ej. caja botánica experimental `e873a319…`, legacy `cd799b59…`; prueba `dev7-banco.test.mjs`).

**Goldens históricos:** 32 archivos en `tests/golden/`; desde `11e799d` solo se **añadieron** los dos de dev.7. Resumen del directorio el 2026-11-11: `8810a2aa268388359bc21cc395b157c2d841eb43e5a3271c09d59f434e0e3bf0` (comando en §15).

**Instalación verificada el 2026-11-11** (huella de árbol = `find -type f ! -name .DS_Store`, ordenado, `shasum` de los `shasum`):

| Elemento | Ruta | Huella |
|---|---|---|
| Slot (RC) | `~/Library/Application Support/Adobe/CEP/extensions/tesseract-v3-experimental` | árbol `ecf2b3d4bff45429ce1c98193bcaa8094d7212df1bfc242486e2ef0a80db351d`, `main.js` `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428`, permisos `drwx------` |
| Plugin original | `/Library/Application Support/Adobe/CEP/extensions/tesseract` | `2fc430e9360ec6b32eb9aa44846d0d1530f58b3e106110c8d7d0955a26873202` |
| `TesserArt_Validator` | `~/Library/Application Support/Adobe/CEP/extensions/TesserArt_Validator` | `2bae95d0b60667f3032f983905e37496004932c67b56222ad030d5eee91a811d` |

**Observación al cerrar:** Illustrator **estaba en ejecución** (abierto por el usuario a las 09:15 del 2026-11-11). No se ha tocado nada. Antes de cualquier paso de instalación el usuario debe guardar y cerrar Illustrator.

## 5. Resultados de pruebas

| Batería | Resultado | Tipo |
|---|---|---|
| Suite de producto | **177/177** | Banco |
| Experimental | 518/519 (+ pruebas dev.7) — el único fallo es E1 por el RC en el slot, causa comprobada | Banco |
| Node / navegador / histórica | 660/3/1 · 148 · sin cambios (los fallos son los 4 E1 del RC instalado) | Banco |
| Banco dev.7 (`dev7-banco.test.mjs`) | 7/7 | Banco |
| Ensayos de rechazo/guardas de instalación | **26/26** | Banco (sin instalar) |
| Fallos simulados en la batería de vacío | **12/12** detectados | Banco |
| `huecos` con N0-H y N0-B (Chrome headless, escala 1,25) | APRUEBA, 9 veredictos cada uno | **Banco, no CEP** |
| Validación en Illustrator real de dev.7 | **No ejecutada** | — |

Las baterías **siempre en secuencia**, nunca a la vez. Con el RC en el slot hay 4 fallos E1 esperados (aislamiento); en vacío deben ser 0.

## 6. Contrato `PanelModel v1.1`

Documento completo: [`fase2/DEV7_CONTRATO_HUECOS.md`](fase2/DEV7_CONTRATO_HUECOS.md).

- **Opt-in:** solo con `contrato: '1.1'` (adaptador) o `contratoPanelModel: '1.1'` (motor/selector). Sin la opción, v1 **exacta**. `CONTRATOS = ['1', '1.1']`.
- **Hole:** `{ id: 'P<i>.H<k>', vertices (CW, simple, empieza en el mínimo (x, y)), edges, tipo: hueco|crease|mixto, area, contenido: { paneles, vacio }, nivel }`.
- **Invariantes H-1…H-7;** anillos pinzados partidos por identidad de vértice; contención por BFS de `caras.reg`.
- **Escena:** mallas, paredes interiores y artwork perforados; etiqueta en `puntoEtiqueta` (sobre el material); plegado rígido; GLB.
- **Compatibilidad:** modelos sin huecos idénticos byte a byte. El legacy no cambia.

## 7. Incidencias conocidas

Registro: [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md). **Ninguna se corrige en esta línea sin autorización.**

| KI | Motor | Descripción | Estado |
|---|---|---|---|
| **KI-05** | Legacy | Un panel desaparece si su centroide cae dentro de un hueco; la cara exterior se cuela como panel (N0-H: 6400 + 3200 mm²) | Preservado; el experimental v1.1 lo resuelve |
| **KI-06** | Legacy | Sin sustracción geométrica de huecos (paneles sin perforar) | Preservado; resuelto en el experimental v1.1 |
| **KI-40** | Experimental | Uniones en T de earcut con vértices colineales; solo en caras planas, nunca en paredes; 0 bordes abiertos, 0 duplicados, 0 normales invertidas; GLB conforme; 0 grietas en banco. Ya presente en el RC (caja botánica, 6 aristas) | **No bloquea la CEP. Reserva para promover el experimental.** Dimension y Khronos sin verificar ([informe](fase2/DEV7_KI40_INFORME.md)) |
| **KI-41** | Legacy | Paredes duplicadas y enfrentadas (caja botánica, panel 6: 6 aristas repetidas, 2 paredes con normal invertida) | Distinta de KI-40; registrada, sin corregir |

## 8. Documentos de referencia

| Documento | Para qué |
|---|---|
| [`fase2/DEV7_PROCEDIMIENTO_CEP.md`](fase2/DEV7_PROCEDIMIENTO_CEP.md) | **Procedimiento CEP rev. 2**: candidata, herramientas, N0-H, matriz A–G (20 escenarios), secuencia de 19 pasos, rollback |
| [`fase2/DEV7_INFORME.md`](fase2/DEV7_INFORME.md) | Informe de banco de dev.7 |
| [`fase2/DEV7_CONTRATO_HUECOS.md`](fase2/DEV7_CONTRATO_HUECOS.md) | Contrato v1.1 |
| [`fase2/DEV7_KI40_INFORME.md`](fase2/DEV7_KI40_INFORME.md) | Caracterización de KI-40 |
| [`ui/EBONY_DEV6_CIERRE.md`](ui/EBONY_DEV6_CIERRE.md), [`ui/EBONY_DEV6_VALIDACION_CEP.md`](ui/EBONY_DEV6_VALIDACION_CEP.md) | Cierre y validación real de dev.6 (patrón a seguir) |
| [`ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md`](ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md) | Procedimiento ejecutado de dev.6 (ventanas flotantes, punto 11) |
| [`HANDOFF_DEV6_H0_DEV7.md`](HANDOFF_DEV6_H0_DEV7.md) | Handoff anterior (H0, decisiones D1–D5) |
| [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) | Incidencias |
| [`../HANDOFF.md`](../HANDOFF.md) | Historial completo (§36–§41) |

## 9. Herramientas y scripts locales

**No versionados** (`.scratch/` está en `.gitignore`). Ruta: `/Users/gerardocalambasposada/Documents/Antigravity/Tesseract/Tesseract v3/.scratch/ebony/`. Presencia y huellas **comprobadas el 2026-11-11**:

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

- **Dependencias de los scripts:** `cep-dev7-comun.sh` (cargado por los demás; fija rutas, huellas del RC, original, validador y dev.7, y comprueba que el golden de dev.7 coincide), el instalador genérico `tools/a4/a4-experimental.sh` (`29c11701…`; **no invocarlo directamente**), `dist-experimental/` reconstruido, los 4 respaldos previos y `git`, `shasum`, `node`.
- **Scripts de dev.6** (`cep-dev6-*`, `restaurar-rc-dev6.sh`, `baterias-vacio-dev6.sh`): ejecutados, no se modifican.
- **Respaldos del RC existentes** (solo lectura): `cep-rollback`, `cep-rollback-dev3`, `cep-rollback-dev5`, `cep-rollback-dev6`. **`cep-rollback-dev7` aún no existe**: lo crea el paso 1 (`mkdir` sin `-p`; si existe, el script se detiene).

**Versionadas:**

| Herramienta | SHA256 | Función |
|---|---|---|
| `tools/a4/ebony-cep.mjs` | `dcf7d3ed…` | Conductor CDP (puerto 8089): `identidad`, `estado`, `material`, `preparar [--activo] [--plegado=N]`, `glb`, **`huecos --doc=N0-H\|N0-B [--arte]`**, **`glb-huecos --doc --nombre`** |
| `tools/a4/glb-huecos.mjs` | `a83184b8…` | Análisis de GLB: paneles, áreas superiores, degenerados, estanqueidad (T, abiertas, repetidas) aparte de la conformidad |
| `tools/illustrator/docs-dev7.mjs`, `make-docs-dev7.mjs`, `docs-dev7/` | SVG `f45eac5d…` | N0-H y `expected.json` |
| `tools/illustrator/run-nivel0.mjs` | `aeaa23b9…` | `a4-open N0-A\|N0-B\|N0-H` y `a4-close` (documentos desechables) |
| `tests/tools/ki40-caracterizacion.mjs`, `ki40-grietas.mjs` | — | Caracterización de KI-40 (no las ejecuta ninguna batería) |

## 10. Preparación de la validación CEP

**N0-H** (KI-05): troquel sintético 80×80 mm, pliegue en x = 60, ventana 20×40 mm centrada en el panel derecho (centroide dentro de la ventana). Esperado: experimental 2 paneles, neta 2400 y 3200 mm², anillo `P0.H0` de 800 mm², etiqueta fuera de la ventana (holgura ≥ 9,9 mm); legacy pierde el panel (6400 + 3200 mm²). Lo exige `tests/producto/dev7-n0h.test.mjs`.

**N0-B:** documento desechable del Nivel 0 con artwork real. Referencias de banco: plano 2900 y 3000 mm², estanco. Si la extracción real difiere del fixture, se aprueba por análisis geométrico y se guarda una referencia CEP nueva.

**Matriz A–G** (20 escenarios; §4 del procedimiento): A identidad y modos · B N0-H (paneles, áreas, etiqueta) · C selección por ventana/material · D plegado, base, material, espesor · E arte perforado · F GLB (conformidad + estanqueidad; KI-40 como observación) · G vuelta a sombra, reactivación y construcción inválida con fallback visible.

**Secuencia:** 19 pasos abortables (§5 del procedimiento). Resultados del conductor en `tests/results/ebony-cep-dev7`; baterías en `.scratch/dev7/…`; evidencia final en `docs/fase2/evidencia/dev7-cep/`, **separada** de la de banco.

## 11. Seguridad, respaldos y rollback

**Protegido (no tocar):** RC instalado, plugin original, `TesserArt_Validator`, `src/core/legacy/`, goldens históricos, motor predeterminado, scripts y respaldos de dev.6.

**Reglas:**
- Nunca manipular el slot con Illustrator abierto (los scripts lo comprueban y salen con código 3 sin tocar nada).
- No invocar `a4-experimental.sh` directamente; solo vía `cep-dev7-paso1.sh` y `cep-dev7-retirar.sh`.
- No relajar pruebas; no sobrescribir goldens cerrados; no reutilizar respaldos.
- No push, merge ni deploy. Commits locales **sin** trailers `Co-Authored-By`.

**Rollback:** estado de reposo = RC. Fuente = `cep-rollback-dev7` verificado (`restaurar-rc-dev7.sh`). Si fallara: detenerse y, con autorización, usar una de las cuatro copias anteriores (idénticas) o reconstruir desde `git archive 7258524` o `release/tesseract-v3-3.0.0-rc.1/`. Cierre comprobado con `identidad --esperado=b36f3d89…` en memoria.

## 12. Límites de evidencia

| Afirmación | Grado |
|---|---|
| Contrato, mallas, arte, etiquetas, plegado y GLB de dev.7 | [MEDIDO] en banco (Node y Chrome headless) |
| Comportamiento en Illustrator CEP real de dev.7 | **[NO VERIFICADO]** |
| Posición de la etiqueta en CEP | Solo revisable por capturas (no hay estado interno legible) |
| Áreas en CEP | Solo vía GLB exportado + `glb-huecos` |
| GPU en CEP | No medible (reserva R-a de dev.6) |
| KI-40 en Dimension / Khronos | [NO VERIFICADO] |
| Comandos `huecos`, `glb-huecos`, `preparar --activo` | Ensayados solo en banco; su primera ejecución real es la validación |

## 13. Riesgos pendientes

1. Primera ejecución real de los comandos nuevos del conductor (posibles fallos del propio instrumento, no del producto).
2. N0-B real distinto del fixture → referencias CEP nuevas.
3. KI-40 para consumidores que exigen sólidos estancos (bloquea la **promoción**, no la CEP).
4. KI-05/KI-06/KI-41 siguen en el legacy predeterminado.
5. `dist-experimental/` puede contener un bundle antiguo: reconstruir y verificar antes del paso 1 (la guarda ya lo detuvo una vez).
6. E1 da 4 fallos esperados mientras el RC ocupa el slot; en vacío deben ser 0.

## 14. Próxima tarea y condiciones de autorización

**Primera intervención del chat nuevo:** recuperar el estado con el preflight del §15 (solo lectura) y **esperar**. La validación CEP real de dev.7 requiere:

1. Autorización **expresa y fechada** del usuario para la instalación temporal y la validación.
2. Confirmación de que todos los documentos están guardados e **Illustrator cerrado**.
3. Seguir [`DEV7_PROCEDIMIENTO_CEP.md`](fase2/DEV7_PROCEDIMIENTO_CEP.md) §5 paso a paso; detenerse ante cualquier `ALTO`, `FALLA` o `NO CONCLUYENTE`; terminar siempre con el RC restaurado y verificado en memoria.

**Fuera de alcance:** promover el experimental, corregir KI-40/KI-41, KI-07, B4–B6 y etapas D–G.

## 15. Comandos exactos de recuperación y preflight (solo lectura)

```bash
cd "/Users/gerardocalambasposada/Documents/Antigravity/Tesseract/Tesseract v3"
```

```bash
git status --porcelain && git remote -v && git log --oneline -12
```

```bash
awk '$2=="./main.js"' tests/golden/producto-3.0.1-dev.7.SHA256SUMS tests/golden/dist-3.0.1-dev.7.SHA256SUMS
```

```bash
(cd tests/golden && LC_ALL=C ls | xargs shasum -a 256 | shasum -a 256)
```

```bash
(cd docs/fase2/evidencia/dev7/glb && shasum -a 256 -c SHA256SUMS)
```

```bash
(cd .scratch/ebony && shasum -a 256 cep-dev7-comun.sh cep-dev7-paso1.sh cep-dev7-retirar.sh restaurar-rc-dev7.sh baterias-vacio-dev7.sh restaurar-rc.sh ensayos-dev7/probar-rechazos-dev7.sh ensayos-dev7/probar-baterias-dev7.sh banco-dev7-huecos.mjs && ls -d cep-rollback*)
```

```bash
arbol() { (cd "$1" && find . -type f ! -name .DS_Store -print0 | LC_ALL=C sort -z | xargs -0 shasum -a 256 | shasum -a 256 | cut -d' ' -f1); }; U="$HOME/Library/Application Support/Adobe/CEP/extensions"; arbol "$U/tesseract-v3-experimental"; arbol "/Library/Application Support/Adobe/CEP/extensions/tesseract"; arbol "$U/TesserArt_Validator"
```

```bash
pgrep -x "Adobe Illustrator" || echo "Illustrator cerrado"
```

**Valores esperados:** árbol limpio y sin remotos; `6dfcd1a4…` y `a60a37d8…`; resumen de goldens `8810a2aa…` (cambia legítimamente solo si una intervención autorizada añade un golden nuevo); 4 × OK en GLB; las 9 huellas del §9 y 4 respaldos (sin `-dev7`); árboles `ecf2b3d4…`, `2fc430e9…`, `2bae95d0…`.

**Suite de producto** (solo si hiciera falta; baterías en secuencia): `tests/run-all.sh`. **Reconstrucción** (paso 3 de la secuencia, solo dentro de la validación autorizada): `node tools/build/build-experimental.mjs`.
