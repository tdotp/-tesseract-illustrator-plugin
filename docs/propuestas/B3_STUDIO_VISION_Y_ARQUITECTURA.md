# B3 — Tesseract Studio: visión y arquitectura

**Estado: PROPUESTA · NO APROBADO PARA IMPLEMENTACIÓN.** Empezar B3 exige una instrucción posterior y explícita del usuario. Este documento no autoriza código, prototipos, dependencias ni cambios de arquitectura.
**Fecha:** 2026-11-19.
**Origen:** síntesis del §6 («Proyecto B3 — solamente visión») del handoff que redactó el usuario ese día ([`../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](../HANDOFF_TESSERACT_V3_NUEVO_CHAT.md)). El documento de visión original no llegó al repositorio. **Si el usuario lo aporta, sustituye a esta síntesis.**

## 1. Visión

**Tesseract Studio** es una vista amplia en el navegador que se abre con un botón **«Abrir Studio»** desde el panel CEP de Illustrator. Lo que busca:
- **Interfaz** muy limpia y de aire futurista, con fondo configurable.
- **Selección contextual**, sin manejadores permanentes en pantalla.
- **Pliegues y acabados en vivo.**
- **Render visual de alta calidad.**
- **Exportar relieves** (emboss/deboss) **como geometría real en el GLB**, no solo como textura.

## 2. Por qué

- El panel CEP actual mide unos **601 × 701 px**, y eso limita la experiencia de uso.
- Illustrator sigue siendo el único editor vectorial (restricción vigente de V3). Studio sería una vista de trabajo y presentación, no un editor alternativo.

## 3. Arquitectura en estudio (nada decidido)

| Tema | Línea de estudio |
|---|---|
| Puente | Puente local entre Illustrator/CEP y el navegador, con datos versionados y sincronización |
| Render | Estudiar **WebGL2** primero; comparar **WebGPU** solo si hay evidencia de ventaja. **No** actualizar three.js r132 en CEP por defecto |
| Materiales y acabados | Holospot es **referencia de estudio** (papel, foil, shaders), **no** una dependencia aprobada. Preferencia por texturas y técnicas propias |
| Datos en Illustrator | Capas propuestas `EMBOSS` / `DEBOSS` y muestras nombradas `TS_*` para acabados, separadas del relieve |
| Alcance | Comparar una arquitectura **aditiva** (Studio junto al panel actual) con una **reestructuración profunda** |

## 4. Esfuerzo

Estimación histórica de unas **630–1215 h** para una reestructuración amplia con Studio, acabados y GLB geométrico. **No está aprobada ni es una cotización.**

## 5. Dependencias y riesgos conocidos al 2026-11-19

- **F0 (gestión de color del visor)** sigue abierta. Cualquier render de alta calidad depende de resolverla antes, con una línea base cromática aprobada.
- **KI-40** (uniones en T del motor experimental). El motor predeterminado sigue siendo el legacy.
- La escala de periodos de flauta del corrugado es aproximada entre tipos. Su fidelidad física se revisará solo en una fase separada.
- El paquete CEP no está firmado y solo carga en modo debug. Firma y distribución son asuntos futuros.

## 6. Qué NO se ha hecho

No se ha iniciado B3: no hay código, prototipo, puente, dependencia nueva, ni cambio de renderizador, de three.js o de geometría. El producto vigente es el RC `3.0.1-rc.1` ([`../release/TESSERACT_V3_RC_3.0.1-rc.1.md`](../release/TESSERACT_V3_RC_3.0.1-rc.1.md)).
