#!/usr/bin/env node
// Arma, en .artifact-build/project/, los archivos con la estructura que espera el artefacto
// Design System de claude.ai, a partir de este repositorio (que es la fuente oficial).
// Sirve para sincronizar la vista publicada en claude.ai con el repositorio. Sin dependencias.
// Uso: node scripts/build-artifact.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, '.artifact-build', 'project');
const read = (p) => readFileSync(join(root, p), 'utf8');
const strip = (s) => s.replace(/^<!--[\s\S]*?-->\n\n/, '');          // quita el comentario de origen
const body = (p) => strip(read(p)).replace(/^# [^\n]*\n/, '');      // quita el título "# …"

// Secciones de un archivo con varios "## "
const sections = (p) => {
  const parts = strip(read(p)).replace(/^# [^\n]*\n\n/, '').split(/\n## /);
  const o = {}; parts.forEach((x, i) => { const s = i === 0 ? x.replace(/^## /, '') : x; const [h, ...r] = s.split('\n'); o[h] = r.join('\n').trimEnd(); });
  return o;
};

// README del artefacto = la guía de marca recompuesta en su orden original
const comp = strip(read('components/README.md'));
const intro = comp.replace(/^# Components\n\n/, '').split('\n\nEach component has a folder')[0];
const idx = comp.split('\n## Index\n')[1].split('\n\n## Blocks and charts in the file\n')[0];
const blocks = comp.split('\n## Blocks and charts in the file\n')[1].trimEnd();
const build = sections('guidelines/building-ui.md');
const sec = (h, txt) => `## ${h}\n\n${txt.replace(/^\n+/, '').replace(/\s+$/, '')}`;
const readme = [
  intro,
  sec('Answering "how do I build…" questions', build['Answering "how do I build…" questions']),
  sec('Setup', build['Setup']),
  sec('Content', body('foundations/content.md')),
  sec('Colour', body('foundations/color.md')),
  sec('Type', body('foundations/typography.md')),
  sec('Spacing, size and shape', body('foundations/spacing-size-shape.md')),
  sec('Depth and states', body('foundations/depth-and-states.md')),
  sec('Iconography', body('foundations/iconography.md')),
  sec('Components', idx),
  sec('Blocks and charts in the file', blocks),
  sec('Not synced', body('guidelines/not-synced.md')),
].join('\n\n') + '\n';

// Se sobrescribe sin borrar la carpeta (funciona también donde no se permite borrar archivos).
const put = (p, data) => { mkdirSync(dirname(join(out, p)), { recursive: true }); writeFileSync(join(out, p), data); };
const cp = (from, to) => { mkdirSync(dirname(join(out, to)), { recursive: true }); copyFileSync(join(root, from), join(out, to)); };

put('README.md', readme);
cp('tokens/tokens.json', 'tokens.json');
cp('css/tokens.css', 'tokens.css');
cp('css/components.css', 'components/bundle.css');
cp('preview/vdp-preview.js', 'components/bundle.js');
cp('assets/icons/lucide/README.md', 'assets/Icons/README.md');
let n = 0;
for (const d of readdirSync(join(root, 'components'), { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  for (const f of ['README.md', 'preview.html']) if (existsSync(join(root, 'components', d.name, f))) { cp(`components/${d.name}/${f}`, `components/${d.name}/${f}`); n++; }
}
console.log(`.artifact-build/project listo: README, tokens, estilos, comportamiento y ${n} archivos de componentes.`);
console.log('Los iconos (assets/icons/lucide/*.svg) se suben al artefacto como assets, no como archivos.');
