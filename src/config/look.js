// Constantes visuales y de material del panel (A5.1). Valores idénticos a los de panel/main.js (referencia A1); solo cambia dónde viven.
// Las tolerancias geométricas (TOLERANCE_MM, GRAPH_EPS) NO están aquí: se moverán con la geometría (A6). CREASE_HINGE_SEGMENTS se declara y no se usa (igual que antes).
export const DEFAULT_THICKNESS_MM = 0.25;
export const MATERIAL_PRESETS = {
  white: { key:'white', label:'White board', shell:'#d9d5cc', shellBase:'#ece7dd', line:'#bbb3a5', hinge:'#e5dfd3' },
  kraft: { key:'kraft', label:'Kraft board', shell:'#b7aa87', shellBase:'#c7b996', line:'#8e7f5c', hinge:'#b49a6c' },
  gray:  { key:'gray',  label:'Gray board',  shell:'#aaa7a0', shellBase:'#bab7b0', line:'#807b74', hinge:'#9c978f' },
  /* 3.0.1-dev.8: cartones texturizados con las texturas del usuario (ui/materiales/, generadas por tools/materiales/generar-texturas.py). Las tres
     entradas de arriba no cambian y son el modo sin texturas. `stock` indica la textura de cada superficie (frente = cara z = espesor, la del arte
     Front; dorso = z = 0; canto = paredes, incluidas las de las ventanas de dev.7); `thicknessMm` es el espesor nominal, que la interfaz aplica
     con el sistema de espesor de siempre. shell/shellBase/line/hinge: muestra, aristas y puentes de bisagra, como en las entradas lisas. */
  paperboard320: { key:'paperboard320', label:'Paperboard 320 µm', shell:'#efedea', shellBase:'#f7f5f2', line:'#c6c2ba', hinge:'#ebe8e3', thicknessMm:0.32, stock:{ familia:'paperboard', frente:'blanco', dorso:'gris', canto:'gris' } },
  paperboard425: { key:'paperboard425', label:'Paperboard 425 µm', shell:'#efedea', shellBase:'#f7f5f2', line:'#c6c2ba', hinge:'#ebe8e3', thicknessMm:0.425, stock:{ familia:'paperboard', frente:'blanco', dorso:'gris', canto:'gris' } },
  paperboard520: { key:'paperboard520', label:'Paperboard 520 µm', shell:'#efedea', shellBase:'#f7f5f2', line:'#c6c2ba', hinge:'#ebe8e3', thicknessMm:0.52, stock:{ familia:'paperboard', frente:'blanco', dorso:'gris', canto:'gris' } },
  paperboard620: { key:'paperboard620', label:'Paperboard 620 µm', shell:'#efedea', shellBase:'#f7f5f2', line:'#c6c2ba', hinge:'#ebe8e3', thicknessMm:0.62, stock:{ familia:'paperboard', frente:'blanco', dorso:'gris', canto:'gris' } },
  corrugatedF: { key:'corrugatedF', label:'Corrugated F', shell:'#b8956d', shellBase:'#c4a27a', line:'#8a6c4a', hinge:'#b08d66', thicknessMm:0.8, stock:{ familia:'corrugated', frente:'kraft', dorso:'kraft', canto:'seccion' } },
  corrugatedE: { key:'corrugatedE', label:'Corrugated E', shell:'#b8956d', shellBase:'#c4a27a', line:'#8a6c4a', hinge:'#b08d66', thicknessMm:1.6, stock:{ familia:'corrugated', frente:'kraft', dorso:'kraft', canto:'seccion' } },
  corrugatedB: { key:'corrugatedB', label:'Corrugated B', shell:'#b8956d', shellBase:'#c4a27a', line:'#8a6c4a', hinge:'#b08d66', thicknessMm:3.2, stock:{ familia:'corrugated', frente:'kraft', dorso:'kraft', canto:'seccion' } },
  corrugatedC: { key:'corrugatedC', label:'Corrugated C', shell:'#b8956d', shellBase:'#c4a27a', line:'#8a6c4a', hinge:'#b08d66', thicknessMm:4.0, stock:{ familia:'corrugated', frente:'kraft', dorso:'kraft', canto:'seccion' } },
  corrugatedA: { key:'corrugatedA', label:'Corrugated A', shell:'#b8956d', shellBase:'#c4a27a', line:'#8a6c4a', hinge:'#b08d66', thicknessMm:4.8, stock:{ familia:'corrugated', frente:'kraft', dorso:'kraft', canto:'seccion' } }
};
/* 3.0.1-dev.8: texturas de los cartones (rutas relativas a index.html; carga local, sin red). Escalas en mm medidas sobre las imágenes del usuario
   (tools/materiales/manifiesto.json): blanco y gris, tesela de 150 mm; kraft, 36 canales por tesela con el paso de la sección; sección, ancho =
   51,054·espesor y alto = espesor (la proporción de la imagen no se deforma), paso de onda = 2,2197·espesor. */
export const STOCK_TEXTURES = {
  blanco:  { url:'materiales/carton-blanco-calido-1024.jpg', teselaMm:150 },
  gris:    { url:'materiales/carton-gris-reciclado-1024.jpg', teselaMm:150 },
  kraft:   { url:'materiales/carton-kraft-corrugado-1024.jpg', canalesPorTesela:36 },
  seccion: { url:'materiales/carton-corrugado-seccion-2048x64.jpg', anchoPorEspesor:51.054 }
};
export const STOCK_FLUTE_PITCH_PER_THICKNESS = 2.2197;
/* Tinte de los materiales texturizados (multiplica la textura bajo la iluminación de siempre); la base, más clara, como shellBase frente a shell. */
export const STOCK_TINT = { normal:'#dcdcdc', base:'#f2f2f2' };
/* Dirección de los canales del corrugado respecto al troquel plano: 'vertical' = a lo largo del eje y de la mesa, 'horizontal' = del eje x. */
export const STOCK_FLUTE_DIRECTIONS = ['vertical', 'horizontal'];
export const CREASE_HINGE_RADIUS_FACTOR = 0.46;
export const CREASE_HINGE_MIN_RADIUS = 0.45;
export const CREASE_HINGE_SEGMENTS = 10;
export const CREASE_HINGE_SHOW_THRESHOLD_DEG = 2.0;
export const FOLD_BRIDGE_TOP_Z = 0.003;
export const FOLD_BRIDGE_BOTTOM_Z = 0.003;
export const CREASE_LINE_Z_OFFSET = 0.18;
export const ART_TOP_OFFSET = 0.08;
export const ART_BOTTOM_OFFSET = 0.08;
