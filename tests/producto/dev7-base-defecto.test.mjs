// dev.7 — Caracterización (no especificación) de la base por defecto con áreas brutas NOMINALMENTE iguales (N0-H: 2 paneles de 40 × 80 mm).
// En banco la base es P1 y en CEP real fue P0. Esta prueba fija el comportamiento ACTUAL y su causa, sin cambiar la política (área bruta):
//   · experimental `baseDefecto`: mayor área bruta con comparación estricta; solo con igualdad EXACTA desempata por el menor vértice mínimo;
//   · por tanto es determinista (misma entrada → misma base), pero un empate nominal se decide por los últimos bits de las coordenadas extraídas.
// Modelos de coordenadas: mm exactos (banco); px del SVG × PT en float64; px redondeados a float32 antes de × PT (hipótesis no demostrada de cómo
// guarda Illustrator las coordenadas; reproduce la elección de CEP).
import test from 'node:test'; import assert from 'node:assert/strict';
import { dielineN0H, MM_PER_PT } from '../../tools/illustrator/docs-dev7.mjs'; import * as E from '../../experimental/plegado/index.js';

const PX = (mm) => +(mm / MM_PER_PT).toFixed(6);
const mapa = (d, f) => { const t = (tr) => ({ ...tr, points: tr.points.map((q) => { const k = (p) => { const [x, y] = f(p.x, p.y); return { x, y }; }; return { ...q, anchor: k(q.anchor), left: k(q.left), right: k(q.right) }; }) });
  return { ...d, outerBoundary: t(d.outerBoundary), holes: d.holes.map(t), creases: d.creases.map(t) }; };
function base(f) { const m = E.adaptarPanelModel(mapa(dielineN0H(), f), { eps: 0.05, contrato: '1.1' }); const perf = m.panels.findIndex((p) => p.holes && p.holes.length);
  return { base: E.baseDefecto(m), perforado: perf, delta: m.panels[perf].area - m.panels[1 - perf].area }; }

test('banco (mm exactos): áreas brutas idénticas; desempate especificado por el menor vértice mínimo → P1 (sin hueco)', () => {
  const r = base((x, y) => [x, y]); assert.equal(r.delta, 0); assert.equal(r.base, 1); assert.notEqual(r.base, r.perforado);
});

test('SVG px × PT en float64: el perforado queda 4,5e-13 mm² por debajo → P1, sin llegar al desempate', () => {
  const r = base((x, y) => [PX(x) * MM_PER_PT, -PX(y) * MM_PER_PT]); assert.ok(r.delta < 0 && r.delta > -1e-9); assert.equal(r.base, 1);
});

test('px redondeados a float32 antes de × PT: el perforado queda 2,15e-4 mm² por encima → P0, la elección observada en CEP', () => {
  const r = base((x, y) => [Math.fround(PX(x)) * MM_PER_PT, -Math.fround(PX(y)) * MM_PER_PT]); assert.ok(r.delta > 2e-4 && r.delta < 2.3e-4); assert.equal(r.base, r.perforado); assert.equal(r.base, 0);
});

test('determinista: la misma entrada da siempre la misma base (100 repeticiones por modelo)', () => {
  for (const f of [(x, y) => [x, y], (x, y) => [Math.fround(PX(x)) * MM_PER_PT, -Math.fround(PX(y)) * MM_PER_PT]]) { const b0 = base(f).base; for (let i = 0; i < 100; i++) assert.equal(base(f).base, b0); }
});
