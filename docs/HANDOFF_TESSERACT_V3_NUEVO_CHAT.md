# HANDOFF — Tesseract V3: estado actual y continuidad

**Fecha de transferencia:** 2026-11-19.
**Propósito:** que un agente en un chat nuevo sepa exactamente qué existe, qué se validó, qué queda abierto y qué **NO** está autorizado.
**Prioridad de fuente:** verificar siempre contra git, los documentos internos, el RC instalado y las evidencias locales. Este archivo sintetiza los reportes del agente anterior y las decisiones del usuario; no sustituye la lectura local. Los datos marcados **[verificado 2026-11-19]** se comprobaron en el clon local al escribir este documento.

## Resumen ejecutivo

Tesseract V3 es un plugin CEP de Adobe Illustrator para packaging:
- interpreta cortes y pliegues;
- construye paneles 3D con espesor;
- mantiene el Artwork Front/Back;
- controla el plegado;
- exporta GLB.

El usuario es el director de producto y arte. **B3 / Tesseract Studio está en planificación y NO está aprobado para desarrollar** ([`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md)).

**Estado:**
- `3.0.1-rc.1` está instalado y cargado en Illustrator 31.0.0. Sustituye al RC anterior `3.0.0-rc.1`, que está respaldado.
- El repositorio local está en `main`, con el árbol limpio y **sin remotos configurados** [verificado 2026-11-19].
- El usuario pidió publicar el proyecto y su historial en el repositorio de GitHub existente, con auditoría de seguridad e historial antes de publicar. El estado de esa publicación está en el §7.

## 1. Versiones y commits

| Identificador | Qué representa | Evidencia |
|---|---|---|
| `3.0.0-rc.1` | RC anterior y punto de rollback | Paquete reproducible desde `7258524` (código de `217b233`); `main.js` `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428`; zip `8f4edc7d288ac12f01913a73d92e54965494b5ccf8d4b2b0485cffaa9dd08d75` |
| `3.0.1-dev.8` | Primera integración de cartones texturizados | Implementación `13b6d49`; ensayos de los scripts CEP `1d94cc1`; validación CEP `a16965c` |
| `3.0.1-dev.8.1` | Corrección de precisión D8-1 | Código `1f83f82`; informe `273b9ac` |
| `3.0.1-rc.1` | RC instalado, basado en dev.8.1 | Fuente del paquete `1f83f82`; documentación de la promoción `81257f9`; `main.js` `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b`; zip `251f8593f6986832ccb8d23c6b2a473ecf8ba4d915d43cf458ffb551d9c5eda4` |

[verificado 2026-11-19]
- Los SHAs de la tabla existen.
- El `main.js` del slot y el del paquete tienen el mismo fingerprint, `955a3b9a…`.
- El sha256 completo del zip coincide con `release/tesseract-v3-3.0.1-rc.1.zip.sha256`.

**Etiquetas:** hasta el 2026-11-19 el repositorio **no tenía tags** (`git tag -l` vacío). Las etiquetas creadas después figuran en el §7 y en [`release/REGISTRO_DE_VERSIONES.md`](release/REGISTRO_DE_VERSIONES.md).

**Distinción de versión** (registrada, no disimulada): el manifiesto del RC dice `3.0.1` (`ExtensionBundleVersion`). La versión interna del bundle (`BUILD_INFO.json`, constante `VERSION_PRODUCTO`) dice `3.0.1-dev.8.1`. No se cambió código para igualarlas.

**Reconstruir el paquete del RC:**

```bash
node tools/build/build-rc.mjs --commit 1f83f82 --version 3.0.1-rc.1 --verify
```

## 2. Qué se implementó y validó

- **Nueve materiales** con texturas propias del usuario: Paperboard 320/425/520/620 µm; Corrugated F/E/B/C/A de 0,8 / 1,6 / 3,2 / 4,0 / 4,8 mm.
- **Paperboard:** frente blanco cálido, reverso y cantos grises. **Corrugado:** superficies kraft y canto de flauta.
- **Orientación del canal** horizontal/vertical, visible solo en los corrugados; el render cambia según la orientación.
- **Activos en tiempo de ejecución** (≈ 656 KB) en `ui/materiales/`, derivados de cuatro texturas originales del usuario. Generador: `tools/materiales/generar-texturas.py` + `manifiesto.json` [rutas verificadas 2026-11-19].
- **Sin cambios** en geometría, topología, paneles, pliegues, ventanas, perforaciones ni Artwork, según las validaciones.
- **GLB texturizado** correcto en un visor glTF estándar. Pesa 1,5–2,5 MB, frente a ≈ 55 KB del GLB plano. El GLB liso sigue siendo idéntico byte a byte (pruebas de desarrollo).
- **D8-1 resuelto:** Paperboard 425 muestra y aplica 0,425 mm; «Aplicar espesor» sin editar ya no lo redondea a 0,42; las flechas van 0,425 → 0,475 → 0,425.
- **Pruebas:**
  - suite de producto 231/231 al cerrar dev.8.1;
  - en Illustrator 31.0.0: materiales y espesores 9/9 y 0 errores de consola;
  - comparación de 13 pasos con dev.8, idéntica salvo la corrección D8-1;
  - RC cargado en memoria con el fingerprint validado.
- **RC anterior:** respaldado, y su rollback ensayado en seco. El usuario no pidió ejecutarlo.

Documentos:
- [`release/TESSERACT_V3_RC_3.0.1-rc.1.md`](release/TESSERACT_V3_RC_3.0.1-rc.1.md)
- [`fase2/DEV8_MATERIALES_INFORME.md`](fase2/DEV8_MATERIALES_INFORME.md)
- [`fase2/DEV8_VALIDACION_CEP.md`](fase2/DEV8_VALIDACION_CEP.md)
- [`fase2/DEV8_D81_CORRECCION.md`](fase2/DEV8_D81_CORRECCION.md)

## 3. Instalación: estado y restricciones

- **RC vigente:** `3.0.1-rc.1` en `~/Library/Application Support/Adobe/CEP/extensions/tesseract-v3-experimental` (árbol `6628de5b…`, `drwx------`).
- **RC anterior `3.0.0-rc.1`:** respaldado en `.scratch/ebony/cep-rollback-promo301`, fuera de Git. Comprobar que existe antes de usarlo.
- **Rollback**, solo con autorización, Illustrator cerrado y documentos guardados:
  1. `.scratch/ebony/cep-promo301-retirar.sh`
  2. `.scratch/ebony/restaurar-rc-promo301.sh`
  3. Identidad en memoria: `node tools/a4/ebony-cep.mjs identidad --esperado=b36f3d89…`

  Procedimiento completo: documento del RC, §6.
- Los scripts de `.scratch/` **no viajan en un clon**. Hay copias y huellas en `docs/release/evidencia/rc-3.0.1/herramientas/`.
- **No se tocan:** el plugin original (`/Library/Application Support/Adobe/CEP/extensions/tesseract`) ni TesserArt_Validator.
- No se instala nada, no se cambia el slot y no se hace rollback sin autorización clara.
- **Nunca** se invoca `tools/a4/a4-experimental.sh` directamente: solo a través de los scripts envoltorio.
- El paquete **no está firmado**: carga solo en modo debug (`PlayerDebugMode=1`). Firma y distribución son asuntos futuros.

## 4. Pendientes y riesgos NO resueltos

1. **F0, gestión de color del visor.** Puede oscurecer el Artwork, dar diferencias con lectores glTF estándar y mostrar las texturas con una configuración no consistente. No se corrige sin aprobación y una línea base cromática.
2. **D8-2.** La barra de estado muestra el espesor con 1 decimal. Es distinto de D8-1, que ya está corregido. No es urgente.
3. **KI-40.** Uniones en T del motor experimental. El motor predeterminado sigue siendo el legacy, en sombra.
4. **Análisis de GLB.** `glb-clasificar.mjs` no reconoce los paneles texturizados; se usó otra medición (`glb-espesor-paneles`).
5. **Corrugado.** La escala de los periodos de flauta entre tipos es aproximada. La fidelidad física se revisa solo en una fase separada.
6. **Metadatos del RC.** `RELEASE.json` dice «Illustrator 30.8.2» por un texto fijo de `build-rc.mjs`; la validación real fue en 31.0.0. Se mantiene para conservar la reproducibilidad y se corrige en el siguiente ciclo autorizado.
7. **Pruebas con el slot ocupado.** Hay 4 fallos de aislamiento (E1) conocidos, tanto con el RC antiguo como con el nuevo. Con el slot vacío, las baterías pasan. No se ocultan ni se amplían tolerancias sin justificación.
8. **Publicación en GitHub.** Ver el §7.

## 5. Lecturas obligatorias en el clon local

- [`../HANDOFF.md`](../HANDOFF.md) (§45–§49) y [`PLAN_MAESTRO_V3.md`](PLAN_MAESTRO_V3.md).
- [`release/TESSERACT_V3_RC_3.0.1-rc.1.md`](release/TESSERACT_V3_RC_3.0.1-rc.1.md) y [`release/REGISTRO_DE_VERSIONES.md`](release/REGISTRO_DE_VERSIONES.md).
- [`fase2/DEV8_MATERIALES_INFORME.md`](fase2/DEV8_MATERIALES_INFORME.md), [`fase2/DEV8_VALIDACION_CEP.md`](fase2/DEV8_VALIDACION_CEP.md) y [`fase2/DEV8_D81_CORRECCION.md`](fase2/DEV8_D81_CORRECCION.md).
- La documentación de dev.7 ([`HANDOFF_DEV7_PRE_CEP.md`](HANDOFF_DEV7_PRE_CEP.md), [`fase2/DEV7_PROCEDIMIENTO_CEP.md`](fase2/DEV7_PROCEDIMIENTO_CEP.md)); las guardas (`tests/lib/d0.mjs`, `tests/golden/`); las reglas de instalación y rollback; y el código real.
- [`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md).

Los enlaces `claude.ai/...` de reportes anteriores no dan acceso Git a los archivos. La fuente de verdad son los archivos del clon local.

## 6. Proyecto B3: solo visión

Resumen en [`propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md):
- **Producto:** Tesseract Studio en el navegador, abierto con «Abrir Studio» desde CEP.
- **Interfaz:** limpia y futurista, con fondo configurable y selección contextual sin manejadores permanentes.
- **Contenido:** pliegues y acabados en vivo, render de alta calidad y emboss/deboss como geometría real en el GLB.
- **Técnica:** puente local versionado; WebGL2 primero y WebGPU solo con evidencia; sin actualizar three.js r132 en CEP por defecto. Holospot solo como referencia de estudio.
- **Datos en Illustrator:** capas `EMBOSS`/`DEBOSS` y muestras `TS_*`.
- **Esfuerzo:** estimación histórica de ≈ 630–1215 h, **no aprobada ni cotizada**.
- **Prohibido empezar B3** sin una instrucción posterior explícita.

## 7. GitHub

**Repositorios existentes** [verificado 2026-11-19 con `gh api` y `git ls-remote`]:

| Repositorio | Visibilidad | Estado | Papel |
|---|---|---|---|
| `tdotp/tesseract-v3-audit` | **pública** | Rama predeterminada y única `audit/f2a2` = `e246ceeb0ed29ae2ad79482ea6a79ab1f69157b0` (2026-11-01, validación de KI-37). Sin tags ni releases | Destino previsto para V3. `e246cee` **es antecesor** de `main` local, que lleva 62 commits más: historias compatibles, sin divergencia |
| `tdotp/-tesseract-illustrator-plugin` | pública | `main` (versión anterior del plugin) | **No se toca** |

La rama local `audit/f2a2` (`2a00433`) está atrasada respecto a la remota. No se usa para publicar.

**Bloqueo de privacidad (resuelto):** el `LICENSE` del proyecto dice «PROPRIETARY AND CONFIDENTIAL» y el repositorio destino es **público**. El 2026-11-19 el usuario decidió expresamente **publicar y mantenerlo público** («Push, keep public»).

**Publicación realizada (2026-11-19)** [verificado con `git ls-remote origin` y `gh api`]:
- Remoto local `origin` = `https://github.com/tdotp/tesseract-v3-audit.git`.
- `main` local publicado como **rama nueva `main`**, sin `--force`: `7ca287fc8a1f68210241dfefdef80df0ddcb91e8`. GitHub compara `e246cee...main` como *ahead* 62, *behind* 0.
- Etiquetas publicadas: `v3.0.0-rc.1` (objeto `fd574bf`) → `7258524`; `v3.0.1-rc.1` (objeto `96cc26c`) → `1f83f82`.
- `audit/f2a2` sigue en `e246cee` y sigue siendo la rama predeterminada; no se cambió.
- Sin GitHub Releases (0), sin binarios ni ZIPs.
- El commit que registra este resultado se publicó después como avance rápido de `main`.
- `tdotp/-tesseract-illustrator-plugin` no se tocó (`main` = `c14540e`).

El resultado de la publicación se registra en [`release/REGISTRO_DE_VERSIONES.md`](release/REGISTRO_DE_VERSIONES.md) §3.

## 8. Qué está autorizado ahora (2026-11-19)

**Autorizado:**
- documentación de B3 y este handoff;
- publicar el código local validado, con sus commits y versiones, en el repositorio existente correcto, conservando el historial y con las cautelas de privacidad y seguridad.

**No autorizado:**
- implementar B3;
- refactorizar el motor;
- migrar three.js o pasar a WebGPU;
- corregir F0;
- tocar código funcional;
- cambiar el RC instalado o instalar otra versión.

**Reglas de Git:**
- Sin `--force`, sin `--mirror` y sin `--allow-unrelated-histories` automático.
- Sin `reset` de ramas remotas ni reescritura de historial.
- Sin trailers de coautoría de IA en los commits.

## 9. Cómo trabajar en un chat nuevo

1. Leer los documentos del §5 y verificar `git status`, `git remote -v`, `git log`, `git tag -l` y el fingerprint del RC instalado.
2. Resumir qué está disponible de verdad y qué sigue siendo propuesta.
3. Continuar solo con el alcance que se pida. Este handoff no es un permiso permanente para cambios ni para pushes futuros.
4. Mantener las pruebas, los goldens, el histórico y los procedimientos de rollback.
