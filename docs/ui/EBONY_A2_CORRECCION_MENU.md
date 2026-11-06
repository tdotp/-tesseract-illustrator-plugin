# Ebony A2: corrección del menú y del mensaje global

**Fecha:** 2026-11-03 · **Versión:** `3.0.1-dev.3` · **Origen:** F-1 y F-2 de [EBONY_A2_VALIDACION_CEP.md](EBONY_A2_VALIDACION_CEP.md)

**Estado:** corregido y probado con ratón real en Chrome headless. **No validado en CEP real**, porque no hay autorización para instalar. A2 sigue sin aprobación visual.

## Causa demostrada

La demostración se ejecutó con ratón real sobre el código sin corregir, a 601×701. Datos completos en `docs/ui/evidencia/a2-menu/causa-antes-de-corregir.json`.

### Menú inaccesible en 3D (F-1)

**Causa:** el menú y la capa de órbita compiten en contextos de apilamiento distintos.

| Elemento | Contexto de apilamiento | Valor efectivo frente al resto de la app |
|---|---|---|
| `#app-menu` (z 20) | Encerrado en `.app-header` (z 5) | 5 |
| `#three-overlay` (z 10) | `.viewer` no crea contexto, así que compite en el raíz | 10 |
| `.viewer-top` (z 12) | Igual | 12 |

Por eso el z-index 20 del menú nunca competía con el 10 de la capa.

| Opción | Altura | Quién recibía el clic | Motivo |
|---|---|---|---|
| Exportar | y=71 | La propia opción | El visor empieza en y=89 |
| Diagnóstico | y=108 | `three-overlay` | Sobre el visor |
| Probar conexión | y=145 | `three-overlay` | Sobre el visor |
| Iterado por… | y=187 | `three-overlay` | Sobre el visor |

- **Clic real en Diagnóstico:** los eventos fueron `pointerdown:three-overlay` y `click:three-overlay`. La sección no cambió y el menú se cerró.
- **Por qué no lo vieron las pruebas anteriores:** `.click()` llega al nodo aunque otra capa lo tape.
- **Mismo receptor que en CEP:** el banco ahora reproduce lo medido en el panel real.

Comprobé dos experimentos, cambiando una sola variable cada vez:

| Experimento | Resultado | Decisión |
|---|---|---|
| `pointer-events:none` en la capa | Las opciones reciben el clic | Descartado: desactivaría la órbita |
| `isolation:isolate` en `.viewer` | Las opciones reciben el clic y la capa sigue activa debajo | Elegido |

### Mensaje global (F-2)

Son dos causas independientes:

| Síntoma | Causa | Evidencia |
|---|---|---|
| El mensaje tapa el menú | El mensaje tiene z 30 frente al 5 efectivo del encabezado, y sus rectángulos se cruzan | Mensaje y 104–145, menú y 46–213; Diagnóstico (y=108) lo recibía `global-message` |
| Cerrar el mensaje cierra el menú | El oyente de `document` trataba cualquier clic fuera de `#app-menu` como clic fuera del menú | Eventos solo en `global-message-close`; menú cerrado después |

**Sin clics a través del mensaje:** esos eventos no llegaron a ningún elemento de debajo, así que no hizo falta corregir nada más en ese punto. Ahora lo fija una prueba.

## Corrección

| Archivo | Cambio |
|---|---|
| `ui/app.css` | `.viewer` con `isolation:isolate`. El visor encierra sus capas y queda bajo el encabezado, sin tocar ningún z-index |
| `ui/app.css` | Con el menú abierto, el mensaje se coloca 8 px bajo el menú |
| `ui/scripts/shell.js` | `abrirMenu` y `cerrarMenu` únicos; un clic en el mensaje no cuenta como clic fuera del menú |
| `ui/scripts/shell.js` | El enlace de crédito y la acción «Ver» también cierran el menú |

**Comportamiento con ambos visibles:**
- El mensaje baja bajo el menú y ninguno tapa al otro.
- Los dos siguen operables, y el mensaje vuelve a su sitio al cerrar el menú.
- Cerrar el mensaje deja el menú abierto.
- «Ver» navega y cierra el menú, porque lleva a otra sección.

**Decisión de versión:** subí a `3.0.1-dev.3` y conservé la huella de `dev.2`, que es la validada en CEP. Solo cambian `app.css` y `main.js`.

## Pruebas antes y después

Las 14 pruebas nuevas están en `tests/producto/ebony-menu.test.mjs`, con `Input.dispatchMouseEvent`, que atraviesa el hit-test real. Es la misma prueba en los dos casos; solo cambia `ui/`.

| Prueba | Antes | Después |
|---|---|---|
| Capas: visor aislado, encabezado en z 5, capa activa | Falla | Pasa |
| Abrir el menú en Importación, 6 tamaños | Pasa | Pasa |
| Opciones sobre el visor en 3D, 6 tamaños, con mensaje y con ayuda | Falla | Pasa |
| Diagnóstico, en Importación y en 3D | Falla | Pasa |
| Probar conexión, en Importación y en 3D | Falla | Pasa |
| Enlace de crédito, en Importación y en 3D | Falla | Pasa |
| Exportación desde el menú | Pasa | Pasa |
| Mensaje y menú sin solaparse, 6 tamaños | Falla | Pasa |
| Mensaje que aparece con el menú abierto | Falla | Pasa |
| Cerrar el mensaje con el menú abierto, sin clics debajo | Falla | Pasa |
| «Ver» con el menú abierto | Falla | Pasa |
| Cerrar el menú sin alterar pose ni cámara, 3 formas | Pasa | Pasa |
| Orbitar y hacer zoom tras cerrar el menú | Pasa | Pasa |
| Alternativas a Escape con el ratón | Pasa | Pasa |
| **Total** | **5 de 14** | **14 de 14** |

Registros en `docs/ui/evidencia/a2-menu/pruebas-antes.txt` y `pruebas-despues.txt`. Los tamaños son 501×700, 601×701, 501×799, 601×799, 400×560 y 480×640.

**Corrección dentro de la propia prueba:** la primera versión leía campos de órbita inexistentes, así que esa comparación no validaba nada. Ya compara `spherical` y `target` reales; la tabla refleja esa versión.

## Regresiones

El RC sigue instalado, porque vaciar el slot requeriría una nueva autorización.

| Batería | Resultado | Línea base con RC instalado |
|---|---|---|
| Node | 660 pasan, 3 fallan, 1 omitida | Igual |
| Navegador | 148/148 | Igual |
| Producto | 122/122 (108 + 14 nuevas) | 108/108 |
| Experimental | 464 pasan, 1 falla | Igual |
| Histórica, Node | 659 pasan, 3 fallan, 1 omitida | Igual |
| Histórica, navegador | 148/148 | Igual |

**Clasificación:** los 4 fallos distintos son de entorno (E1). Comprueban que no haya una copia instalada: el dry-run del instalador, los residuos del instalador, `verify-isolation.sh` y el aislamiento de extensiones. Con el slot vacío dieron 0 fallos en la validación CEP, sobre el código de `dev.2`; no repetí esa corrida con `dev.3`.

Sin cambios en geometría, plegado, exportación, artwork ni motor: `src/`, `panel/`, `reference/` y `experimental/` no tienen diferencias.

## Escape

Registrado como **KI-38** en `docs/KNOWN_ISSUES.md`. No añadí captura de teclado ni cambié atajos.

| Uso de Escape | Alternativa visible con ratón | Probado |
|---|---|---|
| Cerrar el menú | Botón del menú o clic fuera | Sí |
| Cerrar exportación | Botón de cerrar o clic en el fondo | Sí |
| Cerrar la ayuda de gestos | Botón de ayuda | Sí |
| Salir del modo «base» | No aplica: ningún control activa ese modo en esta carcasa | Sí |

## Capturas

Están en `docs/ui/evidencia/a2-menu/`, a 501×700 y 601×799. Son de Chrome headless con el puente simulado, no del panel real.

| Archivo | Muestra |
|---|---|
| `*-1-menu-importacion.png` | Menú en Importación, con «Exportar» deshabilitado sin modelo |
| `*-2-menu-3d.png` | Menú sobre el visor |
| `*-3-menu-con-mensaje.png` | Menú y mensaje a la vez |
| `*-5-diagnostico-desde-menu.png` | Diagnóstico abierto desde el menú |
| `*-6-menu-con-error.png` | Menú y error de varias líneas |

No se guarda captura del menú abierto tras cerrar el mensaje: es idéntica, píxel a píxel, a la captura 2.

## Límites

- **Sin CEP real:** el orden de capas y el hit-test son del motor de Chromium, y el banco reproducía el fallo real, pero la corrección no se ha ejecutado en CEP 12 con Chromium 99. `isolation` existe mucho antes de Chromium 99.
- **Riesgo aceptado:** si el mensaje breve expira entre pulsar y soltar su botón de cerrar, el clic recae en `tesseract-app` y cierra el menú, sin cambiar pose, cámara ni sección. Reproducido después en banco, de forma forzada (`EBONY_A2_DEV3_PROCEDIMIENTO_CEP.md`). Sin corregir.
- **Efecto visible:** con el menú abierto, el mensaje tapa parte del visor algo más abajo que antes. No lo considero un rediseño del visor, pero entra en tu revisión visual.

## Pendiente

- Validar `dev.3` en CEP real, con nueva autorización.
- Revisión visual definitiva de A2, incluida la composición del visor.
- B-G sin iniciar.
