# Ebony A2: validación real en CEP

**Fecha:** 2026-11-03 · **Versión probada:** `3.0.1-dev.2` · **Repositorio:** `b8d6246` más cambios sin commit
**Entorno:** Illustrator 30.8.2, CEP 12.1.1, Chromium 99.0.4844.84, macOS, escala 1,25

## Resultado

| Área | Resultado |
|---|---|
| Flujos funcionales | Funcionan en el panel real, con **3 incidencias nuevas que requieren decisión** (F-1, F-2 y F-3) |
| GLB | Byte a byte idénticos a `dev.1` real en los 4 casos, con 0 errores del verificador |
| Baterías con el slot vacío | 0 fallos |
| Rollback | RC restaurado; huellas e identidad en memoria confirmadas |
| Aprobación visual | **Pendiente de tu revisión.** Este informe no la declara |

## Identidad del código probado

| Comprobación | Resultado |
|---|---|
| `dev.2` en memoria | `24aae1c4…b786`, coincide con el archivo instalado |
| Errores de consola | 0 en todos los escenarios y observadores |
| Origen de la verificación | `Debugger.getScriptSource` sobre el panel cargado, no la lectura del archivo |

## Resultados funcionales

Todo se ejecutó en el panel real, con copias desechables de N0-A y N0-B. Las acciones de visor y selección usaron entrada real por CDP, no llamadas `.click()`.

| Escenario | Resultado | Detalle | Evidencia |
|---|---|---|---|
| Importación y validación | Correcto | P1 a P3 con vista 2D real; «3D» bloqueado sin modelo | `caja-01`, `caja-02` |
| Visor y cámara | Correcto | Fondo `#151414` medido; órbita, zoom, desplazamiento y botón de ajuste de vista | `caja-03` |
| Plegado general persistente | Correcto | Visible en las 4 secciones, un solo estado; restablecer vuelve a 0 | `caja-04-*` |
| Selección de base y pliegue | Correcto | Shift+clic y Alt+clic con 0 errores; el visor no se mueve | `caja-05`, `caja-06` |
| Materiales y espesor | Correcto | 0,10, 20,00 y 0,25 aceptados; «abc» rechazado | `caja-08-*` |
| Arte real | Correcto | N0-B por capas, miniaturas reales de 3176 px | `arte-01`, `arte-02` |
| Error global de arte | Correcto | Error real con la carpeta en modo 555, visible en cada sección; recuperación correcta | `arte-03` a `arte-05` |
| Diagnóstico y cambio de motor | Correcto | Activación en dos pasos: 13 paneles, 12 pliegues, base P8. Vuelta a sombra: 11 paneles, base P4 | `caja-09` a `caja-11` |
| GLB, guardar y cancelar | Correcto | Diálogo nativo: guardar muestra la ruta y cancelar muestra «cancelada» | `glb-*` |
| Menú en vista 3D | **Falla** | Ver F-1 | `caja-12` |
| Escape | **Falla** | Ver F-3 | `medidas/escape-*.txt` |

Rutas de evidencia relativas a `docs/ui/evidencia/a2-cep/capturas/`, salvo `medidas/`.

### GLB

| Caso | Huella |
|---|---|
| Sombra, plano | `ffafe55f…` |
| Sombra, 60° | `cd799b59…` |
| Activo, plano | `49b756b7…` |
| Arte, 60°, base P1 | `67ba14d7…` |

El primer GLB de arte dio `9f204818…` porque se generó con base P0, y el histórico usa P1. Con la misma base es idéntico, así que no es una regresión.

## Incidencias

No corregí ninguna. No registré nada en la lista de problemas conocidos.

| Id | Prioridad | Incidencia | Efecto | Causa | Dónde se resolvería |
|---|---|---|---|---|---|
| F-1 | **Alta** | En la vista 3D, solo «Exportar» recibe clics en el menú | «Diagnóstico», «Probar conexión» e «Iterado por…» no responden | `.app-header` tiene z-index 5 y `#three-overlay` 10. Las pruebas del banco no lo detectaron porque usaban `.click()` | Por decidir, es de A2 |
| F-2 | **Media** | El mensaje global tapa el menú | Cubre «Diagnóstico»; cerrar el mensaje también cierra el menú | Solapamiento de capas (visto en `caja-12`) | Por decidir, es de A2 |
| F-3 | **Media** | Escape no llega al panel | Sin efecto en 3 pulsaciones reales, flotante y acoplado, con clic previo en el panel | El manejador funciona con un evento sintético, así que la tecla no llega al panel en estas pruebas. Coincide con que CEP entrega las teclas a la aplicación | Por decidir |
| F-4 | Baja | Cambiar material o espesor reinicia pose y cámara | El usuario pierde el encuadre | Ya conocido | Etapa C |
| F-5 | Baja | Shift+clic salta a Materiales | Cambio de sección inesperado | Ya conocido | Etapa B |
| F-6 | Baja | Estado interno `2D preview updated` tras redimensionar el lienzo | Solo interno | `ResizeObserver` | Por decidir |
| F-7 | Baja | El estado interno dice `thickness=0.3mm` con 0,25 mm | Solo interno; la interfaz muestra 0,25 | Redondeo del texto de estado. No comprobé el valor en el modelo por esta vía | Por decidir |
| F-8 | Baja | Registro interno en inglés | Solo en Diagnóstico | Fuera de A2 | Por decidir |

## Tamaños reales

Illustrator no permite 400×560 ni 480×640, así que esos dos tamaños del encargo solo existen en las capturas de banco de A2.

| Modo | Tamaño | Visor | Barra, pestañas y pie | Inspector | Scroll del inspector (contenido / visible) | Scroll horizontal |
|---|---|---|---|---|---|---|
| Flotante | 501×700 | 354 px, 50,6 % | visibles | 130 | Plegado 145/130, Artwork 196/130, Diagnóstico 256/130 | no |
| Flotante | 601×700 | 354 px, 50,6 % | visibles | 130 | Plegado 145/130, Artwork 196/130, Diagnóstico 234/130 | no |
| Flotante | 601×701 | 355 px, 50,6 % | visibles | 130 | Plegado 145/130, Artwork 196/130, Diagnóstico 234/130 | no |
| Flotante | 601×799 | 413 px, 51,7 % | visibles | 170 | Artwork 196/170, Diagnóstico 234/170 | no |
| Flotante | 501×799 | **no observado** | | | | |
| Acoplado | 501×700 | 354 px, 50,6 % | visibles | 130 | Plegado 145/130, Artwork 196/130, Diagnóstico 256/130 | no |
| Acoplado | 601×700 | 354 px, 50,6 % | visibles | 130 | Plegado 145/130, Artwork 196/130, Diagnóstico 234/130 | no |
| Acoplado | 501×799 | 413 px, 51,7 % | visibles | 170 | Artwork 196/170, Diagnóstico 256/170 | no |
| Acoplado | 601×799 | 413 px, 51,7 % | visibles | 170 | Artwork 196/170, Diagnóstico 234/170 | no |

- **Flotante, 501×799:** no se alcanzó en dos intentos. Al reducir el ancho, el alto cayó a 700 en todos los puntos registrados. No afirmo que sea imposible.
- **Mínimo de alto:** 700 en esta sesión, frente a 701 en la medición anterior.
- **Acoplado:** el alto llegó a 799; la auditoría anterior solo había visto 700–734. El modo acoplado consta por tu confirmación, porque CDP no lo distingue del flotante.
- **Materiales:** no necesita scroll en ningún tamaño.

## Diferencias visuales con las referencias

Las referencias son de 480×640, un tamaño que el panel real no alcanza, así que la comparación es de proporciones y no de píxeles. Las referencias del kit usan una caja ilustrativa y acento naranja.

**Hojas comparativas:** `comparativa-importacion-plegado.png`, `comparativa-materiales-artwork.png` y `comparativa-diagnostico.png`, en `docs/ui/evidencia/a2-cep/`.

| Criterio | Id | Referencia | Panel real | Origen |
|---|---|---|---|---|
| Visor | V-1 | Fondo limpio, sin suelo | Rejilla y horizonte dominan; el horizonte cambia de altura con el tamaño y deja una banda vacía arriba | Diferencia abierta |
| Visor | V-2 | El modelo llena el visor | Modelo pequeño y bajo, ocupa aproximadamente un tercio | Diferencia abierta |
| Visor | V-3 | Superficies con sombreado | Paneles muy blancos y planos, con mucho contraste | Diferencia abierta |
| Visor | V-4 | Sin etiquetas | Etiquetas P0…Pn grandes que tapan el modelo | Diferencia abierta |
| Controles | V-5 | Un solo control de plegado | Dos controles rojos casi seguidos: barra general y «Pliegue C0» | Decisión tuya más control real conservado; la jerarquía queda confusa |
| Scroll | V-6 | Contenido encaja | A 700 de alto, «Pliegues individuales» queda cortado por el pie. Diagnóstico corta una línea a media altura. A 799, Artwork corta su mensaje | Diferencia abierta. La referencia también solapa en Diagnóstico |
| Materiales | V-7 | Muestras altas, Kraft más cálido | Muestras más bajas, Kraft más pálido y oliva, nombres muy pegados | Diferencia abierta |
| Tipografía | V-8 | «Espesor» con peso de título de fila | «Espesor» más tenue que «Material» | Diferencia abierta |
| Tipografía | V-9 | Español | «SOMBRA (legacy)», «LEGACY» y «experimental» en Diagnóstico | La referencia también dice «legacy»; choca con «todo en español» |
| Espaciado | V-10 | Botón alineado en una fila | A 501 de ancho, «Activar experimental» baja a su propia fila | Por ancho |
| Espaciado | V-11 | Encabezado, pestañas e inspector | Muy fieles en alineación y márgenes | Coincide |
| Importación | V-12 | Título, lienzo y botón | Muy fiel, con troquel real y línea de validación añadida | Coincide |
| Paleta | V-13 | Acento naranja | Crimson `#FF1627`, fondo Ebony y visor `#151414` | Tu decisión |
| Espesor | V-14 | Desplegable | Campo numérico de 0,1 a 20 mm | Tu decisión |
| Ayuda | V-15 | Sin botón de información | Botón de ayuda de gestos en el visor | Tu decisión |
| Plegado | V-16 | Dentro del inspector | Barra persistente fuera del scroll | Tu decisión |

**Acoplado y flotante:** a igual tamaño, las medidas son idénticas en ambos modos. No encontré diferencias de maquetación.

## Pruebas

| Batería | Slot vacío | Con RC instalado (tras A2) |
|---|---|---|
| Node | 663 pasan, 0 fallan, 1 omitida | 3 fallos de aislamiento |
| Navegador | 148/148 | 148/148 |
| Producto | 108/108 | 108/108 |
| Experimental | 465/465 | 1 fallo de aislamiento |
| Histórica, Node | 662 pasan, 0 fallan, 1 omitida | 3 fallos de aislamiento |
| Histórica, navegador | 148/148 | 148/148 |

**Clasificación de fallos:** con el slot vacío no hay ninguno que clasificar. Los que aparecían con el RC instalado desaparecen, lo que confirma que eran del entorno (E1) y no regresiones.

**Lo que estas baterías no cubren:** se ejecutan en Chrome headless y no detectaron F-1, F-2 ni F-3. Node registra 1 prueba omitida en cada corrida, igual que en la línea base; comparé el recuento, no su nombre.

## Verificación del rollback

Restauré con `ditto` desde la copia verificada, no desde un paquete reconstruido.

| Comprobación | Resultado |
|---|---|
| Copia y `rc.tar` antes de restaurar | Coinciden |
| `diff -r` entre slot y copia | Sin diferencias |
| `SHA256SUMS` interno | Correcto |
| Árbol del slot | `ecf2b3d4…351d` |
| `main.js` | `b36f3d89…5428` |
| `manifest.xml` | `c760989a…7f58` |
| `.debug` | `9cb00705…368e` |
| Permisos del slot | `drwx------` |
| Plugin original | `2fc430e9…3202` |
| `TesserArt_Validator` | `2bae95d0…811d` |
| `PlayerDebugMode` | 1, sin cambios |
| Snapshot final frente al inicial | Idénticos |
| Prueba de aislamiento | Correcta |
| **Código en memoria tras reabrir el panel** | `b36f3d89…5428`, coincide, 0 errores de consola |

## Incidencias del proceso

- **Illustrator durante las baterías:** se reabrió hacia las 17:37, unos 6 minutos después de la salida, y yo no lo abrí. Estuvo abierto durante casi todas las baterías. La restauración se detuvo y solo se ejecutó cuando Illustrator cerró por completo.
- **Documento de prueba:** al ir a cerrarlo, Illustrator ya tenía 0 documentos. No sé cuándo se cerró. El panel conservaba el modelo en memoria, por lo que las medidas no se afectaron.
- **`IllustratorDiagnosys`:** quedó activo un momento tras salir de Illustrator. No hay informes de cierre inesperado.
- **Primer GLB de arte automatizado:** terminó como «cancelado» y al repetirlo funcionó. Probablemente fue la automatización, sin confirmar.
- **Primer observador de tamaños:** expiró a los 25 minutos antes de que empezaras a arrastrar. Lo reinicié con 120 minutos.
- **Herramienta corregida durante la prueba:** ajusté `tools/a4/ebony-cep.mjs` al panel real (esperas, reapertura del menú, recarga inicial). No toqué código de producto.

## Estado final

- **RC:** instalado y activo en `tesseract-v3-experimental`.
- **Repositorio:** `panel/`, `src/` y `reference/` sin cambios. Sin push.
- **Evidencia versionada:** este informe, `docs/ui/evidencia/a2-cep/` (10 MB) y los ajustes de `tools/a4/ebony-cep.mjs`, en un commit local propio.
- **Revisión previa al commit:** las capturas solo muestran el panel y los documentos de prueba, y los PNG no tienen metadatos de texto. En los registros, las rutas personales se sustituyeron por `~` y `$TMPDIR`.
- **Omitido por redundante:** las capturas de flotante 601×700 (a 1 px de 601×701; sus medidas siguen en `medidas/tamanos-flotante.json`) y los registros intermedios duplicados.
- **Residuos declarados:** 5 GLB en `/private/tmp/tesseract_ebony/`, PNG temporales de arte, entradas de caché de CEP y `/tmp/Tesseract_Nivel0_run`.
- **Copia de seguridad:** se conserva en `.scratch/ebony/cep-rollback/`.
- **B-G:** no iniciadas.

## Decisiones pendientes

1. Revisar las capturas y decidir si apruebas A2 visualmente.
2. Decidir si F-1 y F-2 se corrigen antes de continuar. Mi recomendación es corregirlas antes de B, porque F-1 deja inaccesibles funciones del menú en la vista principal.
3. Decidir el destino de Escape (F-3): retirarlo como gesto o buscar otra vía.
