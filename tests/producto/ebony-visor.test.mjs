// Ebony dev.4 — Visor e inspector en BANCO (Chrome headless + puente CEP simulado + troquel real de N0-A), con ratón real. No es CEP 12 ni Chromium 99.
// Encuadre adaptativo, iluminación, suelo, etiquetas, cámara del usuario, jerarquía del plegado y GLB sin cambios.
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { ROOT } from '../lib/fixtures.mjs'; import { abrirBanco } from '../lib/raton-real.mjs'; import { MEDIR } from '../lib/visor-medidas.mjs'; import { ETIQUETAS } from '../lib/visor-etiquetas.mjs';

const TAMANOS = [[501, 701], [601, 799]], BASES = [0, 4, 8], ANGULOS = [0, 30, 60, 90, 120, 180, -90];
let K, B;
const plegar = (g) => B.eval(`(() => { const b = T.$('fold-all'); b.value = '${g}'; b.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const base = (i) => B.eval(`(() => { const s = document.querySelector('#fold-panel select'); s.value = '${i}'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
const medir = () => B.eval(MEDIR);
const orbita = () => B.eval(`(() => { const o = __dbg.orbit, s = o.spherical; return [s.radius, s.theta, s.phi, o.target.x, o.target.y, o.target.z]; })()`);
const sinMensaje = async () => { if (!(await B.eval(`T.$('global-message').hidden`))) await K.clic('#global-message-close'); };
const en3D = async (w = 601, h = 799) => { await K.tamano(w, h); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400); };
const visibles = () => B.eval(`(() => { let n = 0; __dbg.scene.traverse((o) => { if (o.isSprite && o.visible) n++; }); return n; })()`);
const enRango = (m, c) => { assert.ok(m.ocupacion.lado >= 0.55 && m.ocupacion.lado <= 0.85, `${c}: ocupación ${m.ocupacion.lado}`); assert.equal(m.recorte, false, `${c}: recorte ${m.ndc}`); assert.equal(m.bajoHerramientas, false, `${c}: bajo las herramientas`); };

before(async () => { K = await abrirBanco(); B = K.B; }); after(async () => { await K?.cerrar(); process.exit(process.exitCode ?? 0); });

test('encuadre, luz y suelo: 7 ángulos × 3 bases × 2 tamaños dentro del 55–85 %, sin recortes, sin blanco puro y con el suelo bajo el modelo', async () => {
  for (const [w, h] of TAMANOS) {
    await en3D(w, h);
    for (const b of BASES) { await base(b); await K.pausa(700); await sinMensaje();
      for (const g of ANGULOS) { await plegar(g); await K.pausa(800); const m = await medir(), c = `${w}x${h} base P${b} ${g}°`; enRango(m, c);
        assert.ok(m.luz.blancoPuroPct < 10, `${c}: blanco puro ${m.luz.blancoPuroPct} %`); if (g % 180 !== 0) assert.ok(m.luz.p90 - m.luz.p10 >= 24, `${c}: dispersión tonal ${m.luz.p10}–${m.luz.p90}`);
        assert.ok(m.sueloMenosMinY <= 0.5 && m.sueloMenosMinY >= -2, `${c}: suelo ${m.sueloMenosMinY} mm respecto al punto más bajo`); } }
  }
  assert.deepEqual(B.errors, []);
});

test('sin saltos al arrastrar el plegado general con el ratón: el modelo no sale del visor y la cámara cambia de forma gradual', async () => {
  await en3D(501, 701); await B.eval(`(() => { window.__muestras = []; const f = () => { const o = __dbg.orbit; if (o) window.__muestras.push(o.spherical.radius); window.__muestreo = requestAnimationFrame(f); }; f(); return true; })()`);
  const r = await B.eval(`(() => { const x = T.$('fold-all').getBoundingClientRect(); return [x.left, x.width, x.top + x.height / 2]; })()`);
  await K.arrastrar(r[0] + r[1] * 0.5, r[2], r[0] + r[1] * 0.99, r[2]); await K.pausa(900);
  const m = await B.eval(`(() => { cancelAnimationFrame(window.__muestreo); const s = window.__muestras; let peor = 0; for (let i = 1; i < s.length; i++) peor = Math.max(peor, Math.abs(s[i] - s[i - 1]) / s[i - 1]); return { n: s.length, peor }; })()`);
  assert.ok(m.n > 10, 'muestras'); assert.ok(m.peor <= 0.25, `salto relativo por fotograma ${m.peor}`); enRango(await medir(), 'tras arrastrar');
});

test('cámara del usuario: tras orbitar o hacer zoom el plegado no la mueve; «Encuadrar» recupera el automático conservando la orientación', async () => {
  await en3D(601, 799); const [L, T0, W, H] = await B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`);
  await K.arrastrar(L + W * 0.5, T0 + H * 0.55, L + W * 0.62, T0 + H * 0.6); const o1 = await orbita(); await plegar(90); await K.pausa(800); assert.deepEqual(await orbita(), o1, 'tras orbitar, plegar no mueve la cámara');
  await K.clic('#fit-view'); await K.pausa(300); const o2 = await orbita(); assert.deepEqual([o2[1], o2[2]].map((x) => +x.toFixed(6)), [o1[1], o1[2]].map((x) => +x.toFixed(6)), 'misma orientación'); enRango(await medir(), 'tras encuadrar');
  await plegar(30); await K.pausa(800); enRango(await medir(), 'automático de nuevo');
  await K.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: L + W / 2, y: T0 + H / 2, deltaX: 0, deltaY: 240 }); await K.pausa(200); const o3 = await orbita(); await plegar(60); await K.pausa(800); assert.deepEqual(await orbita(), o3, 'tras el zoom, plegar no mueve la cámara');
  await K.arrastrar(L + W * 0.4, T0 + H * 0.5, L + W * 0.5, T0 + H * 0.4); assert.notDeepEqual(await orbita(), o3, 'la órbita sigue respondiendo');
  await K.clic('#fit-view'); await K.pausa(300); enRango(await medir(), 'encuadrar otra vez'); assert.deepEqual(B.errors, []);
});

test('material, pestaña y tamaño: el material conserva la orientación y reencuadra; la pestaña no toca la cámara; el tamaño reencuadra', async () => {
  await en3D(601, 799); await plegar(60); await K.pausa(800); const [L, T0, W, H] = await B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`);
  await K.arrastrar(L + W * 0.5, T0 + H * 0.5, L + W * 0.58, T0 + H * 0.5); const o1 = await orbita();
  await K.clic('#tab-btn-material'); assert.deepEqual(await orbita(), o1, 'cambiar de pestaña no toca la cámara'); await K.clic('[data-material=kraft]'); await K.pausa(900); await sinMensaje();
  const o2 = await orbita(); assert.deepEqual([o2[1], o2[2]].map((x) => +x.toFixed(6)), [o1[1], o1[2]].map((x) => +x.toFixed(6)), 'el cambio de material conserva la orientación'); enRango(await medir(), 'tras el material');
  await K.clic('#tab-btn-artwork'); assert.deepEqual(await orbita(), o2, 'pestaña'); await K.tamano(501, 701); await K.pausa(900); enRango(await medir(), 'tras redimensionar');
  await K.clic('#tab-btn-material'); await K.clic('[data-material=white]'); await K.pausa(600);
});

test('etiquetas: ocultas por defecto; el interruptor las muestra y oculta; la base elegida se ve 2 s; no bloquean la selección', async () => {
  await en3D(601, 799); assert.equal(await visibles(), 0, 'ocultas por defecto'); assert.equal(await B.eval(`T.$('labels-toggle').getAttribute('aria-pressed')`), 'false');
  const total = await B.eval(`__dbg.scene.children.length && (() => { let n = 0; __dbg.scene.traverse((o) => { if (o.isSprite) n++; }); return n; })()`); assert.ok(total > 0);
  await K.clic('#labels-toggle'); assert.equal(await B.eval(`T.$('labels-toggle').getAttribute('aria-pressed')`), 'true'); await K.pausa(80); assert.equal(await visibles(), total, 'todas visibles');
  const [L, T0, W, H] = await B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`); let base0 = await B.eval('__dbg.baseIndex'), ok = false;
  for (let j = 3; j < 8 && !ok; j++) for (let i = 2; i < 10 && !ok; i++) { await K.pulsar(L + W * i / 11, T0 + H * j / 10, { modifiers: 8 }); ok = (await B.eval('__dbg.baseIndex')) !== base0; }
  assert.ok(ok, 'Shift+clic cambia la base con todas las etiquetas visibles'); await sinMensaje(); // el aviso de base tapa la fila de herramientas mientras se ve (observación previa a dev.4)
  await K.clic('#labels-toggle'); await K.pausa(80); assert.equal(await visibles(), 1, 'interruptor apagado: solo queda la base recién elegida'); await K.pausa(2200); assert.equal(await visibles(), 0, 'interruptor apagado');
  base0 = await B.eval('__dbg.baseIndex'); ok = false; for (let j = 3; j < 8 && !ok; j++) for (let i = 2; i < 10 && !ok; i++) { await K.pulsar(L + W * i / 11, T0 + H * j / 10, { modifiers: 8 }); ok = (await B.eval('__dbg.baseIndex')) !== base0; }
  assert.ok(ok, 'Shift+clic sin etiquetas'); await K.pausa(150); assert.equal(await visibles(), 1, 'se ve solo la etiqueta de la base elegida'); await K.pausa(2200); assert.equal(await visibles(), 0, 'y se oculta a los 2 s');
  let pliegue = false; const e0 = await B.eval('__dbg.selectedEdge'); for (let j = 3; j < 8 && !pliegue; j++) for (let i = 2; i < 10 && !pliegue; i++) { await K.pulsar(L + W * i / 11, T0 + H * j / 10, { modifiers: 1 }); pliegue = /Crease C\d+/.test(await B.eval(`T.$('status-area').textContent`)); }
  assert.ok(pliegue, `Alt+clic selecciona un pliegue (antes C${e0})`); assert.equal(await B.eval(`T.$('log-area').textContent.split('\\n').filter((l) => /Pick error/.test(l)).length`), 0); assert.deepEqual(B.errors, []);
});

test('GLB: la composición del visor no cambia los GLB de referencia (sombra plano y 60°), con etiquetas, suelo y cámara cualesquiera', async () => {
  const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'); const ref = (f) => sha(fs.readFileSync(path.join(ROOT, 'docs/release/evidencia/maduracion/glb', f)));
  await en3D(601, 799); await B.eval(`window.captureGLB = async () => { window.__glb = null; window.cep = { fs: { writeFile: (p, b) => { window.__glb = b; return { err: 0 }; } }, encoding: { Base64: 'Base64' } };
    const prev = window.__adobe_cep__.evalScript; window.__adobe_cep__.evalScript = (s, cb) => (s.indexOf('saveDialog') > -1 ? setTimeout(() => cb('/tmp/x.glb'), 0) : prev(s, cb)); T.$('export-glb-btn').click();
    for (let i = 0; i < 400 && !window.__glb; i++) await T.sleep(50); window.__adobe_cep__.evalScript = prev; return window.__glb; }; true`);
  const glb = async () => Buffer.from(await B.eval('captureGLB()'), 'base64');
  assert.equal(sha(await glb()), ref('glb-sombraPlano.glb'), 'sombra plano'); await K.clic('#labels-toggle'); await B.eval('T.setAll(60)'); await K.pausa(800);
  const [L, T0, W, H] = await B.eval(`(() => { const x = T.$('three-viewport').getBoundingClientRect(); return [x.left, x.top, x.width, x.height]; })()`); await K.arrastrar(L + W * 0.5, T0 + H * 0.5, L + W * 0.7, T0 + H * 0.6);
  assert.equal(sha(await glb()), ref('glb-sombra60.glb'), 'sombra 60° con etiquetas y cámara movida'); await K.clic('#labels-toggle');
});

test('inspector: crimson solo en el plegado general; pliegue individual neutro con rótulo y valor; 0° sin relleno; sin scrolls anidados; todo alcanzable', async () => {
  for (const [w, h] of [[501, 701], [601, 799]]) {
    await en3D(w, h); await plegar(0); await K.pausa(200);
    const s = await B.eval(`(() => { const g = T.$('fold-all'), sel = document.querySelector('#fold-panel .fold-row-selected input[type=range]'), cs = (e) => getComputedStyle(e); const tk = (n) => cs(document.documentElement).getPropertyValue(n).trim(); return { general: cs(g).getPropertyValue('--slider-fill').trim() === tk('--color-crimson'), individual: cs(sel).getPropertyValue('--slider-fill').trim() === tk('--text-secondary'), relleno0: g.style.getPropertyValue('--fill-size'), rotulo: T.$('fold-bar').querySelector('label').textContent, caption: (document.querySelector('#fold-panel .fold-selected-caption') || {}).textContent, valor: document.querySelector('#fold-panel .fold-row-selected input[type=number]').value, etiqueta: document.querySelector('.fold-selected-label').textContent }; })()`);
    assert.equal(s.general, true, 'general en crimson'); assert.equal(s.individual, true, 'individual neutro'); assert.equal(s.relleno0, '0%', '0° sin relleno'); assert.equal(s.rotulo, 'Plegado general'); assert.equal(s.caption, 'Pliegue seleccionado'); assert.equal(s.valor, '0'); assert.match(s.etiqueta, /^Pliegue C\d+ · P\d+ → P\d+ · /);
    await plegar(60); await K.pausa(100); assert.equal(await B.eval(`T.$('fold-all').style.getPropertyValue('--fill-start')`), '50%', 'a 60° el relleno parte de 0°');
    await B.eval(`document.querySelector('#fold-panel details.all-creases > summary').scrollIntoView({ block: 'nearest' }); true`); await K.clic('#fold-panel details.all-creases > summary'); await K.pausa(150);
    for (const t of ['creases', 'material', 'artwork', 'debug']) { await K.clic(`#tab-btn-${t}`); if (t === 'debug') await B.eval(`document.getElementById('debug-details').open = true; true`);
      const r = await B.eval(`(() => { const insp = T.$('inspector-scroll'), p = document.querySelector('.tabpanel.active'); const anidados = [...p.querySelectorAll('*')].filter((e) => e.tagName !== 'TEXTAREA' && /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 1).map((e) => e.id || e.className);
        const fuera = []; for (const e of [...p.querySelectorAll('button, input, select, summary, a')].filter((x) => x.offsetParent !== null)) { e.scrollIntoView({ block: 'nearest' }); const a = insp.getBoundingClientRect(), x = e.getBoundingClientRect(), hit = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); if (!(x.top >= a.top - 1 && x.bottom <= a.bottom + 1 && hit && (hit === e || e.contains(hit) || hit.contains(e)))) fuera.push(e.id || e.getAttribute('aria-label') || e.tagName); } insp.scrollTop = 0; return { anidados, fuera }; })()`);
      assert.deepEqual(r, { anidados: [], fuera: [] }, `${w}x${h} ${t}`); }
  }
  assert.deepEqual(B.errors, []);
});

test('dev.5 · materiales: Blanco, Kraft y Gris dentro de los criterios; luz cálida solo con Kraft; sin blanco puro', async () => {
  for (const [w, h] of TAMANOS) { await en3D(w, h);
    for (const m of ['white', 'kraft', 'gray', 'white']) { await K.clic('#tab-btn-material'); await K.clic(`[data-material=${m}]`); await K.pausa(700); await sinMensaje();
      const luz = await B.eval(`(() => { const d = __dbg.scene.children.find((o) => o.isDirectionalLight), hh = __dbg.scene.children.find((o) => o.isHemisphereLight); return ['#' + d.color.getHexString(), '#' + hh.color.getHexString()]; })()`);
      assert.deepEqual(luz, m === 'kraft' ? ['#ffe6c7', '#fff8f0'] : ['#ffffff', '#ffffff'], `${w}x${h} ${m}: color de luz`);
      for (const g of [60, 90]) { await plegar(g); await K.pausa(800); const x = await medir(), c = `${w}x${h} ${m} ${g}°`; enRango(x, c); assert.ok(x.luz.blancoPuroPct < 10, `${c}: blanco puro ${x.luz.blancoPuroPct}`); } }
  }
  assert.equal(await B.eval('__dbg.preset'), 'white'); assert.deepEqual(B.errors, []);
});

test('dev.5 · etiquetas legibles sin ampliar: cuerpo de 10 px CSS a cualquier distancia en 501×701 y 601×799 a escala 1,25; la base sigue diferenciada', async () => {
  for (const [w, h] of TAMANOS) { await K.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1.25, mobile: false }); await K.pausa(150); await K.abrir(); await K.construir(); await sinMensaje(); await K.pausa(400); await K.clic('#labels-toggle');
    for (const g of [0, 60, 90, -90]) { await plegar(g); await K.pausa(800); const r = await B.eval(ETIQUETAS); assert.equal(r.n, 11, `${w}x${h} ${g}°: 11 etiquetas`); assert.ok(r.minimo.cuerpoCss >= 9.5 && r.todas.every((e) => e.cuerpoCss <= 10.5), `${w}x${h} ${g}°: cuerpo ${r.minimo.cuerpoCss}–${r.todas[r.n - 1].cuerpoCss} px`); assert.ok(r.minimo.cuerpoFisico >= 11.5, 'físico'); }
    const base = await B.eval(`(() => { const s = __dbg.scene, b = __dbg.baseIndex; let o = null; s.traverse((x) => { if (x.isSprite && x.userData && x.userData.panelIndex === b) o = x; }); const c = o.material.map.image.getContext('2d').getImageData(o.material.map.image.width / 2 - 20, o.material.map.image.height / 2 - 18, 1, 1).data; return [c[0], c[1], c[2]]; })()`);
    assert.ok(base[0] > 200 && base[1] < 80, `la etiqueta de la base es crimson (${base})`); await K.clic('#labels-toggle'); assert.equal(await visibles(), 0); }
  await K.tamano(601, 799);
});

test('dev.5 · sin recursos duplicados: tras reconstruir dos veces hay 3 luces, 1 rejilla, 1 niebla y un solo oyente por control del visor', async () => {
  await en3D(601, 799); const contar = () => B.eval(`(() => { let luces = 0, rejillas = 0; __dbg.scene.traverse((o) => { if (o.isLight) luces++; if (o.type === 'GridHelper') rejillas++; }); return { luces, rejillas, niebla: !!__dbg.scene.fog, intensidades: __dbg.scene.children.filter((o) => o.isLight).map((o) => +o.intensity.toFixed(3)).sort() }; })()`);
  const antes = await contar(); for (let i = 0; i < 2; i++) { await K.clic('#back-btn'); await K.pausa(200); await K.clic('#continue-3d-btn'); await K.pausa(900); await sinMensaje(); }
  const despues = await contar(); assert.deepEqual(despues, antes, 'mismas luces, rejilla, niebla e intensidades'); assert.deepEqual([despues.luces, despues.rejillas, despues.niebla], [3, 1, true]);
  for (const id of ['labels-toggle', 'fit-view', 'app-menu-trigger', 'global-message-close']) { const o = await K.send('Runtime.evaluate', { expression: `document.getElementById('${id}')` }); const l = await K.send('DOMDebugger.getEventListeners', { objectId: o.result.result.objectId }); assert.equal(l.result.listeners.filter((x) => x.type === 'click').length, 1, `${id}: un solo oyente de clic`); }
  await K.clic('#labels-toggle'); assert.equal(await B.eval(`T.$('labels-toggle').getAttribute('aria-pressed')`), 'true', 'el interruptor cambia una sola vez'); await K.clic('#labels-toggle');
  assert.deepEqual(B.errors, []);
});

