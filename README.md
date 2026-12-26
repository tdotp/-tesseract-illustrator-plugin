# Tesseract

**Fold engine for packaging prototypes** · Plugin CEP para Adobe Illustrator: lee un troquel desde Illustrator, lo pliega en 3D con espesor, proyecta el arte Front/Back y exporta GLB.

Creado y dirigido por Gerardo Calambas (tatto_posada).

> **Estado (2026-12-26):** versión vigente **`3.0.1-rc.1`**, una *release candidate* para evaluación. No es estable, no está firmada y solo carga en modo debug de CEP. **B3 / Tesseract Studio es un proyecto futuro, NO iniciado.**

---

## 1. Qué hace

- **Extrae el troquel** de Illustrator, en milímetros:
  - corte desde una capa llamada `Cuts`, `Cut`, `Corte`, `Troquel` o `Dieline`;
  - pliegues desde una capa llamada `Creases`, `Crease`, `Fold`, `Doblez`, `Plegado`, `Pliegue` o `Score`.
- **Construye el modelo 3D** con espesor por panel.
- **Pliega de forma interactiva:** elección del panel base, pliegue por pliegue o «Plegado general».
- **Proyecta el Artwork** de las dos caras, desde capas o mesas de trabajo llamadas `Front`/`Back` o `Tiro`/`Retiro`.
- **Aplica materiales** con textura, espesor y canto (tabla de abajo), además de tres acabados lisos: Blanco, Kraft y Gris.
- **Exporta GLB** en metros con la postura, el arte, el espesor y el material que se ven en el visor.

### Los dos motores geométricos

El panel incluye dos motores y **arranca siempre con el original** (*legacy*). El nuevo se activa a mano, con confirmación, y la elección no se conserva al recargar.

| | Original (predeterminado) | Nuevo (experimental, opcional) |
|---|---|---|
| Ventanas y perforaciones | No se recortan; un panel con la ventana centrada puede desaparecer (KI-05, KI-06) | Se recortan |
| Caja Botánica real a escala 1:1 | **11 de 13 paneles, sin aviso** (KI-04, KI-22) | 13 paneles |
| Curvas | Se aproximan con rectas entre anclas (KI-07) | Igual |
| Estado | Referencia funcional | Validado en banco y en Illustrator con pocos troqueles reales; **no promovido** |

### Los nueve materiales con textura

| Familia | Material | Espesor nominal | Frente | Reverso | Canto |
|---|---|---|---|---|---|
| Paperboard | 320 µm | 0,32 mm | Blanco cálido | Gris reciclado | Gris |
| Paperboard | 425 µm | 0,425 mm | Blanco cálido | Gris reciclado | Gris |
| Paperboard | 520 µm | 0,52 mm | Blanco cálido | Gris reciclado | Gris |
| Paperboard | 620 µm | 0,62 mm | Blanco cálido | Gris reciclado | Gris |
| Corrugated | F | 0,8 mm | Kraft | Kraft | Flauta |
| Corrugated | E | 1,6 mm | Kraft | Kraft | Flauta |
| Corrugated | B | 3,2 mm | Kraft | Kraft | Flauta |
| Corrugated | C | 4,0 mm | Kraft | Kraft | Flauta |
| Corrugated | A | 4,8 mm | Kraft | Kraft | Flauta |

- Los nueve materiales combinan **cuatro imágenes**: cartón blanco cálido, gris reciclado, kraft y sección de corrugado (`ui/materiales/`).
- Son fotos del autor, procesadas con IA y editadas después. Ver [`docs/LICENCIAS_Y_DERECHOS.md`](docs/LICENCIAS_Y_DERECHOS.md).
- En los corrugados se elige la dirección del canal, horizontal o vertical.

### Requisitos

| | |
|---|---|
| Sistema | macOS. **Windows no está probado** |
| Illustrator | Validado en 30.8.2 y 31.0.0. El manifiesto no bloquea otras versiones, pero no están probadas |
| CEP | 12 (Chromium 99), con WebGL2 |
| Instalación | El paquete **no está firmado**: necesita `PlayerDebugMode=1` en `com.adobe.CSXS.12`. No hay instalador para usuarios finales |
| Para desarrollar | Node 22 o posterior, pnpm 9 y Google Chrome para las pruebas de navegador |

Illustrator sigue siendo el **único editor vectorial**: Tesseract no modifica el troquel.

## 2. Galería (capturas reales del panel en Illustrator)

| Corrugado B a +60° (`3.0.1-rc.1`) | Paperboard 425 a +60° (`3.0.1-rc.1`) |
|---|---|
| ![Corrugado B plegado a 60 grados](docs/release/evidencia/rc-3.0.1/cep/capturas/N0-A-corrugatedB-60.png) | ![Paperboard 425 plegado a 60 grados](docs/release/evidencia/rc-3.0.1/cep/capturas/N0-A-paperboard425-60.png) |

El troquel de las capturas es la Caja Botánica con el motor predeterminado. Por eso el panel indica 11 paneles y no 13.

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

**Nota sobre v0.9.0-beta.** El ZIP del Release se subió el 2026-03-16, después del commit `c14540e`. Su `main.js` añade la exportación de arte a 4K y el filtrado con mipmaps y anisotropía; **esos cambios no están en el commit**. El resto de archivos es idéntico.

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

**Limitaciones conocidas del producto:**

| Tema | Qué ocurre | Referencia |
|---|---|---|
| **Paneles perdidos** | El motor predeterminado puede omitir paneles **sin avisar**. **Compara el número de paneles con tu troquel antes de usar el resultado** | KI-04, KI-22 |
| **Ventanas** | Solo se recortan con el motor nuevo activado | KI-05, KI-06 |
| **Pliegues que no llegan al corte** | Pueden perder material sin aviso | KI-17 |
| **Curvas** | Se convierten en rectas entre anclas, con los dos motores | KI-07 |
| **Color del visor** | El arte se ve más oscuro en pantalla. El GLB no está afectado | F0 |
| **Capas** | Los grupos dentro de otros grupos hacen fallar la extracción. La capa se busca por coincidencia parcial del nombre: «Stu**die**s» puede tomarse por la de corte | KI-10 |
| **Mensaje de exportación** | Al cancelar «Guardar GLB», el estado puede indicar que se exportó | KI-25 |
| **Espesor en la barra de estado** | Se muestra con un decimal; el modelo usa el valor exacto | D8-2 |
| **Malla del motor nuevo** | Uniones en T en la triangulación | KI-40 |
| **Corrugado** | La escala de la flauta entre tipos es aproximada | — |

**Todavía no existe:** exportación OBJ, captura PNG (el botón está oculto), acabados (UVI, foil, emboss, mate/brillo) ni integración con Photoshop o Dimension.

**Sin verificar:** el GLB pasa las comprobaciones propias del proyecto, pero no se ha ejecutado el validador oficial de Khronos sobre los GLB de V3.

Registro completo de incidencias en [`docs/KNOWN_ISSUES.md`](docs/KNOWN_ISSUES.md).

**Firma y distribución:** el paquete no está firmado y solo carga con `PlayerDebugMode=1`. No hay distribución pública de V3 ni GitHub Releases de V3.

## 5. Licencias

| Parte | Licencia |
|---|---|
| **Tesseract V3** (este repositorio, salvo lo indicado abajo) | **[PolyForm Shield 1.0.0](LICENSE)**. Required Notice: Copyright 2026 Gerardo Calambas - Tatto / TesserArt |
| **v0.9.0-beta** (historia hasta `c14540e`, etiqueta `v0.9.0-beta`, rama `legacy/v0.9` y `historico/tesseract-v0.9.0-beta/`) | **MIT** © 2026 Tatto_Posada. Esa versión sigue siendo MIT para siempre |
| Etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1` | También **PolyForm Shield 1.0.0**, por [declaración del titular](docs/LICENCIAS_Y_DERECHOS.md#5-declaración-del-titular-sobre-las-etiquetas-rc). Su árbol conserva el `LICENSE` propietario de su fecha, que no se reescribe |
| Terceros | three.js r132 y OrbitControls (MIT); esbuild (MIT, solo para el build). Ver [`third_party/THIRD_PARTY_NOTICES.md`](third_party/THIRD_PARTY_NOTICES.md) |

El nombre y el logotipo de Tesseract están reservados: la licencia no los cede. Cómo conviven las licencias y de dónde procede cada parte: [`docs/LICENCIAS_Y_DERECHOS.md`](docs/LICENCIAS_Y_DERECHOS.md).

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
| [`docs/LICENCIAS_Y_DERECHOS.md`](docs/LICENCIAS_Y_DERECHOS.md) | Licencia de cada parte, procedencia y derechos |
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

Después, `tests/run-experimental.sh` y `tests/run-historico.sh`. No todas salen en verde en cualquier equipo:
- con el RC instalado en Illustrator fallan 4 pruebas de aislamiento, que exigen que no haya ninguna copia de V3 instalada;
- en un clon nuevo falla una prueba si no existe la carpeta `tests/results/`;
- con Chrome 159 falla la referencia de interfaz «A9 · golden»; con Chrome 147 pasa.

Clasificación y pruebas de cada caso: [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) §6.2.

**Una batería en verde no significa que el motor predeterminado sea correcto:** varias pruebas fijan a propósito sus defectos conocidos para detectar cambios.

## 8. Restricciones del proyecto

- Illustrator es el único editor vectorial. Se conservan CEP/Chromium y three.js r132.
- Ningún cambio de código funcional, del motor geométrico, del renderizador ni de la exportación sin autorización del autor.
- Commits de autor único, sin trailers de coautoría de IA. Sin push, firma ni distribución sin autorización expresa.
