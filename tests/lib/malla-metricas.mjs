// dev.7 — Métricas de malla perforada, las mismas de H0 (tests/h0/h0-huecos.mjs) aplicadas a las mallas que construyen los módulos REALES de
// src/scene: área de las caras superior e inferior frente a la neta, paredes = (perímetro exterior + perímetros de los anillos) × espesor,
// triángulos degenerados, variedad cerrada y orientada (cada arista dirigida tiene su opuesta y no se repite), Euler χ = 2 − 2h, normales
// hacia fuera (con un vértice de pinzamiento, la única no-variedad admisible es la arista vertical en ese vértice: `repetidasXY`), y en el arte: área, UV con la fórmula de applyArtUVs y cobertura (0 muestras de una región excluida cubiertas, 0 de material sin cubrir).
// THREE debe estar en globalThis (tests/lib/a8.mjs · setupEnv).
export const areaAnillo = (v) => { let a = 0; for (let i = 0; i < v.length; i++) { const p = v[i], q = v[(i + 1) % v.length]; a += p.x * q.y - q.x * p.y; } return a / 2; };
export const dentro = (p, v) => { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
export const perimetro = (v) => v.reduce((s, p, i) => s + Math.hypot(v[(i + 1) % v.length].x - p.x, v[(i + 1) % v.length].y - p.y), 0);
export const enMaterial = (p, ext, huecos) => dentro(p, ext) && !huecos.some((h) => dentro(p, h));

export function triangulos(g, m = null) {
  const T = globalThis.THREE, P = g.attributes.position, I = g.index; const n = I ? I.count / 3 : P.count / 3, out = [];
  for (let t = 0; t < n; t++) { const k = [0, 1, 2].map((j) => (I ? I.getX(3 * t + j) : 3 * t + j)); out.push(k.map((i) => { const v = new T.Vector3(P.getX(i), P.getY(i), P.getZ(i)); return m ? v.applyMatrix4(m) : v; })); }
  return out;
}
const normalTri = ([a, b, c]) => new globalThis.THREE.Vector3().subVectors(b, a).cross(new globalThis.THREE.Vector3().subVectors(c, a));

// Sólido extruido de un panel, en coordenadas locales (ext y huecos centrados como la escena), con espesor `t`.
export function metricasSolido(g, ext, huecos, t, { decimales = 5 } = {}) {
  const T = globalThis.THREE, tris = triangulos(g); let deg = 0, sup = 0, inf = 0, pared = 0, normalMal = 0; const clave = (v) => `${v.x.toFixed(decimales)},${v.y.toFixed(decimales)},${v.z.toFixed(decimales)}`; const verts = new Set(), dir = new Map();
  for (const tr of tris) { const n = normalTri(tr), a2 = n.length(); if (a2 < 1e-10) { deg++; continue; } n.normalize(); const a = a2 / 2;
    if (n.z > 0.999) sup += a; else if (n.z < -0.999) inf += a; else if (Math.abs(n.z) < 1e-6) pared += a;
    const c = new T.Vector3().add(tr[0]).add(tr[1]).add(tr[2]).multiplyScalar(1 / 3), fuera = c.clone().addScaledVector(n, 1e-3), atras = c.clone().addScaledVector(n, -1e-3);
    const solido = (p) => p.z > 1e-9 && p.z < t - 1e-9 && enMaterial(p, ext, huecos), solidoCerrado = (p) => p.z >= -1e-9 && p.z <= t + 1e-9 && enMaterial(p, ext, huecos);
    if (solido(fuera) || !solidoCerrado(atras)) normalMal++;
    const k = tr.map(clave); k.forEach((x) => verts.add(x)); for (let i = 0; i < 3; i++) { const e = k[i] + '|' + k[(i + 1) % 3]; dir.set(e, (dir.get(e) || 0) + 1); } }
  let aristas = 0, sinPareja = 0, repetidas = 0; const vistas = new Set(), repetidasXY = new Set();
  for (const [e, n] of dir) { const [a, b] = e.split('|'), inv = b + '|' + a; if (n > 1) { repetidas++; const [ax, ay] = a.split(','), [bx, by] = b.split(','); repetidasXY.add(ax === bx && ay === by ? ax + ',' + ay : 'no-vertical'); } if (!dir.has(inv)) sinPareja++; const u = a < b ? e : inv; if (!vistas.has(u)) { vistas.add(u); aristas++; } }
  const area = Math.abs(areaAnillo(ext)) - huecos.reduce((s, h) => s + Math.abs(areaAnillo(h)), 0);
  return { triangulos: tris.length, degenerados: deg, areaSuperior: sup, areaInferior: inf, areaNeta: area, areaParedes: pared, paredesEsperadas: (perimetro(ext) + huecos.reduce((s, h) => s + perimetro(h), 0)) * t,
    variedadCerrada: sinPareja === 0 && repetidas === 0, sinPareja, repetidasXY: [...repetidasXY], euler: verts.size - aristas + (tris.length - deg), eulerEsperado: 2 - 2 * huecos.length, normalesMalOrientadas: normalMal };
}

// Superficie de arte (ShapeGeometry) de un panel; rect = artboard en mm; centro = centrado de la escena (S.foldData.center).
export function metricasArte(g, ext, huecos, rect, centro) {
  const tris = triangulos(g); let sup = 0, uvMal = 0; const P = g.attributes.position, U = g.attributes.uv;
  for (const tr of tris) sup += normalTri(tr).length() / 2;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i) + centro.x, y = P.getY(i) + centro.y, u = U.getX(i), v = U.getY(i); if (Math.abs(u - (x - rect.left) / rect.width) > 1e-6 || Math.abs(v - (rect.top - y) / rect.height) > 1e-6) uvMal++; }
  const cubre = (p) => tris.some(([a, b, c]) => { const d = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y), s = ((b.x - p.x) * (c.y - p.y) - (c.x - p.x) * (b.y - p.y)) / d, t2 = ((c.x - p.x) * (a.y - p.y) - (a.x - p.x) * (c.y - p.y)) / d; return s > 1e-9 && t2 > 1e-9 && 1 - s - t2 > 1e-9; });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of ext) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
  let enHueco = 0, cubiertos = 0, enMat = 0, sinCubrir = 0;
  for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const p = { x: x0 + (x1 - x0) * (i + 0.3711) / 40, y: y0 + (y1 - y0) * (j + 0.6173) / 40 }; if (!dentro(p, ext)) continue; // rejilla desplazada: ninguna muestra sobre una arista
    if (huecos.some((h) => dentro(p, h))) { enHueco++; if (cubre(p)) cubiertos++; } else { enMat++; if (!cubre(p)) sinCubrir++; } }
  return { triangulos: tris.length, area: sup, uvIncoherentes: uvMal, muestrasEnHueco: enHueco, cubiertasEnHueco: cubiertos, muestrasEnMaterial: enMat, sinCubrirEnMaterial: sinCubrir };
}

// Uniones en T de la cara superior (z = t): vértices de la propia cara que caen DENTRO de una arista de uno de sus triángulos. Las produce el earcut de
// three.js r132 con vértices colineales (KI-40): la malla cubre bien el área, pero no es estanca en sentido estricto.
export function unionesEnT(g, t) {
  const tris = triangulos(g).filter((tr) => tr.every((v) => Math.abs(v.z - t) < 1e-6)); const vs = []; const k = new Set();
  for (const tr of tris) for (const v of tr) { const c = v.x.toFixed(6) + ',' + v.y.toFixed(6); if (!k.has(c)) { k.add(c); vs.push(v); } }
  const dentroDeArista = (p, a, b) => { const cr = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x); if (Math.abs(cr) > 1e-7 * Math.max(1, Math.hypot(b.x - a.x, b.y - a.y))) return false; const d = (p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y), l = (b.x - a.x) ** 2 + (b.y - a.y) ** 2; return d > 1e-9 * l && d < l * (1 - 1e-9); };
  let n = 0; for (const tr of tris) for (let i = 0; i < 3; i++) for (const p of vs) if (dentroDeArista(p, tr[i], tr[(i + 1) % 3])) n++; return n;
}
