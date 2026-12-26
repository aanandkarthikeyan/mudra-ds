/* The page shell: chapter banner, panels, the section pill, the quiet footer, and the mark that draws itself */
const SECT_ICON = { start: 'Compass01', x: 'MagicWand01', found: 'PaintBoard', comp: 'GridView', pat: 'Puzzle', ai: 'AiBrain01' };

/* ───── Chapter banner ───── */
const band = (o) => `<header class="band" data-kind="${o.kind}"><canvas aria-hidden="true"></canvas><p class="band-l">${o.label}</p><div class="band-b"><${o.tag || 'h1'} class="band-t${o.title.length > 22 ? ' long' : ''}"${o.id ? ` id="${o.id}"` : ''}>${o.title}</${o.tag || 'h1'}>${o.text ? `<p>${o.text}</p>` : ''}</div></header>`;

/* The bindu field: one dot repeated on a grid, swelling along a gesture. Every section of the site has its own gesture. */
const FIELDS = {
  start: (x, y, t) => { const d = Math.hypot(x - 7.6, (y - 1.2) * 1.1); return Math.cos(d * 2.1 - t * 3); },
  x: (x, y, t) => Math.sin(x * 1.25 + Math.sin(y * 1.6 + t) * 1.5 - t * 1.6),
  found: (x, y, t) => { const u = ((x + 40) % 3) - 1.5, r = y < 1.7 ? Math.hypot(u, 1.7 - y) : Math.abs(u); return Math.cos((r - t * .35) * 5.2); },
  comp: (x, y, t) => { const i = Math.floor(x / 1.15), j = Math.floor(y / 1.15); return Math.sin(i * 2.4 + j * 4.1 + t * 1.5); },
  pat: (x, y, t) => Math.cos(Math.hypot(x - 5.6, y + .4) * 2.6 - t * 2) * Math.cos(Math.hypot(x - 10.4, y - 3.6) * 2.6 + t * 2) * 1.6,
  ai: (x, y, t) => { const u = x - 8, v = y - 1.4; return Math.cos(Math.atan2(v, u) * 3 + Math.hypot(u, v) * 1.9 - t * 2.2); },
};
function drawField(cv) {
  const host = cv.parentNode, base = FIELDS[host.dataset.kind] || FIELDS.start, g = cv.getContext('2d'), step = 15;
  /* Every page turns, shifts and scales its section's gesture in its own way, so no two banners match */
  const seed = [...host.querySelector('.band-t').textContent].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), rnd = n => ((seed / n) % 997) / 997;
  const turn = (rnd(3) - .5) * 1.1, zoom = .72 + rnd(11) * .75, sx = (rnd(17) - .5) * 5, sy = (rnd(29) - .5) * 2.4, st = rnd(41) * 9, ca = Math.cos(turn), sa = Math.sin(turn);
  const f = (x, y, t) => { const u = x - 8, v = y - 1.4; return base((u * ca - v * sa) * zoom + 8 + sx, (u * sa + v * ca) * zoom + 1.4 + sy, t + st); };
  let w, h, t0 = 0, raf = 0, px = -999, py = -999, heat = 0, aim = 0, seen = false;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = host.clientWidth; h = host.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const smooth = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  /* The dots stop above the words: beside them on a wide banner, on top of them on a phone */
  let low = 0; const text = host.querySelector('.band-b'), side = text.querySelector('p');
  const paint = (t, grow) => {
    low = (w > 860 && side ? side : text).offsetTop - (w > 860 && side ? 8 : 4);
    g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath();
    for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
      /* quiet behind the words, loud at the top right */
      const keep = smooth(.22, .8, x / w) * (1 - smooth(low - 110, low, y));
      const wave = Math.max(0, f(x / 118, y / 118, t) * .5 + .5);
      const near = heat * Math.max(0, 1 - Math.hypot(x - px, y - py) / 150) * (1 - smooth(low - 60, low, y));
      const r = Math.min(step * .47, (.55 + wave * wave * 5.4) * keep * smooth(0, 1, grow * 2.2 - x / w * 1.2) + near * near * 5);
      if (r > .3) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
    }
    g.globalAlpha = .34; g.fill();
  };
  const START = 1500;
  const tick = now => {
    raf = 0; if (!cv.isConnected || !seen) return;
    t0 ||= now; const e = now - t0, k = Math.min(1, e / START), ease = 1 - (1 - k) ** 3;
    heat += (aim - heat) * .12;
    paint(ease * 1.1, k);
    if (k < 1 || Math.abs(aim - heat) > .01 || (aim && moved)) { moved = false; raf = requestAnimationFrame(tick); }
  };
  let moved = false; const go = () => { raf ||= requestAnimationFrame(tick); };
  size();
  if (isReduced()) { paint(1.1, 1); seen = true; } else {
    host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; aim = 1; moved = true; go(); });
    host.addEventListener('pointerleave', () => { aim = 0; go(); });
  }
  bandObs.observe(host); host._see = on => { seen = on; if (on && !isReduced()) go(); };
  host._size = () => { size(); paint(1.1, 1); };
}
const bandObs = new IntersectionObserver(es => es.forEach(e => e.target._see?.(e.isIntersecting)));
addEventListener('resize', () => document.querySelectorAll('.band').forEach(b => b._size?.()));

/* ───── Panels ───── */
/* Content that already has its own card keeps it. Everything else gets a white card inside the panel. */
const CARD = '.demo,.guide,.phones,.xg,.cblock,.xd,.xd-code,.pane,.hero-stage,.spec-stage,.catalog,.cards,h3,.bare,style,script,.dl-grid,.illo-grid,.lk-stage,.row.xd-acts,.xg-none,.bm-build,.bm-move,.col-prop,.role-grid,.tp-pair,.mo-princ,.lk-roles,.ms-egrid,.tri,.ai-files,.ts-w';
function dress(root) {
  let run = null;
  [...root.children].forEach(el => {
    if (el.matches('.band,.film,.p-bar,.sec,.pager,.cv,.closing')) { run = null; return; }
    if (!run) { run = document.createElement('section'); run.className = 'sec first'; run.innerHTML = '<div class="sec-b"></div>'; el.before(run); }
    run.firstChild.append(el);
  });
  root.querySelectorAll('.sec-b').forEach(b => {
    let pane = null;
    [...b.children].forEach(el => {
      if (el.matches(CARD)) { pane = null; return; }
      if (!pane) { pane = document.createElement('div'); pane.className = 'pane'; el.before(pane); }
      pane.append(el);
    });
  });
}
/* Panels rise once, as they come into view */
let riseObs;
function rise(root) {
  riseObs?.disconnect(); if (isReduced()) return;
  riseObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const s = e.target; riseObs.unobserve(s);
    s.classList.replace('pre', 'rise'); s.addEventListener('animationend', ev => ev.target === s && s.classList.remove('rise'));
  }), { rootMargin: '0px 0px -6% 0px' });
  root.querySelectorAll('.sec,.band,.pager,.closing').forEach((s, i) => { if (!i || s.getBoundingClientRect().top < innerHeight * .9) return; s.classList.add('pre'); riseObs.observe(s); });
}

/* ───── The section pill ───── */
const dock = document.getElementById('dock');
let stops = [], stopAt = -1, dockTick = 0;
const nextPage = d => { const i = PAGES.indexOf(curPage) + d; return PAGES[i]; };
function buildDock() {
  stops = [...main.querySelectorAll('.sec-h>h2')]; stopAt = -2;
  dock.innerHTML = `<div class="dock-list" id="dockList" hidden>${stops.map((h, i) => `<button data-stop="${i}"><span>${h.textContent}</span></button>`).join('')}</div><div class="dock-p"><button class="dock-a" data-go="-1">${I('ArrowLeft01', 18)}</button><button class="dock-c" aria-expanded="false" aria-controls="dockList" ${stops.length ? '' : 'disabled'}><span class="dock-i">${I(SECT_ICON[sectionOf(curPage).id], 18)}</span><span class="dock-t"><small></small><b></b></span><span class="dock-n"></span></button><button class="dock-a" data-go="1">${I('ArrowRight01', 18)}</button></div>`;
  readDock();
}
function readDock() {
  dockTick = 0; if (!dock.firstChild) return;
  dock.classList.toggle('rest', (!!curPage.hub && scrollY < innerHeight * .45) || [...main.querySelectorAll('.film:not(.still)')].some(f => { const r = f.getBoundingClientRect(); return r.top < innerHeight * .4 && r.bottom > innerHeight * .75; }));
  let at = -1; const line = innerHeight * .42;
  stops.forEach((h, i) => { if (h.offsetParent && h.getBoundingClientRect().top < line) at = i; });
  if (stops.length && innerHeight + scrollY > document.documentElement.scrollHeight - 80) at = stops.length - 1;
  if (at === stopAt) return; stopAt = at;
  const h = stops[at], chap = h && [...main.querySelectorAll('.band-t')].filter(b => b.compareDocumentPosition(h) & 4).pop();
  const t = dock.querySelector('.dock-t'), title = curPage.id === 'overview' ? 'Mudra' : curPage.title;
  t.querySelector('small').textContent = h ? (chap?.textContent || title) : sectionOf(curPage).name;
  t.querySelector('b').textContent = h ? h.textContent : title;
  if (!isReduced()) t.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
  dock.querySelector('.dock-n').textContent = h ? `${at + 1}/${stops.length}` : stops.length > 1 ? `${stops.length} sections` : '';
  dock.querySelectorAll('[data-stop]').forEach(b => b.toggleAttribute('data-on', +b.dataset.stop === at));
  const [prev, next] = dock.querySelectorAll('.dock-a'), pp = nextPage(-1), np = nextPage(1);
  prev.disabled = at < 0 && !pp; next.disabled = at >= stops.length - 1 && !np;
  prev.setAttribute('aria-label', at >= 0 ? 'Previous section' : `Previous page${pp ? ': ' + pp.title : ''}`);
  next.setAttribute('aria-label', at < stops.length - 1 ? 'Next section' : `Next page${np ? ': ' + np.title : ''}`);
}
const glide = y => scrollTo({ top: y, behavior: isReduced() ? 'auto' : 'smooth' });
const toStop = i => { const s = stops[i]?.closest('.sec'); glide(s ? s.getBoundingClientRect().top + scrollY - (innerWidth > 960 ? 12 : 68) : 0); };
const dockOpen = on => { const l = document.getElementById('dockList'), c = dock.querySelector('.dock-c'); if (!l || l.hidden === !on) return; l.hidden = !on; c.setAttribute('aria-expanded', on); if (on) l.querySelector('[data-on]')?.scrollIntoView({ block: 'nearest' }); };
addEventListener('scroll', () => { dockTick ||= requestAnimationFrame(readDock); }, { passive: true });
document.addEventListener('keydown', e => { if (e.key === 'Escape') dockOpen(false); });
document.addEventListener('click', e => {
  let b;
  if (b = e.target.closest('[data-stop]')) { dockOpen(false); toStop(+b.dataset.stop); return; }
  if (b = e.target.closest('.dock-c')) { dockOpen(document.getElementById('dockList').hidden); return; }
  if (!e.target.closest('.dock-list')) dockOpen(false);
  if (b = e.target.closest('[data-go]')) {
    const d = +b.dataset.go;
    if (d > 0 && stopAt >= stops.length - 1) location.hash = nextPage(1).id;
    else if (d < 0 && stopAt < 0) location.hash = nextPage(-1).id;
    else toStop(stopAt + d);
  }
  if (e.target.closest('[data-top]')) glide(0);
  if (b = e.target.closest('[data-modeset]')) setMode(b.dataset.modeset, 1);
  if (e.target.closest('[data-navoff]')) { const off = document.body.classList.toggle('nav-off'); store('mudra-nav', off ? 'off' : 'on'); document.querySelectorAll('.band').forEach(x => x._size?.()); }
});
if (store('mudra-nav') === 'off') document.body.classList.add('nav-off');

/* Called by the router after every page change */
function shell() { main.querySelectorAll('.band canvas').forEach(drawField); main.querySelectorAll('[data-film]').forEach(runFilm); buildDock(); rise(main); }

/* ───── The mark, drawn step by step ─────
   One number, --t, runs from 0 to 1: guides, outline, corner points, fill, and last the bindu drops in. */
const MARK_D = 'M5.4 25V13A6.1 6.1 0 0 1 16 8.882A6.1 6.1 0 0 1 26.6 13V25A1.6 1.6 0 0 1 23.4 25V13A2.9 2.9 0 0 0 17.6 13A1.6 1.6 0 0 1 14.4 13A2.9 2.9 0 0 0 8.6 13V25A1.6 1.6 0 0 1 5.4 25Z';
const MARK_PTS = [[5.4, 13], [8.6, 13], [14.4, 13], [17.6, 13], [23.4, 13], [26.6, 13], [5.4, 25], [8.6, 25], [23.4, 25], [26.6, 25], [16, 8.88], [13.4, 23.4], [18.6, 23.4]];
const drawnMark = (cls = '', o = {}) => {
  const v = x => `<path pathLength="1" d="M${x} -1V33"/>`, hz = y => `<path pathLength="1" d="M-4 ${y}H36"/>`, c = (x, y, r) => `<circle pathLength="1" cx="${x}" cy="${y}" r="${r}"/>`;
  return `<svg class="dm ${cls}" viewBox="-4 -1 40 34" role="img" aria-label="The Mudra mark being drawn" ${o.style ? `style="${o.style}"` : ''}><g class="dm-g">${[5.4, 8.6, 14.4, 17.6, 23.4, 26.6].map(v).join('')}${[6.9, 13, 25, 26.6].map(hz).join('')}</g><g class="dm-c">${c(11.5, 13, 6.1) + c(20.5, 13, 6.1) + c(11.5, 13, 2.9) + c(20.5, 13, 2.9) + c(16, 23.4, 2.6)}</g>${o.grid ? `<g class="dm-grid">${Array.from({ length: 33 }, (_, i) => `<path d="M${i} 0V32M0 ${i}H32" ${i % 8 ? '' : 'class="m"'}/>`).join('')}</g>` : ''}${o.space ? '<g class="dm-space"><rect x=".2" y="1.7" width="31.6" height="30.1"/><rect x="5.4" y="6.9" width="21.2" height="19.7"/><circle cx="2.8" cy="16" r="2.6"/><circle cx="29.2" cy="16" r="2.6"/><circle cx="16" cy="4.3" r="2.6"/><circle cx="16" cy="29.2" r="2.6"/></g>' : ''}<path class="dm-f" d="${MARK_D}"/><circle class="dm-b" cx="16" cy="23.4" r="2.6"/><path class="dm-o" pathLength="1" d="${MARK_D}"/><circle class="dm-o" pathLength="1" cx="16" cy="23.4" r="2.6"/><g class="dm-n">${MARK_PTS.map(p => `<rect x="${p[0] - .22}" y="${p[1] - .22}" width=".44" height=".44"/>`).join('')}</g><g class="dm-call">${[['M24.9 8.8L30.5 5H37', 24.9, 8.8, 37.6, 4.7, 'start', 'Arch', 'radius 6.1, twice'], ['M25 19H37', 25, 19, 37.6, 18.7, 'start', 'Stroke', '3.2, the same all round'], ['M16 23.4H11.5L8.5 29.5H-5', 16, 23.4, -5.6, 29.2, 'end', 'Bindu', '5.2 wide, 1.6 strokes']].map(c => `<path d="${c[0]}"/><circle cx="${c[1]}" cy="${c[2]}" r=".22"/><text x="${c[3]}" y="${c[4]}" text-anchor="${c[5]}">${c[6]}<tspan x="${c[3]}" dy="1.35">${c[7]}</tspan></text>`).join('')}</g><g class="dm-l"><text x="28" y="6.6">6.1</text><text x="28" y="12.7">2.9</text><text x="28" y="24.7">3.2</text><text x="19.4" y="29">⌀ 5.2</text></g></svg>`;
};
