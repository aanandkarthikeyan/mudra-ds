/* Iconography: 800+ icons in categories, each as outline and filled. The full set loads only when this page opens. */
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const ICONS_PAGE = () => ({
  id: 'iconography', title: 'Iconography', keys: 'icons hugeicons svg fintech filled outline solid category commerce health travel',
  intro: 'Over 800 icons in 21 categories, from fintech to food. Every icon comes as an outline and a filled version drawn from the same path, so the pair always lines up.',
  body: () => [
    sec('Library', 'Pick a style and a category, or search by name. Click an icon to copy its SVG, name or React import.', `<div class="ic-bar">
      <div class="ctl search">${I('Search01', 18)}<input id="iconq" placeholder="Search 800+ icons" aria-label="Search icons"></div>
      <div class="seg" data-ic="style" role="group" aria-label="Style"><button class="on" data-v="">Outline</button><button data-v="1">Filled</button><button data-v="2">Both</button></div>
      <div class="seg" data-ic="size" role="group" aria-label="Size"><button data-v="20">20</button><button class="on" data-v="24">24</button><button data-v="32">32</button></div>
    </div>
    <div class="ic-cats" id="iccats" role="group" aria-label="Category"></div>
    <div id="iclib" class="ic-lib"><div class="row center" style="padding:60px 0"><span class="spin"></span></div></div>
    <div class="ic-sheet" id="icsheet" hidden></div>`),
    sec('Outline or filled', 'Outline is the default. Filled means “selected” or “on”, so state never depends on colour alone.', demo('State pairs', `<div class="ic-pairs">${[['Home01', 'Home'], ['Heart', 'Like'], ['Bookmark01', 'Save'], ['Notification01', 'Alerts'], ['Star', 'Rate'], ['Message01', 'Chat']].map((x, i) => `<button class="ic-pair ${i % 2 ? '' : 'on'}" aria-pressed="${!(i % 2)}" data-pair><span class="o">${I(x[0], 26)}</span><span class="f">${I(x[0], 26, '', 1)}</span>${x[1]}</button>`).join('')}</div>`)),
    sec('Sizes', 'Icons sit on a 24px grid with a 1.5px line. Use these four sizes only.', demo('Sizes', `<div class="ic-sizes">${[[16, 'xs', 'Tables, inline'], [20, 'sm', 'Buttons, inputs'], [24, 'md', 'Navigation, lists'], [32, 'lg', 'Empty states']].map(s => `<div><span>${I('Rocket01', s[0])}${I('Rocket01', s[0], '', 1)}</span><b>${s[1]} · ${s[0]}px</b><small>${s[2]}</small></div>`).join('')}</div>`)),
    sec('Colour', 'Icons take the text colour around them. Status colours carry meaning; pair them with words.', demo('Meaning', `<div class="ic-sizes">${[['text-primary', 'Home01', 'Default'], ['text-tertiary', 'Settings01', 'Quiet'], ['primary-text', 'Star', 'Active'], ['success-text', 'CheckmarkCircle02', 'Success'], ['warning-text', 'Alert02', 'Warning'], ['error-text', 'AlertCircle', 'Error']].map(c => `<div><span style="color:var(--${c[0]})">${I(c[1], 24)}${I(c[1], 24, '', 1)}</span><small>${c[2]}</small></div>`).join('')}</div>`)),
    sec('In containers', 'When an icon needs more presence, give it a tinted tile in one of three shapes.', demo('Tiles', `<div class="row center" style="gap:16px">${[['Bank', 'primary', '12px'], ['PiggyBank', 'success', '12px'], ['Invoice01', 'warning', '50%'], ['ShieldUser', 'info', '50%'], ['Sparkles', 'secondary', '16px'], ['Alert02', 'error', '16px']].map(c => `<span class="ic-tile" style="background:var(--${c[1]}-subtle);color:var(--${c[1]}-text);border-radius:${c[2]}">${I(c[0], 24, '', 1)}</span>`).join('')}</div>`)),
  ],
  after: async m => {
    if (!window.ICON_CATS) await loadScript('icons-full.js');
    const lib = m.querySelector('#iclib'), cats = m.querySelector('#iccats'), q = m.querySelector('#iconq'), sheet = m.querySelector('#icsheet');
    if (!lib) return;
    const st = { style: '', size: 24, cat: 'All' }, names = Object.keys(ICON_CATS);
    const total = new Set(Object.values(ICON_CATS).flat()).size;
    const human = n => n.replace(/0?\d+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2');
    cats.innerHTML = ['All', ...names].map(c => `<button class="chip ${c === 'All' ? 'sel' : ''}" data-cat="${c}">${c}<small>${c === 'All' ? total : ICON_CATS[c].length}</small></button>`).join('');
    const cell = n => `<button class="icon-cell" data-n="${n}" aria-label="${human(n)}"><span class="g">${st.style !== '1' ? I(n, st.size) : ''}${st.style ? I(n, st.size, '', 1) : ''}</span><span class="nm">${human(n)}</span></button>`;
    const draw = () => {
      const s = q.value.trim().toLowerCase().replace(/\s/g, '');
      const g = names.filter(c => st.cat === 'All' || c === st.cat).map(c => [c, ICON_CATS[c].filter(n => !s || n.toLowerCase().includes(s) || c.toLowerCase().includes(s))]).filter(x => x[1].length);
      lib.innerHTML = g.length ? g.map(([c, l]) => `<section class="ic-group"><h3>${c}<small>${l.length}</small></h3><div class="icon-grid ${st.style === '2' ? 'both' : ''}">${l.map(cell).join('')}</div></section>`).join('') : `<div class="ic-none">${I('Search01', 28)}<b>No icon matches “${esc(q.value)}”</b><span>Try a simpler word, like “card” or “user”.</span></div>`;
    };
    draw();
    q.addEventListener('input', draw);
    m.querySelectorAll('[data-ic]').forEach(sg => sg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st[sg.dataset.ic] = b.dataset.v; draw(); } }));
    cats.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; st.cat = b.dataset.cat; cats.querySelectorAll('.chip').forEach(c => c.classList.toggle('sel', c === b)); draw(); });
    lib.addEventListener('click', e => {
      const b = e.target.closest('.icon-cell'); if (!b) return; const n = b.dataset.n;
      lib.querySelectorAll('.icon-cell.sel').forEach(c => c.classList.remove('sel')); b.classList.add('sel');
      sheet.hidden = false;
      sheet.innerHTML = `<div class="pv">${I(n, 40)}${I(n, 40, '', 1)}</div><div class="tx"><b>${human(n)}</b><code>${n}</code></div><div class="ac"><button class="btn sm outline" data-cp="svg">Copy outline SVG</button><button class="btn sm outline" data-cp="fill">Copy filled SVG</button><button class="btn sm primary" data-cp="react">Copy import</button></div><button class="x" aria-label="Close">${I('Cancel01', 18)}</button>`;
      sheet.onclick = ev => {
        if (ev.target.closest('.x')) { sheet.hidden = true; b.classList.remove('sel'); return; }
        const c = ev.target.closest('[data-cp]'); if (!c) return; const k = c.dataset.cp;
        const t = k === 'react' ? `import { ${n} } from 'mudra-ui/icons';` : I(n, 24, '', k === 'fill').replace(/ class="[^"]*"| data-i="[^"]*"| aria-hidden="true"/g, '').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
        navigator.clipboard?.writeText(t).catch(() => { }); const old = c.textContent; c.textContent = 'Copied'; setTimeout(() => c.textContent = old, 1200);
      };
    });
  },
  usage: { do: ['Pair icons with a label unless the meaning is universal (close, search, menu).', 'Use filled for the selected tab, saved item or active toggle.', 'Give icon-only buttons an aria-label and a tooltip.'], dont: ['Mix outline and filled in one toolbar unless it shows state.', 'Mix icon libraries or stroke weights.', 'Scale icons to sizes outside the four above.'] },
});
