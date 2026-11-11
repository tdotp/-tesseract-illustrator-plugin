// dev.7.2–7.4 — Geometría perforada con los módulos REALES de la escena (src/scene/panel-meshes.js, artwork.js, punto-etiqueta.js, src/fold/folding.js) y el
// exportador vigente (src/export), con three.js r132 real en Node y modelos v1.1 del motor experimental. Criterios de H0 sobre el producto:
//   7.2 mallas: área de caras = neta, paredes interiores, variedad cerrada y orientada, Euler, normales, 0 degenerados, sin material duplicado ni
//       superficies que tapen ventanas, rígidas bajo el plegado a 0°, 60°, 90° y −60°; selección (rayos) que atraviesa las ventanas
//   7.3 arte frontal y trasero perforado (UV, cobertura) y GLB con 0 errores; sin anillos, mallas y GLB byte a byte iguales a v1
//   7.4 etiqueta en un punto interior de material: determinista, independiente del orden de los anillos, equivariante por traslación
// LÍMITE: lienzo simulado (sin PNG real); el comportamiento en el panel se comprueba aparte, en banco (dev7-banco.test.mjs).
import test from 'node:test'; import assert from 'node:assert/strict';
import { setupEnv, loadExporter } from '../lib/a8.mjs'; import { validarGLB } from '../lib/glb-conformidad.mjs';
import { createPanelMeshes } from '../../src/scene/panel-meshes.js'; import { createArtwork } from '../../src/scene/artwork.js'; import { createFolding } from '../../src/fold/folding.js';
import { puntoEtiqueta, enMaterial as enMaterialPanel } from '../../src/scene/punto-etiqueta.js'; import { ART_TOP_OFFSET } from '../../src/config/look.js';
import * as E from '../../experimental/plegado/index.js';
import { TODOS, SIN_HUECOS, CASOS_H0, EPS } from '../lib/dev7-casos.mjs'; import { metricasSolido, metricasArte, dentro, triangulos, unionesEnT } from '../lib/malla-metricas.mjs';

setupEnv(); const THREE = globalThis.THREE; const ESP = 0.25;
const v11 = (c) => E.adaptarPanelModel(c.d(), { eps: EPS, contrato: '1.1' }), v1 = (c) => E.adaptarPanelModel(c.d(), { eps: EPS });
const CON_HUECOS = Object.entries(TODOS).filter(([, c]) => c.firma.length);
const cerca = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));

function escena(pd, { arte = false } = {}) {
  const S = { scene3d: new THREE.Scene(), panelMeshes: [], currentThicknessMm: ESP, currentBasePanelIndex: 0, currentArtState: null, baseSelectionConfirmed: false, creasePickables: [], creaseVisuals: [], panelGroupMap: [], panelLabelSprites: [], foldRoot: null, foldBridgeGroup: null };
  const art = createArtwork(S, { refreshPanelMaterials() {} });
  if (arte) { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of pd.panels) for (const v of p.vertices) { x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const rect = { left: x0 - 10, top: y1 + 10, width: x1 - x0 + 20, height: y1 - y0 + 20 }; const tex = (id) => new THREE.Texture(new globalThis.HTMLCanvasElement(64, 64, id));
    S.currentArtState = { front: { texture: tex('frente-dev7'), rect }, back: { texture: tex('dorso-dev7'), rect } }; }
  const pm = createPanelMeshes(S, { log() {}, getPanelShellHex: () => '#cccccc', getEdgeLineHex: () => '#888888', applyArtworkToScene: art.applyArtworkToScene, disposeLabelCache() {}, disposeCreaseVisuals() {} });
  pm.build3DFromPanels(pd, null); return S;
}
const centrar = (S, vs) => vs.map((v) => ({ x: v.x - S.foldData.center.x, y: v.y - S.foldData.center.y }));
function plegar(S, pd, angulo) {
  const A = E.construirAdyacencias(pd), base = E.baseDefecto(pd), arbol = E.construirArbolPlegado(pd, A, base).aristas;
  Object.assign(S, { currentPanelData: pd, foldTree: arbol, foldAngles: arbol.map(() => angulo), foldCenter: S.foldData.center, currentBasePanelIndex: base });
  createFolding(S, { makePanelLabelSprite: () => new THREE.Sprite(new THREE.SpriteMaterial()), refreshPanelMaterials() {}, rebuildCreaseVisuals() {} }).applyFolding();
}
const glb = async (S) => { S.scene3d.updateMatrixWorld(true); const ex = await loadExporter('src', S.scene3d, () => {}); return Buffer.from(await ex.buildGLBBlobFromCurrentView().arrayBuffer()); };
const erroresGLB = (b) => { const v = validarGLB(b); return { errores: v.errores.filter((x) => x.codigo !== 'IMAGE_UNRECOGNIZED_FORMAT'), degenerados: v.degenerados, triangulos: v.triangulos }; }; // lienzo simulado: sin PNG real

test('7.2 · mallas perforadas de los módulos reales: área neta, paredes, variedad cerrada, Euler, normales y 0 degenerados (23 casos)', () => {
  for (const [n, c] of Object.entries(TODOS)) {
    const pd = v11(c), S = escena(pd); assert.equal(S.panelMeshes.length, pd.panels.length, n + ': todos los paneles tienen malla');
    pd.panels.forEach((p, i) => {
      const mesh = S.panelMeshes[i], ext = centrar(S, p.vertices), hs = (p.holes || []).map((h) => centrar(S, h.vertices)); const M = metricasSolido(mesh.geometry, ext, hs, ESP);
      const neta = pd.f2a2.paneles[i].areaNeta, tol = 1e-3;
      assert.equal(M.degenerados, 0, `${n} P${i}: degenerados`); assert.ok(Math.abs(M.areaSuperior - neta) <= tol && Math.abs(M.areaInferior - neta) <= tol, `${n} P${i}: caras ${M.areaSuperior}/${M.areaInferior} ≠ neta ${neta}`);
      assert.ok(Math.abs(M.areaParedes - M.paredesEsperadas) <= tol, `${n} P${i}: paredes ${M.areaParedes} ≠ ${M.paredesEsperadas}`);
      if (c.uniones === 'T' && !M.variedadCerrada) { // KI-40: SOLO en los casos declarados, y solo como uniones en T (sin aristas repetidas)
        assert.ok(unionesEnT(mesh.geometry, ESP) > 0, `${n} P${i}: no estanca y sin uniones en T`); assert.deepEqual(M.repetidasXY, [], `${n} P${i}: aristas repetidas`); }
      else if (!c.pinzado) assert.ok(M.variedadCerrada, `${n} P${i}: variedad cerrada y orientada`);
      else { // contorno o anillos que se tocan en un vértice: cerrada (toda arista con su opuesta) y la ÚNICA no-variedad es la línea vertical de pinzamiento
        const k = (v) => `${v.x.toFixed(5)},${v.y.toFixed(5)}`, cuenta = new Map(); for (const r of [ext, ...hs]) for (const q of new Set(r.map(k))) cuenta.set(q, (cuenta.get(q) || 0) + 1); for (const q of ext.map(k).filter((x, j, a) => a.indexOf(x) !== j)) cuenta.set(q, 2);
        const pinzas = [...cuenta].filter(([, v]) => v > 1).map(([q]) => q); assert.equal(M.sinPareja, 0, `${n} P${i}: cerrada`); assert.ok(M.repetidasXY.every((q) => pinzas.includes(q)), `${n} P${i}: no-variedad fuera de un pinzamiento: ${M.repetidasXY} (pinzas ${pinzas})`); }
      assert.equal(M.normalesMalOrientadas, 0, `${n} P${i}: normales`);
      if (!c.pinzado && !(c.uniones === 'T' && !M.variedadCerrada)) assert.equal(M.euler, M.eulerEsperado, `${n} P${i}: Euler`);
      assert.equal(!!mesh.userData.originalHoles, !!p.holes, `${n} P${i}: userData.originalHoles solo con anillos`);
    });
  }
});

test('7.2 · sin material duplicado ni superficies sobre ventanas: cada punto del troquel lo cubre a lo sumo una cara superior, y exactamente una si es material', () => {
  for (const [n, c] of CON_HUECOS) {
    const pd = v11(c), S = escena(pd); const tops = S.panelMeshes.map((m) => triangulos(m.geometry).filter((t) => t.every((v) => Math.abs(v.z - ESP) < 1e-6)));
    const material = (q) => pd.panels.some((p) => enMaterialPanel(q, p));
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of pd.panels) for (const v of p.vertices) { x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const cubre = (t, p) => { const [a, b, d] = t, k = (b.x - a.x) * (d.y - a.y) - (d.x - a.x) * (b.y - a.y), s = ((b.x - p.x) * (d.y - p.y) - (d.x - p.x) * (b.y - p.y)) / k, u = ((d.x - p.x) * (a.y - p.y) - (a.x - p.x) * (d.y - p.y)) / k; return s > 1e-9 && u > 1e-9 && 1 - s - u > 1e-9; };
    let vacios = 0;
    for (let i = 0; i < 60; i++) for (let j = 0; j < 60; j++) {
      const q = { x: x0 + (x1 - x0) * (i + 0.3711) / 60, y: y0 + (y1 - y0) * (j + 0.6173) / 60 }, ql = { x: q.x - S.foldData.center.x, y: q.y - S.foldData.center.y };
      const veces = tops.filter((ts) => ts.some((t) => cubre(t, ql))).length; const mat = material(q); if (!mat && pd.panels.some((p) => dentro(q, p.vertices))) vacios++;
      assert.equal(veces, mat ? 1 : 0, `${n}: (${q.x.toFixed(2)}, ${q.y.toFixed(2)}) cubierto ${veces} veces; material=${mat}`);
    }
    const perfora = pd.panels.some((p) => (p.holes || []).some((h) => h.contenido.vacio > 0)); assert.equal(vacios > 0, perfora, `${n}: muestras en ventanas (${vacios}) solo si hay perforación`);
  }
});

test('7.2 · modelos y paneles sin anillos: mallas byte a byte iguales a las de v1 (posiciones, normales, UV e índices)', () => {
  for (const [n, c] of [...Object.entries(SIN_HUECOS), ...Object.entries(TODOS)]) {
    const a = escena(v11(c)), b = escena(v1(c)); const pd = v11(c);
    pd.panels.forEach((p, i) => { if (p.holes) return; const ga = a.panelMeshes[i].geometry, gb = b.panelMeshes[i].geometry;
      for (const k of ['position', 'normal', 'uv']) assert.deepEqual(Array.from(ga.attributes[k].array), Array.from(gb.attributes[k].array), `${n} P${i}: ${k}`);
      assert.deepEqual(ga.index ? Array.from(ga.index.array) : null, gb.index ? Array.from(gb.index.array) : null, `${n} P${i}: índices`); assert.deepEqual(Object.keys(a.panelMeshes[i].userData), Object.keys(b.panelMeshes[i].userData)); });
  }
});

test('7.3 · arte frontal y trasero perforado: área neta, UV de applyArtUVs, 0 muestras de una región excluida cubiertas y 0 de material sin cubrir', () => {
  for (const [n, c] of CON_HUECOS) {
    const pd = v11(c), S = escena(pd, { arte: true }); const rect = S.currentArtState.front.rect;
    pd.panels.forEach((p, i) => { const ov = S.panelMeshes[i].userData.artOverlays; assert.equal(ov.length, 2, `${n} P${i}: frente y dorso`);
      const ext = centrar(S, p.vertices), hs = (p.holes || []).map((h) => centrar(S, h.vertices)); const neta = pd.f2a2.paneles[i].areaNeta;
      for (const o of ov) { const M = metricasArte(o.geometry, ext, hs, rect, S.foldData.center);
        assert.ok(Math.abs(M.area - neta) <= 1e-3, `${n} P${i}: área del arte ${M.area} ≠ ${neta}`); assert.equal(M.uvIncoherentes, 0, `${n} P${i}: UV`);
        assert.equal(M.cubiertasEnHueco, 0, `${n} P${i}: el arte cubre una región excluida`); assert.equal(M.sinCubrirEnMaterial, 0, `${n} P${i}: material sin arte`); }
      assert.ok(cerca(ov[0].position.z, ESP + ART_TOP_OFFSET, 1e-12), 'el frente sigue a +0,08 mm'); });
  }
});

test('7.2/7.3 · plegado a 0°, 60°, 90° y −60° (con arte): transformaciones rígidas, áreas conservadas, GLB con 0 errores y 0 degenerados', async () => {
  for (const [n, c] of CON_HUECOS) for (const g of [0, 60, 90, -60]) {
    const pd = v11(c), S = escena(pd, { arte: true }); plegar(S, pd, g); S.scene3d.updateMatrixWorld(true);
    S.panelMeshes.forEach((m, i) => { const e = m.matrixWorld.elements, det = new THREE.Matrix3().setFromMatrix4(m.matrixWorld).determinant(); assert.ok(cerca(det, 1, 1e-9), `${n} ${g}° P${i}: rígida (det ${det})`);
      const loc = triangulos(m.geometry).reduce((s, t) => s + new THREE.Vector3().subVectors(t[1], t[0]).cross(new THREE.Vector3().subVectors(t[2], t[0])).length(), 0);
      const mun = triangulos(m.geometry, m.matrixWorld).reduce((s, t) => s + new THREE.Vector3().subVectors(t[1], t[0]).cross(new THREE.Vector3().subVectors(t[2], t[0])).length(), 0);
      assert.ok(cerca(loc, mun, 1e-5), `${n} ${g}° P${i}: área bajo el plegado`); assert.ok(e.every(Number.isFinite)); });
    const r = erroresGLB(await glb(S)); assert.deepEqual(r.errores, [], `${n} ${g}°: errores GLB`); assert.equal(r.degenerados, 0, `${n} ${g}°: degenerados`);
  }
});

test('7.3 · GLB: sin anillos, byte a byte igual a v1 a 0° y 60°; con anillos, distinto y con más triángulos (la perforación llega al GLB)', async () => {
  for (const [n, c] of [...Object.entries(SIN_HUECOS), ...Object.entries(TODOS)]) for (const g of [0, 60]) {
    const A = escena(v11(c)), B = escena(v1(c)); plegar(A, v11(c), g); plegar(B, v1(c), g); const a = await glb(A), b = await glb(B);
    if (!c.firma || !c.firma.length) assert.ok(a.equals(b), `${n} ${g}°: GLB idéntico a v1`);
    else { assert.ok(!a.equals(b), `${n} ${g}°: el GLB cambia`); const ra = erroresGLB(a), rb = erroresGLB(b); assert.ok(ra.triangulos > rb.triangulos, `${n} ${g}°: ${ra.triangulos} > ${rb.triangulos} triángulos`); assert.deepEqual(ra.errores, []); }
  }
});

test('7.2 · selección: un rayo por una ventana no toca el panel; por material, solo el panel correcto (anidados y región de pliegues)', () => {
  const rayo = (S, x, y) => { const rc = new THREE.Raycaster(new THREE.Vector3(x - S.foldData.center.x, y - S.foldData.center.y, 5), new THREE.Vector3(0, 0, -1)); S.scene3d.updateMatrixWorld(true);
    return [...new Set(rc.intersectObjects(S.panelMeshes, false).map((h) => h.object.userData.panelIndex))].sort(); };
  const casos = { 'hueco-centrado': [[60, 40, 'vacío'], [45, 40, 'P']], 'anidados': [[60, 40, 'vacío'], [50, 40, 'vacío'], [56.5, 40, 'isla'], [42.5, 40, 'P']], 'contorno-de-pliegues': [[60, 40, 'interior'], [45, 40, 'P']], 'solapa-mixto': [[60, 40, 'interior'], [45, 40, 'P']] };
  for (const [n, ps] of Object.entries(casos)) {
    const pd = v11(CASOS_H0[n]), S = escena(pd); const duenio = pd.panels.findIndex((p) => p.holes), dentroDe = duenio >= 0 ? pd.panels[duenio].holes[0].contenido.paneles : [];
    for (const [x, y, que] of ps) { const h = rayo(S, x, y); const esperado = que === 'vacío' ? [] : que === 'P' ? [duenio] : dentroDe; assert.deepEqual(h, esperado, `${n} (${x}, ${y}) ${que}`); }
  }
});

test('7.4 · etiqueta: el centroide de siempre (mismo objeto) sin anillos o sobre material; si no, un punto de material, determinista y equivariante', () => {
  for (const [n, c] of [...Object.entries(TODOS), ...Object.entries(SIN_HUECOS)]) {
    const pd = v11(c);
    pd.panels.forEach((p, i) => {
      const q = puntoEtiqueta(p);
      if (!p.holes || enMaterialPanel(p.centroid, p)) { assert.equal(q, p.centroid, `${n} P${i}: el centroide`); return; }
      assert.notEqual(q, p.centroid); assert.ok(enMaterialPanel(q, p), `${n} P${i}: sobre material`);
      const otro = { ...p, holes: p.holes.slice().reverse().map((h) => ({ ...h, vertices: h.vertices.slice(1).concat(h.vertices.slice(0, 1)) })) }; assert.deepEqual(puntoEtiqueta(otro), q, `${n} P${i}: independiente del orden y del vértice inicial de los anillos`);
      const d = { x: 13.75, y: -4.25 }, mv = (v) => ({ x: v.x + d.x, y: v.y + d.y }); const t = { vertices: p.vertices.map(mv), centroid: mv(p.centroid), holes: p.holes.map((h) => ({ ...h, vertices: h.vertices.map(mv) })) };
      const qt = puntoEtiqueta(t); assert.ok(Math.abs(qt.x - q.x - d.x) < 1e-9 && Math.abs(qt.y - q.y - d.y) < 1e-9, `${n} P${i}: equivariante por traslación`);
    });
  }
  const pd = v11(CASOS_H0['hueco-centrado']), p = pd.panels.find((x) => x.holes), q = puntoEtiqueta(p); // ventana 20×40 centrada en un panel 40×80: hay 10 mm de material a cada lado
  const borde = (v) => Math.min(...v.map((a, k) => { const b = v[(k + 1) % v.length], dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l)); return Math.hypot(a.x + t * dx - q.x, a.y + t * dy - q.y); }));
  assert.ok(Math.min(borde(p.vertices), borde(p.holes[0].vertices)) >= 4.5, `KI-05: la etiqueta queda en material con holgura (${JSON.stringify(q)})`);
});

test('7.4 · la etiqueta del plegado (sprite) se ancla en puntoEtiqueta, en coordenadas del panel', () => {
  const pd = v11(CASOS_H0['hueco-centrado']), S = escena(pd); plegar(S, pd, 60);
  pd.panels.forEach((p, i) => { const sp = S.panelLabelSprites[i]; if (!sp) return; const q = puntoEtiqueta(p);
    assert.ok(Math.abs(sp.position.x - (q.x - S.foldCenter.x)) < 1e-12 && Math.abs(sp.position.y - (q.y - S.foldCenter.y)) < 1e-12, `P${i}: sprite en el ancla`); });
});
