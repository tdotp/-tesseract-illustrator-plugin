// Ebony A2 — Carcasa de la línea de producto (ui/ superpuesta a panel/): contrato DOM, navegación, visor real persistente, barra de plegado, canal global y regresión.
// Chrome headless con el puente CEP simulado (arnés de A1–A9). LÍMITE: no es CEP 12 ni Chromium 99 auténtico; la validación real queda para después de la validación visual.
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { ROOT } from '../lib/fixtures.mjs'; import { CSS_POST99, JS_POST99 } from '../lib/chromium99.mjs'; import { serveDir, launchChrome } from '../browser/cdp.mjs'; import { PAGE_HELPERS } from '../browser/harness.mjs';
import { build } from '../../tools/build/build.mjs'; import { construirExperimental, UI_DIR, UI_OMITIDOS } from '../../tools/build/build-experimental.mjs';
import { traducirEstado, reglasDeEstado, traducirArte, traducirValidacion, traducirProblema, traducirPliegue } from '../../ui/scripts/mensajes.js';

const FIX = 'tests/fixtures/illustrator-real/ill-real-caja-botanica.dieline.json';
const TAMANOS = [[400, 560], [480, 640], [501, 701], [601, 799]]; const TABS = ['creases', 'material', 'artwork', 'debug'];
const CONTRATO = ['import-view', 'three-view', 'status-area', 'error-msg', 'test-btn', 'extract-btn', 'preview-btn', 'continue-3d-btn', 'debug-toggle', 'output-json', 'validation-status', 'problems-list', 'preview-canvas', 'back-btn', 'export-3d-btn', 'export-glb-btn', 'three-viewport', 'preview-3d', 'log-area', 'debug-details', 'thickness-input', 'apply-thickness-btn', 'material-preset', 'material-pill', 'refresh-art-btn', 'art-status', 'art-source-pill', 'interaction-mode-pill', 'interaction-status', 'viewport-badge', 'tab-btn-material', 'tab-btn-artwork', 'tab-btn-creases', 'tab-btn-debug', 'tab-material', 'tab-artwork', 'tab-creases', 'tab-debug', 'crease-controls-slot', 'maker-link'];

let dir, server, B, X, N, ws, id = 0; const pend = new Map();
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const tamano = async (w, h) => { await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await B.eval('new Promise((r) => setTimeout(r, 120))'); };
const PUENTE = `(() => { const orig = window.__adobe_cep__.evalScript; window.__guardar = ''; window.__arteFalla = false; window.__adobe_cep__.evalScript = (s, cb) => {
  const doc = '{"name":"caja.ai","path":"/A/caja.ai","documentID":"x"}', env = s.indexOf('__tessDocIdentity') > -1, r = (inner) => setTimeout(() => cb(env ? '{"tessDoc":' + doc + ',"r":' + inner + '}' : inner), 0);
  if (s.indexOf('saveDialog') > -1) return setTimeout(() => cb(window.__guardar), 0); if (s.indexOf('OK_FROM_ILLUSTRATOR') > -1) return orig(s, cb);
  if (s.indexOf('tesseract_art') > -1) return r(window.__arteFalla ? JSON.stringify({ error: 'No se pudo exportar el artwork frontal (Front). Illustrator no creó el archivo PNG.', usuario: true }) : JSON.stringify({ ok: true, mode: 'none', front: null, back: null, available: { artboards: [], layers: [] } }));
  if (s.indexOf('return "{}"') > -1) return r('{}'); return r(JSON.stringify(window.__FIXTURE__)); }; })()`;
const abrir = async (ruta = 'exp') => { await B.goto(`${server.url}/${ruta}/index.html`); await B.eval('new Promise((r) => setTimeout(r, 150))'); await B.eval(PAGE_HELPERS); await B.eval(PUENTE); };
const construir = async () => { await B.eval("T.$('extract-btn').click(); T.sleep(150)"); await B.eval("T.$('continue-3d-btn').click(); T.sleep(700)"); };
const tab = (t) => B.eval(`T.$('tab-btn-${t}').click(); T.sleep(40)`);
const msg = () => B.eval(`({ visible: !T.$('global-message').hidden, texto: T.$('global-message-text').textContent, sev: T.$('global-message').dataset.severity, rol: T.$('global-message').getAttribute('role') })`);
const MEDIDA = `(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const x = e.getBoundingClientRect(); return { t: Math.round(x.top), b: Math.round(x.bottom), l: Math.round(x.left), r: Math.round(x.right), h: Math.round(x.height), w: Math.round(x.width) }; };
  const desb = [...document.querySelectorAll('#tesseract-app, #import-screen, #workspace-screen, #inspector-scroll, .workspace-footer, .fold-bar, .tab-nav')].filter((e) => e.offsetParent !== null || e.id === 'tesseract-app').filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.id || e.className);
  return { ih: innerHeight, iw: innerWidth, visor: r('#three-viewport'), lienzo: r('#preview-3d'), barra: r('#fold-bar'), tabs: r('.tab-nav'), insp: r('#inspector-scroll'), pie: r('.workspace-footer'), desb, cuerpoX: document.documentElement.scrollWidth > innerWidth }; })()`;

before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-ebony-')); X = await construirExperimental({ out: path.join(dir, '_exp') }); N = await build({ out: path.join(dir, '_dist') });
  execFileSync('python3', [ROOT + '/tools/baseline/setup_harness.py', path.join(dir, '_exp'), path.join(ROOT, FIX), path.join(dir, 'exp')], { stdio: 'pipe' });
  server = await serveDir(dir); B = await launchChrome({ width: 1500, height: 1000 }); const ts = await (await fetch(`http://127.0.0.1:${B.port}/json`)).json();
  ws = new WebSocket(ts.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
});
after(async () => { try { ws?.close(); } catch {} await B?.close(); await server?.close(); if (dir) fs.rmSync(dir, { recursive: true, force: true }); process.exit(process.exitCode ?? 0); });

test('build: panel/ no cambia, el bundle normal no lleva ui/ y el de producto la superpone; sin datos de demostración ni CSS posterior a Chromium 99', () => {
  assert.equal(execFileSync('git', ['-C', ROOT, 'diff', '--stat', 'HEAD', '--', 'panel', 'reference'], { encoding: 'utf8' }), '', 'panel/ y reference/ intactos');
  for (const f of ['index.html', 'style.css']) assert.ok(fs.readFileSync(path.join(N.out, f)).equals(fs.readFileSync(path.join(ROOT, 'panel', f))), `normal: ${f} = panel/`);
  assert.ok(!fs.existsSync(path.join(N.out, 'tokens.css')), 'normal sin Ebony');
  for (const f of ['index.html', 'tokens.css', 'app.css']) assert.ok(fs.readFileSync(path.join(X.out, f)).equals(fs.readFileSync(path.join(UI_DIR, f))), `producto: ${f} = ui/`);
  for (const f of UI_OMITIDOS) assert.ok(!fs.existsSync(path.join(X.out, f)), `sin ${f}`); assert.ok(!fs.existsSync(path.join(X.out, 'scripts')), 'scripts solo dentro del bundle');
  for (const f of ['libs/three.min.js', 'CSXS/manifest.xml', 'icons/icon_normal.png']) assert.ok(fs.existsSync(path.join(X.out, f)), f);
  const html = fs.readFileSync(path.join(X.out, 'index.html'), 'utf8'), css = fs.readFileSync(path.join(X.out, 'tokens.css'), 'utf8') + fs.readFileSync(path.join(X.out, 'app.css'), 'utf8'), js = fs.readFileSync(path.join(X.out, 'main.js'), 'utf8');
  for (const t of ['hero-', 'viewer-placeholder', 'DEMO_HOST', '__tesseractUiDemo', 'de ejemplo', 'Prototipo', 'prototipo', 'no interactiva']) { assert.ok(!html.includes(t), `html sin «${t}»`); assert.ok(!js.includes(t), `js sin «${t}»`); }
  assert.deepEqual(CSS_POST99.filter(([re]) => re.test(css)).map((h) => h[1]), []); for (const [tok, d] of JS_POST99) assert.ok(!js.includes(tok), d);
  assert.doesNotMatch(css, /gradient\((?!to right,var\(--slider-fill\),var\(--slider-fill\)\))/, 'sin degradados decorativos: solo el relleno plano del deslizador (dev.4: parte de 0°)');
  for (const [t, v] of [['--color-ebony', '#131210'], ['--color-gray', '#E9DFDD'], ['--color-crimson', '#FF1627'], ['--surface-viewer', '#151414']]) assert.ok(css.includes(`${t}: ${v}`), t);
  assert.deepEqual(css.match(/font-size:\s*(?:[0-9]|1[01])px/g)?.filter((x) => !/font-size:0/.test(x)) ?? [], [], 'texto de 12 px como mínimo');
});

test('contrato DOM: existen todos los ids reales; la barra de motor real está en Diagnóstico; PNG sigue oculto', async () => {
  const e0 = B.errors.length; await abrir();
  assert.deepEqual(await B.eval(`${JSON.stringify(CONTRATO)}.filter((i) => !document.getElementById(i))`), []);
  assert.equal(await B.eval("!!document.querySelector('#tab-debug #tess-exp-motor')"), true); assert.equal(await B.eval("T.$('export-3d-btn').hidden"), true); assert.equal(await B.eval("document.querySelectorAll('.tooltab').length"), 4);
  assert.deepEqual(B.errors.slice(e0), []);
});

test('importación explícita: sin extraer no se puede construir; P1 → P3; el 3D solo se abre tras «Continuar a 3D»', async () => {
  await abrir(); const est = () => B.eval(`({ estado: T.$('import-screen').dataset.state, continuar: T.$('continue-3d-btn').disabled, oculto: T.$('continue-3d-btn').hidden, paso: T.$('step-workspace').disabled, extraer: T.$('extract-btn').textContent, etiqueta: T.$('import-status-label').textContent, paneles: __dbg.panels, vista: T.$('three-view').style.display })`);
  let s = await est(); assert.deepEqual([s.estado, s.continuar, s.oculto, s.paso, s.extraer, s.paneles, s.vista], ['empty', true, true, true, 'Extraer troquel', 0, 'none']); assert.match(s.etiqueta, /Cuts y Creases/);
  await B.eval("T.$('step-workspace').click(); T.sleep(30)"); assert.equal((await est()).vista, 'none', 'la etapa 3D no se abre sin modelo');
  await B.eval("T.$('extract-btn').click(); T.sleep(150)"); s = await est(); assert.equal(s.estado, 'ready'); assert.equal(s.continuar, false); assert.equal(s.oculto, false); assert.equal(s.extraer, 'Volver a extraer'); assert.equal(s.paneles, 0, 'extraer no construye');
  await B.eval("T.$('continue-3d-btn').click(); T.sleep(700)"); s = await est(); assert.notEqual(s.vista, 'none'); assert.ok(s.paneles > 0); assert.equal(s.paso, false);
});

test('errores de extracción en español y en P4', async () => {
  await abrir(); await B.eval(`window.__FIXTURE__ = { error: 'CUT layer not found. Expected: cuts/cut/corte/troquel/die' }; T.$('extract-btn').click(); T.sleep(150)`);
  const m = await msg(); assert.equal(m.visible, true); assert.equal(m.sev, 'error'); assert.equal(m.rol, 'alert'); assert.match(m.texto, /capa de corte/); assert.equal(await B.eval("T.$('import-screen').dataset.state"), 'error');
});

for (const [w, h] of TAMANOS) test(`composición ${w}×${h}: sin scroll horizontal; visor ≥ 50 % y estable en las cuatro secciones; barra de plegado y pie siempre visibles`, async () => {
  const e0 = B.errors.length; await tamano(w, h); await abrir(); let m = await B.eval(MEDIDA); assert.equal(m.cuerpoX, false, 'importación'); assert.deepEqual(m.desb, [], 'importación');
  await construir(); let referencia = null;
  for (const t of TABS) { await tab(t); m = await B.eval(MEDIDA); assert.deepEqual(m.desb, [], t); assert.equal(m.cuerpoX, false, t);
    assert.ok(m.visor.h >= h * 0.5, `${t}: visor ${m.visor.h} de ${h}`); assert.equal(m.lienzo.h, m.visor.h - 1, `${t}: el lienzo real llena el visor`);
    assert.ok(m.barra && m.barra.h > 0 && m.barra.b <= m.tabs.t, `${t}: barra de plegado visible y fuera del inspector`); assert.ok(m.pie.b <= h, `${t}: pie dentro de la ventana`);
    if (referencia) assert.deepEqual(m.visor, referencia, `${t}: el visor no se mueve al cambiar de sección`); else referencia = m.visor; }
  await B.eval("document.querySelector('#fold-panel details.all-creases').open = true; T.$('tab-btn-creases').click(); T.sleep(40)"); m = await B.eval(MEDIDA); assert.deepEqual(m.visor, referencia, 'con todos los pliegues desplegados'); assert.deepEqual(m.desb, []);
  assert.deepEqual(B.errors.slice(e0), []); await send('Emulation.clearDeviceMetricsOverride');
});

test('visor real: WebGL de Three.js con fondo sólido #151414, un solo renderizador; encuadrar usa la cámara real', async () => {
  await tamano(480, 640); await abrir(); await construir();
  const r = await B.eval(`(async () => { await T.raf2(); const c = __dbg.renderer.getClearColor(new THREE.Color()); const o0 = __dbg.orbit.spherical.radius; __dbg.orbit.spherical.radius *= 3; T.$('fit-view').click(); await T.sleep(40); return { color: '#' + c.getHexString(), canvas: document.querySelectorAll('#three-viewport canvas').length, dom: __dbg.renderer.domElement === T.$('preview-3d'), encuadre: Math.abs(__dbg.orbit.spherical.radius - o0) < 1e-6, overlay: !!T.$('three-overlay') }; })()`);
  assert.deepEqual(r, { color: '#151414', canvas: 1, dom: true, encuadre: true, overlay: true });
  assert.equal(await B.eval(`(() => { const t = document.querySelector('.viewer-top'), o = T.$('three-overlay'); return Number(getComputedStyle(t).zIndex) > Number(getComputedStyle(o).zIndex); })()`), true, 'los botones del visor quedan sobre la capa de órbita');
});

test('plegado general: barra persistente en todas las secciones; un solo estado (el ALL real); plano lo devuelve a 0', async () => {
  await abrir(); assert.equal(await B.eval("T.$('fold-bar').hidden"), true, 'sin modelo no hay barra'); await construir();
  const leer = () => B.eval(`({ barra: T.$('fold-all').value, salida: T.$('fold-all-value').textContent, real: document.querySelector('#fold-panel details.all-creases input[type=range]').value, angulos: __dbg.angles.filter((a) => a !== 0).length, total: __dbg.angles.length })`);
  for (const t of TABS) { await tab(t); assert.equal(await B.eval("T.$('fold-bar').offsetParent !== null"), true, t); await B.eval(`(() => { const b = T.$('fold-all'); b.value = '45'; b.dispatchEvent(new Event('input', { bubbles: true })); })(); T.sleep(40)`); const s = await leer(); assert.deepEqual([s.barra, s.salida, s.real, s.angulos], ['45', '+45°', '45', s.total], t); assert.ok(s.total > 0);
    await B.eval("T.$('fold-reset').click(); T.sleep(60)"); const z = await leer(); assert.deepEqual([z.barra, z.real, z.angulos], ['0', '0', 0], t); }
  await B.eval(`(() => { const r = document.querySelector('#fold-panel details.all-creases input[type=range]'); r.value = '-30'; r.dispatchEvent(new Event('input', { bubbles: true })); })(); T.sleep(60)`); assert.equal((await leer()).barra, '-30', 'la barra sigue al control real');
  await B.eval("T.$('fold-reset').click(); T.sleep(60)");
});

test('materiales y espesor: controles visibles reenvían a los reales; rango completo de 0,1 a 20 mm con dos decimales', async () => {
  await abrir(); await construir(); await tab('material');
  await B.eval(`document.querySelector('[data-material=kraft]').click(); T.sleep(120)`); let s = await B.eval(`({ pre: __dbg.preset, sel: T.$('material-preset').value, prensado: document.querySelector('[data-material=kraft]').getAttribute('aria-pressed'), otro: document.querySelector('[data-material=white]').getAttribute('aria-pressed') })`); assert.deepEqual(s, { pre: 'kraft', sel: 'kraft', prensado: 'true', otro: 'false' });
  for (const [v, esperado] of [['0.1', 0.1], ['20', 20], ['0.25', 0.25]]) { await B.eval(`(() => { const i = T.$('thickness-visible'); i.value = '${v.replace('.', ',')}'; i.dispatchEvent(new Event('change', { bubbles: true })); })(); T.sleep(150)`); assert.equal(await B.eval('__dbg.thickness'), esperado); }
  assert.equal(await B.eval("T.$('thickness-visible').value"), '0,25', 'coma decimal y dos decimales'); assert.equal(await B.eval("T.$('thickness-input').value"), '0.25', 'el control real sigue siendo la fuente'); assert.deepEqual(await B.eval("[T.$('thickness-input').type, T.$('thickness-input').min, T.$('thickness-input').max]"), ['number', '0.1', '20']);
  assert.match((await msg()).texto, /^Espesor aplicado: 0,25 mm\.$/, 'KI-14 no llega a la vista');
  await B.eval(`(() => { const i = T.$('thickness-visible'); i.value = 'abc'; i.dispatchEvent(new Event('change', { bubbles: true })); })(); T.sleep(60)`); assert.equal(await B.eval('__dbg.thickness'), 0.25, 'un valor no numérico no cambia el espesor'); assert.equal(await B.eval("T.$('thickness-visible').value"), '0,25'); assert.equal((await msg()).texto, 'El espesor debe ser mayor que 0.');
});

test('canal global: el error de arte es visible desde cualquier sección y «Modelo listo» no lo borra; se puede cerrar', async () => {
  await abrir(); await B.eval('window.__arteFalla = true'); await construir(); await B.eval('T.sleep(150)');
  for (const t of TABS) { await tab(t); const m = await msg(); assert.equal(m.visible, true, t); assert.equal(m.sev, 'error', t); assert.match(m.texto, /^Artwork: No se pudo exportar el artwork frontal/, t); }
  assert.equal(await B.eval("T.$('art-source-visible').textContent"), 'Error'); assert.match(await B.eval("T.$('art-status-visible').textContent"), /No se pudo exportar/);
  await B.eval("T.$('global-message-action').click(); T.sleep(30)"); assert.equal(await B.eval("document.querySelector('.tooltab.active').dataset.tab"), 'artwork');
  await B.eval("T.$('global-message-close').click(); T.sleep(20)"); assert.equal((await msg()).visible, false);
});

test('exportación GLB: la hoja no finge nada; cancelar dice cancelada, guardar dice la ruta real, fallar es error', async () => {
  await abrir(); await construir(); assert.equal(await B.eval("T.$('export-overlay').hidden"), true); await B.eval("T.$('open-export').click(); T.sleep(20)"); assert.equal(await B.eval("T.$('export-overlay').hidden"), false, 'el pie solo abre la hoja');
  await B.eval("window.__guardar = ''; T.$('export-glb-btn').click(); T.sleep(400)"); assert.equal(await B.eval("T.$('export-overlay').hidden"), true); let m = await msg(); assert.match(m.texto, /^Exportación cancelada/); assert.equal(await B.eval("T.$('status-area').textContent"), 'GLB export cancelled', 'KI-25: el resultado real no se pisa');
  await B.eval("window.__guardar = '/tmp/x.glb'; window.cep = { fs: { writeFile: () => ({ err: 0 }) }, encoding: { Base64: 'Base64' } }; T.$('export-glb-btn').click(); T.sleep(700)"); m = await msg(); assert.equal(m.texto, 'GLB guardado en /tmp/x.glb'); assert.equal(m.sev, 'success');
  await B.eval("window.cep = { fs: { writeFile: () => ({ err: 7 }) }, encoding: { Base64: 'Base64' } }; T.$('export-glb-btn').click(); T.sleep(700)"); m = await msg(); assert.equal(m.sev, 'error'); assert.equal(m.texto, 'No se pudo guardar el GLB.');
});

test('diagnóstico: motor real con activación en dos pasos; validación y registro reales; conexión desde el menú', async () => {
  await abrir(); await B.eval("T.$('menu-diagnostics').click(); T.sleep(30)"); assert.equal(await B.eval("document.querySelector('.tooltab.active').dataset.tab"), 'debug'); assert.equal(await B.eval("T.$('viewer-empty').hidden"), false, 'sin modelo el visor lo dice');
  await B.eval("T.$('test-btn').click(); T.sleep(60)"); assert.equal((await msg()).texto, 'Conexión con Illustrator correcta.');
  await B.eval("T.$('back-btn').click(); T.sleep(20)"); await construir(); await tab('debug');
  assert.match(await B.eval("document.querySelector('#tess-exp-motor .tess-exp-construccion').textContent"), /^Construcción actual: LEGACY/); assert.match(await B.eval("T.$('diag-validation').textContent"), /sin problemas|posibles? problemas?/);
  await B.eval("document.querySelector('#tess-exp-motor .tess-exp-activar').click(); document.querySelector('#tess-exp-motor .tess-exp-confirmar-no').click(); T.sleep(30)"); assert.equal(await B.eval('window.__tessMotorExperimental.modo()'), 'sombra');
});

test('navegación: volver a Importación y regresar al modelo no reconstruye; las pestañas se manejan con flechas; ayuda de gestos con las cuatro acciones', async () => {
  await abrir(); await construir(); const g = await B.eval('__dbg.foldData && __dbg.panelData'); assert.ok(g); await B.eval(`window.__mallaAntes = __dbg.scene.uuid + ':' + __dbg.panels; window.__ref = __dbg.panelData; T.$('back-btn').click(); T.sleep(30)`);
  assert.equal(await B.eval("T.$('tesseract-app').dataset.phase"), 'import'); await B.eval("T.$('step-workspace').click(); T.sleep(30)"); assert.equal(await B.eval("T.$('tesseract-app').dataset.phase"), 'workspace'); assert.equal(await B.eval('window.__ref === __dbg.panelData'), true);
  await B.eval(`(() => { const t = T.$('tab-btn-creases'); t.focus(); t.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); })(); T.sleep(20)`); assert.equal(await B.eval("document.querySelector('.tooltab.active').dataset.tab"), 'material');
  assert.equal(await B.eval("T.$('gesture-help').hidden"), true, 'la ayuda no ocupa el visor por defecto'); await B.eval("T.$('gesture-help-trigger').click()"); const ayuda = await B.eval("T.$('gesture-help').textContent"); for (const t of ['Shift + clic', 'Cambiar base', 'Alt/Opción + clic', 'Seleccionar pliegue', 'Arrastrar', 'Orbitar', 'Rueda', 'Zoom']) assert.ok(ayuda.includes(t), t);
});

test('todo texto visible está en español: sin mensajes internos en inglés fuera del registro y el JSON técnicos', async () => {
  await abrir(); await construir(); const INGLES = /\b(Extract|Continue|Export|Thickness|Stock|Apply|Refresh|Selected crease|Fold Controls|ALL creases|Reset Flat|No art|Looks for|White board|Ready|Build 3D|panels|fold edges)\b/;
  for (const t of TABS) { await tab(t); await B.eval(`(() => { const d = document.querySelector('#fold-panel details.all-creases'); if (d) d.open = true; })()`); const texto = await B.eval(`(() => { const c = document.getElementById('tesseract-app').cloneNode(true); c.querySelectorAll('.contract-nodes, #log-area, #output-json, #status-area, #error-msg, #fold-panel > div:nth-child(1), #fold-panel > div:nth-child(2), #fold-panel > button, .fold-selected-real, details.all-creases > summary, details.all-creases > div:first-of-type, #three-overlay').forEach((n) => n.remove()); c.querySelectorAll('.tabpanel:not(.active)').forEach((n) => n.remove()); return c.textContent; })()`); assert.doesNotMatch(texto, INGLES, t); }
});

test('mensajes (puro): cada setStatus literal del producto está traducido o silenciado a propósito; ninguno se muestra en inglés', () => {
  const fuentes = ['src/ui/controller.js', 'src/ui/fold-controls.js', 'src/ui/picking.js', 'src/ui/views.js', 'src/app/actions.js', 'src/scene/viewport.js', 'src/main.js', 'experimental/integracion/interfaz-cep.js'].map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  const literales = [...fuentes.matchAll(/set[A-Z]?[a-z]*Status\(\s*'([^']+)'/g)].map((m) => m[1]).filter((t) => !/^(Looks|Build 3D first|Searching|Artwork|No Front|No se pudo)/.test(t)); assert.ok(literales.length > 20, String(literales.length));
  for (const l of literales) assert.ok(reglasDeEstado().some((re) => re.test(l) || re.test(l + '0')), `sin regla: ${l}`); // l + '0': literales que continúan con un índice («Base set to P»+n)
  assert.equal(traducirEstado('algo desconocido en inglés'), null); assert.equal(traducirEstado('GLB exported from current 3D pose'), null); assert.equal(traducirEstado('3D ready · thickness=0.3mm', { paneles: 11, pliegues: 10 }).texto, 'Modelo listo: 11 paneles, 10 pliegues.');
  assert.deepEqual(traducirArte('Artwork loaded from artboards. Mapping uses full artboard coordinates.', 'Artboards'), { texto: 'Arte cargado desde mesas de trabajo. Se ajusta a la mesa completa.', origen: 'Mesas de trabajo', error: false });
  assert.equal(traducirValidacion('⚠️ 1 potential problem(s)').estado, 'warning'); assert.equal(traducirProblema('P1: Crease endpoint unconnected (0.6mm)'), 'P1: extremo de pliegue sin conectar (0,6 mm)'); assert.equal(traducirPliegue('Selected crease: none'), 'Sin pliegue seleccionado'); assert.equal(traducirPliegue('Selected crease: C0 · P0 → P1 · -60°'), 'Pliegue C0 · P0 → P1 · -60°');
});
