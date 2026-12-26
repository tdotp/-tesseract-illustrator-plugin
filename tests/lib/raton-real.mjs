// Banco de carcasa con entrada de ratón real: Input.dispatchMouseEvent atraviesa el hit-test del navegador, a diferencia de `.click()`, que llega al nodo aunque otra capa lo tape.
// Chrome headless con el puente CEP simulado. LÍMITE: no es CEP 12; el orden de capas y el hit-test sí son del motor de Chromium.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { ROOT } from './fixtures.mjs'; import { serveDir, launchChrome } from '../browser/cdp.mjs'; import { PAGE_HELPERS } from '../browser/harness.mjs'; import { construirExperimental } from '../../tools/build/build-experimental.mjs';

const FIX = 'tests/fixtures/illustrator-real/ill-real-caja-botanica.dieline.json';
const PUENTE = `(() => { const orig = window.__adobe_cep__.evalScript; window.__conexiones = 0; window.__arteFalla = false; window.__adobe_cep__.evalScript = (s, cb) => {
  const doc = '{"name":"caja.ai","path":"/A/caja.ai","documentID":"x"}', env = s.indexOf('__tessDocIdentity') > -1, r = (inner) => setTimeout(() => cb(env ? '{"tessDoc":' + doc + ',"r":' + inner + '}' : inner), 0);
  if (s.indexOf('OK_FROM_ILLUSTRATOR') > -1) { window.__conexiones++; return orig(s, cb); }
  if (s.indexOf('tesseract_art') > -1) return r(window.__arteFalla ? JSON.stringify({ error: 'No se pudo exportar el artwork frontal (Front). Illustrator no creó el archivo PNG. Verifique la carpeta temporal y vuelva a intentarlo.', usuario: true }) : JSON.stringify({ ok: true, mode: 'none', front: null, back: null, available: { artboards: [], layers: [] } }));
  if (s.indexOf('return "{}"') > -1) return r('{}'); return r(JSON.stringify(window.__FIXTURE__)); };
  window.__urls = []; window.cep = { util: { openURLInDefaultBrowser: (u) => window.__urls.push(u) } };
  window.__eventos = []; for (const t of ['pointerdown', 'click']) document.addEventListener(t, (e) => window.__eventos.push(t + ':' + ((e.target.closest && e.target.closest('[id]')) || { id: '?' }).id), true); })()`;

export async function abrirBanco() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-raton-')); await construirExperimental({ out: path.join(dir, '_exp') });
  execFileSync('python3', [ROOT + '/tools/baseline/setup_harness.py', path.join(dir, '_exp'), path.join(ROOT, FIX), path.join(dir, 'exp')], { stdio: 'pipe' });
  const server = await serveDir(dir), B = await launchChrome({ width: 1500, height: 1000 }), ts = await (await fetch(`http://127.0.0.1:${B.port}/json`)).json();
  const ws = new WebSocket(ts.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let id = 0; const pend = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const pausa = (ms = 80) => B.eval(`new Promise((r) => setTimeout(r, ${ms}))`);
  const centro = async (sel) => { const r = await B.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const x = e.getBoundingClientRect(); return x.width && x.height ? [x.left + x.width / 2, x.top + x.height / 2] : null; })()`); if (!r) throw new Error('sin rectángulo: ' + sel); return r; };
  const pulsar = async (x, y, extra = {}) => { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y }); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1, ...extra }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1, ...extra }); await pausa(); };
  const banco = {
    B, send, pausa, centro, pulsar,
    tamano: async (w, h) => { await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await pausa(120); },
    abrir: async () => { await B.goto(`${server.url}/exp/index.html`); await pausa(150); await B.eval(PAGE_HELPERS); await B.eval(PUENTE); },
    clic: async (sel) => { const [x, y] = await centro(sel); await pulsar(x, y); },
    // Modelo construido por la vía real, con el ratón.
    extraer: async () => { await banco.clic('#extract-btn'); await pausa(200); },
    construir: async () => { await banco.extraer(); await banco.clic('#continue-3d-btn'); await pausa(700); },
    arrastrar: async (x0, y0, x1, y1) => { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0, y: y0 }); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x0, y: y0, button: 'left', buttons: 1, clickCount: 1 }); for (let i = 1; i <= 6; i++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0 + (x1 - x0) * i / 6, y: y0 + (y1 - y0) * i / 6, button: 'left', buttons: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x1, y: y1, button: 'left', buttons: 0, clickCount: 1 }); await pausa(); },
    // Qué elemento recibiría de verdad un clic en el centro de `sel`.
    bajoPuntero: (sel) => B.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}), x = e.getBoundingClientRect(), h = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); return h && (h === e || e.contains(h)) ? 'propio' : (h ? (h.id || h.className || h.tagName) : null); })()`),
    // Pose, cámara y sección: lo que cerrar el menú o el mensaje no debe tocar.
    pose: () => B.eval(`(() => { const o = __dbg.orbit, s = o.spherical, c = __dbg.camera.position; return JSON.stringify({ orbita: [s.theta, s.phi, s.radius, o.target.x, o.target.y, o.target.z], camara: [c.x, c.y, c.z], plegado: T.$('fold-all').value, seccion: document.querySelector('.tooltab.active').dataset.tab, base: T.$('fold-meta').textContent }); })()`),
    cerrar: async () => { try { ws.close(); } catch {} await B.close(); await server.close(); fs.rmSync(dir, { recursive: true, force: true }); },
  };
  return banco;
}
