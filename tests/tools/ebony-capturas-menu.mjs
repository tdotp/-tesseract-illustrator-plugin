#!/usr/bin/env node
// Ebony A2 — Capturas del menú y del mensaje global con ratón real.  node tests/tools/ebony-capturas-menu.mjs --out docs/ui/evidencia/a2-menu
// Chrome headless + puente CEP simulado + troquel real extraído en Illustrator. No es CEP 12 ni Chromium 99 auténtico. No instala nada.
import fs from 'node:fs'; import path from 'node:path'; import { abrirBanco } from '../lib/raton-real.mjs';
const a = process.argv.slice(2), OUT = path.resolve(a.includes('--out') ? a[a.indexOf('--out') + 1] : 'docs/ui/evidencia/a2-menu'); fs.mkdirSync(OUT, { recursive: true });
const K = await abrirBanco(), B = K.B;
const foto = async (n) => { await K.pausa(150); const r = await K.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(r.result.data, 'base64')); };
for (const [w, h] of [[501, 700], [601, 799]]) {
  const t = `${w}x${h}`; await K.tamano(w, h);
  await K.abrir(); await K.clic('#app-menu-trigger'); await foto(`${t}-1-menu-importacion`);
  await K.abrir(); await K.construir(); await K.clic('#global-message-close'); await K.clic('#app-menu-trigger'); await foto(`${t}-2-menu-3d`); await K.clic('#app-menu-trigger');
  await B.eval(`T.$('status-area').textContent = 'OK_FROM_ILLUSTRATOR'; T.sleep(60)`); await K.clic('#app-menu-trigger'); await foto(`${t}-3-menu-con-mensaje`);
  await K.clic('#global-message-close'); // sin captura: el menú abierto tras cerrar el mensaje es idéntico, píxel a píxel, a la captura 2
  await K.clic('#menu-diagnostics'); await foto(`${t}-5-diagnostico-desde-menu`);
  await B.eval(`window.__arteFalla = true; T.$('refresh-art-btn').click(); T.sleep(150)`); await K.clic('#app-menu-trigger'); await foto(`${t}-6-menu-con-error`);
}
if (B.errors.length) console.error('Errores de página:', B.errors); await K.cerrar(); console.log(`Capturas en ${path.relative(process.cwd(), OUT)}: ${fs.readdirSync(OUT).length} archivos`); process.exit(0);
