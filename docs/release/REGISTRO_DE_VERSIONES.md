# Tesseract V3 — registro de versiones

Fingerprint = sha256 del `main.js` del bundle experimental (el que carga el slot `tesseract-v3-experimental`). Las huellas de la línea `3.0.1-dev.*` están en `tests/golden/producto-<versión>.SHA256SUMS`. Nada de esta lista es una publicación estable, ni está firmado ni distribuido.

## 0. Versión original

| Versión | Fecha | Fuente en git | Paquete distribuido | Licencia |
|---|---|---|---|---|
| **0.9.0-beta** (manifiesto: `0.1.0`) | 2026-03-16 | Etiqueta `v0.9.0-beta` y rama `legacy/v0.9` → `c14540e` en [`tdotp/-tesseract-illustrator-plugin`](https://github.com/tdotp/-tesseract-illustrator-plugin) | GitHub Release «Tesseract v0.9.0 Beta» (`tesseract-v0.9.0-beta.zip`, sha256 `0c5504a0…`). Su `main.js` (`719942d1…`) **no** coincide con el del commit (`ba741b03…`): añade arte a 4K y mipmaps. Esa versión distribuida es la congelada en `reference/legacy-baseline/` | MIT |

Detalle en [`../CONSOLIDACION_REPOSITORIOS.md`](../CONSOLIDACION_REPOSITORIOS.md) §3.

## 1. Release candidates

| RC | Fecha | Estado | Commit de origen | Fingerprint `main.js` | Paquete (zip sha256) | Documento |
|---|---|---|---|---|---|---|
| **3.0.1-rc.1** | 2026-11-19 | **RC vigente, instalado** en el slot; validado en Illustrator 31.0.0 | `1f83f82` | `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b` | `251f8593f6986832ccb8d23c6b2a473ecf8ba4d915d43cf458ffb551d9c5eda4` | [`TESSERACT_V3_RC_3.0.1-rc.1.md`](TESSERACT_V3_RC_3.0.1-rc.1.md) |
| 3.0.0-rc.1 | 2026-10-28 | **Sustituido** el 2026-11-19; respaldado (`.scratch/ebony/cep-rollback-promo301` y anteriores) y restaurable (rollback en el documento de 3.0.1-rc.1, §6) | `7258524` (código de `217b233`) | `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428` | `8f4edc7d288ac12f01913a73d92e54965494b5ccf8d4b2b0485cffaa9dd08d75` | [`TESSERACT_V3_RELEASE_CANDIDATE.md`](TESSERACT_V3_RELEASE_CANDIDATE.md) |

Reproducir y verificar un paquete:

```bash
node tools/build/build-rc.mjs --commit <commit> --version <rc> --verify
```

## 2. Línea de desarrollo 3.0.1-dev

| Versión | Fingerprint `main.js` | Estado |
|---|---|---|
| 3.0.1-dev.1 … dev.4 | `producto-3.0.1-dev.{1..4}.SHA256SUMS` | Línea D-0 y Ebony A0–A1 (ver `HANDOFF.md`) |
| 3.0.1-dev.5 | `15b3606c…` | Baseline de interfaz congelada (Ebony A2 cerrada, 2026-11-09) |
| 3.0.1-dev.6 | `d8bcceb9…` | Validada en CEP real (2026-11-10); cerrada con reservas (2026-11-11) |
| 3.0.1-dev.7 | `6dfcd1a4…` | Validada en CEP real; cerrada, aprobada con reservas (2026-11-11) |
| 3.0.1-dev.8 | `9cfd48a9…` | Cartones texturizados; CEP real APRUEBA con reservas (2026-11-19); sustituida por dev.8.1 (D8-1) |
| **3.0.1-dev.8.1** | `955a3b9a…` | Corrección D8-1 (`1f83f82`), revalidada en CEP real (2026-11-19); **promovida a 3.0.1-rc.1** |

## 3. Etiquetas y publicación en GitHub

Etiquetas anotadas creadas el 2026-11-19. Antes no existía ninguna, ni local ni remota. Cada una apunta a la **fuente del paquete** del RC: el commit que reconstruye su zip byte a byte con `build-rc.mjs --verify`, comprobado al crearlas. El cierre documental se indica en el mensaje de la etiqueta.

| Etiqueta | Commit (fuente del paquete) | Cierre documental | Comprobación |
|---|---|---|---|
| `v3.0.0-rc.1` | `7258524024aa20a0f987c6c72d6228849917a368` | `4312554` (handoff de auditoría) | `build-rc --commit 7258524 --verify` → zip `8f4edc7d…` |
| `v3.0.1-rc.1` | `1f83f82236b314012ccfc81d44c84f733ef10336` | `81257f9` (promoción) | `build-rc --commit 1f83f82 --version 3.0.1-rc.1 --verify` → zip `251f8593…` |

No hay etiquetas de la línea `dev`: el proyecto no las usaba, y esas versiones se identifican por sus goldens y sus commits.

**GitHub Releases:** no se crearon. Los paquetes no están firmados, solo cargan en modo debug y su distribución no está autorizada. Tampoco se suben ZIPs ni binarios.

**Publicación del historial (2026-11-19):** el usuario decidió publicar en `tdotp/tesseract-v3-audit` **manteniéndolo público**, aunque la licencia es propietaria.
- Rama nueva `main` = `7ca287f`, sin `--force`, 62 commits por delante de `audit/f2a2`.
- `audit/f2a2` (`e246cee`, antecesora de `main`) se conserva y sigue como rama predeterminada.
- Ambas etiquetas publicadas; los SHAs remotos coinciden con los locales (`git ls-remote origin`).
- Sin Releases.
- Detalle: [`../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md) §2 y `HANDOFF.md` §49–§50.

**Rama predeterminada (2026-11-20):** cambiada de `audit/f2a2` a **`main`** a petición del usuario, verificado con la API de GitHub. `audit/f2a2` no se borró ni se movió (`e246cee`). Las etiquetas no cambiaron.

**Consolidación (2026-11-20):** `tesseract-v3-audit` pasa a **privado** (archivo de respaldo). El repositorio oficial será `tdotp/-tesseract-illustrator-plugin`. La integración con ambas historias está preparada en local; publicarla espera la decisión de licencia de V3. Las etiquetas `v3.*` se publicarán allí sin cambios. Ver [`../CONSOLIDACION_REPOSITORIOS.md`](../CONSOLIDACION_REPOSITORIOS.md).

**Licencia (decisión definitiva, 2026-12-26):** V3 es **MIT**, como v0.9.0-beta. La concesión cubre también los RC ya etiquetados, cuyo `LICENSE` original no se reescribe ([`../LICENCIAS_Y_DERECHOS.md`](../LICENCIAS_Y_DERECHOS.md)). La elección anterior, PolyForm Shield 1.0.0 (2026-11-20), nunca se publicó.

**`3.0.1-rc.2` (2026-12-26):** mismo código que `3.0.1-rc.1`, con licencia MIT y repositorio unificado. Primera versión de V3 en el repositorio oficial. Etiqueta anotada `v3.0.1-rc.2` → `60d1608` y [pre-release](https://github.com/tdotp/-tesseract-illustrator-plugin/releases/tag/v3.0.1-rc.2), sin instalador ([notas](NOTAS_v3.0.1-rc.2.md)).

**Estado de firma y distribución:** los RC no están firmados, solo cargan con `PlayerDebugMode=1`, y ninguna pre-release de V3 incluye instalador. `3.0.1-rc.1` **no** es una versión estable.
