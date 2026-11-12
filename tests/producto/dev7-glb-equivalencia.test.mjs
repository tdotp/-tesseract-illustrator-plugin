// dev.7 — Comparador geométrico multiplataforma de GLB (tools/a4/glb-equivalencia.mjs): segundo criterio de F2, aparte del binario.
// Positivos: identidad, el caso real de F2 (CEP frente a banco) y una perturbación sintética del tipo de la hipótesis (último bit float64 → float32).
// Negativos: regresiones reales en normales, geometría, UV, índices, imágenes, materiales y jerarquía que el comparador debe rechazar.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { compararGlbGeometrico, UMBRALES } from '../../tools/a4/glb-equivalencia.mjs';

const leer = (f) => fs.readFileSync(path.join(ROOT, f));
const REF = leer('docs/release/evidencia/maduracion/glb/glb-activo60.glb'); // e873a319… (banco)
const CEP = leer('docs/fase2/evidencia/dev7-cep/glb/dev7-n0a-activo-60.glb'); // a41b81d2… (CEP real)
const SOMBRA = leer('docs/fase2/evidencia/dev7-cep/glb/dev7-n0a-sombra-60.glb'); // cd799b59…
const ARTE = leer('docs/fase2/evidencia/dev7-cep/glb/dev7-n0b-activo-plano.glb'); // con texturas y UV

function partes(buf) { const jl = buf.readUInt32LE(12); return { json: JSON.parse(buf.slice(20, 20 + jl).toString('utf8')), bo: 20 + jl + 8 }; }
const offAcc = (json, bo, i) => { const a = json.accessors[i], bv = json.bufferViews[a.bufferView]; return bo + (bv.byteOffset || 0) + (a.byteOffset || 0); };
const prim = (json, nombre) => json.meshes.find((m) => m.name === nombre).primitives[0];
function conJson(buf, cambiar) { // reconstruye el GLB con el JSON modificado y el mismo BIN
  const { json, bo } = partes(buf); cambiar(json); let s = Buffer.from(JSON.stringify(json), 'utf8'); if (s.length % 4) s = Buffer.concat([s, Buffer.alloc(4 - (s.length % 4), 0x20)]);
  const bin = buf.slice(bo - 8); const h = Buffer.alloc(20); h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(20 + s.length + bin.length, 8); h.writeUInt32LE(s.length, 12); h.writeUInt32LE(0x4e4f534a, 16);
  return Buffer.concat([h, s, bin]); }
function normal(buf, malla, v) { const b = Buffer.from(buf), { json, bo } = partes(b), o = offAcc(json, bo, prim(json, malla).attributes.NORMAL) + 12 * v; return { b, o, n: [b.readFloatLE(o), b.readFloatLE(o + 4), b.readFloatLE(o + 8)] }; }
const escribir = (b, o, n) => { b.writeFloatLE(n[0], o); b.writeFloatLE(n[1], o + 4); b.writeFloatLE(n[2], o + 8); return b; };
const rechaza = (r, re) => { assert.equal(r.equivalente, false); assert.ok(r.motivos.some((m) => re.test(m)), `motivo esperado ${re}; motivos: ${r.motivos.join(' | ')}`); };

test('umbrales derivados del formato float32 (no del GLB observado)', () => {
  assert.equal(UMBRALES.COMPONENTE, 2 ** -24); assert.equal(UMBRALES.UNITARIA, Math.sqrt(3) * 2 ** -25); assert.equal(UMBRALES.ANGULO, 2 * Math.sqrt(3) * 2 ** -24);
  assert.ok(Object.isFrozen(UMBRALES));
});

test('positivo · un GLB es equivalente y binariamente igual a sí mismo', () => {
  const r = compararGlbGeometrico(REF, REF); assert.equal(r.equivalente, true); assert.equal(r.binarioIgual, true); assert.equal(r.normales.vectoresDistintos, 0);
});

test('F2 · CEP real frente a banco: binario distinto; geométricamente equivalente; las 60 diferencias son las de mesh_6.NORMAL', () => {
  const r = compararGlbGeometrico(REF, CEP);
  assert.equal(r.binarioIgual, false, 'el resultado binario se conserva: FALLA');
  assert.equal(r.comprobaciones.estructuraIgual, true); assert.equal(r.comprobaciones.binFueraDeNormalesIgual, true, 'posiciones, índices, UV e imágenes idénticos');
  assert.equal(r.normales.componentesDistintos, 60); assert.equal(r.normales.vectoresDistintos, 60); assert.deepEqual(r.normales.porMalla, { 'mesh_6.NORMAL': 60 });
  assert.deepEqual(r.normales.noFinitas, { ref: 0, cand: 0 }); assert.deepEqual(r.normales.noUnitarias, { ref: 0, cand: 0 });
  assert.equal(r.normales.semiesferaOpuesta, 0); assert.equal(r.normales.orientacionTrianguloDistinta, 0);
  assert.ok(r.normales.maxDeltaComponente <= UMBRALES.COMPONENTE && r.normales.maxAnguloRad <= UMBRALES.ANGULO);
  assert.equal(r.mallas.mallas, 37); assert.equal(r.mallas.triangulos, 406); assert.equal(r.mallas.areasIguales, true); assert.equal(r.mallas.topologiaIgual, true);
  assert.equal(r.equivalente, true, r.motivos.join(' | '));
});

// Modelo de la hipótesis en su peor caso: dos motores obtienen en float64 el MISMO vector unitario salvo 1 ulp float64 en un componente, justo a
// ambos lados de un punto medio float32; al redondear, acaban en float32 vecinos (1 ulp float32 = 2^-24 para |c| en [0,5, 1)). `pasos` = ulps
// float32 de separación en el candidato (1 = ruido de redondeo; 2 = ya no lo es).
function parSintetico(base, malla, pasos) {
  const r = Buffer.from(base), c = Buffer.from(base), { json, bo } = partes(r), p = prim(json, malla), cuenta = json.accessors[p.attributes.NORMAL].count, o0 = offAcc(json, bo, p.attributes.NORMAL);
  for (let v = 0; v < cuenta; v++) { const a = Math.fround(0.5 + 0.4 * v / cuenta), medio = a + 2 ** -25, y = v % 2 ? 0.3 : -0.3, z = Math.sqrt(1 - medio * medio - y * y);
    const A = [medio - 2 ** -53, y, z].map(Math.fround), B = [medio + 2 ** -53 + (pasos - 1) * 2 ** -24, y, z].map(Math.fround); escribir(r, o0 + 12 * v, A); escribir(c, o0 + 12 * v, B); }
  return { r, c, cuenta };
}

test('positivo · ruido de redondeo del tipo de la hipótesis (último bit float64 a ambos lados de un punto medio float32): equivalente en el límite 2^-24', () => {
  const { r, c, cuenta } = parSintetico(SOMBRA, 'mesh_0', 1); const x = compararGlbGeometrico(r, c);
  assert.equal(x.binarioIgual, false); assert.equal(x.normales.componentesDistintos, cuenta); assert.equal(x.normales.maxDeltaComponente, UMBRALES.COMPONENTE);
  assert.equal(x.equivalente, true, x.motivos.join(' | '));
});

test('negativo · el mismo par a 2 ulps float32 (ya no es ruido de redondeo): rechaza', () => {
  const { r, c } = parSintetico(SOMBRA, 'mesh_0', 2); rechaza(compararGlbGeometrico(r, c), /componentes de normal difieren/);
});

test('negativo · componente de normal desplazado 2^-22 (4 veces el umbral): rechaza', () => {
  const { b, o, n } = normal(CEP, 'mesh_3', 0); const k = n.findIndex((c) => Math.abs(c) < 0.5); n[k] += 2 ** -22; rechaza(compararGlbGeometrico(REF, escribir(b, o, n)), /componentes de normal difieren/);
});

test('negativo · normal invertida: rechaza (semiesfera y orientación del triángulo)', () => {
  const { b, o, n } = normal(CEP, 'mesh_0', 0); const r = compararGlbGeometrico(REF, escribir(b, o, n.map((c) => -c)));
  rechaza(r, /semiesfera opuesta/); rechaza(r, /orientación respecto de su triángulo/);
});

test('negativo · normal unitaria girada 1e-5 rad: rechaza por ángulo', () => {
  const { b, o, n } = normal(CEP, 'mesh_1', 0); const e = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; let t = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]]; const lt = Math.hypot(...t); t = t.map((c) => c / lt);
  const g = 1e-5, w = n.map((c, k) => Math.fround(c * Math.cos(g) + t[k] * Math.sin(g))); rechaza(compararGlbGeometrico(REF, escribir(b, o, w)), /giran más de/);
});

test('negativo · NaN en una normal: rechaza', () => { const { b, o, n } = normal(CEP, 'mesh_2', 0); n[1] = NaN; rechaza(compararGlbGeometrico(REF, escribir(b, o, n)), /NaN o infinito/); });

test('negativo · normal no unitaria (×(1+1e-6)): rechaza', () => { const { b, o, n } = normal(CEP, 'mesh_4', 0); rechaza(compararGlbGeometrico(REF, escribir(b, o, n.map((c) => c * (1 + 1e-6)))), /no unitarias/); });

test('negativo · posición desplazada 1 ulp float32 (por debajo de cualquier tolerancia de normales): rechaza', () => {
  const b = Buffer.from(CEP), { json, bo } = partes(b), o = offAcc(json, bo, prim(json, 'mesh_5').attributes.POSITION); const x = b.readFloatLE(o), buf = new Float32Array([x]), u = new Uint32Array(buf.buffer); u[0] += 1; b.writeFloatLE(buf[0], o);
  rechaza(compararGlbGeometrico(REF, b), /fuera de las normales.*POSITION/);
});

test('negativo · dos índices permutados (cambia el sentido de un triángulo): rechaza', () => {
  const b = Buffer.from(CEP), { json, bo } = partes(b), p = prim(json, 'mesh_0'), o = offAcc(json, bo, p.indices), sz = json.accessors[p.indices].componentType === 5125 ? 4 : 2;
  const rd = (x) => (sz === 4 ? b.readUInt32LE(x) : b.readUInt16LE(x)), wr = (v, x) => (sz === 4 ? b.writeUInt32LE(v, x) : b.writeUInt16LE(v, x)); const i0 = rd(o), i1 = rd(o + sz); wr(i1, o); wr(i0, o + sz);
  rechaza(compararGlbGeometrico(REF, b), /fuera de las normales.*indices/);
});

test('negativo · UV desplazada 1 ulp: rechaza', () => {
  const b = Buffer.from(ARTE), { json, bo } = partes(b), p = json.meshes.map((m) => m.primitives[0]).find((q) => q.attributes.TEXCOORD_0 !== undefined), o = offAcc(json, bo, p.attributes.TEXCOORD_0);
  const f = new Float32Array([b.readFloatLE(o)]), u = new Uint32Array(f.buffer); u[0] += 1; b.writeFloatLE(f[0], o); rechaza(compararGlbGeometrico(ARTE, b), /fuera de las normales.*TEXCOORD_0/);
});

test('negativo · un byte de la imagen del artwork cambiado: rechaza', () => {
  const b = Buffer.from(ARTE), { json, bo } = partes(b), bv = json.bufferViews[json.images[0].bufferView], o = bo + (bv.byteOffset || 0) + Math.floor(bv.byteLength / 2); b[o] ^= 0x01;
  rechaza(compararGlbGeometrico(ARTE, b), /fuera de los accessors/);
});

test('negativo · color de un material cambiado: rechaza por estructura', () => {
  rechaza(compararGlbGeometrico(REF, conJson(CEP, (j) => { j.materials[0].pbrMetallicRoughness.baseColorFactor[0] = 0.5; })), /estructura GLB distinta/);
});

test('negativo · jerarquía de nodos alterada (orden de la escena): rechaza por estructura', () => {
  rechaza(compararGlbGeometrico(REF, conJson(CEP, (j) => { const s = j.scenes[j.scene || 0].nodes; [s[0], s[1]] = [s[1], s[0]]; })), /estructura GLB distinta/);
});

test('negativo · un triángulo menos: rechaza por estructura', () => {
  rechaza(compararGlbGeometrico(REF, conJson(CEP, (j) => { j.accessors[prim(j, 'mesh_0').indices].count -= 3; })), /estructura GLB distinta/);
});

test('negativo · GLB de otro modelo (sombra frente a activo): rechaza', () => { rechaza(compararGlbGeometrico(REF, SOMBRA), /estructura GLB distinta/); });
