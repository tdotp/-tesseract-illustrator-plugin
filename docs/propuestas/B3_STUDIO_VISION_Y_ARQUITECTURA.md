# B3 — Tesseract Studio: visión y arquitectura

**Estado: PROPUESTA · NO APROBADO PARA IMPLEMENTACIÓN.**
- Empezar B3 exige una instrucción posterior y explícita del usuario.
- Este documento no autoriza código, prototipos, ramas de implementación, dependencias nuevas ni cambios de arquitectura.

**Versión:** 2 (2026-11-20). Sustituye a la síntesis del 2026-11-19.

## 0. Procedencia y grado de cada afirmación

**El documento de visión original del usuario no está disponible.** Se buscó en el repositorio, en la carpeta de trabajo de Tesseract, en `Descargas` y en las transcripciones locales, sin resultado. Por eso este texto es una **reconstrucción** a partir de estas fuentes:

| Fuente | Qué aporta |
|---|---|
| Handoff del usuario del 2026-11-19, §6 («Proyecto B3 — solamente visión»), recogido en [`../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md) | Visión, puente, WebGL2/WebGPU, Holospot como referencia, capas `EMBOSS`/`DEBOSS`, muestras `TS_*`, aditiva frente a reestructuración, 630–1215 h |
| Encargo del usuario del 2026-11-20 (cierre de GitHub y documentación) | Apartados A–G de este documento, la existencia de las fases B3.0–B3.8, path tracing, PaperMaps, barnices y superficies naturales |
| Investigación técnica Holospot × Tesseract V3 (2026-11-17), **fuera del repositorio**: `Tesseract/investigaciones/holospot-tesseract-v3/INFORME_HOLOSPOT_TESSERACT_V3.md` | Datos medidos: compatibilidad de shaders con r132, gestión de color (origen de F0), brechas de three, alternativas A–E |
| Documentación del proyecto: `PLAN_MAESTRO_V3.md`, `KNOWN_ISSUES.md`, informes de dev.7, dev.8 y del RC | Restricciones vigentes, incidencias y estado real |

Marcas usadas abajo:
- **[usuario]**: lo dijo el usuario en una de las dos fuentes anteriores.
- **[medido]**: comprobado en una prueba documentada.
- **[reconstrucción]**: propuesta de este documento. El usuario no lo ha decidido.
- **[hipótesis]**: pendiente de verificar.

**Ninguna alternativa de este documento está aprobada.** Donde se recomienda algo, es una sugerencia para la auditoría de B3.0.

---

## A. Visión de producto

**Tesseract Studio** es un espacio de trabajo amplio para packaging, fuera del panel CEP. Se abriría desde el panel con un botón llamado provisionalmente **«Abrir Studio»** [usuario].

- **Por qué:** el panel CEP mide unos **601 × 701 px**. El rango medido del panel real es de 501 × 701 a 601 × 799, sin tamaño máximo mayor probado. Eso limita la experiencia de plegado, materiales y presentación [usuario] [medido].
- **Qué es:** una vista de trabajo y presentación del modelo 3D: plegado, materiales, acabados y render [usuario].
- **Qué no es:** un editor vectorial. **Illustrator sigue siendo el único editor vectorial**, una restricción vigente de V3 (`PLAN_MAESTRO_V3.md`). La geometría, el arte y las capas de acabado nacen en Illustrator [reconstrucción, coherente con la restricción].
- **Dónde corre:** en el navegador [usuario]. Puede ser el navegador del sistema o una ventana dedicada; está sin decidir [reconstrucción].

## B. Experiencia de usuario

| Rasgo | Descripción | Grado |
|---|---|---|
| Estética | Interfaz futurista, minimalista y limpia | [usuario] |
| Composición | Espacio central dedicado al modelo 3D; controles periféricos que aparecen según el contexto | [usuario] / [reconstrucción] |
| Fondo | Color de fondo configurable | [usuario] |
| Selección | Selección contextual de pliegues **sin manejadores permanentes**: el control aparece al señalar o seleccionar un pliegue y desaparece después | [usuario] |
| Modos | Modos diferenciados de **plegado** y de **acabados**, para que cada uno muestre solo sus herramientas | [usuario] |
| En vivo | Edición y previsualización de materiales y acabados en vivo | [usuario] |
| Presentación | Iluminación de estudio, cámaras y render avanzado | [usuario] |
| Continuidad con el panel | Los nombres de materiales, espesores y ángulos deberían coincidir con los del panel CEP actual | [reconstrucción] |

**Abierto:**
- si Studio también permite **editar** (plegado, materiales) o solo visualizar y presentar;
- qué pasa cuando el documento de Illustrator cambia con Studio abierto (ver C.3).

## C. Arquitectura

### C.1 Punto de partida verificable

Hoy existen:
- un motor geométrico **legacy**, predeterminado y congelado (`src/core/legacy/`), detrás del contrato `GeometryEngine` v1 (`src/core/engine.js`);
- un motor **experimental** opcional (`experimental/`), con la incidencia KI-40;
- el contrato de datos `PanelModel` v1/v1.1;
- la escena y el plegado en `src/scene/` y `src/fold/`, como fábricas `createX(S, deps)`;
- la exportación GLB en `src/export/`;
- goldens byte a byte que protegen todo lo anterior.

Todo corre en **CEP 12 / Chromium 99** con **three.js r132** global [medido].

### C.2 Las dos alternativas (ninguna aprobada)

| Criterio | **Alternativa 1 — Studio adicional** con contrato de datos | **Alternativa 2 — Rearquitectura profunda** con núcleo compartido |
|---|---|---|
| Idea | El panel CEP sigue igual. Exporta una **descripción de escena versionada** (paneles, pliegues, arte, materiales y acabados), que Studio, una aplicación aparte, consume | Se extrae un **núcleo** (geometría, árbol de plegado, modelo de materiales y exportación) independiente de la plataforma, que usan tanto CEP como Studio |
| Reutilización | Studio puede reutilizar `PanelModel` y las ideas de `src/scene`/`src/fold`. Si usa un three moderno, el renderizado se escribe de nuevo | Máxima a largo plazo: una sola implementación de la geometría y del plegado |
| Restricciones | Ninguna nueva para el panel. Studio puede usar un navegador moderno | El núcleo debe seguir funcionando en Chromium 99, o transpilarse para él, y no puede romper los goldens ni el legacy congelado |
| Sincronización | Primero en un sentido (CEP → Studio); el retorno de ángulos y acabados es un paso posterior y opcional | Estado compartido; requiere un modelo de cambios común |
| Riesgo de regresión en el producto | **Bajo**: el panel no cambia | **Alto**: toca el motor, la escena y la exportación del producto validado |
| Mantenimiento | Dos visores, con riesgo de divergencia visual entre panel y Studio | Un núcleo y dos interfaces; más disciplina de contrato |
| Esfuerzo hasta el primer valor | Menor: Studio de solo lectura sobre el contrato | Mayor: el núcleo debe estar antes que Studio |
| Encaje con el histórico | Compatible con el método de V3 (aislamiento, sombra, goldens) | Exige revisar decisiones aprobadas: legacy congelado y r132 en CEP |

**Observación [reconstrucción]:**
- La alternativa 1 permite empezar con riesgo bajo y no cierra el camino hacia la 2.
- La 2 tiene sentido si la auditoría de B3.0 concluye que la divergencia entre los dos visores es inaceptable.

Esto **no es una decisión**.

### C.3 Puente y sincronización [hipótesis, por verificar en B3.0]

Opciones de transporte entre Illustrator/CEP y Studio:
1. **Intercambio por archivos:** CEP escribe la escena y los PNG en una carpeta, y Studio la observa. Es lo más simple y robusto.
2. **Servidor local** (HTTP o WebSocket) iniciado desde CEP. Hay que comprobar si el manifiesto actual permite Node.js en el panel y qué implica en seguridad.
3. **Página de Studio servida desde la extensión** y abierta en el navegador del sistema.

Requisitos en cualquier caso:
- **datos versionados**, con un esquema y un número de versión en cada mensaje;
- tolerancia a un Studio abierto sobre un documento que ya cambió (detectar y avisar, sin aplicar a ciegas);
- nada de red externa por defecto.

## D. Renderizado

Hay que separar dos objetivos con requisitos distintos:

| Objetivo | Qué se necesita |
|---|---|
| **Interactivo** (plegar, girar, editar en vivo) | Fluidez estable, carga corta, memoria acotada |
| **Calidad fotográfica** (imágenes finales) | Luz indirecta, sombras suaves, materiales físicos; aquí se aceptan segundos o minutos por imagen |

| Tecnología | Situación | Valoración |
|---|---|---|
| **WebGL2** | Medido en el CEP real (A4) y en la investigación Holospot: los shaders de foil y emboss **compilan y dibujan con r132 en WebGL2** (prueba T3 en Chrome 157; en Chromium 99 está sin verificar) | Primera opción para lo interactivo, en CEP y en Studio [usuario: «WebGL2 primero»] |
| **WebGPU** | **No existe en Chromium 99**, así que solo sería posible en Studio, sobre un navegador moderno | Compararlo **solo si hay evidencia de ventaja** [usuario]. WebGPU **no produce por sí mismo mejores imágenes**: la calidad depende de la gestión de color, los materiales, la iluminación, el mapeo tonal y el antialiasing. Su ventaja posible está en el cómputo y el rendimiento con escenas grandes |
| **Path tracing progresivo** (sobre WebGL2 o WebGPU) | No evaluado | Candidato para el **render final**, no para lo interactivo. **Hoy está fuera del alcance de V3**: `PLAN_MAESTRO_V3.md` excluye «render fotográfico / path tracing». Incluirlo exige que el usuario cambie ese alcance |

**Requisito previo común: F0.**
- El visor actual sale en espacio lineal sin recodificar. El arte se ve oscurecido: `#06d6a0` se muestra como (0, 171, 90) [medido en CEP].
- Las texturas de cartón se cargan en `LinearEncoding` a propósito para compensarlo.
- Sin una **línea base cromática** aprobada no se puede validar ningún render de calidad.

**Three.js:** no actualizar r132 en CEP por defecto [usuario]. Studio podría usar un three moderno por su cuenta, pero habría dos versiones que mantener [reconstrucción].

## E. Materiales y acabados

**Lo que ya existe:**
- 9 materiales con texturas propias del usuario: Paperboard 320/425/520/620 µm y Corrugated F/E/B/C/A;
- el canto de flauta y la orientación del canal;
- unos 656 KB en `ui/materiales/`.

| Línea | Propuesta | Grado |
|---|---|---|
| **Biblioteca de texturas propias** | Ampliar la biblioteca con texturas desarrolladas o fotografiadas internamente, con su generador y manifiesto, como `tools/materiales/` | [usuario: preferencia por técnicas propias] |
| **Microestructura procedural del papel** | Fibras, formación y grano de papel generados por shader | [usuario]. **Holospot (PaperMaps, `paper.glsl`) es solo referencia técnica**, no una dependencia aprobada [usuario]. Es MIT: copiar código exigiría conservar su aviso |
| **Capas `EMBOSS` y `DEBOSS` en Illustrator** | Capas con nombre fijo cuyas formas definen las zonas en relieve y en bajorrelieve, en el mismo marco que el arte Front/Back | [usuario] |
| **Muestras nombradas para acabados** | Muestras de color con prefijo `TS_` que asignan un acabado a las formas que las usan. **Son independientes de la geometría:** un acabado no cambia el relieve | [usuario]. Los nombres concretos (p. ej. `TS_FOIL_ORO`) son ejemplos sin decidir |
| **Foil** | Oro, plata, color e iridiscente | [usuario]. La investigación Holospot midió que su física de foil es portable a r132 |
| **Barnices** | Barniz brillo o mate, y selectivo | [usuario] |
| **Acabados holográficos** | Holográfico, sparkle, prismático | [usuario] |
| **Superficies naturales** | Kraft, papeles verjurados, de algodón y con textura | [usuario] |
| **Emboss y deboss como geometría física en el GLB** | El relieve debe **existir como geometría** en el modelo exportado, no solo como efecto de luz | [usuario] |

**Sobre el relieve geométrico** [reconstrucción]:
- **Técnicas a comparar:**
  - subdividir la cara en la zona de la máscara y desplazar sus vértices según un mapa de alturas;
  - o generar la geometría desde los contornos vectoriales, con perfil, chaflán y altura en mm.
- **Implicaciones a medir:**
  - número de triángulos;
  - interacción con pliegues, huecos y espesor;
  - triangulación (KI-40, uniones en T, en r132/earcut);
  - tamaño del GLB, que ya es de 1,5–2,5 MB con texturas.

**Límite de glTF:** glTF estándar no puede describir un acabado holográfico **dinámico**. Solo admite aproximaciones: `KHR_materials_iridescence`, metálico por máscara o un mapa de normales horneado. La geometría del relieve sí se exporta tal cual [medido en la investigación: Holospot no exporta glTF].

## F. Fases y esfuerzo

**Estimación histórica preliminar: 630–1.215 horas** para la combinación «reestructuración amplia + Studio + acabados + GLB geométrico» [usuario].
- **No está aprobada y no es una cotización.**
- Antes de comprometer alcance o presupuesto **hace falta una auditoría técnica** (B3.0).
- No se reparte por fases porque ese reparto no existe en ninguna fuente.

**Fases B3.0–B3.8.** La definición original de cada fase no llegó al repositorio. El desglose siguiente es una **[reconstrucción]** para que el usuario lo confirme, lo corrija o lo sustituya:

| Fase | Contenido propuesto | Puerta de salida |
|---|---|---|
| **B3.0** | Auditoría técnica y decisiones previas: F0, elección de arquitectura (C.2), puente (C.3), alcance de render (D) y confirmación de este desglose. Pruebas de concepto aisladas solo si se autorizan | Decisiones del usuario y estimación revisada |
| **B3.1** | Contrato de datos versionado (escena, plegado, arte, materiales, acabados) y transporte CEP ↔ Studio | Contrato documentado y probado en banco |
| **B3.2** | Studio base: aplicación, visor central, cámara, fondo configurable; en solo lectura | Studio muestra el mismo modelo que el panel |
| **B3.3** | Plegado contextual (selección sin manejadores permanentes, modo plegado) y su sincronización | Ángulos coherentes entre panel y Studio |
| **B3.4** | Materiales: biblioteca propia y microestructura procedural del papel | Materiales validados frente a la línea base cromática |
| **B3.5** | Acabados desde muestras `TS_*`: foil, barnices, holográficos y superficies naturales | Acabados correctos dentro de su máscara y en ninguna otra parte |
| **B3.6** | Emboss y deboss geométrico desde las capas `EMBOSS`/`DEBOSS`, y su exportación GLB | GLB con relieve real; sin relieve, GLB idéntico |
| **B3.7** | Iluminación de estudio, cámaras, render final (con path tracing solo si se cambia el alcance) y exportación de imágenes | Imágenes finales aprobadas por el usuario |
| **B3.8** | Validación integral (banco y CEP real), rendimiento, documentación y preparación de firma y distribución | Candidato de B3 con informe |

## G. Riesgos y decisiones pendientes

### G.1 Riesgos

| Riesgo | Detalle |
|---|---|
| **Chromium 99 (CEP 12)** | Sin WebGPU; APIs de JavaScript limitadas (lista en `tests/lib/chromium99.mjs`); el ANGLE de esta versión no se probó con shaders grandes |
| **Three.js r132** | Sin la API moderna de espacio de color (`colorSpace`), ni `FramebufferTexture`, ni `compileAsync`. Migrarlo es un proyecto propio con riesgo muy alto sobre los goldens |
| **Compatibilidad con Illustrator** | Validado en Illustrator 30.8.2 y 31.0.0, solo en macOS y en una sola máquina (Apple M1 Max). La evolución de la plataforma de extensiones de Adobe (CEP frente a UXP) debe vigilarse [hipótesis] |
| **F0 (gestión de color)** | Bloquea cualquier validación visual de calidad. Corregirla cambia el aspecto del panel, sus capturas y sus comparaciones |
| **Sincronización** | Documento cambiado con Studio abierto; versiones del contrato; conflictos si Studio también edita |
| **Estabilidad geométrica** | Motor legacy predeterminado con defectos conocidos (KI-22, KI-41); motor experimental con KI-40. El relieve geométrico añade triangulaciones nuevas |
| **Rendimiento** | Unos 30 FPS en CEF (KI-11); shaders de acabado de 1.700–3.400 líneas sin medir con valores reales; GLB más pesados |
| **Exportación** | Goldens GLB byte a byte; límites de glTF para acabados dinámicos; compatibilidad con visores externos (la diferencia de color D8-5 ya existe) |
| **Propiedad intelectual de los recursos** | Texturas propias del usuario; Holospot MIT (aviso obligatorio si se copia código); licencias de entornos HDR, fuentes y modelos de terceros; confidencialidad del arte de clientes. **El repositorio es público** por decisión del usuario, así que esta propuesta también es pública |
| **Firma y distribución** | El paquete actual no está firmado y solo carga en modo debug. Studio añadiría su propia distribución |

### G.2 Decisiones pendientes del usuario

| # | Decisión |
|---|---|
| D-B3-1 | Si se inicia B3, y con qué presupuesto de B3.0 |
| D-B3-2 | Alternativa de arquitectura: Studio adicional o núcleo compartido (C.2) |
| D-B3-3 | Puente: archivos, servidor local o página servida (C.3) |
| D-B3-4 | Tratamiento de F0 y línea base cromática |
| D-B3-5 | Alcance de render: solo interactivo, o también final con path tracing (exige cambiar el `PLAN_MAESTRO_V3.md`) |
| D-B3-6 | Si Studio solo visualiza o también edita |
| D-B3-7 | Convención de capas `EMBOSS`/`DEBOSS` y de muestras `TS_*` |
| D-B3-8 | Confirmación o sustitución del desglose B3.0–B3.8 |
| D-B3-9 | Si se aporta el documento de visión original, que sustituye a esta reconstrucción |

## H. Qué NO se ha hecho

**No se ha iniciado B3.** No hay:
- código, prototipo, rama de implementación ni puente;
- dependencias nuevas;
- cambios de renderizador, de three.js, del motor geométrico, del GLB ni del RC.

El producto vigente es el RC `3.0.1-rc.1` ([`../release/TESSERACT_V3_RC_3.0.1-rc.1.md`](../release/TESSERACT_V3_RC_3.0.1-rc.1.md)).
