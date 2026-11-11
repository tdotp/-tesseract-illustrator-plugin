// dev.7 — Geometría perforada en BANCO con el bundle de producto REAL (Chrome headless, puente CEP simulado, ratón real): motor experimental en modo
// ACTIVO por su control, troqueles con huecos por la vía real (extraer → Continuar a 3D). Comprueba KI-05/KI-06 resueltos en el experimental y
// preservados en el legacy (sombra), mallas y etiquetas, plegado a 0°/60°/90°/−60°, cambio de base, material y espesor, artwork frontal y trasero,
// selección por una ventana, reconstrucciones repetidas con recursos estables y GLB con 0 errores. LÍMITE: no es CEP 12 ni Chromium 99.
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { abrirBanco } from '../lib/raton-real.mjs'; import { ROOT } from '../lib/fixtures.mjs'; import { validarGLB } from '../lib/glb-conformidad.mjs';
import { CASOS_H0, CASOS_EXTRA } from '../lib/dev7-casos.mjs';

let K, B;
const ACTIVAR = `__tessMotorExperimental.activar('ACTIVAR-EXPERIMENTAL')`;
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
async function cargar(d, { activo = true } = {}) { await K.tamano(601, 799); await K.abrir(); await B.eval(`window.__FIXTURE__ = ${JSON.stringify(d)}; true`); if (activo) assert.equal(await B.eval(ACTIVAR), true); await K.construir(); await sinMensaje(); await K.pausa(300); }
const plegar = async (g) => { await B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`); await K.pausa(150); };
const ESCENA = `(() => { const ms = []; __dbg.scene.traverse((o) => { if (o.isMesh && o.userData && o.userData.panelIndex !== undefined && o.userData.edgeLines) ms.push(o); }); ms.sort((a, b) => a.userData.panelIndex - b.userData.panelIndex);
  const area = (g, filtro) => { const P = g.attributes.position, I = g.index, n = I ? I.count / 3 : P.count / 3; let s = 0; for (let t = 0; t < n; t++) { const k = [0, 1, 2].map((j) => (I ? I.getX(3 * t + j) : 3 * t + j)), v = k.map((i) => new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)));
    if (filtro && !v.every(filtro)) continue; s += new THREE.Vector3().subVectors(v[1], v[0]).cross(new THREE.Vector3().subVectors(v[2], v[0])).length() / 2; } return s; };
  const t = __dbg.thickness, pd = __dbg.panelData;
  return { origen: __tessMotorExperimental.origenDelModelo(pd), paneles: pd.panels.length, conHoles: pd.panels.map((p) => (p.holes ? p.holes.length : 0)), mallas: ms.length,
    caras: ms.map((m) => Math.round(area(m.geometry, (v) => Math.abs(v.z - t) < 1e-6) * 1e3) / 1e3), tri: ms.map((m) => (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3),
    huecosEnMalla: ms.map((m) => (m.userData.originalHoles ? m.userData.originalHoles.length : 0)), uuids: ms.map((m) => m.geometry.uuid),
    arte: ms.map((m) => (m.userData.artOverlays || []).map((o) => Math.round(area(o.geometry) * 1e3) / 1e3)), neta: pd.f2a2 ? pd.f2a2.paneles.map((x) => Math.round(x.areaNeta * 1e3) / 1e3) : null,
    etiquetas: (__dbg.scene ? (() => { const out = []; __dbg.scene.traverse((o) => { if (o.isSprite && o.userData && o.userData.role === 'panelLabel') out.push({ i: o.userData.panelIndex, x: o.position.x + __dbg.foldData.center.x, y: o.position.y + __dbg.foldData.center.y }); }); return out; })() : []),
    memoria: [__dbg.renderer.info.memory.geometries, __dbg.renderer.info.memory.textures], base: __dbg.baseIndex }; })()`;
const escena = () => B.eval(ESCENA);
const CAPTURA = `window.captureGLB = async () => { window.__glb = null; window.cep = Object.assign(window.cep || {}, { fs: { writeFile: (p, b) => { window.__glb = b; return { err: 0 }; } }, encoding: { Base64: 'Base64' } });
  const prev = window.__adobe_cep__.evalScript; window.__adobe_cep__.evalScript = (s, cb) => (s.indexOf('saveDialog') > -1 ? setTimeout(() => cb('/tmp/x.glb'), 0) : prev(s, cb)); T.$('export-glb-btn').click();
  for (let i = 0; i < 400 && !window.__glb; i++) await T.sleep(50); window.__adobe_cep__.evalScript = prev; return window.__glb; }; true`;
const glb = async () => { await B.eval(CAPTURA); const b = Buffer.from(await B.eval('captureGLB()'), 'base64'); await sinMensaje(); const v = validarGLB(b); return { b, errores: v.errores, degenerados: v.degenerados, triangulos: v.triangulos }; };
const dentro = (p, v) => { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
const real = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/illustrator-real', f), 'utf8'));

before(async () => { K = await abrirBanco(); B = K.B; }); after(async () => { await K?.cerrar(); process.exit(process.exitCode ?? 0); });

test('KI-05/KI-06 · ventana centrada: el experimental conserva los 2 paneles y perfora la ventana; el legacy en sombra sigue como antes (preservado)', async () => {
  await cargar(CASOS_H0['hueco-centrado'].d(), { activo: false }); const L = await escena();
  assert.equal(L.origen, 'legacy'); assert.deepEqual(L.conHoles, [0, 0]); assert.deepEqual(L.huecosEnMalla, [0, 0], 'legacy: sin perforaciones (KI-06 preservado)');
  await cargar(CASOS_H0['hueco-centrado'].d()); const X = await escena();
  assert.equal(X.origen, 'experimental'); assert.equal(X.paneles, 2); assert.equal(X.mallas, 2, 'KI-05: ningún panel perdido'); assert.deepEqual(X.huecosEnMalla, X.conHoles); assert.deepEqual(X.caras, X.neta, 'cara superior de cada malla = área neta');
  assert.ok(X.tri[X.conHoles.indexOf(1)] > X.tri[X.conHoles.indexOf(0)], 'la malla perforada tiene más triángulos (paredes interiores)');
  const pd = await B.eval('JSON.stringify(__dbg.panelData.panels)').then(JSON.parse);
  for (const e of X.etiquetas) { const p = pd[e.i]; assert.ok(dentro(e, p.vertices) && !(p.holes || []).some((h) => dentro(e, h.vertices)), `etiqueta de P${e.i} sobre material (${e.x}, ${e.y})`); }
  const r = await glb(); assert.deepEqual(r.errores, []); assert.equal(r.degenerados, 0);
});

test('plegado a 0°, 60°, 90° y −60°, cambio de base, material y espesor: la perforación se conserva y el GLB es válido; el mismo estado da el mismo GLB', async () => {
  await cargar(CASOS_H0['anidados'].d()); const e0 = await escena(); assert.deepEqual(e0.conHoles.filter(Boolean).length, 2, 'panel exterior e isla con su anillo'); assert.equal(e0.mallas, 3);
  const g0 = await glb(); for (const g of [0, 60, 90, -60]) { await plegar(g); const r = await glb(); assert.deepEqual(r.errores, [], `${g}°`); assert.equal(r.degenerados, 0, `${g}°`); const e = await escena(); assert.deepEqual(e.uuids, e0.uuids, `${g}°: el plegado no reconstruye`); }
  await plegar(0); assert.ok((await glb()).b.equals(g0.b), 'plano otra vez = GLB inicial');
  const otra = e0.base === 0 ? 1 : 0; await B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '${otra}'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(300); await sinMensaje();
  const eb = await escena(); assert.equal(eb.base, otra); assert.deepEqual(eb.huecosEnMalla, e0.huecosEnMalla, 'cambio de base: perforaciones intactas'); assert.deepEqual((await glb()).errores, []);
  await K.clic('#tab-btn-material'); await K.clic('[data-material=kraft]'); await K.pausa(300); await sinMensaje(); const em = await escena(); assert.deepEqual(em.uuids, eb.uuids, 'material: sin reconstruir'); assert.deepEqual((await glb()).errores, []);
  await K.clic('[data-material=white]'); await K.pausa(300); await sinMensaje(); const gBlanco = await glb();
  const espesor = async (t) => { await B.eval(`(() => { const c = T.$('thickness-visible'); c.value = '${t}'; c.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(500); await sinMensaje(); };
  await espesor('1,5'); const ee = await escena(); assert.deepEqual(ee.huecosEnMalla, e0.huecosEnMalla, 'espesor: los anillos siguen'); assert.deepEqual(ee.caras, e0.caras, 'espesor: la cara superior no cambia de área'); assert.deepEqual((await glb()).errores, []);
  await espesor('0,25'); assert.ok((await glb()).b.equals(gBlanco.b), 'vuelta a 0,25 mm = mismo GLB');
});

test('artwork frontal y trasero: el arte no cubre las ventanas (área del arte = neta) y el GLB con arte es válido, plano y plegado', async () => {
  await cargar(real('ill-real-caja-simple.dieline.json')); await B.eval(fs.readFileSync(path.join(ROOT, 'tools/baseline/harness_art.js'), 'utf8')); const art = await B.eval('harnessLoadArt()'); assert.match(art.estado, /Artwork loaded/, JSON.stringify(art)); await K.pausa(300); await sinMensaje();
  const e = await escena(); assert.ok(e.conHoles.some(Boolean), 'N0-B real: un anillo'); assert.ok(e.arte.every((a) => a.length === 2), 'frente y dorso en cada panel: ' + JSON.stringify(e.arte));
  e.arte.forEach((a, i) => a.forEach((x) => assert.ok(Math.abs(x - e.neta[i]) <= 1e-2, `P${i}: arte ${x} = neta ${e.neta[i]}`)));
  for (const g of [0, 60]) { await plegar(g); const r = await glb(); assert.deepEqual(r.errores, [], `${g}° con arte`); assert.equal(r.degenerados, 0); }
});

test('selección: Shift+clic por la ventana no cambia la base (el rayo la atraviesa); sobre el material del panel perforado, sí', async () => {
  await cargar(CASOS_H0['hueco-centrado'].d()); const pd = await B.eval('JSON.stringify(__dbg.panelData.panels)').then(JSON.parse); const iH = pd.findIndex((p) => p.holes), iL = 1 - iH;
  await B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '${iL}'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(300); await sinMensaje(); assert.equal(await B.eval('__dbg.baseIndex'), iL);
  const pantalla = (x, y) => B.eval(`(() => { const c = __dbg.foldData.center, m = (() => { let r = null; __dbg.scene.traverse((o) => { if (o.isMesh && o.userData && o.userData.panelIndex === ${iH} && o.userData.edgeLines) r = o; }); return r; })();
    const v = m.localToWorld(new THREE.Vector3(${x} - c.x, ${y} - c.y, __dbg.thickness)).project(__dbg.camera), r = document.getElementById('preview-3d').getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; })()`);
  const h = pd[iH].holes[0].vertices, cx = h.reduce((s, v) => s + v.x, 0) / h.length, cy = h.reduce((s, v) => s + v.y, 0) / h.length;
  const [wx, wy] = await pantalla(cx, cy); await K.pulsar(wx, wy, { modifiers: 8 }); await K.pausa(300); assert.equal(await B.eval('__dbg.baseIndex'), iL, 'el clic por la ventana no elige el panel perforado'); await sinMensaje();
  const ext = pd[iH].vertices, mx = Math.min(...ext.map((v) => v.x)) + 3, my = (Math.min(...ext.map((v) => v.y)) + Math.max(...ext.map((v) => v.y))) / 2;
  const [px, py] = await pantalla(mx, my); await K.pulsar(px, py, { modifiers: 8 }); await K.pausa(300); assert.equal(await B.eval('__dbg.baseIndex'), iH, 'el clic sobre su material sí lo elige'); await sinMensaje();
  assert.equal(await B.eval(`T.$('log-area').textContent.split('\\n').filter((l) => /Pick error/.test(l)).length`), 0);
});

test('reconstrucciones repetidas (6) de un modelo perforado: geometrías y texturas estables; región de pliegues y solapa con su panel interior', async () => {
  await cargar(CASOS_EXTRA['triple-anidado'].d()); const m = [];
  for (let i = 0; i < 6; i++) { await K.clic('#back-btn'); await K.pausa(200); await K.clic('#continue-3d-btn'); await K.pausa(800); await sinMensaje(); m.push((await escena()).memoria); }
  assert.deepEqual(m.slice(1), m.slice(0, -1).map(() => m[1]), 'memoria estable tras la primera reconstrucción: ' + JSON.stringify(m));
  for (const n of ['contorno-de-pliegues', 'solapa-mixto']) { await cargar(CASOS_H0[n].d()); const e = await escena(); assert.equal(e.mallas, 3, n + ': el panel interior tiene su malla'); assert.deepEqual(e.caras, e.neta, n); assert.deepEqual((await glb()).errores, [], n); }
  assert.deepEqual(B.errors, [], 'excepciones en la página');
});

// Referencias NUEVAS de dev.7 (modelos perforados, motor experimental activo, sin arte): docs/fase2/evidencia/dev7/glb/. No sustituyen a ninguna histórica.
// Se escriben SOLO con DEV7_ESCRIBIR_REFERENCIAS=1; en la batería, el bundle debe reproducirlas byte a byte.
test('referencias GLB de dev.7 (N0-B real plano y a 60°, ventana centrada y anidados a 60°): reproducidas byte a byte', async () => {
  const dir = path.join(ROOT, 'docs/fase2/evidencia/dev7/glb'); const escribir = process.env.DEV7_ESCRIBIR_REFERENCIAS === '1'; if (escribir) fs.mkdirSync(dir, { recursive: true });
  const casos = [['n0b-activo-plano', real('ill-real-caja-simple.dieline.json'), 0], ['n0b-activo-60', real('ill-real-caja-simple.dieline.json'), 60], ['hueco-centrado-activo-60', CASOS_H0['hueco-centrado'].d(), 60], ['anidados-activo-60', CASOS_H0['anidados'].d(), 60]];
  for (const [n, d, g] of casos) { await cargar(d); await plegar(g); const r = await glb(); assert.deepEqual(r.errores, [], n); assert.equal(r.degenerados, 0, n); const f = path.join(dir, n + '.glb');
    if (escribir) fs.writeFileSync(f, r.b); else assert.ok(r.b.equals(fs.readFileSync(f)), `${n}: el GLB no coincide con la referencia de dev.7`); }
});

test('sin anillos (caja botánica real): GLB del legacy en sombra y del experimental activo, plano y a 60°, byte a byte iguales a las referencias de maduración (ffafe55f, cd799b59, 6d618320, e873a319)', async () => {
  const ref = (f) => fs.readFileSync(path.join(ROOT, 'docs/release/evidencia/maduracion/glb', f));
  for (const modo of ['sombra', 'activo']) {
    await K.tamano(601, 799); await K.abrir(); if (modo === 'activo') assert.equal(await B.eval(ACTIVAR), true); await K.construir(); await sinMensaje(); await K.pausa(300);
    assert.equal((await escena()).origen, modo === 'activo' ? 'experimental' : 'legacy');
    assert.ok((await glb()).b.equals(ref(`glb-${modo}Plano.glb`)), `${modo} plano`); await plegar(60); assert.ok((await glb()).b.equals(ref(`glb-${modo}60.glb`)), `${modo} 60°`);
  }
});
