// dev.8 — Cartones texturizados con los módulos REALES (src/scene/materials.js, panel-meshes.js, artwork.js, src/fold/folding.js, src/export) y
// three.js r132 en Node: presets y espesores, superficies frente/dorso/canto, UV de material (sin tocar los del arte), canto corrugado con la
// dirección del canal, ventanas de dev.7, plegado, caché y liberación de texturas, modo liso intacto y GLB por grupos.
// LÍMITE: sin DOM real (TextureLoader no carga imágenes en Node: la textura queda sin imagen; para el GLB se le pone un lienzo simulado). El aspecto
// en el visor se comprueba aparte, en banco (Chrome) y, con autorización, en Illustrator CEP real.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { ROOT } from '../lib/fixtures.mjs'; import { setupEnv, loadExporter } from '../lib/a8.mjs'; import { validarGLB } from '../lib/glb-conformidad.mjs'; import { parseGLB, readAccessor } from '../lib/glb.mjs';
import { createPanelMeshes } from '../../src/scene/panel-meshes.js'; import { createArtwork } from '../../src/scene/artwork.js'; import { createFolding } from '../../src/fold/folding.js'; import { createMaterials } from '../../src/scene/materials.js';
import { createAppState } from '../../src/app/state.js';
import { MATERIAL_PRESETS, STOCK_TEXTURES, STOCK_FLUTE_PITCH_PER_THICKNESS, STOCK_TINT } from '../../src/config/look.js';
import * as E from '../../experimental/plegado/index.js'; import { TODOS, SIN_HUECOS, EPS } from '../lib/dev7-casos.mjs';

setupEnv(); const THREE = globalThis.THREE;
const STOCKS = { paperboard320: 0.32, paperboard425: 0.425, paperboard520: 0.52, paperboard620: 0.62, corrugatedF: 0.8, corrugatedE: 1.6, corrugatedB: 3.2, corrugatedC: 4.0, corrugatedA: 4.8 };
const CAJA = SIN_HUECOS['caja-botanica real (Illustrator)'], N0B = TODOS['real-caja-simple (N0-B)'], HUECO = TODOS['hueco-centrado'];
const v11 = (c) => E.adaptarPanelModel(c.d(), { eps: EPS, contrato: '1.1' });

function escena(pd, { preset = 'white', espesor = 0.25, arte = false } = {}) {
  const S = createAppState(); Object.assign(S, { scene3d: new THREE.Scene(), currentThicknessMm: espesor, currentMaterialPreset: preset });
  const M = createMaterials(S); const art = createArtwork(S, { refreshPanelMaterials: M.refreshPanelMaterials });
  if (arte) { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of pd.panels) for (const v of p.vertices) { x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const rect = { left: x0 - 10, top: y1 + 10, width: x1 - x0 + 20, height: y1 - y0 + 20 }; const tex = (id) => new THREE.Texture(new globalThis.HTMLCanvasElement(64, 64, id));
    S.currentArtState = { front: { texture: tex('frente-dev8'), rect }, back: { texture: tex('dorso-dev8'), rect } }; }
  const pm = createPanelMeshes(S, { log() {}, getPanelShellHex: M.getPanelShellHex, getEdgeLineHex: M.getEdgeLineHex, applyArtworkToScene: art.applyArtworkToScene, disposeLabelCache() {}, disposeCreaseVisuals() {} });
  pm.build3DFromPanels(pd, null); return { S, M, pm };
}
function plegar(S, pd, angulo) {
  const A = E.construirAdyacencias(pd), base = E.baseDefecto(pd), arbol = E.construirArbolPlegado(pd, A, base).aristas;
  Object.assign(S, { currentPanelData: pd, foldTree: arbol, foldAngles: arbol.map(() => angulo), foldCenter: S.foldData.center, currentBasePanelIndex: base });
  createFolding(S, { makePanelLabelSprite: () => new THREE.Sprite(new THREE.SpriteMaterial()), refreshPanelMaterials() {}, rebuildCreaseVisuals() {} }).applyFolding();
}
const glb = async (S) => { S.scene3d.updateMatrixWorld(true); const ex = await loadExporter('src', S.scene3d, () => {}); return Buffer.from(await ex.buildGLBBlobFromCurrentView().arrayBuffer()); };
const elegir = (S, M, key) => { S.currentMaterialPreset = key; M.refreshPanelMaterials(); };
const nombres = (mesh) => mesh.material.map((m) => m.map && m.map.name);
const zDe = (g, a, b) => { const s = new Set(); for (let i = a; i < b; i++) s.add(+g.attributes.position.getZ(i).toFixed(6)); return [...s]; };

test('presets: los 9 cartones con su espesor; las 3 entradas lisas, idénticas a las de siempre; texturas locales generadas desde los originales', () => {
  for (const [k, mm] of Object.entries(STOCKS)) { assert.equal(MATERIAL_PRESETS[k].thicknessMm, mm, k); assert.ok(MATERIAL_PRESETS[k].stock, k); assert.equal(MATERIAL_PRESETS[k].key, k); }
  assert.deepEqual(Object.keys(MATERIAL_PRESETS), ['white', 'kraft', 'gray', ...Object.keys(STOCKS)], 'sin duplicados ni reordenación de las lisas');
  assert.deepEqual(MATERIAL_PRESETS.white, { key: 'white', label: 'White board', shell: '#d9d5cc', shellBase: '#ece7dd', line: '#bbb3a5', hinge: '#e5dfd3' });
  assert.deepEqual(MATERIAL_PRESETS.kraft, { key: 'kraft', label: 'Kraft board', shell: '#b7aa87', shellBase: '#c7b996', line: '#8e7f5c', hinge: '#b49a6c' });
  assert.deepEqual(MATERIAL_PRESETS.gray, { key: 'gray', label: 'Gray board', shell: '#aaa7a0', shellBase: '#bab7b0', line: '#807b74', hinge: '#9c978f' });
  const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/materiales/manifiesto.json'), 'utf8'));
  for (const [k, d] of Object.entries(STOCK_TEXTURES)) { const f = path.join(ROOT, 'ui', d.url); assert.ok(fs.existsSync(f), d.url); assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'), man.salidas[k].sha256, k); }
  assert.equal(STOCK_FLUTE_PITCH_PER_THICKNESS, man.constantes.periodoPorEspesor); assert.equal(STOCK_TEXTURES.seccion.anchoPorEspesor, man.constantes.seccionAnchoPorEspesor); assert.equal(STOCK_TEXTURES.kraft.canalesPorTesela, man.constantes.kraftCanalesPorTesela);
});

test('selección y cambio entre los 9 cartones y vuelta a liso: frente/dorso/canto con su textura; UV, grupos y material liso restaurados exactamente', () => {
  const pd = v11(CAJA), { S, M } = escena(pd, { arte: true });
  const uv0 = S.panelMeshes.map((m) => Array.from(m.geometry.attributes.uv.array)), gr0 = S.panelMeshes.map((m) => JSON.stringify(m.geometry.groups));
  for (const k of Object.keys(STOCKS)) {
    elegir(S, M, k); const st = MATERIAL_PRESETS[k].stock;
    for (const mesh of S.panelMeshes) { assert.ok(Array.isArray(mesh.material) && mesh.material.length === 3, k); assert.deepEqual(nombres(mesh), ['stock-' + st.dorso, 'stock-' + st.frente, 'stock-' + st.canto], k); assert.equal(mesh.geometry.groups.length, 3, k); }
  }
  elegir(S, M, 'kraft');
  S.panelMeshes.forEach((mesh, i) => { assert.ok(!Array.isArray(mesh.material) && mesh.material.isMeshPhongMaterial, 'material liso'); assert.equal(mesh.material.map, null); assert.equal('#' + mesh.material.color.getHexString(), i === S.currentBasePanelIndex ? '#c7b996' : '#b7aa87');
    assert.deepEqual(Array.from(mesh.geometry.attributes.uv.array), uv0[i], 'UV restaurados'); assert.equal(JSON.stringify(mesh.geometry.groups), gr0[i], 'grupos restaurados'); assert.equal(mesh.userData.stockSignature, undefined); });
});

test('superficies diferenciadas: frente = tapa z = espesor, dorso = z = 0, canto = paredes; espesor real de cada cartón', () => {
  for (const [k, mm] of Object.entries(STOCKS)) {
    const pd = v11(N0B), { S, M } = escena(pd, { preset: k, espesor: mm }); M.refreshPanelMaterials();
    for (const mesh of S.panelMeshes) { const g = mesh.geometry, [d, f, c] = g.groups;
      assert.deepEqual(zDe(g, d.start, d.start + d.count), [0], k + ' dorso'); assert.deepEqual(zDe(g, f.start, f.start + f.count), [mm], k + ' frente'); assert.deepEqual(zDe(g, c.start, c.start + c.count).sort(), [0, mm].sort(), k + ' canto');
      assert.equal(d.count, f.count); assert.equal(d.materialIndex, 0); assert.equal(f.materialIndex, 1); assert.equal(c.materialIndex, 2); }
  }
});

test('canto corrugado: v = z/espesor; u = posición·normal al canal / (51,054·espesor); perpendicular = onda, paralelo = bandas; la dirección se respeta', () => {
  for (const dir of ['vertical', 'horizontal']) {
    const pd = v11(N0B), T = 3.2, { S, M } = escena(pd, { preset: 'corrugatedB', espesor: T }); S.currentFluteDirection = dir; M.refreshPanelMaterials();
    const W = STOCK_TEXTURES.seccion.anchoPorEspesor * T;
    for (const mesh of S.panelMeshes) { const g = mesh.geometry, c = g.groups[2], P = g.attributes.position, U = g.attributes.uv;
      for (let i = c.start; i < c.start + c.count; i++) { const eje = dir === 'horizontal' ? P.getY(i) : P.getX(i); assert.ok(Math.abs(U.getX(i) - eje / W) < 1e-6); assert.ok(Math.abs(U.getY(i) - P.getZ(i) / T) < 1e-6); }
      // una pared paralela al canal (constante en el eje perpendicular) tiene u constante: bandas; una perpendicular recorre la onda
      for (let t = c.start; t < c.start + c.count; t += 3) { const xs = [0, 1, 2].map((k) => (dir === 'horizontal' ? P.getY(t + k) : P.getX(t + k))); const us = [0, 1, 2].map((k) => U.getX(t + k));
        if (Math.max(...xs) - Math.min(...xs) < 1e-9) assert.ok(Math.max(...us) - Math.min(...us) < 1e-9, 'paralela: bandas'); else assert.ok(Math.max(...us) - Math.min(...us) > 0, 'perpendicular u oblicua: onda'); }
    }
  }
});

test('superficie kraft: los canales siguen la dirección elegida y su paso es 2,2197·espesor (36 canales por tesela)', () => {
  const pd = v11(N0B), T = 1.6;
  for (const dir of ['vertical', 'horizontal']) { const { S, M } = escena(pd, { preset: 'corrugatedE', espesor: T }); S.currentFluteDirection = dir; M.refreshPanelMaterials();
    const t = 36 * STOCK_FLUTE_PITCH_PER_THICKNESS * T, mesh = S.panelMeshes[0], g = mesh.geometry, f = g.groups[1], P = g.attributes.position, U = g.attributes.uv;
    for (let i = f.start; i < f.start + f.count; i++) { const [u, v] = dir === 'horizontal' ? [P.getY(i) / t, P.getX(i) / t] : [P.getX(i) / t, P.getY(i) / t]; assert.ok(Math.abs(U.getX(i) - u) < 1e-6 && Math.abs(U.getY(i) - v) < 1e-6, dir); } }
});

test('ventanas de dev.7: las paredes interiores llevan el canto; frente y dorso perforados; arte perforado intacto', () => {
  const pd = v11(HUECO), { S, M } = escena(pd, { preset: 'corrugatedC', espesor: 4.0, arte: true });
  const perforado = S.panelMeshes.find((m) => m.userData.originalHoles); assert.ok(perforado);
  const uvArte = S.panelMeshes.map((m) => (m.userData.artOverlays || []).map((o) => Array.from(o.geometry.attributes.uv.array)));
  M.refreshPanelMaterials(); const g = perforado.geometry, c = g.groups[2];
  const hole = perforado.userData.originalHoles[0], hx = hole.map((p) => p.x), hy = hole.map((p) => p.y); let interiores = 0;
  for (let i = c.start; i < c.start + c.count; i++) { const x = g.attributes.position.getX(i), y = g.attributes.position.getY(i); if (x >= Math.min(...hx) - 1e-6 && x <= Math.max(...hx) + 1e-6 && y >= Math.min(...hy) - 1e-6 && y <= Math.max(...hy) + 1e-6) { interiores++; assert.ok(Math.abs(g.attributes.uv.getY(i) - g.attributes.position.getZ(i) / 4.0) < 1e-6); } }
  assert.ok(interiores >= 12, 'paredes de la ventana con UV de canto');
  S.panelMeshes.forEach((m, i) => { assert.equal((m.userData.artOverlays || []).length, 2, 'arte Front y Back'); m.userData.artOverlays.forEach((o, j) => { assert.deepEqual(Array.from(o.geometry.attributes.uv.array), uvArte[i][j], 'UV del arte intactos'); assert.ok(o.material.isMeshBasicMaterial && o.material.map, 'material del arte intacto'); }); });
});

test('plegado a 0°, 60° y 90°: los materiales de cartón, los UV y el arte se conservan; la topología no cambia', () => {
  const pd = v11(CAJA), { S, M } = escena(pd, { preset: 'paperboard425', espesor: 0.425, arte: true }); M.refreshPanelMaterials();
  const ref = S.panelMeshes.map((m) => ({ uv: Array.from(m.geometry.attributes.uv.array), pos: Array.from(m.geometry.attributes.position.array), mats: m.material.slice(), arte: m.userData.artOverlays.slice() }));
  for (const a of [0, 60, 90]) { plegar(S, pd, a); M.refreshPanelMaterials();
    S.panelMeshes.forEach((m, i) => { assert.deepEqual(Array.from(m.geometry.attributes.uv.array), ref[i].uv, a + '° uv'); assert.deepEqual(Array.from(m.geometry.attributes.position.array), ref[i].pos, a + '° posiciones'); assert.ok(m.material.every((x, j) => x === ref[i].mats[j]), a + '° mismos materiales'); assert.ok(m.userData.artOverlays.every((o, j) => o === ref[i].arte[j] && o.parent === m), a + '° arte'); }); }
});

test('texturas: una por archivo, compartidas por todos los paneles y reutilizadas; materiales liberados al cambiar; texturas liberadas al volver a liso', () => {
  const pd = v11(CAJA), { S, M } = escena(pd, { preset: 'corrugatedE', espesor: 1.6 }); M.refreshPanelMaterials();
  const kraft = M.getStockTexture('kraft'), sec = M.getStockTexture('seccion');
  for (const m of S.panelMeshes) { assert.equal(m.material[0].map, kraft); assert.equal(m.material[1].map, kraft); assert.equal(m.material[2].map, sec); }
  assert.equal(kraft.wrapS, THREE.RepeatWrapping); assert.equal(kraft.wrapT, THREE.RepeatWrapping); assert.equal(kraft.minFilter, THREE.LinearMipmapLinearFilter);
  const liberadosMat = []; for (const m of S.panelMeshes) for (const x of m.material) x.addEventListener('dispose', () => liberadosMat.push(x));
  elegir(S, M, 'corrugatedB'); assert.equal(liberadosMat.length, 3 * S.panelMeshes.length, 'materiales anteriores liberados'); assert.equal(M.getStockTexture('kraft'), kraft, 'textura reutilizada');
  const liberadasTex = []; kraft.addEventListener('dispose', () => liberadasTex.push('kraft')); sec.addEventListener('dispose', () => liberadasTex.push('seccion'));
  elegir(S, M, 'white'); assert.deepEqual(liberadasTex.sort(), ['kraft', 'seccion'], 'texturas liberadas en modo liso'); assert.notEqual(M.getStockTexture('kraft'), kraft, 'se vuelven a cargar si se eligen otra vez');
});

test('texturas: al pasar de un cartón a otro se liberan las que el nuevo no usa (paperboard → corrugated libera blanco y gris)', () => {
  const pd = v11(N0B), { S, M } = escena(pd, { preset: 'paperboard320', espesor: 0.32 }); M.refreshPanelMaterials();
  const lib = []; M.getStockTexture('blanco').addEventListener('dispose', () => lib.push('blanco')); M.getStockTexture('gris').addEventListener('dispose', () => lib.push('gris'));
  elegir(S, M, 'corrugatedF'); assert.deepEqual(lib.sort(), ['blanco', 'gris']);
  for (const m of S.panelMeshes) assert.deepEqual(nombres(m), ['stock-kraft', 'stock-kraft', 'stock-seccion']);
});

test('modo liso intacto: el GLB de una escena lisa es byte a byte el mismo antes y después de pasar por un cartón', async () => {
  const pd = v11(N0B), a = escena(pd, { arte: true }); plegar(a.S, pd, 60); const antes = await glb(a.S);
  const b = escena(pd, { arte: true }); plegar(b.S, pd, 60); elegir(b.S, b.M, 'corrugatedC'); elegir(b.S, b.M, 'white'); const despues = await glb(b.S);
  assert.equal(Buffer.compare(antes, despues), 0);
});

test('GLB con cartón: una primitiva por superficie (frente, dorso, canto) con su textura y TEXCOORD_0 de material; arte intacto; 0 errores de conformidad', async () => {
  const pd = v11(N0B), { S, M } = escena(pd, { preset: 'paperboard320', espesor: 0.32, arte: true }); plegar(S, pd, 60); M.refreshPanelMaterials();
  for (const n of ['blanco', 'gris']) M.getStockTexture(n).image = new globalThis.HTMLCanvasElement(64, 64, 'stock-' + n);
  const b = await glb(S), g = parseGLB(b), J = g.json, v = validarGLB(b);
  assert.deepEqual(v.errores.filter((x) => x.codigo !== 'IMAGE_UNRECOGNIZED_FORMAT'), []);
  const panelTris = S.panelMeshes.reduce((s, m) => s + m.geometry.attributes.position.count / 3, 0);
  const porMaterial = {}; J.meshes.forEach((m) => { const p = m.primitives[0]; const mat = J.materials[p.material]; const tex = mat.pbrMetallicRoughness.baseColorTexture; const img = tex ? J.images[J.textures[tex.index].source] : null; const k = img ? Buffer.from(g.bin.slice(J.bufferViews[img.bufferView].byteOffset, J.bufferViews[img.bufferView].byteOffset + J.bufferViews[img.bufferView].byteLength)).toString() : 'sin'; porMaterial[k] = (porMaterial[k] || 0) + J.accessors[p.indices].count / 3; assert.ok(p.attributes.TEXCOORD_0 !== undefined || !tex); });
  const cuenta = (id) => Object.entries(porMaterial).filter(([k]) => k.includes(id)).reduce((s, [, n]) => s + n, 0);
  assert.equal(cuenta('stock-blanco') + cuenta('stock-gris'), panelTris, 'todos los triángulos de los paneles, repartidos en frente (blanco) y dorso + canto (gris)');
  assert.ok(cuenta('stock-blanco') > 0 && cuenta('stock-gris') > cuenta('stock-blanco'), 'gris = dorso + canto');
  assert.ok(cuenta('frente-dev8') > 0 && cuenta('dorso-dev8') > 0, 'el arte Front y Back sigue en el GLB');
  const tint = J.materials.filter((m) => m.pbrMetallicRoughness.baseColorTexture).map((m) => m.pbrMetallicRoughness.baseColorFactor.slice(0, 3).map((x) => Math.round(x * 255)));
  assert.ok(tint.some((c) => c.join() === new THREE.Color(STOCK_TINT.normal).toArray().map((x) => Math.round(x * 255)).join()), 'tinte de material');
});
