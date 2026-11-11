# dev.7: procedimiento propuesto de validación en Illustrator CEP

**Estado:** **PROPUESTO, sin ejecutar ni autorizar.** El RC sigue instalado (`b36f3d89…`).
**Versión a probar:** `3.0.1-dev.7`, `main.js` `6dfcd1a42c338e40855df7f24b1f33a31ec0adbf06f9f29cb14cfa306ba8f75b` (`tests/golden/producto-3.0.1-dev.7.SHA256SUMS`).
**Base:** el procedimiento de dev.6, revisión 2, ejecutado y aprobado el 2026-11-10 (`docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md` y `EBONY_DEV6_VALIDACION_CEP.md`), con sus mismas garantías de instalación, retirada, baterías y restauración.

**Condiciones para empezar:**
- tu autorización expresa, con fecha
- confirmación de documentos guardados e Illustrator cerrado
- la preparación de herramientas del §1, revisada y ensayada sin instalar nada

## 1. Herramientas que hay que preparar antes (requieren autorización; no hechas)

| Pieza | Propuesta |
|---|---|
| Scripts de instalación | `cep-dev7-*` a partir de `cep-dev6-*`: huella completa de dev.7 contrastada con su golden; respaldo nuevo `cep-rollback-dev7` comparado con los cuatro respaldos del RC; las mismas comprobaciones de Illustrator, permisos y rechazo. Se ensayan con los mismos casos simulados que R1–R3 (26 + 12) antes de usarlos |
| Conductor | Comando nuevo `huecos` en `tools/a4/ebony-cep.mjs`: activa el motor experimental con su control (`__tessMotorExperimental.activar`, o el botón «Activar experimental» de la barra), construye por la vía real y lee `holes`, mallas, etiquetas, selección, plegado y GLB, con veredictos por punto como `estado`. Hay que ensayarlo en banco antes de usarlo en CEP |
| Documento con ventana centrada (KI-05) | No hay ninguno desechable. Propuesta: `N0-H_ventana_centrada.svg` (dos paneles 40×80 y una ventana de 20×40 centrada en uno), con el mismo formato y las mismas guardas que N0-A…N0-G (`run-nivel0.mjs a4-open N0-H`) |

## 2. Secuencia

Igual que la de dev.6, revisión 2. Cualquier `ALTO`, `FALLA` o `NO CONCLUYENTE` detiene la secuencia; si dev.7 ya está instalada, se retira y se restaura el RC antes de analizar nada.

1. Tu autorización y tu confirmación.
2. Huellas de los scripts.
3. Ensayo y paso 1 de dev.7.
4. Abrir Illustrator sin documentos y el panel.
5. Identidad en memoria (`6dfcd1a4…`).
6. Escenarios del §3 con N0-A, N0-B y N0-H.
7. Ventanas flotantes.
8. Cerrar documentos y salir.
9. Retirar dev.7.
10. Baterías con el slot vacío.
11. Restaurar el RC y comprobar su identidad en memoria.
12. Informe y evidencia CEP anonimizada.

## 3. Criterios propuestos

| # | Punto | Documento | Aprueba si |
|---|---|---|---|
| 1 | Legacy sin cambios (sombra, predeterminado) | N0-A | GLB a 60° = `cd799b59…`. Escenarios `estado` de dev.6 con veredicto global APRUEBA |
| 2 | Legacy con hueco: comportamiento preservado | N0-B en sombra | Sin perforación (KI-06 preservado en el legacy), como en el RC |
| 3 | Activo sin huecos | N0-A en activo | GLB a 60° = `e873a319…` (referencia de maduración); mismos paneles y árbol |
| 4 | Activo con hueco real | N0-B en activo | 2 paneles; la malla del panel perforado deja ver el fondo por el hueco; cara superior = área neta (2900 mm²); etiqueta sobre material |
| 5 | KI-05 | N0-H en activo | Ningún panel perdido; ventana perforada; etiqueta del panel perforado fuera de la ventana |
| 6 | Plegado | N0-B y N0-H | 0°, 60°, 90° y −60°: perforaciones intactas (capturas), 0 errores |
| 7 | Material y espesor | N0-B | Kraft → Blanco sin reconstruir; espesor 1,50 → 0,25 mm: los anillos siguen y el GLB vuelve a ser el mismo |
| 8 | Artwork real | N0-B (capas Front y Back) | El arte no cubre el hueco (se ve el fondo) y sigue al plegado. **Cierra la reserva R-c de dev.6** |
| 9 | Selección | N0-B | Shift+clic por el hueco no elige el panel perforado; sobre su material, sí; 0 `Pick error` |
| 10 | GLB perforado | N0-B en activo, sin arte | Plano = `3ab1252d…` y a 60° = `b3beb9f1…`, las referencias de banco, si la extracción real coincide con el fixture `ill-real-caja-simple`. Si no coincide, 0 errores y 0 degenerados, la diferencia registrada y una referencia CEP propia |
| 11 | Recursos | N0-B | Seis reconstrucciones: un oyente por control y 0 errores. Las geometrías y texturas siguen sin poder medirse en CEP (reserva R-a de dev.6) |
| 12 | Consola | Todo | 0 errores de consola y 0 errores de selección |
| 13 | Ventanas flotantes | Activo con N0-B | 501×701, 601×701 y 601×799: visor ≥ 50 %, sin desbordes, mensaje bajo las herramientas |

**Fuera de alcance:** promover el motor experimental como predeterminado, KI-07 (curvas), KI-40 (uniones en T), B4–B6 y las etapas D a G.
