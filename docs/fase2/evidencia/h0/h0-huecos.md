# H0 · huecos y ventanas (salida de tests/h0/h0-huecos.mjs)

three.js r132 · espesor 0.25 mm · ε 0.05 mm · 2026-11-10T04:49:11.542Z

| Caso | Legacy: paneles · áreas | Experimental: paneles · neta | Anillos interiores (panel · tipo · área · qué hay dentro → interpretación) | Prototipo: χ, cerrada, normales, área, arte, GLB |
|---|---|---|---|---|
| hueco-centrado | 2 · 3200 / 6400 | 2 · 2400 / 3200 | P0 · hueco · 800 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/400<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| hueco-descentrado | 2 · 3200 / 3200 | 2 · 3000 / 3200 | P0 · hueco · 200 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/100<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| varios-huecos | 2 · 3200 / 3200 | 2 · 2675 / 3200 | P0 · hueco · 200 · vacío → perforación<br>P0 · hueco · 300 · vacío → perforación<br>P0 · hueco · 25 · vacío → perforación | P0: χ -4/-4, cerrada, normales mal 0, Δárea 0, arte en hueco 0/260<br>GLB: 0 errores, 106 triángulos (sin huecos 28) |
| anidados | 2 · 3200 / 6400 | 3 · 1400 / 3200 / 184 | P0 · hueco · 1800 · vacío con isla P2 → perforación con isla<br>P2 · hueco · 16 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/900<br>P2: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/128<br>GLB: 0 errores, 94 triángulos (sin huecos 42) |
| borde-0.3 | 2 · 2791 / 3200 | 2 · 2806 / 3200 | P0 · hueco · 394 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0.000061, arte en hueco 0/200<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| borde-0.6 | 2 · 2782 / 3200 | 2 · 2812 / 3200 | P0 · hueco · 388 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0.000031, arte en hueco 0/200<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| pliegue-0.3 | 2 · 2891 / 3215 | 2 · 2906 / 3200 | P0 · hueco · 294 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0.000015, arte en hueco 0/150<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| cruzado-por-pliegue | 2 · 3000 / 3000 | 2 · 3000 / 3000 | — | <br>GLB: 0 errores, 68 triángulos (sin huecos 68) |
| contorno-de-pliegues | 2 · 3200 / 3200 | 3 · 2400 / 3200 / 800 | P0 · crease · 800 · P2 → región de otro panel (no es perforación) | P0: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/400<br>GLB: 0 errores, 68 triángulos (sin huecos 42) |
| solapa-mixto | 2 · 3200 / 3200 | 3 · 2400 / 3200 / 800 | P0 · mixto · 800 · P2 → región de otro panel (no es perforación) | P0: χ 0/0, cerrada, normales mal 0, Δárea 0, arte en hueco 0/400<br>GLB: 0 errores, 68 triángulos (sin huecos 42) |
| real-caja-simple (N0-B) | 2 · 2999.999707 / 3000.000192 | 2 · 2900.000161 / 2999.999707 | P0 · hueco · 100.000031 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0.000066, arte en hueco 0/56<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |
| real-compuesto | 2 · 2999.999707 / 3000.000192 | 2 · 2900.000161 / 2999.999707 | P0 · hueco · 100.000031 · vacío → perforación | P0: χ 0/0, cerrada, normales mal 0, Δárea 0.000066, arte en hueco 0/56<br>GLB: 0 errores, 54 triángulos (sin huecos 28) |

Fallos del prototipo: ninguno
