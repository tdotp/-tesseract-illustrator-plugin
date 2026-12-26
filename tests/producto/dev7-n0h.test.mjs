// dev.7 — Documento desechable N0-H (KI-05: ventana centrada) para la validación CEP: el SVG, su expected.json y el resultado esperado por panel con
// cada motor, recalculados aquí (no se confía en los valores escritos). No abre Illustrator.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { ROOT } from '../lib/fixtures.mjs'; import { setupEnv } from '../lib/a8.mjs';
import { DOCS_DEV7, dielineN0H, ESPERADO_N0H, MM_PER_PT } from '../../tools/illustrator/docs-dev7.mjs';
import * as E from '../../experimental/plegado/index.js'; import { createLegacyEngine } from '../../src/core/engine.js';
import { puntoEtiqueta, enMaterial, holguraEtiqueta } from '../../src/scene/three-utils.js'; import { createPanelMeshes } from '../../src/scene/panel-meshes.js'; import { createArtwork } from '../../src/scene/artwork.js';

const DIR = path.join(ROOT, 'tools/illustrator/docs-dev7'), D = DOCS_DEV7['N0-H'];
test('N0-H · el SVG y expected.json versionados son los que genera make-docs-dev7.mjs (reproducible, sin archivo de cliente)', () => {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'n0h-')); const copia = path.join(t, 'tools/illustrator'); fs.mkdirSync(copia, { recursive: true });
  for (const f of ['docs-dev7.mjs', 'make-docs-dev7.mjs']) fs.copyFileSync(path.join(ROOT, 'tools/illustrator', f), path.join(copia, f));
  execFileSync('node', [path.join(copia, 'make-docs-dev7.mjs')], { stdio: 'pipe' });
  for (const f of [D.archivo, 'expected.json']) assert.equal(fs.readFileSync(path.join(copia, 'docs-dev7', f), 'utf8'), fs.readFileSync(path.join(DIR, f), 'utf8'), f); fs.rmSync(t, { recursive: true, force: true });
});
test('N0-H · el SVG contiene exactamente el troquel (capas Cuts y Creases; coordenadas en mm = pt × 0,352778)', () => {
  const svg = fs.readFileSync(path.join(DIR, D.archivo), 'utf8'); const capa = (id) => [...new RegExp(`<g id="${id}">([\\s\\S]*?)</g>`).exec(svg)[1].matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  const pts = (dd) => dd.replace(/Z$/, '').slice(1).split('L').map((p) => p.split(',').map((v) => Number(v) * MM_PER_PT)); const d = dielineN0H(); const cerca = (a, b) => a.every((p, i) => Math.abs(p[0] - b[i][0]) < 1e-4 && Math.abs(p[1] - b[i][1]) < 1e-4);
  const cuts = capa('Cuts'), creases = capa('Creases'); assert.equal(cuts.length, 2); assert.equal(creases.length, 1);
  assert.ok(cerca(pts(cuts[0]), d.outerBoundary.points.map((q) => [q.anchor.x, q.anchor.y])), 'contorno'); assert.ok(cerca(pts(cuts[1]), d.holes[0].points.map((q) => [q.anchor.x, q.anchor.y])), 'ventana');
  assert.ok(cerca(pts(creases[0]), d.creases[0].points.map((q) => [q.anchor.x, q.anchor.y])), 'pliegue'); assert.deepEqual(D.esLayers, ['Cuts', 'Creases']); assert.match(svg, /viewBox="0 0 340\.157266 340\.157266"/, 'mesa de 120 × 120 mm');
});
test('N0-H · resultado esperado con el motor experimental v1.1 (KI-05 resuelto) y con el legacy (KI-05 preservado), recalculado', () => {
  const X = ESPERADO_N0H.experimental, m = E.adaptarPanelModel(dielineN0H(), { eps: 0.05, contrato: '1.1' });
  assert.equal(m.panels.length, X.paneles); assert.deepEqual(m.panels.map((p) => p.area), X.bruta); assert.deepEqual(m.f2a2.paneles.map((p) => p.areaNeta), X.neta);
  assert.deepEqual(m.panels[X.panelPerforado].holes.map(({ id, tipo, area, contenido, nivel }) => ({ id, tipo, area, contenido, nivel })), X.anillos); assert.ok(!m.panels[1].holes);
  const p0 = m.panels[X.panelPerforado]; assert.deepEqual(p0.centroid, X.centroideP0); assert.equal(!enMaterial(p0.centroid, p0), X.centroideEnVentana, 'el centroide cae en la ventana');
  const q = puntoEtiqueta(p0); assert.deepEqual(q, X.etiquetaP0); assert.ok(enMaterial(q, p0)); assert.ok(holguraEtiqueta(q, [p0.vertices, ...p0.holes.map((h) => h.vertices)]) >= X.holguraEtiquetaMinMm, 'etiqueta con holgura');
  assert.equal(E.baseDefecto(m), X.baseDefecto);
  const L = createLegacyEngine({ log: () => {} }).buildPanels(dielineN0H()); assert.equal(L.panels.length, ESPERADO_N0H.legacy.paneles); assert.deepEqual(L.panels.map((p) => p.area), ESPERADO_N0H.legacy.areas);
});
test('N0-H · selección: un rayo por el centro de la ventana no toca ningún panel; sobre el material de P0, solo P0', () => {
  setupEnv(); const THREE = globalThis.THREE; const pd = E.adaptarPanelModel(dielineN0H(), { eps: 0.05, contrato: '1.1' });
  const S = { scene3d: new THREE.Scene(), panelMeshes: [], currentThicknessMm: 0.25, currentBasePanelIndex: 0, currentArtState: null, creasePickables: [], creaseVisuals: [], panelGroupMap: [], panelLabelSprites: [], foldRoot: null, foldBridgeGroup: null };
  const art = createArtwork(S, { refreshPanelMaterials() {} }); createPanelMeshes(S, { log() {}, getPanelShellHex: () => '#ccc', getEdgeLineHex: () => '#888', applyArtworkToScene: art.applyArtworkToScene, disposeLabelCache() {}, disposeCreaseVisuals() {} }).build3DFromPanels(pd, null); S.scene3d.updateMatrixWorld(true);
  const rayo = ({ x, y }) => [...new Set(new THREE.Raycaster(new THREE.Vector3(x - S.foldData.center.x, y - S.foldData.center.y, 5), new THREE.Vector3(0, 0, -1)).intersectObjects(S.panelMeshes, false).map((h) => h.object.userData.panelIndex))];
  const sel = ESPERADO_N0H.experimental.seleccion; assert.deepEqual(rayo(sel.ventana), []); assert.deepEqual(rayo(sel.materialP0), [sel.materialP0.elige]);
});
