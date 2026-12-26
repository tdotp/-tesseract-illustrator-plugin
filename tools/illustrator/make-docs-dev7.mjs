// Genera el documento desechable de dev.7 (N0-H) y su expected.json en tools/illustrator/docs-dev7/. Uso: node tools/illustrator/make-docs-dev7.mjs
// No toca tools/illustrator/docs-prueba/ (conjunto del Nivel 0).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { DOCS_DEV7 } from './docs-dev7.mjs';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'docs-dev7'); fs.mkdirSync(out, { recursive: true }); const expected = {};
for (const [id, d] of Object.entries(DOCS_DEV7)) { fs.writeFileSync(path.join(out, d.archivo), d.svg); const { svg, ...resto } = d; expected[id] = resto; }
fs.writeFileSync(path.join(out, 'expected.json'), JSON.stringify({ _nota: 'Documentos desechables de dev.7 (generados por make-docs-dev7.mjs). Mismas convenciones que docs-prueba: 1 px = 1 pt, <g id> = capa.', docs: expected }, null, 1) + '\n');
console.log('documentos de dev.7 en', out, Object.values(DOCS_DEV7).map((d) => d.archivo).join(', '));
