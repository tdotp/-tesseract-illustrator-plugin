# Capturas de banco, no evidencia CEP

Chrome headless con el puente CEP simulado, escala 1,25 y el troquel real de N0-A. `antes-*` es `3.0.1-dev.4` (commit `da7ae1b`). `despues-*` es la propuesta de calibración que aprobaste.

La versión consolidada `3.0.1-dev.5` cambia una cosa respecto a esta propuesta: las etiquetas tienen tamaño constante en pantalla, con cuerpo de 10 px CSS, tras la comprobación final de legibilidad. Sus capturas están en `../a2-dev5/`.

Se generan con `tests/tools/ebony-calibracion.mjs`.

Para evitar duplicados, aquí solo quedan la hoja `comparativa-calibracion.png`, las medidas JSON y las capturas que no existen en otra carpeta. Las demás son idénticas byte a byte a estas:

- `antes-501x701-etiquetas-60.png` = `a2-dev4-visor/materiales/501x701-white-60-etiquetas.png`
- `antes-501x701-white-60.png` = `a2-dev4-visor/materiales/501x701-white-60.png`
- `antes-501x701-white-90.png` = `a2-dev4-visor/materiales/501x701-white-90.png`
- `antes-601x799-etiquetas-60.png` = `a2-dev4-visor/materiales/601x799-white-60-etiquetas.png`
- `antes-601x799-gray-60.png` = `a2-dev4-visor/materiales/601x799-gray-60.png`
- `antes-601x799-gray-90.png` = `a2-dev4-visor/materiales/601x799-gray-90.png`
- `antes-601x799-kraft-60.png` = `a2-dev4-visor/materiales/601x799-kraft-60.png`
- `antes-601x799-kraft-90.png` = `a2-dev4-visor/materiales/601x799-kraft-90.png`
- `antes-601x799-white-60.png` = `a2-dev4-visor/materiales/601x799-white-60.png`
- `antes-601x799-white-90.png` = `a2-dev4-visor/materiales/601x799-white-90.png`
- `despues-501x701-white-60.png` = `a2-dev5/materiales/501x701-white-60.png`
- `despues-501x701-white-90.png` = `a2-dev5/materiales/501x701-white-90.png`
- `despues-601x799-gray-60.png` = `a2-dev5/materiales/601x799-gray-60.png`
- `despues-601x799-gray-90.png` = `a2-dev5/materiales/601x799-gray-90.png`
- `despues-601x799-kraft-60.png` = `a2-dev5/materiales/601x799-kraft-60.png`
- `despues-601x799-kraft-90.png` = `a2-dev5/materiales/601x799-kraft-90.png`
- `despues-601x799-white-60.png` = `a2-dev5/materiales/601x799-white-60.png`
- `despues-601x799-white-90.png` = `a2-dev5/materiales/601x799-white-90.png`
