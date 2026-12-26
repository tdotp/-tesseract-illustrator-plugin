# dev.7.0: contrato `PanelModel v1.1` con regiones interiores (`holes`)

**Fecha:** 2026-11-11 · **Autorización:** dev.7, 2026-11-11 · **Base:** decisiones D1–D5 (`DEV7_PROPUESTA_HUECOS.md` §2 bis y §2 ter) y diagnóstico H0.
**Estado:** especificación definitiva para la implementación en banco. **Sustituye a la forma propuesta en §2 ter**, que no podía representar una isla dentro de un hueco con la propiedad binaria `ocupacion: 'vacio' | 'panel'`.

## 1. Versión y compatibilidad

| Aspecto | Regla |
|---|---|
| Versión | `PanelModel v1.1`: v1 más un campo **opcional** por panel, `holes` |
| Quién la produce | Solo el adaptador experimental, y **solo si se pide**: `adaptarPanelModel(d, { contrato: '1.1' })` y `createExperimentalEngine({ contratoPanelModel: '1.1' })`. Sin la opción, la salida es v1 **exacta**, byte a byte la de hoy |
| Por qué es opcional | Las pruebas de F2A-2 (`f2a2-adaptador.test.mjs`: paneles v1 sin campos extra) y de F2A-3 (`f2a3-motor.test.mjs`: fachada = API directa byte a byte) fijan v1 y **no se relajan**. v1.1 es una versión aparte, con sus propias pruebas |
| Quién la pide | Solo el bundle de producto: `experimental/integracion/entrada-cep.js` configura el selector con `contratoPanelModel: '1.1'` |
| Motor | El experimental, y solo en modo activo (D1). El legacy no produce `holes`; el motor predeterminado sigue siendo el legacy en sombra |
| Panel sin anillos interiores | **No lleva la clave `holes`**. Un modelo sin anillos es idéntico a v1 en todos los bytes |
| Consumidores sin soporte | Ignoran `holes` y obtienen el comportamiento de hoy |

## 2. Forma

```
Panel v1.1 = Panel v1 + { holes?: Hole[] }       // presente solo si el panel tiene al menos un anillo interior

Hole = {
  id:        string,                 // 'P<i>.H<k>' — i = índice v1 del panel propietario; k = orden canónico (§4)
  vertices:  Point[],                // anillo CERRADO implícito, CW, ≥ 3 puntos, sin repetir el primero, SIMPLE (§5)
  edges:     { u, v, type }[],       // como Panel.edges: type 'boundary' (corte) | 'crease'; edges[k] = vertices[k] → vertices[k+1]
  tipo:      'hueco' | 'crease' | 'mixto',   // clase de sus bordes: solo corte | solo pliegue | ambos (como f2a2 y H0)
  area:      number,                 // > 0, área que encierra el anillo (mm²)
  contenido: {
    paneles: number[],               // índices v1 de los paneles DIRECTAMENTE dentro del anillo (§3), ascendentes
    vacio:   number,                 // área vacía directamente dentro: area − Σ panels[j].area (bruta) de esos paneles; ≥ 0
  },
  nivel:     number,                 // profundidad de la región interior = 1 + profundidad del panel propietario
}
```

**Coordenadas:** las de `panels[i].vertices`: mm del troquel, Y hacia arriba, sin centrar ni escalar. La escena aplica el mismo centrado que al contorno exterior.

**Orientación:** exterior CCW (v1) y anillos CW, como `f2a2.paneles[i].huecos`. El contrato no normaliza en silencio: quien necesite otra orientación la invierte.

**Área del panel:** `area` sigue siendo la bruta (D5). La neta es `area − Σ holes[k].area` y coincide con `f2a2.paneles[i].areaNeta`.

## 3. Regiones excluidas, contenido y anidamiento

Un anillo interior delimita una **región excluida** del panel propietario: su malla, su arte y su área neta no la incluyen (D3). Lo que hay dentro se describe **explícitamente**; nunca se deduce de la paridad.

| Caso | `tipo` | `contenido` | Interpretación |
|---|---|---|---|
| Hueco simple | `hueco` | `paneles: []`, `vacio = area` | Perforación |
| Varios huecos independientes | `hueco` cada uno | Cada uno, su contenido | Perforaciones |
| Hueco con una isla dentro | `hueco` | `paneles: [isla]`, `vacio = area − area(isla)` | Perforación alrededor de una pieza aparte |
| Hueco dentro de la isla (anidado) | Hueco **de la isla** (`id` `P<isla>.H…`) | `paneles: []` | Perforación de la isla, un nivel más abajo |
| Región delimitada por pliegues | `crease` | `paneles: [interior]`, `vacio = 0` | Ocupada por otro panel; no es perforación |
| Solapa (corte en U cerrado por un pliegue) | `mixto` | `paneles: [solapa]`, `vacio = 0` | Ocupada por otro panel |
| Ventana con una solapa menor | `mixto` | `paneles: [solapa, …]`, `vacio > 0` | Ocupada en parte y perforada en parte |

**Definiciones:**
- **Perforación (ventana visible):** `contenido.vacio > 0`.
- **Región ocupada:** `contenido.paneles.length > 0`. Puede ser a la vez ocupada y perforada.
- **Directamente dentro:** el panel está dentro del anillo y no está dentro de ningún anillo de otro panel que también esté dentro de este. Los niveles inferiores se describen en los `holes` de los paneles interiores, así que el anidamiento forma un **árbol** y es arbitrariamente profundo.
- **Profundidad de un panel:** 0 si no está en el `contenido` de ningún anillo; si no, el `nivel` del anillo que lo contiene.

**Paridad topológica:**
- La paridad par-impar del núcleo (`f2a2`, contornos de corte cerrados) decide qué regiones son material.
- El contrato **no** expone la paridad como regla de ocupación, porque una región delimitada por pliegues es material en un nivel impar.
- Lo que expone: la profundidad (`nivel`) y el contenido explícito. Con solo cortes cerrados, como en el caso de anidados de H0, los paneles quedan en profundidades 0, 2, 4… y el vacío ocupa los niveles impares. Es un caso particular, no una regla del contrato.

## 4. Identidad y determinismo

| Elemento | Regla |
|---|---|
| Propietario | Un anillo pertenece a un único panel: el de la cara cuyo borde forma. Un hueco cruzado por un pliegue no es un anillo, sino muescas en los contornos exteriores de dos paneles (H0) |
| Orden `k` | Ascendente por el vértice mínimo (x, y) del anillo; si empata, por área y después por el número de vértices. No depende del orden de los trazados de la entrada |
| Primer vértice del anillo | El vértice mínimo (x, y), recorriendo en CW. Así `vertices` no depende del punto de partida del núcleo |
| `contenido.paneles` | Índices v1, ascendentes; los índices v1 ya son canónicos (F2A-2) |
| Determinismo | Misma entrada geométrica, aunque los trazados estén en otro orden: mismos `holes` byte a byte |

## 5. Contornos tangentes y casi tangentes

| Situación | Representación |
|---|---|
| Hueco a cualquier distancia positiva del contorno o de otro hueco (0,6, 0,3, 0,05 y 0,01 mm comprobados) | Anillo propio, con su área exacta |
| Hueco que comparte una arista con el contorno exterior | No es un anillo: el contorno exterior v1 incluye la muesca (núcleo) |
| Dos huecos que comparten una arista | Un solo anillo: la arista común queda dentro del vacío |
| Dos huecos que se tocan en **un vértice** | El núcleo da un anillo pinzado («en ocho»). v1.1 lo **parte** por el vértice repetido, usando la identidad exacta del vértice del núcleo, en anillos simples CW. Cada uno lleva su `id` y su contenido. Si al partir quedara un bucle que no es CW, no se parte y se detiene la construcción (§6) |
| Hueco que toca el contorno exterior en **un vértice** | No es un anillo: el contorno exterior v1 queda pinzado y lleva el diagnóstico `vertice-pinzado` del núcleo. La escena debe triangularlo. Lo cubren las pruebas de malla |
| Una isla que comparte arista con su hueco | Isla separada por corte: está en `contenido.paneles` del anillo |

## 6. Invariantes

Se comprueban al producir v1.1. Si una no se cumple, la construcción experimental falla con `ErrorPanelModel('adaptador-incoherente')`: en modo activo, el selector aplica su fallback atómico al legacy. **Nunca** se entrega un anillo dudoso.

| # | Invariante | Tolerancia |
|---|---|---|
| H-1 | Cada `holes[k].vertices` es CW, simple, con ≥ 3 puntos finitos y está dentro del contorno exterior del panel | Exacta (identidad de vértices del núcleo) |
| H-2 | `holes[k].area = |área con signo de vertices|` y `> 0` | 1e-9 relativa |
| H-3 | `panels[i].area − Σ holes.area = f2a2.paneles[i].areaNeta` | La del adaptador (1e-9 relativa) |
| H-4 | `holes[k].area = contenido.vacio + Σ panels[j].area` de `contenido.paneles` | 1e-9 relativa; un `vacio` dentro de la tolerancia se escribe 0 |
| H-5 | Cada panel está en el `contenido` de **un** anillo como mucho; la relación de contenido es un árbol (sin ciclos); `nivel` = 1 + profundidad del propietario | Exacta |
| H-6 | Conservación: `Σ` áreas netas = el material del núcleo (`f2a2.conservacion`) | La del adaptador |
| H-7 | Sin anillos: sin clave `holes`; el modelo es byte a byte el de v1 | Exacta |

## 7. Cómo se calcula (sin recalcular topología fuera del núcleo)

El adaptador ya separa los anillos de cada panel con las semiaristas del arreglo exacto (`f2a2.detalle`). Para v1.1 solo **lee** esa topología:

1. **Región al otro lado de cada semiarista del anillo:** `caras.reg(h.tw.ciclo)`.
2. **Interior del anillo:** recorrido en anchura sobre las regiones, sin cruzar el propio anillo. Entra en las islas (`ciclos[c].contenidaEn`) de cada región visitada.
3. **Material:** son paneles las regiones acotadas de paridad impar (`caras.par`) que ya son paneles v1.
4. **Panel que contiene a cada panel:** el anillo de menor área entre los que lo contienen.

Ni la escena ni el arte recalculan nada: consumen `holes`.

## 8. Casos de H0 representados (condición de parada no activada)

| Caso H0 | Anillos v1.1 |
|---|---|
| Hueco centrado (KI-05) / descentrado (KI-06) | 1 `hueco`, vacío |
| Varios huecos | 3 `hueco`, vacíos |
| Anidados | P0: 1 `hueco` con `paneles: [isla]` y `vacio` 1600; la isla: 1 `hueco` vacío (nivel 2) |
| Borde a 0,3 y 0,6 mm; pliegue a 0,3 mm | 1 `hueco`, vacío |
| Cruzado por el pliegue | Ninguno (muescas) |
| Contorno de pliegues | 1 `crease`, `paneles: [interior]`, `vacio` 0 |
| Solapa | 1 `mixto`, `paneles: [solapa]`, `vacio` 0 |
| N0-B y compuesto reales | 1 `hueco`, vacío |

Los casos adicionales de §5 y el triple anidamiento también se representan. Las pruebas de dev.7.1 lo comprueban.
