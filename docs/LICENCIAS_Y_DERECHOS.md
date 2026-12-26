# Licencias y derechos de Tesseract

**Fecha:** 2026-12-26. **Estado:** revisión previa a la publicación. V3 **no** está publicada en el repositorio oficial.

No es asesoría legal. Describe los hechos comprobados en el repositorio y lo que ha declarado y decidido el titular.

## 1. Qué licencia tiene cada parte

| Parte | Dónde | Licencia | Titular |
|---|---|---|---|
| Tesseract v0.9.0-beta | Historia hasta `c14540e`, etiqueta `v0.9.0-beta`, rama `legacy/v0.9`, su Release y `historico/tesseract-v0.9.0-beta/` | **MIT** | © 2026 Tatto_Posada |
| Tesseract V3, desde el commit `9400063` (2026-11-20) | Raíz del repositorio | **PolyForm Shield 1.0.0** ([`../LICENSE`](../LICENSE)) | Gerardo Calambas - Tatto / TesserArt |
| Tesseract V3, commits anteriores a `9400063` | Historia, incluidas las etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1` | **Propietaria** («PROPRIETARY AND CONFIDENTIAL»), según el `LICENSE` de cada commit. Las dos etiquetas RC se ofrecen también bajo PolyForm Shield (§5) | El mismo |
| three.js r132 y `OrbitControls.js` | `panel/libs/`, `reference/legacy-baseline/libs/`, `historico/` | MIT ([texto](../third_party/licenses/three-r132-MIT.txt)) | three.js authors |
| esbuild 0.28.2 | Solo herramienta de build | MIT ([texto](../third_party/licenses/esbuild-0.28.2-MIT.txt)) | Evan Wallace |

El titular confirmó el 2026-12-26 que «Tatto_Posada», «Gerardo Calambas - Tatto» y «TesserArt» son la misma persona.

## 2. La incompatibilidad entre MIT y la licencia propietaria

**El problema.** El repositorio oficial declara MIT para todo su contenido. V3 nació con una licencia propietaria que prohíbe copiar, modificar y distribuir. Publicar V3 tal como estaba habría dejado dos mensajes contradictorios en el mismo repositorio.

**Por qué se puede resolver.** Las dos partes son del mismo titular, así que puede licenciar V3 como decida sin pedir permiso a otros autores. MIT, además, permite que su código forme parte de una obra con otra licencia si se conserva el aviso.

**Cómo queda resuelto en la integración preparada:**

| Riesgo | Solución |
|---|---|
| Que V3 parezca MIT por estar en un repositorio MIT | El `LICENSE` de la raíz pasa a ser PolyForm Shield 1.0.0 |
| Que v0.9.0-beta parezca haber perdido su licencia | Su `LICENSE` MIT se conserva en `historico/tesseract-v0.9.0-beta/`, en su historia, en su etiqueta y en `legacy/v0.9`. Lo publicado bajo MIT **sigue siendo MIT para quien lo use** |
| Que se confunda lo que cubre cada una | Tabla del §1 y README §5 |
| Código de v0.9 dentro de V3 (`panel/`, `reference/legacy-baseline/`) | Es del mismo autor. Queda anotado en los avisos de terceros, y quien quiera usar esa base bajo MIT la tiene en `v0.9.0-beta` |

**Lo que no queda resuelto por sí solo:**

1. **Las dos etiquetas RC llevan el `LICENSE` propietario de su fecha.** No se reescriben. El titular decidió el 2026-12-26 publicarlas con la declaración del §5, que las ofrece también bajo PolyForm Shield 1.0.0.
2. **El paquete CEP no incluye el archivo de licencia.** Antes de distribuir un instalador hay que añadirlo, y eso es un cambio de build que necesita su propia autorización.
3. **El distintivo de licencia de GitHub** dejará de mostrar MIT en la página del repositorio. Es lo esperado.

## 3. Derechos sobre cada material

| Material | Hechos comprobados | Estado |
|---|---|---|
| **Código de V3** | Un solo autor en git, el titular. Hecho con asistencia de IA. Sin código de Adobe ni de terceros aparte del §1 | Titularidad **confirmada** |
| **Texturas** (`ui/materiales/`, 4 imágenes) | Según el titular, partió de fotos suyas. Se procesaron con ChatGPT y se editaron en Photoshop (§3.1) | **Declarado por el titular.** Falta localizar las fotos originales, que no bloquean la publicación |
| **Troquel «Caja Botánica»** (`tests/fixtures/`, `tools/illustrator/docs-prueba/`, evidencias y capturas) | El titular declara que lo diseñó él, sin partir de una plantilla de terceros (§3.2) | **Declarado por el titular** |
| **Documentación, evidencias y capturas** | Del proyecto. Las capturas muestran el panel y ese mismo troquel | **Decidido:** PolyForm Shield 1.0.0, como el código |
| **Nombre, logotipo e iconos de Tesseract** | Del titular, según su confirmación | **Reservados como marca.** La licencia no concede derechos sobre ellos |
| **`linkedin_logo.svg`** | Marca de LinkedIn, usada como enlace al perfil del autor | Marca ajena: no se licencia |

### 3.1 Texturas

- **Declaración del titular (2026-12-26):** partió de fotos propias.
- **Lo que muestran los archivos:** los cuatro que salieron de ChatGPT llevan credenciales de contenido C2PA, con `softwareAgent` = ChatGPT (`gpt-image`) y `digitalSourceType` = `trainedAlgorithmicMedia`. No registran ninguna imagen de partida, algo que no confirma ni descarta la declaración. No se validó el certificado de la firma.
- Se escalaron y editaron en Photoshop el 2026-11-11. Las versiones del proyecto se derivan de esos archivos con `tools/materiales/generar-texturas.py`.
- **Correspondencia medida** entre cada imagen procesada y su versión editada: kraft 0,97 y gris 0,94; la sección es la misma a simple vista. La blanca da 0,40 porque es casi uniforme, frente a 0,01 o menos con las demás.
- **Qué implica:** los términos de uso de OpenAI atribuyen al usuario la propiedad del resultado, en la medida en que la ley lo permita. La parte generada por la IA puede no tener derechos de autor en algunos países; las fotos y la edición de una persona sí pueden tenerlos. Conservar las fotos originales refuerza la posición del titular. No afecta al código.

### 3.2 Troquel «Caja Botánica»

- **Declaración del titular (2026-12-26):** «Lo diseñé yo».
- **Observación técnica:** el SVG tiene nombres como `page-fold-slit-lock-south-fold` y `page-fold-anonymous-path-11`, habituales en archivos creados o exportados con una herramienta. No contradicen por sí solos la autoría.

## 4. Qué permite PolyForm Shield 1.0.0

El texto que vale es [`../LICENSE`](../LICENSE). En resumen: se puede usar gratis, también en trabajos pagados, modificar y compartir. No se puede ofrecer un producto que compita con Tesseract, de pago o gratuito. No es «open source» según la OSI.

Se recomienda que un abogado del país del titular la revise antes de publicar.

## 5. Declaración del titular sobre las etiquetas RC

> Yo, Gerardo Calambas - Tatto / TesserArt, titular de los derechos de Tesseract V3, ofrezco también bajo la licencia **PolyForm Shield 1.0.0** las versiones **`v3.0.0-rc.1`** (commit `7258524024aa20a0f987c6c72d6228849917a368`) y **`v3.0.1-rc.1`** (commit `1f83f82236b314012ccfc81d44c84f733ef10336`), aunque el archivo `LICENSE` de esos commits indique otra cosa. Se aplican el texto de [`../LICENSE`](../LICENSE) y sus líneas `Required Notice` y `Licensor Line of Business`. Los componentes de terceros conservan sus propias licencias.

*English:* The copyright holder also licenses the tagged versions `v3.0.0-rc.1` and `v3.0.1-rc.1` under the PolyForm Shield License 1.0.0, notwithstanding the `LICENSE` file contained in those commits. Third-party components keep their own licenses.

Autorizada por el titular el 2026-12-26. Surte efecto cuando se publique en el repositorio oficial.

## 6. Marca

El nombre **Tesseract**, su logotipo y sus iconos identifican este proyecto y quedan reservados por el titular. Se pueden mencionar para referirse al proyecto, pero no usar para presentar otro producto o una versión modificada como si fuera el original.
