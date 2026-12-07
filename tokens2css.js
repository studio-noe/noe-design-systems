// tokens.json -> tokens.css.  node tokens2css.js <system-folder>
const fs = require('fs'), dir = process.argv[2], t = JSON.parse(fs.readFileSync(dir + '/tokens.json', 'utf8'));
const out = [`/* ${t.name} : tokens.json 에서 만든 파일. 고치려면 tokens.json 을 고치고 다시 만든다 */`];
for (const f of t.type.fonts)
  out.push(`@font-face{font-family:"${f.family}";src:url("${f.file}") format("woff2");font-weight:${f.weight};font-style:${f.style};font-display:swap}`);
out.push(':root{');
for (const [k, v] of Object.entries(t.type.families)) out.push(`  --font-${k}:${v};`);
for (const g of ['color', 'spacing', 'radius', 'shadow', 'opacity', 'fluid'])
  for (const x of t[g].tokens) out.push(`  --${x.name}:${x.value.replace(/\{([\w-]+)\}/g, 'var(--$1)')};`);  // {purple-card} 같은 별칭
out.push('}');
for (const g of t.type.groups) for (const s of g.styles)
  out.push(`.t-${s.name}{font-family:var(--font-${g.family});font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight}${s.letterSpacing ? ';letter-spacing:' + s.letterSpacing : ''}}`);
fs.writeFileSync(dir + '/tokens.css', out.join('\n') + '\n');
