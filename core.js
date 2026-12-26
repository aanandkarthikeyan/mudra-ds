/* Mudra — docs engine: helpers, page registry, router, nav, search, interactive behaviours. */
/* Icons are stored as "body~detail" path data. Outline draws both; filled fills the body and knocks the detail out. */
let maskN = 0;
const iconPaths = (n, fill) => {
  const [b, d] = (ICONS[n] || '~').split('~');
  const st = 'stroke-linecap="round" stroke-linejoin="round"';
  if (!fill) return `<path d="${b}${d}" stroke="currentColor" stroke-width="1.5" ${st}/>`;
  if (!b) return `<path d="${d}" stroke="currentColor" stroke-width="2.25" ${st}/>`;
  if (!d) return `<path d="${b}" fill="currentColor" stroke="currentColor" stroke-width="1.5" ${st}/>`;
  const m = 'im' + (++maskN);
  return `<mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" ${st}><path d="${d}" stroke="#fff"/><path d="${b}" fill="#fff" stroke="#fff"/><clipPath id="${m}c"><path d="${b}"/></clipPath><path d="${d}" stroke="#000" clip-path="url(#${m}c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#${m})"/>`;
};
const I = (n, s = 20, cls = '', fill) => `<svg class="i ${cls}" data-i="${n}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${iconPaths(n, fill)}</svg>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PAGES = [];
const GROUPS = [];
function group(name, icon, desc) { GROUPS.push({ name, icon, desc }); }
function reg(p) { p.group = GROUPS[GROUPS.length - 1].name; PAGES.push(p); }

let demoN = 0;
/* A live preview frame. Each frame can flip its own theme, preview at a phone width, and show its markup. */
function demo(title, html, o = {}) {
  const id = 'd' + (++demoN);
  const code = o.code || html;
  const pop = o.pad && html.includes('pop-wrap') && +(o.pad.match(/(\d+)px$/) || [])[1] >= 200;   /* overlays: show them open, and size the stage to the panel */
  if (pop) html = html.replace('class="pop-wrap', 'class="pop-wrap open');
  return `<figure class="demo${pop ? ' fit-pop' : ''}" id="${id}" data-title="${esc(title)}">
  <div class="demo-bar"><span class="t">${title}</span>
    <div class="seg-mini" role="group" aria-label="Preview theme"><button data-dmode="light" title="Light preview" aria-label="Light preview">${I('Sun03', 15)}</button><button data-dmode="dark" title="Dark preview" aria-label="Dark preview">${I('Moon02', 15)}</button></div>
    ${o.vp === false ? '' : `<div class="seg-mini" role="group" aria-label="Preview width"><button data-vp="web" class="on" title="Web" aria-label="Web width">${I('Computer', 15)}</button><button data-vp="mobile" title="Mobile" aria-label="Mobile width">${I('SmartPhone01', 15)}</button></div>`}
    <div class="seg-mini"><button data-code title="Show code">${I('Command', 15)}<span>Code</span></button></div>
  </div>
  <div class="demo-stage ${o.bg || ''}" style="${o.pad != null ? 'padding:' + o.pad : ''}"><div class="demo-inner" style="${o.max ? 'max-width:' + o.max : ''}">${html}</div></div>
  <div class="demo-code"><button class="btn xs outline copy" data-copy>${I('Copy01', 14)} Copy</button><pre><code>${esc(tidy(code).replaceAll('src="photos/', 'src="' + PHOTO_URL))}</code></pre></div>
</figure>`;
}
function tidy(h) { return h.replace(/<svg class="i[^"]*" width="(\d+)"[^>]*>[\s\S]*?<\/svg>/g, (m, s) => `<Icon size={${s}} />`).replace(/\n\s*\n/g, '\n').replace(/>\s*</g, '>\n<').trim(); }
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/* Heading on the left, content on the right (stacked on small screens) */
const PHOTO_URL = 'https://aanandkarthikeyan.github.io/mudra-ds/photos/';
const photo = (n, alt = '') => `<img class="ph-img" src="photos/${n}.webp" alt="${alt}" loading="lazy">`;
const sec = (title, desc, body) => `<section class="sec"><div class="sec-h"><h2 id="${slug(title)}">${title}</h2>${desc ? `<p class="d">${desc}</p>` : ''}</div>${body ? `<div class="sec-b">${body}</div>` : ''}</section>`;
const states = (list, cls = '') => `<div class="grid-states ${cls}">${list.map(([l, h, c]) => `<div class="st ${c || ''}"><span class="l">${l}</span>${h}</div>`).join('')}</div>`;
const usage = u => `<div class="guide">${u.when ? `<div class="gcard when"><h4>${I('InformationCircle', 18)}When to use</h4><ul>${u.when.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}${u.do ? `<div class="gcard do"><h4>${I('CheckmarkCircle02', 18)}Do</h4><ul>${u.do.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}${u.dont ? `<div class="gcard dont"><h4>${I('CancelCircle', 18)}Don’t</h4><ul>${u.dont.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}</div>`;
const table = (head, rows, cls = 'doc') => `<div class="tbl-wrap"><table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const tk = n => `<code class="tk">${n}</code>`;
const codeBlock = (txt, lang = '') => `<div class="cblock"><div class="cbh"><span>${lang}</span><button class="btn xs ghost" data-copy>${I('Copy01', 14)} Copy</button></div><pre><code>${esc(txt.replaceAll('src="photos/', 'src="' + PHOTO_URL))}</code></pre></div>`;

/* Site sections (top bar) → groups (side nav) → pages. */
const SECTIONS = [
  { id: 'start', name: 'Get started', groups: ['Get started'] },
  { id: 'x', name: 'Interactive', groups: ['Explore', 'Animated buttons', 'Micro-interactions', 'Fintech in motion', 'Moving cards', 'Moving text', 'Moving navigation', 'Backgrounds', 'Pointer and scroll', 'Liquid Glass'] },
  { id: 'found', name: 'Foundations', groups: ['Foundations', 'Motion'] },
  { id: 'comp', name: 'Components', groups: ['Overview', 'Forms', 'Data display', 'Tables', 'Feedback', 'Overlays', 'Navigation', 'Mobile', 'Fintech'] },
  { id: 'pat', name: 'Patterns', groups: ['App screens', 'Data visualisation', 'Illustrations & banners'] },
  { id: 'ai', name: 'AI', groups: ['Conversation', 'Trust & safety', 'Agents', 'In your product', 'AI patterns'] },
];
const sectionOf = p => SECTIONS.find(s => s.groups.includes(p.group)) || SECTIONS[0];
const hasTabs = p => ['comp', 'pat', 'ai'].includes(sectionOf(p).id) && p.id !== 'components' && p.id !== 'illustrations';
/* On-screen keyboards for phone previews: keyboard("text" | "email" | "num") */
{
const key = (k, c = '') => `<button class="${c}" ${/^</.test(k) ? '' : `data-k="${k}"`} tabindex="-1">${k}</button>`;
const kbd = { text: () => ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${i === 2 ? key(I('ArrowUp02', 18), 'w') : ''}${[...r].map(k => key(k)).join('')}${i === 2 ? key(I('Cancel01', 18), 'w') : ''}</div>`).join('') + `<div>${key('123', 'w')}${key(I('Smile', 18), 'w')}<button class="sp" tabindex="-1">space</button>${key('return', 'x')}</div>`, num: () => [[1, 2, 3], [4, 5, 6], [7, 8, 9], ['', 0, I('Cancel01', 20)]].map(r => `<div>${r.map(k => k === '' ? '<i></i>' : key(k)).join('')}</div>`).join(''), email: () => ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(r => `<div>${[...r].map(k => key(k)).join('')}</div>`).join('') + `<div>${key('123', 'w')}<button class="sp" tabindex="-1">space</button>${key('@')}${key('.')}${key('next', 'x')}</div>` };
window.keyboard = k => `<div class="mb-kb ${k}" aria-hidden="true">${kbd[k]()}</div>`;
}
/* Status bar shared by every phone: signal, wifi, battery */
const PST = '<div class="pst"><span>9:41</span><span><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M1.3 4.2a10.300 10.300 0 0 1 14.400 0M4 7.100a6.400 6.400 0 0 1 9 0"/><circle cx="8.500" cy="10.300" r="1.400" fill="currentColor" stroke="none"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="22" height="12" rx="3.800" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="19" height="9" rx="2.500" fill="currentColor"/><path d="M24 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2Z" fill="currentColor" opacity=".5"/></svg></span></div>';
const SPEC = {};   /* filled by pages-specs.js: sizes, redline, mobile screens, thumbnails, status */

/* Design tab: hero phone, examples, spec, mobile, usage, a11y. */
function designTab(p) {
  const s = SPEC[p.id] || {};
  let h = '';
  const show = window.SHOW && SHOW[p.id], phone = s.hero !== false && s.mobile && s.mobile.length ? s.hero || s.mobile[0].html : '';
  if (show || phone) h += `<div class="hero-stage ${show && show.tone || ''}"><div class="show-w ${show && phone ? 'has-ph' : ''}">${show ? `<div class="show ${show.fit}">${show.html}</div>` : ''}${phone ? `<div class="show-ph">${phone}</div>` : ''}</div></div>`;
  if (s.overview) h += sec('Overview', '', `<div class="prose"><p>${s.overview}</p></div>`);
  if (s.redline) h += sec('Anatomy and spacing', 'Measured at 2× scale. Every number is a token, so the same spec holds in Figma, on web and on mobile.', `<div class="spec-stage">${redline(s.redline)}</div>`);
  { const b = typeof p.body === 'function' ? p.body() : (p.body || []); h += Array.isArray(b) ? b.join('') : b; }
  if (s.sizes) h += sec('Sizes and spacing', s.sizesNote || 'Heights, padding and gaps for every size. Sizes under 44px get an invisible touch target that extends to 44 × 44px on mobile.', table(s.sizes[0], s.sizes.slice(1).map(r => r.map((c, i) => i ? `<code>${c}</code>` : `<b style="color:var(--text-primary)">${c}</b>`))));
  if (s.mobile && s.mobile.length) h += sec('On mobile', 'How the component looks in real mobile screens. These are live: tap them.', `<div class="phones">${s.mobile.map(m => `<figure class="ph-fig">${m.html}<figcaption><b>${m.t}</b>${m.d}</figcaption></figure>`).join('')}</div>`);
  if (p.usage) h += sec('Usage guidelines', p.usageDesc || 'How and when to reach for this. Follow these and the component behaves the same way everywhere it appears.', usage(p.usage));
  if (p.anatomy) h += sec('Anatomy', '', `<div class="prose"><ol>${p.anatomy.map(a => `<li>${a}</li>`).join('')}</ol></div>`);
  if (p.a11y) h += sec('Accessibility', '', `<div class="prose"><ul>${p.a11y.map(a => `<li>${a}</li>`).join('')}</ul></div>`);
  return h;
}
const pascal = t => t.replace(/[^A-Za-z ]/g, ' ').split(' ').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('');
/* Code tab: generated from the same page data so it never drifts from the design tab. */
function codeTab(p, designHtml) {
  const tmp = document.createElement('div'); tmp.innerHTML = designHtml;
  const ex = [...tmp.querySelectorAll('.demo')].map(d => ({ t: d.dataset.title, c: d.querySelector('pre').textContent }));
  const name = pascal(p.title.split('·')[0].replace('&', ''));
  const props = p.props || [];
  const jsxProps = props.filter(r => r[2] && !/false|^$/.test(r[2]) && !r[0].includes('/')).slice(0, 3).map(r => ` ${r[0]}=${/^\d+$/.test(r[2]) ? `{${r[2]}}` : `"${r[2]}"`}`).join('');
  let h = sec('Install and import', 'Link the stylesheet, copy the markup below, and it works in any framework. For animated components with ready React code, open Interactive.', codeBlock(`<link rel="stylesheet" href="https://aanandkarthikeyan.github.io/mudra-ds/dist/mudra.css">\n<script src="https://aanandkarthikeyan.github.io/mudra-ds/dist/mudra.js" defer></script>`, 'HTML'));
  if (props.length) h += sec('Props', 'Figma variant properties map one to one to these props.', table(['Prop', 'Type', 'Default', 'Description'], props.map(r => [`<code>${r[0]}</code>`, `<code>${esc(r[1])}</code>`, r[2] ? `<code>${esc(r[2])}</code>` : '—', r[3]])));
  if (ex.length) h += sec('Examples', `Markup for every example on the Design tab (${ex.length}).`, ex.map(e => `<h3>${e.t}</h3>` + codeBlock(e.c, 'HTML')).join(''));
  const tks = (p.tokens || []).filter(t => DS.SEM.light[t]);
  if (tks.length) h += sec('Tokens', 'CSS custom properties this component reads, with their values in each theme.', table(['Token', 'CSS variable', 'Light', 'Dark'], tks.map(t => [`<code>${t}</code>`, `<code>var(${DS.cssName(t)})</code>`, `<span class="sw" style="background:${DS.ref(DS.SEM.light[t])}"></span> <code>${DS.ref(DS.SEM.light[t])}</code>`, `<span class="sw" style="background:${DS.ref(DS.SEM.dark[t])}"></span> <code>${DS.ref(DS.SEM.dark[t])}</code>`])));
  else if (p.tokens) h += sec('Tokens', '', `<div class="row">${p.tokens.map(tk).join('')}</div>`);
  if (p.a11y) h += sec('Keyboard and ARIA', '', `<div class="prose"><ul>${p.a11y.map(a => `<li>${a}</li>`).join('')}</ul></div>`);
  return h;
}
/* SVG redline: a control drawn at 2× with height, padding, gap, icon and radius called out. */
function redline(o) {
  const s = 2, padX = o.px * s, ic = (o.icon || 0) * s, gap = o.icon && o.label ? o.gap * s : 0, fs = o.font * s;
  const lw = o.label ? Math.round(o.label.length * o.font * .58 * s) : 0;
  const w = Math.max(o.w ? o.w * s : 0, padX * 2 + ic + gap + lw + (lw ? 4 : 0)), h = o.h * s, r = Math.min(o.r * s, h / 2);
  const X = 110, Y = 70, W = w + X + 150, c = 'var(--error-default)', cy = Y + h / 2;
  const ix = X + padX, lx = ix + ic + gap;
  const gy = gap && o.px && (ix + ic + gap / 2) - (X + padX / 2) < 70 ? 44 : 0;
  const H = h + Y + 110 + gy;
  const dim = (x1, y1, x2, y2, t, tx, ty, anchor = 'middle') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5"/><line x1="${x1}" y1="${y1 - (y1 === y2 ? 6 : 0)}" x2="${x1 + (y1 === y2 ? 0 : 6)}" y2="${y1 + (y1 === y2 ? 6 : 0)}" stroke="${c}" stroke-width="1.5" transform="translate(${y1 === y2 ? 0 : -3},0)"/><line x1="${x2}" y1="${y2 - (y1 === y2 ? 6 : 0)}" x2="${x2 + (y1 === y2 ? 0 : 6)}" y2="${y2 + (y1 === y2 ? 6 : 0)}" stroke="${c}" stroke-width="1.5" transform="translate(${y1 === y2 ? 0 : -3},0)"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" class="rl-t">${t}</text>`;
  let g = `<svg class="redline" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.name || 'Component'} spec: height ${o.h}px, horizontal padding ${o.px}px${o.icon ? `, icon ${o.icon}px, gap ${o.gap}px` : ''}, radius ${o.r}px">`;
  g += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${r}" fill="${o.fill || 'var(--primary-default)'}" stroke="${o.stroke || 'none'}" stroke-width="${o.stroke ? 2 : 0}"/>`;
  g += `<rect x="${X}" y="${Y}" width="${padX}" height="${h}" fill="${c}" opacity=".14" rx="${r}"/><rect x="${X + w - padX}" y="${Y}" width="${padX}" height="${h}" fill="${c}" opacity=".14" rx="${r}"/>`;
  if (ic && o.dot) g += `<circle cx="${ix + ic / 2}" cy="${cy}" r="${ic / 2}" fill="${o.ink}"/>`;
  else if (ic) g += `<rect x="${ix}" y="${cy - ic / 2}" width="${ic}" height="${ic}" fill="none" stroke="${o.ink || '#fff'}" stroke-dasharray="4 3" stroke-width="1.5" opacity=".9"/><g transform="translate(${ix},${cy - ic / 2}) scale(${ic / 24})" fill="none" style="color:${o.ink || '#fff'}">${iconPaths(o.iconName || 'Add01')}</g>`;
  if (gap) g += `<rect x="${ix + ic}" y="${cy - ic / 2}" width="${gap}" height="${ic}" fill="${c}" opacity=".28"/>`;
  if (lw) g += `<text x="${lx}" y="${cy + fs * .35}" style="font:${o.weight || 500} ${fs}px Inter,sans-serif" fill="${o.ink || '#fff'}">${o.label}</text>`;
  g += dim(X + w + 28, Y, X + w + 28, Y + h, `${o.h}`, X + w + 42, cy + 5, 'start') + `<text x="${X + w + 42}" y="${cy + 22}" class="rl-s">height</text>`;
  if (o.px) g += dim(X, Y + h + 24, X + padX, Y + h + 24, `${o.px}`, X + padX / 2, Y + h + 46) + `<text x="${X + padX / 2}" y="${Y + h + 62}" text-anchor="middle" class="rl-s">padding</text>`;
  if (gap) { g += dim(ix + ic, Y + h + 24 + gy, ix + ic + gap, Y + h + 24 + gy, `${o.gap}`, ix + ic + gap / 2, Y + h + 46 + gy) + `<text x="${ix + ic + gap / 2}" y="${Y + h + 62 + gy}" text-anchor="middle" class="rl-s">gap</text>`; }
  if (ic) g += dim(ix, Y - 22, ix + ic, Y - 22, `${o.icon}`, ix + ic / 2, Y - 32) + `<text x="${ix + ic / 2}" y="${Y - 48}" text-anchor="middle" class="rl-s">${o.dot ? 'dot' : 'icon'}</text>`;
  g += `<path d="M${X + r * .3} ${Y + r * .3} L${X - 30} ${Y - 30}" stroke="${c}" stroke-width="1.5"/><text x="${X - 34}" y="${Y - 36}" text-anchor="end" class="rl-t">r ${o.r === 9999 ? 'full' : o.r}</text>`;
  if (lw) g += `<path d="M${lx + lw / 2} ${Y + h} L${lx + lw / 2} ${Y + h + 82 + gy}" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/><text x="${lx + lw / 2}" y="${Y + h + 100 + gy}" text-anchor="middle" class="rl-t">${o.type || `${o.font}px · Medium`}</text>`;
  return g + '</svg>';
}

function renderPage(p, tab) {
  const s = SPEC[p.id] || {}, sect = sectionOf(p), tabs = hasTabs(p);
  const d = tabs ? designTab(p) : '', n = (d.match(/class="demo[ "]/g) || []).length;
  const facts = (p.x_ ? [['Movement', p.x_.motion], ['Timing', p.x_.timing], ['Code', 'HTML, React, TypeScript'], ['Needs', 'Nothing else']]
    : tabs ? [['Status', s.status || 'Stable'], ['Also called', s.alt], ['Examples', n], ['Props', p.props?.length], ['Tokens', p.tokens?.length]] : []).filter(f => f[1]);
  let h = band({ kind: sect.id, label: p.group !== sect.name ? `${sect.name}<i>/</i>${p.group}` : sect.name, title: p.title, text: p.intro });
  const tabBar = tabs ? `<div class="p-tabs" role="tablist">${[['design', 'Design', 'PaintBrush01'], ['code', 'Code', 'Command']].map(t => `<a role="tab" href="#${p.id}${t[0] === 'code' ? '-code' : ''}" class="${tab === t[0] ? 'on' : ''}" aria-selected="${tab === t[0]}">${I(t[2], 16)}${t[1]}</a>`).join('')}</div>` : '';
  if (tabBar || facts.length || p.meta) h += `<div class="p-bar">${tabBar}${p.meta ? `<div class="p-meta">${p.meta}</div>` : ''}${facts.length ? `<dl class="p-facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>` : ''}</div>`;
  if (tabs) h += tab === 'code' ? codeTab(p, d) : d;
  else {
    const b = typeof p.body === 'function' ? p.body() : (p.body || []); h += Array.isArray(b) ? b.join('') : b;
    if (p.usage) h += sec('Usage guidelines', p.usageDesc || 'How and when to reach for this.', usage(p.usage));
    if (p.a11y) h += sec('Accessibility', '', `<div class="prose"><ul>${p.a11y.map(a => `<li>${a}</li>`).join('')}</ul></div>`);
    if (p.tokens) h += sec('Design tokens', '', `<div class="row">${p.tokens.map(tk).join('')}</div>`);
  }
  const i = PAGES.indexOf(p), pr = PAGES[i - 1], nx = PAGES[i + 1];
  h += `<nav class="pager" aria-label="More pages">${pr ? `<a href="#${pr.id}"><i>${I('ArrowLeft01', 20)}</i><span><small>Previous</small><b>${pr.title}</b></span></a>` : ''}${nx ? `<a class="nx" href="#${nx.id}"><span><small>Next</small><b>${nx.title}</b></span><i>${I('ArrowRight01', 20)}</i></a>` : ''}</nav>`;
  return h;
}

/* ───── Theme ───── */
const root = document.documentElement;
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
function sysMode() { const t = root.getAttribute('data-theme'); if (t === 'dark' || t === 'light') return t; return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
function setMode(m, save) { root.setAttribute('data-mode', m); if (save) store('ak-mode', m); document.querySelectorAll('[data-modebtn]').forEach(b => { b.innerHTML = I(m === 'dark' ? 'Sun03' : 'Moon02', 20); }); document.querySelectorAll('[data-modeset]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.modeset === m); }); document.querySelectorAll('.demo').forEach(syncDemoMode); }
function syncDemoMode(d) { const m = d.getAttribute('data-mode') || root.getAttribute('data-mode'); d.querySelectorAll('[data-dmode]').forEach(b => b.classList.toggle('on', b.dataset.dmode === m)); }
setMode(store('ak-mode') || sysMode());
new MutationObserver(() => { if (!store('ak-mode')) setMode(sysMode()); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

/* ───── Nav + router ───── */
const navEl = document.getElementById('nav'), main = document.getElementById('main');
let curPage = null, curTab = 'design', openSect = null;
const openGroups = new Set(JSON.parse(store('ak-open') || '[]'));
/* One section is open at a time. Inside it, groups fold on their own. */
function buildNav() {
  navEl.innerHTML = SECTIONS.map(sc => {
    const all = PAGES.filter(p => sc.groups.includes(p.group)), open = openSect === sc.id;
    const inner = sc.groups.map(gn => {
      const ps = PAGES.filter(p => p.group === gn); if (!ps.length) return '';
      const flat = sc.groups.length === 1 || ['Overview', 'Explore'].includes(gn), show = flat || openGroups.has(gn) || ps.includes(curPage);
      const items = ps.map(p => { const on = p === curPage; return `<a href="#${p.id}" data-id="${p.id}" class="${on ? 'on' : ''}"${on ? ' aria-current="page"' : ''}>${p.title}</a>`; }).join('');
      return flat ? `<div class="s-group open flat">${items}</div>` : `<div class="s-group ${show ? 'open' : ''}" data-g="${esc(gn)}"><button class="s-gh" aria-expanded="${show}"><span>${gn}</span>${I('ArrowDown01', 14)}</button><div class="s-items">${items}</div></div>`;
    }).join('');
    return `<div class="s-sec ${open ? 'open' : ''}" data-s="${sc.id}"><button class="s-sechead ${sectionOf(curPage) === sc ? 'cur' : ''}" aria-expanded="${open}"><span class="s-ic">${I(SECT_ICON[sc.id], 17)}</span><span>${sc.name}</span><span class="s-cnt">${all.length}</span></button><div class="s-fold"><div>${inner}</div></div></div>`;
  }).join('');
}
navEl.addEventListener('click', e => {
  let b = e.target.closest('.s-sechead');
  if (b) {
    const s = b.parentNode, id = s.dataset.s; openSect = openSect === id ? null : id;
    navEl.querySelectorAll('.s-sec').forEach(x => { const on = x.dataset.s === openSect; x.classList.toggle('open', on); x.firstChild.setAttribute('aria-expanded', on); });
    return;
  }
  b = e.target.closest('.s-gh'); if (!b) return;
  const g = b.parentNode, n = g.dataset.g; g.classList.toggle('open'); b.setAttribute('aria-expanded', g.classList.contains('open')); g.classList.contains('open') ? openGroups.add(n) : openGroups.delete(n); store('ak-open', JSON.stringify([...openGroups]));
});
document.addEventListener('click', e => { const a = e.target.closest('[data-to]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.to)?.closest('.sec').scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth' }); });
function route() {
  let id = (location.hash || '').slice(1) || 'overview', tab = 'design';
  if (id.endsWith('-code') && PAGES.find(x => x.id === id.slice(0, -5))) { id = id.slice(0, -5); tab = 'code'; }
  const p = PAGES.find(x => x.id === id) || PAGES[0];
  const same = curPage === p;
  curPage = p; curTab = tab; demoN = 0;
  openSect = same ? openSect : sectionOf(p).id;
  main.innerHTML = p.hub ? p.body() : renderPage(p, tab); dress(main); nameControls(main); { const nc = document.getElementById('pagecount'); if (nc) nc.textContent = PAGES.length; }
  document.body.classList.toggle('home', !!p.hub);
  document.title = (p.id === 'overview' ? 'Mudra' : p.title + ' · Mudra');
  buildNav();
  const on = navEl.querySelector('a.on'); if (on && !same) { const r = on.getBoundingClientRect(), nr = navEl.getBoundingClientRect(); if (r.top < nr.top || r.bottom > nr.bottom) on.scrollIntoView({ block: 'center' }); }
  document.querySelectorAll('.demo').forEach(syncDemoMode);
  document.body.classList.remove('nav-open');
  if (!same) window.scrollTo(0, 0); else { const t = main.querySelector('.p-bar'); if (t && t.getBoundingClientRect().top < 0) t.scrollIntoView(); }
  if (p.after && tab === 'design') { try { p.after(main); } catch (e) { console.warn(e); } }
  initDynamic(main); shell();
}
addEventListener('hashchange', route);

/* ───── Search ───── */
const sIn = document.getElementById('q'), sRes = document.getElementById('qres');
let sIdx = 0;
function runSearch() {
  const q = sIn.value.trim().toLowerCase();
  if (!q) { sRes.classList.remove('open'); return; }
  const hits = PAGES.filter(p => (p.title + ' ' + p.group + ' ' + (p.keys || '')).toLowerCase().includes(q)).slice(0, 10);
  sIdx = 0;
  sRes.innerHTML = hits.length ? hits.map((p, i) => `<a href="#${p.id}" class="${i ? '' : 'on'}">${p.title}<span>${p.group}</span></a>`).join('') : `<div style="padding:14px;font-size:14px;color:var(--text-tertiary)">No pages match “${esc(q)}”.</div>`;
  sRes.classList.add('open');
}
sIn.addEventListener('input', runSearch);
sIn.addEventListener('keydown', e => {
  const as = [...sRes.querySelectorAll('a')];
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!as.length) return; sIdx = (sIdx + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as.forEach((a, i) => a.classList.toggle('on', i === sIdx)); }
  if (e.key === 'Enter' && as[sIdx]) { e.preventDefault(); location.hash = as[sIdx].getAttribute('href'); sIn.value = ''; sRes.classList.remove('open'); sIn.blur(); }
  if (e.key === 'Escape') { sIn.value = ''; sRes.classList.remove('open'); sIn.blur(); }
});
sRes.addEventListener('click', () => { sIn.value = ''; sRes.classList.remove('open'); });

/* ───── Toasts / overlays ───── */
const TOAST = {
  success: ['CheckmarkCircle02', 'ok', 'Changes saved', 'Your profile is up to date.'],
  error: ['AlertCircle', 'er', 'Upload failed', 'The file is larger than 10 MB.'],
  warning: ['Alert02', 'wa', 'Storage almost full', 'You have used 92% of your plan.'],
  info: ['InformationCircle', 'in', 'New version available', 'Refresh to get the latest update.'],
  undo: ['Delete02', '', 'Message deleted', '', true],
};
function toast(kind = 'success') {
  let box = document.getElementById('toaster'); if (!box) { box = document.createElement('div'); box.id = 'toaster'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const [ic, c, t, d, undo] = TOAST[kind] || TOAST.success;
  const el = document.createElement('div'); el.className = 'toast' + (undo ? ' dark' : ''); el.setAttribute('role', 'status');
  el.innerHTML = `${I(ic, 20, c)}<div class="ab"><b>${t}</b>${d ? `<p>${d}</p>` : ''}</div>${undo ? '<button class="undo" data-close-toast>Undo</button>' : ''}<button class="x" aria-label="Dismiss" data-close-toast>${I('Cancel01', 16)}</button>`;
  box.appendChild(el); setTimeout(() => el.remove(), 4500);
}
function openOverlay(html, cls = '') {
  const o = document.createElement('div'); o.className = 'overlay ' + cls; o.innerHTML = html; o.dataset.prev = document.activeElement ? '1' : '';
  o._prev = document.activeElement;
  document.body.appendChild(o); document.body.style.overflow = 'hidden';
  const f = o.querySelector('input,button:not(.x),[tabindex]'); if (f) f.focus();
  o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) closeOverlay(o); });
  return o;
}
function closeOverlay(o) { o = o || [...document.querySelectorAll('.overlay')].pop(); if (!o) return; o.remove(); document.body.style.overflow = ''; if (o._prev) o._prev.focus(); }
const MODALS = {
  confirm: () => `<div class="modal sm" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="ico err">${I('Delete02', 24)}</div><div class="mh-"><h3 id="mt">Delete this project?</h3></div><div class="mb-">“Website redesign” and its 24 files will be removed for everyone. You can’t undo this.</div><div class="mf-"><button class="btn outline" data-close>Cancel</button><button class="btn danger" data-close data-toast="undo">Delete project</button></div></div>`,
  form: () => `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt2"><div class="mh-"><h3 id="mt2">Invite teammates</h3><button class="x" data-close aria-label="Close">${I('Cancel01', 20)}</button></div><div class="mb-"><div class="col"><div class="field" style="max-width:none"><label for="inv">Email address</label><div class="ctl">${I('Mail01', 18)}<input id="inv" placeholder="name@company.com"></div></div><div class="field" style="max-width:none"><label>Role</label><div class="seg full"><button class="on">Viewer</button><button>Editor</button><button>Admin</button></div></div></div></div><div class="mf-"><button class="btn ghost" data-close>Cancel</button><button class="btn primary" data-close data-toast="success">Send invite</button></div></div>`,
};
function cmdk() {
  const items = PAGES.map(p => ({ t: p.title, g: p.group, id: p.id }));
  const o = openOverlay(`<div class="panel cmdk" role="dialog" aria-modal="true" aria-label="Command palette"><div class="ci">${I('Search01', 20)}<input id="cmdq" placeholder="Search pages and actions…" autocomplete="off"><kbd>Esc</kbd></div><div class="cl menu" id="cml"></div><div class="cf"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div></div>`);
  o.style.placeItems = 'start center'; o.style.paddingTop = '12vh';
  const q = o.querySelector('#cmdq'), l = o.querySelector('#cml'); let idx = 0, cur = [];
  const acts = [{ t: 'Toggle light / dark theme', g: 'Action', act: () => setMode(root.dataset.mode === 'dark' ? 'light' : 'dark', 1), ic: 'Moon02' }, { t: 'Show a success toast', g: 'Action', act: () => toast('success'), ic: 'Notification01' }];
  const draw = () => {
    const s = q.value.toLowerCase(); cur = [...acts, ...items].filter(x => x.t.toLowerCase().includes(s)).slice(0, 9); idx = Math.min(idx, cur.length - 1);
    l.innerHTML = cur.length ? cur.map((x, i) => `<button class="mi ${i === idx ? 'on' : ''}" data-i="${i}">${I(x.ic || 'File01', 18)}${x.t}<span class="k">${x.g}</span></button>`).join('') : '<div class="empty" style="padding:24px"><p>No results</p></div>';
  };
  const go = i => { const x = cur[i]; if (!x) return; closeOverlay(o); x.act ? x.act() : (location.hash = x.id); };
  q.addEventListener('input', () => { idx = 0; draw(); });
  q.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { idx = Math.min(cur.length - 1, idx + 1); draw(); e.preventDefault(); } if (e.key === 'ArrowUp') { idx = Math.max(0, idx - 1); draw(); e.preventDefault(); } if (e.key === 'Enter') { e.preventDefault(); go(idx); } });
  l.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); });
  draw();
}
function drawer(side = 'right') {
  const o = openOverlay(`<aside class="drawer ${side}" role="dialog" aria-modal="true" aria-labelledby="dt"><div class="mh-"><h3 id="dt">Filters</h3><button class="x" data-close aria-label="Close">${I('Cancel01', 20)}</button></div><div class="db"><div class="col" style="gap:20px;padding-top:12px"><div class="col"><span class="lbl">Status</span>${['Active', 'Paused', 'Archived'].map((s, i) => `<label class="check"><input type="checkbox" ${i ? '' : 'checked'}><span class="box">${I('Tick02', 14)}</span>${s}</label>`).join('')}</div><div class="col"><span class="lbl">Budget</span><div class="slider"><input type="range" value="60"><div class="vals"><span>$0</span><span>$10k</span></div></div></div><div class="col"><span class="lbl">Tags</span><div class="row"><button class="chip sel" data-toggle>Design</button><button class="chip" data-toggle>Research</button><button class="chip" data-toggle>Growth</button></div></div></div></div><div class="mf-"><button class="btn ghost" data-close>Reset</button><button class="btn primary" data-close>Apply filters</button></div></aside>`, 'dr');
  if (side === 'left') o.querySelector('.drawer').style.animationName = 'none';
}

/* ───── Event delegation for every interactive demo ───── */
document.addEventListener('click', e => {
  const t = e.target;
  let el;
  if ((el = t.closest('[data-dmode]'))) { const d = el.closest('.demo'); d.setAttribute('data-mode', el.dataset.dmode); syncDemoMode(d); return; }
  if ((el = t.closest('[data-vp]'))) { const d = el.closest('.demo'); d.classList.toggle('mobile', el.dataset.vp === 'mobile'); el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); return; }
  if ((el = t.closest('[data-code]'))) { el.closest('.demo').classList.toggle('code'); el.classList.toggle('on'); return; }
  if ((el = t.closest('[data-copy]'))) { const txt = el.dataset.copy || el.closest('.cblock,.demo-code,.demo').querySelector('pre').innerText; navigator.clipboard?.writeText(txt).then(() => { el.innerHTML = I('Tick02', 14) + ' Copied'; setTimeout(() => el.innerHTML = I('Copy01', 14) + ' Copy', 1400); }).catch(() => { }); return; }
  if (t.closest('[data-modebtn]')) { setMode(root.dataset.mode === 'dark' ? 'light' : 'dark', 1); return; }
  if (t.closest('#menuBtn') || t.closest('.s-scrim')) { document.body.classList.toggle('nav-open'); return; }
  if ((el = t.closest('[data-toast]'))) { toast(el.dataset.toast); }
  if ((el = t.closest('[data-close-toast]'))) { el.closest('.toast').remove(); return; }
  if ((el = t.closest('[data-modal]'))) { openOverlay(MODALS[el.dataset.modal](), 'sheet-ok'); return; }
  if ((el = t.closest('[data-drawer]'))) { drawer(el.dataset.drawer); return; }
  if (t.closest('[data-cmdk]')) { cmdk(); return; }
  if ((el = t.closest('.alert .x, .ann .x, [data-dismiss]'))) { const a = el.closest('.alert,.ann,.ban,.toast'); a.style.display = 'none'; return; }
  if ((el = t.closest('.tag button'))) { el.closest('.tag').remove(); return; }
  if ((el = t.closest('[data-toggle]'))) { el.classList.toggle('sel'); el.setAttribute('aria-pressed', el.classList.contains('sel')); }
  if ((el = t.closest('.tabs button, .seg button, .btn-group[data-single] .btn, .pag button[data-p], .bnav a, .side a, .topbar nav a, .tabs-like button'))) {
    if (el.disabled) return; if (el.tagName === 'A') e.preventDefault();
    const sib = [...el.parentNode.children]; const cls = el.closest('.btn-group') ? 'sel' : 'on';
    sib.forEach(b => { b.classList.toggle(cls, b === el); if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', b === el); });
    const tp = el.closest('[data-tabs]'); if (tp) { const pn = tp.querySelector('.tabpanel'); if (pn) pn.textContent = el.dataset.panel || (el.textContent.trim() + ' content goes here. Panels keep their scroll position when you switch back.'); }
    if (el.closest('.pag')) pageNav(el);
  }
  if ((el = t.closest('.pag button[data-step]'))) { pageStep(el); }
  if ((el = t.closest('[data-pop]'))) { const w = el.closest('.pop-wrap'); const was = w.classList.contains('open'); closePops(); if (!was) w.classList.add('open'); return; }
  if ((el = t.closest('.pop-wrap .menu .mi'))) { if (el.disabled) return; const w = el.closest('.pop-wrap'); if (w.dataset.select !== undefined) { w.querySelectorAll('.mi').forEach(m => { m.classList.toggle('sel', m === el); const ck = m.querySelector('.ck'); if (ck) ck.style.visibility = m === el ? 'visible' : 'hidden'; }); const lb = w.querySelector('[data-val]'); if (lb) { lb.textContent = el.dataset.v || el.textContent.trim(); lb.style.color = 'var(--text-primary)'; } } w.classList.remove('open'); return; }
  if ((el = t.closest('.cal-g button'))) { if (el.disabled) return; const g = el.closest('.cal-g'); g.querySelectorAll('button').forEach(b => b.classList.remove('sel')); el.classList.add('sel'); const w = el.closest('.pop-wrap'); if (w) { const lb = w.querySelector('[data-val]'); if (lb) { lb.textContent = el.textContent + ' Dec 2026'; lb.style.color = 'var(--text-primary)'; } } return; }
  if ((el = t.closest('.time button'))) { el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('sel', b === el)); const w = el.closest('.pop-wrap'); if (w) { const sel = [...w.querySelectorAll('.time .sel')].map(b => b.textContent); const lb = w.querySelector('[data-val]'); if (lb) { lb.textContent = sel[0] + ':' + sel[1] + ' ' + sel[2]; lb.style.color = 'var(--text-primary)'; } } return; }
  if ((el = t.closest('.stepper button'))) { const inp = el.parentNode.querySelector('input'); const mn = +inp.min || 0, mx = +inp.max || 99; let v = (+inp.value || 0) + (el.dataset.d === '-' ? -1 : 1); v = Math.max(mn, Math.min(mx, v)); inp.value = v; const bs = el.parentNode.querySelectorAll('button'); bs[0].disabled = v <= mn; bs[1].disabled = v >= mx; return; }
  if ((el = t.closest('[data-eye]'))) { const inp = el.parentNode.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.innerHTML = I(show ? 'ViewOff' : 'View', 18); el.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); return; }
  if ((el = t.closest('.ctl .clear'))) { const inp = el.parentNode.querySelector('input'); inp.value = ''; inp.focus(); inp.dispatchEvent(new Event('input', { bubbles: true })); return; }
  if ((el = t.closest('th.sort'))) { sortTable(el); return; }
  if ((el = t.closest('[data-sortname]'))) { sortTable(el.closest('th')); return; }
  if ((el = t.closest('summary[aria-disabled]'))) { e.preventDefault(); return; }
  if ((el = t.closest('.drop')) && !el.classList.contains('is-disabled')) { const f = el.querySelector('input[type=file]'); if (f && t !== f) f.click(); }
  if ((el = t.closest('[data-replay]'))) { const tr = el.closest('.st,.demo-inner').querySelectorAll('.motion-track'); tr.forEach(x => { x.classList.remove('go'); void x.offsetWidth; x.classList.add('go'); }); return; }
  if ((el = t.closest('[data-stepgo]'))) { stepGo(el); return; }
  if ((el = t.closest('.li.click'))) { el.parentNode.querySelectorAll('.li').forEach(x => x.classList.toggle('sel', x === el)); }
  if ((el = t.closest('.card.click'))) { if (el.closest('[data-cardsel]')) el.parentNode.querySelectorAll('.card').forEach(c => c.classList.toggle('sel', c === el)); }
  if (!t.closest('.pop-wrap')) closePops();
  if (!t.closest('.s-search')) sRes.classList.remove('open');
});
function closePops() { document.querySelectorAll('.pop-wrap.open').forEach(w => w.classList.remove('open')); }
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('.slider input[type=range]')) { const p = (t.value - (t.min || 0)) / ((t.max || 100) - (t.min || 0)) * 100; t.style.setProperty('--p', p + '%'); const o = t.closest('.slider').querySelector('[data-out]'); if (o) o.textContent = (o.dataset.pre || '') + t.value + (o.dataset.suf || ''); }
  if (t.matches('.otp input')) { t.value = t.value.replace(/\D/g, '').slice(-1); if (t.value && t.nextElementSibling) { let n = t.nextElementSibling; if (n.classList.contains('sep')) n = n.nextElementSibling; n && n.focus(); } const all = [...t.parentNode.querySelectorAll('input')]; if (all.every(i => i.value)) { t.parentNode.classList.add('is-success'); } else t.parentNode.classList.remove('is-success'); }
  if (t.matches('[data-count]')) { const c = t.closest('.field').querySelector('.counter'); if (c) { c.textContent = t.value.length + ' / ' + t.maxLength; c.style.color = t.value.length >= t.maxLength ? 'var(--error-text)' : ''; } }
  if (t.matches('[data-combo]')) { const w = t.closest('.pop-wrap'); w.classList.add('open'); const q = t.value.toLowerCase(); let any = 0; w.querySelectorAll('.mi').forEach(m => { const hit = m.textContent.toLowerCase().includes(q); m.style.display = hit ? '' : 'none'; any += hit; }); w.querySelector('.none').style.display = any ? 'none' : ''; }
  if (t.matches('[data-filter-table]')) { const tb = t.closest('.dt-wrap').querySelector('tbody'); const q = t.value.toLowerCase(); tb.querySelectorAll('tr').forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none'); }
  if (t.matches('.ctl input') && t.parentNode.querySelector('.clear')) t.parentNode.querySelector('.clear').style.visibility = t.value ? 'visible' : 'hidden';
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.matches('[data-selall]')) { const w = t.closest('.dt-wrap'); w.querySelectorAll('tbody [data-row]').forEach(c => { c.checked = t.checked; c.closest('tr').classList.toggle('sel', t.checked); }); updBulk(w); }
  if (t.matches('[data-row]')) { t.closest('tr').classList.toggle('sel', t.checked); updBulk(t.closest('.dt-wrap')); }
  if (t.matches('.drop input[type=file]')) { const d = t.closest('.drop'); const f = t.files[0]; if (f) d.querySelector('b').innerHTML = esc(f.name) + ' selected'; }
});
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!document.querySelector('.overlay')) cmdk(); }
  if (e.key === 'Escape') { if (document.querySelector('.overlay')) closeOverlay(); closePops(); document.body.classList.remove('nav-open'); }
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); sIn.focus(); }
  if (e.key === 'Backspace' && e.target.matches('.otp input') && !e.target.value) { let p = e.target.previousElementSibling; if (p && p.classList.contains('sep')) p = p.previousElementSibling; p && p.focus(); }
});
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('dragover', e => { const d = e.target.closest('.drop'); if (d) { e.preventDefault(); d.classList.add('drag'); } });
document.addEventListener('dragleave', e => { const d = e.target.closest('.drop'); if (d) d.classList.remove('drag'); });
document.addEventListener('drop', e => { const d = e.target.closest('.drop'); if (d) { e.preventDefault(); d.classList.remove('drag'); const f = e.dataTransfer.files[0]; if (f) d.querySelector('b').innerHTML = esc(f.name) + ' ready to upload'; } });

function updBulk(w) { const n = w.querySelectorAll('tbody [data-row]:checked').length; w.classList.toggle('has-sel', n > 0); const c = w.querySelector('[data-selcount]'); if (c) c.textContent = n + ' selected'; const all = w.querySelector('[data-selall]'); if (all) { const tot = w.querySelectorAll('tbody [data-row]').length; all.checked = n === tot; all.indeterminate = n > 0 && n < tot; } }
function sortTable(th) {
  const tbl = th.closest('table'), i = [...th.parentNode.children].indexOf(th), dir = th.classList.contains('asc') ? 'desc' : 'asc';
  th.parentNode.querySelectorAll('th').forEach(x => x.classList.remove('asc', 'desc')); th.classList.add(dir);
  th.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
  const tb = tbl.tBodies[0], rows = [...tb.rows];
  const val = r => { const c = r.cells[i]; const v = c.dataset.v ?? c.textContent.trim(); return isNaN(+v) ? v.toLowerCase() : +v; };
  rows.sort((a, b) => (val(a) > val(b) ? 1 : val(a) < val(b) ? -1 : 0) * (dir === 'asc' ? 1 : -1)).forEach(r => tb.appendChild(r));
}
function pageNav(b) { const p = b.closest('.pag'); const n = +b.dataset.p; p.dataset.cur = n; const bs = p.querySelectorAll('[data-step]'); if (bs.length) { bs[0].disabled = n <= 1; bs[1].disabled = n >= +(p.dataset.max || 10); } const out = p.parentNode.querySelector('[data-pagecur]'); if (out) out.textContent = n; }
function pageStep(b) { const p = b.closest('.pag'); const cur = +(p.dataset.cur || 1) + (b.dataset.step === 'prev' ? -1 : 1); const t = p.querySelector(`[data-p="${cur}"]`); if (t) t.click(); }
function stepGo(b) {
  const w = b.closest('[data-stepper]'); const st = [...w.querySelectorAll('.stp')]; let cur = st.findIndex(s => s.classList.contains('cur')); if (cur < 0) cur = st.length;
  const n = Math.max(0, Math.min(st.length, cur + (b.dataset.stepgo === 'back' ? -1 : 1)));
  st.forEach((s, i) => { s.className = 'stp ' + (i < n ? 'done' : i === n ? 'cur' : 'todo'); s.querySelector('.sc').innerHTML = i < n ? I('Tick02', 16) : i + 1; });
  w.querySelector('[data-stepgo=back]').disabled = n === 0; const nx = w.querySelector('[data-stepgo=next]'); nx.textContent = n >= st.length - 1 ? 'Finish' : 'Continue'; nx.disabled = n >= st.length;
}
function initDynamic(scope) {
  if (window.plusInit) plusInit(scope);
  scope.querySelectorAll('.slider input[type=range]').forEach(t => t.dispatchEvent(new Event('input', { bubbles: true })));
  scope.querySelectorAll('input[data-indet]').forEach(i => i.indeterminate = true);
  scope.querySelectorAll('.time .colm').forEach(m => { const s = m.querySelector('.sel'); if (s) m.scrollTop = s.offsetTop - m.offsetTop; });
  scope.querySelectorAll('.fit-pop').forEach(d => { const pn = d.querySelector('.pop-wrap.open>.panel'), st = d.querySelector('.demo-stage'); if (pn) { const w = pn.parentNode; st.style.paddingBottom = Math.max(40, pn.offsetTop + pn.offsetHeight - w.offsetHeight + 40) + 'px'; } });
  MudraCharts.mount(scope); MudraFields.mount(scope);
  scope.querySelectorAll('[data-chart]').forEach(el => CHARTS[el.dataset.chart] && CHARTS[el.dataset.chart](el));
}

/* ───── Charts (SVG, drawn from tokens so they follow the theme) ───── */
const CHARTS = {};
const vz = i => `var(--viz-${i + 1})`;
function chartTip(box, html, x, y) { let t = box.querySelector('.ctip-float'); if (!t) { t = document.createElement('div'); t.className = 'ctip ctip-float'; box.appendChild(t); } t.innerHTML = html; t.style.opacity = 1; const bw = box.clientWidth; t.style.left = Math.min(bw - 180, Math.max(0, x + 12)) + 'px'; t.style.top = Math.max(0, y - 20) + 'px'; }
function hideTip(box) { const t = box.querySelector('.ctip-float'); if (t) t.style.opacity = 0; }
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function lineChart(el, series, o = {}) {
  const draw = () => {
    const W = Math.max(280, el.clientWidth), H = o.h || 260, P = { l: 40, r: 12, t: 12, b: 28 };
    const n = series[0].d.length, max = o.max || Math.ceil(Math.max(...series.flatMap(s => s.d)) / 10) * 10;
    const x = i => P.l + i * (W - P.l - P.r) / (n - 1), y = v => P.t + (1 - v / max) * (H - P.t - P.b);
    let s = `<svg class="chart" width="${W}" height="${H}" role="img" aria-label="${o.label || 'Line chart'}"><g class="grid">`;
    for (let k = 0; k <= 4; k++) { const v = max * k / 4; s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${o.fmt ? o.fmt(v) : v}</text>`; }
    s += '</g>';
    const step = W < 480 ? 2 : 1;
    for (let i = 0; i < n; i += step) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${(o.labels || MONTHS)[i]}</text>`;
    series.forEach((se, k) => {
      const pts = se.d.map((v, i) => `${x(i)},${y(v)}`).join(' ');
      if (o.area) s += `<defs><linearGradient id="ga${k}${el.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${vz(se.c ?? k)}" stop-opacity=".28"/><stop offset="1" stop-color="${vz(se.c ?? k)}" stop-opacity="0"/></linearGradient></defs><polygon points="${x(0)},${y(0)} ${pts} ${x(n - 1)},${y(0)}" fill="url(#ga${k}${el.id})"/>`;
      s += `<polyline points="${pts}" fill="none" stroke="${vz(se.c ?? k)}" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" ${se.dash ? 'stroke-dasharray="5 5"' : ''}/>`;
    });
    s += `<line class="hov" x1="0" x2="0" y1="${P.t}" y2="${H - P.b}" stroke="var(--border-strong)" stroke-dasharray="3 3" opacity="0"/>`;
    series.forEach((se, k) => s += `<circle class="hd" data-k="${k}" r="4.5" fill="var(--bg-surface)" stroke="${vz(se.c ?? k)}" stroke-width="2" opacity="0"/>`);
    s += `<rect x="${P.l}" y="0" width="${W - P.l - P.r}" height="${H}" fill="transparent" class="hit"/></svg>`;
    el.innerHTML = s;
    const svg = el.querySelector('svg');
    svg.querySelector('.hit').addEventListener('pointermove', ev => {
      const r = svg.getBoundingClientRect(); const i = Math.round((ev.clientX - r.left - P.l) / ((W - P.l - P.r) / (n - 1))); if (i < 0 || i >= n) return;
      const hv = svg.querySelector('.hov'); hv.setAttribute('x1', x(i)); hv.setAttribute('x2', x(i)); hv.setAttribute('opacity', 1);
      svg.querySelectorAll('.hd').forEach(c => { const se = series[c.dataset.k]; c.setAttribute('cx', x(i)); c.setAttribute('cy', y(se.d[i])); c.setAttribute('opacity', 1); });
      chartTip(el, `<div class="h">${(o.labels || MONTHS)[i]} 2026</div>${series.map((se, k) => `<div class="r"><span><i style="background:${vz(se.c ?? k)}"></i>${se.n}</span><b>${o.fmt ? o.fmt(se.d[i]) : se.d[i]}</b></div>`).join('')}`, x(i), y(Math.max(...series.map(se => se.d[i]))));
    });
    svg.querySelector('.hit').addEventListener('pointerleave', () => { hideTip(el); svg.querySelector('.hov').setAttribute('opacity', 0); svg.querySelectorAll('.hd').forEach(c => c.setAttribute('opacity', 0)); });
  };
  draw(); const ro = new ResizeObserver(() => draw()); ro.observe(el);
}
function barChart(el, series, o = {}) {
  const draw = () => {
    const W = Math.max(280, el.clientWidth), H = o.h || 260, P = { l: 40, r: 8, t: 12, b: 28 };
    const labels = o.labels, n = labels.length, max = o.max || Math.ceil(Math.max(...(o.stack ? labels.map((_, i) => series.reduce((a, s) => a + s.d[i], 0)) : series.flatMap(s => s.d))) / 10) * 10;
    const y = v => P.t + (1 - v / max) * (H - P.t - P.b), bw = (W - P.l - P.r) / n;
    let s = `<svg class="chart" width="${W}" height="${H}" role="img" aria-label="${o.label || 'Bar chart'}"><g class="grid">`;
    for (let k = 0; k <= 4; k++) { const v = max * k / 4; s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`; }
    s += '</g>';
    labels.forEach((lb, i) => {
      const gx = P.l + i * bw, inner = bw * .64, g0 = gx + (bw - inner) / 2;
      if (o.stack) { let acc = 0; series.forEach((se, k) => { const h = y(acc) - y(acc + se.d[i]); s += `<rect x="${g0}" y="${y(acc + se.d[i])}" width="${inner}" height="${Math.max(0, h - 1)}" fill="${vz(se.c ?? k)}" rx="${k === series.length - 1 ? 4 : 0}" data-i="${i}" class="b"/>`; acc += se.d[i]; }); }
      else { const w = inner / series.length; series.forEach((se, k) => s += `<rect x="${g0 + k * w + 1}" y="${y(se.d[i])}" width="${Math.max(2, w - 2)}" height="${y(0) - y(se.d[i])}" rx="4" fill="${vz(se.c ?? k)}" data-i="${i}" class="b"/>`); }
      if (W > 420 || i % 2 === 0) s += `<text x="${gx + bw / 2}" y="${H - 8}" text-anchor="middle">${lb}</text>`;
    });
    s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(0)}" y2="${y(0)}" class="axis"/></svg>`;
    el.innerHTML = s;
    el.querySelectorAll('.b').forEach(b => {
      b.addEventListener('pointerenter', () => { const i = +b.dataset.i; el.querySelectorAll('.b').forEach(x => x.style.opacity = +x.dataset.i === i ? 1 : .35); chartTip(el, `<div class="h">${labels[i]}</div>${series.map((se, k) => `<div class="r"><span><i style="background:${vz(se.c ?? k)}"></i>${se.n}</span><b>${se.d[i]}</b></div>`).join('')}`, +b.getAttribute('x'), +b.getAttribute('y')); });
      b.addEventListener('pointerleave', () => { el.querySelectorAll('.b').forEach(x => x.style.opacity = 1); hideTip(el); });
    });
  };
  draw(); const ro = new ResizeObserver(() => draw()); ro.observe(el);
}
function pieChart(el, data, o = {}) {
  const S = o.size || 220, R = S / 2, r = o.donut ? R * .62 : 0, tot = data.reduce((a, d) => a + d.v, 0);
  let a0 = -Math.PI / 2, s = `<svg class="chart" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="${o.label || 'Pie chart'}" style="max-width:100%;height:auto">`;
  const pt = (a, rr) => [R + rr * Math.cos(a), R + rr * Math.sin(a)];
  data.forEach((d, i) => {
    const a1 = a0 + d.v / tot * Math.PI * 2, lg = a1 - a0 > Math.PI ? 1 : 0, [x0, y0] = pt(a0, R - 2), [x1, y1] = pt(a1, R - 2);
    let p = `M${r ? pt(a0, r).join(',') : R + ',' + R} L${x0},${y0} A${R - 2},${R - 2} 0 ${lg} 1 ${x1},${y1}`;
    p += r ? ` L${pt(a1, r).join(',')} A${r},${r} 0 ${lg} 0 ${pt(a0, r).join(',')}Z` : 'Z';
    s += `<path d="${p}" fill="${vz(d.c ?? i)}" stroke="var(--bg-surface)" stroke-width="2" data-i="${i}" class="sl" style="transition:opacity .15s"/>`;
    a0 = a1;
  });
  if (o.donut) s += `<text x="${R}" y="${R - 4}" text-anchor="middle" style="font-size:${S * .13}px;font-weight:700;fill:var(--text-primary)">${o.center || tot}</text><text x="${R}" y="${R + S * .08}" text-anchor="middle" style="font-size:12px">${o.sub || 'Total'}</text>`;
  el.innerHTML = s + '</svg>';
  el.querySelectorAll('.sl').forEach(p => {
    p.addEventListener('pointerenter', ev => { const i = +p.dataset.i; el.querySelectorAll('.sl').forEach(x => x.style.opacity = +x.dataset.i === i ? 1 : .4); const r2 = el.getBoundingClientRect(); chartTip(el, `<div class="r"><span><i style="background:${vz(data[i].c ?? i)}"></i>${data[i].n}</span><b>${Math.round(data[i].v / tot * 100)}%</b></div>`, ev.clientX - r2.left, ev.clientY - r2.top); });
    p.addEventListener('pointerleave', () => { el.querySelectorAll('.sl').forEach(x => x.style.opacity = 1); hideTip(el); });
  });
}
const legend = (items, v) => `<div class="legend ${v ? 'v' : ''}">${items.map((n, i) => `<span><span style="display:inline-flex;align-items:center;gap:6px"><i style="background:${vz(typeof n === 'object' ? (n.c ?? i) : i)}"></i>${typeof n === 'object' ? n.n : n}</span>${typeof n === 'object' && n.val ? `<b>${n.val}</b>` : ''}</span>`).join('')}</div>`;

/* ───── Illustrations (inline SVG, drawn with tokens so they re-colour in dark mode) ───── */
const ART = {
  rocket: (s = 200) => `<svg viewBox="0 0 200 160" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><circle cx="100" cy="84" r="64" fill="var(--primary-subtle)"/><circle cx="40" cy="30" r="4" fill="var(--viz-3)"/><circle cx="168" cy="44" r="3" fill="var(--viz-4)"/><circle cx="160" cy="126" r="5" fill="var(--viz-2)"/><path d="M100 28c22 14 30 40 26 66l-12 10H86L74 94c-4-26 4-52 26-66z" fill="var(--bg-surface)" stroke="var(--primary-default)" stroke-width="3"/><circle cx="100" cy="64" r="10" fill="var(--secondary-default)"/><path d="M74 94l-14 16 22-4M126 94l14 16-22-4" fill="var(--primary-default)"/><path d="M90 108c0 14 10 26 10 26s10-12 10-26" fill="var(--viz-3)"/></svg>`,
  inbox: (s = 160) => `<svg viewBox="0 0 160 120" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><ellipse cx="80" cy="104" rx="56" ry="8" fill="var(--bg-hover)"/><rect x="34" y="30" width="92" height="66" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/><path d="M34 66h26l6 10h28l6-10h26" fill="none" stroke="var(--border-strong)" stroke-width="2"/><rect x="50" y="40" width="60" height="6" rx="3" fill="var(--primary-subtle)"/><rect x="50" y="52" width="40" height="6" rx="3" fill="var(--primary-subtle)"/><circle cx="122" cy="30" r="12" fill="var(--primary-default)"/><path d="M117 30h10M122 25v10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  search: (s = 160) => `<svg viewBox="0 0 160 120" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><ellipse cx="80" cy="106" rx="50" ry="7" fill="var(--bg-hover)"/><circle cx="72" cy="54" r="34" fill="var(--primary-subtle)" stroke="var(--primary-default)" stroke-width="4"/><path d="M97 80l22 22" stroke="var(--primary-default)" stroke-width="8" stroke-linecap="round"/><path d="M60 46c4-6 12-8 18-6" stroke="var(--bg-surface)" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
  gift: (s = 160) => `<svg viewBox="0 0 160 140" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><circle cx="80" cy="74" r="58" fill="var(--secondary-subtle)"/><rect x="38" y="62" width="84" height="58" rx="8" fill="var(--primary-default)"/><rect x="32" y="46" width="96" height="22" rx="6" fill="var(--secondary-default)"/><rect x="74" y="46" width="12" height="74" fill="var(--viz-3)"/><path d="M80 46c-10-20-34-18-26-4 4 6 20 4 26 4zm0 0c10-20 34-18 26-4-4 6-20 4-26 4z" fill="none" stroke="var(--viz-3)" stroke-width="5" stroke-linejoin="round"/><circle cx="30" cy="30" r="4" fill="var(--viz-4)"/><circle cx="134" cy="22" r="5" fill="var(--viz-2)"/></svg>`,
  shield: (s = 160) => `<svg viewBox="0 0 160 140" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><circle cx="80" cy="70" r="58" fill="var(--success-subtle)"/><path d="M80 20l42 16v30c0 28-18 46-42 56-24-10-42-28-42-56V36z" fill="var(--bg-surface)" stroke="var(--success-default)" stroke-width="4"/><path d="M62 70l12 12 26-26" fill="none" stroke="var(--success-default)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  error: (s = 160) => `<svg viewBox="0 0 160 130" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><ellipse cx="80" cy="114" rx="52" ry="7" fill="var(--bg-hover)"/><rect x="30" y="22" width="100" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/><path d="M30 38h100" stroke="var(--border-strong)" stroke-width="2"/><circle cx="42" cy="30" r="3" fill="var(--error-default)"/><circle cx="52" cy="30" r="3" fill="var(--warning-default)"/><circle cx="62" cy="30" r="3" fill="var(--success-default)"/><path d="M62 58l12 12M74 58L62 70M90 58l12 12M102 58L90 70" stroke="var(--text-tertiary)" stroke-width="3" stroke-linecap="round"/><path d="M66 86c8-6 20-6 28 0" stroke="var(--text-tertiary)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  chart: (s = 160) => `<svg viewBox="0 0 160 120" width="${s}" style="max-width:100%;height:auto" aria-hidden="true"><rect x="20" y="16" width="120" height="90" rx="12" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="2"/><rect x="36" y="64" width="14" height="28" rx="3" fill="var(--viz-1)"/><rect x="58" y="48" width="14" height="44" rx="3" fill="var(--viz-2)"/><rect x="80" y="56" width="14" height="36" rx="3" fill="var(--viz-3)"/><rect x="102" y="32" width="14" height="60" rx="3" fill="var(--viz-5)"/></svg>`,
  bell: (s = 56) => `<svg viewBox="0 0 56 56" width="${s}" aria-hidden="true"><rect width="56" height="56" rx="14" fill="var(--primary-subtle)"/><path d="M28 14c-7 0-11 5-11 12v6l-3 5h28l-3-5v-6c0-7-4-12-11-12z" fill="var(--primary-default)"/><circle cx="28" cy="41" r="4" fill="var(--primary-default)"/><circle cx="38" cy="16" r="5" fill="var(--error-default)" stroke="var(--bg-surface)" stroke-width="2"/></svg>`,
  spark: (s = 28) => `<svg viewBox="0 0 28 28" width="${s}" aria-hidden="true"><path d="M14 2l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="var(--secondary-default)"/></svg>`,
};

/* Boot happens in index.html after page files register. */
function boot() {
  const nc = document.getElementById('pagecount'); if (nc) nc.textContent = PAGES.length;
  route();
  matchMedia('(max-width:960px)').addEventListener('change', buildNav);
}

/* Accessible names for demo controls: icon-only buttons get a name from their icon, fields from their label */
const ICON_NAMES = { ArrowLeft01: 'Previous', ArrowRight01: 'Next', Search01: 'Search', Heart: 'Like', Comment01: 'Comment', Share01: 'Share', MinusSign: 'Decrease', PlusSign: 'Increase', Home01: 'Home', Cancel01: 'Close', MoreHorizontal: 'More options', MoreVertical: 'More options', Delete02: 'Delete', Edit02: 'Edit', Copy01: 'Copy', Settings01: 'Settings', Notification01: 'Notifications', Menu01: 'Menu' };
function nameControls(root) {
  root.querySelectorAll('button, a[href], [role=button]').forEach(el => {
    if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.textContent.trim()) return;
    const ic = el.querySelector('svg[data-i]'); if (!ic) return;
    const n = ic.dataset.i; el.setAttribute('aria-label', ICON_NAMES[n] || n.replace(/\d+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2'));
  });
  root.querySelectorAll('input, textarea, select').forEach(el => {
    if (el.type === 'hidden' || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.closest('label') || (el.id && root.querySelector(`label[for="${el.id}"]`))) return;
    const f = el.closest('.field, .fld, .form-row'); const lb = f && f.querySelector('label, .lbl, .label');
    const t = (lb && lb.textContent.trim()) || el.placeholder || (el.type === 'password' ? 'Password' : el.type === 'file' ? 'Upload file' : el.tagName === 'TEXTAREA' ? 'Message' : 'Text field');
    el.setAttribute('aria-label', t.replace(/\s*\*$/, '').replace(/\s*\(optional\)$/i, ''));
  });
}
