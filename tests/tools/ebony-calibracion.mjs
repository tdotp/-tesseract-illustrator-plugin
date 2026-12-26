#!/usr/bin/env node
// Ebony dev.4 — Calibración menor en BANCO: color de Blanco, Kraft y Gris, contraste de la rejilla cerca y lejos, y etiquetas.
//   node tests/tools/ebony-calibracion.mjs --out <carpeta> --etiqueta antes|despues
// Chrome headless + puente CEP simulado + troquel real de N0-A, escala 1,25. No es CEP. Capturas a resolución original y medidas en JSON.
import fs from 'node:fs'; import path from 'node:path'; import { abrirBanco } from '../lib/raton-real.mjs'; import { COLOR } from '../lib/visor-color.mjs';
const a = process.argv.slice(2), arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d); const OUT = path.resolve(arg('--out', 'tests/results/ebony-calibracion')), ET = arg('--etiqueta', 'medida'); fs.mkdirSync(OUT, { recursive: true });
const K = await abrirBanco(), B = K.B, R = { etiqueta: ET, medidas: [] };
const tamano = async (w, h) => { await K.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1.25, mobile: false }); await K.pausa(150); };
const foto = async (n) => { await K.pausa(250); const r = await K.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, `${ET}-${n}.png`), Buffer.from(r.result.data, 'base64')); };
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
const plegar = async (g) => { await B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`); await K.pausa(1000); };
for (const [w, h] of [[601, 799], [501, 701]]) {
  await tamano(w, h); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400);
  for (const m of ['white', 'kraft', 'gray']) { await K.clic('#tab-btn-material'); await K.clic(`[data-material=${m}]`); await K.pausa(700); await sinMensaje();
    for (const g of [60, 90]) { await plegar(g); R.medidas.push({ tam: `${w}x${h}`, material: m, angulo: g, ...(await B.eval(COLOR)) }); if (w === 601 || m === 'white') await foto(`${w}x${h}-${m}-${g}`); } }
  await K.clic('[data-material=white]'); await K.pausa(700); await sinMensaje(); await K.clic('#tab-btn-creases'); await plegar(60); await K.clic('#labels-toggle'); await K.pausa(150);
  R.medidas.push({ tam: `${w}x${h}`, etiquetas: await B.eval(`(() => { const r = []; __dbg.scene.traverse((o) => { if (o.isSprite && o.visible) r.push([+o.scale.x.toFixed(2), +o.scale.y.toFixed(2)]); }); return { visibles: r.length, escala: r[0] }; })()`) });
  await foto(`${w}x${h}-etiquetas-60`); await K.clic('#labels-toggle');
}
R.errores = B.errors; fs.writeFileSync(path.join(OUT, `${ET}-calibracion.json`), JSON.stringify(R, null, 1) + '\n'); await K.cerrar();
for (const m of R.medidas) console.log(m.tam, m.material || 'etiquetas', m.angulo || '', JSON.stringify(m.modelo || m.etiquetas), m.rejillaCerca ? `rejilla cerca ${m.rejillaCerca.contraste}/${m.rejillaCerca.lineasPct}% lejos ${m.rejillaLejos.contraste}/${m.rejillaLejos.lineasPct}%` : '');
console.log('errores', R.errores.length); process.exit(0);
