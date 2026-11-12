# dev.7: cierre

**Fecha:** 2026-11-11 · **Decisión del usuario:** **dev.7 CERRADA Y APROBADA CON RESERVAS DOCUMENTADAS.**

**Base de la decisión:**
- Validación en Illustrator CEP real ([`DEV7_VALIDACION_CEP.md`](DEV7_VALIDACION_CEP.md)).
- Resolución de F2 y F3 ([`DEV7_RESOLUCION_F2_F3.md`](DEV7_RESOLUCION_F2_F3.md)).
- Aprobación visual del usuario de B2 y D1.
- Aceptación del criterio de equivalencia geométrica multiplataforma para F2.
- El RC `b36f3d89…` quedó restaurado y confirmado en memoria.

## 1. Decisiones del usuario (2026-11-11)

| Punto | Decisión |
|---|---|
| B2: posición y legibilidad de la etiqueta en N0-H | **Aprobado visualmente** |
| D1: artwork y perforación en N0-B | **Aprobado visualmente** |
| F2: criterio de equivalencia geométrica multiplataforma (`tools/a4/glb-equivalencia.mjs`) | **Aceptado.** Se conserva el resultado histórico de la comparación binaria: **FALLA** (`a41b81d2…` ≠ `e873a319…`). Con el criterio geométrico: **EQUIVALENTE** |
| dev.7 | **Cerrada, aprobada con reservas** |

## 2. Lo que se conserva

| Elemento | Valor |
|---|---|
| Versión | `3.0.1-dev.7`, candidata congelada en `f130fc8`. Código: `9a19bcb` (adaptador), `ba30f91` y `fc9c742` (escena) |
| Bundle validado | `main.js` `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b` (`tests/golden/producto-3.0.1-dev.7.SHA256SUMS`, congelada). Build normal `a60a37d8…` |
| Validación CEP real | Informe `DEV7_VALIDACION_CEP.md` (`65db6d5`); evidencia anonimizada en `docs/fase2/evidencia/dev7-cep/` (`3790540`) |
| Resolución F2/F3 | Informe `DEV7_RESOLUCION_F2_F3.md` (`317a411`); herramientas y pruebas (`8b0fa93`); evidencia (`61433e9`) |
| Referencias GLB de CEP | N0-H plano `529c2659…`, N0-B plano con arte `86df2431…`, N0-B a 60° con arte `d40a52b5…`, N0-A sombra `cd799b59…` (byte a byte) y N0-A activo `a41b81d2…` (equivalente geométrico de `e873a319…`). Todas en `evidencia/dev7-cep/glb/SHA256SUMS` |
| Criterios de comparación GLB | **Binario** (byte a byte) para el mismo entorno; **geométrico multiplataforma** para entornos JavaScript distintos. El geométrico es un criterio aparte: no sustituye al binario ni reescribe resultados anteriores |
| Instalación | RC `3.0.0-rc.1` en el slot experimental; **dev.7 no instalada**. El plugin original y `TesserArt_Validator` no cambiaron |
| Motor predeterminado | **Legacy.** El experimental **no** está promovido |

**Reglas de congelación:**
- No se modifican el código de dev.7, su huella, su evidencia ni sus informes. Solo se admiten notas de cierre o erratas, añadidas sin reescribir.
- Cualquier cambio de producto posterior lleva una versión nueva (`3.0.1-dev.8` o posterior) con su propia huella.

## 3. Reservas documentadas

No son bloqueos de dev.7. Se mantienen abiertas.

| # | Reserva | Estado |
|---|---|---|
| R7-1 | **F2 binario: FALLA** entre CEP (Chromium 99) y el banco: 60 componentes de `mesh_6.NORMAL` difieren 1 ulp. Equivalencia geométrica aceptada | Causa **no demostrada** (hipótesis: precisión numérica entre entornos). Las comparaciones entre entornos usan el criterio geométrico |
| R7-2 | **KI-40**: uniones en T de earcut en caras planas (6 en la caja botánica, ya presentes en el RC) | Sin corregir. **Bloquea la promoción del experimental**, no dev.7. Dimension y Khronos sin verificar |
| R7-3 | **Base por defecto con empates nominales de área bruta** (O-1): determinista, pero el resultado depende de los últimos bits de las coordenadas extraídas (P1 en banco, P0 en CEP real con N0-H y N0-B) | Política (área bruta) sin cambios. Hipótesis float32 para Illustrator, no demostrada. Queda pendiente decidir si un empate nominal debe resolverse con tolerancia |
| R7-4 | **Legacy** (motor predeterminado): KI-05, KI-06 y KI-41; 4 puentes de bisagra con un carril fuera del material (0,16 y 0,41 mm) en la caja botánica | Preexistentes, sin corregir |
| R7-5 | **Instrumento:** la exportación GLB por la automatización del diálogo nativo es frágil (cancelaciones, espacio inicial en el nombre). `glb-huecos.mjs` no sirve para modelos plegados (F3) | Usar `glb --manual` y `glb-clasificar.mjs` |
| R7-6 | **Límites de medida:** GPU en CEP sin medir (R-a de dev.6); «mensaje bajo las herramientas» no verificado a 799 px de alto (O-4) | Sin cambios |

**Reservas de dev.6:** R-c (material con artwork en CEP) queda **cubierta** por D1 y D2 con N0-B. R-a sigue abierta. R-b no se ha ejercitado de nuevo.

## 4. Siguiente

Nada autorizado. **No se ha autorizado:**
- promover el motor experimental;
- corregir KI-40 ni KI-41;
- cambiar la política de base;
- B4–B6 ni las etapas D a G;
- ninguna versión nueva de producto ni ninguna validación CEP adicional.
