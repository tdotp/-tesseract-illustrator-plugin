# Licencias y derechos de Tesseract

**Fecha:** 2026-12-26. No es asesoría legal: recoge los hechos comprobados en el repositorio y las decisiones del titular.

## 1. Qué licencia tiene cada parte

| Parte | Dónde | Licencia | Titular |
|---|---|---|---|
| Tesseract v0.9.0-beta | Historia hasta `c14540e`, etiqueta `v0.9.0-beta`, rama `legacy/v0.9`, su Release y `historico/tesseract-v0.9.0-beta/` | **MIT** | © 2026 Tatto_Posada |
| Tesseract V3, código propio y documentación | Raíz del repositorio | **MIT** ([`../LICENSE`](../LICENSE)) | © 2026 Gerardo Calambas - Tatto / TesserArt |
| Tesseract V3, commits y etiquetas anteriores | Historia de V3, incluidas `v3.0.0-rc.1` y `v3.0.1-rc.1` | **MIT**, por la declaración del §4. Los archivos `LICENSE` de esos commits no se modifican | El mismo |
| Texturas (`ui/materiales/`) | 4 imágenes | **MIT**, hasta donde alcancen los derechos del titular (§3.1) | El mismo |
| **Troquel «Caja Botánica»** y lo derivado de él | Pruebas y evidencias (§3.2) | **Ninguna: excluido de la licencia MIT** | Sin establecer |
| three.js r132 y `OrbitControls.js` | `panel/libs/`, `reference/legacy-baseline/libs/`, `historico/` | MIT ([texto](../third_party/licenses/three-r132-MIT.txt)) | three.js authors |
| esbuild 0.28.2 | Solo herramienta de build | MIT ([texto](../third_party/licenses/esbuild-0.28.2-MIT.txt)) | Evan Wallace |
| `linkedin_logo.svg` | Enlace al perfil del autor | Marca de LinkedIn: no se licencia | LinkedIn |

El titular confirmó el 2026-12-26 que «Tatto_Posada», «Gerardo Calambas - Tatto» y «TesserArt» son la misma persona.

**Marca.** MIT cubre derechos de autor, no marcas. El nombre Tesseract, su logotipo y sus iconos identifican este proyecto y siguen siendo del titular. No los uses para presentar una versión modificada como si fuera la original.

## 2. Cómo se llegó a MIT

| Fecha | Licencia de V3 | Dónde queda |
|---|---|---|
| Hasta el 2026-11-20 | Propietaria («PROPRIETARY AND CONFIDENTIAL») | `LICENSE` de los commits anteriores a `9400063` y de las dos etiquetas RC |
| 2026-11-20 | PolyForm Shield 1.0.0. **Nunca se publicó** | `LICENSE` de `9400063` y de los commits siguientes, hasta el cambio a MIT |
| **2026-12-26** | **MIT, decisión definitiva del titular** | `LICENSE` actual y declaración del §4 |

Con MIT, V3 y v0.9.0-beta tienen la misma licencia, así que desaparece la incompatibilidad con el repositorio oficial. MIT permite usar, modificar, redistribuir y también vender el código, siempre que se conserve el aviso de copyright.

## 3. Procedencia del material

### 3.1 Texturas

- **Origen:** las cuatro imágenes se **generaron con ChatGPT (GPT Image)** y después se **editaron en Photoshop**. Lo confirma el titular (2026-12-26).
- **Evidencia:** los cuatro archivos de origen llevan credenciales de contenido C2PA con `softwareAgent` = ChatGPT (`gpt-image`) y `digitalSourceType` = `trainedAlgorithmicMedia`, del 2026-11-11. No se validó el certificado de la firma.
- **Proceso:** se escalaron y editaron en Photoshop ese mismo día. Las versiones del proyecto se derivan con `tools/materiales/generar-texturas.py`; las huellas están en `tools/materiales/manifiesto.json`.
- **Alcance:** el titular autoriza su distribución hasta donde alcancen sus derechos. En algunos países, una imagen generada por IA puede no tener derechos de autor.

### 3.2 Troquel «Caja Botánica»

- **Procedencia: no establecida.** No se afirma quién es su autor.
- **Lo que se sabe:** el titular ya lo tenía en un archivo de trabajo de Illustrator del 2023-12-29, el más antiguo localizado. Eso acredita su uso, no su autoría: ya entonces los trazos llevaban nombres como `page-fold-slit-lock-south-fold` y `page-fold-anonymous-path-11`, propios de un archivo exportado por una herramienta. No se ha identificado cuál, ni sus condiciones de uso.
- **Decisión del titular:** no se usa como recurso promocional ni como ejemplo de distribución, y queda excluido de la distribución pública mientras no se confirme su procedencia.
- **Dónde está:** en pruebas, goldens, evidencias y capturas, y en la historia de V3 desde el commit `25401c3`, incluidas las dos etiquetas RC. **El plugin instalable no lo contiene.**

## 4. Declaración del titular: concesión MIT sobre V3

> Yo, Gerardo Calambas - Tatto / TesserArt (Tatto_Posada), titular de los derechos sobre el código propio de Tesseract V3, lo ofrezco bajo la **licencia MIT**, con el texto de [`../LICENSE`](../LICENSE). La concesión alcanza al código y la documentación propios de **todos los commits de V3** de este repositorio, incluidas las versiones **`v3.0.0-rc.1`** (commit `7258524024aa20a0f987c6c72d6228849917a368`) y **`v3.0.1-rc.1`** (commit `1f83f82236b314012ccfc81d44c84f733ef10336`), aunque el archivo `LICENSE` de esos commits indique otra licencia.
>
> No alcanza a los componentes de terceros, que conservan sus licencias; a las marcas; ni al troquel «Caja Botánica» y el material derivado de él, cuya procedencia no está establecida.

*English:* The copyright holder licenses all first-party code and documentation in every Tesseract V3 commit of this repository, including the tagged versions `v3.0.0-rc.1` and `v3.0.1-rc.1`, under the MIT License, notwithstanding the `LICENSE` file contained in those commits. This grant excludes third-party components, trademarks, and the "Caja Botánica" dieline and material derived from it, whose provenance has not been established.

Autorizada por el titular el 2026-12-26. Las etiquetas y los commits históricos no se modifican.

## 5. Pendiente

- El paquete CEP no incluye el archivo de licencia. Antes de distribuir un instalador hay que añadirlo; es un cambio de build y necesita su propia autorización.
