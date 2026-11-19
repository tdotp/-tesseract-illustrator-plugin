// Ebony A2 — Carcasa de presentación: navegación, menú, hoja de exportación, canal global de mensajes y reflejo en español de los nodos reales del plugin.
// No contiene lógica de negocio: los controles nuevos solo reenvían a los controles reales (src/ui/*, interfaz-cep.js) y leen su estado. Sin datos de demostración.
import { MATERIAL_PRESETS, STOCK_TEXTURES } from '../../src/config/look.js';
import { pathToFileURL } from '../../src/bridge/cep.js';
import { traducirEstado, traducirArte, traducirValidacion, traducirProblema, traducirPliegue } from './mensajes.js';
import { instalarVisor } from './visor.js';

const ICONOS = { info: '#i-info', success: '#i-check', warning: '#i-warning', error: '#i-warning' };
const NOMBRE_MATERIAL = { white: 'Blanco', kraft: 'Kraft', gray: 'Gris', paperboard320: 'Paperboard 320 µm', paperboard425: 'Paperboard 425 µm', paperboard520: 'Paperboard 520 µm', paperboard620: 'Paperboard 620 µm', corrugatedF: 'Corrugated F', corrugatedE: 'Corrugated E', corrugatedB: 'Corrugated B', corrugatedC: 'Corrugated C', corrugatedA: 'Corrugated A' };
const MS_MENSAJE_BREVE = 5000;
const $ = (id) => document.getElementById(id);
const observar = (nodo, f, opciones = { childList: true, characterData: true, subtree: true }) => { const o = new MutationObserver(f); if (nodo) o.observe(nodo, opciones); return o; };

export function instalarCarcasa(S, deps) {
  const { show3D, setActiveTab, fitCamera3D } = deps;

  /* ── canal global: un error persistente no lo borra un aviso breve posterior ── */
  const persistentes = []; let breve = null, temporizador = 0;
  function pintarMensaje() {
    const m = breve && (!persistentes.length || breve.severidad === 'error') ? breve : persistentes[persistentes.length - 1];
    const caja = $('global-message'); caja.hidden = !m; if (!m) return; colocarMensaje();
    caja.dataset.severity = m.severidad; caja.setAttribute('role', m.severidad === 'error' ? 'alert' : 'status'); caja.setAttribute('aria-live', m.severidad === 'error' ? 'assertive' : 'polite');
    $('global-message-icon').setAttribute('href', ICONOS[m.severidad] || ICONOS.info); $('global-message-text').textContent = m.texto;
    const a = $('global-message-action'); a.hidden = !m.accion; a.textContent = m.accion ? m.accion.etiqueta : ''; a.onclick = m.accion ? () => { cerrarMenu(); if (m.accion.vista !== 'import') { show3D(); setActiveTab(m.accion.destino); } } : null;
  }
  const quitar = (clave) => { for (let i = persistentes.length - 1; i >= 0; i--) if (persistentes[i].clave === clave) persistentes.splice(i, 1); };
  function resolver(clave) { quitar(clave); pintarMensaje(); }
  function publicar(m) {
    if (!m) return; clearTimeout(temporizador);
    (m.resuelve || []).forEach(quitar);
    if (!m.texto) { breve = null; pintarMensaje(); return; }
    if (m.clave) { quitar(m.clave); persistentes.push(m); breve = null; }
    else { breve = m; if (!m.fija) temporizador = setTimeout(() => { breve = null; pintarMensaje(); }, MS_MENSAJE_BREVE); }
    pintarMensaje();
  }
  $('global-message-close').addEventListener('click', () => { if (breve) breve = null; else persistentes.pop(); clearTimeout(temporizador); pintarMensaje(); });
  // KI-39 (dev.6): en la vista 3D el mensaje se coloca debajo de la fila de herramientas del visor (y de la ayuda de gestos si está abierta), así nunca
  // tapa Encuadrar, Etiquetas ni Ayuda; el plegado y la navegación quedan fuera de su zona. Sigue siendo operable y los errores siguen a la vista.
  function colocarMensaje() {
    const app = $('tesseract-app'), herramientas = document.querySelector('.viewer-tools'), ayuda = $('gesture-help'); if (!app || !herramientas) return;
    const base = app.getBoundingClientRect().top; let fondo = herramientas.getBoundingClientRect().bottom; if (ayuda && !ayuda.hidden) fondo = Math.max(fondo, ayuda.getBoundingClientRect().bottom);
    const v = Math.ceil(fondo - base + 8) + 'px'; if (app.style.getPropertyValue('--mensaje-3d') !== v) app.style.setProperty('--mensaje-3d', v);
  }

  /* ── estado real → interfaz ── */
  const hayModelo = () => S.panelMeshes.length > 0 && !!$('fold-panel');
  function contexto() { const preset = MATERIAL_PRESETS[S.currentMaterialPreset]; return { paneles: S.panelMeshes.length, pliegues: S.foldTree.length, espesor: S.currentThicknessMm, material: preset ? NOMBRE_MATERIAL[preset.key] : '' }; }
  function reflejarModelo() {
    const hay = hayModelo();
    $('fold-bar').hidden = !hay; $('fold-reset').disabled = !hay; $('open-export').disabled = !hay; $('menu-export').disabled = !hay; $('fit-view').disabled = !hay; $('labels-toggle').disabled = !hay; $('viewer-empty').hidden = hay; $('fold-empty').hidden = hay;
    const paso = $('step-workspace'); paso.disabled = !hay; if (hay) paso.removeAttribute('title'); else paso.title = 'Extrae el troquel y construye el 3D primero';
    $('fold-meta').textContent = hay ? `${S.panelMeshes.length} paneles · ${S.foldTree.length} pliegues · base P${S.currentBasePanelIndex}` : '';
  }
  function reflejarFase() {
    const en3d = $('three-view').style.display !== 'none'; $('tesseract-app').dataset.phase = en3d ? 'workspace' : 'import'; colocarMensaje();
    [['back-btn', !en3d], ['step-workspace', en3d]].forEach(([id, activo]) => { const b = $(id); b.classList.toggle('active', activo); if (activo) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }

  /* ── importación: P1 sin troquel, P2 leyendo, P3 válido o con avisos, P4 error ── */
  function fijarImportacion(estado, texto) {
    const p = $('import-screen'); p.dataset.state = estado; const puede = estado === 'ready' || estado === 'warning';
    const ex = $('extract-btn'); ex.className = puede ? 'text-button' : 'button button-primary'; ex.textContent = puede ? 'Volver a extraer' : estado === 'reading' ? 'Leyendo…' : 'Extraer troquel';
    $('continue-3d-btn').hidden = !puede; $('import-status-icon').setAttribute('href', estado === 'ready' ? '#i-check' : estado === 'empty' || estado === 'reading' ? '#i-info' : '#i-warning');
    if (texto) $('import-status-label').textContent = texto;
  }
  function reflejarValidacion() {
    const v = traducirValidacion($('validation-status').textContent); fijarImportacion(v.estado, v.texto); $('diag-validation').textContent = v.texto;
    const lista = $('import-problems'); lista.textContent = ''; const reales = [...$('problems-list').children]; lista.hidden = !reales.length;
    reales.forEach((li) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = traducirProblema(li.textContent); b.addEventListener('click', () => li.click()); const fila = document.createElement('li'); fila.appendChild(b); lista.appendChild(fila); });
  }

  /* ── línea de estado interna → canal global ── */
  function reflejarEstado() {
    const m = traducirEstado($('status-area').textContent, contexto()); reflejarModelo(); reflejarEspesor(); if (!m) return;
    if (m.extraccion === 'reading') fijarImportacion('reading', 'Leyendo el documento de Illustrator…');
    else if (m.extraccion === 'error') fijarImportacion('error', m.texto);
    else if (m.extraccion === 'empty') { reflejarValidacion(); $('import-status-label').textContent = m.texto; }
    publicar(m);
  }

  /* ── artwork: estado real del plugin, sin imágenes de ejemplo ── */
  function reflejarArte() {
    const a = traducirArte($('art-status').textContent, $('art-source-pill').textContent); $('art-status-visible').textContent = a.texto; $('art-source-visible').textContent = a.origen;
    [['front', 'art-row-front'], ['back', 'art-row-back']].forEach(([lado, id]) => {
      const fila = $(id), dato = S.currentArtState && S.currentArtState[lado], cargado = !!(dato && dato.texture); fila.querySelector('small').textContent = cargado ? 'Cargado desde Illustrator' : 'Sin cargar';
      const hueco = fila.querySelector('.art-thumbnail'); hueco.textContent = ''; if (cargado && dato.path) { const img = document.createElement('img'); img.alt = ''; img.src = pathToFileURL(dato.path); img.onerror = () => img.remove(); hueco.appendChild(img); }
    });
    if (a.error) publicar({ severidad: 'error', clave: 'arte', texto: `Artwork: ${a.texto}`, accion: { etiqueta: 'Ver', destino: 'artwork' } });
    else if (a.origen !== 'Buscando…') resolver('arte');
  }

  /* ── deslizadores: relleno y barra de plegado sobre el único estado real ── */
  const realTodas = () => document.querySelector('#fold-panel details.all-creases input[type=range]');
  // Relleno real: en los deslizadores con signo parte de 0°, así que a 0° no hay relleno.
  const fijarRelleno = (r) => { const lo = Number(r.min), hi = Number(r.max), pos = (x) => (x - lo) / (hi - lo) * 100, v = Number(r.value), cero = lo < 0 && hi > 0 ? pos(0) : 0, p = pos(v); r.style.setProperty('--fill-start', Math.min(cero, p) + '%'); r.style.setProperty('--fill-size', Math.abs(p - cero) + '%'); };
  const rellenos = () => document.querySelectorAll('#three-view input[type=range]').forEach(fijarRelleno);
  // dev.6: la barra refleja el estado real. Si todos los pliegues comparten ángulo, muestra ese ángulo (y el ALL real lo adopta); si difieren, «Mixto».
  // Solo se lee y se escribe el ángulo interno del motor: no se invierte ningún signo para que coincida con el ángulo local del pliegue seleccionado.
  function sincronizarBarra() {
    const r = realTodas(), b = $('fold-all'); if (!r) return; const a = S.foldAngles || [], uniforme = a.every((x) => x === a[0]);
    if (a.length && uniforme && Number(r.value) !== Math.round(a[0])) { r.value = String(Math.round(a[0])); if (r.nextElementSibling) r.nextElementSibling.textContent = (Number(r.value) > 0 ? '+' : '') + r.value + '°'; }
    if (b.value !== r.value) { b.value = r.value; fijarRelleno(b); }
    const t = uniforme ? (Number(r.value) > 0 ? '+' : '') + r.value + '°' : 'Mixto', aria = uniforme ? t : 'Mixto: los pliegues tienen ángulos distintos';
    if ($('fold-all-value').textContent !== t) $('fold-all-value').textContent = t; if (b.getAttribute('aria-valuetext') !== aria) b.setAttribute('aria-valuetext', aria);
  }
  $('fold-all').addEventListener('input', () => { const r = realTodas(); if (!r) return; r.value = $('fold-all').value; r.dispatchEvent(new Event('input', { bubbles: true })); sincronizarBarra(); });
  $('fold-reset').addEventListener('click', () => { const b = document.querySelector('#fold-panel > button'); if (b) b.click(); requestAnimationFrame(() => { sincronizarBarra(); rellenos(); }); });
  document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('input[type=range]')) requestAnimationFrame(rellenos); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#fold-panel')) requestAnimationFrame(rellenos); });

  /* ── controles de plegado reales: se decoran cada vez que buildFoldUI los recrea ── */
  let observadorPliegue = null;
  function decorarPliegues() {
    const panel = $('fold-panel'); reflejarModelo(); if (observadorPliegue) { observadorPliegue.disconnect(); observadorPliegue = null; } if (!panel) return;
    const fila = panel.children[2]; const real = fila && fila.firstElementChild;
    if (real && !fila.classList.contains('fold-row-selected')) {
      fila.classList.add('fold-row-selected'); real.classList.add('fold-selected-real'); const rotulo = document.createElement('div'); rotulo.className = 'fold-selected-caption'; rotulo.textContent = 'Pliegue seleccionado'; panel.insertBefore(rotulo, fila); const visible = document.createElement('div'); visible.className = 'fold-selected-label'; fila.insertBefore(visible, real);
      const copiar = () => { visible.textContent = traducirPliegue(real.textContent); }; copiar(); observadorPliegue = observar(real, copiar);
      const [deslizador, numero] = fila.querySelectorAll('input'); if (deslizador) deslizador.setAttribute('aria-label', 'Ángulo del pliegue seleccionado'); if (numero) numero.setAttribute('aria-label', 'Ángulo del pliegue seleccionado, en grados');
    }
    const base = panel.querySelector('select'); if (base) base.setAttribute('aria-label', 'Panel base');
    panel.querySelectorAll('details.all-creases > div:last-child > div').forEach((f) => { const n = f.querySelector('span'), r = f.querySelector('input[type=range]'); if (n && r) r.setAttribute('aria-label', 'Ángulo del pliegue ' + n.textContent.trim().split(/\s+/)[0]); });
    const todas = realTodas(); if (todas) todas.setAttribute('aria-hidden', 'true');
    sincronizarBarra(); rellenos();
  }

  /* ── escena real: fondo sólido del visor y marcas con la paleta aprobada. Nada de esto se exporta al GLB (solo mallas). ── */
  const token = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  // Etiquetas P0…Pn: pastilla ajustada al texto, peso medio y borde fino; la base (selección activa) en crimson. Solo se redibuja el lienzo del motor.
  function etiquetaEbony(sprite, indice, esBase, hechas) {
    const mat = sprite.material, mapa = mat && mat.map, c = mapa && mapa.image; if (!c || hechas.has(mat)) return; hechas.add(mat);
    const x = c.getContext('2d'), texto = 'P' + indice; x.clearRect(0, 0, c.width, c.height); x.font = (esBase ? '700' : '600') + ' 30px -apple-system,BlinkMacSystemFont,Segoe UI,Tahoma,sans-serif';
    const w = Math.min(c.width - 4, x.measureText(texto).width + 30), h = 44, l = (c.width - w) / 2, t = (c.height - h) / 2, r = h / 2;
    x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
    x.globalAlpha = esBase ? 1 : 0.82; x.fillStyle = esBase ? token('--color-crimson') : token('--color-ebony'); x.fill(); x.globalAlpha = 1; if (!esBase) { x.strokeStyle = token('--border-strong'); x.lineWidth = 1.5; x.stroke(); }
    x.fillStyle = esBase ? token('--color-ebony') : token('--text-secondary'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(texto, c.width / 2, c.height / 2 + 1); mapa.needsUpdate = true;
  }
  let visor = null;
  function prepararEscena() {
    const r = S.renderer3d; if (!r || !S.scene3d) return; r.setClearColor(token('--surface-viewer'), 1);
    S.scene3d.children.forEach((o) => { if (o.type === 'AxesHelper') o.visible = false; }); if (!visor) visor = instalarVisor(S, { token, reservaSuperiorPx: () => { const v = $('three-viewport').getBoundingClientRect(), t = document.querySelector('.viewer-tools').getBoundingClientRect(); return Math.max(0, t.bottom - v.top); } }); visor.etiquetas($('labels-toggle').getAttribute('aria-pressed') === 'true');
    const hechas = new WeakSet();
    const linea = token('--fold-line-model'), seleccion = token('--fold-selected');
    S.scene3d.onBeforeRender = () => {
      S.creaseVisuals.forEach((e) => { if (!e.visible || !e.visible.material) return; const c = e.edgeIdx === S.selectedFoldEdgeIdx ? seleccion : linea; if ('#' + e.visible.material.color.getHexString() !== c.toLowerCase()) e.visible.material.color.set(c); });
      S.panelLabelSprites.forEach((sp, i) => { if (sp) etiquetaEbony(sp, i, i === S.currentBasePanelIndex, hechas); });
      sincronizarBarra(); visor.cadaFotograma();
    };
  }

  /* ── navegación y superficies secundarias ── */
  // Menú y mensaje visibles a la vez: el mensaje baja justo bajo el menú, ambos siguen operables y el mensaje no cuenta como «clic fuera» del menú.
  const app = $('tesseract-app');
  const cerrarMenu = () => { $('app-menu').hidden = true; $('app-menu-trigger').setAttribute('aria-expanded', 'false'); delete app.dataset.menu; };
  const abrirMenu = () => { $('app-menu').hidden = false; $('app-menu-trigger').setAttribute('aria-expanded', 'true'); app.style.setProperty('--menu-fondo', Math.ceil($('app-menu').getBoundingClientRect().bottom - app.getBoundingClientRect().top) + 'px'); app.dataset.menu = 'abierto'; };
  $('app-menu-trigger').addEventListener('click', (e) => { e.stopPropagation(); if ($('app-menu').hidden) abrirMenu(); else cerrarMenu(); });
  document.addEventListener('click', (e) => { if (!$('app-menu').hidden && !e.target.closest('#app-menu') && !e.target.closest('#global-message')) cerrarMenu(); });
  $('test-btn').addEventListener('click', cerrarMenu); $('maker-link').addEventListener('click', cerrarMenu);
  $('menu-diagnostics').addEventListener('click', () => { cerrarMenu(); show3D(); setActiveTab('debug'); });
  const abrirExportacion = () => { if (!hayModelo()) return; cerrarMenu(); $('export-overlay').hidden = false; };
  const cerrarExportacion = () => { $('export-overlay').hidden = true; };
  $('menu-export').addEventListener('click', abrirExportacion); $('open-export').addEventListener('click', abrirExportacion); $('close-export').addEventListener('click', cerrarExportacion);
  $('export-glb-btn').addEventListener('click', cerrarExportacion); $('export-overlay').addEventListener('click', (e) => { if (e.target === $('export-overlay')) cerrarExportacion(); });
  $('step-workspace').addEventListener('click', () => { if (hayModelo()) show3D(); }); // volver al modelo ya construido, sin reconstruir
  $('fit-view').addEventListener('click', () => (visor ? visor.encuadrar() : fitCamera3D()));
  $('labels-toggle').addEventListener('click', () => { const on = $('labels-toggle').getAttribute('aria-pressed') !== 'true'; $('labels-toggle').setAttribute('aria-pressed', String(on)); $('labels-toggle').setAttribute('aria-label', on ? 'Ocultar etiquetas de paneles' : 'Mostrar etiquetas de paneles'); $('labels-toggle').title = on ? 'Ocultar etiquetas' : 'Mostrar etiquetas'; if (visor) visor.etiquetas(on); });
  $('gesture-help-trigger').addEventListener('click', () => { const abrir = $('gesture-help').hidden; $('gesture-help').hidden = !abrir; $('gesture-help-trigger').setAttribute('aria-expanded', String(abrir)); colocarMensaje(); });
  document.querySelector('.tab-nav').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const tabs = [...document.querySelectorAll('.tab-nav [role=tab]')]; const n = tabs.indexOf(e.target); if (n < 0) return;
    const sig = tabs[(n + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; sig.focus(); sig.click(); e.preventDefault();
  });
  document.querySelectorAll('.tab-nav [role=tab]').forEach((b) => b.addEventListener('click', () => { $('inspector-scroll').scrollTop = 0; }));
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('export-overlay').hidden) cerrarExportacion(); else if (!$('app-menu').hidden) cerrarMenu(); else if (!$('gesture-help').hidden) $('gesture-help-trigger').click(); });

  /* ── materiales y espesor: los controles visibles reenvían a los reales ── */
  // dev.8: los cartones texturizados muestran su textura en la muestra; al elegirlos se aplica su espesor nominal por el sistema de espesor de siempre.
  document.querySelectorAll('[data-material]').forEach((b) => {
    const preset = MATERIAL_PRESETS[b.dataset.material]; if (!preset) return; const sw = b.querySelector('.swatch');
    if (preset.stock) { sw.dataset.textura = preset.stock.frente; sw.style.setProperty('--swatch', `url("${STOCK_TEXTURES[preset.stock.frente].url}"), ${preset.shell}`); } else sw.style.setProperty('--swatch', preset.shell);
    b.addEventListener('click', () => {
      const s = $('material-preset'); s.value = b.dataset.material; s.dispatchEvent(new Event('change', { bubbles: true })); reflejarMaterial();
      if (preset.thicknessMm && Math.abs(Number($('thickness-input').value) - preset.thicknessMm) > 1e-9) aplicarEspesor(preset.thicknessMm);
    });
  });
  // dev.8: dirección de los canales del corrugado (solo visible con un corrugado); reaplica el preset real para que el material se rehaga.
  document.querySelectorAll('[data-flute]').forEach((b) => b.addEventListener('click', () => {
    if (S.currentFluteDirection === b.dataset.flute) return; S.currentFluteDirection = b.dataset.flute;
    const s = $('material-preset'); s.dispatchEvent(new Event('change', { bubbles: true })); reflejarMaterial();
  }));
  function reflejarMaterial() {
    document.querySelectorAll('[data-material]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.material === S.currentMaterialPreset)));
    const p = MATERIAL_PRESETS[S.currentMaterialPreset]; $('flute-direction-row').hidden = !(p && p.stock && p.stock.familia === 'corrugated');
    document.querySelectorAll('[data-flute]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flute === S.currentFluteDirection)));
  }
  observar($('material-pill'), reflejarMaterial);
  // Espesor: campo con coma decimal y rango completo de 0,1 a 20 mm. El dato y su validación siguen en #thickness-input y en su manejador real.
  const campoEspesor = $('thickness-visible');
  const mm2 = (v) => { const r = Math.round(Number(v) * 1000) / 1000; return (Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? r.toFixed(2) : r.toFixed(3)).replace('.', ','); }; // dev.8: 0,425 mm sin redondear a 0,42
  const reflejarEspesor = () => { if (document.activeElement !== campoEspesor) campoEspesor.value = mm2($('thickness-input').value); };
  const aplicarEspesor = (mm) => { $('thickness-input').value = String(mm); $('apply-thickness-btn').click(); campoEspesor.value = mm2($('thickness-input').value); };
  campoEspesor.addEventListener('change', () => aplicarEspesor(parseFloat(campoEspesor.value.replace(',', '.'))));
  campoEspesor.addEventListener('keydown', (e) => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); const v = Number($('thickness-input').value) + (e.key === 'ArrowUp' ? 0.05 : -0.05); aplicarEspesor(Math.round(Math.max(0.1, Math.min(20, v)) * 1000) / 1000); }); // D8-1: sin perder el tercer decimal (0,425 → 0,475)

  /* ── vista 2D real: lienzo a la resolución de su marco y trazos con la paleta aprobada ── */
  function ajustarLienzo2D() {
    const c = $('preview-canvas'); if (!c || !c.clientWidth || !c.clientHeight) return; const r = window.devicePixelRatio || 1, w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r);
    if (c.width === w && c.height === h) return; c.width = w; c.height = h; if ($('import-screen').dataset.state === 'ready' || $('import-screen').dataset.state === 'warning') $('preview-btn').click();
  }
  new ResizeObserver(ajustarLienzo2D).observe($('dieline-preview'));
  new ResizeObserver(colocarMensaje).observe($('three-viewport'));

  /* ── observadores: los nodos reales son la única fuente de verdad ── */
  observar($('status-area'), reflejarEstado); observar($('validation-status'), reflejarValidacion); observar($('problems-list'), reflejarValidacion);
  observar($('art-status'), reflejarArte); observar($('art-source-pill'), reflejarArte); observar($('crease-controls-slot'), decorarPliegues, { childList: true });
  observar($('three-view'), reflejarFase, { attributes: true, attributeFilter: ['style'] });
  reflejarFase(); reflejarModelo(); reflejarMaterial(); reflejarValidacion(); reflejarArte(); rellenos(); reflejarEstado(); ajustarLienzo2D();
  return { prepararEscena };
}

// Contexto 2D de render2D con la paleta aprobada: mismo dibujo y mismos datos; solo cambian color y trazo de los pliegues.
export function contextoEbony(ctx) {
  if (!ctx) return ctx; const token = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(); let pliegue = false;
  const COLOR = { '#4488ff': '--text-primary', '#ff4444': '--fold-line', '#f0a000': '--color-crimson', '#ffffff': '--color-gray' };
  return new Proxy(ctx, {
    get(t, k) { if (k === 'setLineDash') return (d) => t.setLineDash(pliegue ? [5, 4] : d); const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; },
    set(t, k, v) { if (k === 'strokeStyle') pliegue = v === '#ff4444'; t[k] = (k === 'strokeStyle' || k === 'fillStyle') && COLOR[v] ? token(COLOR[v]) : v; return true; },
  });
}
