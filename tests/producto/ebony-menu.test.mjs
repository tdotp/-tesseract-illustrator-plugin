// Ebony A2 — Menú y mensaje global con ratón real (validación CEP: F-1 y F-2). Las pruebas con `.click()` no los detectaban porque esa llamada ignora qué capa está encima.
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { abrirBanco } from '../lib/raton-real.mjs';

const OPCIONES = ['#menu-export', '#menu-diagnostics', '#test-btn', '#maker-link'];
const TAMANOS = [[501, 700], [601, 701], [501, 799], [601, 799], [400, 560], [480, 640]];
let K, B; const abierto = () => B.eval(`!T.$('app-menu').hidden`); const mensaje = () => B.eval(`!T.$('global-message').hidden`);
const rect = (id) => `(() => { const x = T.$('${id}').getBoundingClientRect(); return [x.left, x.top, x.right, x.bottom]; })()`;
const solapan = async (a, b) => { const [p, q] = [await B.eval(rect(a)), await B.eval(rect(b))]; return p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]; };
const eventos = () => B.eval(`(() => { const e = window.__eventos; window.__eventos = []; return e; })()`);
const en3D = async () => { await K.abrir(); await K.construir(); };
const sinMensaje = async () => { if (await mensaje()) await K.clic('#global-message-close'); };

before(async () => { K = await abrirBanco(); B = K.B; }); after(async () => { await K?.cerrar(); process.exit(process.exitCode ?? 0); });

test('capas: el visor es su propio contexto de apilamiento, por debajo del encabezado, sin subir z-index ni desactivar la órbita', async () => {
  await K.tamano(601, 701); await en3D();
  const c = await B.eval(`({ aislado: getComputedStyle(document.querySelector('.viewer')).isolation, encabezado: getComputedStyle(document.querySelector('.app-header')).zIndex, capa: T.$('three-overlay').parentElement.id, punteros: getComputedStyle(T.$('three-overlay')).pointerEvents, zCapa: getComputedStyle(T.$('three-overlay')).zIndex })`);
  assert.deepEqual(c, { aislado: 'isolate', encabezado: '5', capa: 'three-viewport', punteros: 'auto', zCapa: '10' });
});

test('el menú se abre con el ratón en Importación y sus opciones habilitadas reciben el puntero', async () => {
  for (const [w, h] of TAMANOS) {
    await K.tamano(w, h); await K.abrir(); await K.clic('#app-menu-trigger'); assert.equal(await abierto(), true, `${w}x${h} abierto`); assert.equal(await B.eval(`T.$('app-menu-trigger').getAttribute('aria-expanded')`), 'true');
    for (const o of OPCIONES) assert.equal(await K.bajoPuntero(o), 'propio', `${w}x${h} ${o}`);
    assert.equal(await B.eval(`T.$('menu-export').disabled`), true, 'sin modelo no se exporta'); await K.clic('#app-menu-trigger'); assert.equal(await abierto(), false, `${w}x${h} cerrado`);
  }
});

test('en 3D, las cuatro opciones están encima del visor en todos los tamaños, con y sin mensaje, y sobre la ayuda de gestos', async () => {
  for (const [w, h] of TAMANOS) {
    await K.tamano(w, h); await en3D(); assert.equal(await mensaje(), true, 'el mensaje de modelo listo está visible');
    await K.clic('#app-menu-trigger'); assert.equal(await abierto(), true, `${w}x${h} abierto`);
    for (const o of OPCIONES) assert.equal(await K.bajoPuntero(o), 'propio', `${w}x${h} con mensaje: ${o}`);
    await K.clic('#global-message-close'); for (const o of OPCIONES) assert.equal(await K.bajoPuntero(o), 'propio', `${w}x${h} sin mensaje: ${o}`);
    await B.eval(`T.$('gesture-help').hidden = false; true`); for (const o of OPCIONES) assert.equal(await K.bajoPuntero(o), 'propio', `${w}x${h} con ayuda: ${o}`); await B.eval(`T.$('gesture-help').hidden = true; true`);
  }
});

test('Diagnóstico desde el menú: abre la sección y cierra el menú, sin mover pose ni cámara', async () => {
  await K.tamano(501, 700); await K.abrir(); await K.clic('#app-menu-trigger'); await K.clic('#menu-diagnostics');
  assert.equal(await B.eval(`document.querySelector('.tooltab.active').dataset.tab`), 'debug', 'desde Importación'); assert.equal(await abierto(), false);
  await en3D(); await sinMensaje(); const p = JSON.parse(await K.pose()); await K.clic('#app-menu-trigger'); await K.clic('#menu-diagnostics'); const d = JSON.parse(await K.pose());
  assert.equal(d.seccion, 'debug', 'desde 3D'); assert.equal(await abierto(), false); assert.deepEqual([d.orbita, d.camara, d.plegado], [p.orbita, p.camara, p.plegado]);
});

test('Probar conexión desde el menú: llega a Illustrator una vez, informa y cierra el menú, en Importación y en 3D', async () => {
  await K.tamano(601, 701); await K.abrir(); await K.clic('#app-menu-trigger'); await K.clic('#test-btn'); await K.pausa(120);
  assert.equal(await B.eval('window.__conexiones'), 1, 'Importación'); assert.equal(await abierto(), false); assert.match(await B.eval(`T.$('global-message-text').textContent`), /Conexión con Illustrator correcta/);
  await en3D(); await K.clic('#app-menu-trigger'); await K.clic('#test-btn'); await K.pausa(120);
  assert.equal(await B.eval('window.__conexiones'), 1, '3D'); assert.equal(await abierto(), false); assert.match(await B.eval(`T.$('global-message-text').textContent`), /Conexión con Illustrator correcta/);
});

test('enlace de crédito desde el menú: abre la URL una sola vez y cierra el menú, en Importación y en 3D', async () => {
  const url = 'https://www.linkedin.com/in/gerardocalambasp/';
  await K.tamano(501, 700); await K.abrir(); await K.clic('#app-menu-trigger'); await K.clic('#maker-link'); assert.deepEqual(await B.eval('window.__urls'), [url], 'Importación'); assert.equal(await abierto(), false);
  await en3D(); await sinMensaje(); const p = await K.pose(); await K.clic('#app-menu-trigger'); await K.clic('#maker-link'); assert.deepEqual(await B.eval('window.__urls'), [url], '3D'); assert.equal(await abierto(), false); assert.equal(await K.pose(), p);
});

test('Exportación desde el menú: abre la hoja; se cierra con el botón y con el fondo, sin Escape', async () => {
  await K.tamano(601, 701); await en3D(); await sinMensaje(); const p = await K.pose(); await K.clic('#app-menu-trigger'); await K.clic('#menu-export');
  assert.equal(await B.eval(`T.$('export-overlay').hidden`), false); assert.equal(await abierto(), false); await K.clic('#close-export'); assert.equal(await B.eval(`T.$('export-overlay').hidden`), true);
  await K.clic('#app-menu-trigger'); await K.clic('#menu-export'); await K.pulsar(100, 150); assert.equal(await B.eval(`T.$('export-overlay').hidden`), true, 'clic en el fondo'); assert.equal(await K.pose(), p);
});

test('mensaje y menú visibles: no se solapan, el mensaje sigue operable y vuelve a su sitio al cerrar el menú', async () => {
  for (const [w, h] of TAMANOS) {
    await K.tamano(w, h); await en3D(); const arriba = (await B.eval(rect('global-message')))[1]; await K.clic('#app-menu-trigger');
    assert.equal(await solapan('global-message', 'app-menu'), false, `${w}x${h}`); assert.equal(await K.bajoPuntero('#global-message-close'), 'propio', `${w}x${h} cerrar`); assert.ok((await B.eval(rect('global-message')))[3] <= h, `${w}x${h} dentro de la ventana`);
    await K.clic('#app-menu-trigger'); assert.equal((await B.eval(rect('global-message')))[1], arriba, `${w}x${h} vuelve`);
  }
});

test('un mensaje que aparece con el menú abierto tampoco lo tapa ni lo cierra', async () => {
  await K.tamano(501, 700); await K.abrir(); await K.clic('#app-menu-trigger'); await B.eval(`T.$('status-area').textContent = 'OK_FROM_ILLUSTRATOR'; T.sleep(60)`);
  assert.equal(await mensaje(), true); assert.equal(await abierto(), true); assert.equal(await solapan('global-message', 'app-menu'), false);
});

test('cerrar el mensaje con el menú abierto: el menú sigue abierto y nada de debajo recibe el clic', async () => {
  for (const [w, h] of [[501, 700], [601, 799]]) {
    await K.tamano(w, h); await en3D(); await K.clic('#app-menu-trigger'); const p = await K.pose(); await eventos(); await K.clic('#global-message-close');
    assert.equal(await mensaje(), false, `${w}x${h} cerrado`); assert.equal(await abierto(), true, `${w}x${h} el menú sigue`); assert.equal(await K.pose(), p, 'pose, cámara y sección intactas');
    assert.deepEqual(await eventos(), ['pointerdown:global-message-close', 'click:global-message-close'], 'solo el botón de cerrar');
  }
});

test('la acción «Ver» de un error persistente con el menú abierto navega y cierra el menú', async () => {
  await K.tamano(501, 700); await en3D(); await B.eval(`window.__arteFalla = true; T.$('refresh-art-btn').click(); T.sleep(150)`); assert.equal(await B.eval(`T.$('global-message').dataset.severity`), 'error');
  await K.clic('#app-menu-trigger'); assert.equal(await solapan('global-message', 'app-menu'), false, 'error de dos líneas'); await K.clic('#global-message-action');
  assert.equal(await B.eval(`document.querySelector('.tooltab.active').dataset.tab`), 'artwork'); assert.equal(await abierto(), false); assert.equal(await mensaje(), true, 'el error persistente sigue');
});

test('cerrar el menú no altera pose ni cámara: con su botón, con clic en el visor y con clic en el encabezado', async () => {
  await K.tamano(601, 701); await en3D(); await sinMensaje(); await K.arrastrar(300, 250, 360, 280); const p = await K.pose(); const [vx, vy] = await K.centro('#three-overlay');
  await K.clic('#app-menu-trigger'); await K.clic('#app-menu-trigger'); assert.equal(await abierto(), false, 'botón'); assert.equal(await K.pose(), p, 'botón');
  await K.clic('#app-menu-trigger'); await K.pulsar(vx, vy); assert.equal(await abierto(), false, 'visor'); assert.equal(await K.pose(), p, 'visor');
  await K.clic('#app-menu-trigger'); await K.clic('.brand'); assert.equal(await abierto(), false, 'encabezado'); assert.equal(await K.pose(), p, 'encabezado');
});

test('tras cerrar el menú se orbita con normalidad; el arrastre sobre el visor sigue llegando a la cámara', async () => {
  await K.tamano(601, 701); await en3D(); await sinMensaje(); await K.clic('#app-menu-trigger'); await K.clic('#app-menu-trigger');
  const a = JSON.parse(await K.pose()); await K.arrastrar(250, 260, 340, 300); const b = JSON.parse(await K.pose()); assert.notDeepEqual(b.camara, a.camara, 'la cámara se mueve'); assert.notEqual(b.orbita[0], a.orbita[0], 'la órbita cambia'); assert.equal(b.plegado, a.plegado, 'orbitar no pliega');
  const [x, y] = await K.centro('#three-overlay'); await K.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: 200 }); await K.pausa(); assert.notEqual(JSON.parse(await K.pose()).orbita[2], b.orbita[2], 'la rueda hace zoom');
  await K.pulsar(x, y); assert.equal(await B.eval(`T.$('three-overlay').style.cursor`), 'grab', 'el arrastre terminó');
});

test('sin Escape: toda acción esencial tiene alternativa con el ratón', async () => {
  await K.tamano(601, 701); await en3D(); await sinMensaje();
  await K.clic('#gesture-help-trigger'); assert.equal(await B.eval(`T.$('gesture-help').hidden`), false); await K.clic('#gesture-help-trigger'); assert.equal(await B.eval(`T.$('gesture-help').hidden`), true, 'ayuda de gestos');
  await K.clic('#open-export'); assert.equal(await B.eval(`T.$('export-overlay').hidden`), false); await K.clic('#close-export'); assert.equal(await B.eval(`T.$('export-overlay').hidden`), true, 'exportación');
  await K.clic('#app-menu-trigger'); await K.clic('#app-menu-trigger'); assert.equal(await abierto(), false, 'menú');
  // El único otro uso real de Escape, salir del modo «base», no existe en esta carcasa: no hay ningún control que active ese modo.
  const html = fs.readFileSync(path.join(ROOT, 'ui/index.html'), 'utf8'); for (const id of ['mode-base-btn', 'mode-fold-btn']) assert.ok(!html.includes(id), id);
  assert.equal(await B.eval(`T.$('interaction-mode-pill').textContent`), 'Crease selection');
});
