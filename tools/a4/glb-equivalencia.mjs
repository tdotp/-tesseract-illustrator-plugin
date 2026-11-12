// dev.7 — Comparador GEOMÉTRICO de dos GLB del exportador de Tesseract producidos en entornos JavaScript distintos (p. ej. CEP/Chromium 99 frente a
// Chrome headless del banco). Es un SEGUNDO criterio, aparte de la comparación binaria (que no sustituye ni reescribe): el resultado binario se informa
// siempre por separado (`binarioIgual`).
//
// Qué exige (nada de esto admite tolerancia):
//   · cabecera y chunk JSON idénticos (estructura, jerarquía de nodos, mallas, materiales, accessors, bufferViews, imágenes), salvo, si existieran,
//     min/max de los accessors NORMAL, que se comparan con el umbral de normales;
//   · chunk BIN de la misma longitud e IDÉNTICO byte a byte fuera de los rangos de los accessors NORMAL: posiciones, índices, UV, imágenes y cualquier
//     otro dato quedan cubiertos sin excepción;
//   · mismas mallas, primitivas y triángulos (consecuencia de lo anterior; se cuentan y se informan).
// Qué admite en las normales (accessors NORMAL, float32), con umbrales DERIVADOS del formato, no del GLB observado:
//   · ningún componente NaN ni infinito (en ninguno de los dos archivos);
//   · normales unitarias en ambos: |‖n‖ − 1| ≤ UNITARIA = √3·2^-25. El exportador normaliza en float64 y escribe float32 una sola vez; cada componente
//     |c| < 1 se redondea con error ≤ ½ ulp ≤ 2^-25, así que la norma del vector almacenado dista de 1 a lo sumo √3·2^-25;
//   · diferencia por componente |Δc| ≤ COMPONENTE = 2^-24: el mayor paso float32 para |c| < 1 (½ ulp(1) = ulp en [0,5, 1)). Dos motores que
//     difieren en el último bit float64 de un cálculo (p. ej. funciones trascendentes de ECMA-262, «implementation-approximated») solo pueden
//     acabar en float32 vecinos, a una distancia ≤ 1 ulp de la magnitud del componente ≤ 2^-24. Un cambio mayor no es ruido de redondeo;
//   · ángulo entre normales ≤ ANGULO = 2·√3·2^-24 rad (≈ 2,06e-7 rad ≈ 1,18e-5°): cota de 2·asin(‖Δn‖/2) con ‖Δn‖ ≤ √3·COMPONENTE, con un factor 2
//     de margen para vectores que no son exactamente unitarios. Se mide con atan2(‖a×b‖, a·b) (acos(a·b) está mal condicionado cerca de 1);
//   · orientación consistente: misma semiesfera (a·b > 0) y, para cada triángulo, el mismo signo de normal·(normal geométrica del triángulo) en los
//     dos archivos (las posiciones e índices ya son idénticos).
// Superficies y topología: como posiciones e índices son idénticos byte a byte, las áreas y la topología coinciden; se recalculan (área por malla en
// mm² y aristas dirigidas) y se informan para que la igualdad sea visible y no solo deducida.
import { parseGLB, readAccessor } from '../../tests/lib/glb.mjs';

export const UMBRALES = Object.freeze({ COMPONENTE: 2 ** -24, UNITARIA: Math.sqrt(3) * 2 ** -25, ANGULO: 2 * Math.sqrt(3) * 2 ** -24 });

const NCOMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, BYTES = { 5126: 4, 5125: 4, 5123: 2, 5121: 1 };

// Copia profunda del JSON sin min/max de los accessors NORMAL (se comparan aparte)
function jsonSinMinMaxNormal(J, normales) { const c = JSON.parse(JSON.stringify(J)); for (const i of normales) { delete c.accessors[i].min; delete c.accessors[i].max; } return c; }
function accessorsNormal(J) { const s = new Set(); for (const m of J.meshes || []) for (const p of m.primitives) if (p.attributes.NORMAL !== undefined) s.add(p.attributes.NORMAL); return s; }
function usadoSoloComoNormal(J, idx) { // un accessor NORMAL que además se use como otra cosa no puede tener tolerancia
  for (const m of J.meshes || []) for (const p of m.primitives) { for (const [k, a] of Object.entries(p.attributes)) if (a === idx && k !== 'NORMAL') return false; if (p.indices === idx) return false; }
  return true; }
function rango(J, idx) { const a = J.accessors[idx], bv = J.bufferViews[a.bufferView], n = NCOMP[a.type], sz = BYTES[a.componentType]; const ini = (bv.byteOffset || 0) + (a.byteOffset || 0); const paso = bv.byteStride || n * sz;
  return { ini, fin: ini + (a.count - 1) * paso + n * sz, paso, n, sz }; }

const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], lon = (a) => Math.hypot(a[0], a[1], a[2]);
const anguloRobusto = (a, b) => Math.atan2(lon(cruz(a, b)), punto(a, b));

function metricasMallas(g) { // área por malla (mm²) y huella de topología (aristas dirigidas por índice)
  const J = g.json, out = [];
  (J.meshes || []).forEach((m, mi) => m.primitives.forEach((p, pi) => { const P = readAccessor(g, p.attributes.POSITION), I = p.indices !== undefined ? readAccessor(g, p.indices) : null, n = I ? I.count : P.count; let area = 0; const aristas = [];
    for (let t = 0; t + 2 < n; t += 3) { const ix = [0, 1, 2].map((k) => (I ? I.data[t + k] : t + k)); const v = ix.map((i) => [P.data[3 * i] * 1000, P.data[3 * i + 1] * 1000, P.data[3 * i + 2] * 1000]);
      area += lon(cruz([v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], [v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]])) / 2; for (let k = 0; k < 3; k++) aristas.push(ix[k] + '>' + ix[(k + 1) % 3]); }
    out.push({ malla: m.name || `mesh_${mi}`, primitiva: pi, triangulos: n / 3, areaMm2: area, topologia: aristas.sort().join(',') }); }));
  return out;
}

export function compararGlbGeometrico(bufRef, bufCand, { maxDetalle = 20 } = {}) {
  const R = { equivalente: false, binarioIgual: Buffer.compare(Buffer.from(bufRef), Buffer.from(bufCand)) === 0, umbrales: { ...UMBRALES }, comprobaciones: {}, normales: null, mallas: null, motivos: [] };
  const falla = (m) => { R.motivos.push(m); };
  let A, B; try { A = parseGLB(bufRef); B = parseGLB(bufCand); } catch (e) { falla('GLB ilegible: ' + e.message); return R; }
  const NA = accessorsNormal(A.json), NB = accessorsNormal(B.json);
  // 1. Estructura (JSON) idéntica salvo min/max de NORMAL
  const estructura = JSON.stringify(jsonSinMinMaxNormal(A.json, NA)) === JSON.stringify(jsonSinMinMaxNormal(B.json, NB));
  R.comprobaciones.estructuraIgual = estructura; if (!estructura) { falla('estructura GLB distinta (JSON: nodos, jerarquía, mallas, materiales, accessors o bufferViews)'); return R; }
  const J = A.json; const normales = [...NA];
  for (const i of normales) if (!usadoSoloComoNormal(J, i)) { falla(`el accessor ${i} se usa como NORMAL y como otro dato: sin tolerancia posible`); return R; }
  // 2. BIN idéntico fuera de los accessors NORMAL
  if (A.bin.length !== B.bin.length) { falla('longitud del chunk BIN distinta'); R.comprobaciones.binFueraDeNormalesIgual = false; return R; }
  const mascara = new Uint8Array(A.bin.length); const rangos = normales.map((i) => ({ i, ...rango(J, i) }));
  for (const r of rangos) for (let v = 0; v < J.accessors[r.i].count; v++) for (let b = 0; b < r.n * r.sz; b++) mascara[r.ini + v * r.paso + b] = 1;
  let distintosFuera = 0, primero = -1; for (let i = 0; i < A.bin.length; i++) if (!mascara[i] && A.bin[i] !== B.bin[i]) { distintosFuera++; if (primero < 0) primero = i; }
  R.comprobaciones.binFueraDeNormalesIgual = distintosFuera === 0;
  if (distintosFuera) { const donde = J.accessors.map((a, k) => ({ k, ...rango(J, k) })).filter((r) => primero >= r.ini && primero < r.fin).map((r) => r.k);
    const uso = []; for (const m of J.meshes) for (const p of m.primitives) { for (const [k, a] of Object.entries(p.attributes)) if (donde.includes(a)) uso.push(`${m.name}.${k}`); if (donde.includes(p.indices)) uso.push(`${m.name}.indices`); }
    falla(`${distintosFuera} bytes distintos fuera de las normales (primero en el byte ${primero}${uso.length ? ': ' + uso.join(', ') : ': fuera de los accessors (imagen u otro dato)'}); posiciones, índices, UV e imágenes deben ser idénticos`); }
  // 3. Normales
  const N = { accessors: normales.length, vectores: 0, vectoresDistintos: 0, componentesDistintos: 0, porMalla: {}, noFinitas: { ref: 0, cand: 0 }, noUnitarias: { ref: 0, cand: 0 }, maxDesviacionNorma: { ref: 0, cand: 0 },
    maxDeltaComponente: 0, maxAnguloRad: 0, semiesferaOpuesta: 0, orientacionTrianguloDistinta: 0, fueraDeUmbral: { componente: 0, angulo: 0 }, detalle: [] };
  const nombreDe = {}; for (const m of J.meshes) for (const p of m.primitives) if (p.attributes.NORMAL !== undefined) nombreDe[p.attributes.NORMAL] = { malla: m.name, p };
  for (const i of normales) { const a = readAccessor(A, i).data, b = readAccessor(B, i).data, { malla, p } = nombreDe[i]; let cuantos = 0;
    for (let v = 0; v < a.length / 3; v++) { N.vectores++; const u = [a[3 * v], a[3 * v + 1], a[3 * v + 2]], w = [b[3 * v], b[3 * v + 1], b[3 * v + 2]];
      if (!u.every(Number.isFinite)) N.noFinitas.ref++; if (!w.every(Number.isFinite)) { N.noFinitas.cand++; continue; }
      const du = Math.abs(lon(u) - 1), dw = Math.abs(lon(w) - 1); N.maxDesviacionNorma.ref = Math.max(N.maxDesviacionNorma.ref, du); N.maxDesviacionNorma.cand = Math.max(N.maxDesviacionNorma.cand, dw);
      if (du > UMBRALES.UNITARIA) N.noUnitarias.ref++; if (dw > UMBRALES.UNITARIA) N.noUnitarias.cand++;
      let distinto = false; for (let k = 0; k < 3; k++) if (u[k] !== w[k]) { distinto = true; N.componentesDistintos++; const d = Math.abs(u[k] - w[k]); N.maxDeltaComponente = Math.max(N.maxDeltaComponente, d); if (d > UMBRALES.COMPONENTE) N.fueraDeUmbral.componente++; }
      if (distinto) { N.vectoresDistintos++; cuantos++; const ang = anguloRobusto(u, w); N.maxAnguloRad = Math.max(N.maxAnguloRad, ang); if (ang > UMBRALES.ANGULO) N.fueraDeUmbral.angulo++; if (punto(u, w) <= 0) N.semiesferaOpuesta++;
        if (N.detalle.length < maxDetalle) N.detalle.push({ malla, vertice: v, ref: u, cand: w, deltaMax: Math.max(...[0, 1, 2].map((k) => Math.abs(u[k] - w[k]))), anguloRad: ang }); } }
    if (cuantos) N.porMalla[malla + '.NORMAL'] = cuantos;
    // orientación por triángulo: signo de n·(normal geométrica) en cada vértice, igual en los dos (posiciones e índices son los de ambos)
    if (R.comprobaciones.binFueraDeNormalesIgual) { const P = readAccessor(A, p.attributes.POSITION).data, I = p.indices !== undefined ? readAccessor(A, p.indices).data : null, n3 = I ? I.length : P.length / 3;
      for (let t = 0; t + 2 < n3; t += 3) { const ix = [0, 1, 2].map((k) => (I ? I[t + k] : t + k)), q = ix.map((j) => [P[3 * j], P[3 * j + 1], P[3 * j + 2]]); const f = cruz([q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], [q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]]);
        for (const j of ix) { const sa = Math.sign(punto([a[3 * j], a[3 * j + 1], a[3 * j + 2]], f)), sb = Math.sign(punto([b[3 * j], b[3 * j + 1], b[3 * j + 2]], f)); if (sa !== sb) N.orientacionTrianguloDistinta++; } } } }
  // min/max de NORMAL, si existen
  for (const i of normales) for (const k of ['min', 'max']) { const x = A.json.accessors[i][k], y = B.json.accessors[i][k]; if ((x === undefined) !== (y === undefined)) { falla(`accessor ${i}: ${k} presente solo en uno`); continue; }
    if (x) for (let c = 0; c < x.length; c++) if (Math.abs(x[c] - y[c]) > UMBRALES.COMPONENTE) { falla(`accessor ${i}: ${k}[${c}] fuera de umbral`); } }
  R.normales = N;
  if (N.noFinitas.ref || N.noFinitas.cand) falla(`normales con NaN o infinito: referencia ${N.noFinitas.ref}, candidato ${N.noFinitas.cand}`);
  if (N.noUnitarias.ref || N.noUnitarias.cand) falla(`normales no unitarias (|‖n‖−1| > ${UMBRALES.UNITARIA.toExponential(3)}): referencia ${N.noUnitarias.ref}, candidato ${N.noUnitarias.cand}`);
  if (N.fueraDeUmbral.componente) falla(`${N.fueraDeUmbral.componente} componentes de normal difieren más de 2^-24 (máx. ${N.maxDeltaComponente.toExponential(3)})`);
  if (N.fueraDeUmbral.angulo) falla(`${N.fueraDeUmbral.angulo} normales giran más de ${UMBRALES.ANGULO.toExponential(3)} rad (máx. ${N.maxAnguloRad.toExponential(3)})`);
  if (N.semiesferaOpuesta) falla(`${N.semiesferaOpuesta} normales en la semiesfera opuesta`);
  if (N.orientacionTrianguloDistinta) falla(`${N.orientacionTrianguloDistinta} vértices cambian la orientación respecto de su triángulo`);
  // 4. Mallas, triángulos, áreas y topología
  const MA = metricasMallas(A), MB = metricasMallas(B);
  R.mallas = { mallas: MA.length, triangulos: MA.reduce((s, x) => s + x.triangulos, 0), areaTotalMm2: MA.reduce((s, x) => s + x.areaMm2, 0),
    triangulosIguales: MA.every((x, i) => MB[i] && x.triangulos === MB[i].triangulos) && MA.length === MB.length,
    areasIguales: MA.every((x, i) => MB[i] && x.areaMm2 === MB[i].areaMm2), topologiaIgual: MA.every((x, i) => MB[i] && x.topologia === MB[i].topologia) };
  if (!R.mallas.triangulosIguales) falla('cantidad de mallas o de triángulos distinta'); if (!R.mallas.areasIguales) falla('áreas distintas'); if (!R.mallas.topologiaIgual) falla('topología distinta');
  R.equivalente = R.motivos.length === 0; return R;
}
