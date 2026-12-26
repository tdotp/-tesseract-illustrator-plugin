// A7.2 — Materiales de la escena: preset activo, colores y refresco de materiales de los paneles. Texto idéntico al de src/main.js de 2939dbc salvo la sangría y «S.».
// 3.0.1-dev.8: cartones texturizados (MATERIAL_PRESETS con `stock`). Con un preset liso todo queda como antes; con un cartón, refreshPanelMaterials:
//   · reparte las tapas de la ExtrudeGeometry (grupo 0: primera mitad z = 0 = dorso, segunda z = espesor = frente) y las paredes (grupo 1) en tres
//     grupos con un MeshPhongMaterial texturizado cada uno, sin tocar posiciones, índices ni normales (la topología no cambia);
//   · escribe en el atributo uv las coordenadas de las texturas (guarda las originales y las restaura al volver a un preset liso, así el GLB del
//     modo liso es el de siempre); el arte va en sus propios overlays con sus propios UV y no se toca;
//   · canto corrugado: u = (posición · normal a los canales) / (51,054·espesor), v = z / espesor. Un corte perpendicular a los canales muestra la
//     onda, uno paralelo las bandas de una sección fija y uno oblicuo la onda alargada, como en un corte real; es continuo en esquinas y ventanas;
//   · las texturas se cargan una vez (caché del cierre), las comparten todos los paneles y se liberan al volver a un preset liso.
// Las texturas de material van en LinearEncoding a propósito: el visor no gestiona color (salida lineal, incidencia previa F0) y así se ven con los
// valores de la imagen, como los colores lisos; el arte sigue con su tratamiento de siempre.
import { MATERIAL_PRESETS, CREASE_HINGE_RADIUS_FACTOR, CREASE_HINGE_MIN_RADIUS, STOCK_TEXTURES, STOCK_FLUTE_PITCH_PER_THICKNESS, STOCK_TINT, STOCK_FLUTE_DIRECTIONS } from '../config/look.js';

export function createMaterials(S){
  var stockTextures = {};

  function getMaterialPreset(){
    return MATERIAL_PRESETS[S.currentMaterialPreset] || MATERIAL_PRESETS.white;
  }

  function getPanelShellHex(isBase){
    var preset = getMaterialPreset();
    return isBase ? preset.shellBase : preset.shell;
  }

  function getEdgeLineHex(){
    return getMaterialPreset().line;
  }

  function getFoldHingeHex(){
    return getMaterialPreset().hinge;
  }

  function getFoldHingeRadius(){
    return Math.max(CREASE_HINGE_MIN_RADIUS, S.currentThicknessMm * CREASE_HINGE_RADIUS_FACTOR);
  }

  function refreshPanelMaterials(){
    var preset = getMaterialPreset();
    releaseStockTextures(preset.stock ? [preset.stock.frente, preset.stock.dorso, preset.stock.canto] : []);
    S.panelMeshes.forEach(function(mesh){
      if(!mesh || !mesh.material) return;
      var isBase = mesh.userData && mesh.userData.panelIndex===S.currentBasePanelIndex;
      if(preset.stock){
        applyStockToMesh(mesh, preset, isBase);
      } else {
        restorePlainMesh(mesh, isBase);
        mesh.material.color.set(getPanelShellHex(isBase));
        mesh.material.needsUpdate = true;
      }
      if(mesh.userData && mesh.userData.edgeLines && mesh.userData.edgeLines.material){
        mesh.userData.edgeLines.material.color.set(getEdgeLineHex());
        mesh.userData.edgeLines.material.needsUpdate = true;
      }
    });
  }

  /* 3.0.1-dev.8 — textura compartida de un cartón (una por archivo); sin DOM disponible (Node) queda una textura sin imagen */
  function getStockTexture(name){
    if(stockTextures[name]) return stockTextures[name];
    var def = STOCK_TEXTURES[name];
    var tex;
    try{ tex = new THREE.TextureLoader().load(def.url); }catch(ex){ tex = new THREE.Texture(); }
    tex.name = 'stock-' + name;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    try{ if(S.renderer3d && S.renderer3d.capabilities && S.renderer3d.capabilities.getMaxAnisotropy) tex.anisotropy = Math.min(8, S.renderer3d.capabilities.getMaxAnisotropy()); }catch(_anis){}
    stockTextures[name] = tex;
    return tex;
  }

  /* Libera las texturas en caché que no estén en `keep` (sin argumento: todas). Los materiales que aún las usan se sustituyen en el mismo refresco. */
  function releaseStockTextures(keep){
    Object.keys(stockTextures).forEach(function(name){
      if(keep && keep.indexOf(name) >= 0) return;
      try{ stockTextures[name].dispose(); }catch(ex){}
      delete stockTextures[name];
    });
  }

  /* Tamaño en mm de la tesela de superficie de una textura para el espesor actual */
  function stockTileMm(name){
    var def = STOCK_TEXTURES[name];
    if(def.canalesPorTesela) return def.canalesPorTesela * STOCK_FLUTE_PITCH_PER_THICKNESS * S.currentThicknessMm;
    return def.teselaMm;
  }

  /* UV de material sobre la geometría del panel (marco local = marco del troquel centrado, el mismo para todos los paneles) */
  function bakeStockUVs(mesh, preset, direction){
    var g = mesh.geometry, pos = g.attributes.position, uv = g.attributes.uv;
    if(!g.userData.stockOriginal) g.userData.stockOriginal = { uv: uv.array.slice(0), groups: g.groups.map(function(gr){ return { start: gr.start, count: gr.count, materialIndex: gr.materialIndex }; }) };
    var orig = g.userData.stockOriginal.groups, caps = orig[0], walls = orig[1], half = caps.count / 2, T = S.currentThicknessMm;
    var horizontal = direction === 'horizontal';
    function surface(i, name){
      var x = pos.getX(i), y = pos.getY(i), t = stockTileMm(name);
      /* kraft: sus franjas (canales) son verticales en la imagen; con canales horizontales se gira 90° */
      if(name === 'kraft' && horizontal) uv.setXY(i, y / t, x / t); else uv.setXY(i, x / t, y / t);
    }
    for(var i = caps.start; i < caps.start + caps.count; i++) surface(i, i < caps.start + half ? preset.stock.dorso : preset.stock.frente);
    for(var t0 = walls.start; t0 + 2 < walls.start + walls.count; t0 += 3){
      if(preset.stock.canto === 'seccion'){
        var W = STOCK_TEXTURES.seccion.anchoPorEspesor * T;
        for(var k = 0; k < 3; k++){ var j = t0 + k; uv.setXY(j, (horizontal ? pos.getY(j) : pos.getX(j)) / W, pos.getZ(j) / T); }
      } else {
        /* canto isótropo: u a lo largo de la arista de la pared (la de los dos vértices a la misma altura) */
        var ex = 1, ey = 0;
        for(var a = 0; a < 3; a++){ var b = (a + 1) % 3, ia = t0 + a, ib = t0 + b;
          if(Math.abs(pos.getZ(ia) - pos.getZ(ib)) < 1e-9){ var dx = pos.getX(ib) - pos.getX(ia), dy = pos.getY(ib) - pos.getY(ia), L = Math.hypot(dx, dy); if(L > 0){ ex = dx / L; ey = dy / L; break; } } }
        var tw = stockTileMm(preset.stock.canto);
        for(var m = 0; m < 3; m++){ var q = t0 + m; uv.setXY(q, (pos.getX(q) * ex + pos.getY(q) * ey) / tw, pos.getZ(q) / tw); }
      }
    }
    uv.needsUpdate = true;
    g.clearGroups();
    g.addGroup(caps.start, half, 0);
    g.addGroup(caps.start + half, half, 1);
    g.addGroup(walls.start, walls.count, 2);
  }

  function makeStockMaterial(name){
    return new THREE.MeshPhongMaterial({ color: new THREE.Color(STOCK_TINT.normal), map: getStockTexture(name), specular: 0x111111, shininess: 6, side: THREE.DoubleSide });
  }

  function applyStockToMesh(mesh, preset, isBase){
    var direction = STOCK_FLUTE_DIRECTIONS.indexOf(S.currentFluteDirection) >= 0 ? S.currentFluteDirection : STOCK_FLUTE_DIRECTIONS[0];
    var signature = preset.key + '|' + direction + '|' + S.currentThicknessMm;
    if(!mesh.userData.stockSignature || mesh.userData.stockSignature !== signature){
      bakeStockUVs(mesh, preset, direction);
      disposeMeshMaterials(mesh);
      mesh.material = [makeStockMaterial(preset.stock.dorso), makeStockMaterial(preset.stock.frente), makeStockMaterial(preset.stock.canto)];
      mesh.userData.stockSignature = signature;
    }
    mesh.material.forEach(function(m){ m.color.set(isBase ? STOCK_TINT.base : STOCK_TINT.normal); m.needsUpdate = true; });
  }

  /* Vuelve al material liso de siempre (los parámetros de build3DFromPanels) con los UV y grupos originales */
  function restorePlainMesh(mesh, isBase){
    if(!mesh.userData.stockSignature) return;
    var g = mesh.geometry, o = g.userData.stockOriginal;
    if(o){
      g.attributes.uv.array.set(o.uv); g.attributes.uv.needsUpdate = true;
      g.clearGroups(); o.groups.forEach(function(gr){ g.addGroup(gr.start, gr.count, gr.materialIndex); });
    }
    disposeMeshMaterials(mesh);
    mesh.material = new THREE.MeshPhongMaterial({ color: new THREE.Color(getPanelShellHex(isBase)), specular:0x1b1b1b, shininess:10, side:THREE.DoubleSide });
    delete mesh.userData.stockSignature;
  }

  function disposeMeshMaterials(mesh){
    (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach(function(m){ try{ if(m) m.dispose(); }catch(ex){} });
  }

  return { getMaterialPreset, getPanelShellHex, getEdgeLineHex, getFoldHingeHex, getFoldHingeRadius, refreshPanelMaterials, getStockTexture, releaseStockTextures };
}
