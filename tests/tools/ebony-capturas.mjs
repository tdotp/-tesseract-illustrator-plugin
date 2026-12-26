#!/usr/bin/env node
// Ebony A2 — Capturas del bundle de producto en los cuatro tamaños del encargo y hoja comparativa con las referencias del kit.
//   node tests/tools/ebony-capturas.mjs --out docs/ui/evidencia/a2-capturas [--bundle <carpeta ya construida>] [--kit <carpeta del kit>]
// Chrome headless + puente CEP simulado + troquel real extraído en Illustrator. No es CEP 12 ni Chromium 99 auténtico. No instala nada.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { serveDir, launchChrome } from '../browser/cdp.mjs'; import { PAGE_HELPERS } from '../browser/harness.mjs'; import { construirExperimental } from '../../tools/build/build-experimental.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); const a = process.argv.slice(2); const arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const OUT = path.resolve(arg('--out', path.join(ROOT, 'docs/ui/evidencia/a2-capturas'))); const KIT = arg('--kit', null); const BUNDLE = arg('--bundle', null); const NOMBRE = arg('--prefijo', '');
const FIX = path.join(ROOT, 'tests/fixtures/illustrator-real/ill-real-caja-botanica.dieline.json'); const TAMANOS = [[400, 560], [480, 640], [501, 701], [601, 799]];
const VISTAS = [['02_plegado', 'creases'], ['03_materiales', 'material'], ['04_artwork', 'artwork'], ['05_diagnostico', 'debug']];
fs.mkdirSync(OUT, { recursive: true }); const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-capturas-'));
const X = BUNDLE ? { out: path.resolve(BUNDLE) } : await construirExperimental({ out: path.join(tmp, '_exp') });
execFileSync('python3', [ROOT + '/tools/baseline/setup_harness.py', X.out, FIX, path.join(tmp, 'exp')], { stdio: 'pipe' });
const server = await serveDir(tmp); const B = await launchChrome({ width: 1500, height: 1000 }); const ts = await (await fetch(`http://127.0.0.1:${B.port}/json`)).json();
const ws = new WebSocket(ts.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let id = 0; const pend = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const foto = async (n) => { await B.eval('new Promise((r) => setTimeout(r, 150))'); const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(r.result.data, 'base64')); };
const PUENTE = `(() => { const orig = window.__adobe_cep__.evalScript; window.__adobe_cep__.evalScript = (s, cb) => { const doc = '{"name":"caja.ai","path":"/A/caja.ai","documentID":"x"}', env = s.indexOf('__tessDocIdentity') > -1, r = (inner) => setTimeout(() => cb(env ? '{"tessDoc":' + doc + ',"r":' + inner + '}' : inner), 0);
  if (s.indexOf('OK_FROM_ILLUSTRATOR') > -1) return orig(s, cb); if (s.indexOf('tesseract_art') > -1) return r(JSON.stringify({ ok: true, mode: 'none', front: null, back: null, available: { artboards: [], layers: [] } })); if (s.indexOf('return "{}"') > -1) return r('{}'); return r(JSON.stringify(window.__FIXTURE__)); }; })()`;
const medidas = [];
for (const [w, h] of TAMANOS) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await B.goto(`${server.url}/exp/index.html`); await B.eval('new Promise((r) => setTimeout(r, 200))'); await B.eval(PAGE_HELPERS); await B.eval(PUENTE);
  await foto(`${w}x${h}-01_importacion_vacia`); await B.eval("T.$('extract-btn').click(); T.sleep(200)"); await foto(`${w}x${h}-01_importacion`);
  await B.eval("T.$('continue-3d-btn').click(); T.sleep(900)");
  await B.eval(`(() => { const b = T.$('fold-all'); b.value = '60'; b.dispatchEvent(new Event('input', { bubbles: true })); })(); T.sleep(120)`); await B.eval('T.$("fit-view").click(); T.sleep(60)');
  await B.eval(`(() => { const c = T.$('global-message-close'); if (!T.$('global-message').hidden) c.click(); })()`);
  for (const [n, t] of VISTAS) { await B.eval(`T.$('tab-btn-${t}').click(); T.sleep(60)`); await foto(`${w}x${h}-${n}`); const m = await B.eval(`(() => { const v = T.$('three-viewport').getBoundingClientRect(); return { vista: '${t}', visorAlto: Math.round(v.height), pct: Math.round(100 * v.height / innerHeight), scrollX: document.documentElement.scrollWidth > innerWidth }; })()`); medidas.push({ ventana: `${w}x${h}`, ...m }); }
  await B.eval("T.$('open-export').click(); T.sleep(30)"); await foto(`${w}x${h}-06_exportacion`);
}
fs.writeFileSync(path.join(OUT, 'medidas.json'), JSON.stringify(medidas, null, 1) + '\n');
if (KIT) { // hoja comparativa a 480×640: referencia del kit (arriba) · integración real (abajo)
  const nombres = ['01_importacion', ...VISTAS.map((v) => v[0])], ref = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(KIT, 'referencias', n + '_480x640.png')).toString('base64'), real = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(OUT, `480x640-${n}.png`)).toString('base64');
  fs.writeFileSync(path.join(tmp, 'hoja.html'), `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#2a2a2a;color:#eee;font:13px sans-serif;padding:16px}.g{display:grid;grid-template-columns:repeat(5,480px);gap:12px}img{display:block;width:480px;height:640px}h3{margin:4px 0;font-weight:500}</style><div class="g">${nombres.map((n) => `<div><h3>Kit · ${n}</h3><img src="${ref(n)}"></div>`).join('')}${nombres.map((n) => `<div><h3>Integración real · ${n}</h3><img src="${real(n)}"></div>`).join('')}</div>`);
  await send('Emulation.setDeviceMetricsOverride', { width: 2480, height: 1400, deviceScaleFactor: 1, mobile: false }); await B.goto(`${server.url}/hoja.html`); await foto('comparativa-kit-vs-integracion-480x640');
}
if (B.errors.length) console.error('Errores de página:', B.errors); ws.close(); await B.close(); await server.close(); fs.rmSync(tmp, { recursive: true, force: true }); console.log(`Capturas en ${path.relative(ROOT, OUT)}: ${fs.readdirSync(OUT).length} archivos`); process.exit(0);
