/* Turns one component into the code people copy. Used by the build (registry files) and by the site (code tabs).
   c = { id, fn, cls, html, css, js, tokens, controls } */
const VOID = /^(input|img|br|hr|path|circle|rect|ellipse|line|polyline|polygon|stop|use|meta)$/i;
const ATTR = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', autocomplete: 'autoComplete', inputmode: 'inputMode', viewbox: 'viewBox', value: 'defaultValue', checked: 'defaultChecked' };
const camel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const styleObject = s => '{{ ' + s.split(/;(?![^(]*\))/).map(d => d.trim()).filter(Boolean).map(d => {
  const i = d.indexOf(':'), k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
  return `${k.startsWith('--') ? `'${k}'` : camel(k)}: ${JSON.stringify(v).replace(/^"|"$/g, "'").replace(/\\"/g, '"')}`;
}).join(', ') + ' }}';
function toJsx(html) {
  let depth = 2;
  const out = [], pad = () => '  '.repeat(depth);
  const parts = html.match(/<[^>]+>|[^<]+/g) || [];
  for (const p of parts) {
    if (p.startsWith('<!--')) continue;
    if (p.startsWith('</')) { depth--; out.push(pad() + p); continue; }
    if (!p.startsWith('<')) {
      const t = p.replace(/\s+/g, ' ');
      if (t.trim()) out.push(pad() + (/^ | $/.test(t) || /[{}]/.test(t) ? `{${JSON.stringify(t.replace(/&amp;/g, '&').replace(/&nbsp;/g, '\u00a0'))}}` : t));
      continue;
    }
    const name = p.match(/^<([\w-]+)/)[1], self = /\/>$/.test(p) || VOID.test(name);
    const attrs = [...p.slice(name.length + 1).replace(/\/?>$/, '').matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, k, v]) => {
      let key = ATTR[k.toLowerCase()] || (/^(data|aria)-/.test(k) ? k : camel(k.replace(':', '-')));
      if ((key === 'defaultValue' || key === 'defaultChecked') && !/^(input|textarea|select)$/i.test(name)) key = k;
      if (v === undefined) return /^(data|aria)-/.test(k) ? `${key}=""` : key;
      if (k === 'style') return `style=${styleObject(v)}`;
      return /^-?\d+(\.\d+)?$/.test(v) && !/^(aria|data)-/.test(k) && k !== 'd' ? `${key}={${v}}` : `${key}="${v}"`;
    });
    out.push(`${pad()}<${[name, ...attrs].join(' ')}${self ? ' /' : ''}>`);
    if (!self) depth++;
  }
  return out.join('\n');
}
const Pascal = id => id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
const propName = v => camel(v.replace(/^--/, ''));
/* React version: same function, started in an effect and cleaned up when the component goes away */
function reactSource(c, ts) {
  const name = Pascal(c.id), ranges = c.controls.filter(k => k.type === 'range'), size = c.controls.some(k => k.type === 'size'), color = c.controls.some(k => k.type === 'color');
  const props = [size && 'size', color && 'color', ...ranges.map(r => propName(r.v))].filter(Boolean);
  const vars = [color && `'--mx-color': color`, ...ranges.map(r => `'${r.v}': ${propName(r.v)}`)].filter(Boolean);
  let jsx = toJsx(c.html), first = jsx.slice(0, jsx.indexOf('\n') < 0 ? undefined : jsx.indexOf('\n'));
  const css = vars.length ? `{{ ${vars.join(', ')}, ...style }}` : null;
  const old = first.match(/ style=\{\{ (.*?) \}\}/);
  let head = first.replace(/className="([^"]*)"/, (_, k) => 'className={`' + k + (size ? " ${size}" : '') + ' ${className}`}').replace(/ style=\{\{ .*? \}\}/, '');
  const st = old && css ? `{{ ${old[1]}, ${vars.join(', ')}, ...style }}` : old ? `{{ ${old[1]}, ...style }}` : css;
  head = head.replace(/(\s*\/?>)$/, `${c.js ? ' ref={ref}' : ''}${st ? ` style=${st}` : ''} {...props}$1`);
  jsx = head + jsx.slice(first.length);
  const args = [...props.map(p => p === 'size' ? "size = ''" : p), "className = ''", ...(st ? ['style'] : []), '...props'].join(', ');
  const types = ts ? `\ntype Props = React.HTMLAttributes<HTMLElement> & {${[size && " size?: '' | 'sm' | 'lg'", color && ' color?: string', ...ranges.map(r => ` ${propName(r.v)}?: number`)].filter(Boolean).map(t => t + ';').join('')} };\n` : '';
  return `${ts ? '// @ts-nocheck\n// The props are typed. The animation code is plain JavaScript.\n' : ''}'use client';\n${ts ? 'import * as React from \'react\';\n' : ''}${c.js ? "import { useEffect, useRef } from 'react';\n" : ''}import './${c.id}.css';\n${types}\n${c.js ? c.js.trim() + '\n\n' : ''}export default function ${name}({ ${args} }${ts ? ': Props' : ''}) {\n${c.js ? `  const ref = useRef(null);\n  useEffect(() => {\n    const el = ref.current, before = el.innerHTML, stop = new AbortController();\n    ${c.fn}(el, stop.signal);\n    return () => { stop.abort(); el.innerHTML = before; };\n  }, []);\n` : ''}  return (\n${jsx}\n  );\n}\n`;
}
const cssSource = c => `${c.tokens}\n${c.css.trim()}\n`;
const startLine = c => c.js ? `${c.js.trim()}\n\ndocument.querySelectorAll('.${c.cls}').forEach(el => ${c.fn}(el, new AbortController().signal));` : '';
/* A complete page: save it, open it, it runs */
const pageSource = (c, mode) => `<!doctype html>\n<html lang="en"${mode === 'dark' ? ' data-mode="dark"' : ''}>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width">\n<title>${c.title} · Mudra</title>\n<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Literata:opsz,wght@7..72,400..500&display=swap" rel="stylesheet">\n<style>\n*{box-sizing:border-box}\nbody{margin:0;min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:24px;background:${mode === 'dark' ? '#0b0d12' : '#f7f8fa'}}\n${cssSource(c)}</style>\n<body>\n${c.html}\n${c.js ? `<script>\n${startLine(c)}\n</script>\n` : ''}</body>\n</html>\n`;
