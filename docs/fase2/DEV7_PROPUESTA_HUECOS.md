# Propuesta técnica de `3.0.1-dev.7`: huecos y ventanas (KI-05 y KI-06)

**Fecha:** 2026-11-09 · **Estado:** **propuesta, sin autorizar ni implementar.**
**Base:** el diagnóstico H0 (`docs/fase2/H0_HUECOS_INFORME.md`) y la `dev.6` en banco.

**Reservado:** todo lo que sigue requiere decisiones que el usuario se reservó el 2026-11-09:
- contrato `PanelModel v1`
- motor predeterminado
- política de base
- KI-05 y KI-06 en el producto
- creación de `dev.7`

## 1. Objetivo

Que el modelo 3D, el arte y el GLB muestren los huecos reales del troquel sin cambiar el plegado, la base ni el GLB de los modelos sin huecos.

**Fuera de alcance de `dev.7`:**
- curvas (KI-07)
- paneles pequeños (KI-19)
- política de base por área neta
- promoción del motor experimental, salvo que se decida en D7-1

## 2. Decisiones que necesito antes de empezar

| # | Decisión | Opciones | Recomendación y motivo |
|---|---|---|---|
| D7-1 | ¿Qué motor aporta los anillos? | (a) Solo el experimental, en modo activo o como predeterminado tras la puerta 2B. (b) Además, una asignación de huecos para el legacy | **(a).** El legacy pierde paneles (KI-05), suelda huecos cercanos al borde (KI-33) e ignora los cortes abiertos; parchearlo da dos verdades geométricas distintas. Con (a), en el legacy KI-06 sigue igual |
| D7-2 | ¿Cómo viajan los anillos? | (a) `PanelModel v1.1`: campo opcional `holes` por panel, retrocompatible. (b) Que la escena lea `f2a2` directamente | **(a).** Un contrato explícito y probado; sin `holes` todo sigue como en v1 byte a byte. (b) acopla la escena a un detalle interno del experimental |
| D7-3 | Interpretación de cada tipo | La de H0 §3: se restan `hueco`, `crease` y `mixto` ocupados; uno incoherente no se resta y se diagnostica | **Aprobarla tal cual.** Solo `hueco` es perforación |
| D7-4 | Etiqueta del panel con una ventana | Centroide, como hoy, o punto interior (polo de inaccesibilidad) | **Punto interior,** solo cuando el centroide cae en un hueco; los demás paneles no se mueven |
| D7-5 | Base por defecto | Bruta, como hoy, o neta (DP-6) | **Bruta.** No cambia el árbol ni la pose de ningún modelo |

## 3. Diseño

1. **Contrato.**
   - `panels[i].holes?: Array<{ tipo: 'hueco'|'crease'|'mixto', vertices: Point[] (CW) }>`, en las mismas coordenadas que `vertices`.
   - Solo se incluyen los anillos que pasen la regla D7-3.
   - `area` sigue siendo bruta; el área neta va aparte, solo para diagnóstico.
   - Lo rellena el motor experimental desde `f2a2`; el legacy no lo rellena.
2. **Escena** (`src/scene/panel-meshes.js`). `shapeFromVerts` recibe los anillos y los añade a `Shape.holes`. `ExtrudeGeometry` no cambia de parámetros; `EdgesGeometry` dibuja también los bordes de los huecos.
3. **Arte** (`src/scene/artwork.js`). `addArtworkOverlay` usa la misma forma con huecos; `applyArtUVs` no cambia.
4. **Etiquetas.** Anclaje en un punto interior si el centroide cae en un hueco (D7-4).
5. **GLB** (`src/export`). No cambia: exporta la geometría de la escena. H0 lo comprobó: 0 errores y 0 degenerados.
6. **Versión.** `3.0.1-dev.7`, con sus propias huellas `producto-` y `dist-`; las de `dev.6` se conservan.

## 4. Orden técnico

| Paso | Contenido | Toca | Tamaño |
|---|---|---|---|
| 7.0 | Pruebas en rojo: área de la malla igual al área neta, cobertura del arte, χ, normales y GLB, con los 12 casos de H0 como fixtures de producto | `tests/` | M |
| 7.1 | Contrato v1.1 y pruebas de contrato: sin `holes` el resultado es idéntico a v1; con `holes`, solo anillos coherentes | `experimental/integracion`, `experimental/plegado` (solo exposición; el núcleo no cambia) | M |
| 7.2 | Escena y arte con huecos; etiqueta en un punto interior | `src/scene/` (D-0) | M |
| 7.3 | Banco con ratón real: el fondo se ve a través del hueco con Blanco, Kraft y Gris; selección; plegado a 0°, 60° y 90° | `tests/producto/` | M |
| 7.4 | GLB: N0-A y los demás modelos sin huecos idénticos byte a byte; N0-B con la perforación y 0 errores; huella nueva | `tests/` | S |
| 7.5 | Validación CEP real con N0-A, N0-B y un troquel con ventana centrada (KI-05), siguiendo el procedimiento de `dev.6` | Instalación temporal autorizada | M |

**Dependencias:**
- 7.1 requiere D7-1, D7-2 y D7-3.
- 7.2 requiere 7.1 y D7-4.
- 7.3 y 7.4 requieren 7.2.
- 7.5 requiere 7.3 y 7.4 y una autorización de instalación.
- Si D7-1 es (a), los huecos solo se ven con el motor experimental, así que la utilidad real depende de activarlo, que es otra decisión.

## 5. Riesgos

| Riesgo | Mitigación |
|---|---|
| Triangulación de huecos casi tangentes al borde | H0 cubrió 0,3 y 0,6 mm; en 7.0 se añaden 0,05 mm y vértices casi duplicados. Si falla la triangulación, ese anillo no se resta y se diagnostica |
| Z-fighting entre el arte y las paredes del hueco | El arte va a +0,08 mm, como hoy; comprobación visual en banco y en CEP |
| Cambio involuntario del GLB en modelos sin huecos | Huella byte a byte de `cd799b59…` y de las referencias históricas en cada ejecución |
| Rendimiento con muchos huecos | Medir triángulos y tiempo de construcción con 50 huecos en 7.0 |
| Diferencias entre motores | Las pruebas de contrato fijan que el legacy no cambia; el diagnóstico de motor sigue en la sección Diagnóstico |
| Expectativa del usuario si el legacy sigue sin huecos | Mensaje en Diagnóstico que lo explique, si se elige D7-1 (a) |

## 6. Pruebas de aceptación

- **Huecos:** los 12 casos de H0 con malla, arte y GLB correctos, más el plegado a 0°, 60° y 90° sin huecos deformados ni paredes invertidas.
- **Sin cambios donde no hay huecos:** N0-A y el resto de modelos sin anillos dan un GLB idéntico byte a byte.
- **Regresiones:**
  - producto, experimental e histórica, sin tocar los goldens históricos
  - KI-05 y KI-06 **preservados** en la batería histórica y corregidos en la línea de producto, como se hizo con KI-37
- **CEP real:** la perforación de N0-B se ve, la ventana centrada se conserva y el GLB de N0-B sale con 0 errores.
