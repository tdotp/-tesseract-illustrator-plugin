# HANDOFF — Tesseract V3: estado actual y continuidad

**Versión definitiva:** 2026-11-20, actualizada el mismo día tras la **consolidación de repositorios** ([`CONSOLIDACION_REPOSITORIOS.md`](CONSOLIDACION_REPOSITORIOS.md)). Sustituye a la del 2026-11-19.

**Propósito:** que un agente en un chat nuevo continúe **sin depender de conversaciones anteriores**: qué existe, qué se validó, qué queda abierto y qué **NO** está autorizado.

**Prioridad de fuente:**
- Lo que se compruebe en git, en el disco y en el RC instalado manda sobre este texto.
- Los datos marcados **[verificado 2026-11-20]** se comprobaron al escribirlo.

---

## 0. Lee esto primero

### 0.1 Orden de lectura

1. **Este documento**, completo, y [`CONSOLIDACION_REPOSITORIOS.md`](CONSOLIDACION_REPOSITORIOS.md) (repositorio oficial, versión original v0.9.0-beta) y [`LICENCIAS_Y_DERECHOS.md`](LICENCIAS_Y_DERECHOS.md) (licencias y derechos pendientes).
2. [`release/TESSERACT_V3_RC_3.0.1-rc.1.md`](release/TESSERACT_V3_RC_3.0.1-rc.1.md): el RC vigente, su identidad, la validación y el **rollback (§6)**.
3. [`release/REGISTRO_DE_VERSIONES.md`](release/REGISTRO_DE_VERSIONES.md): versiones, fingerprints, etiquetas y publicación.
4. [`../HANDOFF.md`](../HANDOFF.md): §2 (límites de modificación) y §45–§50 (estado reciente). El resto de `HANDOFF.md` es historia; no hace falta leerlo entero.
5. [`PLAN_MAESTRO_V3.md`](PLAN_MAESTRO_V3.md) (documento rector) y [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md).
6. Solo si la tarea toca esas áreas:
   - materiales: [`fase2/DEV8_MATERIALES_INFORME.md`](fase2/DEV8_MATERIALES_INFORME.md), [`fase2/DEV8_VALIDACION_CEP.md`](fase2/DEV8_VALIDACION_CEP.md), [`fase2/DEV8_D81_CORRECCION.md`](fase2/DEV8_D81_CORRECCION.md);
   - procedimiento CEP: [`fase2/DEV7_PROCEDIMIENTO_CEP.md`](fase2/DEV7_PROCEDIMIENTO_CEP.md), [`HANDOFF_DEV7_PRE_CEP.md`](HANDOFF_DEV7_PRE_CEP.md).
7. [`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md): solo si el usuario habla de B3. **Es una propuesta; no autoriza nada.**

### 0.2 Verificaciones obligatorias antes de trabajar

Ejecutar en la raíz del repositorio (`Tesseract v3/`) y comparar con lo esperado. **Si algo no coincide, investigar y avisar al usuario antes de cambiar nada.**

| Comprobación | Comando | Esperado |
|---|---|---|
| Rama y limpieza | `git status -sb` | Rama `main`, sin cambios ni archivos sin seguimiento. `main` va **por delante** de `origin/main` (`02c5ecf`) con los commits de la consolidación, que no se publicaron (§2) |
| Historia | `git log --oneline -3` | HEAD es el commit de documentación de la consolidación o uno posterior autorizado; desciende de `02c5ecf` |
| Remotos | `git remote -v` | `origin` → `tdotp/tesseract-v3-audit` (**privado**, archivo de respaldo); `oficial` → `tdotp/-tesseract-illustrator-plugin` (repositorio oficial, MIT) |
| Visibilidad | `gh api repos/tdotp/tesseract-v3-audit --jq .visibility` y lo mismo con `-tesseract-illustrator-plugin` | `private` y `public` |
| Repositorio oficial | `git ls-remote oficial` | `main`, `legacy/v0.9` y la etiqueta `v0.9.0-beta`, todas en `c14540e`, **mientras no se autorice la integración** |
| Integración preparada | `git log --format='%h %p' -1 integracion/consolidacion-oficial` | Commit de dos padres: `c14540e` y `main` de V3 (sin publicar) |
| Respaldo de auditoría | `git ls-remote origin` | `main` = `02c5ecf`, `audit/f2a2` = `e246cee`, etiquetas RC |
| Etiquetas | `git rev-parse v3.0.0-rc.1^{commit} v3.0.1-rc.1^{commit}` | `7258524…` y `1f83f82…` |
| RC instalado | `shasum -a 256 ~/Library/Application\ Support/Adobe/CEP/extensions/tesseract-v3-experimental/main.js` | `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b` |
| Respaldo de rollback | `ls .scratch/ebony/cep-rollback-promo301/` | Existe, con `rc.tar` y `huellas.txt`. **No viaja en un clon** |
| Illustrator | Preguntar al usuario | Cerrado antes de tocar el slot o de ejecutar baterías que lo necesiten |

---

## 1. Qué es Tesseract V3

Plugin CEP de Adobe Illustrator para packaging:
- interpreta cortes y pliegues;
- construye paneles 3D con espesor;
- mantiene el Artwork Front/Back;
- controla el plegado;
- exporta GLB.

**Plataforma:** CEP 12, Chromium 99 y three.js r132, solo macOS. Illustrator es el **único editor vectorial**.

**El usuario** es el director de producto y arte. Se trabaja con él en **español**, con explicaciones claras y breves y evidencia antes que afirmaciones.

## 2. Estado exacto del repositorio [verificado 2026-11-20]

| Elemento | Estado |
|---|---|
| **Repositorio oficial de Tesseract** | [`tdotp/-tesseract-illustrator-plugin`](https://github.com/tdotp/-tesseract-illustrator-plugin), público, MIT. Contiene v0.9.0-beta: `main` = `c14540e`, rama `legacy/v0.9`, etiqueta `v0.9.0-beta` y su Release con ZIP. **V3 todavía no está publicado ahí:** la integración está preparada en local. La licencia de V3 ya está decidida y aplicada en local (**PolyForm Shield 1.0.0**); el push espera la autorización y los pendientes de [`CONSOLIDACION_REPOSITORIOS.md`](CONSOLIDACION_REPOSITORIOS.md) §5.1 |
| Repositorio local | `Tesseract v3/`, rama `main`, árbol limpio. Por delante de `origin/main` con la documentación de la consolidación (sin publicar). Ramas locales `integracion/consolidacion-oficial` e `integracion/candidato-pruebas` |
| Respaldo de V3 | [`tdotp/tesseract-v3-audit`](https://github.com/tdotp/tesseract-v3-audit), **privado** desde el 2026-11-20 (fue público del 2026-10-28 al 2026-11-20). Rama predeterminada `main` = `02c5ecf`. Es un archivo: no se desarrolla ahí |
| `audit/f2a2` remoto | `e246cee` (2026-11-01). Rama histórica de las auditorías, antecesora de `main`; **no se toca** |
| Respaldos locales completos | `~/Documents/Antigravity/Tesseract/respaldos-git/2026-11-20/` (bundles y mirrors verificados de ambos repositorios y del clon local) |
| `audit/f2a2` local | `2a00433`, desfasada. No se usa |
| Etiquetas | `v3.0.0-rc.1` → `7258524`; `v3.0.1-rc.1` → `1f83f82` (anotadas; publicadas en `tesseract-v3-audit`, pendientes en el oficial). En el oficial: `v0.9.0-beta` → `c14540e` |
| GitHub Releases | Ninguna. No se suben ZIPs ni binarios |
| Autoría | Autor único; **sin trailers de coautoría de IA** en los commits |

**Historia de la publicación**, con el estado de cada fecha:

| Fecha | Estado del repositorio |
|---|---|
| Hasta el 2026-11-19 | Repositorio local sin remoto. Las ramas de auditoría se publicaban por URL |
| 2026-11-19 | Se configura `origin`, se publica `main` y las dos etiquetas |
| 2026-11-20 | `main` pasa a ser la rama predeterminada de `tesseract-v3-audit`. Ese mismo día: consolidación preparada; `tesseract-v3-audit` pasa a privado; `legacy/v0.9` se crea en el repositorio oficial |

## 3. Documentos rectores

| Documento | Para qué |
|---|---|
| [`PLAN_MAESTRO_V3.md`](PLAN_MAESTRO_V3.md) | Alcance, fases y restricciones. Excluye render fotográfico y path tracing, IA generativa y sustituir a Illustrator |
| [`../HANDOFF.md`](../HANDOFF.md) | Bitácora completa, §1–§50, y los límites de modificación del §2 |
| [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) | Incidencias KI-xx |
| [`release/REGISTRO_DE_VERSIONES.md`](release/REGISTRO_DE_VERSIONES.md) | Versiones, fingerprints, etiquetas, publicación, firma |
| [`release/TESSERACT_V3_RC_3.0.1-rc.1.md`](release/TESSERACT_V3_RC_3.0.1-rc.1.md) | RC vigente |
| [`release/TESSERACT_V3_RELEASE_CANDIDATE.md`](release/TESSERACT_V3_RELEASE_CANDIDATE.md) | RC anterior, `3.0.0-rc.1` (sustituido) |
| [`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md) | Propuesta B3 (no aprobada) |

## 4. Versiones, commits y etiquetas

| Identificador | Qué representa | Evidencia |
|---|---|---|
| `3.0.0-rc.1` | RC anterior y punto de rollback | Paquete reproducible desde `7258524` (código de `217b233`); `main.js` `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428`; zip `8f4edc7d288ac12f01913a73d92e54965494b5ccf8d4b2b0485cffaa9dd08d75`; etiqueta `v3.0.0-rc.1` |
| `3.0.1-dev.8` | Primera integración de cartones texturizados | Implementación `13b6d49`; validación CEP `a16965c` |
| `3.0.1-dev.8.1` | Corrección de precisión D8-1 | Código `1f83f82`; informe `273b9ac` |
| **`3.0.1-rc.1`** | **RC vigente**, basado en dev.8.1 | Fuente del paquete `1f83f82`; promoción `81257f9`; `main.js` `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b`; zip `251f8593f6986832ccb8d23c6b2a473ecf8ba4d915d43cf458ffb551d9c5eda4`; etiqueta `v3.0.1-rc.1` |

**Otros commits de referencia:**
- `7ca287f`: handoff, B3 v1 y etiquetas;
- `3b1d4ef`: registro de la publicación;
- después, el cierre del 2026-11-20 (`HANDOFF.md` §50).

**Distinción de versión** (registrada, no disimulada): el manifiesto del RC dice `3.0.1` (`ExtensionBundleVersion`). La versión interna (`BUILD_INFO.json`, `VERSION_PRODUCTO`) dice `3.0.1-dev.8.1`.

**Reconstruir y verificar un paquete:**

```bash
node tools/build/build-rc.mjs --commit 1f83f82 --version 3.0.1-rc.1 --verify
```

## 5. RC instalado y rollback

- **Slot:** `~/Library/Application Support/Adobe/CEP/extensions/tesseract-v3-experimental` (árbol `6628de5b…`, `drwx------`), cargado en Illustrator 31.0.0.
- **Firma y distribución:** el paquete **no está firmado** y solo carga con `PlayerDebugMode=1`. **No** es una versión estable. No hay distribución autorizada.
- **Rollback a `3.0.0-rc.1`:** solo con autorización, Illustrator cerrado y documentos guardados. Procedimiento exacto en el documento del RC, §6:
  1. `bash .scratch/ebony/cep-promo301-retirar.sh --ensayo`, y después `--autorizado-por-usuario=AAAA-MM-DD`.
  2. `bash .scratch/ebony/restaurar-rc-promo301.sh --ensayo`, y después `--autorizado-por-usuario=AAAA-MM-DD`.
  3. Con Illustrator abierto y el panel visible: `node tools/a4/ebony-cep.mjs identidad --esperado=b36f3d89…` (sha completo en el §4).
- **Respaldos:** `.scratch/ebony/cep-rollback-promo301` y siete respaldos idénticos anteriores. Último recurso: `release/tesseract-v3-3.0.0-rc.1/`, reproducible con `build-rc`.
- `.scratch/` y `release/` **no están versionados**. Las copias de los scripts y sus huellas están en `release/evidencia/rc-3.0.1/herramientas/`.
- **Reglas:**
  - nunca invocar `tools/a4/a4-experimental.sh` directamente, solo a través de los scripts envoltorio;
  - no tocar el plugin original (`/Library/Application Support/Adobe/CEP/extensions/tesseract`) ni TesserArt_Validator.

## 6. Pruebas validadas y sus límites

**Validado:**
- **Baterías** al cerrar dev.8.1:
  - con el slot vacío e Illustrator cerrado: `ESTADO GLOBAL: CORRECTO` en las tres baterías (`all`, `experimental`, `historico`);
  - suite de producto **231/231**.
- **Con el slot ocupado** aparecen **4 fallos de aislamiento E1**, conocidos y esperados, tanto con el RC anterior como con el actual. Con el slot vacío no aparecen. No se ocultan ni se amplían tolerancias.
- **Illustrator real (31.0.0):**
  - materiales y espesores 9/9 y 0 errores de consola;
  - comparación de 13 pasos con dev.8, idéntica salvo la corrección D8-1;
  - RC cargado en memoria con el fingerprint validado.
- **GLB:** el liso es idéntico byte a byte al de antes de dev.8; el texturizado se ve bien en un visor glTF estándar.

**Límites:**
- Solo macOS y una sola máquina (Apple M1 Max). Validado en Illustrator 30.8.2 (fases anteriores) y 31.0.0.
- El CEP no registra en Resource Timing la carga de texturas locales. Se verificó con capturas y diferencias de píxeles.
- `glb-clasificar.mjs` no reconoce los paneles texturizados; se usó `glb-espesor-paneles`.
- En visores glTF externos, el cartón se ve algo distinto (D8-5, dependencia de F0).
- `RELEASE.json` dice «Illustrator 30.8.2» por un texto fijo de `build-rc.mjs`. Se mantiene para conservar la reproducibilidad del paquete.

## 7. Materiales incorporados (dev.8 / dev.8.1)

- **Nueve materiales** con texturas propias del usuario:
  - Paperboard 320/425/520/620 µm;
  - Corrugated F/E/B/C/A de 0,8 / 1,6 / 3,2 / 4,0 / 4,8 mm.
- **Paperboard:** frente blanco cálido, reverso y cantos grises. **Corrugado:** superficies kraft y canto de flauta.
- **Orientación del canal** horizontal o vertical, visible solo en los corrugados.
- **Activos** (≈ 656 KB) en `ui/materiales/`, derivados de cuatro texturas originales del usuario, sin EXIF. Generador: `tools/materiales/generar-texturas.py` + `manifiesto.json`.
- **D8-1 corregido:** Paperboard 425 aplica 0,425 mm, sin redondear a 0,42.
- Sin cambios en geometría, topología, pliegues, ventanas, perforaciones ni Artwork.

## 8. Pendientes técnicos (no resueltos)

1. **F0 — gestión de color del visor.**
   - El renderer sale en espacio lineal sin recodificar, así que el Artwork se ve oscurecido; las texturas de cartón se cargan en `LinearEncoding` a propósito para compensarlo.
   - No se corrige sin aprobación y sin una línea base cromática.
   - Origen y medición en la investigación Holospot (fuera del repositorio; ver el documento B3, §0).
2. **D8-2.** La barra de estado muestra el espesor con 1 decimal. No es urgente.
3. **KI-40.** Uniones en T de la triangulación (r132/earcut) en el motor experimental. El motor predeterminado sigue siendo el **legacy**; el experimental funciona en sombra.
4. **Corrugado.** La escala de los periodos de flauta entre tipos es aproximada.
5. **Metadatos del RC.** El texto «30.8.2» de `RELEASE.json` (ver el §6).
6. **Firma y distribución.** Sin firmar, solo en modo debug. Es un asunto futuro, no autorizado.

## 9. B3 / Tesseract Studio: visión y decisiones abiertas

**Estado: PROPUESTA, NO APROBADA, NO INICIADA.** Detalle en [`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md), versión 2.

- **Visión:**
  - espacio amplio en el navegador, abierto con «Abrir Studio» desde el panel;
  - interfaz futurista y limpia, con fondo configurable y selección contextual de pliegues sin manejadores permanentes;
  - modos de plegado y de acabados;
  - materiales y acabados en vivo;
  - render de estudio;
  - emboss/deboss como geometría real en el GLB.
- **Arquitectura:** dos alternativas sin decidir. Studio adicional con contrato de datos, o rearquitectura con núcleo compartido.
- **Render:** WebGL2 primero. WebGPU solo con evidencia de ventaja. El path tracing está hoy fuera del alcance del plan maestro.
- **Fases B3.0–B3.8:** desglose **reconstruido**, pendiente de confirmación.
- **Esfuerzo:** estimación histórica de 630–1.215 h, no aprobada ni cotizada; requiere una auditoría técnica (B3.0) antes de comprometer alcance o presupuesto.
- **Decisiones abiertas:** D-B3-1 a D-B3-9 (documento B3, §G.2).
- **El documento de visión original del usuario no se encontró.** Si el usuario lo aporta, sustituye a la reconstrucción.

## 10. Privacidad (resumen)

La auditoría se hizo cuando `tesseract-v3-audit` era público. Desde el 2026-11-20 es privado. Sus conclusiones valen para cualquier publicación futura de V3 en el repositorio oficial, y lo que ya fue público pudo quedar en cachés.

Auditoría del 2026-11-20: **sin bloqueos**.

**Lo que no hay:**
- credenciales, claves, tokens ni certificados en todo el historial;
- archivos `.env`, `.p12`, `.zxp` ni ZIP.

**Exposiciones aceptadas (riesgo bajo):**
- rutas locales con el usuario de macOS en documentos de evidencia antiguos;
- nombre y correo local de macOS en los metadatos de los commits;
- identificadores de telemetría de Adobe por sesión en diagnósticos de `docs/fase1/` (no son credenciales).

El informe detallado está fuera del repositorio (`.scratch/privacidad/`).

**Para evitar exposiciones nuevas:**
- anonimizar `$HOME` → `~` en las evidencias;
- no versionar líneas de comando completas de procesos;
- valorar con el usuario usar el correo `noreply` de GitHub en commits futuros;
- no reescribir el historial sin autorización expresa.

## 11. Acciones expresamente NO autorizadas

Salvo instrucción nueva, explícita y fechada del usuario, **no**:

- **Producto y código:**
  - iniciar B3: código, prototipos, ramas de implementación, puente o dependencias;
  - modificar código funcional, el motor geométrico, el renderizador, el plegado, el Artwork o la exportación GLB;
  - corregir F0 o cambiar la gestión de color;
  - migrar three.js, pasar a WebGPU o refactorizar el motor;
  - cambiar goldens históricos, `src/core/legacy/` ni `reference/legacy-baseline/`.
- **Instalación y versiones:**
  - instalar otra versión, tocar el slot o ejecutar el rollback;
  - convertir `3.0.1-rc.1` en versión estable, firmar, distribuir o crear GitHub Releases.
- **Git y GitHub:**
  - hacer push sin autorización expresa de cada publicación;
  - usar `--force`, `--mirror`, `reset --hard`, `--allow-unrelated-histories` o reescribir el historial;
  - borrar o mover `audit/f2a2` o `legacy/v0.9`, o modificar las etiquetas (`v0.9.0-beta`, `v3.*`);
  - cambiar la visibilidad de cualquiera de los dos repositorios, o borrar alguno;
  - publicar V3 en el repositorio oficial sin autorización expresa del push, o cambiar `LICENSE` (PolyForm Shield 1.0.0, decidida el 2026-11-20);
  - cambiar `origin` al repositorio oficial antes de completar la consolidación;
  - hacer push a `tesseract-v3-audit`, que ahora es un archivo.
- **Commits:** añadir trailers de coautoría de IA.

**Pendiente (2026-12-26):** la autorización del push al repositorio oficial, los derechos sobre texturas, troquel y documentación, y qué hacer con las etiquetas RC ([`LICENCIAS_Y_DERECHOS.md`](LICENCIAS_Y_DERECHOS.md)). El push se autorizó y se retiró ese mismo día, sin publicar nada. La licencia ya está decidida: PolyForm Shield 1.0.0. El cierre de la consolidación (pasos exactos en [`CONSOLIDACION_REPOSITORIOS.md`](CONSOLIDACION_REPOSITORIOS.md) §8).

## 12. Cómo trabajar en un chat nuevo

1. Leer el §0 y hacer las verificaciones del §0.2.
2. Resumir al usuario qué está disponible de verdad y qué es solo una propuesta.
3. Pedir la autorización que haga falta y hacer **solo** el alcance pedido. Este handoff no es un permiso permanente.
4. Mantener pruebas, goldens, histórico, evidencias anonimizadas y procedimientos de rollback.
5. Al cerrar una intervención: documentarla en `HANDOFF.md` (§52 en adelante) y en el registro de versiones si corresponde. Commit sin trailers. Push solo si el usuario lo autoriza.
