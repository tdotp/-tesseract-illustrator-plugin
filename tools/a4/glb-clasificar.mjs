// dev.7 (F3) — Clasificación FUNCIONAL de las mallas de un GLB del exportador de Tesseract y verificación topológica por categoría, según el contrato
// de la escena (src/scene/panel-meshes.js, artwork.js, crease-visuals.js; src/export/glb-scene.js). No sustituye a tools/a4/glb-huecos.mjs (que se
// conserva sin cambios como instrumento de la validación CEP): lo corrige donde su clasificación no llega.
//
// Categorías (cada malla recibe exactamente una, con la evidencia que la justifica; ninguna se excluye):
//   · puente   — nodo `foldBridgeTop` / `foldBridgeBottom` (rol exportado por glb-scene: `obj.name || userData.role`). Contrato (crease-visuals.js,
//                buildRibbonStripGeometry): cinta de 3 filas × 2 vértices = 6 vértices y 4 triángulos, una sola lámina DoubleSide. Sus 6 aristas de
//                contorno son ABIERTAS POR DISEÑO (no es un sólido). Se exige: 1 único lazo de 6 aristas, 3 aristas interiores manifold, sentido
//                coherente, y que los dos carriles (filas padre e hija) estén sobre la cara de DOS paneles distintos (a ≤ 0,01 mm de su plano).
//                Un nodo con ese nombre que no cumpla la estructura pasa a «otra».
//   · arte     — material con baseColorTexture y nombre que no es de puente. Contrato (artwork.js): ShapeGeometry plana con los mismos anillos que el
//                panel, a ART_*_OFFSET = 0,08 mm de una cara. Se exige: plana; paralela a la cara de un panel; contorno abierto = los lazos de esa
//                cara (exterior + huecos); ningún triángulo sobre un hueco; sentido coherente.
//   · panel    — sin textura, firma de extrusión (ExtrudeGeometry): triángulos de tapa en dos planos paralelos separados por el espesor y paredes
//                perpendiculares. Se exige: 0 bordes realmente abiertos, 0 aristas repetidas, 0 triángulos duplicados, tapas de igual área y bien
//                orientadas, paredes con la normal hacia fuera del material. Las uniones en T (KI-40) se informan como reserva, no como apertura.
//                Las paredes se subclasifican en exteriores e INTERIORES (sobre un lazo de hueco), con su propio recuento y orientación.
//   · otra     — todo lo que no cumple ninguna firma: se informa con el motivo. Nunca se descarta en silencio.
//
// Topología: soldadura EXACTA de vértices por identidad de los float32 escritos (mismo punto de origen y misma matriz ⇒ mismos bits). Sin cuantizar:
// las astillas submicrométricas del experimental (KI-40 informe, ~2e-5 mm) no se fusionan; glb-huecos cuantiza a 1e-4 mm y por eso puede contar
// «aristas repetidas» falsas tras plegar. Las uniones en T se reconocen geométricamente (tolerancia τ = 1e-4 mm, ≈ 13 ulp float32 a 0,1 m).
import { parseGLB, readAccessor } from '../../tests/lib/glb.mjs';

export const PARAM = Object.freeze({ TAU_MM: 1e-4, TOL_PLANO_MM: 0.01, ART_OFFSET_MM: 0.08, PUENTE_OFFSET_MM: 0.003, ASTILLA_MM: 1e-4, DELTA_MM: 0.01, COS_TAPA: 0.9999, COS_PARED: 1e-3 });
const NOMBRES_PUENTE = new Set(['foldBridgeTop', 'foldBridgeBottom']);

function mat4(n) { if (n.matrix) return n.matrix; const [tx, ty, tz] = n.translation || [0, 0, 0], [x, y, z, w] = n.rotation || [0, 0, 0, 1], [sx, sy, sz] = n.scale || [1, 1, 1];
  const xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  return [(1 - 2 * (yy + zz)) * sx, 2 * (xy + wz) * sx, 2 * (xz - wy) * sx, 0, 2 * (xy - wz) * sy, (1 - 2 * (xx + zz)) * sy, 2 * (yz + wx) * sy, 0, 2 * (xz + wy) * sz, 2 * (yz - wx) * sz, (1 - 2 * (xx + yy)) * sz, 0, tx, ty, tz, 1]; }
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const esIdentidad = (m) => m.every((v, i) => v === (i % 5 === 0 ? 1 : 0));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], esc = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], lon = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => esc(a, 1 / lon(a));

// ── lectura: vértices soldados por identidad exacta y triángulos en mm ──
function leerMallas(buf) {
  const g = parseGLB(buf), J = g.json, out = [];
  const visitar = (ni, padre) => { const n = J.nodes[ni], m = mul(padre, mat4(n));
    if (n.mesh !== undefined) J.meshes[n.mesh].primitives.forEach((p, pi) => {
      const mat = J.materials && p.material !== undefined ? J.materials[p.material] : null; const P = readAccessor(g, p.attributes.POSITION), I = p.indices !== undefined ? readAccessor(g, p.indices) : null;
      const id = new Map(), V = [], vid = []; const ident = esIdentidad(m);
      for (let i = 0; i < P.count; i++) { const x = P.data[3 * i], y = P.data[3 * i + 1], z = P.data[3 * i + 2];
        const w = ident ? [x, y, z] : [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
        const k = w.join(','); if (!id.has(k)) { id.set(k, V.length); V.push(esc(w, 1000)); } vid.push(id.get(k)); }
      const n3 = I ? I.count : P.count, T = []; for (let t = 0; t + 2 < n3; t += 3) T.push([0, 1, 2].map((j) => vid[I ? I.data[t + j] : t + j]));
      out.push({ nodo: ni, nombre: n.name || J.meshes[n.mesh].name || `mesh_${n.mesh}`, primitiva: pi, textura: !!(mat && mat.pbrMetallicRoughness && mat.pbrMetallicRoughness.baseColorTexture), dobleCara: !!(mat && mat.doubleSided), V, T }); });
    for (const c of n.children || []) visitar(c, m); };
  const I4 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; for (const r of (J.scenes[J.scene || 0].nodes || [])) visitar(r, I4); return out;
}

// ── topología sobre ids soldados ──
function topologia(V, T) {
  const dir = new Map(), triK = new Map(); let degenerados = 0; const validos = [];
  for (const t of T) { if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2] || lon(cruz(sub(V[t[1]], V[t[0]]), sub(V[t[2]], V[t[0]]))) === 0) { degenerados++; continue; } validos.push(t);
    const k = [...t].sort((a, b) => a - b).join('|'); triK.set(k, (triK.get(k) || 0) + 1); for (let i = 0; i < 3; i++) { const e = t[i] + '>' + t[(i + 1) % 3]; dir.set(e, (dir.get(e) || 0) + 1); } }
  const usados = [...new Set(validos.flat())]; let repetidas = 0; const sinOpuesta = [];
  for (const [e, n] of dir) { if (n > 1) repetidas++; const [a, b] = e.split('>').map(Number); if (!dir.has(b + '>' + a)) sinOpuesta.push([a, b]); }
  const tau = PARAM.TAU_MM; const enT = [], abiertas = [];
  for (const [a, b] of sinOpuesta) { const A = V[a], B = V[b], ab = sub(B, A), L2 = punto(ab, ab), L = Math.sqrt(L2);
    const medio = usados.filter((k) => k !== a && k !== b && (() => { const ap = sub(V[k], A), t = punto(ap, ab) / L2; return t > 1e-9 && t < 1 - 1e-9 && lon(cruz(ap, ab)) / L < tau; })()).sort((x, y) => punto(sub(V[x], A), ab) - punto(sub(V[y], A), ab));
    const cadena = [b, ...medio.slice().reverse(), a]; let cubre = medio.length > 0; for (let i = 0; i + 1 < cadena.length && cubre; i++) if (!dir.has(cadena[i] + '>' + cadena[i + 1])) cubre = false;
    if (!cubre) for (const e2 of dir.keys()) { const [c, d] = e2.split('>').map(Number); if (c === a && d === b) continue; const C = V[c], cd = sub(V[d], C), l2 = punto(cd, cd); if (l2 <= L2 * (1 + 1e-9)) continue;
      const sobre = (P) => { const cp = sub(P, C); return lon(cruz(cp, cd)) / Math.sqrt(l2) < tau ? punto(cp, cd) / l2 : null; }; const tb = sobre(B), ta = sobre(A); if (tb !== null && ta !== null && tb >= -1e-9 && ta <= 1 + 1e-9 && tb < ta) { cubre = true; break; } }
    (cubre ? enT : abiertas).push([a, b]); }
  return { triangulos: T.length, degenerados, repetidas, duplicados: [...triK.values()].reduce((s, n) => s + n - 1, 0), uniones: enT.length, abiertas, interioresManifold: [...dir.keys()].filter((e) => { const [a, b] = e.split('>'); return dir.has(b + '>' + a); }).length / 2 };
}
function lazos(aristas) { // aristas dirigidas abiertas → lazos cerrados (o cadenas abiertas)
  const sig = new Map(); for (const [a, b] of aristas) { if (!sig.has(a)) sig.set(a, []); sig.get(a).push(b); } const usado = new Set(), out = [];
  for (const [a0] of aristas) { if (usado.has(a0 + '>' + sig.get(a0)?.[0]) && sig.get(a0).every((b) => usado.has(a0 + '>' + b))) continue; const lazo = [a0]; let a = a0, cerrado = false;
    for (let g = 0; g <= aristas.length; g++) { const b = (sig.get(a) || []).find((x) => !usado.has(a + '>' + x)); if (b === undefined) break; usado.add(a + '>' + b); if (b === a0) { cerrado = true; break; } lazo.push(b); a = b; }
    if (lazo.length > 1 || cerrado) out.push({ vertices: lazo, cerrado }); }
  return out.filter((l) => l.vertices.length > 0 && (l.cerrado || l.vertices.length > 1));
}

// ── geometría 2D en el plano de una tapa ──
function base2D(n) { const e = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; const u = unit(cruz(n, e)), v = cruz(n, u); return (p) => [punto(p, u), punto(p, v)]; }
const area2 = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
function dentroTri(q, a, b, c, eps = 0) { const d = (p1, p2, p3) => (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]); const d1 = d(q, a, b), d2 = d(q, b, c), d3 = d(q, c, a); const ar = Math.abs(d(a, b, c)) || 1;
  return (d1 >= -eps * ar && d2 >= -eps * ar && d3 >= -eps * ar) || (d1 <= eps * ar && d2 <= eps * ar && d3 <= eps * ar); }
function distSeg2(q, a, b) { const ab = [b[0] - a[0], b[1] - a[1]], l2 = ab[0] ** 2 + ab[1] ** 2; let t = l2 ? ((q[0] - a[0]) * ab[0] + (q[1] - a[1]) * ab[1]) / l2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(q[0] - a[0] - t * ab[0], q[1] - a[1] - t * ab[1]); }

// ── panel ──
function analizarPanel(M) {
  const { V, T } = M; const tris = T.map((t) => { const c = cruz(sub(V[t[1]], V[t[0]]), sub(V[t[2]], V[t[0]])), a2 = lon(c); const h = Math.min(...[0, 1, 2].map((k) => a2 / lon(sub(V[t[(k + 1) % 3]], V[t[k]])))); return { t, n: a2 ? esc(c, 1 / a2) : [0, 0, 0], area: a2 / 2, h }; });
  const mayor = tris.reduce((m, x) => (x.area > m.area ? x : m), tris[0]); let n0 = mayor.n;
  const tapas = tris.filter((x) => x.h >= PARAM.ASTILLA_MM && Math.abs(punto(x.n, n0)) > PARAM.COS_TAPA), paredes = tris.filter((x) => x.h >= PARAM.ASTILLA_MM && Math.abs(punto(x.n, n0)) < PARAM.COS_PARED);
  const astillas = tris.filter((x) => x.h < PARAM.ASTILLA_MM).length, otros = tris.length - tapas.length - paredes.length - astillas;
  if (!tapas.length || !paredes.length) return { firma: false, motivo: `sin firma de extrusión (tapas ${tapas.length}, paredes ${paredes.length})` };
  const d = (p) => punto(p, n0); const ds = tapas.map((x) => d(V[x.t[0]])); let dmin = Math.min(...ds), dmax = Math.max(...ds);
  // n0 apunta de la tapa inferior a la superior
  const sup0 = tapas.filter((x) => Math.abs(d(V[x.t[0]]) - dmax) < PARAM.TOL_PLANO_MM); if (punto(sup0[0].n, n0) < 0) { n0 = esc(n0, -1); [dmin, dmax] = [-dmax, -dmin]; }
  const espesor = dmax - dmin; const sup = tapas.filter((x) => Math.abs(d(V[x.t[0]]) - dmax) < PARAM.TOL_PLANO_MM), inf = tapas.filter((x) => Math.abs(d(V[x.t[0]]) - dmin) < PARAM.TOL_PLANO_MM);
  const tapasMalOrientadas = sup.filter((x) => punto(x.n, n0) < 0).length + inf.filter((x) => punto(x.n, n0) > 0).length, tapasFueraDePlano = tapas.length - sup.length - inf.length;
  const aSup = sup.reduce((s, x) => s + x.area, 0), aInf = inf.reduce((s, x) => s + x.area, 0);
  // Lazos de cada tapa: aristas realmente abiertas del subconjunto de la tapa (las de las uniones en T no cuentan). La tapa superior gira CCW
  // alrededor de n0 y la inferior alrededor de −n0: en ambas, el material queda a la IZQUIERDA de cada arista de contorno a→b mirando desde fuera,
  // así que la normal exterior del contorno es (b−a)×n_tapa, igual para el contorno exterior que para los anillos.
  const p2 = base2D(n0); const lazosDe = (xs) => { const tp = topologia(V, xs.map((x) => x.t)); const Ls = lazos(tp.abiertas).filter((l) => l.cerrado).map((l) => ({ ...l, area: area2(l.vertices.map((k) => p2(V[k]))) })); Ls.sort((a, b) => Math.abs(b.area) - Math.abs(a.area)); return { Ls, abiertas: tp.abiertas }; };
  const S = lazosDe(sup), Iz = lazosDe(inf), L = S.Ls; const exterior = L[0], huecos = L.slice(1);
  const indiceLazo = (Ls) => { const m = new Map(); Ls.forEach((l, i) => l.vertices.forEach((k, j) => m.set(k + '>' + l.vertices[(j + 1) % l.vertices.length], i))); return m; };
  const iSup = indiceLazo(S.Ls), iInf = indiceLazo(Iz.Ls);
  const T2 = sup.map((x) => x.t.map((k) => p2(V[k])));
  const pared = { exteriores: 0, interiores: 0, orientacionMal: 0, sinAristaDeContorno: 0, alturaMal: 0, porHueco: huecos.map(() => ({ triangulos: 0, area: 0, orientacionMal: 0 })) };
  const enSegmento = (P, A, B) => { const ab = sub(B, A), L2 = punto(ab, ab), t = punto(sub(P, A), ab) / L2; return t > -1e-9 && t < 1 + 1e-9 && lon(cruz(sub(P, A), ab)) / Math.sqrt(L2) < PARAM.TAU_MM; };
  for (const x of paredes) { const alto = Math.max(...x.t.map((k) => d(V[k]))) - Math.min(...x.t.map((k) => d(V[k]))); if (Math.abs(alto - espesor) > PARAM.TOL_PLANO_MM) pared.alturaMal++;
    // la arista horizontal de la pared (dos vértices en la misma tapa) y la arista de contorno de esa tapa que la contiene
    const arriba = x.t.filter((k) => Math.abs(d(V[k]) - dmax) < PARAM.TOL_PLANO_MM), abajo = x.t.filter((k) => Math.abs(d(V[k]) - dmin) < PARAM.TOL_PLANO_MM);
    const [par, cara, idx, nT] = arriba.length === 2 ? [arriba, S, iSup, n0] : [abajo, Iz, iInf, esc(n0, -1)];
    // la arista de la pared puede abarcar varias aristas de contorno colineales (contorno subdividido en la tapa): basta con que su punto medio
    // esté sobre una arista de contorno y sus dos extremos sobre la recta de esa arista
    const sobreRecta = (P, A, B) => { const ab = sub(B, A); return lon(cruz(sub(P, A), ab)) / lon(ab) < PARAM.TAU_MM; };
    const e = par.length === 2 ? cara.abiertas.find(([a, b]) => par.every((k) => k === a || k === b || enSegmento(V[k], V[a], V[b])) || (enSegmento(esc(add(V[par[0]], V[par[1]]), 0.5), V[a], V[b]) && par.every((k) => sobreRecta(V[k], V[a], V[b])))) : undefined;
    if (!e) { pared.sinAristaDeContorno++; (pared.detalleSinArista = pared.detalleSinArista || []).push({ areaMm2: +x.area.toExponential(3), alturaMinMm: +x.h.toExponential(3), aristaMm: par.length === 2 ? +lon(sub(V[par[1]], V[par[0]])).toExponential(3) : null, verticesEnTapa: par.length }); continue; }
    const exteriorN = unit(cruz(sub(V[e[1]], V[e[0]]), nT)), mal = punto(x.n, exteriorN) <= 0; if (mal) { pared.orientacionMal++; (pared.detalleMal = pared.detalleMal || []).push({ areaMm2: +x.area.toExponential(3), alturaMinMm: +x.h.toExponential(3), coseno: +punto(x.n, exteriorN).toFixed(6) }); }
    const li = idx.get(e[0] + '>' + e[1]); if (li !== undefined && li > 0 && cara === S) { pared.interiores++; const h = pared.porHueco[li - 1]; h.triangulos++; h.area += x.area; if (mal) h.orientacionMal++; }
    else if (li !== undefined && li > 0) { pared.interiores++; const h = pared.porHueco[li - 1]; if (h) { h.triangulos++; h.area += x.area; if (mal) h.orientacionMal++; } } else pared.exteriores++; }
  return { firma: true, espesorMm: espesor, tapas: { superior: sup.length, inferior: inf.length, areaSuperiorMm2: aSup, areaInferiorMm2: aInf, malOrientadas: tapasMalOrientadas, fueraDePlano: tapasFueraDePlano },
    lazos: { exterior: exterior ? Math.abs(exterior.area) : 0, huecos: huecos.map((h) => Math.abs(h.area)) }, paredes: pared, astillas, otros, n0, dmax, dmin, p2, T2, L };
}

export function clasificarGlb(buf) {
  const M = leerMallas(buf), res = [];
  for (const m of M) { const top = topologia(m.V, m.T); const r = { nodo: m.nodo, nombre: m.nombre, textura: m.textura, vertices: m.V.length, ...top, abiertas: top.abiertas.length, categoria: 'otra', evidencia: '', fallos: [] }; r._m = m; r._top = top; res.push(r);
    if (NOMBRES_PUENTE.has(m.nombre)) { if (m.V.length === 6 && m.T.length === 4) { r.categoria = 'puente'; r.evidencia = `nodo ${m.nombre}: cinta 3×2 (6 vértices, 4 triángulos)`; } else r.evidencia = `nombre de puente sin la estructura 3×2 (${m.V.length} v, ${m.T.length} t)`; continue; }
    if (m.textura) { r.categoria = 'arte'; r.evidencia = 'material con baseColorTexture'; continue; }
    const P = analizarPanel(m); if (P.firma) { r.categoria = 'panel'; r.evidencia = `extrusión: ${P.tapas.superior}+${P.tapas.inferior} tapas, ${P.paredes.exteriores + P.paredes.interiores} paredes, espesor ${P.espesorMm.toFixed(4)} mm`; r._p = P; } else r.evidencia = P.motivo; }
  const paneles = res.filter((r) => r.categoria === 'panel');
  // verificación por categoría
  for (const r of paneles) { const P = r._p; r.panel = { espesorMm: +P.espesorMm.toFixed(6), tapas: { ...P.tapas, areaSuperiorMm2: +P.tapas.areaSuperiorMm2.toFixed(4), areaInferiorMm2: +P.tapas.areaInferiorMm2.toFixed(4) }, lazos: { exterior: +P.lazos.exterior.toFixed(4), huecos: P.lazos.huecos.map((a) => +a.toFixed(4)) },
      paredes: { ...P.paredes, porHueco: P.paredes.porHueco.map((h) => ({ ...h, area: +h.area.toFixed(4) })) }, astillas: P.astillas, otros: P.otros };
    if (r.abiertas) r.fallos.push(`${r.abiertas} bordes realmente abiertos`); if (r.repetidas) r.fallos.push(`${r.repetidas} aristas dirigidas repetidas`); if (r.duplicados) r.fallos.push(`${r.duplicados} triángulos duplicados`);
    if (P.tapas.malOrientadas) r.fallos.push(`${P.tapas.malOrientadas} tapas mal orientadas`); if (P.tapas.fueraDePlano) r.fallos.push(`${P.tapas.fueraDePlano} triángulos de tapa fuera de los dos planos`);
    if (Math.abs(P.tapas.areaSuperiorMm2 - P.tapas.areaInferiorMm2) > 1e-6 * Math.max(1, P.tapas.areaSuperiorMm2)) r.fallos.push('tapas de distinta área');
    if (P.paredes.orientacionMal) r.fallos.push(`${P.paredes.orientacionMal} paredes con la normal hacia el material`); if (P.paredes.sinAristaDeContorno) r.fallos.push(`${P.paredes.sinAristaDeContorno} paredes sin arista de contorno en su tapa`); if (P.paredes.alturaMal) r.fallos.push(`${P.paredes.alturaMal} paredes de altura ≠ espesor`); if (P.otros) r.fallos.push(`${P.otros} triángulos ni tapa ni pared`);
    r.reservas = r.uniones ? [`KI-40: ${r.uniones} uniones en T`] : []; }
  const planoDe = (r, lado) => { const P = r._p; return lado > 0 ? { n: P.n0, d: P.dmax } : { n: esc(P.n0, -1), d: -P.dmin }; };
  const sobreCara = (p, tolPlano, offset, contener = true) => { // ¿qué panel tiene una cara a `offset` (± tolPlano) de p y (si `contener`) la contiene en proyección?
    const out = []; for (const r of paneles) for (const lado of [1, -1]) { const { n, d } = planoDe(r, lado); const dist = punto(p, n) - d; if (Math.abs(dist - offset) <= tolPlano) { const q = r._p.p2(p); if (!contener || r._p.T2.some(([a, b, c]) => dentroTri(q, a, b, c, 1e-9))) out.push({ nodo: r.nodo, lado, dist }); } } return out; };
  for (const r of res.filter((x) => x.categoria === 'puente')) { const { V } = r._m, top = r._top, L = lazos(top.abiertas); const p = r.puente = { aristasAbiertas: top.abiertas.length, lazos: L.length, lazoCerrado: L.length === 1 && L[0].cerrado, interioresManifold: top.interioresManifold };
    if (!(top.abiertas.length === 6 && p.lazoCerrado)) r.fallos.push(`contorno: ${top.abiertas.length} aristas abiertas en ${L.length} lazo(s) (contrato: 6 en 1 lazo)`);
    if (top.interioresManifold !== 3 || top.repetidas || top.duplicados) r.fallos.push(`interior no manifold o sentido incoherente (manifold ${top.interioresManifold}, repetidas ${top.repetidas})`);
    if (p.lazoCerrado) { const lz = L[0].vertices, lado = lz.map((k, i) => [k, lz[(i + 1) % lz.length]]), lg = lado.map(([a, b]) => lon(sub(V[b], V[a]))); const orden = lg.map((l, i) => i).sort((a, b) => lg[b] - lg[a]); const carriles = orden.slice(0, 2).map((i) => lado[i]);
      // Carril: sus dos extremos a PUENTE_OFFSET (± TOL_PLANO) fuera de la cara de un panel, y su punto medio contenido en esa cara. Los extremos
      // pueden caer fuera del contorno en esquinas no perpendiculares al pliegue (se desplazan `inset` en perpendicular al pliegue); el medio, no.
      const off = PARAM.PUENTE_OFFSET_MM; p.carriles = carriles.map(([a, b]) => { const s = [a, b].map((k) => sobreCara(V[k], PARAM.TOL_PLANO_MM, off, false)), m = sobreCara(esc(add(V[a], V[b]), 0.5), PARAM.TOL_PLANO_MM, off, true);
        const comun = m.filter((x) => s.every((sk) => sk.some((y) => y.nodo === x.nodo && y.lado === x.lado)));
        // diagnóstico: si el carril está en el plano de una cara pero su punto medio cae FUERA de ella, a qué distancia (mm) del material queda
        const enPlano = sobreCara(esc(add(V[a], V[b]), 0.5), PARAM.TOL_PLANO_MM, off, false).filter((x) => s.every((sk) => sk.some((y) => y.nodo === x.nodo && y.lado === x.lado)) && !comun.some((c) => c.nodo === x.nodo));
        const fuera = enPlano.map((x) => { const q = paneles.find((r) => r.nodo === x.nodo)._p, pm = q.p2(esc(add(V[a], V[b]), 0.5)); return { nodo: x.nodo, distanciaAlMaterialMm: +Math.min(...q.T2.flatMap(([u, v, w]) => [distSeg2(pm, u, v), distSeg2(pm, v, w), distSeg2(pm, w, u)])).toFixed(4) }; });
        return { longitudMm: +lon(sub(V[b], V[a])).toFixed(4), paneles: [...new Set(comun.map((x) => x.nodo))], cara: comun.map((x) => (x.lado > 0 ? '+n' : '−n')), ...(fuera.length ? { enPlanoPeroFuera: fuera } : {}) }; });
      const pa = p.carriles.map((c) => c.paneles); const dos = pa[0].length >= 1 && pa[1].length >= 1 && pa[0].some((a) => pa[1].some((b) => b !== a));
      if (!dos) r.fallos.push(`carriles no apoyados en dos paneles distintos (${JSON.stringify(pa)})`);
      p.contorno = lado.map(([a, b]) => [V[a], V[b]].map((v) => v.map((x) => +x.toFixed(4)))); } }
  for (const r of res.filter((x) => x.categoria === 'arte')) { const { V, T } = r._m, top = r._top; const mayor = T.map((t) => cruz(sub(V[t[1]], V[t[0]]), sub(V[t[2]], V[t[0]]))).reduce((m, c) => (lon(c) > lon(m) ? c : m), [0, 0, 0]); const n = unit(mayor);
    const d0 = punto(V[0], n), plano = Math.max(...V.map((v) => Math.abs(punto(v, n) - d0))); const a = r.arte = { planaMm: +plano.toExponential(3) };
    if (plano > 1e-3) r.fallos.push(`no plana (${plano.toExponential(2)} mm)`);
    const cand = []; for (const q of paneles) for (const lado of [1, -1]) { const { n: m, d } = planoDe(q, lado); if (Math.abs(punto(n, m)) > PARAM.COS_TAPA) { const dist = punto(V[0], m) - d; if (Math.abs(dist - PARAM.ART_OFFSET_MM) <= PARAM.TOL_PLANO_MM) cand.push({ q, lado, dist }); } }
    const c0 = cand.find(({ q }) => V.every((v) => { const p = q._p.p2(v); return q._p.L.some((l) => l.vertices.some((k, i) => distSeg2(p, q._p.p2(q._m.V[k]), q._p.p2(q._m.V[l.vertices[(i + 1) % l.vertices.length]])) < 0.01)) || q._p.T2.some(([x, y, z]) => dentroTri(p, x, y, z, 1e-9)); }));
    if (!c0) { r.fallos.push('no está sobre la cara de ningún panel a 0,08 mm'); continue; } const Q = c0.q._p; a.panel = c0.q.nodo; a.cara = c0.lado > 0 ? 'superior' : 'inferior'; a.offsetMm = +c0.dist.toFixed(4);
    const L = lazos(top.abiertas); a.lazosArte = L.length; a.lazosCara = Q.L.length; if (L.length !== Q.L.length) r.fallos.push(`contorno: ${L.length} lazos frente a ${Q.L.length} de la cara`);
    const lejos = top.abiertas.flat().filter((k) => { const p = Q.p2(V[k]); return !Q.L.some((l) => l.vertices.some((kk, i) => distSeg2(p, Q.p2(c0.q._m.V[kk]), Q.p2(c0.q._m.V[l.vertices[(i + 1) % l.vertices.length]])) < 0.01)); }).length;
    a.verticesContornoFueraDeLaCara = lejos; if (lejos) r.fallos.push(`${lejos} vértices del contorno del arte fuera del contorno de la cara`);
    const sobreHueco = T.filter((t) => { const c = Q.p2(esc(add(add(V[t[0]], V[t[1]]), V[t[2]]), 1 / 3)); return !Q.T2.some(([x, y, z]) => dentroTri(c, x, y, z, 1e-9)); }).length; a.triangulosSobreHueco = sobreHueco; if (sobreHueco) r.fallos.push(`${sobreHueco} triángulos del arte fuera del material (sobre un hueco o fuera del panel)`);
    if (top.repetidas || top.duplicados) r.fallos.push('sentido incoherente o duplicados'); }
  for (const r of res.filter((x) => x.categoria === 'otra')) r.fallos.push('sin categoría: ' + r.evidencia);
  const porCat = (c) => res.filter((r) => r.categoria === c); const resumen = {};
  for (const c of ['panel', 'arte', 'puente', 'otra']) { const xs = porCat(c); resumen[c] = { mallas: xs.length, conFallos: xs.filter((r) => r.fallos.length).length, abiertas: xs.reduce((s, r) => s + r.abiertas, 0), uniones: xs.reduce((s, r) => s + r.uniones, 0), repetidas: xs.reduce((s, r) => s + r.repetidas, 0) }; }
  resumen.paredInterior = { paneles: paneles.filter((r) => r.panel.paredes.interiores).length, triangulos: paneles.reduce((s, r) => s + r.panel.paredes.interiores, 0), orientacionMal: paneles.reduce((s, r) => s + r.panel.paredes.porHueco.reduce((t, h) => t + h.orientacionMal, 0), 0), huecos: paneles.reduce((s, r) => s + r.panel.lazos.huecos.length, 0), huecosSinPared: paneles.reduce((s, r) => s + r.panel.paredes.porHueco.filter((h) => !h.triangulos).length, 0) };
  const mallas = res.map(({ _m, _top, _p, ...x }) => x); return { resumen, mallas };
}
