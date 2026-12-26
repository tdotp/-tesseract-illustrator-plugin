#!/usr/bin/env node
// Ebony dev.6 — Comparativa de comportamiento antes/después en BANCO (Chrome headless + puente CEP simulado + troquel real de N0-A), con ratón real.
// Mismos escenarios sobre el bundle del árbol de trabajo: Shift+clic, material con pose y cámara manual, espesor con base distinta y plegado parcial,
// sincronía entre el plegado general y el individual, aviso de base y mensajes sobre las herramientas del visor (KI-39). Solo mide; no afirma nada.
//   node tests/tools/ebony-dev6-comparativa.mjs --salida=<archivo.json> [--capturas=<carpeta>]
import fs from 'node:fs'; import path from 'node:path'; import { abrirBanco } from '../lib/raton-real.mjs'; import { VERSION_PRODUCTO } from '../../tools/build/build-experimental.mjs';

const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const K = await abrirBanco(), B = K.B, R = { version: null, escenarios: {} };
const ESTADO = `(() => { const o = __dbg.orbit, s = o.spherical, c = __dbg.camera.position, tab = document.querySelector('.tooltab.active'), sel = document.querySelector('#fold-panel .fold-row-selected input[type=number]');
  return { angulos: __dbg.angles.slice(), base: __dbg.baseIndex, seleccion: __dbg.selectedEdge, material: __dbg.preset, espesor: __dbg.thickness, arbol: __dbg.tree.map((e) => e.parent + '>' + e.child).join(','),
    orbita: [s.radius, s.theta, s.phi, o.target.x, o.target.y, o.target.z], camara: [c.x, c.y, c.z], zoom: __dbg.camera.zoom, pestana: tab && tab.dataset.tab,
    general: T.$('fold-all').value, generalTexto: T.$('fold-all-value').textContent, seleccionado: sel ? sel.value : null, mensaje: T.$('global-message').hidden ? null : T.$('global-message-text').textContent }; })()`;
const estado = () => B.eval(ESTADO);
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
const en3D = async () => { await K.tamano(601, 799); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400); };
const plegar = (g) => B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const visor = () => B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`);
async function shiftClic() { const [L, T0, W, H] = await visor(), b0 = await B.eval('__dbg.baseIndex'); for (let j = 3; j < 8; j++) for (let i = 2; i < 10; i++) { await K.pulsar(L + W * i / 11, T0 + H * j / 10, { modifiers: 8 }); if ((await B.eval('__dbg.baseIndex')) !== b0) return true; } return false; }
async function manual() { const [L, T0, W, H] = await visor(); await K.arrastrar(L + W * 0.5, T0 + H * 0.55, L + W * 0.62, T0 + H * 0.6); await K.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: L + W / 2, y: T0 + H / 2, deltaX: 0, deltaY: 240 }); await K.pausa(200); }
const DIR = arg('capturas'); const foto = async (n) => { if (!DIR) return; fs.mkdirSync(DIR, { recursive: true }); const r = await K.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(DIR, n + '.png'), Buffer.from(r.result.data, 'base64')); };
const tapan = () => B.eval(`(() => { const out = {}; for (const id of ['fit-view', 'labels-toggle', 'gesture-help-trigger']) { const e = T.$(id), x = e.getBoundingClientRect(), h = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); out[id] = h && (h === e || e.contains(h)) ? 'propio' : (h ? (h.closest('[id]') || h).id || h.className : null); } return out; })()`);

try {
  await en3D(); R.version = VERSION_PRODUCTO;

  // 1. Shift+clic desde la pestaña Plegado
  { const a = await estado(); const ok = await shiftClic(); await K.pausa(150); const d = await estado(); R.escenarios.shiftClic = { cambioBase: ok, pestanaAntes: a.pestana, pestanaDespues: d.pestana, mensaje: d.mensaje }; }

  // 2. Material con plegado a 60°, pliegue seleccionado y cámara orbitada con zoom
  { await en3D(); await plegar(60); await K.pausa(800); await B.eval(`(() => { const r = document.querySelectorAll('#fold-panel details.all-creases > div:last-child > div')[3]; r.click(); return true; })()`); await manual(); await K.pausa(300);
    const a = await estado(); await K.clic('#tab-btn-material'); await K.clic('[data-material=kraft]'); await K.pausa(900); const d = await estado(); await foto('material-tras-kraft'); R.escenarios.material = { antes: a, despues: d }; await sinMensaje(); }

  // 3. Espesor con base P4, plegado general 45° y el pliegue seleccionado a 20°, cámara orbitada
  { await en3D(); await B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '4'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(700); await sinMensaje();
    await plegar(45); await K.pausa(300); await B.eval(`(() => { const n = document.querySelector('#fold-panel .fold-row-selected input[type=number]'); n.value = '20'; n.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await manual(); await K.pausa(300);
    const a = await estado(); await K.clic('#tab-btn-material'); await B.eval(`(() => { const c = T.$('thickness-visible'); c.value = '1,5'; c.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(900); const d = await estado(); await foto('espesor-tras-1-5'); R.escenarios.espesor = { antes: a, despues: d }; await sinMensaje(); }

  // 4. Sincronía del plegado general y el individual
  { await en3D(); await plegar(60); await K.pausa(200); const a = await estado(); await B.eval(`(() => { const n = document.querySelector('#fold-panel .fold-row-selected input[type=number]'); n.value = '10'; n.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(200);
    const b = await estado(); await foto('sincronia-pliegue-a-10'); await plegar(30); await K.pausa(200); const c = await estado(); R.escenarios.sincronia = { general60: a, individual10: b, general30: c }; }

  // 5. Cambio de base por la lista y aviso; mensajes sobre las herramientas del visor
  { await en3D(); await B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '2'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`); await K.pausa(150);
    R.escenarios.base = { mensaje: (await estado()).mensaje, herramientas: await tapan() }; await sinMensaje(); await K.clic('#tab-btn-material'); await K.clic('[data-material=gray]'); await K.pausa(200); R.escenarios.mensajeMaterial = { mensaje: (await estado()).mensaje, herramientas: await tapan() }; await foto('mensaje-y-herramientas'); }

  R.erroresConsola = B.errors;
} finally { await K.cerrar(); }
const out = arg('salida'); if (out) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(R, null, 1) + '\n'); }
console.log(JSON.stringify(R, (k, v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v)));
process.exit(0);
