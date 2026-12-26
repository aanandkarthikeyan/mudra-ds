/* The logo film: scroll, and one point becomes a field, the field becomes the mark, and the mark gets its name.
   Everything is drawn from the real logo outlines, on one canvas, from one number between 0 and 1. */
const FILM = [
  [0, 'Point', 'It starts with one point.', 'In Sanskrit it is called the bindu.'],
  [.13, 'Field', 'The point repeats.', 'Same dot, same spacing, until it fills the screen.'],
  [.36, 'Shape', 'Then it finds a shape.', 'Every dot moves to its own place.'],
  [.56, 'Mark', 'Two fingertips meet.', 'An m, with the point where they touch.'],
  [.7, 'Name', 'And it has a name.', 'Mudra: a gesture that means something exact.'],
];
const film = () => `<section class="film" data-film><div class="film-s"><canvas role="img" aria-label="One dot multiplies, the dots gather into the Mudra mark, and the name appears beside it"></canvas><div class="film-t" aria-live="off">${FILM.map((f, i) => `<div class="${i ? '' : 'on'}"><p>${f[2]}</p><small>${f[3]}</small></div>`).join('')}</div><div class="film-r" role="group" aria-label="Jump to a moment">${FILM.map((f, i) => `<button data-filmgo="${i}" class="${i ? '' : 'on'}"><i></i><span>${f[1]}</span></button>`).join('')}</div></div></section>`;

function runFilm(host) {
  const cv = host.querySelector('canvas'), g = cv.getContext('2d'), stage = host.querySelector('.film-s');
  const mark = new Path2D(MARK_D), word = new Path2D(WORD), sa = new Path2D(WORD_SA);
  const step = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;
  const still = isReduced(); let w, h, dots = [], p = 0, raf = 0, seen = false, at = -1, px = -999, py = -999, heat = 0, aim = 0;
  const capt = host.querySelector('.film-t'), rail = 76;
  if (still) host.classList.add('still');

  /* Where each dot ends up: a fine grid cut out of the real mark */
  const ends = []; for (let y = 6.9; y < 26.8; y += .5) for (let x = 5.4; x < 26.8; x += .5) if (g.isPointInPath(mark, x, y)) ends.push([x, y]);
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1); w = stage.clientWidth; h = stage.clientHeight; if (!w) return;
    cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.sqrt(w * h / (ends.length * 2.1)), field = [];
    for (let y = n / 2; y < h; y += n) for (let x = n / 2; x < w; x += n) field.push([x, y]);
    /* Half of the field travels, picked evenly and kept in order so paths rarely cross */
    const pick = field.map((f, i) => [f, (i * .618034) % 1]).sort((a, b) => a[1] - b[1]).map(f => f[0]);
    const go = pick.slice(0, ends.length), band = a => { const c = Math.ceil(Math.sqrt(a.length)), s = [...a].sort((q, r) => q[0] - r[0]), o = []; for (let i = 0; i < s.length; i += c) o.push(...s.slice(i, i + c).sort((q, r) => q[1] - r[1])); return o; };
    const from = band(go), to = band(ends);
    dots = [...to.map((e, i) => ({ x: from[i % from.length][0], y: from[i % from.length][1], e, r: (i * .754877) % 1 })), ...pick.slice(ends.length).map((f, i) => ({ x: f[0], y: f[1], r: (i * .754877) % 1 }))];
    dots.n = n;
  };

  const paint = now => {
    const cx = w / 2, cy = h * (w > 700 ? .47 : .43), far = Math.hypot(w, h) / 2;
    const open = step(.12, .34, p), name = step(.64, .78, p), flood = step(.85, .96, p), solid = step(.55, .61, p);
    const s1 = Math.min(w * .62, h * .5) / 26, s2 = Math.min(w * (w > 700 ? .6 : .84) / 170, h * .26 / 36);
    const s = mix(s1, s2, name), tx = mix(cx - 16 * s1, cx - 85 * s2, name), ty = mix(cy - 16.75 * s1, cy - 16.75 * s2, name);
    g.clearRect(0, 0, w, h); g.globalAlpha = 1;

    /* Dots shrink away behind the words */
    const tb = capt.offsetTop - 22, tr = Math.min(w, Math.max(...[...capt.querySelectorAll('.on>*')].map(e => e.scrollWidth), 300) + 60);
    const clear = (x, y) => Math.max(1 - step(tb - 60, tb, y), step(tr, tr + 160, x)) * step(rail, rail + 50, y);

    /* The field, and the walk to the mark */
    if (p > .1 && solid < 1) {
      g.fillStyle = '#fff'; g.beginPath();
      const n = dots.n, t = now / 1000;
      for (const d of dots) {
        const far1 = Math.hypot(d.x - cx, d.y - cy) / far, born = step(far1 * .72, far1 * .72 + .28, open);
        if (!born) continue;
        const k = step(.36 + d.r * .07, .47 + d.r * .07, p), wave = .5 + .5 * Math.cos(far1 * 15 - t * 1.8);
        const near = heat * Math.max(0, 1 - Math.hypot(d.x - px, d.y - py) / 170);
        let r = n * (.07 + wave * wave * .2 + near * .2) * born, x = d.x, y = d.y;
        if (d.e) { const ex = d.e[0] * s1 + cx - 16 * s1, ey = d.e[1] * s1 + cy - 16.75 * s1, bend = Math.sin(k * Math.PI) * .16; x = mix(d.x, ex, k) + (ey - d.y) * bend; y = mix(d.y, ey, k) - (ex - d.x) * bend; r = mix(r, s1 * (.19 + solid * .2), k); }
        else r *= 1 - step(0, .7, k);
        r *= clear(x, y);
        if (r > .25) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
      }
      g.globalAlpha = 1 - solid * .999; g.fill(); g.globalAlpha = 1;
    }

    const logo = (c, c2, c3) => {
      g.save(); g.translate(tx, ty); g.scale(s, s);
      if (solid) { g.globalAlpha = solid; g.fillStyle = c; g.fill(mark); g.globalAlpha = 1; }
      if (name) {
        g.beginPath(); g.rect(34, -10, 138 * step(.7, .82, p), 60); g.clip(); g.translate(0, -2);
        g.fillStyle = c2; g.fill(word); g.fillStyle = c3; g.fill(sa);
      }
      g.restore();
    };
    logo('#fff', '#fff', 'rgba(255,255,255,.72)');

    /* The bindu leads the whole way: it starts the film, lands last, then opens into daylight */
    const land = step(.5, .62, p), beat = 1 + .05 * Math.sin(now / 420) * (1 - land);
    const bx = mix(cx, tx + 16 * s, land), by = mix(cy, ty + 23.4 * s, land), br = mix(Math.min(w, h) * .045, 2.6 * s, land) * beat;
    if (p < .3) for (let i = 0; i < 3; i++) { const k = ((now / 3400 + i / 3) % 1); g.globalAlpha = (1 - k) * .5 * (1 - open); g.strokeStyle = '#fff'; g.lineWidth = 1.25; g.beginPath(); g.arc(cx, cy, br + k * Math.min(w, h) * .32, 0, 7); g.stroke(); }
    g.globalAlpha = 1; g.fillStyle = '#fff'; g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill();
    if (flood) {
      g.save(); g.beginPath(); g.arc(bx, by, br + flood * flood * far * 2.3, 0, 7); g.fill(); g.clip();
      logo('#2563EB', '#11141C', '#5B6475'); g.fillStyle = '#2563EB'; g.beginPath(); g.arc(bx, by, 2.6 * s, 0, 7); g.fill(); g.restore();
    }
    host.classList.toggle('lit', flood > .62);
    const i = FILM.findLastIndex(f => p >= f[0] - .02);
    if (i !== at) { at = i; capt.querySelectorAll(':scope>div').forEach((e, j) => e.classList.toggle('on', j === i)); host.querySelectorAll('.film-r button').forEach((e, j) => { e.classList.toggle('on', j === i); e.classList.toggle('past', j < i); }); }
  };

  const goal = () => { const r = host.getBoundingClientRect(); return Math.max(0, Math.min(1, -(r.top - 8) / (r.height - innerHeight))); };
  const tick = now => {
    raf = 0; if (!cv.isConnected) return; const to = goal();
    p += (to - p) * .14; if (Math.abs(to - p) < .0004) p = to; heat += (aim - heat) * .1;
    paint(now); if (seen) raf = requestAnimationFrame(tick);
  };
  size(); if (still) { p = 1; paint(0); }
  const ro = new ResizeObserver(() => { if (!cv.isConnected) return ro.disconnect(); size(); w && paint(performance.now()); }); ro.observe(stage);
  if (still) return;
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) raf ||= requestAnimationFrame(tick); }).observe(host);
  stage.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; aim = 1; });
  stage.addEventListener('pointerleave', () => { aim = 0; });
  host.addEventListener('click', e => { const b = e.target.closest('[data-filmgo]'); if (!b) return; const i = +b.dataset.filmgo, r = host.getBoundingClientRect(), to = i === FILM.length - 1 ? 1 : i === 1 ? .32 : i === 0 ? 0 : FILM[i][0] + .06; glide(r.top + scrollY - 8 + to * (r.height - innerHeight)); });
}
