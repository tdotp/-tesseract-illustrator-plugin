#!/usr/bin/env node
// KI-40 — Sonda visual de grietas de rasterizado en las uniones en T, en BANCO (Chrome headless con WebGL, bundle de producto real, motor activo).
// Para cada troquel: vista ortográfica cenital y desde abajo a alta resolución, fondo rojo puro, material blanco sin luz (overrideMaterial), sin líneas
// de arista, rejilla ni etiquetas; cuenta píxeles de fondo DENTRO del material, a más de 1,5 px de cualquier borde (contorno o anillo). Una grieta
// de una unión en T dejaría pasar el fondo a lo largo de la arista colineal. Control: el mismo troquel con los huecos desalineados (sin uniones en T).
// La niebla del visor no se toca: empieza a 1e6 mm (sin efecto a esta escala).
// LÍMITE: rasterizador de Chrome headless (no el de CEP ni el de Dimension); ángulos distintos de 0° no se miden (la máscara analítica es plana).
//   node tests/tools/ki40-grietas.mjs [--salida=docs/fase2/evidencia/dev7/ki40]
import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { abrirBanco } from '../lib/raton-real.mjs'; import { CASOS_EXTRA, SIN_HUECOS, rect, trazo } from '../lib/dev7-casos.mjs'; import { holeCase } from '../lib/fixtures.mjs';
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const SALIDA = path.resolve(ROOT, arg('salida', 'docs/fase2/evidencia/dev7/ki40')); fs.mkdirSync(SALIDA, { recursive: true });
const control = () => { const d = holeCase(false); d.holes = [rect(45, 10, 55, 20), rect(55.05, 11, 65, 19)]; return d; }; // huecos desalineados: sin aristas colineales
const CASOS = { 'huecos-a-0.05-entre-si (uniones en T)': CASOS_EXTRA['huecos-a-0.05-entre-si'].d(), 'control: huecos desalineados (sin uniones en T)': control(), 'caja-botanica real (Illustrator, uniones en T sin huecos)': SIN_HUECOS['caja-botanica real (Illustrator)'].d() };
const SONDA = (lado, vista) => `(() => { const S = __dbg.scene, R = __dbg.renderer, pd = __dbg.panelData, c = __dbg.foldData.center, t = __dbg.thickness; const W = ${lado}, H = ${lado};
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of pd.panels) for (const v of p.vertices) { x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  const m = 2, X0 = x0 - m, X1 = x1 + m, Y0 = y0 - m, Y1 = y1 + m, s = Math.max(X1 - X0, Y1 - Y0); const cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2;
  const cam = new THREE.OrthographicCamera(-s / 2, s / 2, s / 2, -s / 2, 0.01, 1000);
  // la escena está plegada a 0°: foldRoot gira −90° en X ⇒ el punto local (x, y, z) va a (x, z, −y). Cenital: desde +Y mirando −Y; desde abajo: desde −Y.
  const arriba = ${vista === 'arriba'}; cam.position.set(cx - c.x, arriba ? 200 : -200, -(cy - c.y)); cam.up.set(0, 0, -1); cam.lookAt(cx - c.x, 0, -(cy - c.y)); cam.updateProjectionMatrix();
  const ocultos = []; S.traverse((o) => { if ((o.isLineSegments || o.isLine || o.isSprite || o.type === 'GridHelper') && o.visible) { ocultos.push(o); o.visible = false; } });
  const fondo = S.background, mat = S.overrideMaterial; S.background = new THREE.Color(1, 0, 0); S.overrideMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const rt = new THREE.WebGLRenderTarget(W, H); R.setRenderTarget(rt); R.render(S, cam); const px = new Uint8Array(W * H * 4); R.readRenderTargetPixels(rt, 0, 0, W, H, px); R.setRenderTarget(null); rt.dispose();
  S.background = fondo; S.overrideMaterial.dispose(); S.overrideMaterial = mat; ocultos.forEach((o) => { o.visible = true; });
  const dentro = (p, v) => { let k = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) k = !k; } return k; };
  const dSeg = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, u = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0; return Math.hypot(a.x + u * dx - p.x, a.y + u * dy - p.y); };
  const anillos = pd.panels.flatMap((p) => [p.vertices, ...(p.holes || []).map((h) => h.vertices)]); const tam = s / W, margen = 1.5 * tam;
  let material = 0, grietas = 0, rojoFuera = 0; const muestras = [];
  for (let r = 0; r < H; r++) for (let i = 0; i < W; i++) {
    const q = { x: arriba ? cx - s / 2 + (i + 0.5) * tam : cx + s / 2 - (i + 0.5) * tam, y: cy - s / 2 + (r + 0.5) * tam }; // desde abajo la imagen queda reflejada en x
    const mat = pd.panels.some((p) => dentro(q, p.vertices) && !(p.holes || []).some((h) => dentro(q, h.vertices))); const k = (r * W + i) * 4, rojo = px[k] > 200 && px[k + 1] < 60 && px[k + 2] < 60;
    if (!mat) { if (!rojo) rojoFuera++; continue; } let lejos = true; for (const v of anillos) { for (let j = 0; j < v.length && lejos; j++) if (dSeg(q, v[j], v[(j + 1) % v.length]) < margen) lejos = false; if (!lejos) break; } if (!lejos) continue;
    material++; if (rojo) { grietas++; if (muestras.length < 20) muestras.push([+q.x.toFixed(3), +q.y.toFixed(3)]); } }
  return { vista: '${vista}', resolucion: W, mmPorPixel: +tam.toFixed(5), pixelesDeMaterial: material, grietas, muestras }; })()`;

const K = await abrirBanco(), B = K.B; const out = {};
try {
  for (const [n, d] of Object.entries(CASOS)) {
    await K.tamano(601, 799); await K.abrir(); await B.eval(`window.__FIXTURE__ = ${JSON.stringify(d)}; true`); await B.eval(`__tessMotorExperimental.activar('ACTIVAR-EXPERIMENTAL')`); await K.construir(); await K.pausa(400);
    out[n] = []; for (const vista of ['arriba', 'abajo']) for (const lado of [1024, 2048, 4096]) out[n].push(await B.eval(SONDA(lado, vista)));
    console.log(n.padEnd(58), out[n].map((r) => `${r.vista}@${r.resolucion}: ${r.grietas}/${r.pixelesDeMaterial}`).join(' · '));
  }
} finally { await K.cerrar(); }
fs.writeFileSync(path.join(SALIDA, 'ki40-grietas.json'), JSON.stringify(out, null, 1) + '\n'); process.exit(0);
