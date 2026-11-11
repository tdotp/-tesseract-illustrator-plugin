// dev.7 — Análisis geométrico de un GLB exportado (CEP real o banco), sin acceso al estado interno del panel: por cada malla sin textura (sólidos de
// panel; el arte lleva textura), triángulos, degenerados, área de la cara superior (normal +Y, en mm², con el modelo plano) y topología de aristas
// (estanca; uniones en T de KI-40; bordes abiertos; aristas repetidas). Distingue CONFORMIDAD glTF (validador aparte) de ESTANQUEIDAD geométrica.
import { parseGLB, readAccessor } from '../../tests/lib/glb.mjs';

function mat4(n) { if (n.matrix) return n.matrix; const [tx, ty, tz] = n.translation || [0, 0, 0], [x, y, z, w] = n.rotation || [0, 0, 0, 1], [sx, sy, sz] = n.scale || [1, 1, 1];
  const xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  return [(1 - 2 * (yy + zz)) * sx, 2 * (xy + wz) * sx, 2 * (xz - wy) * sx, 0, 2 * (xy - wz) * sy, (1 - 2 * (xx + zz)) * sy, 2 * (yz + wx) * sy, 0, 2 * (xz + wy) * sz, 2 * (yz - wx) * sz, (1 - 2 * (xx + yy)) * sz, 0, tx, ty, tz, 1]; }
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const ap = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lon = (a) => Math.hypot(...a), punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function topologia(tris) { // tris en mm; claves a 1e-4 mm
  const k = (v) => v.map((x) => x.toFixed(4)).join(','), pos = new Map(), dir = new Map();
  for (const t of tris) { const ks = t.map(k); t.forEach((v, i) => pos.set(ks[i], v)); for (let i = 0; i < 3; i++) { const e = ks[i] + '>' + ks[(i + 1) % 3]; dir.set(e, (dir.get(e) || 0) + 1); } }
  let enT = 0, abiertas = 0, repetidas = 0; const vs = [...pos.entries()];
  for (const [e, n] of dir) { if (n > 1) repetidas++; const [ka, kb] = e.split('>'); if (dir.has(kb + '>' + ka)) continue; const a = pos.get(ka), b = pos.get(kb), ab = sub(b, a), L2 = punto(ab, ab);
    const medio = vs.filter(([kk, p]) => kk !== ka && kk !== kb && (() => { const apv = sub(p, a), t = punto(apv, ab) / L2; return t > 1e-9 && t < 1 - 1e-9 && lon(cruz(apv, ab)) < 1e-4 * Math.sqrt(L2); })()).map(([kk, p]) => [kk, punto(sub(p, a), ab) / L2]).sort((x, y) => x[1] - y[1]).map(([kk]) => kk);
    const cadena = [kb, ...medio.slice().reverse(), ka]; let cubre = medio.length > 0; for (let i = 0; i + 1 < cadena.length && cubre; i++) if (!dir.has(cadena[i] + '>' + cadena[i + 1])) cubre = false;
    if (!cubre) for (const e2 of dir.keys()) { const [kc, kd] = e2.split('>'); const c = pos.get(kc), d = pos.get(kd), cd = sub(d, c), l2 = punto(cd, cd); if (l2 <= L2 * (1 + 1e-9)) continue;
      const sobre = (p) => { const cp = sub(p, c); return lon(cruz(cp, cd)) < 1e-4 * Math.sqrt(l2) ? punto(cp, cd) / l2 : null; }; const tb = sobre(b), ta = sobre(a); if (tb !== null && ta !== null && tb >= -1e-9 && ta <= 1 + 1e-9 && tb < ta) { cubre = true; break; } }
    if (cubre) enT++; else abiertas++; }
  return { estanca: enT === 0 && abiertas === 0 && repetidas === 0, aristasEnT: enT, aristasAbiertas: abiertas, aristasRepetidas: repetidas };
}

export function analizarGlbHuecos(buf) {
  const g = parseGLB(buf), J = g.json, mallas = [];
  const visitar = (ni, padre) => { const n = J.nodes[ni], m = mul(padre, mat4(n)); if (n.mesh !== undefined) for (const p of J.meshes[n.mesh].primitives) {
      const mat = J.materials && p.material !== undefined ? J.materials[p.material] : null, textura = !!(mat && mat.pbrMetallicRoughness && mat.pbrMetallicRoughness.baseColorTexture);
      const P = readAccessor(g, p.attributes.POSITION), I = p.indices !== undefined ? readAccessor(g, p.indices) : null, n3 = I ? I.count : P.count, tris = []; let deg = 0, sup = 0;
      for (let t = 0; t < n3; t += 3) { const v = [0, 1, 2].map((j) => { const i = I ? I.data[t + j] : t + j; return ap(m, [P.data[3 * i], P.data[3 * i + 1], P.data[3 * i + 2]]).map((x) => x * 1000); }); // m → mm
        const nn = cruz(sub(v[1], v[0]), sub(v[2], v[0])), a2 = lon(nn); if (a2 < 1e-8) { deg++; continue; } tris.push(v); if (nn[1] / a2 > 0.999) sup += a2 / 2; }
      mallas.push({ nodo: ni, textura, triangulos: n3 / 3, degenerados: deg, areaSuperiorMm2: Math.round(sup * 1000) / 1000, ...topologia(tris) }); }
    for (const c of n.children || []) visitar(c, m); };
  const I4 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; for (const r of (J.scenes[J.scene || 0].nodes || [])) visitar(r, I4);
  const paneles = mallas.filter((x) => !x.textura && x.areaSuperiorMm2 > 1);
  return { mallas: mallas.length, conTextura: mallas.filter((x) => x.textura).length, paneles: paneles.length, areasSuperiores: paneles.map((x) => x.areaSuperiorMm2).sort((a, b) => a - b),
    triangulosPaneles: paneles.map((x) => x.triangulos), degenerados: mallas.reduce((s, x) => s + x.degenerados, 0), estancas: paneles.filter((x) => x.estanca).length,
    uniones: paneles.reduce((s, x) => s + x.aristasEnT, 0), abiertas: paneles.reduce((s, x) => s + x.aristasAbiertas, 0), repetidas: paneles.reduce((s, x) => s + x.aristasRepetidas, 0), detalle: mallas };
}
