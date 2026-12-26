/* The home page: a cover that draws the logo, three chapters and a closing panel */
{
const arrow = (s = 16) => I('ArrowRight01', s);
const live = (id, cls = '') => `<div class="hm-x ${cls}" data-hx="${id}"></div>`;
const phone = id => SPEC[id]?.mobile?.[0]?.html || '';

/* Scale a piece to fill its tile */
const grow = h => { const e = h.firstElementChild; if (e) e.style.zoom = Math.min(1.4, (h.clientWidth - 48) / e.offsetWidth, (h.clientHeight - 64) / e.offsetHeight).toFixed(3); };

/* ───────── Numbered sections ───────── */
const ramp = f => `<div class="hm-ramp">${Object.values(DS.PRIM[f]).map(c => `<i style="background:${c}"></i>`).join('')}</div>`;
const looks = () => [['', 'Mudra'], ['glass', 'Liquid Glass'], ['soft', 'Soft'], ['ink', 'Ink'], ['bold', 'Bold']].map(l => `<div class="hm-look" ${l[0] ? `data-look="${l[0]}"` : ''}><div class="card"><small>${l[1]}</small><b>₹2,80,550</b><button class="btn primary sm" tabindex="-1">Add money</button><div class="seg"><button class="on" tabindex="-1">Week</button><button tabindex="-1">Month</button></div></div></div>`).join('');
const PARTS = [
  ['Foundations', 'Colour, type, space, corners and 805 icons, all stored as tokens.', 'Change a token once and every component follows, in light and in dark.', 'colors', 'See the foundations',
    () => `<div class="hm-found"><div>${['blue', 'indigo', 'neutral', 'green', 'amber', 'red'].map(ramp).join('')}</div><div class="hm-type"><span>Aa</span><small>Literata for headings</small></div><div class="hm-type sans"><span>Aa</span><small>Inter for everything else</small></div><div class="hm-ics">${['Home01', 'Search01', 'Wallet01', 'CreditCard', 'ChartHistogram', 'Notification01', 'Calendar03', 'Sparkles', 'Shield01', 'User', 'Heart', 'Settings01'].filter(n => ICONS[n]).map(n => I(n, 24)).join('')}</div></div>`],
  ['Components', 'Forms, cards, tables, sheets and navigation, for web and for phones.', 'Each page shows every state, the measurements, when to use it and the code.', 'components', 'See all components',
    () => `<div class="hm-ph" data-mode="light">${['button', 'date-picker', 'list', 'checkbox'].map(phone).join('')}</div>`],
  ['Motion', 'Springs, bursts and drags that explain what just happened.', 'Pick the kind of movement first, then take the component that already does it.', 'motion-components', 'See everything that moves',
    () => `<div class="hm-three">${['swipe-deck', 'folder-open', 'radial-menu'].map(k => live(k)).join('')}</div>`],
  ['Fintech', 'Fund cards, payments, savings goals and bank cards.', 'Amounts line up, private numbers can hide, and money never moves by accident.', 'x-fund-story', 'Watch the mutual fund story',
    () => `<div class="hm-three">${['sip-growth', 'bank-card', 'goal-ring'].map(k => live(k)).join('')}</div>`],
  ['AI', 'Chat, sources, approvals, and a way to correct a wrong answer.', 'People can see what the AI is doing, check where an answer came from and stop it.', 'ai-chatbot', 'Open the chatbot builder',
    () => `<div class="hm-ph" data-mode="light">${['prompt-starters', 'ai-message', 'plan-preview', 'approval-request'].map(phone).join('')}</div>`],
  ['Style packs', 'One attribute takes the whole system from flat to Liquid Glass.', 'When the next style arrives, you change about ten values and keep your screens.', 'style-packs', 'Try the style packs',
    () => `<div class="hm-looks">${looks()}</div>`],
];
const row = (p, i) => `<details class="hm-row" name="mudra-parts" ${i ? '' : 'open'}><summary><span class="n">0${i + 1}</span><b>${p[0]}</b><span class="t">${p[1]}</span>${I('ArrowDown01', 20)}</summary><div class="hm-open"><div class="hm-vis" data-part="${i}"></div><div class="hm-say"><p>${p[2]}</p><a class="btn outline sm" href="#${p[3]}">${p[4]} ${arrow()}</a></div></div></details>`;

/* ───────── Change one token ───────── */
const ACC = ['#2563EB', '#0F766E', '#15803D', '#C2410C', '#BE185D', '#111827'];
const board = () => `<div class="hm-board" data-hmboard>
<div class="card b1"><div class="row between"><small>Total balance</small><span class="badge primary">This month</span></div><div class="big">₹2,80,550</div><div class="hm-bars" aria-hidden="true">${[38, 52, 44, 66, 58, 82, 100].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div>
<div class="card b2"><h4>Send money</h4><div class="field"><label for="hm-to">To</label><div class="ctl">${I('User', 18)}<input id="hm-to" value="Asha Rao"></div></div><button class="btn primary">Send ₹500</button></div>
<div class="card b3"><label class="toggle"><input type="checkbox" checked aria-label="Repeat monthly"><span class="tr"></span></label><span>Repeat monthly</span></div>
<div class="card b4"><div class="chips"><button class="chip sel">Funds</button><button class="chip">Stocks</button><button class="chip">Gold</button></div></div>
<div class="card b5"><span class="ic">${I('Notification01', 20)}</span><div><b>SIP paid</b><small>₹5,000 went into Bluechip Growth</small></div></div></div>`;

const FAQ = [
  ['Does it work with React?', 'Yes. All 79 animated components come as React and TypeScript as well as plain HTML. The rest are HTML and CSS classes, so they work in React, Vue or anything else that renders HTML.'],
  ['Can I use my own brand colour?', 'Yes. Open the <a href="#theme-studio">Theme studio</a>, pick a colour, the corners and a heading font, then copy the CSS. White text on your colour is checked for contrast as you go.'],
  ['Is it ready for phones?', 'Yes. Component pages show the same part inside a phone as well as on the web, and there is a full set made only for phones: sheets, tab bars, swipe rows and more.'],
  ['Which browsers does it support?', 'All current ones. Chrome and Edge show the full effect. Safari and Firefox use ordinary rounded corners, and their glass blurs the background without bending it.'],
  ['Can an AI assistant use it?', 'Yes. Point your assistant at <a href="llms.txt" target="_blank" rel="noopener">llms.txt</a> and it can find the right component, token and rule. The <a href="#for-ai">Use with AI</a> page has a prompt to paste.'],
];

const PICKS = 6;
const STEPS = [
  ['See it', 'Every component is live, never a picture.', () => live('swipe-deck')],
  ['Change it', 'Pick a colour and it follows, in light and dark.', () => `${live('sip-growth', 'tint')}<div class="xd-sw hm-tint" role="group" aria-label="Colour">${ACC.map((c, i) => `<button data-hmt="${c}" class="${i ? '' : 'on'}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`],
  ['Take it', 'Copy HTML or React. There is nothing to install.', () => `<pre class="hm-code"><code><i>&lt;link</i> rel="stylesheet"\n  href="…/mudra.css"<i>&gt;</i>\n\n<i>&lt;button</i> class="btn primary"<i>&gt;</i>\n  Pay now\n<i>&lt;/button&gt;</i></code></pre><div class="hm-pay"><button class="btn primary lg">Pay now</button></div>`],
];

PAGES.unshift({ id: 'overview', group: 'Get started', title: 'Home', keys: 'overview intro start landing mudra', hub: 1,
  intro: 'A design system for web and mobile: foundations, components, motion, fintech and AI, with code to copy.',
  body: () => `
<section class="cv"><p class="cv-a"><span>Mudra design system</span><span>Version 1.2</span></p>
  <button class="cv-m" data-redraw aria-label="Draw the logo again">${drawnMark('play')}</button>
  <div class="cv-b"><h1>One design system for every screen</h1><div><p>Components, motion and tokens for web and mobile. Try one here, copy the code and ship it.</p><div class="row"><a class="btn primary lg" href="#components">Browse the components</a><button class="btn ghost lg" data-stop="0">Start reading ${I('ArrowDown01', 18)}</button></div></div></div>
</section>`
  + film()
  + band({ kind: 'start', tag: 'h2', label: 'Chapter 1', title: 'Introduction', text: 'A mudra is a precise hand gesture in Indian classical dance. Every component here works the same way: small, exact and easy to repeat.' })
  + sec('How it works', 'You see it live, change it, then take the code with you.', `<div class="cards three">${STEPS.map(t => `<article class="hm-step"><div>${t[2]()}</div><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('')}</div>`)
  + sec('In numbers', 'Counted from the system itself, so they are always right.', `<div class="cards hm-nums">${[['Pages with live examples', PAGES.length], ['Animated components to copy', XM.length], ['Icons, outline and filled', 805], ['Colour tokens for light and dark', Object.keys(DS.SEM.light).length * 2]].map(n => `<div><b data-count="${n[1]}">${n[1]}</b><span>${n[0]}</span></div>`).join('')}</div>`)
  + band({ kind: 'comp', tag: 'h2', label: 'Chapter 2', title: 'Components', text: 'Buttons, forms, cards, charts, payments and AI. Play with one first, and copy it when it feels right.' })
  + sec('Try them here', 'These are running, not recorded. Tap, drag and hover.', `<div class="chips-bar bare" role="group" aria-label="Filter by group">${['', ...XG].map(g => `<button data-hg="${g}" aria-pressed="${!g}">${g || 'All'}<small>${g ? XM.filter(m => m.group === g).length : XM.length}</small></button>`).join('')}</div><div class="xg" data-hgrid></div><a class="btn outline bare hm-all" href="#interactive">See all ${XM.length} ${arrow()}</a>`)
  + sec('What is inside', 'Six parts, built to work as one.', `<div class="hm-rows">${PARTS.map(row).join('')}</div>`)
  + band({ kind: 'found', tag: 'h2', label: 'Chapter 3', title: 'Make it yours', text: 'Your colour, your corners, your style. The components stay the same underneath.' })
  + sec('Change one token', 'Pick a colour or a corner. Nothing below is redrawn by hand.', `<div class="cards hm-tok"><div class="hm-ctl"><div><b>Colour</b><div class="xd-sw" role="group" aria-label="Colour">${ACC.map((c, i) => `<button data-hmc="${c}" class="${i ? '' : 'on'}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></div><div><b>Corners</b><div class="seg" role="group" aria-label="Corners">${[['0', 'Sharp'], ['1', 'Smooth'], ['1.7', 'Round']].map((r, i) => `<button data-hmr="${r[0]}" class="${i === 1 ? 'on' : ''}">${r[1]}</button>`).join('')}</div></div><a class="btn outline" href="#theme-studio">Open the Theme studio ${arrow()}</a></div>${board()}</div>`)
  + sec('Switch the whole style', 'One attribute takes every component from flat to Liquid Glass.', `<div class="cards hm-looks">${looks()}</div><a class="btn outline bare hm-all" href="#style-packs">Try the style packs ${arrow()}</a>`)
  + sec('Good to know', 'The questions people ask before they start.', `<div class="hm-faq">${FAQ.map((f, i) => `<details name="mudra-faq" ${i ? '' : 'open'}><summary>${f[0]}${I('Add01', 20)}</summary><p>${f[1]}</p></details>`).join('')}</div>`)
  + `<section class="closing">${MARK(88)}<div><h2>Start with one component</h2><p>Link one stylesheet, paste a button and it works.</p></div><button class="btn lg hm-copy" data-hmcopy>${I('Copy01', 18)}<span>Copy the starter code</span></button></section>`,
  after: m => {
    /* Live pieces start when they come into view and stop when they leave */
    let tint = '';
    const stage = new IntersectionObserver(es => es.forEach(async e => {
      const h = e.target; h._see = e.isIntersecting;
      if (!e.isIntersecting) return h._x && (h._x.abort(), h._x = null, h.innerHTML = '');
      await XPAGE.loadX(); if (h._see && !h._x && h.isConnected) { XPAGE.mount(h, XPAGE.byId(h.dataset.hx), { vars: h.matches('.tint') ? tint : '' }); grow(h); }
    }), { rootMargin: '120px' });
    const watch = r => r.querySelectorAll('[data-hx]').forEach(h => stage.observe(h));
    const fill = d => { const v = d.querySelector('[data-part]'); if (v.innerHTML) return; v.innerHTML = PARTS[v.dataset.part][5](); if (v.dataset.part % 3 === 1) v.setAttribute('inert', ''); nameControls(v); watch(v); };
    m.querySelectorAll('.hm-row').forEach(d => { if (d.open) fill(d); d.addEventListener('toggle', () => d.open && fill(d)); });
    watch(m);
    const grid = m.querySelector('[data-hgrid]');
    const draw = g => { grid.innerHTML = (g ? XM.filter(x => x.group === g) : XPAGE.mixed).slice(0, PICKS).map(XPAGE.tile).join(''); m.querySelectorAll('[data-hg]').forEach(b => b.setAttribute('aria-pressed', b.dataset.hg === g)); XPAGE.watchTiles(m); };
    draw('');
    m.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset, bd = m.querySelector('[data-hmboard]');
      const pick = () => b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      if ('hg' in d) draw(d.hg);
      if (d.hmc) { pick(); bd.style.setProperty('--acc', d.hmc); bd.classList.add('tinted'); }
      if (d.hmr) { pick(); bd.style.setProperty('--rs', d.hmr); }
      if (d.hmt) { pick(); tint = `--mx-color:${d.hmt}`; const h = m.querySelector('.hm-x.tint'); h.firstElementChild?.style.setProperty('--mx-color', d.hmt); }
      if ('redraw' in d) { const g = b.querySelector('.dm'); g.classList.remove('play'); g.getBoundingClientRect(); g.classList.add('play'); }
    };
    /* Numbers count up once */
    if (isReduced()) return;
    const nums = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; nums.unobserve(e.target);
      const n = +e.target.dataset.count, t0 = performance.now();
      const tick = t => { const k = Math.min(1, (t - t0) / 900); e.target.textContent = Math.round(n * (1 - (1 - k) ** 4)); if (k < 1 && e.target.isConnected) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    m.querySelectorAll('[data-count]').forEach(n => nums.observe(n));
  } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-hmcopy]'); if (!b) return;
  const base = 'https://aanandkarthikeyan.github.io/mudra-ds/dist/';
  navigator.clipboard?.writeText(`<link rel="stylesheet" href="${base}mudra.css">\n<script src="${base}mudra.js" defer></` + `script>\n\n<button class="btn primary">Pay now</button>`).then(() => { const s = b.querySelector('span'); s.textContent = 'Copied'; setTimeout(() => { s.textContent = 'Copy the starter code'; }, 1600); });
});
}
