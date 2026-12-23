/* Mudra — Motion foundation page. Every demo runs on the Web Animations API with the real motion tokens,
   so “Play” always restarts cleanly and reduced motion can be simulated. */
{
const { MOTION } = DS;
const EZ = () => MOTION.easing, DUR = k => parseInt(MOTION.duration[k]) || 0;
const MO = { reduced: false };
const sysReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const isReduced = window.isReduced = () => MO.reduced || sysReduced();

/* Catalogue of transitions: keyframes, duration token, easing token, what moves. */
const T = {
  fade: { n: 'Fade', d: 'base', e: 'standard', what: 'opacity', k: [{ opacity: 0 }, { opacity: 1 }], obj: 'card' },
  scale: { n: 'Scale in', d: 'base', e: 'enter', what: 'opacity + scale .92 → 1', k: [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'scale(1)' }], obj: 'card' },
  slideUp: { n: 'Slide up', d: 'slow', e: 'enter', what: 'opacity + y 16px', k: [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], obj: 'toast' },
  slideIn: { n: 'Slide in from edge', d: 'slow', e: 'enter', what: 'x 100% → 0', k: [{ transform: 'translateX(105%)' }, { transform: 'none' }], obj: 'panel' },
  slideOut: { n: 'Exit', d: 'quick', e: 'exit', what: 'opacity + y 8px, faster than entry', k: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px)' }], obj: 'toast', reset: 1 },
  expand: { n: 'Expand', d: 'slow', e: 'standard', what: 'clip from top', k: [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], obj: 'acc' },
  rotate: { n: 'Rotate', d: 'base', e: 'standard', what: 'chevron 0 → 180°', k: [{ transform: 'rotate(0)' }, { transform: 'rotate(180deg)' }], obj: 'chev', toggle: 1 },
  shake: { n: 'Shake', d: 'slow', e: 'standard', what: 'x ±6px, for errors only', k: [{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], obj: 'input', noReduce: 1 },
  pop: { n: 'Pop', d: 'slow', e: 'emphasized', what: 'scale 1 → 1.2 → 1', k: [{ transform: 'scale(1)' }, { transform: 'scale(1.25)', offset: .4 }, { transform: 'scale(1)' }], obj: 'heart', noReduce: 1 },
  pulse: { n: 'Attention pulse', d: 'slower', e: 'standard', what: 'ring grows and fades', k: [{ boxShadow: '0 0 0 0 color-mix(in srgb,var(--primary-default) 50%,transparent)' }, { boxShadow: '0 0 0 14px transparent' }], obj: 'dot', noReduce: 1 },
  stagger: { n: 'Stagger', d: 'slow', e: 'enter', what: 'each row +40ms', k: [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], obj: 'list', each: 40 },
  cross: { n: 'Crossfade', d: 'base', e: 'standard', what: 'skeleton out, content in', obj: 'cross' },
  count: { n: 'Count up', d: 'slower', e: 'enter', what: 'number 0 → value', obj: 'count' },
  fill: { n: 'Progress fill', d: 'slower', e: 'standard', what: 'width 0 → value', k: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], obj: 'bar' },
  morph: { n: 'Morph', d: 'slow', e: 'emphasized', what: 'button → spinner → tick', obj: 'morph' },
  flip: { n: 'Reorder', d: 'slow', e: 'standard', what: 'items move to new place', obj: 'flip' },
};
const OBJ = {
  card: '<div class="mo-card"><i></i><span></span><span class="s"></span></div>',
  toast: `<div class="mo-toast">${I('CheckmarkCircle02', 16)}Saved</div>`,
  panel: '<div class="mo-panel"><span></span><span class="s"></span><span></span></div>',
  acc: '<div class="mo-acc"><span></span><span class="s"></span><span></span></div>',
  chev: `<span class="mo-chev">${I('ArrowDown01', 22)}</span>`,
  input: '<div class="mo-input">wrong@</div>',
  heart: `<span class="mo-heart">${I('Favourite', 26)}</span>`,
  dot: '<span class="mo-dot"></span>',
  list: '<div class="mo-list"><span></span><span></span><span></span><span></span></div>',
  cross: '<div class="mo-cross"><div class="sk1"><span></span><span class="s"></span></div><div class="real"><b>Revenue</b><small>$4.2M this quarter</small></div></div>',
  count: '<b class="mo-count" data-to="1280">1,280</b>',
  bar: '<div class="mo-bar"><i></i></div>',
  morph: `<span class="btn primary sm mo-morph">Save</span>`,
  flip: '<div class="mo-flip"><span style="--c:var(--viz-1)">A</span><span style="--c:var(--viz-2)">B</span><span style="--c:var(--viz-3)">C</span><span style="--c:var(--viz-4)">D</span></div>',
};
function play(key, stage) {
  const t = T[key], red = isReduced();
  const dur = red ? Math.min(DUR(t.d), 150) : DUR(t.d), easing = EZ()[t.e];
  const el = stage.firstElementChild;
  const fadeOnly = [{ opacity: 0 }, { opacity: 1 }];
  if (key === 'cross') { const a = el.querySelector('.sk1'), b = el.querySelector('.real'); a.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing, fill: 'forwards' }); b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing, fill: 'forwards', delay: red ? 0 : dur * .4 }); return; }
  if (key === 'count') { const to = +el.dataset.to, t0 = performance.now(); const f = x => 1 - Math.pow(1 - x, 3); if (red) { el.textContent = to.toLocaleString(); return; } const step = now => { const x = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * f(x)).toLocaleString(); if (x < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); return; }
  if (key === 'morph') { el.style.transition = red ? 'none' : `width ${dur}ms ${easing}, border-radius ${dur}ms ${easing}`; el.style.width = el.offsetWidth + 'px'; el.textContent = ''; el.innerHTML = '<span class="spin xs white"></span>'; requestAnimationFrame(() => { el.style.width = '32px'; el.style.borderRadius = '999px'; el.style.padding = '0'; }); setTimeout(() => { el.innerHTML = I('Tick02', 16); el.style.background = 'var(--success-default)'; el.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: red ? 0 : 200, easing: EZ().emphasized }); }, red ? 300 : 900); setTimeout(() => { el.removeAttribute('style'); el.textContent = 'Save'; }, 2200); return; }
  if (key === 'flip') { const kids = [...el.children]; const first = kids.map(k => k.getBoundingClientRect()); kids.reverse().forEach(k => el.appendChild(k)); const last = kids.map(k => k.getBoundingClientRect()); kids.forEach((k, i) => { const dx = first[i].left - last[i].left; if (!red) k.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: dur, easing }); }); return; }
  const kf = red && !t.noReduce ? fadeOnly : (red && t.noReduce ? [{ opacity: .4 }, { opacity: 1 }] : t.k);
  if (t.each) { [...el.children].forEach((c, i) => c.animate(kf, { duration: dur, easing, delay: red ? 0 : i * t.each, fill: 'both' })); return; }
  const target = key === 'fill' ? el.querySelector('i') : el;
  if (t.toggle) { el._on = !el._on; target.animate(el._on ? kf : [...kf].reverse(), { duration: dur, easing, fill: 'forwards' }); return; }
  const a = target.animate(kf, { duration: dur, easing, fill: t.reset ? 'none' : 'both' });
  if (t.reset) a.onfinish = () => target.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: 400, fill: 'both' });
}
/* Track = a dot moving across a lane. Width is measured, so it works at every screen size. */
function runTrack(tr, easing, dur) {
  const dot = tr.querySelector('i'), w = tr.clientWidth - dot.offsetWidth - 12, red = isReduced();
  if (red) { dot.animate([{ opacity: 0, transform: `translateX(${w}px)` }, { opacity: 1, transform: `translateX(${w}px)` }], { duration: 150, fill: 'forwards' }); return; }
  dot.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${w}px)` }], { duration: dur, easing, fill: 'forwards' });
}
function curve(v) {
  const m = v.slice(v.indexOf('(')).match(/[-\d.]+/g).map(Number), S = 64, P = 14;
  const X = x => P + x * S, Y = y => P + (1 - y) * S;
  return `<svg class="mo-curve" viewBox="0 0 ${S + P * 2} ${S + P * 2}" aria-hidden="true"><rect x="${P}" y="${P}" width="${S}" height="${S}" rx="3"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(m[0])}" y2="${Y(m[1])}"/><line x1="${X(1)}" y1="${Y(1)}" x2="${X(m[2])}" y2="${Y(m[3])}"/><path d="M${X(0)} ${Y(0)} C${X(m[0])} ${Y(m[1])} ${X(m[2])} ${Y(m[3])} ${X(1)} ${Y(1)}"/><circle cx="${X(m[0])}" cy="${Y(m[1])}" r="2.5"/><circle cx="${X(m[2])}" cy="${Y(m[3])}" r="2.5"/></svg>`;
}
const EASE_USE = { standard: 'Things that move within the screen: tabs, accordions, reorder.', enter: 'Things arriving: menus, modals, toasts, sheets. Fast start, gentle stop.', exit: 'Things leaving. Slow start, fast end, so they get out of the way.', emphasized: 'Small playful moments: toggles, likes, success. A slight overshoot.' };
const DUR_USE = { fast: 'Press feedback, colour change', quick: 'Hover, small toggles', base: 'Dropdowns, fades, most transitions', slow: 'Modals, drawers, toasts, sheets', slower: 'Large, page-level transitions only' };

window.MOTION_PAGE = () => ({ id: 'motion', title: 'Motion basics', keys: 'animation easing duration transition stagger micro interaction reduced motion gesture choreography', intro: 'Motion explains change: where something came from, where it went and what just happened. It is short, purposeful, built from tokens, and switches to simple fades when someone asks for reduced motion.', body: () => [
  `<div class="mo-bar-top"><label class="toggle"><input type="checkbox" role="switch" data-mo-reduce ${MO.reduced ? 'checked' : ''}><span class="tr"></span>Simulate reduced motion</label><span class="mo-note">${sysReduced() ? 'Your device asks for reduced motion, so every demo below uses the reduced version.' : 'Turn this on to see what people with reduced motion get.'}</span></div>`,
  sec('Principles', '', `<div class="mo-princ">${[['Target01', 'Purposeful', 'Every animation answers “what changed?”. If it explains nothing, remove it.'], ['Flash', 'Quick', '100–300ms for almost everything. People should never wait for motion.'], ['Activity01', 'Natural', 'Things accelerate and slow down like real objects. Nothing moves linearly.'], ['Shield01', 'Kind', 'Reduced motion swaps movement for fades. Nothing flashes more than 3 times a second.']].map(p => `<div class="mo-p"><span class="ic">${I(p[0], 18)}</span><b>${p[1]}</b><p>${p[2]}</p></div>`).join('')}</div>`),
  sec('Duration', 'Same distance, same easing, different duration tokens. Longer distances and bigger surfaces get longer durations.', demo('Durations', `<div class="col mo-tracks">${Object.entries(MOTION.duration).filter(([k]) => k !== 'instant').map(([k, v]) => `<div class="mo-row" data-track data-ease="standard" data-dur="${parseInt(v)}"><span class="mo-l"><code>duration-${k}</code><b>${v}</b><small>${DUR_USE[k] || ''}</small></span><div class="mo-track"><i></i></div><button class="btn icon ghost sm" aria-label="Play ${k}" data-track-play>${I('PlayCircle', 18)}</button></div>`).join('')}<div class="row"><button class="btn outline sm" data-track-all>${I('PlayCircle', 16)}Play all</button></div></div>`, { vp: false })),
  sec('Easing', 'Each curve over the same 600ms. The graph shows how speed changes over time.', demo('Easing curves', `<div class="col mo-tracks">${Object.entries(MOTION.easing).map(([k, v]) => `<div class="mo-row" data-track data-ease="${k}" data-dur="600">${curve(v)}<span class="mo-l"><code>ease-${k}</code><small>${EASE_USE[k]}</small><small class="cb">${v}</small></span><div class="mo-track"><i></i></div><button class="btn icon ghost sm" aria-label="Play ${k}" data-track-play>${I('PlayCircle', 18)}</button></div>`).join('')}<div class="row"><button class="btn outline sm" data-track-all>${I('PlayCircle', 16)}Play all</button></div></div>`, { vp: false })),
  sec('Transitions', 'The building blocks. Click any tile to play it; the label shows the tokens it uses.', `<div class="mo-grid">${Object.entries(T).map(([k, t]) => `<div class="mo-tile" role="button" tabindex="0" aria-label="Play ${t.n}" data-mo="${k}"><span class="mo-stage">${OBJ[t.obj]}</span><span class="mo-meta"><b>${t.n}</b><small>${MOTION.duration[t.d]} · ${t.e} · ${t.what}</small></span><span class="mo-play">${I('PlayCircle', 16)}</span></div>`).join('')}</div>`),
  sec('Micro-interactions', 'Small responses to a single action. Try them.', demo('Micro-interactions', `<div class="mo-micro">${[
    ['Press', `<button class="btn primary mo-press">Press me</button>`, 'scale .97 · 100ms'],
    ['Like', `<button class="btn icon ghost mo-like" aria-pressed="false" aria-label="Like">${I('Favourite', 22)}</button>`, 'pop · 300ms emphasized'],
    ['Toggle', `<label class="toggle"><input type="checkbox" role="switch" checked><span class="tr"></span></label>`, 'thumb · 200ms emphasized'],
    ['Copy', `<button class="btn outline sm mo-copy">${I('Copy01', 16)}Copy link</button>`, 'icon swap · 150ms'],
    ['Add to cart', `<span class="anchor"><button class="btn outline icon mo-cart" aria-label="Add to cart">${I('ShoppingCart01', 20)}</button><span class="count mo-badge">2</span></span>`, 'badge bump · 300ms'],
    ['Error', `<div class="ctl mo-err" style="width:100%;max-width:170px"><input value="12/13/2026" aria-label="Date"></div>`, 'shake · 300ms'],
  ].map(m => `<div class="mo-m">${m[1]}<b>${m[0]}</b><small>${m[2]}</small></div>`).join('')}</div>`, { vp: false })),
  sec('Choreography', 'When several things move, one leads and the rest follow. Enter in order, leave together and faster.', demo('Choreography', `<div class="mo-chor"><div class="mo-sheet" data-chor><div class="h"><span></span></div><div class="r"><i></i><span></span></div><div class="r"><i></i><span></span></div><div class="r"><i></i><span></span></div><div class="b"></div></div><div class="col" style="gap:8px;align-items:flex-start"><button class="btn primary sm" data-chor-in>${I('PlayCircle', 16)}Enter</button><button class="btn outline sm" data-chor-out>Exit</button><small style="color:var(--text-tertiary);font-size:13px;max-width:240px;line-height:19px">Enter: surface 300ms, then rows every 40ms. Exit: everything together in 150ms.</small></div></div>`, { vp: false })),
  sec('Component motion', 'Where each component’s motion comes from. Use these values, not new ones.', table(['Component', 'Enter', 'Exit', 'Movement'], [['Dropdown, popover, tooltip', '150–200ms · enter', '100ms · exit', 'Fade + 4px toward the trigger, scale .98 → 1'], ['Modal, popup', '300ms · enter', '200ms · exit', 'Scrim fades; dialog up 12px + scale .96 → 1'], ['Bottom sheet', '300ms · enter', '200ms · exit', 'Slides from the bottom; follows the finger while dragging'], ['Drawer, side panel', '300ms · enter', '200ms · exit', 'Slides from its edge'], ['Toast', '300ms · enter', '150ms · exit', 'Up 16px + fade; swipe to dismiss'], ['Accordion', '300ms · standard', '200ms · standard', 'Height + chevron rotate'], ['Tabs indicator', '200ms · standard', '—', 'Slides to the new tab'], ['Toggle, checkbox', '200ms · emphasized', '—', 'Thumb slides with slight overshoot; tick draws in'], ['Skeleton → content', '200ms · standard', '—', 'Crossfade, no movement'], ['AI streaming text', 'per word', '—', 'Words appear; cursor blinks at 1s'], ['Page change (mobile)', '300ms · standard', '250ms', 'New screen slides in from the right; back reverses']])),
  sec('Gestures on mobile', 'Motion that follows the finger must track it 1:1, then finish with the right easing on release.', table(['Gesture', 'Follows finger', 'Commits when', 'On release'], [['Swipe to dismiss (toast, card)', 'Yes, x only', 'Moved 40% of width or flicked faster than 500px/s', 'Exit 200ms; else spring back 300ms emphasized'], ['Drag bottom sheet', 'Yes, y only; rubber-bands past the top', 'Passes a snap point or flicked', 'Snaps to nearest point, 300ms enter'], ['Pull to refresh', 'Yes, with resistance', 'Pulled 64px', 'Spinner holds until done, then 200ms back'], ['Long press', 'No', 'Held 500ms', 'Scale .97 while holding, menu pops 200ms'], ['Swipe between tabs', 'Yes, x only', 'Moved 50% or flicked', 'Finishes with 300ms standard']])),
  sec('Reduced motion', 'When the device asks for reduced motion, every movement becomes a short fade. Nothing is removed that people need to understand the change.', table(['Instead of', 'Use'], [['Slide, scale, expand', 'Fade, 150ms'], ['Shake on error', 'Red border and message only'], ['Stagger', 'Everything fades in together'], ['Count up', 'Final number straight away'], ['Streaming cursor, shimmer, pulse', 'Static, no blinking'], ['Parallax, auto-playing carousels', 'Off']]) + codeBlock(`@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 1ms !important;\n    transition-duration: 150ms !important;\n    transition-property: opacity, color, background-color !important;\n  }\n}`, 'CSS')),
  sec('Tokens', '', codeBlock(`:root {\n${Object.entries(MOTION.duration).map(([k, v]) => `  --duration-${k}: ${v};`).join('\n')}\n${Object.entries(MOTION.easing).map(([k, v]) => `  --ease-${k}: ${v};`).join('\n')}\n}\n\n/* Example */\n.menu { transition: opacity var(--duration-base) var(--ease-enter),\n                    transform var(--duration-base) var(--ease-enter); }`, 'CSS')),
], usage: { do: ['Animate opacity and transform only; they stay smooth on cheap phones.', 'Make exits faster than entrances.', 'Let people interrupt any animation; a second tap wins.', 'Respect reduced motion everywhere.'], dont: ['Animate anything that happens on every keystroke.', 'Use durations over 500ms in product UI.', 'Bounce or spin things only for decoration.', 'Block input until an animation finishes.'] }, a11y: ['<code>prefers-reduced-motion: reduce</code> swaps movement for fades (see above).', 'Nothing flashes more than three times per second.', 'Auto-moving content longer than 5 seconds has a pause control.'] });

/* Interactions */
const ease = k => EZ()[k];
document.addEventListener('click', e => {
  const t = e.target; let el;
  if ((el = t.closest('[data-mo]'))) { play(el.dataset.mo, el.querySelector('.mo-stage')); return; }
  if ((el = t.closest('[data-track-play]'))) { const r = el.closest('[data-track]'); runTrack(r.querySelector('.mo-track'), ease(r.dataset.ease), +r.dataset.dur); return; }
  if ((el = t.closest('[data-track-all]'))) { el.closest('.mo-tracks').querySelectorAll('[data-track]').forEach(r => runTrack(r.querySelector('.mo-track'), ease(r.dataset.ease), +r.dataset.dur)); return; }
  if ((el = t.closest('.mo-like'))) { const on = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', on); el.classList.toggle('on', on); if (on && !isReduced()) el.animate(T.pop.k, { duration: 300, easing: ease('emphasized') }); return; }
  if ((el = t.closest('.mo-copy'))) { el.innerHTML = I('Tick02', 16) + 'Copied'; el.firstElementChild.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: isReduced() ? 0 : 150, easing: ease('enter') }); setTimeout(() => el.innerHTML = I('Copy01', 16) + 'Copy link', 1500); return; }
  if ((el = t.closest('.mo-cart'))) { const b = el.parentNode.querySelector('.mo-badge'); b.textContent = +b.textContent + 1; if (!isReduced()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)', offset: .4 }, { transform: 'scale(1)' }], { duration: 300, easing: ease('emphasized') }); return; }
  if ((el = t.closest('.mo-err'))) { el.classList.add('is-error'); if (!isReduced()) el.animate(T.shake.k, { duration: 300, easing: ease('standard') }); return; }
  if ((el = t.closest('[data-chor-in]'))) { const s = el.closest('.mo-chor').querySelector('[data-chor]'), red = isReduced(); s.animate(red ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: red ? 150 : 300, easing: ease('enter'), fill: 'both' }); [...s.children].forEach((c, i) => c.animate(red ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: red ? 150 : 200, easing: ease('enter'), delay: red ? 0 : 150 + i * 40, fill: 'both' })); return; }
  if ((el = t.closest('[data-chor-out]'))) { const s = el.closest('.mo-chor').querySelector('[data-chor]'); s.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: isReduced() ? 'none' : 'translateY(12px)' }], { duration: 150, easing: ease('exit'), fill: 'both' }); return; }
});
document.addEventListener('change', e => { if (e.target.matches('[data-mo-reduce]')) MO.reduced = e.target.checked; });
document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('.mo-tile'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); } });
document.addEventListener('pointerdown', e => { const b = e.target.closest('.mo-press'); if (b && !isReduced()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(.97)' }], { duration: 100, easing: ease('standard'), fill: 'forwards' }); });
document.addEventListener('pointerup', () => document.querySelectorAll('.mo-press').forEach(b => b.animate([{ transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 150, easing: ease('enter'), fill: 'forwards' })));
}
