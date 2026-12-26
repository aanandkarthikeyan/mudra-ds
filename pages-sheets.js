/* Mudra — Bottom sheet, Popup and Empty state: one shared “message” anatomy
   (illustration + heading + body + CTAs) with every CTA layout, a live builder and real use cases. */
{
const PHN = (content, overlay = '') => `<div class="phone"><div class="notch"></div><div class="scr">${PST}${content}</div>${overlay}</div>`;
/* What sits behind a sheet: a real screen, not grey bars */
const BG = [
  k => `<div class="pk-hero">${k.img('lake', '', 'A lake at Reine')}<div class="pk-onpic"><h5>Reine cabin</h5><small>Lofoten, from ₹9,200 a night</small></div></div>${k.body(`<div class="pk-scroll">${['coast-road', 'fjord', 'snow'].map(n => `<a>${k.img(n)}</a>`).join('')}</div>`, 'pad')}`,
  k => `<div class="pk-head"><h5>September</h5>${k.rb('CheckmarkCircle02', 'Select')}</div>${k.body(`<div class="pk-mosaic">${['lake', 'coast-road', 'fjord', 'sun-road', 'glacier', 'bikes', 'snow', 'dusk-coast', 'protea', 'luthier', 'bicycle'].map(n => k.img(n)).join('')}</div>`)}`,
  k => `<div class="pk-fill">${k.MAP}</div>`,
  k => `<div class="pk-head"><h5>Fresh today</h5>${k.rb('ShoppingBag01', 'Bag')}</div>${k.body(`<div class="pk-grid">${[['bread', 'Country loaf', '₹220'], ['beans', 'Monsoon Malabar', '₹540'], ['protea', 'Winter protea', '₹680'], ['bouquet', 'Market bunch', '₹450']].map(x => `<a>${k.img(x[0])}<b>${x[1]}</b><small>${x[2]}</small></a>`).join('')}</div>`)}`,
];
const bgScreen = (n = 0) => `<div class="pk">${BG[n % 4](PKIT)}</div>`;
const STACK = (ic = 'Add01') => `<div class="ms-stack" aria-hidden="true"><i><u></u><u></u></i><i><u></u><u></u></i><i><u></u><u></u></i><b>${I(ic, 30)}</b></div>`;
const PIX = (n, alt) => `<div class="ms-photo"><img src="photos/${n}.webp" alt="${alt || ''}" loading="lazy"></div>`;
const PLACE = (w = 160, h = 110) => `<div class="ms-ph" style="width:${w}px;height:${h}px">${I('Image01', 22)}<span>Illustration<br>${w} × ${h}</span></div>`;
const ICO = (ic, tone = 'primary') => `<span class="ms-ico ${tone}">${I(ic, 26)}</span>`;
const ARTS = { art: o => ART[o.art || 'rocket'](o.artSize || 150), place: o => PLACE(o.phW, o.phH), icon: o => ICO(o.icon || 'Notification01', o.tone), stack: o => STACK(o.icon), photo: o => PIX(o.pic, o.picAlt), none: () => '' };
/* CTA layouts */
function ctas(o) {
  const p = o.primary || 'Continue', s = o.secondary || 'Not now', danger = o.danger ? 'danger' : 'primary', sz = o.size ?? 'lg';
  switch (o.cta) {
    case 'one': return `<div class="ms-ctas one"><button class="btn ${danger} ${sz} block">${p}</button></div>`;
    case 'stacked': return `<div class="ms-ctas stacked"><button class="btn ${danger} ${sz} block">${p}</button><button class="btn ${o.secStyle || 'ghost'} ${sz} block">${s}</button></div>`;
    case 'side': return `<div class="ms-ctas duo"><button class="btn outline ${sz}">${s}</button><button class="btn ${danger} ${sz}">${p}</button></div>`;
    case 'link': return `<div class="ms-ctas stacked"><button class="btn ${danger} ${sz} block">${p}</button><button class="btn link sm" style="align-self:center">${s}</button></div>`;
    case 'three': return `<div class="ms-ctas stacked"><button class="btn primary ${sz} block">${p}</button><button class="btn outline ${sz} block">${s}</button><button class="btn ghost ${sz} block">${o.third || 'Cancel'}</button></div>`;
    default: return '';
  }
}
const msg = o => `<div class="ms ${o.align === 'left' ? 'left' : ''}">${o.ill && o.ill !== 'none' ? `<div class="ms-art">${ARTS[o.ill](o)}</div>` : ''}${o.eyebrow ? `<span class="badge ${o.eyebrowTone || 'primary'}">${o.eyebrow}</span>` : ''}<h4>${o.title}</h4>${o.body ? `<p>${o.body}</p>` : ''}${o.extra || ''}${ctas(o)}</div>`;
const sheet = (o) => `<div class="dim"><div class="sheet ms-sheet">${o.handle !== false ? '<div class="grab"></div>' : ''}${o.close ? `<button class="ms-x" aria-label="Close">${I('Cancel01', 20)}</button>` : ''}${o.pic && !o.ill ? PIX(o.pic, o.picAlt) : ''}${o.html || msg(o)}</div></div>`;
const popupBox = (o, phone) => `<div class="modal popup ms-pop ${phone ? 'ph' : ''}" role="dialog" aria-label="${o.title}">${o.close !== false ? `<button class="x" aria-label="Close">${I('Cancel01', 18)}</button>` : ''}${o.pic && !o.ill ? PIX(o.pic, o.picAlt) : ''}<div class="ms-pad">${msg(o)}</div></div>`;

/* ───── Builder (shared by the three pages) ───── */
const OPTS = {
  ill: [['photo', 'Photo'], ['art', 'Illustration'], ['place', 'Placeholder'], ['icon', 'Icon'], ['none', 'None']],
  cta: [['one', 'One'], ['stacked', 'Stacked'], ['side', 'Side by side'], ['link', 'One + link'], ['none', 'None']],
  align: [['center', 'Centre'], ['left', 'Left']],
  close: [['handle', 'Handle'], ['x', 'Close button'], ['both', 'Both']],
  size: [['page', 'Full page'], ['card', 'In a card'], ['inline', 'Inline']],
  view: [['web', 'Desktop'], ['phone', 'Phone']],
};
const ctl = (lbl, key, on, opts = OPTS[key]) => `<div class="cb-ctl"><span class="lbl">${lbl}</span><div class="seg" role="radiogroup" aria-label="${lbl}">${opts.map(([v, t]) => `<button role="radio" aria-checked="${v === on}" class="${v === on ? 'on' : ''}" data-bk="${key}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
const B = {
  sheet: { st: { ill: 'photo', cta: 'stacked', align: 'center', close: 'handle' }, ctl: s => ctl('Illustration', 'ill', s.ill) + ctl('Actions', 'cta', s.cta) + ctl('Alignment', 'align', s.align) + ctl('Dismiss', 'close', s.close),
    render: s => PHN(bgScreen(0), sheet({ ill: s.ill, pic: 'dusk-coast', art: 'bell', artSize: 120, icon: 'Notification01', cta: s.cta, align: s.align, handle: s.close !== 'x', close: s.close !== 'handle', title: 'Know when prices drop', body: 'We’ll send one message when the cabin gets cheaper. Nothing else.', primary: 'Turn on', secondary: 'Not now' })) },
  popup: { st: { ill: 'photo', cta: 'side', align: 'center', view: 'web' }, ctl: s => ctl('Preview', 'view', s.view) + ctl('Illustration', 'ill', s.ill) + ctl('Actions', 'cta', s.cta) + ctl('Alignment', 'align', s.align),
    render: s => { const o = { ill: s.ill === 'photo' ? '' : s.ill, pic: 'barista', art: 'gift', artSize: 130, icon: 'Gift', cta: s.cta, align: s.align, title: 'Your first class is free', body: 'Two hours at the bar with Asha. Bring nothing, leave with a bag of beans.', primary: 'Book a seat', secondary: 'Maybe later', size: s.view === 'phone' ? 'lg' : '' }; return s.view === 'phone' ? PHN(bgScreen(3), `<div class="dim c">${popupBox(o, 1)}</div>`) : `<div class="scrim-demo" style="min-height:460px;width:100%">${popupBox(o)}</div>`; } },
  empty: { st: { ill: 'stack', cta: 'side', size: 'card' }, ctl: s => ctl('Illustration', 'ill', s.ill, [['stack', 'Cards'], ['art', 'Drawing'], ['place', 'Placeholder'], ['icon', 'Icon'], ['none', 'None']]) + ctl('Actions', 'cta', s.cta) + ctl('Size', 'size', s.size, OPTS.size),
    render: s => { const o = { ill: s.size === 'inline' && s.ill !== 'none' ? 'icon' : s.ill, art: 'inbox', artSize: s.size === 'page' ? 180 : 130, phW: 200, phH: 130, icon: s.ill === 'stack' ? 'Add01' : 'Folder01', cta: s.cta, title: 'No projects yet', body: 'Projects keep your files, tasks and people together.', primary: `${I('Add01', 18)}Create project`, secondary: `${I('Upload01', 18)}Import`, size: s.size === 'inline' ? 'sm' : '' }; const m = `<div class="empty ms-empty ${s.size}">${msg(o)}</div>`; return s.size === 'card' ? `<div class="card" style="width:100%;max-width:560px">${m}</div>` : s.size === 'inline' ? `<div class="tbl-wrap" style="width:100%"><table class="doc"><thead><tr><th>Project</th><th>Owner</th><th>Updated</th></tr></thead><tbody><tr><td colspan="3">${m}</td></tr></tbody></table></div>` : `<div style="width:100%;padding:24px 0">${m}</div>`; } },
};
function builder(kind) { const b = B[kind]; return `<div class="ms-builder" data-bkind="${kind}"><div class="cb-panel">${b.ctl(b.st)}</div><div class="ms-stage" data-bstage>${b.render(b.st)}</div></div>`; }
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-bk]'); if (!btn) return;
  const root = btn.closest('[data-bkind]'), b = B[root.dataset.bkind];
  b.st[btn.dataset.bk] = btn.dataset.v;
  btn.parentNode.querySelectorAll('[data-bk]').forEach(x => { x.classList.toggle('on', x === btn); x.setAttribute('aria-checked', x === btn); });
  root.querySelector('[data-bstage]').innerHTML = b.render(b.st);
});

const CTA_RULES = table(['Layout', 'When', 'Rules'], [
  ['One', 'A single next step: “Done”, “Got it”, “Continue”.', 'Primary, full width on mobile.'],
  ['Stacked', 'A clear main action and a quiet way out, on phones.', 'Primary on top, secondary (ghost or outline) below, both full width.'],
  ['Side by side', 'Two equal-weight choices, or short labels (≤ 12 characters each).', 'Secondary left (outline), primary right. Equal widths. Stack them if either label wraps.'],
  ['One + link', 'Main action plus a rare alternative: “Skip”, “Learn more”.', 'Link is centred under the button, never more prominent.'],
  ['None', 'Pure information that closes itself or with the handle / ×.', 'Must have a visible close or auto-dismiss.'],
  ['Three', 'Rare. Share sheets or “Save / Don’t save / Cancel”.', 'Stacked only: primary, outline, ghost.'],
]);

/* ───── Bottom sheet ───── */
const SHEET_CASES = [
  ['Permission · stacked', 'Primary on top, quiet way out below.', { bg: 0, ill: 'photo', pic: 'dusk-coast', cta: 'stacked', title: 'Know when prices drop', body: 'One message when the cabin gets cheaper. Nothing else.', primary: 'Tell me', secondary: 'Not now' }],
  ['Confirm · side by side', 'Two short, equal choices. Destructive action on the right.', { bg: 1, ill: 'none', extra: `<div class="ms-fan">${['fjord', 'lake', 'protea'].map(n => `<img src="photos/${n}.webp" alt="">`).join('')}</div>`, cta: 'side', danger: 1, title: 'Delete 3 photos?', body: 'They leave all your devices. You have 30 days to change your mind.', primary: 'Delete', secondary: 'Keep' }],
  ['Success · one CTA', 'A single next step.', { bg: 0, ill: 'icon', icon: 'Tick02', tone: 'success', cta: 'one', title: 'You’re going to Reine', body: '16 to 20 December, two guests. The door code arrives at noon.', primary: 'See the trip' }],
  ['First use · one + link', 'A picture of the moment it helps with.', { bg: 3, ill: 'photo', pic: 'espresso', cta: 'link', title: 'Pay at the counter', body: 'Point your camera at any UPI code and hold still.', primary: 'Try it now', secondary: 'Skip for now' }],
  ['Offer · image on top', 'A real picture sells the offer.', { bg: 3, pic: 'bread', cta: 'stacked', secStyle: 'outline', eyebrow: 'Until Sunday', title: 'A loaf on us', body: 'Order twice this week and the third loaf is free.', primary: 'Claim my loaf', secondary: 'View terms' }],
  ['Rating · side by side', 'Custom content above the actions.', { bg: 2, ill: 'none', cta: 'side', title: 'How was Ravi?', body: 'Church Street to Indiranagar, 18 minutes.', extra: `<span class="av xl img4 ms-face">RK</span><div class="ms-stars">${[1, 2, 3, 4, 5].map(i => `<span class="${i < 5 ? 'on' : ''}">${I('Star', 38)}</span>`).join('')}</div>`, primary: 'Send', secondary: 'Skip' }],
  ['Info · no CTA', 'A short explanation. No action needed; closes with ×.', { bg: 2, ill: 'none', cta: 'none', title: 'Where your ₹49 goes', body: 'You see this before you pay. It never changes after.', extra: `<dl class="ms-split"><i style="flex:35"></i><i style="flex:9"></i><i style="flex:5"></i></dl><dl class="ms-dl"><div><dt>Rider</dt><dd>₹35</dd></div><div><dt>Packing</dt><dd>₹9</dd></div><div><dt>Card fee</dt><dd>₹5</dd></div></dl>`, close: 1 }],
  ['Action list', 'A list of choices instead of buttons.', { bg: 1, html: `<div class="ms-sharerow"><img src="photos/lake.webp" alt=""><span><b>Reine at noon</b><small>21 September, 18 MB</small></span></div><div class="ms-people">${[['MI', 'Meera', 'img'], ['RK', 'Ravi', 'img4'], ['AS', 'Asha', 'img3'], ['GH', 'Grace', 'img2']].map(p => `<button><span class="av ${p[2]}">${p[0]}</span>${p[1]}</button>`).join('')}</div><div class="ms-list">${[['Link01', 'Copy link'], ['Message01', 'Send in a message'], ['Download01', 'Save to device'], ['Delete02', 'Delete', 1]].map(r => `<button class="${r[2] ? 'danger' : ''}">${I(r[0], 22)}${r[1]}</button>`).join('')}</div>` }],
  ['With a field · one CTA', 'Short input inside the sheet; keyboard pushes it up.', { bg: 2, ill: 'none', cta: 'one', title: 'Help Ravi find you', body: '', extra: `<label class="pk-f foc ms-f"><small>Note for the rider</small><span><input value="Blue gate, ring twice" aria-label="Note for the rider"></span></label><div class="ms-chips">${['Leave at the door', 'Call me', 'Don’t ring'].map(c => `<span class="chip">${c}</span>`).join('')}</div>`, primary: 'Save note' }],
];
window.SHEET_PAGE = () => ({ id: 'bottom-sheet', title: 'Bottom sheet', keys: 'mobile sheet illustration cta actions permission confirm', intro: 'A mobile surface that rises from the bottom: an illustration, a heading, body copy and one or two actions. For permissions, confirmations, offers and quick choices on phones.', body: () => [
  sec('Build one', 'Every option the sheet supports. Change any of them and the phone updates.', builder('sheet')),
  sec('Use cases', 'Real sheets for the situations teams meet most often.', `<div class="phones">${SHEET_CASES.map(([t, d, o]) => `<figure class="ph-fig">${PHN(bgScreen(o.bg), sheet(o))}<figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', 'Pick the layout from what the person is deciding, not from how much room there is.', CTA_RULES),
  sec('Anatomy', '', table(['Part', 'Spec'], [['Grab handle', '36 × 4px, border/strong, 8px from top'], ['Close button', 'Optional, 40px, top right; required when there’s no CTA'], ['Illustration', 'A photo or drawing up to 190px tall, a 76px icon, or a placeholder while art is in progress'], ['Heading', '26/32 Literata Regular, max 2 lines'], ['Body', '16/24, text/secondary, max 3 lines'], ['Actions', '56px buttons, fully round; 10px gap; 20px above'], ['Corners', '38px top only'], ['Padding', '22px sides, 24px + safe area at the bottom']])),
], usage: { do: ['Use for one focused message or decision on mobile.', 'Allow swipe down and tap outside to dismiss non-critical sheets.', 'Keep labels to verbs: “Turn on”, “Delete”.'], dont: ['Stack sheets on top of sheets.', 'Use on desktop; use a Popup or Modal instead.', 'Put more than three actions; use an action list.'] }, a11y: ['Labelled dialog; focus moves into the sheet and returns to the trigger.', '<kbd>Esc</kbd>, swipe down and the close button all dismiss it.', 'The destructive button says what it does (“Delete 3 photos”), not “OK”.'] });

/* ───── Popup ───── */
const POP_CASES = [
  ['Announcement · side by side', { bg: 0, pic: 'glacier', eyebrow: 'New', title: 'Maps work offline', body: 'Save a region before you go. Trails, huts and water stay with you.', cta: 'side', primary: 'Save a region', secondary: 'Later' }],
  ['Offer · stacked', { bg: 3, pic: 'barista', eyebrow: 'Six seats left', title: 'Your first class is free', body: 'Two hours at the bar with Asha, this Sunday at nine.', cta: 'stacked', primary: 'Book a seat', secondary: 'Maybe later' }],
  ['Celebration · one CTA', { bg: 1, ill: 'none', title: 'Ten walks, 64 km', body: 'That’s Bengaluru to Nandi Hills, on foot. Your badge is on your profile.', extra: `<div class="ms-fan">${['sun-road', 'lake', 'snow'].map(n => `<img src="photos/${n}.webp" alt="">`).join('')}</div>`, cta: 'one', primary: 'Share it', close: false }],
  ['Destructive · side by side', { ill: 'icon', icon: 'Delete02', tone: 'error', title: 'Delete this trip?', body: '“Reine in December” and its 24 photos go for everyone.', cta: 'side', danger: 1, primary: 'Delete', secondary: 'Keep it', close: false }],
  ['Placeholder art · one + link', { ill: 'place', phW: 260, phH: 140, title: 'Bring your frames in', body: 'Connect Figma and keep editing in both places.', cta: 'link', primary: 'Connect Figma', secondary: 'How it works' }],
  ['No illustration · side by side', { ill: 'none', title: 'Leave without saving?', body: 'Your changes to “Winter menu” will be lost.', cta: 'side', primary: 'Save', secondary: 'Discard', close: false }],
];
window.POPUP_PAGE = () => ({ id: 'popup', title: 'Popup', keys: 'promo modal illustration announcement dialog cta', intro: 'A centred illustrated dialog for announcements, offers, celebrations and important confirmations. Same anatomy as the bottom sheet, so content moves between them unchanged.', body: () => [
  sec('Build one', 'Switch between desktop and phone, and try every illustration and action layout.', builder('popup')),
  sec('Use cases', '', `<div class="ms-popgrid">${POP_CASES.map(([t, o]) => `<figure class="ms-popcase"><div class="scrim-demo" style="min-height:0;padding:28px 16px">${popupBox(o)}</div><figcaption>${t}</figcaption></figure>`).join('')}</div>`),
  sec('On a phone', 'On phones the popup keeps 16px from the screen edges; stacked actions are preferred.', `<div class="phones">${POP_CASES.slice(0, 3).map(([t, o]) => `<figure class="ph-fig">${PHN(bgScreen(o.bg), `<div class="dim c">${popupBox(Object.assign({}, o, { size: 'lg', cta: o.cta === 'side' ? 'stacked' : o.cta }), 1)}</div>`)}<figcaption><b>${t.split(' · ')[0]}</b>Side-by-side actions stack on phones.</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', '', CTA_RULES),
], usage: { do: ['Show at most once per session, at a natural pause.', 'Always include a clear close for promotions.', 'Keep content centred; switch to left only when the text runs past three lines.'], dont: ['Show on page load before people have done anything.', 'Use for errors; use an Alert.', 'Use two primary buttons.'] }, a11y: ['Dialog with focus trap; first focus on the primary action for confirmations, on close for promotions.', '<kbd>Esc</kbd> closes it, except for unsaved-changes prompts.'] });

/* ───── Empty state ───── */
const EMPTY_CASES = [
  ['First use · two CTAs', 'Create and import side by side.', { ill: 'stack', icon: 'Add01', title: 'No projects yet', body: 'Projects keep your files, tasks and people together.', cta: 'side', primary: `${I('Add01', 18)}Create project`, secondary: `${I('Upload01', 18)}Import` }],
  ['No results · two CTAs', 'Clear the search or browse instead.', { ill: 'stack', icon: 'Search01', title: 'No matches for “quarterly”', body: 'Try fewer words, or check the spelling.', cta: 'side', primary: 'Browse all', secondary: 'Clear search' }],
  ['Error · one CTA', 'One clear way to recover.', { ill: 'stack', icon: 'WifiOff01', title: 'Couldn’t load your files', body: 'Check your connection and try again.', cta: 'one', primary: `${I('Refresh', 18)}Try again`, size: '' }],
  ['No access · stacked', 'Main action plus a way back.', { ill: 'icon', icon: 'Lock', tone: 'warning', title: 'You don’t have access', body: 'Ask the owner to share “Q4 plan” with you.', cta: 'stacked', primary: 'Request access', secondary: 'Go back', size: '' }],
  ['Filtered · link only', 'A filter hid everything.', { ill: 'icon', icon: 'Filter', tone: 'primary', title: 'Nothing matches these filters', body: '3 filters applied.', cta: 'link', primary: 'Clear all filters', secondary: 'Edit filters', size: 'sm' }],
  ['All done · no CTA', 'Good news needs no action.', { ill: 'icon', icon: 'Tick02', tone: 'success', title: 'All caught up', body: 'You’ve reviewed every request. Nice work.', cta: 'none' }],
  ['Placeholder art · two CTAs', 'Use the placeholder until art is ready.', { ill: 'place', phW: 160, phH: 110, title: 'Connect your bank', body: 'See all your spending in one place.', cta: 'side', primary: 'Connect', secondary: 'Learn more' }],
  ['Starter templates', 'Give people a head start instead of a blank page.', { ill: 'none', title: 'Start with a template', body: 'Or create a blank board.', extra: `<div class="ms-tpl">${[['Kanban', 'ListView'], ['Roadmap', 'Calendar03'], ['Retro', 'Comment01']].map(t => `<button>${I(t[1], 20)}${t[0]}</button>`).join('')}</div>`, cta: 'link', primary: `${I('Add01', 18)}Blank board`, secondary: 'See all templates' }],
];
const EMPTY_PHONES = [
  ['First use, two buttons', 'Two real ways to start. On a phone they stack, main one on top.', () => PKIT.S(`<div class="pk-head"><h5>Projects</h5>${PKIT.rb('Search01', 'Search')}</div>${PKIT.body(msg({ ill: 'stack', icon: 'Add01', cta: 'stacked', secStyle: 'outline', title: 'Start your first project', body: 'Files, tasks and people for one piece of work, in one place.', primary: 'Create a project', secondary: 'Import from Figma' }), 'mid')}${PKIT.tab(0)}`)],
  ['No results', 'Keep the search on screen and offer the nearest thing.', () => PKIT.S(`<div class="pk-search"><label>${I('Search01', 20)}<input value="Saffron buns" aria-label="Search"></label>${PKIT.rb('Cancel01', 'Close')}</div>${PKIT.body(`<div class="pk-ct l"><h5>No saffron buns today</h5><p>Asha bakes them on Fridays. These are out of the oven now.</p></div><div class="pk-grid">${[['bread', 'Country loaf', '₹220'], ['dough', 'Sourdough', '₹260']].map(x => `<a>${PKIT.img(x[0])}<b>${x[1]}</b><small>${x[2]}</small></a>`).join('')}</div>`)}<div class="pk-dock col">${PKIT.cta('Tell me on Friday')}<button class="btn outline lg block round">Browse all</button></div>`)],
  ['Saved, one button', 'Show what the list will look like once it has something in it.', () => PKIT.S(`<div class="pk-full">${PKIT.img('snow', '', 'A snowy ridge over the sea')}</div><div class="pk-over top">${PKIT.rb('ArrowLeft01', 'Back', 'gl')}${PKIT.rb('MoreHorizontal', 'More', 'gl')}</div><div class="pk-low"><h5>Nowhere saved yet</h5><p>Tap the heart on any place. It waits for you here, even offline.</p>${PKIT.cta('Find a place')}</div>`)],
];
window.EMPTY_PAGE = () => ({ id: 'empty-state', title: 'Empty state', keys: 'zero blank no data no results first use', intro: 'What people see when there is nothing to show yet. Say why it’s empty and give the next step: one action, two side by side, or none when nothing is needed.', body: () => [
  sec('Build one', 'Change the illustration, the actions and where it sits.', builder('empty')),
  sec('Use cases', '', `<div class="ms-egrid">${EMPTY_CASES.map(([t, d, o]) => `<figure class="ms-ecase"><div class="card"><div class="empty ms-empty">${msg(Object.assign({ size: o.size ?? '' }, o))}</div></div><figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`),
  sec('On mobile', '', `<div class="phones">${EMPTY_PHONES.map(([t, d, h]) => `<figure class="ph-fig">${h()}<figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', '', CTA_RULES),
], usage: { do: ['Say what will appear here and how to add it.', 'Use two actions when there are two real ways to start (create or import).', 'Use no action when the empty state is good news.'], dont: ['Show a blank page or just “No data”.', 'Use more than two buttons; use a template list instead.', 'Use sad or blaming illustrations for errors people caused.'] }, a11y: ['Illustrations are decorative (<code>aria-hidden</code>); the heading carries the message.', 'When results empty out after a search, announce “No matches” politely.'] });
}
