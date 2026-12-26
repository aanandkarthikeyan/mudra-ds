/* Interactive components: the gallery, one page per component and the list by type of motion.
   Everything comes from x/*.html through x-meta.js (names) and dist/x.js (code, loaded only here). */
{
const SITE_URL = 'https://aanandkarthikeyan.github.io/mudra-ds/';
const XID = m => 'x-' + m.id, byId = id => XM.find(m => m.id === id);
const TYPES = {
  Follow: 'Tracks the pointer. Use it to show that something is alive and ready.',
  Spring: 'Overshoots a little and settles. Use it when something has weight.',
  Stagger: 'Items move one after another, so a group reads in order.',
  Morph: 'One thing becomes another. The eye never loses it.',
  Reveal: 'Content uncovers itself in the direction people read.',
  Progress: 'Movement that means how much is done or how long is left.',
  Drag: 'Stays under the finger and answers when it is let go.',
  Feedback: 'A quick reply to a press, under a fifth of a second.',
  Burst: 'A short celebration. Save it for moments people earned.',
  Loop: 'Moves slowly without end. Keep it behind the content.',
  Story: 'Several moves in a row that explain what happened.',
  Scroll: 'Tied to the scroll position. People set the speed.',
};
let ready;
const loadX = () => ready ||= (window.X ? Promise.resolve() : loadScript('dist/x.js'));
const styled = new Set();
function style(id) {
  if (styled.has(id)) return;
  styled.add(id);
  const s = document.createElement('style'); s.textContent = X[id].c; document.head.append(s);
}
/* Autoplay clicks a control for you. While it does, the component must not take the keyboard or scroll the page. */
const quiet = new Set(), focus = HTMLElement.prototype.focus;
HTMLElement.prototype.focus = function (o) { for (const h of quiet) if (h.contains(this)) return; focus.call(this, o); };
function mount(host, m, { play = true, vars = '', size = '' } = {}) {
  style(m.id);
  host._x?.abort(); clearTimeout(host._t);
  const stop = host._x = new AbortController(), d = X[m.id];
  host.innerHTML = d.h;
  const el = host.firstElementChild;
  if (size) el.classList.add(size);
  if (vars) el.style.cssText += ';' + vars;
  d.f?.(el, stop.signal);
  if (play && m.auto && m.auto !== '-' && !isReduced()) host._t = setTimeout(() => {
    if (!el.isConnected) return;
    const b = el.matches(m.auto) ? el : el.querySelector(m.auto);
    quiet.add(host); b?.click();
    setTimeout(() => { quiet.delete(host); if (host.contains(document.activeElement)) document.activeElement.blur(); }, 900);
  }, 600);
  return el;
}
const unmount = host => { host._x?.abort(); clearTimeout(host._t); host.innerHTML = ''; };

/* ───────── Tiles ───────── */
const FORMATS = [['html', 'HTML'], ['react', 'React'], ['install', 'Command']];
const install = (m, how = 'npx') => `${{ npx: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx --bun' }[how]} shadcn@latest add ${SITE_URL}r/${m.id}.json`;
const tile = m => `<article class="xg-t ${m.bg ? 'bg' : ''}" data-x="${m.id}" data-g="${m.group}" data-m="${m.motion}"><div class="xg-s" data-stage aria-label="${esc(m.title)}, live preview"></div><footer><a href="#${XID(m)}"><b>${m.title}</b><small>${m.motion}</small></a><button class="btn sm ghost icon" data-xreplay aria-label="Replay ${esc(m.title)}">${I('Refresh', 16)}</button><button class="btn sm outline" data-xcopy aria-label="Copy ${esc(m.title)}">${I('Copy01', 15)}<span>Copy</span></button></footer></article>`;
let seen;
function fitTile(host, m) {
  const el = host.firstElementChild;
  if (!el || m.bg) return;
  const w = host.clientWidth - 32, h = host.clientHeight - 32, s = Math.min(1, w / el.offsetWidth, h / el.offsetHeight);
  el.style.zoom = s < 1 ? s.toFixed(3) : '';
}
/* Only the tiles on screen are running */
function watchTiles(root) {
  seen?.disconnect();
  seen = new IntersectionObserver(es => es.forEach(async e => {
    const host = e.target, m = byId(host.parentNode.dataset.x);
    host._see = e.isIntersecting;
    if (!e.isIntersecting) { if (host._x) unmount(host), host._x = null; return; }
    await loadX();
    if (!host._see || host._x || !host.isConnected) return;
    mount(host, m); fitTile(host, m);
  }), { rootMargin: '60px 0px' });
  root.querySelectorAll('[data-stage]').forEach(s => seen.observe(s));
}
const flash = (b, t = 'Copied') => { const old = b.innerHTML; if (b.dataset.busy) return; b.dataset.busy = 1; b.innerHTML = I('Tick02', 15) + `<span>${t}</span>`; setTimeout(() => { b.innerHTML = old; delete b.dataset.busy; }, 1400); };
const put = (t, b) => navigator.clipboard?.writeText(t).then(() => flash(b)).catch(() => flash(b, 'Select it'));
const format = () => store('mudra-copy') || 'html';
document.addEventListener('click', async e => {
  let b;
  if (b = e.target.closest('[data-xreplay]')) { const t = b.closest('[data-x]'), h = t.querySelector('[data-stage]'), m = byId(t.dataset.x); await loadX(); mount(h, m); fitTile(h, m); }
  if (b = e.target.closest('[data-xcopy]')) { const m = byId(b.closest('[data-x]').dataset.x), f = format(); await loadX(); put(f === 'react' ? XCODE.react(m) : f === 'install' ? install(m) : XCODE.page(m), b); }
  if (b = e.target.closest('[data-xfmt]')) { store('mudra-copy', b.dataset.xfmt); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
});
const fmtBar = () => `<span class="xg-fmt"><span>Copy as</span><span class="seg-mini" role="group" aria-label="What Copy gives you">${FORMATS.map(f => `<button data-xfmt="${f[0]}" class="${format() === f[0] ? 'on' : ''}">${f[1]}</button>`).join('')}</span></span>`;

/* ───────── Gallery ───────── */
/* The wall opens with the richest pieces, then takes one from each group in turn so no screen looks the same */
const FIRST = ['fund-story', 'glass-tabs', 'bell-notify', 'swipe-deck', 'magnetic', 'aurora', 'dynamic-island', 'pay-success', 'glass-player'].map(byId).filter(Boolean);
const MIXED = [...new Set([...FIRST, ...Array.from({ length: 20 }, (_, i) => XG.map(g => XM.filter(m => m.group === g && !FIRST.includes(m))[i])).flat().filter(Boolean)])];
PAGES.push({ id: 'interactive', title: 'Interactive components', group: 'Explore', keys: 'react bits animated motion copy paste gallery button micro interaction gsap',
  intro: `${XM.length} animated components to copy into any project, with no library to install. Each one works in light and dark, and stays still for people who prefer less motion.`,
  body: () => `<div class="p-bar"><div class="chips-bar" role="group" aria-label="Filter by group"><button data-xg="">All<small>${XM.length}</small></button>${XG.map(g => `<button data-xg="${g}">${g}<small>${XM.filter(m => m.group === g).length}</small></button>`).join('')}</div><div class="xg-bar"><div class="ctl sm search">${I('Search01', 16)}<input data-xq type="search" placeholder="Search ${XM.length} components" aria-label="Search interactive components"></div>${fmtBar()}</div></div><div class="xg">${MIXED.map(tile).join('')}</div><p class="xg-none" hidden>Nothing matches that. Try “card”, “button” or “loading”.</p>`,
  after: m => {
    const q = m.querySelector('[data-xq]'), chips = [...m.querySelectorAll('[data-xg]')];
    let g = sessionStorage.getItem('mudra-xg') || '';
    const draw = () => {
      const t = q.value.trim().toLowerCase(); let n = 0;
      chips.forEach(c => { const on = c.dataset.xg === g; c.setAttribute('aria-pressed', on); });
      m.querySelectorAll('.xg-t').forEach(el => { const x = byId(el.dataset.x), ok = (!g || x.group === g) && (!t || [x.title, x.group, x.motion, x.about].join(' ').toLowerCase().includes(t)); el.hidden = !ok; n += ok; });
      m.querySelector('.xg-none').hidden = n > 0;
    };
    q.addEventListener('input', draw);
    chips.forEach(c => c.addEventListener('click', () => { g = c.dataset.xg; sessionStorage.setItem('mudra-xg', g); draw(); }));
    draw(); watchTiles(m);
  } });

/* ───────── One page per component ───────── */
const COLORS = ['#2563eb', '#0f766e', '#15803d', '#c2410c', '#be185d', '#0f172a'];
const camelVar = v => v.replace(/^--/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const a11y = m => [
  m.tags.includes('button') && 'Built on a real <code>button</code>, so Tab, Enter and Space work without extra code.',
  m.tags.includes('input') && 'Built on a real <code>input</code>, so the keyboard, screen readers and forms understand it.',
  m.tags.includes('nav') && 'The current item is marked with <code>aria-current</code>, not only with colour.',
  m.motion === 'Drag' && 'Everything a drag can do also has a tap, click or arrow key.',
  m.group === 'Backgrounds' && 'The moving layer is hidden from screen readers, and the text on top stays real text.',
  'With reduced motion turned on, it goes straight to the final state.',
  m.group === 'Liquid Glass' && 'With reduced transparency turned on, the bending is switched off.',
].filter(Boolean);
const related = m => { const near = XM.filter(x => x.group === m.group), i = near.indexOf(m), same = [...near.slice(i + 1), ...near.slice(0, i)]; return [...same.slice(0, 2), ...XM.filter(x => x.group !== m.group && x.motion === m.motion), ...same.slice(2)].slice(0, 3); };
const codeSec = () => `<div class="xd-code"><div class="tabs" role="tablist" aria-label="Code">${['HTML', 'CSS', 'JS', 'React', 'React + TypeScript'].map((t, i) => `<button role="tab" data-xt="${t}" class="${i ? '' : 'on'}" aria-selected="${!i}">${t}</button>`).join('')}</div><div class="cblock"><div class="cbh"><span data-xn></span><button class="btn xs ghost" data-copy>${I('Copy01', 14)} Copy</button></div><pre tabindex="0"><code data-xc>Loading…</code></pre></div></div>`;
const propRows = m => [
  ...m.controls.map(c => c.type === 'size' ? ['size', "'sm' | '' | 'lg'", 'medium', 'Height, padding and text size together. In HTML, add the class <code>sm</code> or <code>lg</code>.'] : c.type === 'color' ? ['color', 'string', 'primary', 'Main colour. In HTML, set <code>--mx-color</code>.'] : [camelVar(c.v), 'number', String(c.value), `${c.label}, from ${c.min} to ${c.max}. In HTML, set <code>${c.v}</code>.`]),
  ['className, style, …', 'HTML attributes', '', 'Passed to the outer element.'],
];
const detail = m => ({ id: XID(m), title: m.title, group: m.group, keys: `${m.motion} animated interactive ${m.id.replace(/-/g, ' ')}`, intro: m.about, x: 1, x_: m,
  body: () => {
    const size = m.controls.some(c => c.type === 'size');
    return `<div class="xd" data-x="${m.id}"><div class="xd-bar"><span class="xd-try">${I('Cursor01', 16)}${m.try}</span><span class="xd-tools"><button class="btn sm ghost" data-xd="replay">${I('Refresh', 16)}Replay</button><button class="btn sm ghost icon" data-xd="mode" aria-label="Switch this preview between light and dark">${I('Moon02', 16)}</button><button class="btn sm ghost icon" data-xd="phone" aria-pressed="false" aria-label="Phone width">${I('SmartPhone01', 16)}</button></span></div><div class="xd-stage ${m.bg ? 'bg' : ''}"><div class="xd-w" data-main></div></div>${m.controls.length ? `<div class="xd-ctl">${m.controls.map(c => c.type === 'size' ? `<div><span>Size</span><div class="seg-mini" role="group" aria-label="Size">${[['sm', 'Small'], ['', 'Medium'], ['lg', 'Large']].map(s => `<button data-xs="${s[0]}" class="${s[0] ? '' : 'on'}">${s[1]}</button>`).join('')}</div></div>` : c.type === 'color' ? `<div><span>Colour</span><div class="xd-sw" role="group" aria-label="Colour">${COLORS.map(k => `<button data-xk="${k}" style="background:${k}" aria-label="${k}"></button>`).join('')}<label aria-label="Any colour">${I('PaintBrush01', 14)}<input type="color" data-xany value="#2563eb"></label></div></div>` : `<label><span>${c.label}<output>${c.value}</output></span><input type="range" class="slider" data-xr="${c.v}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"></label>`).join('')}</div>` : ''}</div>`
    + (m.note ? `<div class="alert info" style="margin-top:16px">${I('InformationCircle', 20)}<div>${m.note}</div></div>` : '')
    + (size ? sec('Sizes', 'Three sizes, the same motion. The large one is 56px high, comfortable for a thumb.', `<div class="xd-sizes">${[['sm', 'Small', 36], ['', 'Medium', 44], ['lg', 'Large', 56]].map(s => `<figure><div data-size="${s[0]}"></div><figcaption>${s[1]}<small>${s[2]}px</small></figcaption></figure>`).join('')}</div>`) : '')
    + sec('Code', 'Paste the HTML, CSS and JS into any page, or take the React version. Your changes above are already in it.', codeSec() + `<div class="row xd-acts"><button class="btn sm outline" data-xd="file">${I('Download01', 16)}Download as one page</button><button class="btn sm outline" data-xd="pen">${I('ArrowUpRight01', 16)}Open in CodePen</button></div>`)
    + sec('Install', 'For React projects that use the shadcn command line. It adds the component and its styles to your code, so you own it.', `<div class="xd-code"><div class="tabs" role="tablist" aria-label="Package manager">${[['npx', 'npm'], ['pnpm', 'pnpm'], ['yarn', 'yarn'], ['bun', 'bun']].map((t, i) => `<button role="tab" data-xi="${t[0]}" class="${i ? '' : 'on'}" aria-selected="${!i}">${t[1]}</button>`).join('')}</div>${codeBlock(install(m), 'Terminal')}</div>` + codeBlock(`import ${pascal(m.id.replace(/-/g, ' '))} from '@/components/mudra/${m.id}';\n\n<${pascal(m.id.replace(/-/g, ' '))}${m.controls.some(c => c.type === 'size') ? ' size="lg"' : ''}${m.controls.some(c => c.type === 'color') ? ' color="#0f766e"' : ''} />`, 'Use it'))
    + sec('Props', '', table(['Prop', 'Type', 'Default', 'What it does'], propRows(m).map(r => [`<code>${r[0]}</code>`, `<code>${esc(r[1])}</code>`, r[2] ? `<code>${r[2]}</code>` : 'None', r[3]])))
    + sec('The motion', '', table(['Part', 'Value'], [['Type', `<a href="#motion-components">${m.motion}</a>. ${TYPES[m.motion]}`], ['What moves', m.moves], ['Timing', m.timing], ['Needs', 'Nothing. No library, no build step.']]))
    + sec('Accessibility', '', `<div class="prose"><ul>${a11y(m).map(t => `<li>${t}</li>`).join('')}</ul></div>`)
    + sec('Goes well with', '', `<div class="xg">${related(m).map(tile).join('')}</div>`);
  },
  after: async root => {
    watchTiles(root);
    const box = root.querySelector('.xd'), host = box.querySelector('[data-main]'), code = root.querySelector('[data-xc]'), name = root.querySelector('[data-xn]');
    const vars = {}; let size = '', tab = 'HTML';
    await loadX(); if (!host.isConnected) return;
    const live = play => mount(host, m, { play, size, vars: Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';') });
    /* the copied code carries the changes made in the panel */
    const tuned = s => {
      const css = Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';');
      if (!css && !size) return s;
      return s.replace(/<(\w+)([^>]*?)class="([^"]*)"([^>]*)>/, (_, t, a, c, b) => {
        const st = (a + b).match(/ style="([^"]*)"/), rest = (a + b).replace(/ style="[^"]*"/, '');
        return `<${t}${rest.startsWith(' ') ? '' : ' '}class="${c}${size ? ' ' + size : ''}"${css || st ? ` style="${[st && st[1], css].filter(Boolean).join(';')}"` : ''}${rest.trimEnd()}>`;
      });
    };
    const show = () => {
      const t = { HTML: () => tuned(XCODE.html(m)), CSS: () => XCODE.css(m), JS: () => XCODE.js(m) || '/* This one is pure CSS. No JavaScript needed. */', React: () => XCODE.react(m), 'React + TypeScript': () => XCODE.react(m, true) }[tab]();
      code.textContent = t.trim(); code.parentElement.classList.toggle('wrap', tab === 'HTML');
      name.textContent = { HTML: m.id + '.html', CSS: m.id + '.css', JS: m.id + '.js', React: m.id + '.jsx', 'React + TypeScript': m.id + '.tsx' }[tab];
    };
    const page = () => XCODE.page({ ...m }, root.ownerDocument.documentElement.dataset.mode).replace(XCODE.html(m), () => tuned(XCODE.html(m)));
    live(true); show();
    root.querySelectorAll('[data-size]').forEach(h => mount(h, m, { play: false, size: h.dataset.size }));
    const set = (k, v) => { vars[k] = v; live(false); show(); };
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const d = b.dataset, pick = sel => b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      if (d.xs !== undefined) { size = d.xs; pick(); live(false); show(); }
      if (d.xk) { pick(); set('--mx-color', d.xk); }
      if (d.xt) { tab = d.xt; show(); }
      if (d.xi) b.closest('.xd-code').querySelector('code').textContent = install(m, d.xi);
      if (d.xd === 'replay') live(true);
      if (d.xd === 'mode') { const now = box.dataset.mode || document.documentElement.dataset.mode, next = now === 'dark' ? 'light' : 'dark'; box.dataset.mode = next; b.innerHTML = I(next === 'dark' ? 'Sun03' : 'Moon02', 16); live(false); }
      if (d.xd === 'phone') { const on = box.classList.toggle('phone-w'); b.setAttribute('aria-pressed', on); b.classList.toggle('sel', on); live(false); }
      if (d.xd === 'file') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([page()], { type: 'text/html' })); a.download = m.id + '.html'; a.click(); }
      if (d.xd === 'pen') { const f = document.createElement('form'); f.action = 'https://codepen.io/pen/define'; f.method = 'POST'; f.target = '_blank'; const i = document.createElement('input'); i.type = 'hidden'; i.name = 'data'; i.value = JSON.stringify({ title: m.title + ' · Mudra', html: tuned(XCODE.html(m)), css: `body{min-height:100vh;margin:0;display:grid;place-items:center}\n${XCODE.css(m)}`, js: XCODE.js(m) }); f.append(i); document.body.append(f); f.submit(); f.remove(); }
    });
    root.addEventListener('input', e => {
      const d = e.target.dataset;
      if (d.xr) { e.target.closest('label').querySelector('output').textContent = e.target.value; set(d.xr, e.target.value); }
      if ('xany' in d) set('--mx-color', e.target.value);
    });
  } });
XM.forEach(m => PAGES.push(detail(m)));

/* ───────── In the Motion group: the same components, by type of motion ───────── */
PAGES.push({ id: 'motion-components', title: 'Components in motion', group: 'Motion', keys: 'interactive follow spring stagger morph reveal progress drag burst loop story scroll', wide: 1,
    intro: `Every interactive component, sorted by how it moves. Pick the kind of motion first, then the component that already does it.`,
    body: () => `<div class="p-bar"><div class="xg-bar">${fmtBar()}</div></div>` + Object.keys(TYPES).map(t => { const l = XM.filter(m => m.motion === t); return l.length ? sec(t, TYPES[t], `<div class="xg">${l.map(tile).join('')}</div>`) : ''; }).join(''),
    after: watchTiles });
window.XPAGE = { mixed: MIXED, tile, watchTiles, loadX, mount, byId };
}
