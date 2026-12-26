# Procedencia del código y los archivos

| Destino en este repo | Origen | Fecha | Notas |
|---|---|---|---|
| `reference/legacy-baseline/` | `/Library/Application Support/Adobe/CEP/extensions/tesseract` (plugin instalado, "Phase 7B"), idéntico a `../tesseract-instalado-copia` | 2026-10-23 | Solo lectura; manifiesto `reference/legacy-baseline.SHA256SUMS` |
| `panel/` | Copia de `reference/legacy-baseline/` sin `main.js.bak` (código muerto) | 2026-10-23 | Copia de trabajo aislada; los cambios se registran en `docs/fase1/` |
| `LICENSE` (hasta `9400063`) | `../tesseract-web/LICENSE` (mismo titular) | 2026-10-23 | Propietario. Es el que llevan las etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1` |
| `LICENSE` (desde el 2026-12-26, vigente) | `LICENSE` de v0.9.0-beta (`c14540e`) | 2026-12-26 | **MIT**, con una segunda línea de copyright para V3 |
| `LICENSE` (de `9400063` hasta el cambio a MIT; nunca publicado) | `polyformproject/polyform-licenses`, `PolyForm-Shield-1.0.0.md` | 2026-11-20 | PolyForm Shield 1.0.0, más las líneas `Required Notice` y `Licensor Line of Business` |
| `ui/materiales/*.jpg` | Generadas con ChatGPT (GPT Image) y editadas en Photoshop; derivadas con `tools/materiales/generar-texturas.py` | 2026-11-19 | Ver `docs/LICENCIAS_Y_DERECHOS.md` §3.1 |
| `third_party/licenses/three-r132-MIT.txt` | `mrdoob/three.js`, archivo `LICENSE` de la etiqueta `r132` | 2026-12-26 | Sin modificar |

Dependencias de terceros distribuidas: three.js r132 (MIT) en `panel/libs/three.min.js`; `panel/libs/OrbitControls.js` está cargado y sin uso (se retirará en una tarea posterior, ver `docs/fase0/07_*`).
Regla: solo se copia código desde `Documents/Antigravity/Tesseract/` (nunca desde `~/Downloads/tesseract-web*`).
