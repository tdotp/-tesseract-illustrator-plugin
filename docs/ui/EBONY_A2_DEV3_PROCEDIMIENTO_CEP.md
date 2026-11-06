# Ebony A2: procedimiento de validación de dev.3 en CEP

**Estado:** preparado, **sin ejecutar**. El RC sigue instalado (`b36f3d89…`). Nada se instala sin tu autorización expresa y sin confirmar que Illustrator está cerrado.

**Versión a probar:** `3.0.1-dev.3`, `main.js` `a870d208…f5` (commit `40695a6`).

## Preparado y ensayado

| Pieza | Comprobación | Límite |
|---|---|---|
| Conductor `tools/a4/ebony-cep.mjs`, comandos `menu` y `menu-error` | Ensayo completo en banco: 0 errores de consola, 0 errores de selección | Chrome headless, no CEP |
| Paso de copia e instalación `.scratch/ebony/cep-dev3-paso1.sh` | Sin fecha de autorización se detiene sin hacer nada | No ejecutado de punta a punta |
| Secuencia retirar, instalar y restaurar | Ensayo en un HOME temporal con `dev.3`: el RC vuelve idéntico y las extensiones reales no cambian | No toca el CEP real |
| Restauración `.scratch/ebony/restaurar-rc.sh` | Es la de `dev.2`, ahora admite otra carpeta de copia | Ruta nueva sin ejecutar |

## Secuencia

Solo con Illustrator cerrado, confirmado por ti y por el script.

| # | Quién | Paso |
|---|---|---|
| 1 | Tú | Guardar y cerrar tus documentos, salir de Illustrator y autorizar con fecha |
| 2 | Yo | Copia nueva del RC, comparada con el slot y con la copia del 2026-11-03; retirar el RC; instalar `dev.3`; comprobar plugin original y `TesserArt_Validator` |
| 3 | Tú | Abrir Illustrator y el panel |
| 4 | Yo | Confirmar el código **en memoria**: `identidad --esperado=a870d208` |
| 5 | Yo | Abrir el N0-A desechable y ejecutar `menu` |
| 6 | Tú | Confirmar que el navegador abrió el enlace de crédito (se abre una vez) |
| 7 | Yo | GLB de control: `preparar --plegado=60` y `glb` |
| 8 | Yo | Cambiar al N0-B desechable y ejecutar `menu-error` |
| 9 | Tú | Salir de Illustrator |
| 10 | Yo | Retirar `dev.3` y ejecutar las tres baterías con el slot vacío (unos 25 min) |
| 11 | Yo | Restaurar el RC desde la copia verificada y comprobar todas las huellas |
| 12 | Tú y yo | Reabrir el panel y confirmar en memoria `b36f3d89…` |

Si alguna huella o condición de integridad falla, me detengo y aplico el rollback.

## Alcance

| # | Tu punto | Cómo se comprueba | Aprueba si |
|---|---|---|---|
| 1 | Todas las opciones del menú en 3D | Clic real y elemento bajo el puntero | Las 4 reciben el clic |
| 2 | Diagnóstico y Probar conexión | Clic real, con conexión real a Illustrator | Abre la sección; «Conexión con Illustrator correcta» |
| 3 | Enlace de crédito | Clic real; llamada observada sin sustituirla; tu confirmación visual | Una sola llamada y el navegador abre la URL |
| 4 | Exportación | Clic real; cierre con botón y con el fondo | Abre y cierra sin mover el modelo |
| 5 | Error global con el menú abierto | Error real: carpeta de arte sin escritura, restaurada siempre | Se muestra y se cierra; el menú sigue abierto |
| 6 | Sin tapar opciones ni clics a través | Rectángulos, elemento bajo el puntero y rastro de eventos | Sin solape; solo el botón de cerrar recibe eventos |
| 7 | Órbita, zoom y selección | Arrastre, rueda, Shift+clic y Alt+clic reales | La imagen cambia y hay 0 errores de selección |
| 8 | Consola | Eventos de DevTools durante toda la prueba | 0 errores nuevos |
| 9 | GLB de control | Diálogo nativo; sombra a 60° con N0-A | Huella `cd799b59…`, igual que `dev.2`, y 0 errores del verificador |

Cada paso deja captura real con el prefijo `menu-` y resultado en `tests/results/ebony-cep/`.

## Caso límite del mensaje que expira

**Ya se reproduce en banco, de forma forzada:** con el botón de cerrar pulsado hasta que el mensaje expira a los 5 s. Esto corrige lo que dije en la entrega anterior, donde constaba como no reproducido.

| Observado en banco | Resultado |
|---|---|
| El clic recae en | `tesseract-app` |
| Menú | Se cierra |
| Pose, cámara y sección | Sin cambios |
| Otros controles | Ninguno recibe el clic |

Se repetirá igual en CEP y solo se registrará. No lo corregiré sin tu decisión.

## Fuera de alcance

Sin B-G, sin rediseñar el visor, sin cambios en geometría, plegado, artwork ni exportación. No se toca el plugin original ni `TesserArt_Validator`. Sin push.

**Efectos declarados:** se abre tu navegador una vez; la carpeta temporal de arte cambia de permisos durante unos segundos y se restaura; quedan GLB temporales en `/private/tmp/tesseract_ebony/`.

## Cierre de A2

La aprobación final de A2 depende de dos cosas: esta validación funcional y tu revisión visual con `docs/ui/evidencia/a2-revision-visual/hoja-comparativa-kit-cep-banco.png`.
