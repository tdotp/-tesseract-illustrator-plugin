#!/usr/bin/env node
// Ebony dev.4 — Capturas de BANCO de los tres materiales plegados a 60° y 90°, a la escala de CEP (1,25), en los tamaños alcanzables.
//   node tests/tools/ebony-capturas-materiales.mjs --out <carpeta>
// Chrome headless + puente CEP simulado + troquel real de N0-A. No es CEP. Ratón real para los controles; el ángulo se fija en el control real del plegado general.
import fs from 'node:fs'; import path from 'node:path'; import { abrirBanco } from '../lib/raton-real.mjs';
const a = process.argv.slice(2), OUT = path.resolve(a.includes('--out') ? a[a.indexOf('--out') + 1] : 'tests/results/ebony-materiales'); fs.mkdirSync(OUT, { recursive: true });
const K = await abrirBanco(), B = K.B; const ESCALA = 1.25;
const tamano = async (w, h) => { await K.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: ESCALA, mobile: false }); await K.pausa(150); };
const foto = async (n) => { await K.pausa(250); const r = await K.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(r.result.data, 'base64')); };
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
const plegar = async (g) => { await B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`); await K.pausa(1000); };
for (const [w, h] of [[501, 701], [601, 799]]) {
  await tamano(w, h); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400);
  for (const m of ['white', 'kraft', 'gray']) {
    await K.clic('#tab-btn-material'); await K.clic(`[data-material=${m}]`); await K.pausa(700); await sinMensaje();
    for (const g of [60, 90]) { await plegar(g); await foto(`${w}x${h}-${m}-${g}`); }
  }
  await K.clic('[data-material=white]'); await K.pausa(700); await sinMensaje(); await K.clic('#tab-btn-creases'); await plegar(60); await K.clic('#labels-toggle'); await foto(`${w}x${h}-white-60-etiquetas`); await K.clic('#labels-toggle');
}
if (B.errors.length) console.error('Errores de página:', B.errors); await K.cerrar(); console.log(`Capturas en ${path.relative(process.cwd(), OUT)}: ${fs.readdirSync(OUT).length} archivos, escala ${ESCALA}`); process.exit(0);
