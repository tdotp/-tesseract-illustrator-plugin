// dev.7 (F3) — Clasificación funcional de mallas del GLB (tools/a4/glb-clasificar.mjs): panel sólido (con paredes interiores), arte, puente de
// bisagra y «otra», con la verificación topológica de cada categoría. Positivos sobre los GLB reales de CEP y de banco; negativos que demuestran que
// una malla rota se detecta y que ninguna malla se excluye por una regla amplia.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { clasificarGlb } from '../../tools/a4/glb-clasificar.mjs'; import { analizarGlbHuecos } from '../../tools/a4/glb-huecos.mjs';

const leer = (f) => fs.readFileSync(path.join(ROOT, f)); const C = 'docs/fase2/evidencia/dev7-cep/glb/';
const N0A_ACT = leer(C + 'dev7-n0a-activo-60.glb'), N0A_SOM = leer(C + 'dev7-n0a-sombra-60.glb'), N0H = leer(C + 'dev7-n0h-activo-plano.glb'), N0B60 = leer(C + 'dev7-n0b-activo-60.glb'), N0B = leer(C + 'dev7-n0b-activo-plano.glb');
const REF_ACT = leer('docs/release/evidencia/maduracion/glb/glb-activo60.glb');

function partes(buf) { const jl = buf.readUInt32LE(12); return { json: JSON.parse(buf.slice(20, 20 + jl).toString('utf8')), bo: 20 + jl + 8 }; }
const offAcc = (json, bo, i) => { const a = json.accessors[i], bv = json.bufferViews[a.bufferView]; return bo + (bv.byteOffset || 0) + (a.byteOffset || 0); };
function conJson(buf, cambiar) { const { json, bo } = partes(buf); cambiar(json); let s = Buffer.from(JSON.stringify(json), 'utf8'); if (s.length % 4) s = Buffer.concat([s, Buffer.alloc(4 - (s.length % 4), 0x20)]);
  const bin = buf.slice(bo - 8); const h = Buffer.alloc(20); h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(20 + s.length + bin.length, 8); h.writeUInt32LE(s.length, 12); h.writeUInt32LE(0x4e4f534a, 16); return Buffer.concat([h, s, bin]); }
const prim = (json, ni) => json.meshes[json.nodes[ni].mesh].primitives[0];
const malla = (R, ni) => R.mallas.find((m) => m.nodo === ni);

test('N0-A activo a 60° (CEP): 13 paneles sólidos sin fallos (KI-40 como reserva), 24 puentes conformes, 0 arte, 0 otra', () => {
  const R = clasificarGlb(N0A_ACT);
  assert.deepEqual([R.resumen.panel.mallas, R.resumen.panel.conFallos, R.resumen.panel.abiertas, R.resumen.panel.repetidas], [13, 0, 0, 0]);
  assert.equal(R.resumen.panel.uniones, 6); assert.deepEqual(malla(R, 0).reservas, ['KI-40: 6 uniones en T']);
  assert.deepEqual([R.resumen.puente.mallas, R.resumen.puente.conFallos, R.resumen.puente.abiertas], [24, 0, 144]);
  for (const m of R.mallas.filter((x) => x.categoria === 'puente')) { assert.equal(m.puente.aristasAbiertas, 6); assert.equal(m.puente.lazoCerrado, true); assert.equal(m.puente.interioresManifold, 3);
    assert.notEqual(m.puente.carriles[0].paneles[0], m.puente.carriles[1].paneles[0], 'los carriles se apoyan en dos paneles distintos'); }
  assert.equal(R.resumen.arte.mallas, 0); assert.equal(R.resumen.otra.mallas, 0);
});

test('los 18 «bordes abiertos» de glb-huecos en N0-A son los contornos de 3 puentes que toma por paneles (6 + 6 + 6), no aperturas de paneles', () => {
  const A = analizarGlbHuecos(N0A_ACT), { json } = partes(N0A_ACT), R = clasificarGlb(N0A_ACT);
  const tomados = A.detalle.filter((x) => !x.textura && x.areaSuperiorMm2 > 1); const puentes = tomados.filter((x) => malla(R, x.nodo).categoria === 'puente');
  assert.equal(A.abiertas, 18); assert.deepEqual(puentes.map((x) => x.nodo), [14, 16, 22]); assert.ok(puentes.every((x) => json.nodes[x.nodo].name === 'foldBridgeBottom' && x.aristasAbiertas === 6));
  assert.equal(tomados.filter((x) => malla(R, x.nodo).categoria === 'panel').reduce((s, x) => s + x.aristasAbiertas, 0), 0);
  assert.equal(tomados.length, 5, 'a 60° glb-huecos solo reconoce 2 de los 13 paneles (cara +Y) y 3 puentes');
});

test('las «aristas repetidas» de glb-huecos en N0-A activo vienen de cuantizar a 1e-4 mm vértices distintos; con soldadura exacta son 0', () => {
  const A = analizarGlbHuecos(N0A_ACT), R = clasificarGlb(N0A_ACT); assert.ok(A.detalle.some((x) => x.aristasRepetidas > 0)); for (const x of A.detalle.filter((d) => d.aristasRepetidas)) assert.equal(malla(R, x.nodo).repetidas, 0);
});

test('los contornos abiertos de los puentes (cantidad, posición y sentido) son los mismos en CEP y en la referencia de banco', () => {
  const a = clasificarGlb(N0A_ACT).mallas.filter((m) => m.categoria === 'puente'), b = clasificarGlb(REF_ACT).mallas.filter((m) => m.categoria === 'puente');
  assert.equal(a.length, b.length); a.forEach((m, i) => assert.deepEqual(m.puente.contorno, b[i].puente.contorno));
});

test('N0-A sombra (legacy, cd799b59…): KI-41 detectado en el panel 9 (6 aristas repetidas y 2 paredes duplicadas de 4,875 mm²); el resto de paneles, sin fallos', () => {
  const R = clasificarGlb(N0A_SOM), p9 = malla(R, 9); assert.equal(R.resumen.panel.mallas, 11); assert.equal(R.resumen.panel.conFallos, 1); assert.equal(p9.repetidas, 6);
  assert.equal(p9.panel.paredes.sinAristaDeContorno, 4); assert.ok(p9.panel.paredes.detalleSinArista.every((w) => w.areaMm2 === 4.875));
  assert.equal(R.resumen.panel.abiertas, 0); assert.equal(R.resumen.otra.mallas, 0);
});

test('N0-A sombra (legacy): 4 puentes con un carril fuera del material del panel (0,16 y 0,41 mm), característica del legacy; el experimental no la tiene', () => {
  const R = clasificarGlb(N0A_SOM), malos = R.mallas.filter((m) => m.categoria === 'puente' && m.fallos.length); assert.deepEqual(malos.map((m) => m.nodo), [15, 16, 21, 22]);
  const d = malos.flatMap((m) => m.puente.carriles.flatMap((c) => (c.enPlanoPeroFuera || []).map((x) => x.distanciaAlMaterialMm))); assert.deepEqual([...new Set(d)].sort(), [0.1595, 0.4099]);
});

test('N0-H (CEP): 2 paneles; el perforado tiene un anillo de 800 mm² con su banda de paredes interiores bien orientada', () => {
  const R = clasificarGlb(N0H); assert.deepEqual([R.resumen.panel.mallas, R.resumen.panel.conFallos], [2, 0]); const p = R.mallas.find((m) => m.panel.lazos.huecos.length);
  assert.equal(p.panel.lazos.huecos.length, 1); assert.ok(Math.abs(p.panel.lazos.huecos[0] - 800) < 1e-3, 'anillo de 800 mm² (posiciones float32)'); assert.equal(p.panel.paredes.interiores, 8); assert.equal(p.panel.paredes.porHueco[0].orientacionMal, 0); assert.deepEqual(R.resumen.paredInterior, { paneles: 1, triangulos: 8, orientacionMal: 0, huecos: 1, huecosSinPared: 0 });
});

test('N0-B a 60° (CEP, con arte): 2 paneles, 4 superficies de arte sobre sus caras sin tapar el hueco, 2 puentes con textura clasificados como puente', () => {
  const R = clasificarGlb(N0B60); assert.deepEqual([R.resumen.panel.conFallos, R.resumen.arte.mallas, R.resumen.arte.conFallos, R.resumen.puente.mallas, R.resumen.puente.conFallos, R.resumen.otra.mallas], [0, 4, 0, 2, 0, 0]);
  const artes = R.mallas.filter((m) => m.categoria === 'arte'); assert.ok(artes.every((m) => m.arte.triangulosSobreHueco === 0 && m.arte.verticesContornoFueraDeLaCara === 0 && m.arte.offsetMm === 0.08));
  assert.deepEqual(artes.map((m) => m.arte.lazosArte).sort(), [1, 1, 2, 2], 'el arte del panel perforado tiene contorno exterior + anillo');
  assert.ok(R.mallas.filter((m) => m.categoria === 'puente').every((m) => m.textura));
});

test('negativo · panel con un triángulo menos: se detectan bordes abiertos', () => {
  const R = clasificarGlb(conJson(N0H, (j) => { prim(j, 0).indices !== undefined && (j.accessors[prim(j, 0).indices].count -= 3); })); assert.ok(malla(R, 0).abiertas > 0); assert.ok(malla(R, 0).fallos.some((f) => /bordes realmente abiertos/.test(f)));
});

test('negativo · pared interior con el sentido invertido: se detecta', () => {
  const b = Buffer.from(N0H), { json, bo } = partes(b), R0 = clasificarGlb(N0H), ni = R0.mallas.find((m) => m.panel.lazos.huecos.length).nodo, p = prim(json, ni), o = offAcc(json, bo, p.indices), sz = json.accessors[p.indices].componentType === 5125 ? 4 : 2;
  const rd = (x) => (sz === 4 ? b.readUInt32LE(x) : b.readUInt16LE(x)), wr = (v, x) => (sz === 4 ? b.writeUInt32LE(v, x) : b.writeUInt16LE(v, x)); const n = json.accessors[p.indices].count;
  // busca un triángulo de pared interior: el último bloque de la extrusión son paredes; invierte el primero que cambie el recuento de orientación
  let hecho = false; for (let t = n - 3; t >= 0 && !hecho; t -= 3) { const c = Buffer.from(b); const i1 = rd(o + (t + 1) * sz), i2 = rd(o + (t + 2) * sz); const w = (v, x) => (sz === 4 ? c.writeUInt32LE(v, x) : c.writeUInt16LE(v, x)); w(i2, o + (t + 1) * sz); w(i1, o + (t + 2) * sz);
    const R = clasificarGlb(c), m = malla(R, ni); if (m.panel && m.panel.paredes.porHueco[0] && m.panel.paredes.porHueco[0].orientacionMal > 0) { hecho = true; assert.ok(m.fallos.length > 0); } }
  assert.ok(hecho, 'invertir una pared interior se detecta'); void wr;
});

test('negativo · un puente renombrado deja de ser puente y queda como «otra» con fallo (ninguna exclusión silenciosa)', () => {
  const R = clasificarGlb(conJson(N0A_ACT, (j) => { j.nodes[13].name = 'mesh_x'; j.meshes[j.nodes[13].mesh].name = 'mesh_x'; })); const m = malla(R, 13);
  assert.equal(m.categoria, 'otra'); assert.ok(m.fallos.length > 0); assert.equal(R.resumen.otra.mallas, 1);
});

test('negativo · carril de un puente desplazado 1 mm fuera de la cara: se detecta', () => {
  const b = Buffer.from(N0A_ACT), { json, bo } = partes(b), o = offAcc(json, bo, prim(json, 13).attributes.POSITION); for (let v = 0; v < 2; v++) b.writeFloatLE(b.readFloatLE(o + 12 * v + 4) + 0.001, o + 12 * v + 4);
  assert.ok(malla(clasificarGlb(b), 13).fallos.some((f) => /carriles|contorno/.test(f)));
});

test('negativo · un triángulo de puente con el sentido invertido: se detecta', () => {
  const b = Buffer.from(N0A_ACT), { json, bo } = partes(b), p = prim(json, 13), o = offAcc(json, bo, p.indices), sz = json.accessors[p.indices].componentType === 5125 ? 4 : 2;
  const rd = (x) => (sz === 4 ? b.readUInt32LE(x) : b.readUInt16LE(x)), wr = (v, x) => (sz === 4 ? b.writeUInt32LE(v, x) : b.writeUInt16LE(v, x)); const i1 = rd(o + sz), i2 = rd(o + 2 * sz); wr(i2, o + sz); wr(i1, o + 2 * sz);
  assert.ok(malla(clasificarGlb(b), 13).fallos.length > 0);
});

test('negativo · arte separado 0,5 mm de su cara: se detecta', () => {
  const b = Buffer.from(N0B), { json, bo } = partes(b), R0 = clasificarGlb(N0B), ni = R0.mallas.find((m) => m.categoria === 'arte').nodo, a = json.accessors[prim(json, ni).attributes.POSITION], o = offAcc(json, bo, prim(json, ni).attributes.POSITION);
  for (let v = 0; v < a.count; v++) b.writeFloatLE(b.readFloatLE(o + 12 * v + 4) + 0.0005, o + 12 * v + 4);
  assert.ok(malla(clasificarGlb(b), ni).fallos.some((f) => /no está sobre la cara/.test(f)));
});

test('negativo · arte del panel perforado con el anillo colapsado (tapa el hueco): se detecta', () => {
  const b = Buffer.from(N0B), { json, bo } = partes(b), R0 = clasificarGlb(N0B), m0 = R0.mallas.find((m) => m.categoria === 'arte' && m.arte.lazosArte === 2), p = prim(json, m0.nodo), a = json.accessors[p.attributes.POSITION], o = offAcc(json, bo, p.attributes.POSITION);
  const V = [...Array(a.count)].map((_, v) => [0, 1, 2].map((k) => b.readFloatLE(o + 12 * v + 4 * k))); const mn = [0, 1, 2].map((k) => Math.min(...V.map((x) => x[k]))), mx = [0, 1, 2].map((k) => Math.max(...V.map((x) => x[k])));
  const interior = V.map((x, i) => [x, i]).filter(([x]) => [0, 1, 2].every((k) => mx[k] - mn[k] < 1e-6 || (x[k] > mn[k] + 1e-4 && x[k] < mx[k] - 1e-4))).map(([, i]) => i); assert.equal(interior.length, 4, 'los 4 vértices del anillo');
  const c = [0, 1, 2].map((k) => interior.reduce((s, i) => s + V[i][k], 0) / 4); for (const i of interior) for (let k = 0; k < 3; k++) b.writeFloatLE(c[k], o + 12 * i + 4 * k);
  assert.ok(malla(clasificarGlb(b), m0.nodo).fallos.length > 0);
});
