#!/usr/bin/env node
// H0 (autorizado el 2026-11-09) — Diagnóstico AISLADO de huecos y ventanas (KI-05/KI-06): solo lectura de los motores y prototipo con three.js r132 real
// en Node. No modifica ni integra nada del producto: lee src/core (legacy), experimental/plegado (adaptador del núcleo exacto) y usa el exportador GLB de
// src/export sobre una escena PROPIA del prototipo. Fuera de las baterías (tests/h0/ no lo recorre ningún run-*.sh).
//   node tests/h0/h0-huecos.mjs [--salida=<carpeta>]      → h0-huecos.json y h0-huecos.md
// Para cada caso: (1) legacy: paneles y áreas; (2) experimental: paneles, área bruta y neta, anillos interiores por panel con su tipo (hueco/crease/mixto),
// qué ocupa cada anillo (vacío, otro panel o una isla); (3) prototipo: extrusión con los anillos restados, paredes interiores, superficie de arte
// perforada y GLB, con área neta, triangulación, normales, UV, integridad de malla (variedad cerrada orientada, Euler) y conformidad del GLB.
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, holeCase, gridDieline } from '../lib/fixtures.mjs'; import { setupEnv, loadExporter } from '../lib/a8.mjs'; import { validarGLB } from '../lib/glb-conformidad.mjs'; import { parseGLB } from '../lib/glb.mjs';
import { createLegacyEngine } from '../../src/core/engine.js'; import { adaptarPanelModel } from '../../experimental/plegado/index.js';

setupEnv(); const THREE = globalThis.THREE; const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const ESPESOR = 0.25, ARTE_Z = 0.08, EPS = 0.05;
const pt = (x, y) => ({ anchor: { x, y }, left: { x, y }, right: { x, y } }), trazo = (pts, closed) => ({ closed, points: pts.map(([x, y]) => pt(x, y)) });
const rect = (x0, y0, x1, y1) => trazo([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true);
const base = (holes = [], extra = {}) => { const d = holeCase(false); d.holes = holes; return Object.assign(d, extra); }; // 2 paneles 40×80 (crease en x=40)
const real = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/illustrator-real', f), 'utf8'));

const CASOS = {
  'hueco-centrado': { desc: 'Ventana 20×40 centrada en el panel derecho (centroide dentro: KI-05)', d: () => holeCase(true) },
  'hueco-descentrado': { desc: 'Hueco 10×20 descentrado (KI-06)', d: () => holeCase(false) },
  'varios-huecos': { desc: 'Tres huecos en el mismo panel', d: () => base([rect(45, 10, 55, 30), rect(60, 50, 75, 70), rect(50, 40, 55, 45)]) },
  'anidados': { desc: 'Hueco 30×60 con una isla 10×20 dentro y un hueco dentro de la isla', d: () => base([rect(45, 10, 75, 70), rect(55, 30, 65, 50), rect(58, 38, 62, 42)]) },
  'borde-0.3': { desc: 'Hueco a 0,3 mm del contorno exterior', d: () => base([rect(60, 30, 79.7, 50)]) },
  'borde-0.6': { desc: 'Hueco a 0,6 mm del contorno exterior', d: () => base([rect(60, 30, 79.4, 50)]) },
  'pliegue-0.3': { desc: 'Hueco a 0,3 mm del pliegue', d: () => base([rect(40.3, 30, 55, 50)]) },
  'cruzado-por-pliegue': { desc: 'Hueco que cruza el pliegue (20×20 centrado en x=40)', d: () => base([rect(30, 30, 50, 50)]) },
  'contorno-de-pliegues': { desc: 'Cuadrado de pliegues dentro del panel derecho (región delimitada solo por creases)', d: () => { const d = base(); d.creases.push(trazo([[50, 20], [70, 20]], false), trazo([[70, 20], [70, 60]], false), trazo([[70, 60], [50, 60]], false), trazo([[50, 60], [50, 20]], false)); return d; } },
  'solapa-mixto': { desc: 'Solapa: corte abierto en U (3 lados) cerrado por un pliegue (región delimitada por corte y crease)', d: () => { const d = base(); d.cutLines = [{ geom: trazo([[50, 20], [70, 20], [70, 60], [50, 60]], false) }]; d.creases.push(trazo([[50, 20], [50, 60]], false)); return d; } },
  'real-caja-simple (N0-B)': { desc: 'Extracción real de Illustrator, caja simple con un hueco', d: () => real('ill-real-caja-simple.dieline.json') },
  'real-compuesto': { desc: 'Extracción real de Illustrator, trazado compuesto con un hueco', d: () => real('ill-real-compuesto.dieline.json') },
};

// ── geometría 2D auxiliar ──
const areaAnillo = (v) => { let a = 0; for (let i = 0; i < v.length; i++) { const p = v[i], q = v[(i + 1) % v.length]; a += p.x * q.y - q.x * p.y; } return a / 2; };
const dentro = (p, v) => { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
const centroide = (v) => { let cx = 0, cy = 0, a = 0; for (let i = 0; i < v.length; i++) { const p = v[i], q = v[(i + 1) % v.length], k = p.x * q.y - q.x * p.y; a += k; cx += (p.x + q.x) * k; cy += (p.y + q.y) * k; } return { x: cx / (3 * a), y: cy / (3 * a) }; };
const perimetro = (v) => v.reduce((s, p, i) => s + Math.hypot(v[(i + 1) % v.length].x - p.x, v[(i + 1) % v.length].y - p.y), 0);
const enMaterial = (p, ext, huecos) => dentro(p, ext) && !huecos.some((h) => dentro(p, h));
const r6 = (x) => Math.round(x * 1e6) / 1e6;

// ── métricas de malla ──
function triangulos(g) { const P = g.attributes.position, I = g.index; const n = I ? I.count / 3 : P.count / 3, out = []; for (let t = 0; t < n; t++) { const k = [0, 1, 2].map((j) => (I ? I.getX(3 * t + j) : 3 * t + j)); out.push(k.map((i) => new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)))); } return out; }
const normalTri = ([a, b, c]) => new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a));
function metricasSolido(g, ext, huecos, area, nHuecos) {
  const T = triangulos(g); let deg = 0, sup = 0, inf = 0, pared = 0, normalMal = 0; const clave = (v) => `${v.x.toFixed(5)},${v.y.toFixed(5)},${v.z.toFixed(5)}`; const verts = new Set(), dir = new Map();
  for (const t of T) { const n = normalTri(t), a2 = n.length(); if (a2 < 1e-10) { deg++; continue; } n.normalize(); const a = a2 / 2;
    if (n.z > 0.999) sup += a; else if (n.z < -0.999) inf += a; else if (Math.abs(n.z) < 1e-6) pared += a;
    const c = new THREE.Vector3().add(t[0]).add(t[1]).add(t[2]).multiplyScalar(1 / 3), fuera = c.clone().addScaledVector(n, 1e-3), atras = c.clone().addScaledVector(n, -1e-3);
    const solido = (p) => p.z > 1e-9 && p.z < ESPESOR - 1e-9 && enMaterial(p, ext, huecos), solidoCerrado = (p) => p.z >= -1e-9 && p.z <= ESPESOR + 1e-9 && enMaterial(p, ext, huecos);
    if (solido(fuera) || !solidoCerrado(atras)) normalMal++;
    const k = t.map(clave); k.forEach((x) => verts.add(x)); for (let i = 0; i < 3; i++) { const e = k[i] + '|' + k[(i + 1) % 3]; dir.set(e, (dir.get(e) || 0) + 1); } }
  let aristas = 0, sinPareja = 0, repetidas = 0; const vistas = new Set();
  for (const [e, n] of dir) { const [a, b] = e.split('|'), inv = b + '|' + a; if (n > 1) repetidas++; if (!dir.has(inv)) sinPareja++; const u = a < b ? e : inv; if (!vistas.has(u)) { vistas.add(u); aristas++; } }
  const caras = T.length - deg, chi = verts.size - aristas + caras;
  return { triangulos: T.length, degenerados: deg, areaSuperior: r6(sup), areaInferior: r6(inf), areaNeta: r6(area), errorArea: r6(Math.max(Math.abs(sup - area), Math.abs(inf - area))), areaParedes: r6(pared), paredesEsperadas: r6((perimetro(ext) + huecos.reduce((s, h) => s + perimetro(h), 0)) * ESPESOR),
    variedadCerrada: sinPareja === 0 && repetidas === 0, euler: chi, eulerEsperado: 2 - 2 * nHuecos, normalesMalOrientadas: normalMal };
}
function metricasArte(g, ext, huecos, area, rectArte) {
  const T = triangulos(g); let sup = 0, uvFuera = 0; const P = g.attributes.position, U = g.attributes.uv;
  for (const t of T) sup += normalTri(t).length() / 2;
  for (let i = 0; i < P.count; i++) { const u = U.getX(i), v = U.getY(i), ue = (P.getX(i) - rectArte.left) / rectArte.width, ve = (rectArte.top - P.getY(i)) / rectArte.height; if (Math.abs(u - ue) > 1e-6 || Math.abs(v - ve) > 1e-6 || u < -1e-6 || u > 1 + 1e-6 || v < -1e-6 || v > 1 + 1e-6) uvFuera++; /* float32: 1e-6 */ }
  const cubre = (p) => T.some(([a, b, c]) => { const d = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y), s = ((b.x - p.x) * (c.y - p.y) - (c.x - p.x) * (b.y - p.y)) / d, t2 = ((c.x - p.x) * (a.y - p.y) - (a.x - p.x) * (c.y - p.y)) / d; return s > 1e-9 && t2 > 1e-9 && 1 - s - t2 > 1e-9; });
  let enHueco = 0, cubiertosEnHueco = 0, enMat = 0, sinCubrir = 0; const b = new THREE.Box2(); ext.forEach((p) => b.expandByPoint(new THREE.Vector2(p.x, p.y)));
  // Rejilla desplazada un paso irracional: ninguna muestra cae sobre una arista del contorno, de un hueco o de la triangulación.
  for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const p = { x: b.min.x + (b.max.x - b.min.x) * (i + 0.3711) / 40, y: b.min.y + (b.max.y - b.min.y) * (j + 0.6173) / 40 }; if (!dentro(p, ext)) continue;
    if (huecos.some((h) => dentro(p, h))) { enHueco++; if (cubre(p)) cubiertosEnHueco++; } else { enMat++; if (!cubre(p)) sinCubrir++; } }
  return { triangulos: T.length, area: r6(sup), errorArea: r6(Math.abs(sup - area)), uvIncoherentes: uvFuera, muestrasEnHueco: enHueco, cubiertasEnHueco: cubiertosEnHueco, muestrasEnMaterial: enMat, sinCubrirEnMaterial: sinCubrir };
}

// ── prototipo: extrusión y arte perforados a partir del modelo experimental, sin tocar src/scene ──
function forma(ext, huecos) { const s = new THREE.Shape(ext.map((p) => new THREE.Vector2(p.x, p.y))); huecos.forEach((h) => s.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p.x, p.y))))); return s; }
async function prototipo(m, rectArte) {
  const escena = new THREE.Scene(), escenaSin = new THREE.Scene(), tex = new THREE.Texture(new globalThis.HTMLCanvasElement(64, 64, 'arte-h0')), paneles = [];
  m.panels.forEach((P, i) => {
    const ext = P.vertices, e = m.f2a2.paneles[i], huecos = e.huecos.map((h) => h.vertices), nH = huecos.length;
    const g = new THREE.ExtrudeGeometry(forma(ext, huecos), { depth: ESPESOR, bevelEnabled: false, curveSegments: 1, steps: 1 }); g.computeVertexNormals();
    const ga = new THREE.ShapeGeometry(forma(ext, huecos)); ga.translate(0, 0, ESPESOR + ARTE_Z); const pos = ga.attributes.position, uv = ga.attributes.uv; for (let k = 0; k < pos.count; k++) uv.setXY(k, (pos.getX(k) - rectArte.left) / rectArte.width, (rectArte.top - pos.getY(k)) / rectArte.height);
    const solido = metricasSolido(g, ext, huecos, e.areaNeta, nH), arte = metricasArte(ga, ext, huecos, e.areaNeta, rectArte); paneles.push({ panel: i, huecos: nH, solido, arte });
    const malla = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color: 0xd9d5cc })); malla.add(new THREE.Mesh(ga, new THREE.MeshBasicMaterial({ map: tex, transparent: true }))); escena.add(malla);
    const gs = new THREE.ExtrudeGeometry(forma(ext, []), { depth: ESPESOR, bevelEnabled: false, curveSegments: 1, steps: 1 }); gs.computeVertexNormals(); const gas = new THREE.ShapeGeometry(forma(ext, [])); gas.translate(0, 0, ESPESOR + ARTE_Z); const ms = new THREE.Mesh(gs, new THREE.MeshPhongMaterial({ color: 0xd9d5cc })); ms.add(new THREE.Mesh(gas, new THREE.MeshBasicMaterial({ map: tex, transparent: true }))); escenaSin.add(ms); // referencia: misma escena con arte, sin restar anillos
  });
  const glb = async (s) => { s.updateMatrixWorld(true); const ex = await loadExporter('src', s, () => {}); return Buffer.from(await ex.buildGLBBlobFromCurrentView().arrayBuffer()); };
  const conHuecos = await glb(escena), sinHuecos = await glb(escenaSin), v = validarGLB(conHuecos), errores = v.errores.filter((x) => x.codigo !== 'IMAGE_UNRECOGNIZED_FORMAT'); // lienzo simulado de Node: sin PNG real
  const { json } = parseGLB(conHuecos), tris = (j) => j.meshes.reduce((s, me) => s + me.primitives.reduce((t, p) => t + j.accessors[p.indices].count / 3, 0), 0);
  return { paneles, glb: { bytes: conHuecos.length, bytesSinHuecos: sinHuecos.length, triangulos: tris(json), triangulosSinHuecos: tris(parseGLB(sinHuecos).json), errores: errores.map((x) => x.codigo), degenerados: v.degenerados, mallas: json.meshes.length } };
}

const R = { fecha: new Date().toISOString(), three: THREE.REVISION, espesor: ESPESOR, eps: EPS, casos: {} };
for (const [id, c] of Object.entries(CASOS)) {
  const d = c.d(), out = { desc: c.desc }, rectArte = (() => { const xs = [], ys = []; for (const p of d.outerBoundary.points) { xs.push(p.anchor.x); ys.push(p.anchor.y); } return { left: Math.min(...xs), top: Math.max(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) }; })();
  try { const L = createLegacyEngine({ log: () => {} }).buildPanels(d); out.legacy = { paneles: L.panels.length, areas: L.panels.map((p) => r6(Math.abs(p.area))).sort((a, b) => a - b), total: r6(L.panels.reduce((s, p) => s + Math.abs(p.area), 0)) }; } catch (e) { out.legacy = { error: String(e.message || e) }; }
  try { const m = adaptarPanelModel(d, { eps: EPS });
    const anillos = m.f2a2.paneles.flatMap((e, i) => e.huecos.map((h) => { const c = centroide(h.vertices); const ocupa = m.panels.map((P, j) => (j !== i && Math.abs(Math.abs(areaAnillo(P.vertices)) - h.area) < 1e-6 * Math.max(1, h.area) && dentro(centroide(P.vertices), h.vertices) ? j : -1)).filter((j) => j >= 0);
      const islas = m.panels.map((P, j) => (j !== i && dentro(centroide(P.vertices), h.vertices) && Math.abs(areaAnillo(P.vertices)) < h.area - 1e-6 ? j : -1)).filter((j) => j >= 0);
      const interpretacion = h.tipo === 'hueco' && !ocupa.length ? (islas.length ? 'perforación con isla' : 'perforación') : (h.tipo !== 'hueco' && ocupa.length === 1 ? 'región de otro panel (no es perforación)' : 'incoherente: revisar');
      return { panel: i, tipo: h.tipo, area: r6(h.area), ocupadoPor: ocupa.length ? 'P' + ocupa.join(',P') : islas.length ? `vacío con isla P${islas.join(',P')}` : 'vacío', interpretacion, centro: [r6(c.x), r6(c.y)] }; }));
    out.experimental = { paneles: m.panels.length, bruta: m.panels.map((p) => r6(p.area)), neta: m.f2a2.paneles.map((e) => r6(e.areaNeta)), totalNeto: r6(m.f2a2.paneles.reduce((s, e) => s + e.areaNeta, 0)), anillos, islas: m.f2a2.paneles.map((e) => e.islas), diagnosticos: m.f2a2.diagnosticos.map((x) => x.tipo) };
    out.prototipo = await prototipo(m, rectArte);
  } catch (e) { out.experimental = { error: String(e.message || e) }; }
  R.casos[id] = out;
}

// ── resumen ──
const fallos = []; for (const [id, c] of Object.entries(R.casos)) { if (!c.prototipo) { fallos.push(`${id}: sin prototipo`); continue; }
  for (const p of c.prototipo.paneles) { const s = p.solido, a = p.arte; if (s.degenerados || !s.variedadCerrada || s.euler !== s.eulerEsperado || s.normalesMalOrientadas || s.errorArea > 1e-3 || Math.abs(s.areaParedes - s.paredesEsperadas) > 1e-3) fallos.push(`${id} P${p.panel}: sólido ${JSON.stringify(s)}`);
    if (a.errorArea > 1e-3 || a.uvIncoherentes || a.cubiertasEnHueco || a.sinCubrirEnMaterial) fallos.push(`${id} P${p.panel}: arte ${JSON.stringify(a)}`); }
  if (c.prototipo.glb.errores.length || c.prototipo.glb.degenerados) fallos.push(`${id}: GLB ${c.prototipo.glb.errores.join(',')} degenerados ${c.prototipo.glb.degenerados}`); }
R.fallosPrototipo = fallos;
const md = ['# H0 · huecos y ventanas (salida de tests/h0/h0-huecos.mjs)', '', `three.js r${R.three} · espesor ${ESPESOR} mm · ε ${EPS} mm · ${R.fecha}`, '',
  '| Caso | Legacy: paneles · áreas | Experimental: paneles · neta | Anillos interiores (panel · tipo · área · qué hay dentro → interpretación) | Prototipo: χ, cerrada, normales, área, arte, GLB |', '|---|---|---|---|---|',
  ...Object.entries(R.casos).map(([id, c]) => { const L = c.legacy.error ? 'error: ' + c.legacy.error : `${c.legacy.paneles} · ${c.legacy.areas.join(' / ')}`; const X = c.experimental.error ? 'error: ' + c.experimental.error : `${c.experimental.paneles} · ${c.experimental.neta.join(' / ')}`;
    const A = c.experimental.anillos ? (c.experimental.anillos.map((a) => `P${a.panel} · ${a.tipo} · ${a.area} · ${a.ocupadoPor} → ${a.interpretacion}`).join('<br>') || '—') : '—';
    const P = c.prototipo ? c.prototipo.paneles.filter((p) => p.huecos).map((p) => `P${p.panel}: χ ${p.solido.euler}/${p.solido.eulerEsperado}, ${p.solido.variedadCerrada ? 'cerrada' : 'ABIERTA'}, normales mal ${p.solido.normalesMalOrientadas}, Δárea ${p.solido.errorArea}, arte en hueco ${p.arte.cubiertasEnHueco}/${p.arte.muestrasEnHueco}`).join('<br>') + `<br>GLB: ${c.prototipo.glb.errores.length} errores, ${c.prototipo.glb.triangulos} triángulos (sin huecos ${c.prototipo.glb.triangulosSinHuecos})` : '—';
    return `| ${id} | ${L} | ${X} | ${A} | ${P} |`; }), '', `Fallos del prototipo: ${fallos.length ? fallos.join('; ') : 'ninguno'}`];
const dir = arg('salida'); if (dir) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'h0-huecos.json'), JSON.stringify(R, null, 1) + '\n'); fs.writeFileSync(path.join(dir, 'h0-huecos.md'), md.join('\n') + '\n'); }
console.log(md.join('\n')); process.exit(fallos.length ? 1 : 0);
