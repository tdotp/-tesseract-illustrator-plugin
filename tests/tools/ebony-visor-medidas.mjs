#!/usr/bin/env node
// Ebony — Medidas y capturas del visor en BANCO (Chrome headless + puente CEP simulado + troquel real de N0-A). No es CEP.
//   node tests/tools/ebony-visor-medidas.mjs --out <carpeta> [--etiqueta antes|despues]
// Por tamaño, base y ángulo de plegado general: ocupación del visor (proyección de los vértices reales), recorte, píxeles del modelo en blanco puro
// (sin etiquetas), dispersión tonal, posición del suelo respecto al modelo y etiquetas visibles. Capturas del panel con base P0.
import fs from 'node:fs'; import path from 'node:path'; import { abrirBanco } from '../lib/raton-real.mjs'; import { MEDIR } from '../lib/visor-medidas.mjs';
const a = process.argv.slice(2), arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d); const OUT = path.resolve(arg('--out', 'tests/results/ebony-visor')), ET = arg('--etiqueta', 'medida'); fs.mkdirSync(OUT, { recursive: true });
const TAMANOS = [[501, 701], [601, 799]], BASES = [0, 4, 8], ANGULOS = [0, 30, 60, 90, 120, 180, -90], FOTOS = [0, 60, 90, -90];
const K = await abrirBanco(), B = K.B;

const plegar = (g) => B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const base = (i) => B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '${i}'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
const R = { etiqueta: ET, version: null, fecha: new Date().toISOString(), medidas: [] };
for (const [w, h] of TAMANOS) {
  await K.tamano(w, h); await K.abrir(); await K.construir(); if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); R.version = await B.eval(`document.title`);
  for (const b of BASES) { await base(b); await K.pausa(900); if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close');
    for (const g of ANGULOS) { await plegar(g); await K.pausa(900); const m = await B.eval(MEDIR); R.medidas.push({ tam: `${w}x${h}`, base: b, angulo: g, ...m });
      if (b === 0 && FOTOS.includes(g)) { const r = await K.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, `${ET}-${w}x${h}-${g}.png`), Buffer.from(r.result.data, 'base64')); } } }
}
R.erroresPagina = B.errors; fs.writeFileSync(path.join(OUT, `${ET}-medidas.json`), JSON.stringify(R, null, 1) + '\n'); await K.cerrar();
const M = R.medidas; const pct = (f) => Math.round(100 * M.filter(f).length / M.length);
console.log(JSON.stringify({ etiqueta: ET, casos: M.length, ocupacionEnRango: pct((m) => m.ocupacion.lado >= 0.55 && m.ocupacion.lado <= 0.85), sinRecorte: pct((m) => !m.recorte), libreDeHerramientas: pct((m) => !m.bajoHerramientas), blancoPuroMenor10: pct((m) => m.luz.blancoPuroPct !== null && m.luz.blancoPuroPct < 10), sueloBajoModelo: pct((m) => m.sueloMenosMinY !== null && m.sueloMenosMinY <= 0.5), etiquetasOcultas: pct((m) => m.etiquetas === 0), dispersionTonal24: pct((m) => m.angulo % 180 === 0 || (m.luz.p90 - m.luz.p10) >= 24), errores: R.erroresPagina.length }));
process.exit(0);
