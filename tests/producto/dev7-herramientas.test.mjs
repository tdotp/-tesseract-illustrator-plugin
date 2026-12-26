// dev.7 — Herramientas de la validación CEP: el analizador de GLB perforado (tools/a4/glb-huecos.mjs) sobre referencias conocidas, que distingue
// conformidad de estanqueidad (KI-40: uniones en T; KI-41: aristas repetidas), y la presencia de los comandos `huecos` y `glb-huecos` del conductor.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from '../lib/fixtures.mjs'; import { analizarGlbHuecos } from '../../tools/a4/glb-huecos.mjs';
const g = (f) => analizarGlbHuecos(fs.readFileSync(path.join(ROOT, f)));
test('glb-huecos · N0-B perforado, plano (referencia de dev.7): 2 paneles con 2900 y 3000 mm² de cara superior, estancos, 0 degenerados', () => {
  const r = g('docs/fase2/evidencia/dev7/glb/n0b-activo-plano.glb'); assert.equal(r.paneles, 2); assert.deepEqual(r.areasSuperiores, [2900, 3000]); assert.equal(r.estancas, 2); assert.equal(r.degenerados, 0); assert.equal(r.abiertas, 0);
});
test('glb-huecos · distingue estanqueidad de conformidad: legacy sombra plano (KI-41: 6 aristas repetidas) y activo plano (KI-40: uniones en T), ambos conformes', () => {
  const s = g('docs/release/evidencia/maduracion/glb/glb-sombraPlano.glb'); assert.equal(s.paneles, 11); assert.equal(s.repetidas, 6); assert.equal(s.uniones, 0); assert.equal(s.abiertas, 0);
  const a = g('docs/release/evidencia/maduracion/glb/glb-activoPlano.glb'); assert.equal(a.paneles, 13); assert.ok(a.uniones > 0, 'uniones en T detectadas'); assert.equal(a.abiertas, 0, 'ningún borde realmente abierto');
});
test('conductor CEP: comandos huecos y glb-huecos registrados', () => {
  const t = fs.readFileSync(path.join(ROOT, 'tools/a4/ebony-cep.mjs'), 'utf8'); assert.match(t, /huecos, 'glb-huecos': glbHuecos \}\[cmd\]/); assert.match(t, /async function huecos\(\)/); assert.match(t, /async function glbHuecos\(\)/);
});
