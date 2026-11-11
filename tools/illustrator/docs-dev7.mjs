// dev.7 — Documento DESECHABLE N0-H (KI-05: ventana centrada) para la validación CEP de la geometría perforada. Conjunto APARTE de los del Nivel 0
// (tools/illustrator/docs-prueba.mjs), que no cambia: su batería histórica recorre exactamente esos documentos.
// Mismas convenciones que docs-prueba.mjs: 1 px del SVG = 1 pt (1 mm = 2,834645669 pt), cada <g id> de primer nivel es una capa, margen de 20 mm,
// coordenadas sin invertir. El troquel es SIMÉTRICO en y, así que el resultado no depende del sentido del eje y al importar.
//   Contorno: cuadrado 80 × 80 mm, de (20, 20) a (100, 100) mm. Pliegue: x = 60 mm, de y = 20 a 100 (dos paneles de 40 × 80 mm).
//   Ventana: 20 × 40 mm, de (70, 40) a (90, 80) mm, centrada en el panel derecho: su centroide (80, 60) cae DENTRO de la ventana (KI-05).
export const MM_PER_PT = 0.352778; const PX = (mm) => +(mm / MM_PER_PT).toFixed(6);
const pt = (x, y) => ({ anchor: { x, y }, left: { x, y }, right: { x, y } }); const trazo = (ps, closed) => ({ closed, points: ps.map(([x, y]) => pt(x, y)) });
const dPath = (b) => `M${b.points.map((q) => `${PX(q.anchor.x)},${PX(q.anchor.y)}`).join('L')}${b.closed ? 'Z' : ''}`;

export function dielineN0H() {
  return { version: '1.0', units: 'mm', thickness_mm: 0.25, outerBoundary: trazo([[20, 20], [100, 20], [100, 100], [20, 100]], true),
    holes: [trazo([[70, 40], [90, 40], [90, 80], [70, 80]], true)], cutLines: [], creases: [trazo([[60, 20], [60, 100]], false)], meta: { synthetic: true, documento: 'N0-H' } };
}
function svgN0H() {
  const d = dielineN0H(), W = PX(120), H = PX(120), cut = 'fill="none" stroke="#28aae1" stroke-width="0.75"', crease = 'fill="none" stroke="#d3195b" stroke-width="0.5"';
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n  <g id="Creases">\n${d.creases.map((c) => `    <path ${crease} d="${dPath(c)}"/>`).join('\n')}\n  </g>\n  <g id="Cuts">\n${[d.outerBoundary, ...d.holes].map((c) => `    <path ${cut} d="${dPath(c)}"/>`).join('\n')}\n  </g>\n</svg>\n`;
}

// Resultado esperado (calculado con los motores del repositorio sobre dielineN0H(); tests/producto/dev7-n0h.test.mjs lo recalcula y lo exige).
export const ESPERADO_N0H = {
  experimental: { paneles: 2, panelPerforado: 0, bruta: [3200, 3200], neta: [2400, 3200], anillos: [{ id: 'P0.H0', tipo: 'hueco', area: 800, contenido: { paneles: [], vacio: 800 }, nivel: 1 }],
    centroideP0: { x: 80, y: 60 }, centroideEnVentana: true, etiquetaP0: { x: 69.99421296296296, y: 89.98842592592592 }, holguraEtiquetaMinMm: 9.9, baseDefecto: 1,
    seleccion: { ventana: { x: 80, y: 60, elige: null }, materialP0: { x: 65, y: 60, elige: 0 } } },
  legacy: { paneles: 2, areas: [6400, 3200], nota: 'KI-05: el panel con la ventana se pierde y la cara exterior (6400 mm²) se cuela como panel; KI-06: sin perforación' },
};
export const DOCS_DEV7 = {
  'N0-H': { archivo: 'N0-H_ventana_centrada.svg', desc: 'KI-05: troquel 80×80 mm con un pliegue en x = 60 y una ventana de 20×40 mm centrada en el panel derecho (su centroide cae dentro de la ventana). Capas Cuts y Creases; sin arte.',
    esLayers: ['Cuts', 'Creases'], maxGroupDepth: { Cuts: 0, Creases: 0 }, cutLayer: 'Cuts', creaseLayer: 'Creases', extractError: null, extractExpect: null, artboardMm: [120, 120], art: null,
    dieline: dielineN0H(), svg: svgN0H(), esperado: ESPERADO_N0H },
};
