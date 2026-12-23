/* Interactive components: x/*.html is the only source.
   meta()    writes x-meta.js, the list the docs pages need up front
   compile() writes dist/x.js, loaded only on pages that show the components, and r/<id>.json for the shadcn command line */
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(f, 'utf8');
const GROUPS = ['Animated buttons', 'Micro-interactions', 'Fintech in motion', 'Moving cards', 'Moving text', 'Moving navigation', 'Backgrounds', 'Pointer and scroll', 'Liquid Glass'];

const control = s => {
  const p = s.trim().split(/\s+/);
  return p[0] === 'range' ? { type: 'range', v: p[1], label: p[2], min: +p[3], max: +p[4], step: +p[5], value: +p[6] } : { type: p[0] };
};
function parse(file) {
  const s = read('x/' + file), id = file.replace('.html', ''), m = {};
  for (const l of s.match(/<!--([\s\S]*?)-->/)[1].trim().split('\n')) m[l.slice(0, l.indexOf(':'))] = l.slice(l.indexOf(':') + 1).trim();
  const css = (s.match(/<style>\n([\s\S]*?)<\/style>/) || [])[1] || '', js = (s.match(/<script>\n([\s\S]*?)<\/script>/) || [])[1] || '';
  const html = s.replace(/<!--[\s\S]*?-->/, '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script>[\s\S]*?<\/script>/, '').trim();
  const cls = html.match(/^<[^>]*class="([^"]*)"/)[1].split(' ').filter(c => c.startsWith('mx-') && c !== 'mx-btn').pop();
  const fn = (js.match(/function (\w+)\(root/) || [])[1];
  if (!GROUPS.includes(m.group)) throw new Error(id + ': unknown group ' + m.group);
  if (js && !fn) throw new Error(id + ': no function');
  return { id, ...m, controls: (m.controls || '').split(',').filter(s => s.trim()).map(control), html, css, js, fn, cls };
}
const load = () => fs.readdirSync('x').filter(f => /^[a-z0-9-]+\.html$/.test(f)).map(parse).sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group));

export function meta() {
  const list = load().map(({ html, css, js, fn, cls, ...m }) => ({ ...m, bg: m.bg ? 1 : undefined, live: js ? 1 : undefined, tags: [...new Set(html.match(/<(button|input|a|nav)\b/g) || [])].map(t => t.slice(1)) }));
  fs.writeFileSync('x-meta.js', '/* Generated from x/*.html by tools/interactive.mjs */\nwindow.XM=' + JSON.stringify(list) + ';window.XG=' + JSON.stringify(GROUPS) + ';\n');
}

export function compile({ paths, light, dark, esbuild, SITE }) {
  const open = (n, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true">`;
  const scene = read('x/_scene.svg').trim(), btn = read('x/_btn.css').trim();
  const icons = s => s.replaceAll('{{scene}}', scene).replace(/\{\{(\w+) (\d+)( f)?\}\}/g, (_, n, size, f) => { const p = paths(n, f ? 1 : 0); if (!p || p.includes('d=""')) throw new Error('No icon ' + n); return open(n, size) + p + '</svg>'; });
  const helperSrc = read('x/_helpers.js'), helpers = {};
  for (const m of helperSrc.matchAll(/(\/\*[^*]*\*\/\n)((?:const|function) (\w+)[\s\S]*?\n(?=\n|$))/g)) helpers[m[3]] = (m[1] + m[2]).trim();
  const value = (v, set, n = 0) => n > 9 ? v : v.replace(/calc\((\d+)px \* var\(--rs,1\)\)/g, '$1px').replace(/var\(--([\w-]+)\)/g, (_, k) => value(set[k] ?? light[k] ?? '', set, n + 1));
  const round = css => css.replace(/([{;])border-radius:([^;}]+)/g, (m, a, v) => /%|\b\d{2,}9px|\b99px|\b9px|999/.test(v) ? `${a}border-radius:${v};corner-shape:round` : m);
  const make = vm.runInNewContext(read('x/_make.js') + ';({toJsx,reactSource,cssSource,startLine,pageSource})', {});
  const list = load().map(c => {
    const html = icons(c.html);
    /* Two buttons on one page both bring .mx-btn. The extra class keeps each button's own rules on top. */
    const strong = css => html.startsWith(`<button class="mx-btn ${c.cls}"`) ? css.replace(new RegExp(`(?<![\\w-])\\.${c.cls}(?![\\w-])`, 'g'), `.mx-btn.${c.cls}`) : css;
    const css = round(strong(c.css).replace('/* @use btn */', btn));
    let own = icons(c.js).trim(), need = [], grow = true;
    while (grow) { grow = false; for (const h in helpers) if (!need.includes(h) && new RegExp(`\\b${h}\\(`).test(own + need.map(n => helpers[n]).join())) { need.unshift(h); grow = true; } }
    need = Object.keys(helpers).filter(h => need.includes(h));
    const all = css + html + own + (own ? need.map(n => helpers[n]).join() : '');
    const used = [...new Set([...all.matchAll(/--([\w-]+)/g)].map(m => m[1]))].filter(k => k in light && !new RegExp(`[{;]--${k}:`).test(css));
    const block = (set, only) => used.filter(k => !only || value(dark[k] ?? '', dark) && value(dark[k] ?? light[k], dark) !== value(light[k], light)).map(k => `--${k}:${value(set[k] ?? light[k], set)}`).join(';');
    const night = block(dark, 1), s = '.' + c.cls;
    const tokens = `/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */\n${used.length ? `${s}{${block(light)}}\n` : ''}${night ? `:is(.dark,[data-mode=dark],[data-theme=dark]) ${s}{${night}}\n` : ''}@supports(corner-shape:squircle){${s},${s} *{corner-shape:superellipse(1.4)}}\n@media(prefers-reduced-motion:reduce){${s},${s} *,${s} ::before,${s} ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}\n${/\bbox-sizing/.test(css) ? '' : `${s},${s} *{box-sizing:border-box}\n`}`;
    return { ...c, html, css, own, need, js: own && [...need.map(n => helpers[n]), own].join('\n\n'), tokens };
  });
  /* the lazy bundle: strings to copy + the live functions */
  const data = list.map(c => `X[${JSON.stringify(c.id)}]={h:${JSON.stringify(c.html)},c:${JSON.stringify(c.css.trim())},t:${JSON.stringify(c.tokens)},j:${JSON.stringify(c.own)},n:${JSON.stringify(c.need)},k:${JSON.stringify(c.cls)},p:${JSON.stringify(c.fn || '')},f:${c.fn ? `(()=>{${c.own};return ${c.fn}})()` : 'null'}};`).join('\n');
  const src = `(()=>{const X=window.X={};\n${helperSrc}\nconst H=${JSON.stringify(helpers)};\n${data}\n${read('x/_make.js')}\nconst full=m=>{const d=X[m.id];return {...m,html:d.h,css:d.c,tokens:d.t,cls:d.k,fn:d.p,js:d.j&&[...d.n.map(n=>H[n]),d.j].join('\\n\\n')}};\nwindow.XCODE={react:(m,ts)=>reactSource(full(m),ts),css:m=>cssSource(full(m)),html:m=>full(m).html,js:m=>startLine(full(m)),page:(m,mode)=>pageSource(full(m),mode)};})();`;
  const out = esbuild.transformSync(src, { minify: true, target: 'es2022' }).code;
  fs.writeFileSync('dist/x.js', out);
  fs.rmSync('r', { recursive: true, force: true }); fs.mkdirSync('r');
  for (const c of list) {
    const item = { $schema: 'https://ui.shadcn.com/schema/registry-item.json', name: c.id, type: 'registry:component', title: c.title, description: c.about, docs: `See it move: ${SITE}#x-${c.id}`, files: [
      { path: `mudra/${c.id}.tsx`, type: 'registry:component', target: `components/mudra/${c.id}.tsx`, content: make.reactSource(c, true) },
      { path: `mudra/${c.id}.css`, type: 'registry:file', target: `components/mudra/${c.id}.css`, content: make.cssSource(c) }] };
    fs.writeFileSync(`r/${c.id}.json`, JSON.stringify(item, null, 1));
  }
  fs.writeFileSync('r/registry.json', JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'mudra', homepage: SITE, items: list.map(c => ({ name: c.id, type: 'registry:component', title: c.title, description: c.about })) }, null, 1));
  return { list, out, make };
}
