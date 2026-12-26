# Licencias y derechos de Tesseract

**Fecha:** 2026-12-26. **Estado:** revisión previa a la publicación. V3 **no** está publicada en el repositorio oficial.

No es asesoría legal. Describe los hechos comprobados en el repositorio y lo que el titular tiene que confirmar.

## 1. Qué licencia tiene cada parte

| Parte | Dónde | Licencia | Titular |
|---|---|---|---|
| Tesseract v0.9.0-beta | Historia hasta `c14540e`, etiqueta `v0.9.0-beta`, rama `legacy/v0.9`, su Release y `historico/tesseract-v0.9.0-beta/` | **MIT** | © 2026 Tatto_Posada |
| Tesseract V3, desde el commit `9400063` (2026-11-20) | Raíz del repositorio | **PolyForm Shield 1.0.0** ([`../LICENSE`](../LICENSE)) | Gerardo Calambas - Tatto / TesserArt |
| Tesseract V3, commits anteriores a `9400063` | Historia, incluidas las etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1` | **Propietaria** («PROPRIETARY AND CONFIDENTIAL»), según el `LICENSE` de cada commit | El mismo |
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

1. **Las dos etiquetas RC siguen siendo propietarias.** Apuntan a commits anteriores al cambio de licencia y no se reescriben. Si se publican, el código de esas versiones será visible, pero su `LICENSE` no concede permiso de uso. Opciones del titular:
   - **A.** Publicar la rama y **no** las etiquetas RC. Los commits siguen en la historia, pero GitHub no las ofrece como versiones descargables.
   - **B.** Publicarlas con una declaración expresa del titular de que esas dos versiones también se ofrecen bajo PolyForm Shield 1.0.0.
   - **C.** Publicarlas tal cual, como registro histórico sin permiso de uso.
2. **El paquete CEP no incluye el archivo de licencia.** Antes de distribuir un instalador hay que añadirlo, y eso es un cambio de build que necesita su propia autorización.
3. **El distintivo de licencia de GitHub** dejará de mostrar MIT en la página del repositorio. Es lo esperado.

## 3. Derechos: confirmado y pendiente

| Material | Hechos comprobados | Estado |
|---|---|---|
| **Código de V3** | Un solo autor en git, el titular. Hecho con asistencia de IA. Sin código de Adobe ni de terceros aparte del §1 | Titularidad **confirmada** |
| **Texturas** (`ui/materiales/`, 4 imágenes) | Proceden de imágenes generadas con ChatGPT y editadas en Photoshop (§3.1) | **Pendiente:** aclarar el origen declarado y decidir cómo se licencian |
| **Troquel «Caja Botánica»** (`tests/fixtures/`, `tools/illustrator/docs-prueba/`, evidencias y capturas) | Troquel real. Los nombres internos de sus trazos parecen de un generador de plantillas (§3.2) | **Pendiente:** confirmar quién lo diseñó y si se puede publicar |
| **Documentación, evidencias y capturas** | Del proyecto. Las capturas muestran el panel y ese mismo troquel | **Pendiente:** confirmar que se publican bajo PolyForm Shield, como el resto |
| **Logotipo e iconos de Tesseract** | Del proyecto | **Pendiente** de confirmar. La licencia de código no concede derechos de marca |
| **`linkedin_logo.svg`** | Marca de LinkedIn, usada como enlace al perfil del autor | Marca ajena: no se licencia |

### 3.1 Texturas

- Los cuatro archivos generados llevan credenciales de contenido C2PA. Indican `softwareAgent` = ChatGPT (`gpt-image`) y `digitalSourceType` = `trainedAlgorithmicMedia`.
- El autor los escaló y editó en Photoshop el 2026-11-11. Las versiones del proyecto se derivan de esos archivos con `tools/materiales/generar-texturas.py`.
- **Correspondencia medida** entre cada imagen generada y su versión editada: kraft 0,97 y gris 0,94; la sección es la misma a simple vista. La blanca da 0,40 porque es casi uniforme, frente a 0,01 o menos con las demás.
- **Qué implica:** los términos de uso de OpenAI atribuyen al usuario la propiedad del resultado, en la medida en que la ley lo permita. En algunos países, una imagen generada solo con instrucciones puede no tener derechos de autor, o tenerlos solo en la parte editada por una persona. En ese caso, la licencia protegería poco **las texturas por separado**; no afecta al código.

### 3.2 Troquel «Caja Botánica»

- `tests/fixtures/PROVENANCE.md` lo describe como «troquel real», sin indicar autor.
- El SVG tiene nombres como `page-fold-slit-lock-south-fold` y `page-fold-anonymous-path-11`. Sugieren una plantilla generada con una herramienta. **No se identificó cuál**, y no prueba que haya un problema.
- Es la referencia de muchas pruebas y aparece en capturas y en la historia. Retirarlo del todo obligaría a reescribir el historial, y eso no está autorizado.

## 4. Qué permite PolyForm Shield 1.0.0

El texto que vale es [`../LICENSE`](../LICENSE). En resumen: se puede usar gratis, también en trabajos pagados, modificar y compartir. No se puede ofrecer un producto que compita con Tesseract, de pago o gratuito. No es «open source» según la OSI.

Se recomienda que un abogado del país del titular la revise antes de publicar.
