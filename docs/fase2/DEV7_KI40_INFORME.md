# KI-40: uniones en T de la triangulación (caracterización)

**Fecha:** 2026-11-11 · **Alcance:** solo caracterización. **No se corrige nada.**
**Herramientas** (solo lectura; ninguna batería las ejecuta):
- `tests/tools/ki40-caracterizacion.mjs`: mallas reales de `src/scene`, con los dos motores y en 26 troqueles.
- `tests/tools/ki40-grietas.mjs`: rasterizado en banco, Chrome headless con el bundle real.

**Evidencia:** `docs/fase2/evidencia/dev7/ki40/` (`ki40-caracterizacion.json` y `.txt`, `ki40-grietas.json`).

## 1. Método: estanqueidad por topología, no por área ni por el validador

Para cada panel se recorren las aristas dirigidas de sus triángulos, con las posiciones cuantizadas a 1e-5 mm. Una malla es **estanca** solo si cada arista dirigida tiene exactamente una opuesta y ninguna se repite.

Las aristas sin opuesta se clasifican así:

| Clase | Definición |
|---|---|
| Unión en T | La arista a→b está cubierta en sentido contrario por una **cadena colineal** de aristas b→…→a que pasa por vértices intermedios (lado largo), o está **contenida** en una arista opuesta más larga (lado corto) |
| Abierta | Ninguna de las dos cosas: un borde real del sólido |

**Además se mide:**
- **Aristas repetidas:** la misma arista dirigida en dos triángulos; indica superposición o un pinzamiento.
- **Triángulos duplicados y degenerados.**
- **Orientación de cada triángulo, comprobada exactamente y sin sondas:**
  - caras horizontales: el signo de z;
  - paredes: el producto escalar con la normal exterior de la arista del contorno (CCW) o del anillo (CW) que las contiene, con tolerancia float32.
- **Astillas** (triángulos de altura < 1e-4 mm): se cuentan aparte, porque a esa escala la orientación no es determinable.
- **Plegado a 60°:** que la transformación de cada panel sea rígida.
- **GLB:** el validador del proyecto.

**Dos correcciones de método durante la caracterización**, ambas en la herramienta y no en el producto:
1. Una sonda geométrica fija de 1e-3 mm daba falsos positivos de orientación en astillas.
2. Una tolerancia de 1e-6 mm no admitía el redondeo float32 de las posiciones.

## 2. Resultado

En 26 troqueles × 2 motores, **ninguna malla tiene bordes realmente abiertos ni triángulos duplicados**. Las mallas no estancas son:

| Troquel | Motor | Paneles no estancos | Clase | Dónde |
|---|---|---|---|---|
| `huecos-a-0.05-entre-si` (dev.7) | Experimental v1.1 | 1 de 2 | **8 aristas en T**, 0 abiertas, 0 repetidas | Solo caras superior e inferior (4 + 4); **ninguna en las paredes de los anillos** |
| Caja botánica real (Illustrator) | Experimental (v1 = v1.1: sin anillos) | 1 de 13 | **6 aristas en T**, 0 abiertas, 0 repetidas | Solo caras (3 + 3) |
| Caja botánica real (Illustrator) | Legacy | 1 de 11 | **No es KI-40:** 6 aristas repetidas y 2 paredes (4,87 mm²) con la normal invertida; paredes duplicadas y enfrentadas | Panel 6 (→ **KI-41**) |
| Triple anidado | Legacy | 1 de 3 | **No es KI-40:** 4 repetidas y 4 normales invertidas (el legacy no resta los anillos y superpone paneles: KI-05 y KI-06) | — |
| Huecos que se tocan en un vértice (dev.7), rombo que toca el contorno, hueco que toca el pliegue en un vértice | Experimental y legacy | 1 por caso | **No es KI-40:** 2 aristas repetidas = la línea vertical de **pinzamiento**, la geometría correcta de un contacto puntual | Pared, en el vértice de contacto |

**El resto de casos, en los dos motores, son estancos:**
- los 12 de H0, los anidados, las islas y los casi tangentes;
- la rejilla y la caja botánica histórica.

**Astillas:** el motor experimental deja 20 triángulos de astilla en la caja botánica de Illustrator y 10 en la histórica. Son aristas de 2e-5 mm en vértices casi coincidentes tras el ajuste ε = 0,05 mm. El área que suman es despreciable (< 1e-5 mm²) y no forman ninguna unión en T ni ningún borde abierto.

## 3. Respuestas

| Pregunta | Respuesta | Grado |
|---|---|---|
| ¿Qué casos de dev.7 producen geometría no estanca? | Por uniones en T, solo `huecos-a-0.05-entre-si`: dos huecos con aristas colineales (y = 10 e y = 20). Además, los pinzamientos, que no son KI-40 | [MEDIDO] |
| ¿Cuáles ya tenían el defecto antes? | La caja botánica real con el motor experimental (RC y dev.6): 6 aristas en T. Su malla es byte a byte la de antes (GLB `6d618320…` / `e873a319…`). El legacy **no** tiene uniones en T en esos troqueles, sino otro defecto (KI-41). La corrección anterior de este registro decía que el legacy ya las tenía: era **inexacta** y se corrige | [MEDIDO] |
| ¿Introducen bordes abiertos, triángulos duplicados o normales incoherentes? | No: 0 bordes abiertos, 0 duplicados y 0 normales invertidas en las mallas afectadas por KI-40. Solo hay vértices de una cara sobre el interior de una arista de otro triángulo de la misma cara | [MEDIDO] |
| ¿Defectos visuales durante el plegado? | El plegado es una transformación rígida por panel (comprobada a 60°): la topología no cambia. **En plano**, 0 píxeles de fondo dentro del material, vistos desde arriba y desde abajo a 1024, 2048 y 4096 px (hasta 14,7 millones de píxeles de material). No se midió con el modelo plegado | [MEDIDO] en plano y en Chrome headless. [NO VERIFICADO] plegado en pantalla, rasterizador de CEP y de Dimension |
| ¿Afectan a las paredes de las perforaciones? | No: todas las uniones en T están en las caras horizontales y ninguna en una pared | [MEDIDO] |
| ¿El GLB sigue siendo conforme? | Sí: 0 errores del validador del proyecto en los 52 GLB. Una unión en T no viola glTF 2.0 (el formato no exige mallas estancas). El validador oficial de Khronos no está instalado (KI-02) | [MEDIDO] con el validador del proyecto. [NO VERIFICADO] con Khronos |
| ¿Afecta a Adobe Dimension u otros consumidores? | **No verificado.** Dimension no es programable desde el proyecto. Un visor que solo rasteriza no debería mostrar grietas (lo indica la sonda), pero los consumidores que exigen sólidos estancos (impresión 3D, operaciones booleanas, cálculo de volumen y algunos generadores de normales suavizadas) podrían tratar las uniones en T como bordes abiertos | [INFERENCIA] |

## 4. Clasificación y decisión

| Ámbito | ¿KI-40 bloquea? | Motivo |
|---|---|---|
| Validación CEP de dev.7 | **No** | Defecto anterior a dev.7, presente ya en el RC con el motor experimental. Sin bordes abiertos, sin efecto en la conformidad del GLB y sin grietas en banco. Se añade a la matriz CEP como observación (§F de la matriz) |
| Promoción del motor experimental | **Reserva que hay que resolver antes** | Si el GLB es para consumidores que exigen sólidos estancos, la promoción debería llevar una triangulación sin uniones en T o una fusión de vértices colineales, con su propia versión y huellas nuevas |
| Corrección | En una **versión posterior**, con autorización | Corregirlo cambia las mallas y los GLB de los modelos sin huecos (las referencias `6d618320…` y `e873a319…` y las del legacy si se aplica a todo), así que exige versión y huellas nuevas |

**Severidad:** Baja para la visualización y el GLB actual. **Media** para consumidores que exigen sólidos estancos, pendiente de verificar.
