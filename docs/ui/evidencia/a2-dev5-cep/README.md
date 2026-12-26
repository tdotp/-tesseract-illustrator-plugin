# Evidencia CEP real de Ebony dev.5

**Origen:** panel experimental en **Illustrator 30.8.2 real**, CEP 12.1.1 y Chromium 99, a escala 1,25. Se tomó el **2026-11-09** con `tools/a4/ebony-cep.mjs`.

**Bundle en memoria:** `main.js` `15b3606c…`, según `medidas/identidad-dev5.json`.

**Documento:** N0-A desechable, que se cerró sin guardar.

**No es evidencia de Chrome.** La evidencia de banco de `dev.5` está en `../a2-dev5/`.

## `capturas/`: visor real, 601×701 flotante

| Archivo | Contenido |
|---|---|
| `visor-{white,kraft,gray}-{60,90}.png` | Los tres materiales a 60° y 90°, con el plegado general movido por clic real |
| `visor-blanco-{0,60,90,-90}.png` | Encuadre a 0°, +60°, +90° y −90° |
| `visor-etiquetas-60.png` | Etiquetas P0–P10 encendidas a 60° |
| `visor-camara-manual.png`, `visor-encuadrar.png` | Cámara tras órbita y zoom manuales, y su recuperación con «Encuadrar» |
| `visor-inspector-{material,artwork,debug}.png` | Secciones del inspector |
| `glb-hoja-guardar.png` | Hoja «Exportar» antes del GLB de control |
| `dev5-flotante-501x701-{etiquetas,sin-etiquetas}.png` | Etiquetas encendidas y apagadas en la ventana flotante **mínima** |

## `tamanos/`: ventanas flotantes reales

Cada tamaño estable tiene sus cuatro secciones: `creases`, `material`, `artwork` y `debug`.

| Tamaño | Qué representa |
|---|---|
| 601×701 | Tamaño de trabajo |
| 501×701 | Mínimo |
| 601×799 | Máximo |

## `medidas/`

| Archivo | Contenido |
|---|---|
| `visor.json` | Métricas del lienzo, oyentes, selección y cámara |
| `glb.json` | GLB de control |
| `tamanos-flotante.json` | Medidas de cada tamaño |
| `etiquetas-501x701.json` | Prueba de etiquetas en la ventana mínima |
| `identidad-dev5.json` | Identidad del bundle en memoria |

Las rutas personales se anonimizaron como `~`.

## Capturas omitidas por ser idénticas byte a byte

Algunas capturas que citan los JSON no se copiaron porque repetían otra ya incluida:

| Captura citada | Es idéntica a |
|---|---|
| `visor-sin-etiquetas-60.png` | `visor-blanco-60.png` |
| `visor-inspector-creases.png` | `visor-blanco--90.png` |
| `glb-resultado-guardar.png` | `tamanos/dev5-flotante-601x701-creases.png` |
