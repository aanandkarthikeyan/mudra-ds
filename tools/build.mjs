/* Builds the docs bundle (dist/site.*), the library (dist/mudra.*) and the files AI tools read.
   Run: npm install && npm run build */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import * as interactive from './interactive.mjs';
const ROOT = path.resolve(import.meta.dirname, '..');
process.chdir(ROOT);
const req = createRequire(process.env.MUDRA_DEPS ? process.env.MUDRA_DEPS + '/x.js' : import.meta.url);
const esbuild = req('esbuild'), postcss = req('postcss');
const read = f => fs.readFileSync(f, 'utf8');
const JS = ['icons', 'tokens', 'core', 'charts', 'fields', 'pages-shell', 'pages-film', 'pages-motion', 'pages-motion-lib', 'pages-icons', 'pages-foundations', 'pages-forms', 'pages-display', 'pages-sheets', 'pages-more', 'pages-ai', 'pages-brand', 'qr', 'pages-plus', 'pages-mobile', 'pages-ai-plus', 'pages-gap', 'x-meta', 'pages-x', 'pages-looks', 'pages-specs', 'pages-charts', 'pages-screens', 'pages-flow', 'pages-show', 'pages-show2', 'pages-show3', 'pages-home'].map(f => f + '.js');
const CSS = ['styles.css', 'ai.css', 'more.css', 'plus.css', 'gap.css', 'x.css', 'looks.css', 'frame.css', 'lux.css', 'show.css', 'phone.css', 'flow.css'];
const SITE = 'https://aanandkarthikeyan.github.io/mudra-ds/';
const kb = s => (Buffer.byteLength(s) / 1024).toFixed(0) + ' KB (' + (gzipSync(s).length / 1024).toFixed(0) + ' KB gzip)';
fs.mkdirSync('dist', { recursive: true });
interactive.meta();

/* 1. Load the docs in a sandbox to read the page list and the tokens */
const stub = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : k === 'length' ? 0 : k === 'forEach' ? () => {} : k in t ? t[k] : stub(), set: (t, k, v) => (t[k] = v, true), apply: () => stub(), construct: () => stub() });
let tokenCss = '';
const doc = new Proxy({}, { get: (_, k) => k === 'createElement' ? () => ({ style: {}, dataset: {}, classList: stub(), setAttribute() {}, appendChild() {}, set textContent(v) { if (this.id === 'tokens') tokenCss = v; } }) : stub() });
const sand = { HTMLElement: class {}, document: doc, console, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} }, sessionStorage: { getItem: () => null, setItem() {} }, location: { hash: '' }, navigator: {}, addEventListener() {}, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, requestAnimationFrame: () => 0, IntersectionObserver: stub(), ResizeObserver: stub(), MutationObserver: stub(), getComputedStyle: stub(), CSS: { supports: () => false }, Intl, performance: { now: () => 0 }, history: stub() };
sand.window = sand.globalThis = sand;
vm.runInNewContext(JS.map(read).join('\n;\n') + '\n;window.__o={PAGES,SECTIONS,SPEC};', sand);
const { PAGES, SECTIONS } = sand.__o, DS = sand.DS;

/* 2. CSS: drop declarations a later identical selector overrides, and rules whose classes appear nowhere */
const source = JS.map(read).join('\n') + read('index.html') + read('src/mudra.js') + read('tools/build.mjs').replace(/const KEEP[\s\S]*?;/, '');
const words = new Set(source.match(/[A-Za-z_][\w-]*/g));
const dynamic = [...source.matchAll(/([a-z][\w]*-)(?:\$\{|["'`]\s*\+)/g)].map(m => m[1]);
const usedClass = c => words.has(c) || dynamic.some(p => c.startsWith(p));
const removed = new Set();
const clean = css => {
  const root = postcss.parse(css), seen = new Map();
  root.walkComments(c => c.remove());
  const where = n => { let k = ''; for (let p = n.parent; p && p.type !== 'root'; p = p.parent) k = (p.name || p.selector || '') + '(' + (p.params || '').replace(/\s/g, '') + ')' + k; return k; };
  root.walkRules(r => {
    if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
    const keep = r.selectors.filter(s => (s.replace(/:not\([^)]*\)/g, '').match(/\.[A-Za-z_][\w-]*/g) || []).every(c => usedClass(c.slice(1)) || (removed.add(c), false)));
    if (!keep.length) { r.remove(); return; }
    r.selectors = keep;
    const key = where(r) + '|' + r.selector.replace(/\s+/g, ' ');
    const live = seen.get(key) || new Map();
    r.each(d => { if (d.type !== 'decl') return; const k = d.prop + (d.important ? '!' : ''), old = live.get(k); if (old && old.parent !== r) old.remove(); live.set(k, d); });
    seen.set(key, live);
  });
  root.walkRules(r => { if (!r.nodes.length) r.remove(); });
  root.walkAtRules(a => { if (a.nodes && !a.nodes.length) a.remove(); });
  return root;
};
const min = (code, loader) => esbuild.transformSync(code, { minify: true, loader, target: loader === 'css' ? ['chrome110', 'safari16', 'firefox110'] : 'es2022', legalComments: 'none' }).code;
const before = CSS.map(read).join('\n'), siteRoot = clean(before);
const site = min(siteRoot.toString(), 'css');
fs.writeFileSync('dist/site.css', site);

/* 3. Library CSS: the same rules without the documentation shell */
const KEEP = /^\.(s|p|ml|cat|rl|ts|fd|xd|xg|lk|hm|hb|ft|sec)-|^\.(sec|hm|hub|ink|demo|catalog|redline|spec-stage|illo|illo-grid|gcard|guide|grid-states|cblock|demo-code|phone|phones|notch|hero|stat|stats|swatch|sw|ic-grid|motion-track|ai-files|toc|nav-open)(?![\w-])/;
const lib = siteRoot.clone();
lib.walkRules(r => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; const s = r.selectors.filter(x => !/^(html|body::before)$/.test(x) && !(x.match(/\.[A-Za-z_][\w-]*/g) || []).some(c => KEEP.test(c))); s.length ? r.selectors = s : r.remove(); });
lib.walkAtRules(a => { if (a.nodes && !a.nodes.length) a.remove(); });
const tokens = min(tokenCss, 'css');
fs.writeFileSync('dist/tokens.css', '/* Mudra tokens 1.3.0 */\n' + tokens);
const mudra = '/* Mudra 1.3.0 · ' + SITE + ' */\n' + tokens + min(lib.toString(), 'css');
fs.writeFileSync('dist/mudra.css', mudra);
/* Readable source for every Motion library tile, with only the helpers it needs */
{
  const src = read('pages-motion-lib.js'), top = src.slice(0, src.indexOf('const R = {')), help = {};
  for (const part of top.split(/\n(?=const )/).slice(1)) { const m = part.match(/^const ([$\w]+) =/); if (m) help[m[1]] = part.trim().replaceAll(' / ctl.speed', ''); }
  delete help.ctl;
  help.ez = `const ez = ${JSON.stringify(DS.MOTION.easing)};`;
  help.spring = "const spring = 'cubic-bezier(.34,1.56,.64,1)';";
  help.still = "const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;";
  help.$ = 'const $ = (s, q) => s.querySelector(q);';
  help.$$ = 'const $$ = (s, q) => [...s.querySelectorAll(q)];';
  const uses = { $: t => /(^|[^$\w])\$\(/.test(t), $$: t => /(^|[^$\w])\$\$\(/.test(t) };
  const has = (n, t) => uses[n] ? uses[n](t) : new RegExp(`(^|[^\\w$.'-])${n}[^\\w':-]`).test(t);
  const out = {};
  for (const [k, r] of Object.entries(sand.MLR)) {
    if (!r[3]) continue;
    const fn = `const play = ${r[3]};`.replaceAll(' / ctl.speed', ''), need = new Set(); let text = fn, before;
    do { before = need.size; for (const n in help) if (!need.has(n) && has(n, text)) { need.add(n); text += '\n' + help[n]; } } while (need.size > before);
    out[k] = [...Object.keys(help).filter(n => need.has(n)).map(n => help[n]), fn].join('\n');
  }
  fs.writeFileSync('dist/motion.json', JSON.stringify(out));
}
const libJs = min(read('src/mudra.js') + read('charts.js') + read('fields.js'), 'js');
fs.writeFileSync('dist/mudra.js', '/* Mudra 1.3.0 */\n' + libJs);

/* 4. Docs JS in one file */
const js = JS.map(read).join('\n;\n'), siteJs = min(js, 'js');
fs.writeFileSync('dist/site.js', siteJs);

/* 5. Tokens in the W3C design token format */
const ref = v => typeof v === 'string' ? v : JSON.stringify(v);
const vars = block => Object.fromEntries([...block.matchAll(/--([\w-]+):([^;}]+)/g)].map(m => [m[1], m[2].trim()]));
const blocks = [...tokenCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
const pick = t => Object.assign({}, ...blocks.filter(b => t.test(b[1])).map(b => vars(b[2])));
const kind = (k, v) => /^#|^rgba?\(|^hsl/.test(v) ? 'color' : /duration/.test(k) ? 'duration' : /ease/.test(k) && /^cubic/.test(v) ? 'cubicBezier' : /^font-(heading|body|mono)/.test(k) ? 'fontFamily' : /shadow/.test(k) ? 'shadow' : /^-?[\d.]+px$/.test(v) ? 'dimension' : /^[\d.]+$/.test(v) ? 'number' : undefined;
const w3c = o => Object.fromEntries(Object.entries(o).map(([k, v]) => { const a = v.match(/^var\(--([\w-]+)\)$/), t = kind(k, v); return [k, { $value: a ? `{base.${a[1]}}` : t === 'cubicBezier' ? (v.match(/[\d.-]+/g) || []).map(Number) : ref(v), ...(t && !a ? { $type: t } : {}) }]; }));
const all = pick(/:root\s*$|:root,/), dark = pick(/^\s*\[data-mode=dark\]/);
const light = Object.fromEntries(Object.keys(dark).filter(k => k in all).map(k => [k, all[k]]));
fs.writeFileSync('dist/tokens.json', JSON.stringify({ $description: 'Mudra design tokens 1.3.0. CSS variable names match the keys.', base: w3c(Object.fromEntries(Object.entries(all).filter(([k]) => !(k in dark)))), light: w3c(light), dark: w3c(dark) }, null, 1));

/* 6. Component facts and the text files AI tools read */
const text = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const facts = PAGES.map(p => ({ id: p.id, name: p.title, section: (SECTIONS.find(s => s.groups.includes(p.group)) || {}).name || p.group, group: p.group, keywords: (p.keys || '').split(' ').filter(Boolean), description: text(p.intro), do: ((p.usage || {}).do || []).map(text), dont: ((p.usage || {}).dont || []).map(text), accessibility: (p.a11y || []).map(text), url: SITE + '#' + p.id }));
fs.writeFileSync('dist/components.json', JSON.stringify(facts, null, 1));
const groups = [...new Set(facts.map(f => f.group))];
const head = `# Mudra\n\n> A design system built for people and for AI: ${facts.length} pages of components, patterns and foundations, with light and dark themes, for web and mobile.\n\n- Styles: ${SITE}dist/mudra.css, behaviours: ${SITE}dist/mudra.js\n- Tokens: ${SITE}dist/tokens.json, component facts: ${SITE}dist/components.json\n- Use CSS variables such as var(--primary-default), never raw hex. Dark theme: data-mode="dark" on <html>.\n- Headings use var(--font-heading), everything else var(--font-body). One primary button per view.\n`;
fs.writeFileSync('llms.txt', head + groups.map(g => `\n## ${g}\n\n` + facts.filter(f => f.group === g).map(f => `- [${f.name}](${f.url}): ${f.description}`).join('\n')).join('\n') + '\n');
fs.writeFileSync('llms-full.txt', head + facts.map(f => `\n## ${f.name}\n\n${f.description}\n` + [['Do', f.do], ['Don’t', f.dont], ['Accessibility', f.accessibility]].filter(x => x[1].length).map(x => `\n${x[0]}:\n` + x[1].map(t => '- ' + t).join('\n')).join('\n')).join('\n') + '\n');

/* 7. Icons as tree-shakeable SVG strings: import { Home01, Home01Filled } from 'mudra-ui/icons' */
const full = { window: { ICONS: {} }, Object }; full.ICONS = full.window.ICONS;
const core = { window: {}, Object }; vm.runInNewContext(read('icons.js'), core); full.window.ICONS = { ...core.window.ICONS };
vm.runInNewContext(read('icons-full.js'), full);
const names = Object.keys(full.window.ICONS).sort();
sand.ICONS = sand.window.ICONS = full.window.ICONS;
const paths = vm.runInNewContext('(n,f)=>iconPaths(n,f)', Object.assign(vm.createContext(sand)));
const open = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">';
fs.writeFileSync('dist/icons.mjs', '/* Hugeicons free, MIT */\n' + names.map(n => `export const ${n}=${JSON.stringify(open + paths(n) + '</svg>')};\nexport const ${n}Filled=${JSON.stringify(open + paths(n, 1) + '</svg>')};`).join('\n') + '\n');

/* 8. Interactive components */
const X = interactive.compile({ paths, light: all, dark, esbuild, SITE });

console.log('x.js      ', X.list.length, 'components', kb(X.out));
console.log('site.css  ', kb(before), '->', kb(site));
console.log('site.js   ', kb(js), '->', kb(siteJs));
console.log('mudra.css ', kb(mudra), ' mudra.js', kb(libJs), ' icons', names.length);
console.log('pages', facts.length, ' tokens', Object.keys(all).length, 'dark', Object.keys(dark).length);
if (process.argv.includes('-v')) console.log('removed classes:', [...removed].join(' '));

/* Fresh files after every release: phones keep old copies for a while otherwise */
{
  const { createHash } = await import('node:crypto');
  const hash = f => createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
  fs.writeFileSync('index.html', read('index.html').replace(/dist\/(site\.(?:css|js))(\?v=\w+)?/g, (_, f) => `dist/${f}?v=${hash('dist/' + f)}`));
}
