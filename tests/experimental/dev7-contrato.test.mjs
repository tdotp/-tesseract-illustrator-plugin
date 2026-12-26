// dev.7.1 — Contrato PanelModel v1.1 (docs/fase2/DEV7_CONTRATO_HUECOS.md): regiones interiores `holes` por panel, producidas por el adaptador
// experimental SOLO bajo petición explícita. Comprueba, sobre los 12 casos de H0 y los adicionales del contrato (tests/lib/dev7-casos.mjs):
//   · v1 por defecto sin cambios; v1.1 = v1 + `holes` (sin `holes`, byte a byte v1; quitando `holes`, byte a byte v1)
//   · invariantes H-1…H-7; firma esperada de cada caso; identidad y orden canónico; determinismo frente al orden y el sentido de la entrada
//   · fachada del motor, selector y entrada del bundle: v1.1 solo cuando se pide y solo en modo activo; adyacencias, base y árbol iguales a v1
import { test, describe } from 'node:test'; import assert from 'node:assert/strict';
import * as E from '../../experimental/plegado/index.js';
import { createExperimentalEngine } from '../../experimental/integracion/motor-v1.js';
import { createLegacyEngine as crearSelector, CONFIRMACION_ACTIVO } from '../../experimental/integracion/selector.js';
import { createLegacyEngine as crearLegacy } from '../../src/core/engine.js';
import { CASOS_H0, CASOS_EXTRA, SIN_HUECOS, TODOS, EPS } from '../lib/dev7-casos.mjs';

const v11 = (d) => E.adaptarPanelModel(d, { eps: EPS, contrato: '1.1' });
const v1 = (d) => E.adaptarPanelModel(d, { eps: EPS });
const firmado = (s) => { const a = (ps) => { let r = 0; for (let i = 0; i < ps.length; i++) { const p = ps[i], q = ps[(i + 1) % ps.length]; r += p.x * q.y - q.x * p.y; } return r / 2; }; return a(s); };
const r3 = (x) => Math.round(x * 1e3) / 1e3;
const rel = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const sinHoles = (m) => JSON.parse(JSON.stringify(m), (k, v) => (v && typeof v === 'object' && !Array.isArray(v) && 'holes' in v && 'vertices' in v && 'edges' in v ? Object.fromEntries(Object.entries(v).filter(([kk]) => kk !== 'holes')) : v));
function sobreSegmento(p, a, b) { const cr = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x); if (Math.abs(cr) > 1e-9 * Math.max(1, Math.hypot(b.x - a.x, b.y - a.y))) return false; return p.x >= Math.min(a.x, b.x) - 1e-12 && p.x <= Math.max(a.x, b.x) + 1e-12 && p.y >= Math.min(a.y, b.y) - 1e-12 && p.y <= Math.max(a.y, b.y) + 1e-12; }
function dentroOEnBorde(p, v) { for (let i = 0; i < v.length; i++) if (sobreSegmento(p, v[i], v[(i + 1) % v.length])) return true; let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; }
const cruzan = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
function simple(v) { const k = new Set(v.map((p) => p.x + ',' + p.y)); if (k.size !== v.length) return false; for (let i = 0; i < v.length; i++) for (let j = i + 2; j < v.length; j++) { if (i === 0 && j === v.length - 1) continue; if (cruzan(v[i], v[(i + 1) % v.length], v[j], v[(j + 1) % v.length])) return false; } return true; }

// Invariantes H-1…H-7 del contrato; devuelve la firma del modelo
function verificarV11(m, m1) {
  assert.deepEqual(Object.keys(m).sort(), ['creaseEdges', 'creases', 'f2a2', 'panels']);
  assert.equal(JSON.stringify(sinHoles(m)), JSON.stringify(m1), 'quitando `holes`, v1.1 es byte a byte v1');
  const dueno = new Map(); const firma = []; const P = m.panels;
  P.forEach((p, i) => {
    const ks = Object.keys(p).sort(); if (!('holes' in p)) { assert.deepEqual(ks, ['area', 'centroid', 'edges', 'vertices']); return; }
    assert.deepEqual(ks, ['area', 'centroid', 'edges', 'holes', 'vertices']); assert.ok(Array.isArray(p.holes) && p.holes.length > 0, 'H-7: `holes` solo con anillos');
    let previo = null;
    p.holes.forEach((h, k) => {
      assert.deepEqual(Object.keys(h).sort(), ['area', 'contenido', 'edges', 'id', 'nivel', 'tipo', 'vertices']); assert.deepEqual(Object.keys(h.contenido).sort(), ['paneles', 'vacio']);
      assert.equal(h.id, `P${i}.H${k}`, 'identidad');
      const v = h.vertices; assert.ok(v.length >= 3 && v.every((q) => Number.isFinite(q.x) && Number.isFinite(q.y) && Object.keys(q).length === 2), 'H-1: ≥ 3 puntos finitos');
      assert.ok(firmado(v) < 0, 'H-1: CW'); assert.ok(simple(v), `H-1: ${h.id} simple`);
      const mn = v.reduce((a, q) => (q.x < a.x || (q.x === a.x && q.y < a.y) ? q : a)); assert.equal(v[0], mn, 'el primer vértice es el mínimo (x, y)');
      if (previo) assert.ok(previo.x < mn.x || (previo.x === mn.x && previo.y <= mn.y), 'orden canónico de los anillos'); previo = mn;
      assert.ok(v.every((q) => dentroOEnBorde(q, p.vertices)), 'H-1: dentro del contorno exterior');
      assert.equal(h.edges.length, v.length); h.edges.forEach((e, j) => { assert.equal(e.u, v[j]); assert.equal(e.v, v[(j + 1) % v.length]); assert.ok(e.type === 'boundary' || e.type === 'crease'); });
      const tipos = new Set(h.edges.map((e) => e.type)); assert.equal(h.tipo, tipos.size === 2 ? 'mixto' : tipos.has('crease') ? 'crease' : 'hueco', 'tipo = clase de sus bordes');
      assert.ok(h.area > 0 && rel(h.area, -firmado(v)), 'H-2: área del anillo');
      const ps = h.contenido.paneles; assert.ok(ps.every((j) => Number.isInteger(j) && j >= 0 && j < P.length && j !== i), 'contenido: índices v1 válidos'); assert.deepEqual(ps, [...ps].sort((a, b) => a - b), 'contenido ascendente');
      assert.ok(h.contenido.vacio >= 0, 'vacío ≥ 0'); assert.ok(rel(h.area, h.contenido.vacio + ps.reduce((s, j) => s + P[j].area, 0)) || Math.abs(h.area - h.contenido.vacio - ps.reduce((s, j) => s + P[j].area, 0)) <= 1e-9 * h.area, 'H-4: área = vacío + paneles dentro');
      for (const j of ps) { assert.ok(!dueno.has(j), `H-5: P${j} en el contenido de un solo anillo`); dueno.set(j, { panel: i, nivel: h.nivel }); }
    });
    assert.ok(rel(p.area - p.holes.reduce((s, h) => s + h.area, 0), m.f2a2.paneles[i].areaNeta), 'H-3: bruta − anillos = neta');
  });
  const prof = (j, vistos = new Set()) => { if (!dueno.has(j)) return 0; assert.ok(!vistos.has(j), 'H-5: sin ciclos de contenido'); vistos.add(j); return 1 + prof(dueno.get(j).panel, vistos); };
  P.forEach((p, i) => { if (dueno.has(i)) assert.equal(dueno.get(i).nivel, prof(i), `H-5: profundidad de P${i}`); for (const h of p.holes || []) { assert.equal(h.nivel, 1 + prof(i), `H-5: nivel de ${h.id}`); firma.push([h.tipo, r3(h.area), r3(h.contenido.vacio), h.contenido.paneles.length, h.nivel]); } });
  const neta = m.f2a2.paneles.reduce((s, x) => s + x.areaNeta, 0); assert.ok(Math.abs(neta - m.f2a2.conservacion.generadaMm2) <= 1e-6 * Math.max(1, neta), 'H-6: conservación');
  return firma.sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
}

describe('dev.7.1 · contrato v1.1: invariantes y firma (H0 y casos adicionales)', () => {
  for (const [n, c] of Object.entries(TODOS)) test(n, () => {
    const d = c.d(); const antes = JSON.stringify(d); const m = v11(d); assert.equal(JSON.stringify(d), antes, 'no muta la entrada');
    const f = verificarV11(m, v1(c.d()));
    assert.deepEqual(f, c.firma.map((x) => [x[0], r3(x[1]), r3(x[2]), x[3], x[4]]).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1)), 'firma');
    if (c.pinzado === 'exterior') assert.ok(m.f2a2.diagnosticos.some((g) => g.tipo === 'vertice-pinzado'), 'contorno exterior pinzado declarado');
  });
});

describe('dev.7.1 · compatibilidad con v1', () => {
  test('sin la opción, el adaptador sigue dando v1 exacto (ningún panel lleva `holes`) en todos los casos', () => {
    for (const [n, c] of Object.entries({ ...TODOS, ...SIN_HUECOS })) { const m = v1(c.d()); assert.ok(m.panels.every((p) => !('holes' in p)), n); assert.equal(JSON.stringify(m), JSON.stringify(E.adaptarPanelModel(c.d(), { eps: EPS, contrato: '1' })), n + ': contrato «1» = por defecto'); }
  });
  test('H-7: modelos sin anillos interiores ⇒ v1.1 idéntico byte a byte a v1', () => {
    for (const [n, c] of Object.entries(SIN_HUECOS)) assert.equal(JSON.stringify(v11(c.d())), JSON.stringify(v1(c.d())), n);
    for (const [n, c] of Object.entries(TODOS)) if (!c.firma.length) assert.equal(JSON.stringify(v11(c.d())), JSON.stringify(v1(c.d())), n);
  });
  test('adyacencias, base por defecto (área bruta, D5) y árbol de v1.1 = los de v1', () => {
    for (const [n, c] of Object.entries(TODOS)) {
      const a = v11(c.d()), b = v1(c.d()); const Aa = E.construirAdyacencias(a), Ab = E.construirAdyacencias(b);
      assert.equal(JSON.stringify(Aa.adyacencias), JSON.stringify(Ab.adyacencias), n); const ba = E.baseDefecto(a); assert.equal(ba, E.baseDefecto(b), n);
      assert.equal(JSON.stringify(E.construirArbolPlegado(a, Aa, ba).aristas), JSON.stringify(E.construirArbolPlegado(b, Ab, ba).aristas), n);
    }
  });
  test('opción de contrato inválida ⇒ entrada-invalida (opcion-contrato), sin adivinar', () => {
    const d = CASOS_H0['hueco-centrado'].d();
    for (const x of ['2', 1.1, 'v1.1', true]) assert.throws(() => E.adaptarPanelModel(d, { eps: EPS, contrato: x }), (e) => e.codigo === 'entrada-invalida' && e.diagnosticos.some((g) => g.codigo === 'opcion-contrato'), String(x));
  });
});

describe('dev.7.1 · identidad y determinismo', () => {
  const variantes = {
    'huecos en orden inverso': (d) => { d.holes = (d.holes || []).slice().reverse(); return d; },
    'trazados cerrados en sentido inverso': (d) => { for (const p of [d.outerBoundary, ...(d.holes || [])]) p.points.reverse(); return d; },
    'otro punto de partida en cada trazado cerrado': (d) => { for (const p of [d.outerBoundary, ...(d.holes || [])]) p.points.push(...p.points.splice(0, 1)); return d; },
    'pliegues en orden inverso': (d) => { d.creases = (d.creases || []).slice().reverse(); return d; },
  };
  for (const [n, c] of Object.entries(TODOS)) if (c.firma.length) test(n, () => {
    const ref = v11(c.d()); const anillos = (m) => JSON.stringify(m.panels.map((p) => p.holes || null));
    for (const [nv, f] of Object.entries(variantes)) {
      const m = v11(f(c.d())); if (JSON.stringify(m.panels.map((p) => p.area)) !== JSON.stringify(ref.panels.map((p) => p.area))) continue; // índices v1 distintos: no comparable
      assert.equal(anillos(m), anillos(ref), `${n} · ${nv}`);
    }
  });
});

describe('dev.7.1 · motor, selector y entrada del bundle', () => {
  const validate = crearLegacy({ log: () => {} }).validate;
  test('motor: por defecto v1 (= API directa v1); con contratoPanelModel «1.1», = API directa v1.1; valor inválido ⇒ TypeError', () => {
    for (const [n, c] of Object.entries(TODOS)) {
      assert.equal(JSON.stringify(createExperimentalEngine({ validate }).buildPanels(c.d())), JSON.stringify(v1(c.d())), n);
      assert.equal(JSON.stringify(createExperimentalEngine({ validate, contratoPanelModel: '1.1' }).buildPanels(c.d())), JSON.stringify(v11(c.d())), n + ' v1.1');
    }
    for (const x of ['2', 1.1, null]) assert.throws(() => createExperimentalEngine({ validate, contratoPanelModel: x }), TypeError, String(x));
  });
  test('selector: sombra ⇒ el legacy (sin `holes`); activo con contratoPanelModel «1.1» ⇒ v1.1; activo sin la opción ⇒ v1', () => {
    const d = () => CASOS_H0['anidados'].d();
    const s = crearSelector({ log: () => {}, contratoPanelModel: '1.1' }); const mS = s.buildPanels(d()); assert.ok(mS.panels.every((p) => !('holes' in p)), 'sombra: legacy');
    assert.ok(s.cambiarModo('activo', { confirmacion: CONFIRMACION_ACTIVO })); const mA = s.buildPanels(d()); assert.equal(JSON.stringify(mA), JSON.stringify(v11(d())), 'activo: v1.1');
    const t = crearSelector({ log: () => {} }); t.cambiarModo('activo', { confirmacion: CONFIRMACION_ACTIVO }); assert.equal(JSON.stringify(t.buildPanels(d())), JSON.stringify(v1(d())), 'activo sin la opción: v1');
  });
  test('entrada del bundle de producto: pide v1.1 (solo afecta al modo activo)', async () => {
    const { createLegacyEngine } = await import('../../experimental/integracion/entrada-cep.js');
    const s = createLegacyEngine({ log: () => {} }); try { assert.ok(s.cambiarModo('activo', { confirmacion: CONFIRMACION_ACTIVO })); const m = s.buildPanels(CASOS_H0['hueco-centrado'].d()); assert.ok(m.panels.some((p) => Array.isArray(p.holes)), 'v1.1 en el bundle'); }
    finally { delete globalThis.__tessMotorExperimental; }
  });
});

describe('dev.7.1 · geometría inválida: modelo v1.1 coherente con la discrepancia de conservación declarada, o error explícito (nunca material perdido en silencio)', () => {
  const { trazo, rect } = { trazo: (p, c) => ({ closed: c, points: p.map(([x, y]) => ({ anchor: { x, y }, left: { x, y }, right: { x, y } })) }), rect: (a, b, c, d) => ({ closed: true, points: [[a, b], [c, b], [c, d], [a, d]].map(([x, y]) => ({ anchor: { x, y }, left: { x, y }, right: { x, y } })) }) };
  const con = (holes) => () => { const d = CASOS_H0['hueco-descentrado'].d(); d.holes = holes; return d; };
  const COHERENTES = { // el núcleo aplica la regla par-impar; la entrada no es un troquel bien formado y la conservación lo declara (difRelativa ≠ 0)
    'lazo autointersecado (dos triángulos)': [con([trazo([[50, 20], [70, 60], [70, 20], [50, 60]], true)]), [['hueco', 200, 200, 0, 1], ['hueco', 200, 200, 0, 1]], true],
    'hueco fuera del contorno (pieza aparte)': [con([rect(100, 10, 110, 20)]), [], false],
    'hueco que cruza el contorno': [con([rect(70, 30, 90, 50)]), [], true],
    'hueco duplicado (se anula: pieza suelta dentro)': [con([rect(50, 20, 60, 30), rect(50, 20, 60, 30)]), [['hueco', 100, 0, 1, 1]], true],
  };
  for (const [n, [d, firma, discrepa]] of Object.entries(COHERENTES)) test(n, () => {
    const m = v11(d()); assert.deepEqual(verificarV11(m, v1(d())), firma.map((x) => [x[0], r3(x[1]), r3(x[2]), x[3], x[4]]));
    assert.equal(m.f2a2.conservacion.difRelativa !== 0, discrepa, `conservación declarada: ${JSON.stringify(m.f2a2.conservacion)}`);
  });
  test('trazado degenerado y anillo de área nula ⇒ ErrorPanelModel explícito (entrada-invalida, nucleo-incoherente)', () => {
    assert.throws(() => v11(con([trazo([[50, 20], [60, 20]], true)])()), (e) => e.codigo === 'entrada-invalida' && e.diagnosticos.some((g) => g.codigo === 'trazado-corto'));
    assert.throws(() => v11(con([trazo([[50, 20], [60, 20], [70, 20]], true)])()), (e) => e.codigo === 'nucleo-incoherente');
  });
});
