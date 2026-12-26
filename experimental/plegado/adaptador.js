// F2A-2 — ADAPTADOR EXPERIMENTAL del núcleo geométrico (experimental/geometria/) al contrato PanelModel v1 de src/core/engine.js.
// No lo importa src/, no está conectado al panel CEP ni a GeometryEngine; el legacy sigue siendo el motor del producto.
//
// Contrato v1 (leído de src/core/engine.js, no se modifica ni se duplica):
//   Panel      {vertices: Point[] (CCW), edges: {u, v, type:'boundary'|'crease'}[], area (≥ 0), centroid (ponderado por área)}
//   CreaseEdge {a, b, creaseIdx, segIdx}   a/b SON los anchor de la entrada
//   PanelModel {panels: Panel[], creaseEdges: CreaseEdge[], creases: Path[]}
// Todo lo que v1 no puede expresar va en UN campo declarado, `f2a2` (los objetos v1 no llevan campos extra):
//   f2a2.paneles[i]   {id, creases, areaNeta, huecos: [{tipo, vertices (CW)}], bordesCorte, islas}   (i = índice del panel v1; id = el del núcleo)
//   f2a2.conversiones conversiones con pérdida de precisión o de representación (siempre presentes, con su cuenta)
//   f2a2.diagnosticos diagnósticos del núcleo (ajuste, banda-ambigua, astilla, ambiguo) y del adaptador
//   f2a2.detalle      NO enumerable: estructuras del núcleo (arreglo y caras) que usan construirAdyacencias/construirArbolPlegado
// dev.7 — Contrato v1.1 (docs/fase2/DEV7_CONTRATO_HUECOS.md), SOLO con opciones.contrato === '1.1': cada panel con anillos interiores lleva
// `holes` (id, vertices CW, edges, tipo, area, contenido {paneles, vacio}, nivel). Sin la opción la salida es v1 exacta, byte a byte la de antes.
// v1.1 solo LEE la topología del núcleo (semiaristas gemelas, regiones, islas y paridad): no recalcula geometría.
// Decisiones (docs/fase2/F2A2_INFORME.md §2): `area` = área BRUTA del contorno exterior (como el legacy; DP-6 sigue aplazada), el área
// neta va en f2a2; `vertices` = anillo exterior sin antenas (tramos de crease colgantes que entran y salen del panel); `edges` = aristas
// atómicas del anillo exterior (una crease superpuesta a un corte es 'boundary'); `creaseEdges` = los del legacy (segmentos de la ENTRADA,
// con alias de sus anchor; el segmento de cierre de una crease cerrada no entra, como en el legacy, y se declara aparte).
import { nucleoDetallado } from '../geometria/nucleo.js';
import { areaPoligono } from '../geometria/caras.js';

export const CONTRATO_PANEL_MODEL = 1;
export const CONTRATOS = Object.freeze(['1', '1.1']); // '1' = por defecto; '1.1' = v1 + holes (dev.7)
export const MOTOR = 'experimental-f2a2';

export class ErrorPanelModel extends Error {
  constructor(codigo, diagnosticos) { super(codigo + ': ' + diagnosticos.map((d) => d.mensaje).join('; ')); this.name = 'ErrorPanelModel'; this.codigo = codigo; this.diagnosticos = diagnosticos; }
}

const esC = (t) => /^C\d+$/.test(t);
const finito = (v) => typeof v === 'number' && isFinite(v);
// Dominio de los predicados exactos (sin desbordamiento ni subdesbordamiento en los productos; probado hasta 1e7 mm)
const fueraDeDominio = (v) => Math.abs(v) > 1e9 || (v !== 0 && Math.abs(v) < 1e-100);

// Diagnósticos de entrada: [] si la entrada es válida. Nunca corrige ni completa la entrada.
export function validarEntrada(d, opciones = {}) {
  const e = []; const err = (codigo, ruta, mensaje) => e.push({ tipo: 'error', codigo, ruta, mensaje: ruta ? ruta + ': ' + mensaje : mensaje });
  if (!d || typeof d !== 'object' || Array.isArray(d)) { err('dieline', '', 'la entrada no es un objeto Dieline'); return e; }
  if (d.error) err('dieline-error', 'error', 'la extracción trae un error: ' + d.error);
  if (d.units != null && d.units !== 'mm') err('unidades', 'units', `unidades «${d.units}»; el contrato v1 es en mm (no se convierte)`);
  const punto = (q, ruta, k) => { if (!q || !finito(q.x) || !finito(q.y)) err(k === 'anchor' ? 'ancla' : 'manejador', ruta, 'punto ausente o no finito'); else if (fueraDeDominio(q.x) || fueraDeDominio(q.y)) err('dominio', ruta, `coordenada fuera del dominio de los predicados (${q.x}, ${q.y})`); };
  const trazado = (p, ruta, min) => {
    if (!p || typeof p !== 'object' || !Array.isArray(p.points)) { err('trazado', ruta, 'trazado sin lista de puntos'); return; }
    if (p.points.length < min) err('trazado-corto', ruta, `${p.points.length} puntos (mínimo ${min})`);
    p.points.forEach((q, i) => { punto(q && q.anchor, `${ruta}.points[${i}].anchor`, 'anchor'); for (const k of ['left', 'right']) if (q && q[k] != null) punto(q[k], `${ruta}.points[${i}].${k}`, k); });
  };
  trazado(d.outerBoundary, 'outerBoundary', 3);
  for (const [k, min] of [['holes', 3], ['creases', 2], ['cutLines', 2]]) {
    if (d[k] == null) continue; if (!Array.isArray(d[k])) { err('lista', k, 'no es una lista'); continue; }
    d[k].forEach((p, i) => (k === 'cutLines' ? trazado(p && (p.geom || p), `cutLines[${i}].geom`, min) : trazado(p, `${k}[${i}]`, min)));
  }
  if (opciones.eps != null && !(finito(Number(opciones.eps)) && Number(opciones.eps) > 0)) err('opcion-eps', 'opciones.eps', 'ε experimental debe ser un número > 0 (sin él no hay ajuste)');
  if (opciones.rho != null && !(finito(Number(opciones.rho)) && Number(opciones.rho) >= 1)) err('opcion-rho', 'opciones.rho', 'ρ debe ser un número ≥ 1');
  const c = opciones.curvas; if (c != null && c !== 'anclas' && !(c && Number.isInteger(c.muestras) && c.muestras >= 2 && c.muestras <= 1024)) err('opcion-curvas', 'opciones.curvas', "'anclas' o {muestras: entero 2…1024}");
  if (opciones.contrato != null && !CONTRATOS.includes(opciones.contrato)) err('opcion-contrato', 'opciones.contrato', `contrato «${String(opciones.contrato)}»; admitidos: ${CONTRATOS.join(', ')}`);
  return e;
}

// Separa un ciclo de caras en anillos cerrados quitando las aristas cuyas DOS semiaristas están en ese mismo ciclo (antenas y puentes
// de un panel a un hueco unido por una crease). Las parejas quitadas se anidan como paréntesis a lo largo del ciclo (grafo plano).
function anillos(c) {
  const hs = c.hs; const quitada = (h) => h.tw.ciclo === h.ciclo; let ini = hs.findIndex((h) => !quitada(h));
  const out = []; if (ini < 0) return { anillos: out, quitadas: hs.length };
  const pila = [[]], abiertas = new Set(); let quitadas = 0;
  for (let k = 0; k < hs.length; k++) {
    const h = hs[(ini + k) % hs.length];
    if (!quitada(h)) { pila[pila.length - 1].push(h); continue; }
    quitadas++; if (abiertas.has(h.tw)) { abiertas.delete(h.tw); out.push(pila.pop()); } else { abiertas.add(h); pila.push([]); }
  }
  while (pila.length) out.push(pila.pop());
  return { anillos: out.filter((r) => r.length > 0), quitadas };
}

function centroide(ps) {
  const o = ps[0]; let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < ps.length; i++) { const p = ps[i], q = ps[(i + 1) % ps.length]; const px = p.x - o.x, py = p.y - o.y, qx = q.x - o.x, qy = q.y - o.y; const k = px * qy - qx * py; A += k; cx += (px + qx) * k; cy += (py + qy) * k; }
  if (A === 0) { let sx = 0, sy = 0; for (const p of ps) { sx += p.x; sy += p.y; } return { x: sx / ps.length, y: sy / ps.length }; }
  return { x: o.x + cx / (3 * A), y: o.y + cy / (3 * A) };
}

// Dieline v1 (mm) → PanelModel v1 + extensión f2a2. Opciones del núcleo: eps (experimental, sin valor por defecto), rho, curvas.
// Lanza ErrorPanelModel('entrada-invalida' | 'nucleo-incoherente' | 'adaptador-incoherente', diagnosticos).
export function adaptarPanelModel(d, opciones = {}) {
  const errores = validarEntrada(d, opciones); if (errores.length) throw new ErrorPanelModel('entrada-invalida', errores);
  const op = { eps: opciones.eps == null ? null : Number(opciones.eps), rho: opciones.rho, curvas: opciones.curvas };
  const { resumen: R, detalle: D } = nucleoDetallado(d, op);
  const fallos = [];
  if (!R.arreglo.eulerOK) fallos.push({ tipo: 'error', codigo: 'euler', mensaje: 'el arreglo no cumple la fórmula de Euler' });
  if (!R.arreglo.paridadCoherente) fallos.push({ tipo: 'error', codigo: 'paridad', mensaje: 'paridad par-impar incoherente' });
  if (!R.contornoIntacto) fallos.push({ tipo: 'error', codigo: 'contorno', mensaje: 'el ajuste modificó un corte' });
  if (fallos.length) throw new ErrorPanelModel('nucleo-incoherente', fallos);
  const V = D.arreglo.vertices; const { ciclos } = D.caras;
  const tipoArista = (e) => ([...e.tags].some((t) => !esC(t)) ? 'boundary' : 'crease');
  const diag = R.diagnosticos.map((x) => ({ origen: 'nucleo', ...x }));
  const cuenta = { cruces: new Set(), exactos: new Set(), antenas: 0, anillosNulos: 0 };
  const panels = [], ext = [], incoherentes = [], anillosDe = [];
  // Orden de los paneles v1 = orden canónico del núcleo (creases que lo separan + área); a igualdad EXACTA de esa clave (paneles
  // simétricos), el vértice mínimo (x, y) del ciclo: así el índice v1 no depende del orden de la entrada (el núcleo desempata por región)
  const clave = (i) => R.paneles[i].creases.join(' ') + '|' + R.paneles[i].area.toFixed(6);
  const vmin = (i) => ciclos[D.regionDePanel[i]].hs.reduce((m, h) => { const v = V[h.o]; return !m || v.x < m.x || (v.x === m.x && v.y < m.y) ? v : m; }, null);
  const orden = R.paneles.map((_, i) => i).sort((i, j) => { const a = clave(i), b = clave(j); if (a !== b) return a < b ? -1 : 1; const p = vmin(i), q = vmin(j); return p.x - q.x || p.y - q.y || i - j; });
  const regionDePanel = orden.map((i) => D.regionDePanel[i]);
  orden.forEach((iN) => {
    const r = D.regionDePanel[iN]; const P = R.paneles[iN]; const c = ciclos[r];
    const { anillos: an, quitadas } = anillos(c); cuenta.antenas += quitadas / 2;
    const islas = ciclos.filter((x) => x.contenidaEn === r).map(anillos); islas.forEach((x) => { cuenta.antenas += x.quitadas / 2; });
    const conArea = (hs) => ({ hs, area: areaPoligono(hs.map((h) => V[h.o])) });
    const propios = an.map(conArea), deIslas = islas.flatMap((x) => x.anillos.map(conArea));
    const exterior = propios.reduce((m, x) => (x.area > 0 && (!m || x.area > m.area) ? x : m), null);
    if (!exterior) { incoherentes.push({ tipo: 'error', codigo: 'sin-exterior', panel: P.id, mensaje: `${P.id}: sin anillo exterior de área positiva` }); return; }
    const huecosR = [];
    for (const x of propios.concat(deIslas)) { if (x === exterior) continue; if (x.area < 0) huecosR.push(x); else if (x.area === 0) cuenta.anillosNulos++; else diag.push({ origen: 'adaptador', tipo: 'anillo-positivo-extra', panel: P.id, area_mm2: x.area }); }
    for (const h of exterior.hs) { const v = V[h.o]; if (v.tipo === 'cruce') cuenta.cruces.add(v.id); if (v.exacto) cuenta.exactos.add(v.id); }
    const ids = exterior.hs.map((h) => h.o); if (new Set(ids).size !== ids.length) diag.push({ origen: 'adaptador', tipo: 'vertice-pinzado', panel: P.id });
    const vertices = exterior.hs.map((h) => ({ x: V[h.o].x, y: V[h.o].y }));
    const edges = exterior.hs.map((h, k) => ({ u: vertices[k], v: vertices[(k + 1) % vertices.length], type: tipoArista(h.e) }));
    const areaBruta = Math.abs(areaPoligono(vertices));
    const huecos = huecosR.map((x) => { const ts = new Set(x.hs.map((h) => tipoArista(h.e))); return { tipo: ts.size === 2 ? 'mixto' : ts.has('crease') ? 'crease' : 'hueco', area: -x.area, vertices: x.hs.map((h) => ({ x: V[h.o].x, y: V[h.o].y })) }; });
    const neta = areaBruta - huecos.reduce((s, x) => s + x.area, 0);
    let M = 1; for (const v of vertices) M = Math.max(M, Math.abs(v.x), Math.abs(v.y));
    if (Math.abs(neta - P.area) > 1e-9 * Math.max(1, P.area) + 1e-12 * M * M) incoherentes.push({ tipo: 'error', codigo: 'area', panel: P.id, mensaje: `${P.id}: bruta − huecos = ${neta} ≠ neta del núcleo ${P.area}` });
    anillosDe.push(huecosR); panels.push({ vertices, edges, area: areaBruta, centroid: centroide(vertices) });
    ext.push({ id: P.id, creases: P.creases.slice(), areaNeta: P.area, huecos, bordesCorte: P.bordesCorte, islas: P.islas });
  });
  if (incoherentes.length) throw new ErrorPanelModel('adaptador-incoherente', incoherentes);
  if (opciones.contrato === '1.1') anadirHoles(panels, anillosDe, regionDePanel, D, tipoArista);
  // creaseEdges: exactamente los del legacy (segmentos de la entrada, alias de sus anchor); el cierre de una crease cerrada se declara aparte
  const creaseEdges = [], cierres = [];
  (d.creases || []).forEach((cr, ci) => { const pts = cr.points.map((p) => p.anchor); for (let i = 0; i < pts.length - 1; i++) creaseEdges.push({ a: pts[i], b: pts[i + 1], creaseIdx: ci, segIdx: i }); if (cr.closed && pts.length > 2) cierres.push({ a: pts[pts.length - 1], b: pts[0], creaseIdx: ci, segIdx: pts.length - 1 }); });
  for (const c of R.creases) { if (c.colgante > 0) diag.push({ origen: 'adaptador', tipo: 'crease-colgante', crease: c.id, longitud: c.colgante }); if (c.separa === 0) diag.push({ origen: 'adaptador', tipo: 'crease-sin-efecto', crease: c.id }); }
  if (R.arreglo.islasDudosas) diag.push({ origen: 'nucleo', tipo: 'islas-dudosas', cuenta: R.arreglo.islasDudosas });
  const curvos = (() => { let n = 0; for (const p of [d.outerBoundary, ...(d.holes || []), ...(d.creases || []), ...(d.cutLines || []).map((k) => k.geom || k)]) for (const q of p.points) for (const k of ['left', 'right']) if (q[k] && (q[k].x !== q.anchor.x || q[k].y !== q.anchor.y)) { n++; break; } return n; })();
  const conversiones = [
    { tipo: 'cruce-aproximado', cuantos: cuenta.cruces.size, perdida: 'precisión', nota: 'vértices de cruce: topología exacta, coordenadas en double (≈ 1 ulp)' },
    { tipo: 'punto-ajustado-redondeado', cuantos: cuenta.exactos.size, perdida: 'precisión', nota: 'extremos ajustados exactos (homogéneos) redondeados a double' },
    { tipo: 'antenas-fuera-del-contorno', cuantos: cuenta.antenas, perdida: 'representación', nota: 'tramos de crease con el mismo panel a ambos lados: fuera de vertices/edges; siguen en f2a2.diagnosticos' },
    { tipo: 'huecos-solo-en-extension', cuantos: ext.reduce((s, p) => s + p.huecos.length, 0), perdida: 'representación', nota: 'v1 no representa huecos (KI-06): `area` es bruta; área neta y anillos en f2a2.paneles' },
    { tipo: 'curvas-a-polilinea', cuantos: curvos, perdida: curvos ? 'representación' : 'ninguna', nota: 'Bézier tratadas como ' + (op.curvas && op.curvas.muestras ? op.curvas.muestras + ' muestras' : 'cuerdas entre anclas') },
    { tipo: 'cierre-de-crease-fuera-de-creaseEdges', cuantos: cierres.length, perdida: 'representación', nota: 'como el legacy; el núcleo sí usa el cierre' },
  ];
  const f2a2 = { motor: MOTOR, contrato: 'PanelModel v1 + extensión f2a2', unidades: 'mm', ejeY: 'arriba', orientacion: 'CCW (huecos CW)', opciones: R.opciones, paneles: ext, cierres, conversiones, diagnosticos: diag, componentes: R.componentesPaneles, conservacion: R.conservacion };
  Object.defineProperty(f2a2, 'detalle', { value: { ...D, regionDePanel, ordenNucleo: orden, resumen: R }, enumerable: false });
  return { panels, creaseEdges, creases: d.creases || [], f2a2 };
}

// ── dev.7 · contrato v1.1 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Parte un anillo por sus vértices repetidos (anillo pinzado «en ocho»: huecos que se tocan en un vértice) con la identidad EXACTA del vértice
// del núcleo. Devuelve bucles simples en el mismo sentido de recorrido.
function partirPinzados(hs) {
  const camino = [], pos = new Map(), bucles = [];
  for (const h of hs) {
    if (pos.has(h.o)) { const p = pos.get(h.o); const b = camino.splice(p); for (const x of b) pos.delete(x.o); bucles.push(b); }
    pos.set(h.o, camino.length); camino.push(h);
  }
  if (camino.length) bucles.push(camino);
  return bucles;
}

function anadirHoles(panels, anillosDe, regionDePanel, D, tipoArista) {
  const F = D.caras, V = D.arreglo.vertices; const fallos = []; const mal = (codigo, mensaje) => fallos.push({ tipo: 'error', codigo, mensaje });
  const v1DeRegion = new Map(regionDePanel.map((r, i) => [r, i]));
  const ciclosDe = new Map(); for (const c of F.ciclos) { const r = F.reg(c.id); if (!ciclosDe.has(r)) ciclosDe.set(r, []); ciclosDe.get(r).push(c); }
  const anillos = []; // {dueno, hs, area, dentro:Set<v1>}
  anillosDe.forEach((huecosR, i) => {
    const r = regionDePanel[i];
    for (const x of huecosR) for (const hs of partirPinzados(x.hs)) {
      const area = -areaPoligono(hs.map((h) => V[h.o]));
      if (!(area > 0) || hs.length < 3) { mal('anillo-no-cw', `P${i}: al partir un anillo pinzado queda un bucle que no es CW (área ${area})`); continue; }
      const borde = new Set(hs); const visto = new Set(); const cola = [];
      for (const h of hs) { const y = F.reg(h.tw.ciclo); if (y === r || y === F.NO) { mal('anillo-abierto', `P${i}: el anillo no separa el panel de su interior`); continue; } if (!visto.has(y)) { visto.add(y); cola.push(y); } }
      while (cola.length) {
        const xr = cola.shift();
        for (const c of ciclosDe.get(xr) || []) for (const h of c.hs) {
          if (borde.has(h.tw)) continue; const y = F.reg(h.tw.ciclo);
          if (y === r || y === F.NO) { mal('anillo-abierto', `P${i}: una región interior toca el exterior del anillo`); continue; }
          if (!visto.has(y)) { visto.add(y); cola.push(y); }
        }
      }
      const dentro = new Set(); for (const y of visto) if (v1DeRegion.has(y)) dentro.add(v1DeRegion.get(y));
      anillos.push({ dueno: i, hs, area, dentro });
    }
  });
  // Cada panel, en el anillo MÁS INTERIOR que lo contiene (menor área); profundidad y nivel
  const contenedor = new Map();
  for (const a of anillos) for (const q of a.dentro) { const c = contenedor.get(q); if (!c || a.area < c.area) contenedor.set(q, a); }
  const directos = new Map(anillos.map((a) => [a, []])); for (const [q, a] of contenedor) directos.get(a).push(q);
  const prof = new Map(); const profundidad = (q, pila = new Set()) => { if (prof.has(q)) return prof.get(q); if (pila.has(q)) { mal('contenido-ciclico', `P${q}: contenido cíclico`); return 0; } pila.add(q); const a = contenedor.get(q); const v = a ? 1 + profundidad(a.dueno, pila) : 0; prof.set(q, v); return v; };
  const porPanel = panels.map(() => []);
  for (const a of anillos) {
    const ps = directos.get(a).sort((x, y) => x - y); let vacio = a.area - ps.reduce((s, j) => s + panels[j].area, 0); const tol = 1e-9 * Math.max(1, a.area);
    if (vacio < -tol) mal('area-contenido', `P${a.dueno}: el contenido (${a.area - vacio}) supera el área del anillo (${a.area})`); if (vacio < tol) vacio = 0;
    const n = a.hs.length; let k0 = 0; for (let k = 1; k < n; k++) { const p = V[a.hs[k].o], q = V[a.hs[k0].o]; if (p.x < q.x || (p.x === q.x && p.y < q.y)) k0 = k; }
    const hs = a.hs.slice(k0).concat(a.hs.slice(0, k0)); const vertices = hs.map((h) => ({ x: V[h.o].x, y: V[h.o].y }));
    const edges = hs.map((h, k) => ({ u: vertices[k], v: vertices[(k + 1) % n], type: tipoArista(h.e) })); const ts = new Set(edges.map((e) => e.type));
    porPanel[a.dueno].push({ vertices, edges, tipo: ts.size === 2 ? 'mixto' : ts.has('crease') ? 'crease' : 'hueco', area: a.area, contenido: { paneles: ps, vacio }, nivel: 1 + profundidad(a.dueno) });
  }
  // H-3: bruta − anillos = neta del núcleo (la misma comprobación que v1, con los anillos partidos)
  porPanel.forEach((hs, i) => { const neta = panels[i].area - hs.reduce((s, h) => s + h.area, 0), ref = panels[i].area - anillosDe[i].reduce((s, x) => s - areaPoligono(x.hs.map((h) => V[h.o])), 0);
    if (Math.abs(neta - ref) > 1e-9 * Math.max(1, panels[i].area)) mal('area-anillos', `P${i}: los anillos partidos no conservan el área (${neta} ≠ ${ref})`); });
  if (fallos.length) throw new ErrorPanelModel('adaptador-incoherente', fallos);
  porPanel.forEach((hs, i) => {
    if (!hs.length) return;
    hs.sort((a, b) => a.vertices[0].x - b.vertices[0].x || a.vertices[0].y - b.vertices[0].y || a.area - b.area || a.vertices.length - b.vertices.length);
    panels[i].holes = hs.map((h, k) => ({ id: `P${i}.H${k}`, vertices: h.vertices, edges: h.edges, tipo: h.tipo, area: h.area, contenido: h.contenido, nivel: h.nivel }));
  });
}
