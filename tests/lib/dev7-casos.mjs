// dev.7 — Casos de geometría perforada compartidos por las pruebas del contrato v1.1, de la escena y del GLB.
// Los 12 de H0 (tests/h0/h0-huecos.mjs, misma construcción) y los adicionales del contrato (§5 de docs/fase2/DEV7_CONTRATO_HUECOS.md).
// `firma` = lo que el contrato v1.1 debe dar: por cada anillo, [tipo, área, vacío, número de paneles dentro, nivel], ordenado.
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, holeCase, gridDieline } from './fixtures.mjs'; import { dielineN0H } from '../../tools/illustrator/docs-dev7.mjs';

const pt = (x, y) => ({ anchor: { x, y }, left: { x, y }, right: { x, y } });
export const trazo = (pts, closed) => ({ closed, points: pts.map(([x, y]) => pt(x, y)) });
export const rect = (x0, y0, x1, y1) => trazo([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true);
const base = (holes = [], extra = {}) => { const d = holeCase(false); d.holes = holes; return Object.assign(d, extra); }; // 2 paneles 40×80, crease en x=40
const real = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/illustrator-real', f), 'utf8'));
export const EPS = 0.05;

export const CASOS_H0 = {
  'hueco-centrado': { d: () => holeCase(true), firma: [['hueco', 800, 800, 0, 1]] },
  'hueco-descentrado': { d: () => holeCase(false), firma: [['hueco', 200, 200, 0, 1]] },
  'varios-huecos': { d: () => base([rect(45, 10, 55, 30), rect(60, 50, 75, 70), rect(50, 40, 55, 45)]), firma: [['hueco', 25, 25, 0, 1], ['hueco', 200, 200, 0, 1], ['hueco', 300, 300, 0, 1]] },
  'anidados': { d: () => base([rect(45, 10, 75, 70), rect(55, 30, 65, 50), rect(58, 38, 62, 42)]), firma: [['hueco', 16, 16, 0, 2], ['hueco', 1800, 1600, 1, 1]] },
  'borde-0.3': { d: () => base([rect(60, 30, 79.7, 50)]), firma: [['hueco', 394, 394, 0, 1]] },
  'borde-0.6': { d: () => base([rect(60, 30, 79.4, 50)]), firma: [['hueco', 388, 388, 0, 1]] },
  'pliegue-0.3': { d: () => base([rect(40.3, 30, 55, 50)]), firma: [['hueco', 294, 294, 0, 1]] },
  'cruzado-por-pliegue': { d: () => base([rect(30, 30, 50, 50)]), firma: [] },
  'contorno-de-pliegues': { d: () => { const d = base(); d.creases.push(trazo([[50, 20], [70, 20]], false), trazo([[70, 20], [70, 60]], false), trazo([[70, 60], [50, 60]], false), trazo([[50, 60], [50, 20]], false)); return d; }, firma: [['crease', 800, 0, 1, 1]] },
  'solapa-mixto': { d: () => { const d = base(); d.cutLines = [{ geom: trazo([[50, 20], [70, 20], [70, 60], [50, 60]], false) }]; d.creases.push(trazo([[50, 20], [50, 60]], false)); return d; }, firma: [['mixto', 800, 0, 1, 1]] },
  'real-caja-simple (N0-B)': { d: () => real('ill-real-caja-simple.dieline.json'), firma: [['hueco', 100, 100, 0, 1]] },
  'real-compuesto': { d: () => real('ill-real-compuesto.dieline.json'), firma: [['hueco', 100, 100, 0, 1]] },
};
// Profundidad: en «anidados» la isla tiene profundidad 1 (está en el contenido de un anillo de nivel 1) y su propio hueco es de nivel 2.
export const CASOS_EXTRA = {
  'triple-anidado': { d: () => base([rect(42, 2, 78, 78), rect(46, 6, 74, 74), rect(50, 10, 70, 70), rect(54, 14, 66, 66)]), firma: [['hueco', 1200, 576, 1, 2], ['hueco', 2736, 832, 1, 1]] },
  'dos-islas': { d: () => base([rect(45, 10, 75, 70), rect(48, 20, 58, 30), rect(62, 40, 72, 60)]), firma: [['hueco', 1800, 1500, 2, 1]] },
  'isla-toca-hueco': { d: () => base([rect(45, 10, 75, 70), rect(45, 30, 55, 50)]), firma: [['hueco', 1800, 1600, 1, 1]] },
  'huecos-tocan-vertice': { d: () => base([rect(45, 10, 55, 20), rect(55, 20, 65, 30)]), firma: [['hueco', 100, 100, 0, 1], ['hueco', 100, 100, 0, 1]], pinzado: 'anillos' },
  'huecos-comparten-arista': { d: () => base([rect(45, 10, 55, 20), rect(55, 10, 65, 20)]), firma: [['hueco', 200, 200, 0, 1]] },
  'hueco-a-0.05': { d: () => base([rect(60, 30, 79.95, 50)]), firma: [['hueco', 399, 399, 0, 1]] },
  'hueco-a-0.01': { d: () => base([rect(60, 30, 79.99, 50)]), firma: [['hueco', 399.8, 399.8, 0, 1]] },
  'huecos-a-0.05-entre-si': { d: () => base([rect(45, 10, 55, 20), rect(55.05, 10, 65, 20)]), firma: [['hueco', 99.5, 99.5, 0, 1], ['hueco', 100, 100, 0, 1]], uniones: 'T' }, // aristas colineales: earcut r132 deja uniones en T (KI-40)
  'rombo-toca-contorno': { d: () => base([trazo([[70, 50], [80, 40], [70, 30], [60, 40]], true)]), firma: [], pinzado: 'exterior' },
  'comparte-arista-con-contorno': { d: () => base([rect(60, 30, 80, 50)]), firma: [] },
  'n0h-ventana-centrada': { d: () => dielineN0H(), firma: [['hueco', 800, 800, 0, 1]] }, // documento desechable N0-H (tools/illustrator/docs-dev7.mjs), KI-05
  'hueco-toca-pliegue-en-vertice': { d: () => base([trazo([[40, 40], [50, 30], [60, 40], [50, 50]], true)]), firma: [], pinzado: 'exterior' },
};
// Modelos sin anillos interiores: v1.1 debe ser byte a byte v1 (H-7).
export const SIN_HUECOS = {
  'rejilla 3×3': { d: () => gridDieline(3) },
  'caja-botanica real (Illustrator)': { d: () => real('ill-real-caja-botanica.dieline.json') },
  'caja-botanica real (histórica)': { d: () => JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/real/caja-botanica-real.dieline.json'), 'utf8')) },
};
export const TODOS = { ...CASOS_H0, ...CASOS_EXTRA };
