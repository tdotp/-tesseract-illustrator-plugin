// Ebony dev.4 — Composición del visor: encuadre adaptativo, iluminación sin saturar, suelo bajo el modelo, rejilla secundaria sin horizonte y etiquetas a demanda.
// Solo presentación. Usa el estado compartido S (cámara, órbita, escena, mallas) y el gancho documentado Scene.onBeforeRender de Three.js, que el renderizador
// del visor ya invoca en cada fotograma: no hay segundo bucle ni se envuelve ninguna función del motor. Luces, rejilla y niebla no se exportan (el GLB solo
// recorre mallas) y los materiales de los paneles no se tocan.
const MARGEN_NDC = 0.82;       // lateral e inferior: el punto más alejado del modelo queda a un 82 % del borde del visor
const HOLGURA_SUPERIOR_PX = 8; // además de la fila de herramientas del visor, que no debe tapar el modelo
const SUAVIZADO = 0.35;        // fracción del camino recorrida por fotograma en los ajustes automáticos (sin saltos al arrastrar un deslizador)
const ETIQUETA_MS = 2000;      // tiempo que se muestra la etiqueta de la base recién elegida
const SUELO_BAJO_MM = 0.3;     // el suelo queda justo por debajo del punto más bajo del modelo
const REJILLA_LADOS = 8;       // extensión de la rejilla, en múltiplos de la mayor dimensión del modelo
export const LUCES = { AmbientLight: 0.21, HemisphereLight: 0.39, DirectionalLight: 0.58 }; // calibración dev.4: +15 % sin llegar al blanco puro
// Color de luz por material (solo presentación; los colores exportados no cambian). El kraft recibe una luz principal algo cálida que lo aleja del oliva.
const LUZ_COLOR = { kraft: { principal: '#ffe6c7', cielo: '#fff8f0' } }, LUZ_NEUTRA = { principal: '#ffffff', cielo: '#ffffff' };
// Etiquetas de tamaño constante en pantalla: cuerpo de letra de ETIQUETA_CUERPO_PX px CSS a cualquier distancia (12,5 px físicos a escala 1,25).
// El lienzo de la etiqueta mide 96 px de alto y el texto se dibuja a 30 px (shell.js); la pastilla visible solo ocupa el ancho del texto.
export const ETIQUETA_CUERPO_PX = 10; const ETIQUETA_LIENZO = { alto: 96, ancho: 256, cuerpo: 30 };
const LUZ_PRINCIPAL = [300, 800, 500]; // alta y del lado de la cámara inicial: las caras horizontales se leen claras y las verticales, en gradación

export function instalarVisor(S, { token, reservaSuperiorPx = () => 0 }) {
  const E = { orbita: null, escrito: null, auto: true, firma: '', lienzo: '', destino: null, orientacion: null, base: null, etiquetaHasta: 0, todas: false, rejilla: null, luces: false };
  const casi = (a, b, tol) => Math.abs(a - b) <= tol;

  function prepararLuces() {
    if (E.luces || !S.scene3d) return; E.luces = true;
    S.scene3d.children.forEach((o) => { if (o.isLight && LUCES[o.type] !== undefined) o.intensity = LUCES[o.type]; if (o.isHemisphereLight) o.groundColor.set(token('--color-ebony')); if (o.isDirectionalLight) { o.position.set(...LUZ_PRINCIPAL); o.updateMatrixWorld(); } });
  }
  function colorDeLuz() {
    const m = S.currentMaterialPreset, c = LUZ_COLOR[m] || LUZ_NEUTRA; if (E.luzMaterial === m) return; E.luzMaterial = m;
    S.scene3d.children.forEach((o) => { if (o.isDirectionalLight) o.color.set(c.principal); if (o.isHemisphereLight) o.color.set(c.cielo); });
  }
  function prepararRejilla() {
    if (E.rejilla || !S.scene3d) return; const g = S.scene3d.children.find((o) => o.type === 'GridHelper'); if (!g) return;
    E.rejilla = g; g.material.color.set(token('--border-strong')); g.material.opacity = 0.38; g.material.transparent = true; g.material.fog = true; g.material.depthWrite = false; g.material.needsUpdate = true;
    S.scene3d.fog = new THREE.Fog(token('--surface-viewer'), 1e6, 2e6);
  }

  // Vértices reales del modelo en coordenadas de mundo: las mismas mallas que exporta el GLB (paneles y bisagras), sin las de selección ni las etiquetas.
  const delModelo = (o) => o.isMesh && o.visible && o.geometry && !(o.userData && (o.userData.role === 'pickCrease' || o.userData.role === 'panelLabel')) && !(o.material && o.material.transparent && o.material.opacity < 0.01);
  function vertices() { const v = [], p = new THREE.Vector3(); S.scene3d.traverseVisible((m) => { if (!delModelo(m)) return; const a = m.geometry.attributes && m.geometry.attributes.position; if (!a) return; for (let i = 0; i < a.count; i++) v.push(p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).clone()); }); return v; }
  function caja(v) { const b = new THREE.Box3(); v.forEach((p) => b.expandByPoint(p)); return b; }

  // Objetivo y radio para que todos los vértices queden dentro del área útil del visor con la orientación dada (θ, φ) y la proporción del lienzo.
  // Área útil en NDC: ±MARGEN_NDC en horizontal; en vertical, desde −MARGEN_NDC hasta debajo de la fila de herramientas del visor.
  function encuadre(v, theta, phi) {
    const cam = S.camera3d, tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; const s = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
    const alto = (S.renderer3d && S.renderer3d.domElement.clientHeight) || 1, techo = Math.min(MARGEN_NDC, 1 - 2 * (reservaSuperiorPx() + HOLGURA_SUPERIOR_PX) / alto), kx = MARGEN_NDC, ky = (techo + MARGEN_NDC) / 2, my = (techo - MARGEN_NDC) / 2;
    const f = s.clone().negate(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)); if (r.lengthSq() < 1e-9) r.set(1, 0, 0); r.normalize(); const u = new THREE.Vector3().crossVectors(r, f).normalize();
    const c = caja(v).getCenter(new THREE.Vector3()); let d = 0;
    for (let k = 0; k < 3; k++) { // centra la proyección: dos pasadas corrigen la asimetría de la silueta
      d = 0; v.forEach((p) => { const q = p.clone().sub(c), z = q.dot(s); d = Math.max(d, z + Math.abs(q.dot(r)) / (kx * th), z + Math.abs(q.dot(u)) / (ky * tv)); });
      if (k === 2) break; let nx = Infinity, Nx = -Infinity, ny = Infinity, Ny = -Infinity; v.forEach((p) => { const q = p.clone().sub(c), z = d - q.dot(s); const x = q.dot(r) / (z * th), y = q.dot(u) / (z * tv); nx = Math.min(nx, x); Nx = Math.max(Nx, x); ny = Math.min(ny, y); Ny = Math.max(Ny, y); });
      c.addScaledVector(r, (nx + Nx) / 2 * d * th).addScaledVector(u, ((ny + Ny) / 2 - my) * d * tv);
    }
    return { objetivo: c, radio: Math.max(d, 1) };
  }

  function escribir(objetivo, radio) {
    const o = S.orbitState; o.target.copy(objetivo); o.spherical.radius = radio; o.spherical.makeSafe(); const cam = S.camera3d;
    cam.position.setFromSpherical(o.spherical).add(o.target); cam.lookAt(o.target); cam.near = Math.max(0.01, radio / 2000); cam.far = radio * 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    o.panSpeed = radio / 1100; E.escrito = foto();
  }
  const foto = () => { const o = S.orbitState, s = o.spherical; return [s.radius, s.theta, s.phi, o.target.x, o.target.y, o.target.z]; };
  const tocadoAMano = () => { if (!E.escrito) return false; const a = foto(); return a.some((x, i) => x !== E.escrito[i]); };

  function encuadrar(inmediato) { if (!S.orbitState || !S.panelMeshes.length || !S.camera3d) return; S.scene3d.updateMatrixWorld(true); E.auto = true; const s = S.orbitState.spherical; E.destino = encuadre(vertices(), s.theta, s.phi); if (inmediato) escribir(E.destino.objetivo, E.destino.radio); }

  function suelo(b) {
    const g = E.rejilla; if (!g) return; const tam = b.getSize(new THREE.Vector3()), dim = Math.max(tam.x, tam.y, tam.z, 1), c = b.getCenter(new THREE.Vector3());
    g.position.set(c.x, b.min.y - SUELO_BAJO_MM, c.z); g.scale.setScalar(dim * REJILLA_LADOS / 1200); g.updateMatrixWorld();
    const radio = tam.length() / 2, dCam = S.camera3d.position.distanceTo(c); S.scene3d.fog.near = dCam + radio; S.scene3d.fog.far = dCam + radio + dim * 1.6; // la niebla empieza detrás del punto más lejano del modelo
  }

  function etiquetas() {
    const ahora = performance.now(); if (E.base !== null && S.currentBasePanelIndex !== E.base) E.etiquetaHasta = ahora + ETIQUETA_MS; E.base = S.currentBasePanelIndex;
    // Con sizeAttenuation desactivado, la altura en pantalla es escala·P[1][1]·H/2 (px CSS), independiente de la distancia.
    const H = (S.renderer3d && S.renderer3d.domElement.clientHeight) || 1, p11 = S.camera3d ? S.camera3d.projectionMatrix.elements[5] : 1;
    const alto = 2 * (ETIQUETA_CUERPO_PX * ETIQUETA_LIENZO.alto / ETIQUETA_LIENZO.cuerpo) / (H * p11), ancho = alto * ETIQUETA_LIENZO.ancho / ETIQUETA_LIENZO.alto;
    (S.panelLabelSprites || []).forEach((sp, i) => { if (!sp) return; sp.visible = E.todas || (i === S.currentBasePanelIndex && ahora < E.etiquetaHasta);
      if (sp.material && sp.material.sizeAttenuation !== false) { sp.material.sizeAttenuation = false; sp.material.needsUpdate = true; } if (sp.scale.y !== alto) sp.scale.set(ancho, alto, 1); });
  }

  // Firma barata del modelo: solo cuando cambia se recorren los vértices (no en cada fotograma).
  const firmaModelo = () => [S.foldAngles ? S.foldAngles.join(',') : '', S.currentBasePanelIndex, S.panelMeshes.length, S.currentThicknessMm, S.foldRoot ? S.foldRoot.uuid : '', S.orbitState ? S.orbitState.spherical.theta.toFixed(5) + ',' + S.orbitState.spherical.phi.toFixed(5) : ''].join('|');

  // Un fotograma: el renderizador ya actualizó las matrices de la escena; lo que se mueve aquí actualiza las suyas.
  function cadaFotograma() {
    if (!S.scene3d || !S.camera3d || !S.orbitState) return; prepararLuces(); colorDeLuz(); prepararRejilla(); etiquetas(); if (!S.panelMeshes.length) return;
    const s = S.orbitState.spherical;
    if (S.orbitState !== E.orbita) { // el motor reencuadró (construcción, base, material o espesor): conserva la orientación elegida y vuelve al automático
      E.orbita = S.orbitState; if (E.orientacion) { s.theta = E.orientacion[0]; s.phi = E.orientacion[1]; } E.escrito = null; E.firma = ''; encuadrar(true);
    } else if (E.auto && tocadoAMano()) E.auto = false; // órbita, zoom o desplazamiento del usuario: el encuadre deja de seguir al modelo
    E.orientacion = [s.theta, s.phi];
    const firma = firmaModelo(), lienzo = S.camera3d.aspect.toFixed(4);
    if (firma !== E.firma) { E.v = vertices(); E.b = caja(E.v); }
    if (E.auto && (firma !== E.firma || lienzo !== E.lienzo || !E.destino)) E.destino = encuadre(E.v, s.theta, s.phi); E.firma = firma; E.lienzo = lienzo;
    if (E.auto && E.destino) { const d = E.destino, t = S.orbitState.target.clone().lerp(d.objetivo, SUAVIZADO), r = s.radius + (d.radio - s.radius) * SUAVIZADO; const fin = casi(r, d.radio, d.radio * 2e-3) && t.distanceTo(d.objetivo) <= d.radio * 2e-3; escribir(fin ? d.objetivo : t, fin ? d.radio : r); }
    suelo(E.b);
  }

  return { cadaFotograma, encuadrar: () => encuadrar(true), etiquetas: (on) => { E.todas = !!on; }, estado: () => ({ auto: E.auto, todas: E.todas }) };
}
