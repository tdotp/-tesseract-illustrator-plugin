# Tesseract

**Fold engine for packaging prototypes** · Plugin CEP para Adobe Illustrator: lee un troquel desde Illustrator, lo pliega en 3D con espesor, proyecta el arte Front/Back y exporta GLB.

Creado y dirigido por Gerardo Calambas (tatto_posada).

> **Estado (2026-11-20):** versión vigente **`3.0.1-rc.1`**, una *release candidate* para evaluación. No es estable, no está firmada y solo carga en modo debug de CEP. **B3 / Tesseract Studio es un proyecto futuro, NO iniciado.**

---

## 1. Qué hace

- **Extrae el troquel** de Illustrator:
  - geometría desde las capas `Cuts` y `Creases`;
  - arte desde `Front`/`Back` o `Tiro`/`Retiro`, como capas o como mesas de trabajo.
- **Construye el modelo 3D** con espesor real por panel, incluidas ventanas y perforaciones.
- **Plegado interactivo:** panel base, pliegue por pliegue o «Plegado general».
- **Artwork** Front/Back proyectado sobre las caras y exportado con alta resolución.
- **Materiales** (desde 3.0.1-dev.8):
  - Paperboard 320/425/520/620 µm;
  - Corrugated F/E/B/C/A de 0,8 a 4,8 mm, con canto de flauta y orientación del canal;
  - texturas propias del autor.
- **Exportación GLB** según la regla *what you see is what you export*: postura, pliegue, arte, espesor y material actuales.

**Integración con Illustrator:**
- es un panel CEP (CEP 12, Chromium 99, three.js r132);
- Illustrator sigue siendo el **único editor vectorial**;
- validado en Illustrator 30.8.2 y 31.0.0 sobre macOS.

## 2. Galería (capturas reales del panel en Illustrator)

| Corrugado B a +60° (`3.0.1-rc.1`) | Paperboard 425 a +60° (`3.0.1-rc.1`) |
|---|---|
| ![Corrugado B plegado a 60 grados](docs/release/evidencia/rc-3.0.1/cep/capturas/N0-A-corrugatedB-60.png) | ![Paperboard 425 plegado a 60 grados](docs/release/evidencia/rc-3.0.1/cep/capturas/N0-A-paperboard425-60.png) |

| Interfaz con etiquetas (dev.6) | Inspector de Artwork (dev.5) |
|---|---|
| ![Panel con etiquetas de paneles y pliegues](docs/ui/evidencia/dev6-cep/capturas/dev6-601x701-601x701-etiquetas.png) | ![Inspector de artwork](docs/ui/evidencia/a2-dev5-cep/capturas/visor-inspector-artwork.png) |

Más evidencias de validación en `docs/release/evidencia/`, `docs/fase2/evidencia/` y `docs/ui/evidencia/`.

## 3. Evolución y versiones

| Versión | Fecha | Qué es | Dónde está |
|---|---|---|---|
| **v0.9.0-beta** | 2026-03 | Primera beta pública: extracción de dielines, plegado 3D, base, creases, presets White/Kraft/Gray, espesor, arte Front/Back, textura 4K, GLB. Licencia **MIT** | Etiqueta `v0.9.0-beta` → `c14540e` (fuente en git) y el ZIP publicado en el GitHub Release del mismo nombre. **Ver la nota abajo** |
| V3, Fases 0–1 | 2026-10 | Auditoría, aislamiento, corrección de la fuga de GPU, caracterización, build IIFE, modularización (`src/`) con texto idéntico | Historial de V3 (`docs/fase0/`, `docs/fase1/`) |
| V3, Fase 2 | 2026-10 | Oráculo geométrico exacto, motor experimental (en sombra), integración aislada | `docs/fase2/` |
| **3.0.0-rc.1** | 2026-10-28 | Primer RC de V3 | Etiqueta `v3.0.0-rc.1` → `7258524` |
| 3.0.1-dev.1 … dev.8.1 | 2026-11 | Robustez (D-0), interfaz Ebony, huecos y ventanas, cartones texturizados, corrección D8-1 | Historial y `docs/release/REGISTRO_DE_VERSIONES.md` |
| **3.0.1-rc.1** | 2026-11-19 | RC vigente | Etiqueta `v3.0.1-rc.1` → `1f83f82` |

**Nota sobre v0.9.0-beta.** El ZIP del Release (19 descargas) se subió el 2026-03-16, después del commit `c14540e`. Su `main.js` añade la exportación de arte a 4K y el filtrado con mipmaps y anisotropía; **esos cambios no están en el commit**. El resto de archivos es idéntico.

El código exacto distribuido se conserva:
- en el propio Release;
- en `reference/legacy-baseline/`, la copia congelada con huellas del plugin instalado.

El manifiesto de ambos dice `ExtensionBundleVersion="0.1.0"`; la versión publicada es `0.9.0-beta`. Detalle en [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md).

**Cómo recuperar cada versión:**

```bash
git checkout v0.9.0-beta        # fuente de la beta (tal como se versionó)
```

```bash
git checkout v3.0.0-rc.1        # fuente del primer RC de V3
```

```bash
node tools/build/build-rc.mjs --commit 1f83f82 --version 3.0.1-rc.1 --verify   # reconstruye el paquete del RC vigente
```

## 4. Estado actual y limitaciones

**RC `3.0.1-rc.1`:** `main.js` `955a3b9a…`. Instalado y validado en Illustrator 31.0.0. Detalle en [`docs/release/TESSERACT_V3_RC_3.0.1-rc.1.md`](docs/release/TESSERACT_V3_RC_3.0.1-rc.1.md).

**Limitaciones conocidas:**
- **F0:** la gestión de color del visor oscurece el arte en pantalla. El GLB no está afectado.
- **D8-2:** la barra de estado muestra el espesor con un decimal.
- **KI-40:** uniones en T en el motor experimental. El motor predeterminado es el legacy.

Registro completo de incidencias en [`docs/KNOWN_ISSUES.md`](docs/KNOWN_ISSUES.md).

**Firma y distribución:** el paquete no está firmado y solo carga con `PlayerDebugMode=1`. No hay distribución pública de V3 ni GitHub Releases de V3.

## 5. Licencias

| Parte | Licencia |
|---|---|
| **Tesseract V3** (este repositorio, salvo lo indicado abajo) | **[PolyForm Shield 1.0.0](LICENSE)**. Required Notice: Copyright 2026 Gerardo Calambas - Tatto / TesserArt |
| **v0.9.0-beta** (historia hasta `c14540e`, etiqueta `v0.9.0-beta`, rama `legacy/v0.9` y `historico/tesseract-v0.9.0-beta/`) | **MIT** © 2026 Tatto_Posada. Esa versión sigue siendo MIT para siempre |
| Etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1` | Anteriores al cambio de licencia: su árbol conserva el `LICENSE` propietario de su fecha, que no se reescribe |
| Terceros | three.js r132 y OrbitControls (MIT); esbuild (MIT, solo para el build). Ver [`third_party/THIRD_PARTY_NOTICES.md`](third_party/THIRD_PARTY_NOTICES.md) |

**Qué significa PolyForm Shield, en resumen.** No es asesoría legal; el texto que vale es [`LICENSE`](LICENSE), en inglés.
- **Puedes:** descargarlo, usarlo gratis para cualquier fin, también en trabajos profesionales y para clientes; modificarlo; y compartirlo.
- **No puedes:** ofrecer un producto que **compita** con Tesseract. Eso incluye venderlo o revenderlo, y también publicar una versión modificada, de pago **o gratuita**, presentada como sustituto de Tesseract.
- **Al compartir** cualquier copia, incluye el texto de la licencia (o su URL) y la línea `Required Notice`.

Es una licencia de **código disponible** (*source-available*), no «open source» en el sentido de la OSI, porque restringe la competencia comercial.

## 6. Documentación

| Documento | Para qué |
|---|---|
| [`docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md) | **Empezar aquí** (sección «Lee esto primero») |
| [`HANDOFF.md`](HANDOFF.md) | Bitácora técnica completa y límites de modificación |
| [`docs/PLAN_MAESTRO_V3.md`](docs/PLAN_MAESTRO_V3.md) | Plan rector de V3 |
| [`docs/release/REGISTRO_DE_VERSIONES.md`](docs/release/REGISTRO_DE_VERSIONES.md) | Versiones, fingerprints y etiquetas |
| [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) | Unificación de los repositorios, versión original y decisión de licencia |
| [`docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md) | B3 / Tesseract Studio: **propuesta, no iniciada** |
| `docs/fase0/`, `docs/fase1/`, `docs/fase2/`, `docs/ui/` | Informes históricos de cada fase (se conservan completos) |

## 7. Estructura

| Carpeta | Contenido |
|---|---|
| `src/` | Fuente del bundle de producto (módulos ES → IIFE con esbuild) |
| `panel/` | Estáticos del paquete CEP (manifiesto, HTML, CSS, three.js r132) |
| `ui/` | Interfaz Ebony y activos de materiales (`ui/materiales/`) |
| `experimental/` | Motor geométrico experimental (opcional, en sombra) |
| `reference/legacy-baseline/` | Copia congelada (solo lectura, con huellas) del plugin v0.9.0-beta instalado |
| `tests/` | Baterías de producto, experimental e histórica; goldens y fixtures |
| `tools/` | Build, instalación controlada, scripts de Illustrator y CDP |
| `third_party/` | Avisos y licencias de terceros |
| `docs/` | Documentación (ver el §6) |

**Pruebas:**

```bash
tests/run-all.sh
```

Después, `tests/run-experimental.sh` y `tests/run-historico.sh`. Con el RC instalado en el slot aparecen 4 fallos de aislamiento (E1) conocidos.

## 8. Restricciones del proyecto

- Illustrator es el único editor vectorial. Se conservan CEP/Chromium y three.js r132.
- Ningún cambio de código funcional, del motor geométrico, del renderizador ni de la exportación sin autorización del autor.
- Commits de autor único, sin trailers de coautoría de IA. Sin push, firma ni distribución sin autorización expresa.
