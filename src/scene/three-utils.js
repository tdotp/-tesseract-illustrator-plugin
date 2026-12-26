// A7.2 — Utilidades Three.js sin estado (docs/fase1/A7_PROPUESTA.md §5.2). Texto idéntico al de src/main.js de 2939dbc salvo la sangría y el export.
// THREE es el global que carga index.html (r132); nada se evalúa al importar el módulo.

export function shapeFromVerts(verts2d, holes2d){
  if(verts2d.length<3) return null;
  var s=new THREE.Shape();
  s.moveTo(verts2d[0].x,verts2d[0].y);
  for(var i=1;i<verts2d.length;i++) s.lineTo(verts2d[i].x,verts2d[i].y);
  s.closePath();
  /* 3.0.1-dev.7: anillos interiores (PanelModel v1.1 `holes`, ya centrados). Solo los consume: la topología viene del motor. Sin anillos, la forma de siempre. */
  (holes2d||[]).forEach(function(h){
    if(!h || h.length<3) return;
    var p=new THREE.Path();
    p.moveTo(h[0].x,h[0].y);
    for(var j=1;j<h.length;j++) p.lineTo(h[j].x,h[j].y);
    p.closePath();
    s.holes.push(p);
  });
  return s;
}

export function disposeObject3D(obj){
  if(!obj) return;
  if(obj.geometry) try{ obj.geometry.dispose(); }catch(ex){}
  if(obj.material){
    if(obj.material instanceof Array){
      obj.material.forEach(function(m){ try{ m.dispose(); }catch(ex){}; });
    } else {
      try{ obj.material.dispose(); }catch(ex){}
    }
  }
  if(obj.children && obj.children.length){
    obj.children.slice().forEach(function(ch){ disposeObject3D(ch); });
  }
}

// 3.0.1-dev.7 (D4) — Anclaje de la etiqueta de un panel. Puro (sin THREE ni estado).
// · Sin regiones interiores (`holes` de PanelModel v1.1), o con el centroide sobre material: devuelve panel.centroid, el MISMO objeto que antes.
// · Si el centroide cae en una región excluida (ventana, isla u otro panel), el punto sobre material de mayor distancia a los bordes (contorno y anillos)
//   en una rejilla alineada con la caja del panel, refinada dos veces alrededor del mejor. Determinista: no depende del orden de los anillos ni de su
//   vértice inicial; a igual distancia gana el menor (y, x). En coordenadas del panel, antes del plegado: la etiqueta acompaña al panel.
// Sin ningún punto de la rejilla sobre material (panel degenerado), devuelve el centroide: no inventa una posición.
export function dentroDeAnillo(p, v){
  var c = false;
  for(var i = 0, j = v.length - 1; i < v.length; j = i++){
    var a = v[i], b = v[j];
    if((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}

export function enMaterial(p, panel){
  if(!dentroDeAnillo(p, panel.vertices)) return false;
  var hs = panel.holes || [];
  for(var k = 0; k < hs.length; k++) if(dentroDeAnillo(p, hs[k].vertices)) return false;
  return true;
}

export function holguraEtiqueta(p, anillos){
  var m = Infinity;
  for(var k = 0; k < anillos.length; k++){
    var v = anillos[k];
    for(var i = 0; i < v.length; i++){
      var a = v[i], b = v[(i + 1) % v.length], dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = l ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l : 0;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      var d = Math.sqrt((a.x + t * dx - p.x) * (a.x + t * dx - p.x) + (a.y + t * dy - p.y) * (a.y + t * dy - p.y));
      if(d < m) m = d;
    }
  }
  return m;
}

export function puntoEtiqueta(panel){
  var N = 24, REFINADOS = 2;
  var c = panel.centroid, hs = panel.holes;
  if(!hs || !hs.length || enMaterial(c, panel)) return c;
  var anillos = [panel.vertices].concat(hs.map(function(h){ return h.vertices; }));
  var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  panel.vertices.forEach(function(v){ if(v.x < x0) x0 = v.x; if(v.x > x1) x1 = v.x; if(v.y < y0) y0 = v.y; if(v.y > y1) y1 = v.y; });
  var mejor = null, mejorD = -1;
  for(var r = 0; r <= REFINADOS; r++){
    var w = (x1 - x0) / N, h = (y1 - y0) / N;
    for(var j = 0; j < N; j++) for(var i = 0; i < N; i++){
      var p = { x: x0 + (i + 0.5) * w, y: y0 + (j + 0.5) * h };
      if(!enMaterial(p, panel)) continue;
      var d = holguraEtiqueta(p, anillos);
      if(d > mejorD || (d === mejorD && mejor && (p.y < mejor.y || (p.y === mejor.y && p.x < mejor.x)))){ mejorD = d; mejor = p; }
    }
    if(!mejor) return c;
    x0 = mejor.x - w; x1 = mejor.x + w; y0 = mejor.y - h; y1 = mejor.y + h;
  }
  return mejor;
}
