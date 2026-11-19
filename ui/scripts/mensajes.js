// Ebony A2 — Traducción de los mensajes internos del plugin (en inglés, contrato de controladores y pruebas) a lo que ve el usuario: español, con severidad y sin detalles técnicos.
// Función pura, sin DOM. null = no se muestra nada. Un mensaje interno desconocido tampoco se muestra: el canal global nunca enseña texto técnico sin traducir.

// dev.8: dos decimales, o tres cuando hacen falta (Paperboard 425 µm = 0,425 mm)
const num = (n) => { const r = Math.round(Number(n) * 1000) / 1000; return (Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? r.toFixed(2) : r.toFixed(3)).replace('.', ','); };
const VER_DIAGNOSTICO = { etiqueta: 'Ver', destino: 'debug' };

const REGLAS = [
  [/^Ready$/, () => null],
  [/^Testing\.\.\.$/, () => ({ severidad: 'info', texto: 'Probando la conexión con Illustrator…' })],
  [/^OK_FROM_ILLUSTRATOR$/, () => ({ severidad: 'success', texto: 'Conexión con Illustrator correcta.', resuelve: ['host'] })],
  [/^No result returned$/, () => ({ severidad: 'error', clave: 'host', texto: 'Illustrator no respondió a la prueba de conexión.' })],
  [/^Extracting\.\.\.$/, () => ({ extraccion: 'reading', resuelve: ['extraccion'] })], // sin mensaje flotante: lo dice la propia vista de Importación
  [/^Extraction complete$/, () => ({ resuelve: ['extraccion', 'documento'] })], // ídem: la vista muestra el resultado de la validación
  [/^No document open$/, () => ({ severidad: 'error', clave: 'extraccion', texto: 'No hay ningún documento abierto en Illustrator.', extraccion: 'error' })],
  [/^CUT layer not found/, () => ({ severidad: 'error', clave: 'extraccion', texto: 'No se encontró la capa de corte. Usa Cuts, Corte o Troquel.', extraccion: 'error' })],
  [/^No CUT boundary found$/, () => ({ severidad: 'error', clave: 'extraccion', texto: 'La capa de corte no tiene un contorno válido.', extraccion: 'error' })],
  [/^Script error/, () => ({ severidad: 'error', clave: 'extraccion', texto: 'No se pudo leer el documento.', accion: VER_DIAGNOSTICO, extraccion: 'error' })],
  [/^Parse error/, () => ({ severidad: 'error', clave: 'extraccion', texto: 'No se pudo interpretar la respuesta de Illustrator.', accion: VER_DIAGNOSTICO, extraccion: 'error' })],
  [/^Error: Three\.js not loaded$/, () => ({ severidad: 'error', clave: 'visor', texto: 'No se pudo iniciar el visor 3D.', accion: VER_DIAGNOSTICO })],
  [/^Error: /, () => ({ severidad: 'error', clave: 'extraccion', texto: 'Illustrator no devolvió el troquel.', accion: VER_DIAGNOSTICO, extraccion: 'error' })],
  [/^2D preview updated$/, () => null],
  [/^Nothing to preview\. Extract first\.$/, () => ({ severidad: 'warning', texto: 'Aún no hay troquel. Extráelo primero.' })],
  [/^Nothing to build\. Extract first\.$/, () => ({ severidad: 'warning', texto: 'Aún no hay troquel. Extráelo primero.' })],
  [/^Could not check the active document/, () => ({ severidad: 'error', clave: 'documento', texto: 'No se pudo comprobar el documento activo. Extrae el troquel de nuevo.' })],
  [/^The active document changed/, () => ({ severidad: 'warning', clave: 'documento', texto: 'El documento activo cambió. Extrae el troquel de nuevo.', extraccion: 'empty' })],
  [/^Preparing 3D\.\.\.$/, () => ({ severidad: 'info', texto: 'Construyendo el modelo…', resuelve: ['documento', 'construccion', 'visor'] })],
  [/^3D init failed$/, () => ({ severidad: 'error', clave: 'visor', texto: 'No se pudo iniciar el visor 3D.', accion: VER_DIAGNOSTICO })],
  [/^No 3D panels could be generated/, () => ({ severidad: 'error', clave: 'construccion', texto: 'No se pudieron generar paneles 3D con este troquel.', accion: VER_DIAGNOSTICO })],
  [/^3D build failed$/, () => ({ severidad: 'error', clave: 'construccion', texto: 'No se pudo construir el modelo.', accion: VER_DIAGNOSTICO })],
  [/^3D rebuild failed$/, () => ({ severidad: 'error', clave: 'construccion', texto: 'No se pudo reconstruir el modelo.', accion: VER_DIAGNOSTICO })],
  [/^(3D error|Rebuild error|Material preset error): /, () => ({ severidad: 'error', clave: 'construccion', texto: 'No se pudo construir el modelo.', accion: VER_DIAGNOSTICO })],
  [/^3D model ready/, () => null], // lo sustituye de inmediato «3D ready»
  // dev.6: cambiar la base reinicia el plegado; se avisa igual desde la lista y desde Shift+clic (aviso breve en el canal único, sin bloquear nada).
  [/^3D ready · base=P(\d+)/, (m) => ({ severidad: 'info', texto: `Base cambiada a P${m[1]}. El plegado se reinició.` })],
  [/^3D ready/, (m, c) => ({ severidad: 'success', texto: c.paneles ? `Modelo listo: ${c.paneles} paneles, ${c.pliegues} pliegues.` : 'Modelo listo.', resuelve: ['construccion', 'visor'] })],
  [/^Base set to P(\d+)/, (m) => ({ severidad: 'info', texto: `Base cambiada a P${m[1]}. El plegado se reinició.` })],
  [/^Base change failed · base=P(\d+)/, (m) => ({ severidad: 'error', clave: 'base', texto: `No se pudo cambiar la base; se conserva P${m[1]}.` })],
  [/^Crease C(\d+)/, (m) => ({ severidad: 'info', texto: `Pliegue C${m[1]} seleccionado.` })],
  [/^(Base|Crease) selection mode enabled$/, () => null], // modo sin efecto visible: no hay controles de modo en la interfaz
  [/^Thickness must be greater than 0$/, () => ({ severidad: 'warning', texto: 'El espesor debe ser mayor que 0.' })],
  [/^Thickness updated\. Build 3D to apply it\.$/, () => ({ severidad: 'info', texto: 'Espesor actualizado. Se aplicará al construir el 3D.' })],
  [/^Thickness applied/, (m, c) => ({ severidad: 'success', texto: `Espesor aplicado: ${num(c.espesor)} mm.` })],
  [/^Material preset applied/, (m, c) => ({ severidad: 'success', texto: `Material aplicado: ${c.material || 'seleccionado'}.` })],
  [/^Back to import$/, () => null],
  [/^Exporting GLB…$/, () => ({ severidad: 'info', texto: 'Generando el GLB…' })],
  [/^GLB saved: (.*)$/, (m) => ({ severidad: 'success', texto: `GLB guardado en ${m[1]}`, resuelve: ['exportacion'], fija: true })],
  [/^GLB export cancelled$/, () => ({ severidad: 'info', texto: 'Exportación cancelada. No se guardó ningún archivo.', resuelve: ['exportacion'] })],
  [/^GLB exported with browser download fallback$/, () => ({ severidad: 'warning', texto: 'El GLB se envió como descarga del navegador. Comprueba que el archivo esté en Descargas.' })],
  [/^GLB exported$/, () => ({ severidad: 'warning', texto: 'La exportación terminó sin confirmar la ruta del archivo.' })],
  [/^GLB export failed/, () => ({ severidad: 'error', clave: 'exportacion', texto: 'No se pudo guardar el GLB.', accion: VER_DIAGNOSTICO })],
  [/^GLB exported from current 3D pose$/, () => null], // KI-25: éxito genérico sin confirmación; no llega a verse
  [/^3D PNG exported$/, () => null], // la exportación PNG no está disponible en esta etapa
  [/^CEP bridge not found\.$/, () => ({ severidad: 'error', clave: 'host', texto: 'Sin conexión con Illustrator. Este panel debe ejecutarse dentro de Adobe Illustrator.' })],
  [/^UI mismatch/, () => ({ severidad: 'error', clave: 'interfaz', texto: 'La interfaz no pudo iniciarse.' })],
];

export function traducirEstado(interno, contexto = {}) {
  const t = String(interno == null ? '' : interno);
  for (const [re, f] of REGLAS) { const m = re.exec(t); if (m) return f(m, contexto); }
  return null;
}
export const reglasDeEstado = () => REGLAS.map(([re]) => re);

const ORIGEN_ARTE = { 'No art': 'Sin arte', Scanning: 'Buscando…', Artboards: 'Mesas de trabajo', Layers: 'Capas', 'Art error': 'Error' };
const AYUDA_ARTE = 'Busca Front/Back o Tiro/Retiro como mesas de trabajo o capas. El arte se ajusta a la mesa completa.';
const REGLAS_ARTE = [
  [/^Looks for Front\/Back/, () => AYUDA_ARTE],
  [/^Build 3D first/, () => 'Construye el 3D antes de actualizar el arte.'],
  [/^Searching Front\/Back/, () => 'Buscando Front/Back o Tiro/Retiro…'],
  [/^Artwork not applied/, () => 'El arte no se aplicó: el documento activo no es el del modelo. Extrae y construye de nuevo.'],
  [/^No Front\/Back or Tiro\/Retiro art detected/, () => 'No se encontró Front/Back ni Tiro/Retiro.'],
  [/^Artwork loaded from (\w+)/, (m) => `Arte cargado desde ${m[1] === 'artboards' ? 'mesas de trabajo' : 'capas'}. Se ajusta a la mesa completa.`],
  [/^Artwork load failed/, () => 'No se pudo cargar el arte.'],
  [/^No se pudo /, (m, t) => t], // KI-37: el mensaje ya está escrito para el usuario, con su contexto
];
export function traducirArte(interno, origenInterno) {
  const t = String(interno == null ? '' : interno); let texto = AYUDA_ARTE;
  for (const [re, f] of REGLAS_ARTE) { const m = re.exec(t); if (m) { texto = f(m, t); break; } }
  return { texto, origen: ORIGEN_ARTE[origenInterno] || 'Sin arte', error: origenInterno === 'Art error' };
}

export function traducirValidacion(interno) {
  const t = String(interno == null ? '' : interno); const m = /(\d+) potential problem/.exec(t);
  if (m) return { estado: 'warning', texto: `${m[1]} ${m[1] === '1' ? 'posible problema' : 'posibles problemas'}. Puedes revisarlos antes de continuar.` };
  if (/No problems found/.test(t)) return { estado: 'ready', texto: 'Troquel válido: sin problemas.' };
  return { estado: 'empty', texto: 'Se necesitan las capas Cuts y Creases.' };
}

export function traducirProblema(interno) { // «P1: Crease endpoint unconnected (0.6mm)»
  const m = /^(\S+): (.+) \(([\d.]+)mm\)$/.exec(String(interno == null ? '' : interno));
  if (!m) return 'Posible problema en el troquel';
  const tipo = m[2] === 'Crease endpoint unconnected' ? 'extremo de pliegue sin conectar' : 'posible problema';
  return `${m[1]}: ${tipo} (${m[3].replace('.', ',')} mm)`;
}

export function traducirPliegue(interno) { // «Selected crease: C0 · P0 → P1 · -60°»
  const t = String(interno == null ? '' : interno).replace(/^Selected crease:\s*/, '');
  return t === 'none' || t === '' ? 'Sin pliegue seleccionado' : `Pliegue ${t}`;
}
