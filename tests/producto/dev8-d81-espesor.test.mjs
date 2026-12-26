// dev.8 · D8-1 — Precisión del espesor en la interfaz (bundle de producto en Chrome sin interfaz, puente CEP simulado).
// Defecto (CEP real, 2026-11-19): con Paperboard 425 el campo visible mostraba «0,42» y el control real «0.42» aunque el espesor aplicado era 0,425 mm,
// porque syncMaterialInputs (src/ui/views.js) escribía S.currentThicknessMm.toFixed(2); volver a aplicar sin editar dejaba 0,42 mm.
// Contrato: el control real conserva el valor exacto (ida y vuelta sin pérdida), el visible lo muestra con la precisión necesaria (hasta 3 decimales,
// coma decimal), aplicar sin editar —por el botón real o por el campo visible— no cambia el espesor, y los valores de 2 decimales se escriben como siempre.
// LÍMITE: no es CEP 12 ni Chromium 99 auténtico; el caso se revalida en Illustrator real con autorización.
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { ROOT } from '../lib/fixtures.mjs'; import { serveDir, launchChrome } from '../browser/cdp.mjs'; import { PAGE_HELPERS } from '../browser/harness.mjs';
import { construirExperimental } from '../../tools/build/build-experimental.mjs'; import { MATERIAL_PRESETS } from '../../src/config/look.js';

const FIX = 'tests/fixtures/illustrator-real/ill-real-caja-botanica.dieline.json';
const PRESETS = { paperboard320: ['0,32', '0.32'], paperboard425: ['0,425', '0.425'], paperboard520: ['0,52', '0.52'], paperboard620: ['0,62', '0.62'], corrugatedF: ['0,80', '0.80'], corrugatedE: ['1,60', '1.60'], corrugatedB: ['3,20', '3.20'], corrugatedC: ['4,00', '4.00'], corrugatedA: ['4,80', '4.80'] };
const PUENTE = `(() => { const orig = window.__adobe_cep__.evalScript; window.__adobe_cep__.evalScript = (s, cb) => {
  const doc = '{"name":"caja.ai","path":"/A/caja.ai","documentID":"x"}', env = s.indexOf('__tessDocIdentity') > -1, r = (inner) => setTimeout(() => cb(env ? '{"tessDoc":' + doc + ',"r":' + inner + '}' : inner), 0);
  if (s.indexOf('OK_FROM_ILLUSTRATOR') > -1) return orig(s, cb); if (s.indexOf('tesseract_art') > -1) return r(JSON.stringify({ ok: true, mode: 'none', front: null, back: null }));
  if (s.indexOf('return "{}"') > -1) return r('{}'); return r(JSON.stringify(window.__FIXTURE__)); }; })()`;

let dir, server, B;
const espera = (ms) => B.eval(`new Promise((r) => setTimeout(r, ${ms}))`);
const leer = () => B.eval(`({ real: __dbg.thickness, control: T.$('thickness-input').value, visible: T.$('thickness-visible').value, preset: __dbg.preset })`);
const material = async (k) => { await B.eval(`document.querySelector('[data-material=${k}]').click()`); await espera(250); };
const aplicarReal = async () => { await B.eval(`T.$('apply-thickness-btn').click()`); await espera(250); };
const aplicarVisible = async (texto) => { await B.eval(`(() => { const i = T.$('thickness-visible'); ${texto === undefined ? '' : `i.value = ${JSON.stringify(texto)};`} i.dispatchEvent(new Event('change', { bubbles: true })); })()`); await espera(250); };
const flecha = async (k) => { await B.eval(`T.$('thickness-visible').dispatchEvent(new KeyboardEvent('keydown', { key: '${k}', bubbles: true, cancelable: true }))`); await espera(250); };

before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-d81-')); await construirExperimental({ out: path.join(dir, '_exp') });
  execFileSync('python3', [ROOT + '/tools/baseline/setup_harness.py', path.join(dir, '_exp'), path.join(ROOT, FIX), path.join(dir, 'exp')], { stdio: 'pipe' });
  server = await serveDir(dir); B = await launchChrome({ width: 601, height: 799 });
  await B.goto(`${server.url}/exp/index.html`); await espera(150); await B.eval(PAGE_HELPERS); await B.eval(PUENTE);
  await B.eval("T.$('extract-btn').click()"); await espera(150); await B.eval("T.$('continue-3d-btn').click()"); await espera(700); await B.eval("T.$('tab-btn-material').click()"); await espera(60);
});
after(async () => { await B?.close(); await server?.close(); if (dir) fs.rmSync(dir, { recursive: true, force: true }); process.exit(process.exitCode ?? 0); });

test('D8-1: Paperboard 425 se muestra y se conserva como 0,425 mm al aplicar sin editar (botón real y campo visible)', async () => {
  await material('paperboard425');
  assert.deepEqual(await leer(), { real: 0.425, control: '0.425', visible: '0,425', preset: 'paperboard425' }, 'el control real y el visible no redondean a 0,42');
  await aplicarReal(); assert.deepEqual(await leer(), { real: 0.425, control: '0.425', visible: '0,425', preset: 'paperboard425' }, '«Aplicar» sin editar no altera el espesor');
  await aplicarVisible(); assert.equal((await leer()).real, 0.425, 'confirmar el campo visible sin editarlo no altera el espesor');
  await material('paperboard425'); assert.equal((await leer()).real, 0.425, 'volver a pulsar el mismo cartón no cambia nada');
  assert.equal(await B.eval(`T.$('global-message-text').textContent`), 'Material aplicado: Paperboard 425 µm.', 'el control ya vale 0,425: no se reaplica el espesor (sin reconstrucción innecesaria)');
});

test('D8-1: los nueve cartones conservan su espesor nominal exacto y aplicarlo de nuevo sin editar no lo cambia', async () => {
  for (const [k, [visible, control]] of Object.entries(PRESETS)) {
    await material(k); const mm = MATERIAL_PRESETS[k].thicknessMm;
    assert.deepEqual(await leer(), { real: mm, control, visible, preset: k }, k);
    assert.equal(parseFloat(control), mm, `${k}: el texto del control real vuelve exactamente al valor`);
    await aplicarReal(); assert.equal((await leer()).real, mm, `${k}: botón real`); await aplicarVisible(); assert.equal((await leer()).real, mm, `${k}: campo visible`);
  }
});

test('D8-1: flechas del campo desde 0,425 en pasos de 0,05 sin perder el tercer decimal; valores de 2 decimales, como siempre', async () => {
  await material('paperboard425'); await flecha('ArrowUp'); assert.deepEqual(await leer(), { real: 0.475, control: '0.475', visible: '0,475', preset: 'paperboard425' });
  await flecha('ArrowDown'); assert.equal((await leer()).real, 0.425); assert.equal((await leer()).visible, '0,425');
  await material('white'); await aplicarVisible('0,25'); assert.deepEqual(await leer(), { real: 0.25, control: '0.25', visible: '0,25', preset: 'white' }, 'valor de 2 decimales: mismo texto que antes de D8-1');
  await flecha('ArrowUp'); assert.deepEqual(await leer(), { real: 0.3, control: '0.30', visible: '0,30', preset: 'white' }, 'paso de flecha de siempre');
  await aplicarVisible('1,2'); assert.equal((await leer()).control, '1.20');
});

test('D8-1: un espesor escrito con más decimales se conserva exacto al aplicar sin editar; los no válidos siguen rechazándose', async () => {
  await aplicarVisible('0,4257'); assert.equal((await leer()).real, 0.4257); assert.equal((await leer()).control, '0.4257', 'ida y vuelta sin pérdida'); assert.equal((await leer()).visible, '0,426', 'se muestra con 3 decimales');
  await aplicarReal(); assert.equal((await leer()).real, 0.4257, 'aplicar sin editar no lo redondea');
  await aplicarVisible('abc'); assert.equal((await leer()).real, 0.4257, 'no numérico: sin cambio'); assert.equal((await leer()).control, '0.4257');
  await aplicarVisible('25'); assert.equal((await leer()).real, 20, 'tope de siempre'); await aplicarVisible('0,05'); assert.equal((await leer()).real, 0.1, 'mínimo de siempre');
});
