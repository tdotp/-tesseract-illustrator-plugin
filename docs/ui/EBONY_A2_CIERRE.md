# Ebony A2: cierre definitivo

**Fecha:** 2026-11-09 · **Estado:** **COMPLETADA.** La validación de `3.0.1-dev.5` en CEP real está aprobada dentro del alcance probado (`EBONY_A2_DEV5_VALIDACION_CEP.md`).

**Decisión del usuario (2026-11-09):**
- No se repiten las pruebas de A2.
- No hay más modificaciones visuales.
- `3.0.1-dev.5` queda congelada como **baseline de interfaz validado**.

## 1. Baseline congelado: `3.0.1-dev.5`

| Elemento | Valor |
|---|---|
| Código | `046e082`, sobre `ui/` y la superposición del build. `src/`, `panel/` y la geometría no cambian |
| Pruebas | `56f9d70` (producto 132/132) y `25846a1` (conductor CEP) |
| Bundle | `main.js` `15b3606c8da875c8c2bbe097c7cb5f40bacf3bf64d972e3df1407d5c085dd522` |
| Huella del producto | `tests/golden/producto-3.0.1-dev.5.SHA256SUMS` (archivo `6eaa309f…`) |
| GLB de control | Sombra a 60° con N0-A, `cd799b59…`; igual byte a byte a los históricos |
| Validación real | Illustrator 30.8.2, CEP 12.1.1, Chromium 99, escala 1,25; ventanas flotantes de 501×701, 601×701 y 601×799 |
| Evidencia de banco | `docs/ui/evidencia/a2-dev5/` |
| Evidencia CEP real | `docs/ui/evidencia/a2-dev5-cep/` |
| Informes | `EBONY_A2_DEV5_INFORME.md` (consolidación) y `EBONY_A2_DEV5_VALIDACION_CEP.md` (validación) |

**Reglas de congelación:**
- No se modifican la huella `producto-3.0.1-dev.5.SHA256SUMS`, las evidencias de `a2-*` ni los informes de A2. Cualquier corrección posterior va en un documento nuevo.
- Todo cambio en `ui/`, en la superposición del build o en el bundle de producto exige una versión nueva (`3.0.1-dev.6` o posterior) con su propia huella. `dev.5` sigue siendo la referencia de comparación visual y de GLB.
- Para volver al baseline: `git checkout 86dc40f` y `node tools/build/build-experimental.mjs`. El `main.js` resultante debe dar `15b3606c…`.

## 2. Qué incluye A2

**Funciones:**
- carcasa Ebony con dos vistas y cuatro pestañas
- menú y mensaje global accesibles con ratón real (`dev.3`)
- visor con encuadre adaptativo, luces sin saturación, rejilla tenue y etiquetas de tamaño constante en pantalla (`dev.4` y `dev.5`)
- plegado general persistente fuera del inspector
- inspector jerarquizado
- exportación GLB con el diálogo nativo

**Commits de A2,** de `e246cee` a `86dc40f`, todos locales y sin push:
- `a6340a0`, `bdde54e`, `5728cc3`, `3425065`, `b8d6246`
- `022e587`, `40695a6`, `1aa4136`, `1bcabbc`
- `f650a79`, `da7ae1b`, `6cfbcde`, `6e1035b`, `9858008`
- `046e082`, `56f9d70`, `b37508e`, `25846a1`, `86dc40f`

## 3. Reservas abiertas que se trasladan

| Tema | Destino |
|---|---|
| KI-38: Escape no llega al panel en CEP | Sin captura de teclado mientras no se autorice |
| KI-39: el aviso global tapa la fila de herramientas del visor unos 5 s | Pendiente de UX |
| Mensaje breve que expira con su botón pulsado: cierra el menú | Registrado, sin corregir |
| Cambiar material o espesor reinicia pose y cámara | Etapa C |
| Shift+clic salta a Materiales | Etapa B |
| Estilos en línea de plegado y motor vencidos con `!important` | Etapas B y F |
| Signo del plegado general (+60°) frente al del pliegue seleccionado (−60°) | Requiere `src/`, autorización aparte |
| Etiquetas tras confirmar la base y etiqueta temporal al seleccionar pliegue | Requieren `src/`, autorización aparte |
| KI-05 y KI-06: huecos y ventanas | Línea de trabajo propia; diagnóstico preparado, sin implementar |
| PNG oculto (E), registro técnico (F), estados iniciales y de error (G) | Etapas posteriores |

## 4. Estado de la instalación al cerrar

| Elemento | Estado |
|---|---|
| Slot experimental | **RC `3.0.0-rc.1`**, `main.js` `b36f3d89…`, confirmado en memoria el 2026-11-09 |
| `dev.5` | No instalada |
| Plugin original y `TesserArt_Validator` | Sin cambios |
| Repositorio | Sin push, merge ni despliegue |

## 5. Siguiente

Las etapas B y C y la línea KI-05/KI-06 tienen diagnóstico y plan preparados, sin implementar. Ninguna se inicia sin autorización expresa.
