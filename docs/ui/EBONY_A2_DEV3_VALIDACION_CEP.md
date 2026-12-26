# Ebony A2: validación de dev.3 en CEP

**Fecha:** 2026-11-05 (autorización 2026-11-05) · **Versión probada:** `3.0.1-dev.3`, commit `40695a6` · **Repositorio:** `1aa4136`
**Entorno:** Illustrator 30.8.2, CEP 12.1.1, Chromium 99.0.4844.84, escala 1,25

## Resultado

Todos los puntos del alcance pasan en Illustrator real, con 0 errores de consola. El RC está restaurado y confirmado en memoria. **A2 sigue sin aprobación visual.**

## Antes de instalar

| Comprobación | Resultado |
|---|---|
| Illustrator | Esperé a tu confirmación; proceso principal cerrado y puerto 8089 libre |
| Preflight repetido antes de retirar el RC | Sin diferencias: slot, copia del 2026-11-03, plugin original, `TesserArt_Validator`, snapshot y `PlayerDebugMode` |
| Copia nueva del RC | Idéntica al slot y a la copia del 2026-11-03 |
| Bundle instalado | `main.js` en disco `a870d208…`; plugin original y validador idénticos |
| **Código en memoria** | `a870d208…`, coincide, 0 errores de consola |

Documentos usados: copias desechables de N0-A y N0-B, cerradas sin guardar.

## Resultados funcionales

Todos los clics son entrada real de CDP, que atraviesa el hit-test de CEP.

| Alcance | Resultado | Evidencia |
|---|---|---|
| Opciones del menú en 3D | Las 4 reciben el clic, sin mensaje, con mensaje y con error | `menu-01`, `menu-03`, `menu-08` |
| Diagnóstico | Abre la sección y cierra el menú; imagen del visor idéntica | `menu-02` |
| Probar conexión | Respuesta real `OK_FROM_ILLUSTRATOR`; «Conexión con Illustrator correcta» | `medidas/menu-*.json` |
| Exportación | Abre desde el menú; se cierra con su botón y con el fondo; modelo sin cambios | `menu-05` |
| Mensaje con el menú abierto | Sin solaparse; al cerrar el mensaje el menú sigue abierto | `menu-03` |
| Error global real con el menú abierto | Error real de arte (carpeta temporal sin escritura); sin solaparse; al cerrarlo el menú sigue abierto; «Ver» lleva a Artwork y cierra el menú | `menu-08`, `menu-09` |
| Clics a través | Al cerrar mensaje o error, solo `global-message-close` recibe `pointerdown` y `click` | `medidas/menu*.json` |
| Cerrar el menú | Con su botón, con clic en el visor y con clic en el encabezado; pose, cámara y sección intactas | `medidas/menu-*.json` |
| Visor tras el menú | Órbita, zoom y encuadre funcionan; Shift+clic dio base P6 y Alt+clic el pliegue C1; 0 errores de selección | `menu-07` |
| Enlace de crédito | Una única llamada real a `cep.util.openURLInDefaultBrowser` con la URL; **confirmaste que se abrió LinkedIn** | `medidas/menu-*.json` |
| Consola | 0 errores en `menu`, `menu-error`, GLB e identidad | `medidas/*.json` |
| GLB de control | Sombra a 60°, N0-A: `cd799b59…`, 54 672 bytes, 0 errores del verificador; igual byte a byte a `dev.1` y `dev.2` | `glb-*`, `medidas/glb-*.json` |

**Carpeta temporal de arte:** pasó de 755 a 555 durante la prueba de error y volvió a 755. Las alertas de Illustrator volvieron a su nivel normal.

Las capturas están en `docs/ui/evidencia/a2-dev3-cep/capturas/`. No guardé `menu-04` porque era idéntica, píxel a píxel, a `menu-01`.

## Caso límite registrado, sin corregir

Si el mensaje breve expira mientras su botón de cerrar está pulsado, se reproduce en CEP real igual que en el banco (`menu-06`):

| Observado | Resultado |
|---|---|
| El clic recae en | `tesseract-app` |
| Menú | Se cierra |
| Pose, cámara y sección | Sin cambios |
| Otros controles | Ninguno recibe el clic |

En la prueba se forzó manteniendo el botón pulsado hasta la expiración a los 5 s.

## Observaciones fuera de alcance

- **Huecos del modelo (KI-06, y KI-05):** los huecos no se restan del panel extruido. Es anterior a Ebony; ya se vio en CEP real el 2026-10-25 y el plan de Fase 2 lo deja para la etapa 2B, no autorizada. No toqué la geometría.
- **Artwork con error:** las filas siguen diciendo «Cargado desde Illustrator» con las miniaturas anteriores. Ya ocurría en `dev.2`.

## Pruebas con el slot vacío

| Batería | Resultado |
|---|---|
| Node | 663 pasan, 0 fallan, 1 omitida |
| Navegador | 148/148 |
| Producto | 122/122 |
| Experimental | 465/465 |
| Histórica, Node | 662 pasan, 0 fallan, 1 omitida |
| Histórica, navegador | 148/148 |

No hay fallos que clasificar. Los registros están en `medidas/vacio-run-*.txt`.

## Restauración

Restauré desde la copia verificada de hoy con `ditto`.

| Comprobación | Resultado |
|---|---|
| Copia y `rc.tar` antes de restaurar | Coinciden |
| `diff -r` contra la copia de hoy y contra la del 2026-11-03 | Sin diferencias |
| Árbol, `main.js` `b36f3d89…`, manifest, `.debug`, permisos, `SHA256SUMS` | Coinciden |
| Plugin original y `TesserArt_Validator` | Sin cambios |
| Snapshot final frente al inicial | Idénticos |
| `PlayerDebugMode` | 1, sin cambios |
| **Código en memoria tras reabrir el panel** | `b36f3d89…`, coincide, 0 errores de consola |

## Estado del repositorio

- **HEAD:** `1aa4136`; sin push.
- **Sin commit:** este informe y `docs/ui/evidencia/a2-dev3-cep/`, con rutas anonimizadas y sin duplicados.
- **Código de producto:** sin cambios en esta etapa.

**Residuos declarados:**
- `/private/tmp/tesseract_ebony/dev3-sombra-60.glb`
- PNG temporales de arte
- caché de CEP
- copias de seguridad en `.scratch/ebony/cep-rollback*`

## Pendiente

- **Aprobación visual de A2**, incluida la composición del visor, por separado.
- **Caso límite del mensaje:** decidir si se corrige.
- **B-G:** sin iniciar.
