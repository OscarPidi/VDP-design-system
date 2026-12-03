#!/usr/bin/env node
// Genera css/tokens.css a partir de tokens/tokens.json, con el mismo formato que escribe
// el artefacto Design System de claude.ai. Sin dependencias.
// Uso:  node scripts/build-tokens-css.mjs          → escribe css/tokens.css
//       node scripts/build-tokens-css.mjs --check  → solo comprueba que css/tokens.css está al día
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokensPath = join(root, 'tokens', 'tokens.json');
const cssPath = join(root, 'css', 'tokens.css');
const t = JSON.parse(readFileSync(tokensPath, 'utf8'));

const esc = (n) => n.replace(/\./g, '\\.');
const note = (u) => (u ? ` /* ${String(u).replace(/\*\//g, '* /')} */` : '');
const themes = t.color.themes.map((x) => x.id);
const first = themes[0];
const colorVal = (v, theme) => {
  const raw = typeof v === 'string' ? v : (v[theme] ?? v[first]);
  return /^\{.+\}$/.test(raw) ? `var(--${esc(raw.slice(1, -1))})` : raw;
};
const shadowVal = (v, theme) => (typeof v === 'string' ? v : (v[theme] ?? v[first]));

const L = [];
L.push(`/* ${t.name} — generated from tokens.json */`);
L.push(`:root, [data-theme="${first}"] {`);
for (const c of t.color.tokens) L.push(`  --${esc(c.name)}: ${colorVal(c.value, first)};${note(c.usage)}`);
for (const s of (t.shadow?.tokens || [])) L.push(`  --${esc(s.name)}: ${shadowVal(s.value, first)};${note(s.usage)}`);
L.push('}');
for (const th of themes.slice(1)) {
  L.push(`[data-theme="${th}"] {`);
  for (const c of t.color.tokens) L.push(`  --${esc(c.name)}: ${colorVal(c.value, th)};`);
  for (const s of (t.shadow?.tokens || [])) if (typeof s.value !== 'string') L.push(`  --${esc(s.name)}: ${shadowVal(s.value, th)};`);
  L.push('}');
}
L.push(':root {');
const skip = new Set(['name', 'version', 'meta', 'color', 'type', 'shadow']);
for (const [fam, val] of Object.entries(t)) {
  if (skip.has(fam) || !val || !Array.isArray(val.tokens)) continue;
  for (const x of val.tokens) L.push(`  --${esc(x.name)}: ${x.value};${note(x.usage)}`);
}
for (const [k, v] of Object.entries(t.type.families)) L.push(`  --font-${k}: ${v};`);
for (const g of t.type.groups) for (const s of g.styles) {
  const fam = s.family || g.family;
  L.push(`  --text-${esc(s.name)}: ${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${fam});${note(s.usage)}`);
}
L.push('}');
for (const g of t.type.groups) for (const s of g.styles) {
  const fam = s.family || g.family;
  L.push(`.${esc(s.name)} {`, `  font-family: var(--font-${fam});`, `  font-size: ${s.fontSize};`, `  line-height: ${s.lineHeight};`, `  font-weight: ${s.fontWeight};`, `  letter-spacing: ${s.letterSpacing ?? 0};`, '}');
}
for (const f of (t.type.fonts || [])) {
  const file = f.file.includes('/') ? f.file : `fonts/${f.file}`;
  L.push('@font-face {', `  font-family: "${f.family}";`, `  src: url("../${file}");`, `  font-weight: ${f.weight || 400};`, `  font-style: ${f.style || 'normal'};`, '  font-display: swap;', '}');
}
const out = L.join('\n') + '\n';

if (process.argv.includes('--check')) {
  const cur = readFileSync(cssPath, 'utf8');
  if (cur !== out) { console.error('css/tokens.css no coincide con tokens/tokens.json. Ejecuta: node scripts/build-tokens-css.mjs'); process.exit(1); }
  console.log('css/tokens.css está al día.');
} else {
  writeFileSync(cssPath, out);
  console.log(`css/tokens.css generado (${t.color.tokens.length} colores, ${themes.length} temas).`);
}
