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
