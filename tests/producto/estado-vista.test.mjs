// Ebony dev.6 — Contrato del estado de plegado que se conserva al reconstruir la geometría del MISMO modelo (cambio de espesor), en Node y sin DOM real.
// Se conserva: documento y modelo de origen (comprobación), índice de base, árbol y ángulos, pliegue seleccionado, deslizador general y confirmación de base.
// No se restaura nada sobre otro documento, otro modelo, otra base u otro árbol: en ese caso el plegado queda como lo dejó la reconstrucción (plano).
import test from 'node:test'; import assert from 'node:assert/strict';
import { createFoldControls } from '../../src/ui/fold-controls.js';

// Doble mínimo: S de la aplicación y un #fold-panel con el deslizador general real (input + span de valor), sin document.
function montar({ arbol = [[0, 1], [0, 2], [2, 3]] } = {}) {
  const todas = { value: '0', nextElementSibling: { textContent: '0°' } };
  const panel = { querySelector: (sel) => (sel === 'details.all-creases input[type=range]' ? todas : null) };
  const panelData = { panels: [{}, {}, {}, {}] }, doc = { name: 'caja.ai', path: '/A/caja.ai', documentID: 'x' };
  const S = { currentPanelData: panelData, currentDocIdentity: doc, currentBasePanelIndex: 2, baseSelectionConfirmed: true, foldTree: arbol.map(([parent, child]) => ({ parent, child, sign: 1 })), foldAngles: [10, 20, 30], selectedFoldEdgeIdx: 1, creaseVisuals: [] };
  let pliegues = 0;
  const api = createFoldControls(S, { byId: (id) => (id === 'fold-panel' ? panel : null), applyFolding: () => { pliegues++; }, signedDisplayAngle: (i, a) => a, internalAngleFromDisplay: (i, a) => a, setInteractionMode() {}, setStatus() {} });
  // Lo que deja una reconstrucción del mismo modelo: árbol idéntico, ángulos a 0, el pliegue seleccionado se conserva si cabe, deslizador general a 0.
  const reconstruir = () => { S.foldTree = S.foldTree.map((e) => ({ ...e })); S.foldAngles = S.foldAngles.map(() => 0); todas.value = '0'; todas.nextElementSibling.textContent = '0°'; S.baseSelectionConfirmed = false; };
  return { S, api, todas, panelData, doc, reconstruir, pliegues: () => pliegues };
}

test('mismo modelo: base, árbol, ángulos, pliegue seleccionado, deslizador general y confirmación de base vuelven tras reconstruir', () => {
  const m = montar(); m.todas.value = '45'; m.todas.nextElementSibling.textContent = '+45°';
  const vista = m.api.captureFoldView(); m.reconstruir(); assert.deepEqual(m.S.foldAngles, [0, 0, 0]);
  assert.equal(m.api.restoreFoldView(vista), true);
  assert.deepEqual(m.S.foldAngles, [10, 20, 30]); assert.equal(m.S.selectedFoldEdgeIdx, 1); assert.equal(m.S.currentBasePanelIndex, 2); assert.equal(m.S.baseSelectionConfirmed, true);
  assert.equal(m.todas.value, '45'); assert.equal(m.todas.nextElementSibling.textContent, '+45°'); assert.ok(m.pliegues() >= 1, 'aplica el plegado restaurado');
});

test('la instantánea es una copia: cambiar el estado después no la altera', () => {
  const m = montar(); const vista = m.api.captureFoldView(); m.S.foldAngles[0] = 99; m.reconstruir(); m.api.restoreFoldView(vista); assert.deepEqual(m.S.foldAngles, [10, 20, 30]);
});

for (const [caso, cambiar] of [
  ['otro modelo (otro panelData)', (m) => { m.S.currentPanelData = { panels: [{}, {}, {}, {}] }; }],
  ['otro documento', (m) => { m.S.currentDocIdentity = { name: 'otra.ai', path: '/A/otra.ai', documentID: 'y' }; }],
  ['otra base', (m) => { m.S.currentBasePanelIndex = 0; }],
  ['otro árbol', (m) => { m.S.foldTree = [[0, 1], [1, 2], [2, 3]].map(([parent, child]) => ({ parent, child, sign: 1 })); }],
  ['otro número de pliegues', (m) => { m.S.foldTree = m.S.foldTree.slice(0, 2); m.S.foldAngles = [0, 0]; }],
]) test(`no restaura índices sobre ${caso}: el plegado queda como lo dejó la reconstrucción`, () => {
  const m = montar(); const vista = m.api.captureFoldView(); m.reconstruir(); cambiar(m); const antes = m.S.foldAngles.slice();
  assert.equal(m.api.restoreFoldView(vista), false); assert.deepEqual(m.S.foldAngles, antes); assert.equal(m.todas.value, '0');
});

test('sin instantánea o sin modelo no hace nada', () => {
  const m = montar(); assert.equal(m.api.restoreFoldView(null), false); const vista = m.api.captureFoldView(); m.S.currentPanelData = null; assert.equal(m.api.restoreFoldView(vista), false);
});
