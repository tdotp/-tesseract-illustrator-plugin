// Tamaño en pantalla de las etiquetas P0…Pn visibles (BANCO, Chrome headless): altura del sprite proyectada y cuerpo de letra equivalente, en px CSS y físicos.
// El lienzo de cada etiqueta mide 96 px de alto y el texto se dibuja a CUERPO px (ui/scripts/shell.js, etiquetaEbony).
export const CUERPO_ETIQUETA = 30;
export const ETIQUETAS = `(() => { const cam = __dbg.camera, c = T.$('preview-3d'), H = c.clientHeight, dpr = devicePixelRatio, r = [];
  __dbg.scene.updateMatrixWorld(true); cam.updateMatrixWorld(true);
  __dbg.scene.traverse((o) => { if (!o.isSprite || !o.visible) return; const p = o.getWorldPosition(new THREE.Vector3()), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).normalize();
    let alto; if (o.material && o.material.sizeAttenuation === false) alto = o.scale.y * cam.projectionMatrix.elements[5] * H / 2; else { const a = p.clone().addScaledVector(up, o.scale.y / 2).project(cam), b = p.clone().addScaledVector(up, -o.scale.y / 2).project(cam); alto = Math.abs(a.y - b.y) / 2 * H; }
    r.push({ panel: o.userData && o.userData.panelIndex, altoCss: +alto.toFixed(1), cuerpoCss: +(alto * ${CUERPO_ETIQUETA} / 96).toFixed(1), cuerpoFisico: +(alto * ${CUERPO_ETIQUETA} / 96 * dpr).toFixed(1) }); });
  r.sort((x, y) => x.cuerpoCss - y.cuerpoCss); return { dpr, n: r.length, minimo: r[0] || null, mediana: r[Math.floor(r.length / 2)] || null, todas: r }; })()`;
