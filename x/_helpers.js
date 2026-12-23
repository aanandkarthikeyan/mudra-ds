/* Small helpers the interactive components share. The build adds a helper to a component only when it is used. */

/* True when the person asked their device for less motion */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Plays keyframes. With reduced motion it jumps straight to the end. */
function move(el, frames, options = {}) {
  const o = { duration: 300, easing: 'cubic-bezier(.2,0,0,1)', fill: 'both', ...options };
  return el.animate(frames, calm() ? { duration: 1, fill: o.fill } : o);
}

/* A spring that chases a target. Call it again at any time: it keeps its speed, so nothing jumps. */
function spring(from, draw, { stiffness = 170, damping = 18, signal } = {}) {
  const now = { ...from }, goal = { ...from }, speed = {};
  let id = 0, last = 0;
  const tick = t => {
    const dt = Math.min(.032, (t - last) / 1000 || .016);
    let busy = false;
    last = t;
    for (const k in now) {
      speed[k] = (speed[k] || 0) + ((goal[k] - now[k]) * stiffness - (speed[k] || 0) * damping) * dt;
      now[k] += speed[k] * dt;
      if (Math.abs(speed[k]) > .01 || Math.abs(goal[k] - now[k]) > .01) busy = true; else now[k] = goal[k];
    }
    draw(now);
    id = busy ? requestAnimationFrame(tick) : 0;
  };
  signal?.addEventListener('abort', () => cancelAnimationFrame(id));
  return (next, jump) => {
    Object.assign(goal, next);
    if (jump || calm()) { Object.assign(now, goal); for (const k in speed) speed[k] = 0; draw(now); }
    else if (!id) { last = performance.now(); id = requestAnimationFrame(tick); }
  };
}

/* Runs draw(time) on every frame, only while the element is on screen */
function loop(el, draw, signal) {
  let id = 0;
  const tick = t => { draw(t); id = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(id);
    if (e.isIntersecting) calm() ? draw(4000) : id = requestAnimationFrame(tick);
  });
  io.observe(el);
  signal.addEventListener('abort', () => { io.disconnect(); cancelAnimationFrame(id); });
}

/* Sizes a canvas to its box and keeps it sharp on high-density screens */
function fit(canvas, signal) {
  const c = canvas.getContext('2d'), box = { c, w: 0, h: 0 };
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    box.w = canvas.clientWidth; box.h = canvas.clientHeight;
    canvas.width = box.w * d; canvas.height = box.h * d; c.setTransform(d, 0, 0, d, 0, 0);
  };
  const ro = new ResizeObserver(size);
  size(); ro.observe(canvas);
  signal.addEventListener('abort', () => ro.disconnect());
  return box;
}

/* Bends whatever is behind an element, like the rim of a lens. Chrome and Edge only; other browsers keep the plain blur. */
function glass(el, { rim = 18, bend = 40, blur = 2, signal } = {}) {
  if (!/Chrome\//.test(navigator.userAgent) || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
  const id = 'glass-' + Math.random().toString(36).slice(2, 8), NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.setAttribute('aria-hidden', 'true'); svg.style.position = 'absolute';
  const build = () => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.width = w; cv.height = h;
    const px = c.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + .5 - w / 2) - (w / 2 - r), qy = Math.abs(y + .5 - h / 2) - (h / 2 - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
      const inside = r - len - Math.min(Math.max(qx, qy), 0);
      const k = Math.max(0, 1 - Math.min(inside, rim) / rim) ** 2;
      const nx = len ? ox / len : +(qx > qy), ny = len ? oy / len : +(qy >= qx);
      const i = (y * w + x) * 4;
      px.data[i] = 128 - Math.sign(x + .5 - w / 2) * nx * k * 127;
      px.data[i + 1] = 128 - Math.sign(y + .5 - h / 2) * ny * k * 127;
      px.data[i + 2] = 128; px.data[i + 3] = 255;
    }
    c.putImageData(px, 0, 0);
    svg.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/><feImage href="${cv.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="b" in2="m" scale="${bend}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    el.style.backdropFilter = `url(#${id}) saturate(1.5)`;
  };
  document.body.append(svg);
  const ro = new ResizeObserver(build);
  ro.observe(el);
  signal?.addEventListener('abort', () => { ro.disconnect(); svg.remove(); });
}
