// D-0 (decisión de producto aprobada por el usuario el 2026-11-01): el RC 3.0.0-rc.1 pasa a ser la línea de desarrollo del producto; dist-a9
// queda congelado como referencia histórica de F1. Este módulo es la ÚNICA lista de diferencias autorizadas entre la fuente evolucionada (src/)
// y las referencias de texto de F1 (A5–A9). Las pruebas de F1 de la línea de producto la consultan: cualquier OTRA diferencia sigue fallando, y
// una diferencia declarada que no aparezca también falla (las listas se comparan exactas, no como filtros).
// La comprobación ORIGINAL de F1 («src = referencia», sin excepciones) sigue ejecutándose sin cambios sobre la fuente congelada: tests/run-historico.sh.
export const HIST_COMMIT = '43125543b4ed54f0eca1d4764e112c6e6baa6666'; // último commit de la línea histórica (fuente congelada de dist-a9)
export const VERSION_PRODUCTO = '3.0.1-dev.8.1'; // dev.8.1: corrección D8-1 (el control de espesor conserva 0,425 mm); dev.8: cartones texturizados (texturas del usuario; materiales, UV de material y exportación por grupos); dev.7: geometría perforada (contrato v1.1 `holes`, motor experimental); dev.1–dev.6 conservan su huella (dev.5 = baseline de interfaz; dev.6 cerrada el 2026-11-11)

// Funciones de F1 cuyo texto cambia en la línea de producto, con su motivo.
export const D0_FUNCIONES_CAMBIADAS = {
  createAppState: 'H-05: campo currentDocIdentity; dev.8: campo currentFluteDirection (dirección de los canales del corrugado)',
  createFolding: 'KI-24: declara y devuelve buildChildrenOfMap',
  applyFolding: 'KI-24: usa buildChildrenOfMap; dev.7 (D4): la etiqueta se ancla en puntoEtiqueta (el centroide de siempre salvo que caiga en una región interior)',
  shapeFromVerts: 'dev.7: anillos interiores opcionales (holes de PanelModel v1.1) como Shape.holes; sin ellos, la forma de siempre',
  build3DFromPanels: 'dev.7: centra los holes como el contorno y los guarda en userData.originalHoles solo si existen',
  addArtworkOverlay: 'dev.7: el arte se perfora con los anillos interiores del panel',
  createArtwork: 'dev.7: contiene addArtworkOverlay',
  createPanelMeshes: 'dev.7: contiene build3DFromPanels',
  buildArtworkExportScript: 'H-02: try/finally en exportArtboardByIndex; KI-37: comprobación del PNG escrito',
  applyMaterialPreset: 'KI-24: sin escena no rehace pliegues; dev.6 (C1): el preset se aplica sin reconstruir el modelo',
  refreshArtwork: 'H-03 (generación, liberación) y H-05 (documento)',
  createGlbScene: 'H-06: escala en la fábrica; dev.8: contiene buildExportSceneMeshes',
  buildExportSceneMeshes: 'KI-02, H-06 y H-07; dev.8: una malla con varios materiales (cartón texturizado) da una entrada por grupo; con un material, la de siempre',
  buildGLBBlobFromCurrentView: 'H-06: generador y asset.extras',
  createActions: 'H-03: funciones privadas nuevas',
  createController: 'H-05: identidad del documento; dev.6 (C2): recibe captureFoldView y restoreFoldView',
  bindEvents: 'H-05: comprobación puntual antes de construir; dev.6 (C2): el espesor restaura el plegado y no reencuadra',
  pickPanelFromEvent: 'dev.6 (B1): Shift+clic no cambia de pestaña',
  createFoldControls: 'dev.6 (C2): devuelve captureFoldView y restoreFoldView',
  createGlbBuilder: 'H-06: generador y asset.extras',
  createMaterials: 'dev.8: caché de texturas de los cartones y funciones nuevas',
  syncMaterialInputs: 'dev.8 (D8-1): el control de espesor conserva el valor exacto cuando 2 decimales lo redondearían (0,425); con 2 decimales, el texto de siempre',
  refreshPanelMaterials: 'dev.8: con un cartón texturizado aplica sus materiales; con un preset liso, lo de siempre (restaurando UV, grupos y material si venía de un cartón)',
};
// Funciones nuevas de la línea de producto (nombre → módulo).
export const D0_FUNCIONES_NUEVAS = {
  buildChildrenOfMap: 'fold/folding.js', faceNormal: 'export/glb-scene.js', fallbackNormal: 'export/glb-scene.js',
  artFailure: 'app/actions.js', loadSideTexture: 'app/actions.js', disposeTextures: 'app/actions.js', texturesOf: 'app/actions.js', replaceArtState: 'app/actions.js', current: 'app/actions.js',
  buildFromExtraction: 'ui/controller.js',
  dentroDeAnillo: 'scene/three-utils.js', enMaterial: 'scene/three-utils.js', holguraEtiqueta: 'scene/three-utils.js', puntoEtiqueta: 'scene/three-utils.js',
  getStockTexture: 'scene/materials.js', releaseStockTextures: 'scene/materials.js', stockTileMm: 'scene/materials.js', bakeStockUVs: 'scene/materials.js', surface: 'scene/materials.js',
  makeStockMaterial: 'scene/materials.js', applyStockToMesh: 'scene/materials.js', restorePlainMesh: 'scene/materials.js', disposeMeshMaterials: 'scene/materials.js',
  foldTreeKey: 'ui/fold-controls.js', captureFoldView: 'ui/fold-controls.js', restoreFoldView: 'ui/fold-controls.js', withDocIdentity: 'host/doc-identity.js', unwrapDocIdentity: 'host/doc-identity.js', sameDocument: 'host/doc-identity.js',
};
export const D0_MODULOS_NUEVOS = ['host/doc-identity.js'];
// dev.8: cartones texturizados. Presets NUEVOS de MATERIAL_PRESETS en src/config/look.js (lista exacta y en orden); las tres entradas de F1 (white, kraft, gray)
// siguen siendo idénticas a tests/golden/constants.golden.json. La prueba de constantes de src/ los quita y exige que estén todos o ninguno (fuente congelada).
export const D0_MATERIAL_PRESETS_NUEVOS = ['paperboard320', 'paperboard425', 'paperboard520', 'paperboard620', 'corrugatedF', 'corrugatedE', 'corrugatedB', 'corrugatedC', 'corrugatedA'];
export const D0_IMPORTS_NUEVOS = { 'app/actions.js': ['../host/doc-identity.js'], 'ui/controller.js': ['../host/doc-identity.js'], 'fold/folding.js': ['../scene/three-utils.js'] };
// Sustitución textual exacta de H-02 en el script de arte (la prueba exige texto = baseline con ESTA sustitución y ninguna otra).
export const D0_ARTE_H02 = {
  antes: 'var prev=doc.artboards.getActiveArtboardIndex(); doc.artboards.setActiveArtboardIndex(idx); var out=exportActiveArtboardToPNG(label); doc.artboards.setActiveArtboardIndex(prev); return out; }',
  despues: 'var prev=doc.artboards.getActiveArtboardIndex(); doc.artboards.setActiveArtboardIndex(idx); try{ return exportActiveArtboardToPNG(label); } finally { doc.artboards.setActiveArtboardIndex(prev); } }',
};
// Sustituciones textuales de KI-37 en el script de arte, además de H-02 (aplicadas EN ORDEN sobre el texto de F1): comprobación del PNG escrito, contexto del
// mensaje y error para el usuario. La prueba exige texto = baseline con ESTAS sustituciones y ninguna otra.
export const D0_ARTE_KI37 = [
  ['  function exportActiveArtboardToPNG(label){ var idx=', '  function exportFailure(label,source,detail){ var err=new Error("No se pudo exportar el artwork "+(label==="front"?"frontal":"trasero")+" ("+source+"). "+detail+" Verifique la carpeta temporal y vuelva a intentarlo."); err.tessUsuario=true; return err; }\n  function exportActiveArtboardToPNG(label,source){ var idx='],
  ['doc.exportFile(file,ExportType.PNG24,opt); return {path:file.fsName,', 'try{ doc.exportFile(file,ExportType.PNG24,opt); }catch(exE){ throw exportFailure(label,source,"Illustrator informó: "+((exE&&exE.message)?exE.message:"error desconocido")+"."); } var written=new File(file.fsName); if(!written.exists) throw exportFailure(label,source,"Illustrator no creó el archivo PNG."); if(!(written.length>0)) throw exportFailure(label,source,"Illustrator creó el archivo PNG vacío."); return {path:file.fsName,'],
  ['function exportArtboardByIndex(idx,label){', 'function exportArtboardByIndex(idx,label,source){'],
  ['try{ return exportActiveArtboardToPNG(label); }', 'try{ return exportActiveArtboardToPNG(label,source); }'],
  ['result.front=exportArtboardByIndex(artboardFront.index,"front");', 'result.front=exportArtboardByIndex(artboardFront.index,"front",artboardFront.name);'],
  ['result.back=exportArtboardByIndex(artboardBack.index,"back");', 'result.back=exportArtboardByIndex(artboardBack.index,"back",artboardBack.name);'],
  ['result.front=exportActiveArtboardToPNG("front"); }', 'result.front=exportActiveArtboardToPNG("front",frontLayer.name); }'],
  ['result.back=exportActiveArtboardToPNG("back"); }', 'result.back=exportActiveArtboardToPNG("back",backLayer.name); }'],
  ['}catch(e){ return toJSON({error:"Artwork export failed: "', '}catch(e){ if(e&&e.tessUsuario) return toJSON({error:e.message,usuario:true}); return toJSON({error:"Artwork export failed: "'],
];
// Script de arte esperado en la línea de producto a partir del de F1. Cada sustitución debe aplicar EXACTAMENTE una vez.
export function arteD0(baseline) { let t = baseline; for (const [a, b] of [[D0_ARTE_H02.antes, D0_ARTE_H02.despues], ...D0_ARTE_KI37]) { const n = t.split(a).length - 1; if (n !== 1) throw new Error(`D-0: se esperaba 1 aparición de «${a.slice(0, 60)}», hay ${n}`); t = t.replace(a, () => b); } return t; }
export const cambiadasEn = (nombres) => Object.keys(D0_FUNCIONES_CAMBIADAS).filter((n) => nombres.includes(n)).sort();
// Líneas de src/main.js que cambian en la línea de producto: [texto de F1, texto actual] (cableado de buildChildrenOfMap para KI-24 y H-03; dev.6: captureFoldView y restoreFoldView).
export const D0_MAIN_SUSTITUCIONES = [
 [
  "    var { applyFolding } = createFolding(S, { makePanelLabelSprite, refreshPanelMaterials, rebuildCreaseVisuals });",
  "    var { applyFolding, buildChildrenOfMap } = createFolding(S, { makePanelLabelSprite, refreshPanelMaterials, rebuildCreaseVisuals });"
 ],
 [
  "    var { refreshArtwork, exportPNG, exportGLB } = createActions(S, { log, setStatus, ensureCep, setArtStatus, loadTextureFromPath, applyArtworkToScene, disposeCurrentArtTextures, buildGLBBlobFromCurrentView }); /* A9.2: acciones (app/actions.js); el manejador de «Export GLB» sigue aquí */",
  "    var { refreshArtwork, exportPNG, exportGLB } = createActions(S, { log, setStatus, ensureCep, setArtStatus, loadTextureFromPath, applyArtworkToScene, rebuildCreaseVisuals, buildChildrenOfMap, buildGLBBlobFromCurrentView }); /* A9.2: acciones (app/actions.js); el manejador de «Export GLB» sigue aquí. 3.0.1-dev: H-03 */"
 ],
 [
  "    var { applyMaterialPreset, resetValidationUI, validateGeometry, render2D, bindEvents } = createController(S, { threeView, testBtn, extractBtn, previewBtn, continueBtn, debugToggle, outputArea, validationStatus, problemsList, canvas2d, ctx2d, backBtn, export3dBtn, exportGlbBtn, debugDetails, thicknessInput, applyThicknessBtn, materialPresetSelect, refreshArtBtn, modeFoldBtn, modeBaseBtn, tabButtons, setStatus, log, clearLog, geometryEngine, getMaterialPreset, refreshPanelMaterials, init3D, fitCamera3D, applyArtworkToScene, rebuildCreaseVisuals, build3DFromPanels, syncMaterialPresetUI, setInteractionMode, showImport, show3D, setDebugVisible, setActiveTab, syncMaterialInputs, buildFoldUI, refreshArtwork, exportPNG, exportGLB }); /* A9.5: sesión del troquel y eventos (ui/controller.js); lastData y problems son privados de la fábrica; bindEvents() se llama una vez, tras ensureCep */",
  "    var { applyMaterialPreset, resetValidationUI, validateGeometry, render2D, bindEvents } = createController(S, { threeView, testBtn, extractBtn, previewBtn, continueBtn, debugToggle, outputArea, validationStatus, problemsList, canvas2d, ctx2d, backBtn, export3dBtn, exportGlbBtn, debugDetails, thicknessInput, applyThicknessBtn, materialPresetSelect, refreshArtBtn, modeFoldBtn, modeBaseBtn, tabButtons, setStatus, log, clearLog, geometryEngine, getMaterialPreset, refreshPanelMaterials, init3D, fitCamera3D, applyArtworkToScene, rebuildCreaseVisuals, buildChildrenOfMap, build3DFromPanels, syncMaterialPresetUI, setInteractionMode, showImport, show3D, setDebugVisible, setActiveTab, syncMaterialInputs, buildFoldUI, refreshArtwork, exportPNG, exportGLB, captureFoldView, restoreFoldView }); /* A9.5: sesión del troquel y eventos (ui/controller.js); lastData y problems son privados de la fábrica; bindEvents() se llama una vez, tras ensureCep */"
 ],
 [
  "    var { updatePerCreaseRow, updateSelectedCreaseVisuals, syncSelectedCreaseUI, selectFoldEdge, applySelectedCreaseAngle, setBasePanel, buildFoldUI } = createFoldControls(S, { threeView, byId, geometryEngine, applyFolding, fitCamera3D, refreshPanelMaterials, signedDisplayAngle, internalAngleFromDisplay, setInteractionMode, setStatus }); /* A9.3: controles de plegado (ui/fold-controls.js); los 6 widgets del panel son privados de la fábrica */",
  "    var { updatePerCreaseRow, updateSelectedCreaseVisuals, syncSelectedCreaseUI, selectFoldEdge, applySelectedCreaseAngle, setBasePanel, buildFoldUI, captureFoldView, restoreFoldView } = createFoldControls(S, { threeView, byId, geometryEngine, applyFolding, fitCamera3D, refreshPanelMaterials, signedDisplayAngle, internalAngleFromDisplay, setInteractionMode, setStatus }); /* A9.3: controles de plegado (ui/fold-controls.js); los 6 widgets del panel son privados de la fábrica */"
 ]
];
// main.js con las sustituciones de D-0 deshechas (cada una debe aparecer EXACTAMENTE una vez): las pruebas de residuo de F1 comparan esto.
export function mainSinD0(texto) { for (const [antes, ahora] of D0_MAIN_SUSTITUCIONES) { const n = texto.split(ahora).length - 1; if (n !== 1) throw new Error(`D-0: se esperaba 1 aparición de una línea de main.js, hay ${n}`); texto = texto.replace(ahora, () => antes); } return texto; }
// Manejadores de bindEvents (H-05): los dos que cambian (por su primera línea); los otros 13, idénticos. Ningún bloque de manejador nuevo
// (buildFromExtraction es una función declarada, ver D0_FUNCIONES_NUEVAS; handlerBlocks no la cuenta como manejador).
export const D0_MANEJADORES = { cambiados: ["extractBtn.addEventListener('click',function(){", "continueBtn.addEventListener('click', function(){", "applyThicknessBtn.addEventListener('click', function(){"], nuevos: [] };
export const primeraLinea = (t) => t.split('\n').map((l) => l.trim()).filter(Boolean)[0];
// dev.6 (C1): el preset de material se aplica SIN reconstruir. Frente a F1, la única diferencia observable en los flujos de caracterización del navegador es
// que el paso «preset» ya no reconstruye: faltan sus 3 líneas de registro (Built…, Adjacency edges…, Fold tree edges…) y su estado intermedio «3D model ready».
// Estas funciones derivan, a partir del flujo del baseline, lo que debe dar EXACTAMENTE el bundle de producto; cualquier otra diferencia sigue fallando.
const RECONSTRUCCION = /^Built \d+ panel meshes, \d+ crease edge segments\nAdjacency edges: \d+ \(strict\)\nFold tree edges: \d+ \(base=P\d+\)\n$/;
export function logflowProductoDev6(base) {
  const extra = base.preset.log.slice(base.espesor.log.length);
  if (!base.preset.log.startsWith(base.espesor.log) || !RECONSTRUCCION.test(extra) || !base.plegado.log.startsWith(base.preset.log)) throw new Error('dev.6: el flujo del baseline no tiene la forma esperada');
  return { ...base, preset: { ...base.preset, log: base.espesor.log }, plegado: { ...base.plegado, log: base.espesor.log + base.plegado.log.slice(base.preset.log.length) } };
}
export function inventarioProductoDev6(base) {
  const e = base.preset.estados; if (e.length !== 2 || !/^3D model ready - /.test(e[0])) throw new Error('dev.6: estados del preset del baseline inesperados: ' + JSON.stringify(e));
  return { ...base, preset: { ...base.preset, estados: e.slice(1) } };
}
// dev.6 en la caracterización A9 y en el puente CEP (bundle = línea de producto), derivado EXACTAMENTE del baseline:
//  · H1: el preset ya no recrea #fold-panel, así que no registra sus escuchas (las del paso «preset» del baseline) en «preset», «atrás» y «reconstruir».
//  · H1 (texto de manejadores): cambia el de «Apply thickness» (C2), además de los dos de H-05.
//  · H2 y puente: el preset ya no pasa por «3D model ready» ni escribe las 3 líneas de reconstrucción.
//  · H4: el espesor conserva el DOM de plegado tal cual (filas, rótulos, pliegue seleccionado) y el preset no lo toca.
export const D0_DEV6_MANEJADORES_H1 = ['#apply-thickness-btn click '];
export function h1ProductoDev6(base) {
  const dR = base.preset.registros - base.espesor.registros, dF = base.preset.fueraDelDocumento - base.espesor.fueraDelDocumento; if (!(dR > 0) || dR !== dF) throw new Error('dev.6: H1 del baseline inesperado');
  const out = structuredClone(base); for (const k of ['preset', 'atras', 'reconstruir']) { out[k].registros -= dR; out[k].fueraDelDocumento -= dF; } return out;
}
export function h2ProductoDev6(base) {
  const out = structuredClone(base), p = out.normal.preset, i = p.findIndex((l) => /^#status-area 3D model ready - /.test(l)); if (i < 0 || p.filter((l) => /^#status-area 3D model ready - /.test(l)).length !== 1) throw new Error('dev.6: H2 del baseline inesperado');
  p.splice(i, 1); return out;
}
export function h4ProductoDev6(base) {
  const out = structuredClone(base); for (const fx of Object.values(out)) { if (!fx || !fx.seleccionadaNumero || !fx.espesor || !fx.filaTrasReconstruir || !fx.preset) continue;
    const N = fx.seleccionadaNumero.fold, E = fx.espesor.fold, F = fx.filaTrasReconstruir.fold, s = F.findIndex((l) => l.includes('Selected crease:')); if (s < 0 || N.length !== E.length || E.length !== F.length) throw new Error('dev.6: H4 del baseline inesperado');
    const bloque = new Set([s, s + 1, s + 2]); // el pliegue seleccionado sigue al clic en la fila; las filas conservan lo que tenían antes del espesor
    fx.espesor = { ...fx.espesor, fold: N.slice() }; const fila = F.map((l, i) => (N[i] !== E[i] && !bloque.has(i) ? N[i] : l)); fx.filaTrasReconstruir = { ...fx.filaTrasReconstruir, fold: fila }; fx.preset = { ...fx.preset, fold: fila.slice() }; }
  return out;
}
export function puenteProductoDev6(nombre, b) {
  if (nombre !== 'stock-despues-de-3d') return b;
  const h = b.historial, i = h.findIndex((l) => /^3D model ready - /.test(l)), m = /(Built \d+ panel meshes, \d+ crease edge segments\nAdjacency edges: \d+ \(strict\)\nFold tree edges: \d+ \(base=P\d+\)\n)$/.exec(b.log);
  if (i < 0 || !m) throw new Error('dev.6: caso del puente inesperado'); return { ...b, historial: h.filter((_, j) => j !== i), log: b.log.slice(0, -m[1].length) };
}
