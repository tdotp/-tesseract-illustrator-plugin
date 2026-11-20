# Tesseract V3 — registro de versiones

Fingerprint = sha256 del `main.js` del bundle experimental (el que carga el slot `tesseract-v3-experimental`). Las huellas de la línea `3.0.1-dev.*` están en `tests/golden/producto-<versión>.SHA256SUMS`. Nada de esta lista es una publicación estable, ni está firmado ni distribuido.

## Release candidates

| RC | Fecha | Estado | Commit de origen | Fingerprint `main.js` | Paquete (zip sha256) | Documento |
|---|---|---|---|---|---|---|
| **3.0.1-rc.1** | 2026-11-19 | **RC vigente, instalado** en el slot; validado en Illustrator 31.0.0 | `1f83f82` | `955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b` | `251f8593f6986832ccb8d23c6b2a473ecf8ba4d915d43cf458ffb551d9c5eda4` | [`TESSERACT_V3_RC_3.0.1-rc.1.md`](TESSERACT_V3_RC_3.0.1-rc.1.md) |
| 3.0.0-rc.1 | 2026-10-28 | **Sustituido** el 2026-11-19; respaldado (`.scratch/ebony/cep-rollback-promo301` y anteriores) y restaurable (rollback en el documento de 3.0.1-rc.1, §6) | `7258524` (código de `217b233`) | `b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428` | `8f4edc7d288ac12f01913a73d92e54965494b5ccf8d4b2b0485cffaa9dd08d75` | [`TESSERACT_V3_RELEASE_CANDIDATE.md`](TESSERACT_V3_RELEASE_CANDIDATE.md) |

Reproducir y verificar un paquete:

```bash
node tools/build/build-rc.mjs --commit <commit> --version <rc> --verify
```

## Línea de desarrollo 3.0.1-dev

| Versión | Fingerprint `main.js` | Estado |
|---|---|---|
| 3.0.1-dev.1 … dev.4 | `producto-3.0.1-dev.{1..4}.SHA256SUMS` | Línea D-0 y Ebony A0–A1 (ver `HANDOFF.md`) |
| 3.0.1-dev.5 | `15b3606c…` | Baseline de interfaz congelada (Ebony A2 cerrada, 2026-11-09) |
| 3.0.1-dev.6 | `d8bcceb9…` | Validada en CEP real (2026-11-10); cerrada con reservas (2026-11-11) |
| 3.0.1-dev.7 | `6dfcd1a4…` | Validada en CEP real; cerrada, aprobada con reservas (2026-11-11) |
| 3.0.1-dev.8 | `9cfd48a9…` | Cartones texturizados; CEP real APRUEBA con reservas (2026-11-19); sustituida por dev.8.1 (D8-1) |
| **3.0.1-dev.8.1** | `955a3b9a…` | Corrección D8-1 (`1f83f82`), revalidada en CEP real (2026-11-19); **promovida a 3.0.1-rc.1** |
