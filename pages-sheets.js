/* Mudra — Bottom sheet, Popup and Empty state: one shared “message” anatomy
   (illustration + heading + body + CTAs) with every CTA layout, a live builder and real use cases. */
{
const PHN = (content, overlay = '') => `<div class="phone"><div class="notch"></div><div class="scr"><div class="pst"><span>9:41</span><span>${I('Globe', 12)}<i></i></span></div>${content}</div>${overlay}</div>`;
const bgScreen = () => `<div class="content">${['height:22px;width:45%', 'height:150px', 'height:14px;width:80%', 'height:14px;width:60%', 'height:56px', 'height:56px'].map(s => `<span class="sk" style="${s}"></span>`).join('')}</div>`;
const PLACE = (w = 160, h = 110) => `<div class="ms-ph" style="width:${w}px;height:${h}px">${I('Image01', 22)}<span>Illustration<br>${w} × ${h}</span></div>`;
const ICO = (ic, tone = 'primary') => `<span class="ms-ico ${tone}">${I(ic, 26)}</span>`;
const ARTS = { art: o => ART[o.art || 'rocket'](o.artSize || 150), place: o => PLACE(o.phW, o.phH), icon: o => ICO(o.icon || 'Notification01', o.tone), none: () => '' };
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
const msg = o => `<div class="ms ${o.align === 'left' ? 'left' : ''}">${o.ill && o.ill !== 'none' ? `<div class="ms-art">${ARTS[o.ill](o)}</div>` : ''}${o.eyebrow ? `<span class="badge ${o.eyebrowTone || 'secondary'}">${o.eyebrow}</span>` : ''}<h4>${o.title}</h4>${o.body ? `<p>${o.body}</p>` : ''}${o.extra || ''}${ctas(o)}</div>`;
const sheet = (o) => `<div class="dim"><div class="sheet ms-sheet">${o.handle !== false ? '<div class="grab"></div>' : ''}${o.close ? `<button class="ms-x" aria-label="Close">${I('Cancel01', 20)}</button>` : ''}${o.image ? `<div class="ms-img">${ART[o.image](220)}</div>` : ''}${o.html || msg(o)}</div></div>`;
const popupBox = (o, phone) => `<div class="modal popup ms-pop ${phone ? 'ph' : ''}" role="dialog" aria-label="${o.title}">${o.close !== false ? `<button class="x" aria-label="Close">${I('Cancel01', 18)}</button>` : ''}${o.image ? `<div class="art">${ART[o.image](phone ? 150 : 170)}</div>` : ''}<div class="ms-pad">${msg(o)}</div></div>`;

/* ───── Builder (shared by the three pages) ───── */
const OPTS = {
  ill: [['art', 'Illustration'], ['place', 'Placeholder'], ['icon', 'Icon'], ['none', 'None']],
  cta: [['one', 'One'], ['stacked', 'Stacked'], ['side', 'Side by side'], ['link', 'One + link'], ['none', 'None']],
  align: [['center', 'Centre'], ['left', 'Left']],
  close: [['handle', 'Handle'], ['x', 'Close button'], ['both', 'Both']],
  size: [['page', 'Full page'], ['card', 'In a card'], ['inline', 'Inline']],
  view: [['web', 'Desktop'], ['phone', 'Phone']],
};
const ctl = (lbl, key, on, opts = OPTS[key]) => `<div class="cb-ctl"><span class="lbl">${lbl}</span><div class="seg" role="radiogroup" aria-label="${lbl}">${opts.map(([v, t]) => `<button role="radio" aria-checked="${v === on}" class="${v === on ? 'on' : ''}" data-bk="${key}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
const B = {
  sheet: { st: { ill: 'art', cta: 'stacked', align: 'center', close: 'handle' }, ctl: s => ctl('Illustration', 'ill', s.ill) + ctl('Actions', 'cta', s.cta) + ctl('Alignment', 'align', s.align) + ctl('Dismiss', 'close', s.close),
    render: s => PHN(bgScreen(), sheet({ ill: s.ill, art: 'bell', artSize: 120, icon: 'Notification01', cta: s.cta, align: s.align, handle: s.close !== 'x', close: s.close !== 'handle', title: 'Stay in the loop', body: 'Turn on notifications to hear about mentions, comments and deadlines.', primary: 'Turn on', secondary: 'Not now' })) },
  popup: { st: { ill: 'art', cta: 'side', align: 'center', view: 'web' }, ctl: s => ctl('Preview', 'view', s.view) + ctl('Illustration', 'ill', s.ill) + ctl('Actions', 'cta', s.cta) + ctl('Alignment', 'align', s.align),
    render: s => { const o = { ill: s.ill === 'art' ? 'none' : s.ill, image: s.ill === 'art' ? 'gift' : null, icon: 'Gift', cta: s.cta, align: s.align, title: 'Get Pro free for 30 days', body: 'Unlock code export and unlimited projects. Cancel any time.', primary: 'Start free trial', secondary: 'Maybe later', size: s.view === 'phone' ? 'lg' : '' }; return s.view === 'phone' ? PHN(bgScreen(), `<div class="dim c">${popupBox(o, 1)}</div>`) : `<div class="scrim-demo" style="min-height:460px;width:100%">${popupBox(o)}</div>`; } },
  empty: { st: { ill: 'art', cta: 'side', size: 'card' }, ctl: s => ctl('Illustration', 'ill', s.ill) + ctl('Actions', 'cta', s.cta) + ctl('Size', 'size', s.size, OPTS.size),
    render: s => { const o = { ill: s.size === 'inline' && s.ill === 'art' ? 'icon' : s.ill, art: 'inbox', artSize: s.size === 'page' ? 180 : 130, phW: 140, phH: 100, icon: 'Folder01', cta: s.cta, title: 'No projects yet', body: 'Projects keep your files, tasks and people together.', primary: `${I('Add01', 18)}Create project`, secondary: `${I('Upload01', 18)}Import`, size: s.size === 'inline' ? 'sm' : '' }; const m = `<div class="empty ms-empty ${s.size}">${msg(o)}</div>`; return s.size === 'card' ? `<div class="card" style="width:100%;max-width:560px">${m}</div>` : s.size === 'inline' ? `<div class="tbl-wrap" style="width:100%"><table class="doc"><thead><tr><th>Project</th><th>Owner</th><th>Updated</th></tr></thead><tbody><tr><td colspan="3">${m}</td></tr></tbody></table></div>` : `<div style="width:100%;padding:24px 0">${m}</div>`; } },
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
  ['Permission · stacked', 'Primary on top, quiet way out below.', { ill: 'art', art: 'bell', artSize: 120, cta: 'stacked', title: 'Stay in the loop', body: 'Turn on notifications to hear about mentions and deadlines.', primary: 'Turn on notifications', secondary: 'Not now' }],
  ['Confirm · side by side', 'Two short, equal choices. Destructive action on the right.', { ill: 'icon', icon: 'Delete02', tone: 'error', cta: 'side', danger: 1, title: 'Delete 3 photos?', body: 'They’ll be removed from all your devices. You can’t undo this.', primary: 'Delete', secondary: 'Cancel' }],
  ['Success · one CTA', 'A single next step.', { ill: 'art', art: 'shield', artSize: 130, cta: 'one', title: 'Your account is protected', body: 'Two-factor authentication is on.', primary: 'Done' }],
  ['Onboarding · placeholder + link', 'Swap the placeholder for product art.', { ill: 'place', phW: 200, phH: 130, cta: 'link', title: 'Scan to pay', body: 'Point your camera at any UPI QR code to pay in one tap.', primary: 'Try it now', secondary: 'Skip for now' }],
  ['Offer · image on top', 'Full-bleed art for promotions.', { image: 'gift', ill: 'none', cta: 'stacked', secStyle: 'outline', eyebrow: 'Limited offer', title: 'Get 20% off your next 3 rides', body: 'Valid until Sunday on all city rides.', primary: 'Claim offer', secondary: 'View terms' }],
  ['Rating · side by side', 'Custom content above the actions.', { ill: 'none', cta: 'side', title: 'How was your trip?', body: 'Your rating helps drivers and riders.', extra: `<div class="ms-stars">${[1, 2, 3, 4, 5].map(i => `<span class="${i < 5 ? 'on' : ''}">${I('Star', 30)}</span>`).join('')}</div>`, primary: 'Submit', secondary: 'Skip' }],
  ['Left aligned · info', 'Left alignment for longer text. No CTA; closes with ×.', { ill: 'icon', icon: 'InformationCircle', tone: 'info', align: 'left', cta: 'none', title: 'How delivery fees work', body: 'Fees depend on distance and demand. Orders over ₹499 deliver free. Fees are shown before you pay and never change after.', close: 1 }],
  ['Action list', 'A list of choices instead of buttons.', { html: `<div class="ms left"><h4>Share photo</h4></div><div class="ms-list">${[['Link01', 'Copy link'], ['Message01', 'Send in a message'], ['Download01', 'Save to device'], ['Delete02', 'Delete', 1]].map(r => `<button class="${r[2] ? 'danger' : ''}">${I(r[0], 20)}${r[1]}</button>`).join('')}</div><button class="btn ghost lg block" style="margin-top:6px">Cancel</button>` }],
  ['With a field · one CTA', 'Short input inside the sheet; keyboard pushes it up.', { ill: 'none', align: 'left', cta: 'one', title: 'Add a note for the driver', body: '', extra: `<div class="ctl" style="height:48px;margin-bottom:14px"><input value="Gate 2, ring the bell" aria-label="Note"></div>`, primary: 'Save note' }],
];
window.SHEET_PAGE = () => ({ id: 'bottom-sheet', title: 'Bottom sheet', keys: 'mobile sheet illustration cta actions permission confirm', intro: 'A mobile surface that rises from the bottom: an illustration, a heading, body copy and one or two actions. For permissions, confirmations, offers and quick choices on phones.', body: () => [
  sec('Build one', 'Every option the sheet supports. Change any of them and the phone updates.', builder('sheet')),
  sec('Use cases', 'Real sheets for the situations teams meet most often.', `<div class="phones">${SHEET_CASES.map(([t, d, o]) => `<figure class="ph-fig">${PHN(bgScreen(), sheet(o))}<figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', 'Pick the layout from what the person is deciding, not from how much room there is.', CTA_RULES),
  sec('Anatomy', '', table(['Part', 'Spec'], [['Grab handle', '36 × 4px, border/strong, 8px from top'], ['Close button', 'Optional, 40px, top right; required when there’s no CTA'], ['Illustration', '96–150px tall, or a 56px icon circle, or a placeholder while art is in progress'], ['Heading', '20/28 Semibold, max 2 lines'], ['Body', '14/20, text/secondary, max 3 lines'], ['Actions', '48px buttons; 8px gap; 16px above'], ['Corners', '24px top only'], ['Padding', '20px sides, 24px + safe area at the bottom']])),
], usage: { do: ['Use for one focused message or decision on mobile.', 'Allow swipe down and tap outside to dismiss non-critical sheets.', 'Keep labels to verbs: “Turn on”, “Delete”.'], dont: ['Stack sheets on top of sheets.', 'Use on desktop; use a Popup or Modal instead.', 'Put more than three actions; use an action list.'] }, a11y: ['Labelled dialog; focus moves into the sheet and returns to the trigger.', '<kbd>Esc</kbd>, swipe down and the close button all dismiss it.', 'The destructive button says what it does (“Delete 3 photos”), not “OK”.'] });

/* ───── Popup ───── */
const POP_CASES = [
  ['Announcement · side by side', { image: 'rocket', ill: 'none', eyebrow: 'New', title: 'Meet the AI assistant', body: 'Ask questions about your projects and get answers with sources.', cta: 'side', primary: 'Try it', secondary: 'Later' }],
  ['Upgrade · stacked', { image: 'gift', ill: 'none', eyebrow: 'Limited offer', title: 'Get Pro free for 30 days', body: 'Unlock code export and unlimited projects.', cta: 'stacked', primary: 'Start free trial', secondary: 'Maybe later' }],
  ['Celebration · one CTA', { ill: 'art', art: 'shield', artSize: 120, title: 'You’re all set!', body: 'Your workspace is ready. Let’s create your first project.', cta: 'one', primary: 'Let’s go', close: false }],
  ['Destructive · left aligned', { ill: 'icon', icon: 'Delete02', tone: 'error', align: 'left', title: 'Delete this project?', body: '“Website redesign” and its 24 files will be removed for everyone.', cta: 'side', danger: 1, primary: 'Delete', secondary: 'Cancel', close: false }],
  ['Placeholder art · one + link', { ill: 'place', phW: 220, phH: 120, title: 'Import from Figma', body: 'Bring your frames in as editable screens.', cta: 'link', primary: 'Connect Figma', secondary: 'How it works' }],
  ['No illustration · side by side', { ill: 'none', align: 'left', title: 'Leave without saving?', body: 'Your changes to “Pricing page” will be lost.', cta: 'side', primary: 'Save', secondary: 'Discard', close: false }],
];
window.POPUP_PAGE = () => ({ id: 'popup', title: 'Popup', keys: 'promo modal illustration announcement dialog cta', intro: 'A centred illustrated dialog for announcements, offers, celebrations and important confirmations. Same anatomy as the bottom sheet, so content moves between them unchanged.', body: () => [
  sec('Build one', 'Switch between desktop and phone, and try every illustration and action layout.', builder('popup')),
  sec('Use cases', '', `<div class="ms-popgrid">${POP_CASES.map(([t, o]) => `<figure class="ms-popcase"><div class="scrim-demo" style="min-height:0;padding:28px 16px">${popupBox(o)}</div><figcaption>${t}</figcaption></figure>`).join('')}</div>`),
  sec('On a phone', 'On phones the popup keeps 16px from the screen edges; stacked actions are preferred.', `<div class="phones">${POP_CASES.slice(0, 3).map(([t, o]) => `<figure class="ph-fig">${PHN(bgScreen(), `<div class="dim c">${popupBox(Object.assign({}, o, { size: 'lg', cta: o.cta === 'side' ? 'stacked' : o.cta }), 1)}</div>`)}<figcaption><b>${t.split(' · ')[0]}</b>Side-by-side actions stack on phones.</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', '', CTA_RULES),
], usage: { do: ['Show at most once per session, at a natural pause.', 'Always include a clear close for promotions.', 'Use the left-aligned version for confirmations with longer text.'], dont: ['Show on page load before people have done anything.', 'Use for errors; use an Alert.', 'Use two primary buttons.'] }, a11y: ['Dialog with focus trap; first focus on the primary action for confirmations, on close for promotions.', '<kbd>Esc</kbd> closes it, except for unsaved-changes prompts.'] });

/* ───── Empty state ───── */
const EMPTY_CASES = [
  ['First use · two CTAs', 'Create and import side by side.', { ill: 'art', art: 'inbox', artSize: 130, title: 'No projects yet', body: 'Projects keep your files, tasks and people together.', cta: 'side', primary: `${I('Add01', 18)}Create project`, secondary: `${I('Upload01', 18)}Import` }],
  ['No results · two CTAs', 'Clear the search or browse instead.', { ill: 'art', art: 'search', artSize: 130, title: 'No matches for “quarterly”', body: 'Try fewer words, or check the spelling.', cta: 'side', primary: 'Browse all', secondary: 'Clear search' }],
  ['Error · one CTA', 'One clear way to recover.', { ill: 'art', art: 'error', artSize: 120, title: 'Couldn’t load your files', body: 'Check your connection and try again.', cta: 'one', primary: `${I('Refresh', 18)}Try again`, size: '' }],
  ['No access · stacked', 'Main action plus a way back.', { ill: 'icon', icon: 'Lock', tone: 'warning', title: 'You don’t have access', body: 'Ask the owner to share “Q4 plan” with you.', cta: 'stacked', primary: 'Request access', secondary: 'Go back', size: '' }],
  ['Filtered · link only', 'A filter hid everything.', { ill: 'icon', icon: 'Filter', tone: 'primary', title: 'Nothing matches these filters', body: '3 filters applied.', cta: 'link', primary: 'Clear all filters', secondary: 'Edit filters', size: 'sm' }],
  ['All done · no CTA', 'Good news needs no action.', { ill: 'art', art: 'shield', artSize: 120, title: 'All caught up', body: 'You’ve reviewed every request. Nice work.', cta: 'none' }],
  ['Placeholder art · two CTAs', 'Use the placeholder until art is ready.', { ill: 'place', phW: 160, phH: 110, title: 'Connect your bank', body: 'See all your spending in one place.', cta: 'side', primary: 'Connect', secondary: 'Learn more' }],
  ['Starter templates', 'Give people a head start instead of a blank page.', { ill: 'none', title: 'Start with a template', body: 'Or create a blank board.', extra: `<div class="ms-tpl">${[['Kanban', 'ListView'], ['Roadmap', 'Calendar03'], ['Retro', 'Comment01']].map(t => `<button>${I(t[1], 20)}${t[0]}</button>`).join('')}</div>`, cta: 'link', primary: `${I('Add01', 18)}Blank board`, secondary: 'See all templates' }],
];
window.EMPTY_PAGE = () => ({ id: 'empty-state', title: 'Empty state', keys: 'zero blank no data no results first use', intro: 'What people see when there is nothing to show yet. Say why it’s empty and give the next step: one action, two side by side, or none when nothing is needed.', body: () => [
  sec('Build one', 'Change the illustration, the actions and where it sits.', builder('empty')),
  sec('Use cases', '', `<div class="ms-egrid">${EMPTY_CASES.map(([t, d, o]) => `<figure class="ms-ecase"><div class="card"><div class="empty ms-empty">${msg(Object.assign({ size: o.size ?? '' }, o))}</div></div><figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`),
  sec('On mobile', '', `<div class="phones">${[EMPTY_CASES[0], EMPTY_CASES[1], EMPTY_CASES[3]].map(([t, d, o]) => `<figure class="ph-fig">${PHN(`<div class="pbar"><button class="btn icon ghost sm" aria-label="Back">${I('ArrowLeft01', 20)}</button><h5>Projects</h5><button class="btn icon ghost sm" aria-label="More">${I('MoreHorizontal', 20)}</button></div><div class="content" style="justify-content:center"><div class="empty ms-empty">${msg(Object.assign({}, o, { cta: o.cta === 'side' ? 'stacked' : o.cta, size: 'lg', secStyle: 'outline' }))}</div></div>`)}<figcaption><b>${t.split(' · ')[0]}</b>On phones, two actions stack: primary on top.</figcaption></figure>`).join('')}</div>`),
  sec('CTA layouts', '', CTA_RULES),
], usage: { do: ['Say what will appear here and how to add it.', 'Use two actions when there are two real ways to start (create or import).', 'Use no action when the empty state is good news.'], dont: ['Show a blank page or just “No data”.', 'Use more than two buttons; use a template list instead.', 'Use sad or blaming illustrations for errors people caused.'] }, a11y: ['Illustrations are decorative (<code>aria-hidden</code>); the heading carries the message.', 'When results empty out after a search, announce “No matches” politely.'] });
}
