#!/usr/bin/env node
// KI-40 — Caracterización de las uniones en T de la triangulación (earcut de three.js r132) en las mallas REALES de src/scene, con el legacy (motor
// predeterminado, baseline funcional) y con el experimental v1.1 (dev.7). Herramienta de evidencia: ninguna batería la ejecuta y no modifica nada.
//   node tests/tools/ki40-caracterizacion.mjs [--salida=docs/fase2/evidencia/dev7/ki40]
// Para cada panel: aristas dirigidas sin opuesta y cómo se explican — «unión en T» si la arista a→b queda cubierta en sentido contrario por una
// cadena de aristas colineales b→…→a que pasa por vértices intermedios; «abierta» si no —, aristas repetidas, triángulos duplicados y degenerados,
// normales mal orientadas, dónde está cada unión (cara superior o inferior, pared exterior o pared de un anillo) y si todo se conserva al plegar (60°).
// No declara estanca una malla por su área ni por el validador GLB: solo por la topología de sus aristas.
import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { setupEnv, loadExporter } from '../lib/a8.mjs'; import { validarGLB } from '../lib/glb-conformidad.mjs';
import { createPanelMeshes } from '../../src/scene/panel-meshes.js'; import { createArtwork } from '../../src/scene/artwork.js'; import { createFolding } from '../../src/fold/folding.js';
import { createLegacyEngine } from '../../src/core/engine.js'; import * as E from '../../experimental/plegado/index.js';
import { TODOS, SIN_HUECOS, EPS } from '../lib/dev7-casos.mjs'; import { triangulos, enMaterial } from '../lib/malla-metricas.mjs';

setupEnv(); const THREE = globalThis.THREE; const ESP = 0.25; const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const SALIDA = path.resolve(ROOT, arg('salida', 'docs/fase2/evidencia/dev7/ki40'));
const L = createLegacyEngine({ log: () => {} });

function escena(pd) {
  const S = { scene3d: new THREE.Scene(), panelMeshes: [], currentThicknessMm: ESP, currentBasePanelIndex: 0, currentArtState: null, baseSelectionConfirmed: false, creasePickables: [], creaseVisuals: [], panelGroupMap: [], panelLabelSprites: [], foldRoot: null, foldBridgeGroup: null };
  const art = createArtwork(S, { refreshPanelMaterials() {} });
  createPanelMeshes(S, { log() {}, getPanelShellHex: () => '#cccccc', getEdgeLineHex: () => '#888888', applyArtworkToScene: art.applyArtworkToScene, disposeLabelCache() {}, disposeCreaseVisuals() {} }).build3DFromPanels(pd, null); return S;
}
function plegar(S, pd, motor, g) {
  const A = motor.buildAdjacency(pd.panels, pd.creaseEdges), base = motor.defaultBaseIndex(pd), arbol = motor.buildFoldTree(pd.panels, A, base);
  Object.assign(S, { currentPanelData: pd, foldTree: arbol, foldAngles: arbol.map(() => g), foldCenter: S.foldData.center, currentBasePanelIndex: base });
  createFolding(S, { makePanelLabelSprite: () => new THREE.Sprite(new THREE.SpriteMaterial()), refreshPanelMaterials() {}, rebuildCreaseVisuals() {} }).applyFolding(); S.scene3d.updateMatrixWorld(true);
}

// Topología de aristas de una lista de triángulos (posiciones cuantizadas): uniones en T frente a bordes realmente abiertos.
function topologia(tris, { dec = 5 } = {}) {
  const k = (v) => `${v.x.toFixed(dec)},${v.y.toFixed(dec)},${v.z.toFixed(dec)}`; const pos = new Map(); const dir = new Map(); const triK = new Map(); let deg = 0;
  for (const t of tris) { const n = new THREE.Vector3().subVectors(t[1], t[0]).cross(new THREE.Vector3().subVectors(t[2], t[0])); if (n.length() < 1e-10) { deg++; continue; }
    const ks = t.map(k); t.forEach((v, i) => pos.set(ks[i], v)); triK.set([...ks].sort().join('|'), (triK.get([...ks].sort().join('|')) || 0) + 1); for (let i = 0; i < 3; i++) { const e = ks[i] + '>' + ks[(i + 1) % 3]; dir.set(e, (dir.get(e) || 0) + 1); } }
  const vs = [...pos.entries()]; let enT = 0, abiertas = 0, repetidas = 0; const dondeT = {}; const lugar = (a, b) => { const za = a.z, zb = b.z; if (Math.abs(za - zb) > 1e-6) return 'pared'; return Math.abs(za) < 1e-6 ? 'cara-inferior' : 'cara-superior'; };
  for (const [e, n] of dir) { if (n > 1) repetidas++; const [ka, kb] = e.split('>'); if (dir.has(kb + '>' + ka)) continue;
    const a = pos.get(ka), b = pos.get(kb), ab = new THREE.Vector3().subVectors(b, a), L2 = ab.lengthSq();
    const medio = vs.filter(([kk, p]) => { if (kk === ka || kk === kb) return false; const ap = new THREE.Vector3().subVectors(p, a), t = ap.dot(ab) / L2; return t > 1e-9 && t < 1 - 1e-9 && new THREE.Vector3().crossVectors(ap, ab).length() < 1e-6 * Math.sqrt(L2); })
      .map(([kk, p]) => [kk, new THREE.Vector3().subVectors(p, a).dot(ab) / L2]).sort((x, y) => x[1] - y[1]).map(([kk]) => kk);
    const cadena = [kb, ...medio.slice().reverse(), ka]; let cubre = medio.length > 0; for (let i = 0; i + 1 < cadena.length && cubre; i++) if (!dir.has(cadena[i] + '>' + cadena[i + 1])) cubre = false;
    // Lado corto de una unión en T: a→b está CONTENIDA en una arista opuesta c→d más larga (b y a sobre el segmento c-d, en sentido contrario)
    if (!cubre) for (const e2 of dir.keys()) { const [kc, kd] = e2.split('>'); if (kc === ka && kd === kb) continue; const c = pos.get(kc), d = pos.get(kd), cd = new THREE.Vector3().subVectors(d, c), l2 = cd.lengthSq(); if (l2 <= L2 * (1 + 1e-9)) continue;
      const sobre = (p) => { const cp = new THREE.Vector3().subVectors(p, c); return new THREE.Vector3().crossVectors(cp, cd).length() < 1e-6 * Math.sqrt(l2) ? cp.dot(cd) / l2 : null; }; const tb = sobre(b), ta = sobre(a);
      if (tb !== null && ta !== null && tb >= -1e-9 && ta <= 1 + 1e-9 && tb < ta) { cubre = true; break; } }
    if (cubre) { enT++; const l = lugar(a, b); dondeT[l] = (dondeT[l] || 0) + 1; } else abiertas++; }
  const duplicados = [...triK.values()].filter((n) => n > 1).reduce((s, n) => s + n - 1, 0);
  const repetidasDet = [...dir].filter(([, n]) => n > 1).map(([e]) => { const [a, b] = e.split('>').map((x) => pos.get(x)); return { lugar: lugar(a, b), a: [a.x, a.y, a.z].map((x) => +x.toFixed(3)), b: [b.x, b.y, b.z].map((x) => +x.toFixed(3)) }; });
  return { aristasEnT: enT, aristasAbiertas: abiertas, repetidas, repetidasDet, triangulosDuplicados: duplicados, degenerados: deg, dondeT, estanca: enT === 0 && abiertas === 0 && repetidas === 0, estancaSalvoT: abiertas === 0 && repetidas === 0 };
}

// Orientación de cada triángulo SIN sondas (una sonda atraviesa las astillas submicrométricas y da falsos positivos):
//  · caras horizontales: z = espesor ⇒ normal +z; z = 0 ⇒ normal −z;
//  · paredes: la normal (en XY) debe apuntar fuera del material, es decir, coincidir con la normal exterior de la arista del contorno (CCW) o del
//    anillo (CW) que contiene el triángulo: (dy, −dx) para la arista a→b en el sentido del contrato. Astilla = altura mínima < 1e-4 mm (se cuenta aparte).
function normales(g, ext, hs) {
  let mal = 0, astillas = 0, sinArista = 0; const det = []; const segs = [];
  for (const r of [ext, ...hs]) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; segs.push({ a, b, n: { x: b.y - a.y, y: -(b.x - a.x) } }); }
  const sobre = (q, s) => { const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, l = Math.hypot(dx, dy); if (!l) return false; const cr = (dx * (q.y - s.a.y) - dy * (q.x - s.a.x)) / l, t = ((q.x - s.a.x) * dx + (q.y - s.a.y) * dy) / (l * l); return Math.abs(cr) < 5e-5 && t > -5e-5 / l && t < 1 + 5e-5 / l; }; // posiciones float32 de la geometría frente a segmentos float64: ulp ≈ 8e-6 a 100 mm
  for (const t of triangulos(g)) { const n = new THREE.Vector3().subVectors(t[1], t[0]).cross(new THREE.Vector3().subVectors(t[2], t[0])), a2 = n.length(); if (a2 < 1e-10) continue; n.normalize();
    const h = Math.min(...[0, 1, 2].map((k) => a2 / new THREE.Vector3().subVectors(t[(k + 1) % 3], t[k]).length())); if (h < 1e-4) { astillas++; continue; } // astilla submicrométrica: por debajo de la resolución float32 la orientación no es determinable; se cuenta aparte
    const zs = t.map((v) => v.z); let ok;
    if (zs.every((z) => Math.abs(z - ESP) < 1e-6)) ok = n.z > 0.999; else if (zs.every((z) => Math.abs(z) < 1e-6)) ok = n.z < -0.999;
    else { const s = segs.find((x) => t.every((v) => sobre(v, x))); if (!s) { sinArista++; ok = false; } else ok = Math.abs(n.z) < 1e-6 && n.x * s.n.x + n.y * s.n.y > 0; }
    if (!ok) { mal++; det.push({ area: +(a2 / 2).toExponential(2), alturaMin: +h.toExponential(2), normal: [n.x, n.y, n.z].map((x) => +x.toFixed(2)), centro: t.reduce((c, v) => [c[0] + v.x / 3, c[1] + v.y / 3, c[2] + v.z / 3], [0, 0, 0]).map((x) => +x.toFixed(3)) }); } }
  return { mal, astillas, sinArista, det };
}
const casos = { ...Object.fromEntries(Object.entries(SIN_HUECOS).map(([n, c]) => [n, { ...c, sinHuecos: true }])), ...TODOS };
const filas = []; fs.mkdirSync(SALIDA, { recursive: true });
for (const [n, c] of Object.entries(casos)) for (const motor of ['legacy', 'experimental-v1.1']) {
  let pd; try { pd = motor === 'legacy' ? L.buildPanels(c.d()) : E.adaptarPanelModel(c.d(), { eps: EPS, contrato: '1.1' }); } catch (e) { filas.push({ caso: n, motor, error: e.message }); continue; }
  const S = escena(pd); const M = motor === 'legacy' ? L : null; const paneles = [];
  pd.panels.forEach((p, i) => { const mesh = S.panelMeshes[i]; const T0 = topologia(triangulos(mesh.geometry)); const cen = (v) => ({ x: v.x - S.foldData.center.x, y: v.y - S.foldData.center.y });
    const N = normales(mesh.geometry, p.vertices.map(cen), (p.holes || []).map((h) => h.vertices.map(cen)));
    paneles.push({ panel: i, anillos: (p.holes || []).length, vertices: p.vertices.length, ...T0, normalesMal: N.mal, paredesSinArista: N.sinArista, astillas: N.astillas, normalesMalDet: N.det }); });
  // Plegado a 60°: misma topología en coordenadas de mundo (cuantización más gruesa por el redondeo de la transformación)
  let plegado = null, glb = null;
  try { const motorV1 = motor === 'legacy' ? L : { buildAdjacency: (P) => E.construirAdyacencias(pd).adyacencias, defaultBaseIndex: () => E.baseDefecto(pd), buildFoldTree: (P, A, b) => E.construirArbolPlegado(pd, E.construirAdyacencias(pd), b).aristas };
    plegar(S, pd, motorV1, 60); plegado = S.panelMeshes.map((m) => { const e = new THREE.Matrix3().setFromMatrix4(m.matrixWorld), det = e.determinant(), r = e.elements; const cols = [0, 1, 2].map((c) => Math.hypot(r[3 * c], r[3 * c + 1], r[3 * c + 2])); return { det, ortonormal: cols.every((x) => Math.abs(x - 1) < 1e-9) && Math.abs(det - 1) < 1e-9 }; });
    const ex = await loadExporter('src', S.scene3d, () => {}); const b = Buffer.from(await ex.buildGLBBlobFromCurrentView().arrayBuffer()); const v = validarGLB(b); glb = { errores: v.errores.filter((x) => x.codigo !== 'IMAGE_UNRECOGNIZED_FORMAT').map((x) => x.codigo), degenerados: v.degenerados, triangulos: v.triangulos };
  } catch (e) { plegado = { error: e.message }; }
  const afect = paneles.filter((x) => !x.estanca);
  filas.push({ caso: n, motor, paneles: paneles.length, noEstancos: afect.length, soloUnionesEnT: afect.every((x) => x.estancaSalvoT), aristasEnT: paneles.reduce((s, x) => s + x.aristasEnT, 0), aristasAbiertas: paneles.reduce((s, x) => s + x.aristasAbiertas, 0),
    repetidas: paneles.reduce((s, x) => s + x.repetidas, 0), triangulosDuplicados: paneles.reduce((s, x) => s + x.triangulosDuplicados, 0), degenerados: paneles.reduce((s, x) => s + x.degenerados, 0), normalesMal: paneles.reduce((s, x) => s + x.normalesMal, 0), astillas: paneles.reduce((s, x) => s + x.astillas, 0),
    dondeT: afect.reduce((o, x) => { for (const [k, v] of Object.entries(x.dondeT)) o[k] = (o[k] || 0) + v; return o; }, {}), plegado60Rigido: Array.isArray(plegado) && plegado.every((q) => q.ortonormal),
    glb, detalle: paneles.filter((x) => !x.estanca || x.normalesMal || x.astillas) });
}
fs.writeFileSync(path.join(SALIDA, 'ki40-caracterizacion.json'), JSON.stringify(filas, null, 1) + '\n');
for (const f of filas) console.log(f.caso.padEnd(34), f.motor.padEnd(18), f.error ? 'ERROR ' + f.error.slice(0, 60) : `no estancos ${f.noEstancos}/${f.paneles} · T ${f.aristasEnT} · abiertas ${f.aristasAbiertas} · repetidas ${f.repetidas} · dup ${f.triangulosDuplicados} · normalesMal ${f.normalesMal} · astillas ${f.astillas} · ${JSON.stringify(f.dondeT)} · plegado rígido=${f.plegado60Rigido} · GLB err ${f.glb ? f.glb.errores.length : '?'}`);
