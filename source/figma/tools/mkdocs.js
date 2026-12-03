const fs = require('fs');
const pages = require('./pages.json');
const META = require('./meta.js');
const RULES = require('./rules.js');
const FILE = 'https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System';
const link = id => `${FILE}?node-id=${id.replace(':', '-')}`;
const REG = 'https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/';
const clean = s => s.replace(/\s+/g, ' ').trim();
const out = 'ds/project/components';
const index = [];
for (const p of pages) {
  const m = META[p.page]; if (!m) { console.log('no meta', p.page); continue; }
  const [Comp, file, summary, group] = m;
  const L = [];
  L.push(`# ${Comp}`, '', summary, '');
  L.push(`**In Figma:** [${p.page.trim()} page](${link(p.id)})`, '');
  L.push('## Install and import', '');
  L.push('```bash', `npx shadcn@latest add ${REG}${file}.json`, '```', '');
  if (file === 'button') L.push('This registry URL is the one the file itself gives. Add the tokens first: `npx shadcn@latest add ' + REG + 'theme.json` writes `globals.css` with both themes.', '');
  else L.push(`The file only spells out the \`theme\` and \`button\` registry items; \`${file}.json\` follows that naming pattern but is unconfirmed. Install the tokens (\`theme.json\`) first. Import from \`@/components/ui/${file}\` (the shadcn CLI default alias).`, '');
  if (RULES[Comp]) L.push(RULES[Comp], '');
  const sets = p.sets || [], singles = (p.singles || []);
  if (sets.length || singles.length) {
    L.push('## Component properties in the file', '', 'The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.', '');
    for (const s of sets) {
      const axes = Object.entries(s.axes).filter(([k]) => k).map(([k, v]) => `${k.trim()}: ${v.join(', ')}`).join(' · ');
      const bools = [...new Set(s.props.filter(x => x.type === 'BOOL').map(x => x.name.trim()))];
      L.push(`- **[${s.name}](${link(s.id)})** (${s.variants} variants) — ${axes || 'no variant axes'}${bools.length ? ` · toggles: ${bools.join(', ')}` : ''}`);
    }
    for (const s of singles) L.push(`- **[${s.name}](${link(s.id)})** — single component`);
    L.push('');
  }
  const ex = (p.secs || []).filter(s => s.kind === 'example' && s.heading && !/^(Examples|Components)$/.test(s.heading));
  if (ex.length) {
    L.push('## Examples in the file', '');
    for (const e of ex) {
      const d = clean(e.desc || '');
      L.push(`- [${clean(e.heading)}](${link(e.preview || e.id)})${d && d.length < 400 ? ' — ' + d : ''}`);
    }
    L.push('');
  }
  fs.mkdirSync(`${out}/${Comp}`, { recursive: true });
  fs.writeFileSync(`${out}/${Comp}/README.md`, L.join('\n'));
  index.push({ Comp, page: p.page.trim(), id: p.id, group, summary, file });
}
fs.writeFileSync('index.json', JSON.stringify(index, null, 1));
console.log(index.length, 'components');
