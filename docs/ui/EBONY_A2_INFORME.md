# Ebony UI: entrega A0-A2

**Estado:** **A2 COMPLETADA el 2026-11-09** (`EBONY_A2_CIERRE.md`); baseline congelado en `3.0.1-dev.5`. B-G no iniciadas. Sin push.

**Estado original de esta entrega:** carcasa integrada en commits locales, detenida para validación visual. B-G no iniciadas. Sin push ni instalación.
**Base:** `e246cee`. **Versión de producto:** `3.0.1-dev.2`. **Etiqueta visual:** Ebony UI Integration Kit.

## Qué cambió

| Ruta | Cambio |
|---|---|
| `ui/index.html`, `ui/tokens.css`, `ui/app.css` | Nueva capa de presentación del bundle de producto |
| `ui/scripts/shell.js` | Navegación, menú, hoja de exportación, barra de plegado, canal de mensajes y reflejo de nodos reales |
| `ui/scripts/mensajes.js` | Traducción pura de los mensajes internos a español, con severidad |
| `ui/scripts/controller-ebony.js` | Envuelve a `experimental/integracion/controller-cep.js` e instala la carcasa |
| `tools/build/build-experimental.mjs` | Superpone `ui/`; versión; `./ui/controller.js` apunta a la envoltura Ebony |
| `tools/build/build-rc.mjs` | Incluye `ui/` al construir desde commits que ya la tienen; el RC cerrado no cambia |
| `experimental/integracion/interfaz-cep.js` | El aviso nombra «Continuar a 3D» |
| `tests/producto/ebony-carcasa.test.mjs` | 17 pruebas nuevas |
| `tests/tools/ebony-capturas.mjs` | Capturas y hoja comparativa |
| `tests/golden/producto-3.0.1-dev.2.SHA256SUMS` | Huella nueva; la de `dev.1` se conserva |

**Sin cambios:** `panel/`, `src/`, `reference/`, goldens históricos, plugin original, `TesserArt_Validator` y el RC instalado.

## Diferencias legítimas en las pruebas

| Prueba | Diferencia | Motivo |
|---|---|---|
| `f2a3-bundle` | La sustitución del controlador apunta a la envoltura Ebony; los estáticos del producto son los normales más `ui/`, sin los que dejan de usarse | Capa `ui/` |
| `f2a3-interfaz` | La barra de motor está en Diagnóstico; el aviso dice «Continuar a 3D» | Diseño aprobado e idioma |
| `f2a3-navegador` | En producto, tras guardar queda `GLB saved: …`; en el bundle normal sigue el mensaje genérico. GLB, log, modelo y árbol siguen idénticos | KI-25 no debe afirmar éxito sin confirmación |
| `f2a3-instalador` | La prueba de manipulación usa `app.css` | `style.css` ya no viaja en el producto |
| `f2a3-rc` | Considera `ui/` para decidir si el árbol coincide con HEAD | Capa `ui/` |
| `d0` | Identidad `3.0.1-dev.2` y su huella | Nueva versión del bundle |

## Pruebas

Las líneas base y final se ejecutaron en esta máquina con el RC experimental instalado. Por eso fallan las comprobaciones que exigen que no haya ninguna copia instalada; esos fallos ya estaban en la línea base.

| Batería | Línea base `e246cee` | Tras A2 |
|---|---|---|
| Producto (`tests/run-all.sh`): Node | 660 de 664; 3 fallos y 1 omitida | 660 de 664; los mismos 3 fallos y 1 omitida |
| Producto: navegador | 148 de 148 | 148 de 148 |
| Producto: `tests/producto` | 91 de 91 | 108 de 108 (91 + 17 nuevas) |
| Experimental | 464 de 465; 1 fallo | 464 de 465; el mismo fallo |
| Histórica (`dist-a9` desde su commit) | No ejecutada antes de A2 | Node 659 de 663, con los mismos 3 fallos y 1 omitida; navegador 148 de 148 |

Los fallos comunes son el aislamiento estricto y el instalador en seco, porque `tesseract-v3-experimental` está instalado.

## Composición medida (Chrome headless)

| Ventana | Visor | Porcentaje | Scroll horizontal |
|---|---:|---:|---|
| 400×560 | 280 px | 50 % | No |
| 480×640 | 320 px | 50 % | No |
| 501×701 | 355 px | 51 % | No |
| 601×799 | 413 px | 52 % | No |

El visor no se mueve al cambiar de sección ni al desplegar los pliegues.

**Capturas:** `docs/ui/evidencia/a2-capturas/`, con `comparativa-kit-vs-integracion-480x640.png`.

## Límites de esta entrega

- **No validada en CEP real.** Las capturas y medidas salen de Chrome headless con puente simulado y un troquel real extraído de Illustrator.
- En este equipo el panel real solo alcanza de 501×701 a 601×799, y 400×560 y 480×640 no se pueden ver aquí en CEP.
- Sigue pendiente la validación manual de Shift+clic, Alt+clic y el diálogo nativo con la nueva carcasa.

## Para la validación visual

Diferencias respecto del kit, introducidas por tus decisiones o por funcionalidad real:

1. **Alturas:** barra de plegado de 34 px, pestañas de 44 px, pie de 48 px e inspector de 104, 130 o 170 px según la ventana.
2. **Muestras de material:** usan los colores reales de los presets, no los del kit.
3. **Hoja de exportación:** solo GLB, porque PNG sigue protegido.
4. **Artwork:** miniaturas reales o hueco neutro; en ventanas bajas las filas son de una línea.
5. **Texto de 12 px como mínimo**, donde el kit usa 10 y 11 px.
6. **Token añadido `--fold-line-model`:** gris neutro para que los pliegues se vean sobre cartón claro.
7. **Sin mensaje flotante en la extracción correcta:** lo dice la propia vista de Importación.

## Pendiente para B-G, sin iniciar

| Tema | Etapa |
|---|---|
| Cambiar material o espesor sigue reiniciando pose y cámara | C |
| Shift+clic sigue saltando a Materiales | B |
| Estilos en línea de plegado y motor, hoy vencidos con `!important` | B, F |
| Paneles blancos muy iluminados y etiquetas P0…Pn grandes | Requiere decisión visual |
| PNG oculto | E |
| Registro técnico en inglés, identificado como interno | F |
| Diseño propio para P2, P4 y los estados E y D | G |
