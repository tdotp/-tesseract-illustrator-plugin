// Ebony dev.6 — Estado de interacción y materiales en BANCO (Chrome headless + puente CEP simulado + troquel real de N0-A), con ratón real.
// Shift+clic sin navegar, material sin reconstruir, espesor con el estado restaurado, sincronía del plegado general e individual, aviso de base,
// mensajes que no tapan las herramientas del visor (KI-39), recursos sin fugas y GLB: idéntico con el mismo estado exportable, distinto si cambia.
// No es CEP 12 ni Chromium 99: la validación real va aparte (docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md).
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
import { abrirBanco } from '../lib/raton-real.mjs';

let K, B;
const ESTADO = `(() => { const o = __dbg.orbit, s = o.spherical, c = __dbg.camera.position, sel = document.querySelector('#fold-panel .fold-row-selected input[type=number]');
  return { angulos: __dbg.angles.slice(), base: __dbg.baseIndex, seleccion: __dbg.selectedEdge, arbol: __dbg.tree.map((e) => e.parent + '>' + e.child).join(','), material: __dbg.preset, espesor: __dbg.thickness,
    camara: [s.radius, s.theta, s.phi, o.target.x, o.target.y, o.target.z, c.x, c.y, c.z, __dbg.camera.zoom], general: T.$('fold-all').value, generalTexto: T.$('fold-all-value').textContent, seleccionado: sel ? sel.value : null,
    pestana: document.querySelector('.tooltab.active').dataset.tab }; })()`;
const estado = () => B.eval(ESTADO);
const sinCamara = ({ camara, ...resto }) => resto;
const filas = () => B.eval(`[...document.querySelectorAll('#fold-panel details.all-creases > div:last-child > div')].map((f) => [...f.children].map((x) => x.value !== undefined && x.tagName === 'INPUT' ? x.value : x.textContent))`);
const mallas = () => B.eval(`__dbg.scene ? (() => { const u = []; __dbg.scene.traverse((o) => { if (o.isMesh && o.userData && o.userData.panelIndex !== undefined && o.userData.edgeLines) u.push(o.uuid); }); return u.join(','); })() : ''`);
const memoria = () => B.eval(`(() => { const m = __dbg.renderer.info.memory; return [m.geometries, m.textures]; })()`);
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
const en3D = async (w = 601, h = 799) => { await K.tamano(w, h); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400); };
const plegar = (g) => B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const anguloSeleccionado = (g) => B.eval(`(() => { const n = document.querySelector('#fold-panel .fold-row-selected input[type=number]'); n.value = '${g}'; n.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
const elegirPliegue = (i) => B.eval(`(() => { document.querySelectorAll('#fold-panel details.all-creases > div:last-child > div')[${i}].click(); return true; })()`);
const baseLista = (i) => B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '${i}'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
const espesor = async (texto) => { await B.eval(`(() => { const c = T.$('thickness-visible'); c.value = '${texto}'; c.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(500); };
const material = async (m) => { await K.clic('#tab-btn-material'); await K.clic(`[data-material=${m}]`); await K.pausa(400); };
const visor = () => B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`);
async function camaraManual() { const [L, T0, W, H] = await visor(); await K.arrastrar(L + W * 0.5, T0 + H * 0.55, L + W * 0.62, T0 + H * 0.6); await K.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: L + W / 2, y: T0 + H / 2, deltaX: 0, deltaY: 240 }); await K.pausa(250); }
async function shiftClic() { const [L, T0, W, H] = await visor(), b0 = await B.eval('__dbg.baseIndex'); for (let j = 3; j < 8; j++) for (let i = 2; i < 10; i++) { await K.pulsar(L + W * i / 11, T0 + H * j / 10, { modifiers: 8 }); if ((await B.eval('__dbg.baseIndex')) !== b0) return true; } return false; }
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const CAPTURA_GLB = `window.captureGLB = async () => { window.__glb = null; window.cep = { fs: { writeFile: (p, b) => { window.__glb = b; return { err: 0 }; } }, encoding: { Base64: 'Base64' } };
  const prev = window.__adobe_cep__.evalScript; window.__adobe_cep__.evalScript = (s, cb) => (s.indexOf('saveDialog') > -1 ? setTimeout(() => cb('/tmp/x.glb'), 0) : prev(s, cb)); T.$('export-glb-btn').click();
  for (let i = 0; i < 400 && !window.__glb; i++) await T.sleep(50); window.__adobe_cep__.evalScript = prev; return window.__glb; }; true`;
const glb = async () => { await B.eval(CAPTURA_GLB); const h = sha(Buffer.from(await B.eval('captureGLB()'), 'base64')); await sinMensaje(); return h; };
// Reconstrucción completa por la vía real (Volver a importación → Continuar a 3D): material, espesor y base se conservan; el plegado vuelve a plano.
const reconstruirDesdeCero = async () => { await K.clic('#back-btn'); await K.pausa(200); await K.clic('#continue-3d-btn'); await K.pausa(900); await sinMensaje(); };

before(async () => { K = await abrirBanco(); B = K.B; }); after(async () => { await K?.cerrar(); process.exit(process.exitCode ?? 0); });

test('B1 · Shift+clic cambia la base sin salir de la pestaña activa (Plegado y Artwork)', async () => {
  await en3D();
  for (const tab of ['creases', 'artwork']) { await K.clic(`#tab-btn-${tab}`); assert.equal(await shiftClic(), true, 'Shift+clic cambia la base'); await K.pausa(150); assert.equal((await estado()).pestana, tab, `sigue en ${tab}`); await sinMensaje(); }
  assert.deepEqual(B.errors, []);
});

test('C1 · material a 0°, 60° y 90°: misma pose, base, selección y cámara; sin reconstruir mallas; colores del nuevo preset', async () => {
  await en3D();
  for (const g of [0, 60, 90]) { await plegar(g); await K.pausa(700); await elegirPliegue(3); await K.pausa(100); const a = await estado(), u = await mallas();
    await material(g === 60 ? 'kraft' : 'gray'); const d = await estado();
    assert.deepEqual(sinCamara(d), { ...sinCamara(a), material: g === 60 ? 'kraft' : 'gray', pestana: 'material' }, `${g}°: estado`); assert.deepEqual(d.camara, a.camara, `${g}°: cámara`); assert.equal(await mallas(), u, `${g}°: mismas mallas`);
    const color = await B.eval(`(() => { let m = null; __dbg.scene.traverse((o) => { if (!m && o.isMesh && o.userData && o.userData.panelIndex === 1 && o.userData.edgeLines) m = o; }); return '#' + m.material.color.getHexString(); })()`); assert.equal(color, g === 60 ? '#b7aa87' : '#aaa7a0', `${g}°: color del panel`);
    await material('white'); await sinMensaje(); await K.clic('#tab-btn-creases'); }
  assert.deepEqual(B.errors, []);
});

test('C1 · material con la cámara orbitada y zoom manual: la cámara no se mueve y sigue siendo del usuario', async () => {
  await en3D(); await plegar(60); await K.pausa(700); await camaraManual(); const a = await estado();
  await material('kraft'); assert.deepEqual((await estado()).camara, a.camara, 'material: cámara intacta'); await K.pausa(600); assert.deepEqual((await estado()).camara, a.camara, 'sin reencuadre diferido');
  await plegar(90); await K.pausa(700); assert.deepEqual((await estado()).camara, a.camara, 'tras el material, plegar no mueve la cámara del usuario');
  await K.clic('#fit-view'); await K.pausa(400); assert.notDeepEqual((await estado()).camara, a.camara, '«Encuadrar» sigue recuperando el automático'); await material('white'); await sinMensaje();
  assert.deepEqual(B.errors, []);
});

test('C2 · espesor con base P4, plegado parcial y pliegue a 20°: base, árbol, ángulos, selección, general y cámara se conservan; la geometría cambia', async () => {
  await en3D(); await baseLista(4); await K.pausa(600); await sinMensaje(); await plegar(45); await K.pausa(300); await elegirPliegue(2); await anguloSeleccionado(20); await camaraManual(); const a = await estado(), u = await mallas(), f0 = await filas();
  await K.clic('#tab-btn-material'); await espesor('1,5'); const d = await estado(); assert.deepEqual(await filas(), f0, 'filas de pliegue idénticas: valor, texto y rótulo con su signo');
  assert.deepEqual(sinCamara(d), { ...sinCamara(a), espesor: 1.5, pestana: 'material' }, 'estado'); assert.deepEqual(d.camara, a.camara, 'cámara del usuario intacta'); assert.notEqual(await mallas(), u, 'la geometría se reconstruyó');
  const fondo = await B.eval(`(() => { let m = null; __dbg.scene.traverse((o) => { if (!m && o.isMesh && o.userData && o.userData.panelIndex === 4 && o.userData.edgeLines) m = o; }); return m.geometry.parameters.options.depth; })()`); assert.equal(fondo, 1.5, 'nuevo espesor en la malla');
  await espesor('0,25'); assert.deepEqual(sinCamara(await estado()), { ...sinCamara(a), pestana: 'material' }, 'vuelta al espesor inicial');
  assert.deepEqual(B.errors, []);
});

test('C2 · espesor en modo automático: el encuadre sigue siendo automático y se adapta', async () => {
  await en3D(); await plegar(60); await K.pausa(800); await espesor('6'); await K.pausa(800);
  const m = await B.eval(`(() => { const o = __dbg.orbit; return o.spherical.radius; })()`); await K.clic('#fit-view'); await K.pausa(400); const r = await B.eval('__dbg.orbit.spherical.radius');
  assert.ok(Math.abs(m - r) / r < 0.02, `ya estaba encuadrado: ${m} frente a ${r}`); assert.deepEqual((await estado()).angulos.every((x) => x === 60), true); await espesor('0,25');
});

test('C1 · cambio repetido entre los tres materiales: estado, mallas, memoria y oyentes estables', async () => {
  await en3D(); await plegar(60); await K.pausa(700); await camaraManual(); const a = await estado(), u = await mallas(), mem = await memoria();
  for (let i = 0; i < 3; i++) for (const m of ['kraft', 'gray', 'white']) await material(m);
  assert.deepEqual(sinCamara(await estado()), { ...sinCamara(a), pestana: 'material' }); assert.deepEqual((await estado()).camara, a.camara); assert.equal(await mallas(), u); assert.deepEqual(await memoria(), mem, 'geometrías y texturas');
  for (const id of ['labels-toggle', 'fit-view', 'app-menu-trigger', 'global-message-close', 'apply-thickness-btn', 'material-preset']) { const o = await K.send('Runtime.evaluate', { expression: `document.getElementById('${id}')` }); const l = await K.send('DOMDebugger.getEventListeners', { objectId: o.result.result.objectId });
    assert.ok(l.result.listeners.filter((x) => x.type === 'click' || x.type === 'change').length <= 1, `${id}: un solo oyente`); }
  await sinMensaje(); assert.deepEqual(B.errors, []);
});

test('C2 · sin fugas: reconstruir por espesor libera geometrías y texturas', async () => {
  await en3D(); await plegar(30); await K.pausa(500); await espesor('1'); const mem = await memoria(); for (let i = 0; i < 3; i++) { await espesor('2'); await espesor('1'); }
  assert.deepEqual(await memoria(), mem, 'mismas geometrías y texturas tras 6 reconstrucciones'); await espesor('0,25'); await sinMensaje();
});

test('sincronía: el plegado general refleja el estado real; «Mixto» si los pliegues difieren; mover el general los iguala', async () => {
  await en3D(); await plegar(60); await K.pausa(200); let e = await estado(); assert.equal(e.generalTexto, '+60°');
  await anguloSeleccionado(10); await K.pausa(200); e = await estado(); assert.equal(e.generalTexto, 'Mixto', 'un pliegue distinto'); assert.equal(await B.eval(`T.$('fold-all').getAttribute('aria-valuetext')`), 'Mixto: los pliegues tienen ángulos distintos');
  await plegar(30); await K.pausa(200); e = await estado(); assert.ok(e.angulos.every((x) => x === 30)); assert.equal(e.generalTexto, '+30°');
  // Cada pliegue a 15° (ángulo interno) desde su propia fila: la fila muestra el ángulo con el signo del pliegue (display = interno × signo).
  await B.eval(`(() => { document.querySelectorAll('#fold-panel details.all-creases > div:last-child > div input[type=range]').forEach((r, i) => { r.value = String(15 * (__dbg.tree[i].sign || 1)); r.dispatchEvent(new Event('input', { bubbles: true })); }); return true; })()`);
  await K.pausa(200); e = await estado(); assert.ok(e.angulos.every((x) => x === 15)); assert.equal(e.generalTexto, '+15°', 'todos iguales: el general muestra ese valor'); assert.equal(e.general, '15');
  await K.clic('#fold-reset'); await K.pausa(200); e = await estado(); assert.equal(e.generalTexto, '0°'); assert.ok(e.angulos.every((x) => x === 0)); assert.deepEqual(B.errors, []);
});

test('aviso de base: por la lista y por Shift+clic, discreto, sin bloquear controles ni tapar las herramientas del visor', async () => {
  await en3D(); await plegar(45); await K.pausa(200); await baseLista(2); await K.pausa(150);
  assert.equal(await B.eval(`T.$('global-message-text').textContent`), 'Base cambiada a P2. El plegado se reinició.'); assert.equal(await B.eval(`T.$('global-message').dataset.severity`), 'info');
  for (const id of ['fit-view', 'labels-toggle', 'gesture-help-trigger']) assert.equal(await K.bajoPuntero('#' + id), 'propio', `${id} sigue accesible`);
  assert.equal(await K.bajoPuntero('#fold-all'), 'propio', 'el plegado general sigue accesible'); await sinMensaje();
  assert.equal(await shiftClic(), true); await K.pausa(150); assert.match(await B.eval(`T.$('global-message-text').textContent`), /^Base cambiada a P\d+\. El plegado se reinició\.$/); await sinMensaje(); assert.deepEqual(B.errors, []);
});

test('KI-39 · con un mensaje visible, las herramientas del visor reciben el clic real; el mensaje no se cierra ni el menú se cierra por error', async () => {
  for (const [w, h] of [[501, 701], [601, 799]]) { await en3D(w, h); await material('gray'); assert.equal(await B.eval(`T.$('global-message').hidden`), false, 'mensaje visible');
    const r = await B.eval(`(() => { const m = T.$('global-message').getBoundingClientRect(); return ['fit-view', 'labels-toggle', 'gesture-help-trigger'].map((id) => { const t = T.$(id).getBoundingClientRect(); return !(m.bottom <= t.top || m.top >= t.bottom || m.right <= t.left || m.left >= t.right); }); })()`); assert.deepEqual(r, [false, false, false], `${w}x${h}: sin solaparse con las herramientas`);
    await B.eval('window.__eventos = []; true'); await K.clic('#labels-toggle'); await K.clic('#labels-toggle'); await K.clic('#gesture-help-trigger'); await K.clic('#gesture-help-trigger'); await K.clic('#fit-view');
    const ev = await B.eval('window.__eventos'); for (const id of ['labels-toggle', 'gesture-help-trigger', 'fit-view']) assert.ok(ev.includes('click:' + id), `${w}x${h}: ${id} recibe el clic (${ev})`);
    assert.equal(ev.filter((x) => /global-message/.test(x)).length, 0, 'ningún clic llega al mensaje'); assert.equal(await B.eval(`T.$('global-message').hidden`), false, 'el mensaje sigue visible');
    await K.clic('#app-menu-trigger'); assert.equal(await B.eval(`T.$('app-menu').hidden`), false); const s = await B.eval(`(() => { const m = T.$('global-message').getBoundingClientRect(), u = T.$('app-menu').getBoundingClientRect(); return m.top >= u.bottom; })()`); assert.equal(s, true, 'con el menú abierto el mensaje va debajo');
    await K.clic('#app-menu-trigger'); await sinMensaje(); await material('white'); await sinMensaje(); }
  assert.deepEqual(B.errors, []);
});

test('KI-39 · un error persistente sigue visible y tampoco tapa las herramientas', async () => {
  await en3D(); await B.eval(`(() => { T.$('status-area').textContent = '3D rebuild failed'; return true; })()`); await K.pausa(150);
  assert.equal(await B.eval(`T.$('global-message').dataset.severity`), 'error'); for (const id of ['fit-view', 'labels-toggle', 'gesture-help-trigger']) assert.equal(await K.bajoPuntero('#' + id), 'propio', id);
  await K.clic('#fit-view'); assert.equal(await B.eval(`T.$('global-message').hidden`), false, 'el error no se cierra por usar el visor'); await sinMensaje();
});

test('GLB · mismo estado exportable ⇒ mismo GLB; cambian material o espesor ⇒ GLB nuevo igual al de una construcción desde cero', async () => {
  await en3D(); await plegar(60); await K.pausa(700); const blanco = await glb();
  await material('kraft'); const kraftSitio = await glb(); assert.notEqual(kraftSitio, blanco, 'el color exportado cambia');
  await reconstruirDesdeCero(); await plegar(60); await K.pausa(700); assert.equal(await glb(), kraftSitio, 'kraft en el sitio = kraft construido desde cero');
  await material('white'); assert.equal(await glb(), blanco, 'volver a blanco = GLB inicial');
  await baseLista(4); await K.pausa(600); await sinMensaje(); await plegar(45); await elegirPliegue(2); await anguloSeleccionado(20); await K.pausa(300); const fino = await glb();
  await K.clic('#tab-btn-material'); await espesor('1,5'); const grueso = await glb(); assert.notEqual(grueso, fino, 'el espesor cambia el GLB');
  await reconstruirDesdeCero(); assert.equal(await B.eval('__dbg.baseIndex'), 4); await plegar(45); await elegirPliegue(2); await anguloSeleccionado(20); await K.pausa(300); assert.equal(await glb(), grueso, 'espesor restaurado = construido desde cero');
  await espesor('0,25'); assert.equal(await glb(), fino, 'volver al espesor inicial = GLB inicial'); assert.deepEqual(B.errors, []);
});
