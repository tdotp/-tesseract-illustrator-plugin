# Ebony A2: visor e inspector de dev.4

**Fecha:** 2026-11-06 · **Versión:** `3.0.1-dev.4` · **Plan:** `EBONY_A2_PLAN_VISOR.md`, decisiones D-1 a D-4 aprobadas.
**Estado:** implementado y validado **solo en banco**. **No instalado en Illustrator.** A2 sigue sin aprobación visual.

## Resultado

**Medidas de banco:** troquel real de N0-A; 7 ángulos × 3 bases × 2 tamaños = 42 casos; misma herramienta antes y después.

| Criterio | dev.3 | dev.4 |
|---|---|---|
| Ocupación del visor entre el 55 % y el 85 % | 0/42 | 42/42 |
| Ocupación media del lado limitante | 0,42 | 0,76 |
| Sin recortes (proyección dentro de ±0,95) | 38/42 | 42/42 |
| Modelo libre de la fila de herramientas | 38/42 | 42/42 |
| Menos del 10 % de píxeles en blanco puro | 0/42 | 42/42 |
| Blanco puro medio | 84,7 % | 0,0 % |
| Suelo bajo el punto más bajo del modelo | 20/42 | 42/42 |
| Errores de consola | 0 | 0 |

La comparativa visual está en `docs/ui/evidencia/a2-dev4-visor/comparativa-antes-despues.png`; las medidas por caso, en `antes-dev3-medidas.json` y `despues-dev4-medidas.json`.

## Interfaces verificadas antes de tocar nada

Ninguna requiere cambios en `src/`.

| Interfaz | Uso | Por qué es estable |
|---|---|---|
| `Scene.onBeforeRender` | Un ajuste por fotograma | Gancho documentado de Three.js; en r132 lo invoca el renderizador del visor dentro de su único bucle (comprobado en `three.min.js`). La carcasa ya lo usaba en A2 |
| `S.orbitState` (`target`, `spherical`) y `S.camera3d` | Encuadre | Estado compartido del visor; el bucle del motor solo hace `lookAt` |
| Luces y `GridHelper` de la escena | Iluminación y suelo | Objetos ya creados por `init3D`; solo cambian intensidad, posición, escala y color |
| `S.panelLabelSprites` | Etiquetas | Lista que el motor mantiene; solo se cambia `visible` |
| Exportador GLB (`src/export/glb-scene.js`) | — | Solo recorre mallas: luces, rejilla, niebla y etiquetas no se exportan, y no se toca ningún material |

No se envuelve ninguna función del motor ni hay un segundo bucle de render. `src/`, `panel/` y `experimental/` no cambian.

## Qué cambió

### Visor (`ui/scripts/visor.js`, nuevo)

| Aspecto | Implementación |
|---|---|
| Encuadre adaptativo | Calcula objetivo y distancia con los vértices reales de las mallas que exporta el GLB (paneles y bisagras), su transformación del fotograma y el FOV vertical y horizontal. El modelo queda dentro del 82 % del visor y por debajo de la fila de herramientas |
| Cuándo se reencuadra | Al plegar, al cambiar de base y al redimensionar, mientras el modo automático esté activo. El cálculo solo se repite cuando cambia una firma barata del modelo (ángulos, base, paneles, espesor) |
| Sin saltos | Al plegar o redimensionar, la cámara recorre un 35 % del camino por fotograma; con arrastre real del deslizador, el peor salto fue de 25 % por fotograma como máximo y el modelo no sale del visor |
| Cámara del usuario | Si el usuario orbita, hace zoom o desplaza, el automático se suspende y plegar ya no mueve la cámara. «Encuadrar» lo reactiva al instante, conservando la orientación |
| Reencuadres del motor | Al construir o cambiar base, material o espesor, el motor reinicia la órbita; el visor restablece la orientación que tenía el usuario y vuelve al automático |
| Iluminación | Mismas 3 luces con otra intensidad: ambiental 0,18, hemisférica 0,34 (suelo Ebony) y direccional 0,5, situada alta. Materiales sin cambios |
| Suelo y rejilla | La rejilla existente se coloca 0,3 mm bajo el punto más bajo del modelo, también con pliegues negativos, y se escala a 8 veces su mayor dimensión con un tono Ebony tenue. Una niebla `#151414` la difumina desde detrás del punto más lejano del modelo: no hay horizonte y el modelo nunca queda en la niebla |
| Etiquetas | Ocultas por defecto. El interruptor nuevo junto a «Encuadrar» las muestra u oculta, y al elegir una base se ve solo su etiqueta durante 2 s. La selección usa las mallas, no las etiquetas |

### Inspector (`ui/index.html`, `ui/app.css`, `ui/scripts/shell.js`)

- **Plegado general:** es la única barra en crimson.
- **Pliegue individual:** barra neutra con el rótulo «Pliegue seleccionado» y su etiqueta y valor explícitos. Las filas de «Pliegues individuales» también son neutras, incluido su marcador de selección.
- **Relleno:** parte de 0°, así que a 0° no hay relleno.
- **Registro técnico:** ya no tiene un scroll propio dentro del inspector; solo queda el del inspector.

**Archivos modificados:** `ui/scripts/visor.js` (nuevo), `ui/scripts/shell.js`, `ui/index.html`, `ui/app.css` y la versión en `tools/build/build-experimental.mjs`.

## Ajustes que dependen de `src/`

No se ejecutaron. Requieren una autorización específica:

| Ajuste | Por qué no basta `ui/` |
|---|---|
| El interruptor muestra **todas** las etiquetas | Tras confirmar una base, el motor solo crea la etiqueta de esa base (`src/fold/folding.js`); el interruptor muestra todas las que existen. Crearlas desde `ui/` duplicaría código del motor |
| Etiqueta temporal al seleccionar un **pliegue** | Los pliegues no tienen etiqueta en el motor; se sigue marcando con la línea resaltada |
| Convención de signo (D-3) | La barra general marca «+60°» y el pliegue «−60°» con el mismo plegado; unificarlo toca `src/ui/fold-controls.js` o `src/fold/angles.js`. Por ahora los rótulos la hacen explícita |

## Pruebas

Todas son **de banco**: Chrome headless con el puente CEP simulado y ratón real por CDP. **No hay pruebas CEP de dev.4.**

| Prueba (`tests/producto/ebony-visor.test.mjs`) | Resultado |
|---|---|
| Encuadre, luz y suelo en los 42 casos | Pasa |
| Arrastre real del plegado general, sin saltos ni salida del visor | Pasa |
| Órbita y zoom manual, plegado sin mover la cámara, recuperación con «Encuadrar» | Pasa |
| Cambio de material (conserva orientación), cambio de pestaña (no toca la cámara), redimensionado | Pasa |
| Etiquetas: ocultas, interruptor, base 2 s, Shift+clic y Alt+clic con 0 errores de selección | Pasa |
| GLB sombra plano y 60°, idénticos a las referencias (`ffafe55f…`, `cd799b59…`), con etiquetas y cámara movida | Pasa |
| Inspector: crimson solo general, neutro con rótulo, 0° sin relleno, sin scrolls anidados, todo alcanzable a 501×701 y 601×799 | Pasa |
| **Total** | **7/7** |

**Pruebas existentes ajustadas:** solo la expresión de `ebony-carcasa` que admite degradados, ahora el relleno plano desde 0°, y la versión `dev.4` en `d0`. La huella de `dev.3` se conserva.

## Regresiones

El RC está instalado.

| Batería | Resultado | Línea base con RC |
|---|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida | Igual |
| Navegador | 148/148 | Igual |
| Producto | 129/129 (122 + 7 nuevas) | 122/122 |
| Experimental | 464 pasan, 1 falla | Igual |
| Histórica, Node | 659 pasan, 3 fallan, 1 omitida | Igual |
| Histórica, navegador | 148/148 | Igual |

Los 4 fallos distintos son los de aislamiento que exigen el slot vacío (E1); son los mismos de siempre con el RC instalado.

## Observaciones

- **El aviso global tapa la fila de herramientas del visor** («Ayuda», «Etiquetas», «Encuadrar») mientras se ve, unos 5 s, por ejemplo tras Shift+clic. Ya ocurría en `dev.2` y `dev.3`. Registrado como pendiente de UX (**KI-39**), sin cambios por ahora.
- **Etiquetas con el interruptor encendido:** se ven más grandes que en `dev.3` y se solapan, porque miden 34 × 12,75 mm en la escena y la cámara ahora está más cerca. Su generación queda sin cambios por decisión del 2026-11-06.
- **La etiqueta de la base** aparece 2 s también cuando la base cambia desde el selector, no solo con Shift+clic. Es el mismo criterio: la base acaba de elegirse.
- **Huecos del modelo (KI-05, KI-06):** sin cambios, fuera de alcance.

## Commits locales

Sin push. El RC instalado, el plugin original y `TesserArt_Validator` no se tocaron.

| Commit | Contenido |
|---|---|
| `da7ae1b` | Código: visor e inspector |
| `6cfbcde` | Pruebas, herramienta de medida y huella `dev.4` |
| Este commit | Documentación y evidencia de banco |

## Pendiente

- Validación de `dev.4` en Illustrator real, con nueva autorización.
- Tu revisión visual de la composición.
- Decidir si se autoriza tocar `src/` para las etiquetas y la convención de signo.

## Capturas de revisión

Están en `docs/ui/evidencia/a2-dev4-visor/materiales/`. Son **de banco**, a la escala de CEP (1,25), en 501×701 y 601×799, con resolución original de 626×876 y 751×999 px.

| Archivo | Contenido |
|---|---|
| `*-white-60`, `*-kraft-60`, `*-gray-60` | Tres materiales con el plegado general a 60°, en la pestaña Materiales |
| `*-white-90`, `*-kraft-90`, `*-gray-90` | Lo mismo a 90° |
| `*-white-60-etiquetas` | Blanco a 60° con todas las etiquetas visibles, en la pestaña Plegado |

Se generan con `tests/tools/ebony-capturas-materiales.mjs`.

