// 3.0.1-dev.7 (D4) — Punto de anclaje de la etiqueta de un panel. Puro: sin THREE, sin estado y sin efectos al importarse.
// · Sin regiones interiores (`holes` del contrato v1.1), o con el centroide sobre material: devuelve panel.centroid, el MISMO objeto que antes.
// · Si el centroide cae en una región excluida (ventana, isla u otro panel), busca un punto interior sobre material sólido: el de mayor distancia
//   a los bordes (contorno exterior y anillos) en una rejilla alineada con la caja del panel, refinada dos veces alrededor del mejor.
//   Determinista: la rejilla no depende del orden de los anillos ni de su vértice inicial; a igual distancia gana el menor (y, x).
//   Se calcula en coordenadas del panel, antes del plegado, así que la etiqueta acompaña al panel al plegarse.
// Si no hay ningún punto de la rejilla sobre material (panel degenerado), devuelve el centroide: no inventa una posición.

var N = 24, REFINADOS = 2;

function dentro(p, v){
  var c = false;
  for(var i = 0, j = v.length - 1; i < v.length; j = i++){
    var a = v[i], b = v[j];
    if((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}

function distSeg(p, a, b){
  var dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = l ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  var x = a.x + t * dx - p.x, y = a.y + t * dy - p.y;
  return Math.sqrt(x * x + y * y);
}

export function enMaterial(p, panel){
  if(!dentro(p, panel.vertices)) return false;
  var hs = panel.holes || [];
  for(var k = 0; k < hs.length; k++) if(dentro(p, hs[k].vertices)) return false;
  return true;
}

function holgura(p, anillos){
  var m = Infinity;
  for(var k = 0; k < anillos.length; k++){ var v = anillos[k]; for(var i = 0; i < v.length; i++){ var d = distSeg(p, v[i], v[(i + 1) % v.length]); if(d < m) m = d; } }
  return m;
}

export function puntoEtiqueta(panel){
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
      var d = holgura(p, anillos);
      if(d > mejorD || (d === mejorD && mejor && (p.y < mejor.y || (p.y === mejor.y && p.x < mejor.x)))){ mejorD = d; mejor = p; }
    }
    if(!mejor) return c;
    x0 = mejor.x - w; x1 = mejor.x + w; y0 = mejor.y - h; y1 = mejor.y + h;
  }
  return mejor;
}
