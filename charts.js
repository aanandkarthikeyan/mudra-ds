/* Mudra charts. Plain SVG, no dependencies.
   <div data-cx='{"type":"line","labels":[…],"series":[{"name":"Revenue","data":[…]}]}'></div>
   Colours come from the --viz-* tokens, so every chart follows the theme. */
(() => {
  let uid = 0;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const col = c => c == null ? 'var(--viz-1)' : /^\d$/.test(c) ? `var(--viz-${c})` : c;
  const tint = (c, p) => `color-mix(in srgb,${c} ${p}%,var(--bg-surface))`;
  const N = n => +n.toFixed(2);
  const num = (v, f = {}) => (v < 0 ? '−' : f.sign && v > 0 ? '+' : '') + (f.pre || '') + Math.abs(v).toLocaleString(f.loc || 'en-IN', { minimumFractionDigits: f.dec || 0, maximumFractionDigits: f.dec || 0 }) + (f.suf || '');
  const nice = m => { const p = 10 ** Math.floor(Math.log10(m)), k = m / p; return [1, 1.2, 1.6, 2, 2.4, 3.2, 4, 6, 8, 10].find(q => k <= q + 1e-9) * p; };
  /* Monotone curve: smooth, and never rises above or drops below the real points. */
  const curve = p => {
    const n = p.length; if (n < 3) return 'M' + p.map(q => q.map(N).join(' ')).join('L');
    const d = [], m = []; for (let i = 0; i < n - 1; i++) d[i] = (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]);
    m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
    let s = `M${N(p[0][0])} ${N(p[0][1])}`;
    for (let i = 0; i < n - 1; i++) { const h = (p[i + 1][0] - p[i][0]) / 3; s += `C${N(p[i][0] + h)} ${N(p[i][1] + m[i] * h)} ${N(p[i + 1][0] - h)} ${N(p[i + 1][1] - m[i + 1] * h)} ${N(p[i + 1][0])} ${N(p[i + 1][1])}`; }
    return s;
  };
  const text = (x, y, s, a = 'middle', c = '') => `<text x="${N(x)}" y="${N(y)}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${s}</text>`;
  const svg = (w, h, inner, label) => `<svg class="cx-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'Chart'}">${inner}</svg>`;
  const vgrad = (id, c, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="${b}"/></linearGradient>`;
  const lift = c => /viz-[17]\)|2563EB/i.test(c) ? `color-mix(in srgb,${c} 58%,var(--cx-light,#7DD3FC))` : `color-mix(in srgb,${c} 66%,#fff)`;
  const fillGrad = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${lift(c)}"/><stop offset="1" style="stop-color:${c}"/></linearGradient>`;

  /* One tooltip per chart */
  const tip = (el, html, x, y) => { let t = el.querySelector('.cx-tip'); if (!t) { t = document.createElement('div'); t.className = 'cx-tip'; el.append(t); } t.innerHTML = html; t.classList.add('on'); const w = t.offsetWidth, h = t.offsetHeight; let l = x - w / 2, p = y - h - 14; if (p < -8) { p = Math.max(0, y - h / 2); l = x + 16 + w > el.clientWidth ? x - w - 16 : x + 16; } t.style.transform = `translate(${N(Math.max(0, Math.min(el.clientWidth - w, l)))}px,${N(p)}px)`; };
  const untip = el => el.querySelector('.cx-tip')?.classList.remove('on');
  const rows = (h, list) => `<b class="h">${h}</b>${list.map(r => `<span><i style="background:${r[0]}"></i>${r[1]}<b>${r[2]}</b></span>`).join('')}`;
  /* The big number in the card's header follows the pointer */
  const head = (el, v, l) => { const c = el.closest('[data-cx-card]'); if (!c) return; const a = c.querySelector('[data-cx-v]'), b = c.querySelector('[data-cx-l]'); if (a) { a.dataset.o ??= a.innerHTML; a.innerHTML = v ?? a.dataset.o; } if (b) { b.dataset.o ??= b.innerHTML; b.innerHTML = l ?? b.dataset.o; } };
  const scan = (el, n, f, x0, step) => {
    const g = el.querySelector('svg'); let last = -1;
    const at = i => { i = Math.max(0, Math.min(n - 1, i)); if (i !== last) f(last = i); };
    g.addEventListener('pointermove', e => { const r = g.getBoundingClientRect(), k = g.viewBox.baseVal.width / r.width; at(Math.round(((e.clientX - r.left) * k - x0) / step)); });
    g.addEventListener('pointerleave', () => { last = -1; f(-1); });
    g.tabIndex = 0; g.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); at((last < 0 ? n - 1 : last) + d); } });
    g.addEventListener('blur', () => { last = -1; f(-1); });
  };

  const T = {};
  /* ── Line and area ── */
  T.line = (el, o, W) => {
    const H = o.height || 260, id = 'cx' + ++uid, f = o.format, S = o.series, n = S[0].data.length, bare = o.bare;
    const all = S.flatMap(s => s.data).concat(o.goal ? [o.goal.value] : []), hi = Math.max(...all), lo = Math.min(...all);
    const max = o.zero === false ? hi + (hi - lo) * .12 : nice(hi * 1.04), min = o.zero === false ? lo - (hi - lo) * .25 : 0;
    const P = bare ? { l: 0, r: 0, t: 16, b: 4 } : { l: o.y === false ? 6 : 44, r: S.length > 1 && o.names && W > 560 ? 84 : 14, t: 18, b: 30 };
    const x = i => P.l + i * (W - P.l - P.r) / (n - 1), y = v => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b);
    let d = '', g = '', m = '';
    if (!bare && o.y !== false) for (let k = 0; k <= 4; k++) { const v = min + (max - min) * k / 4; g += `<path class="g" d="M${P.l} ${N(y(v))}H${W - P.r}"/>` + text(P.l - 12, y(v) + 4, num(v, { ...f, dec: o.axisDec ?? 0 }), 'end'); }
    if (!bare) { const every = Math.ceil(n / Math.max(2, Math.floor((W - P.l - P.r) / 62))); for (let i = 0; i < n; i += every) g += text(x(i), H - 6, o.labels[i], i === 0 && P.l < 20 ? 'start' : i === n - 1 && P.r < 20 ? 'end' : 'middle'); }
    if (o.goal) g += `<path class="goal" d="M${P.l} ${N(y(o.goal.value))}H${W - P.r}"/>` + text(P.l + 4, y(o.goal.value) - 8, `${o.goal.name} ${num(o.goal.value, f)}`, 'start', 's');
    S.forEach((s, k) => {
      const c = s.muted ? 'var(--text-disabled)' : col(s.color ?? k + 1), pts = s.data.map((v, i) => [x(i), y(v)]), p = curve(pts), main = k === 0 && !s.muted;
      if ((o.area ?? S.length === 1) && !s.muted) { d += vgrad(id + 'a' + k, c, main ? .3 : .16, 0); m = `<path class="ar" d="${p}L${N(x(n - 1))} ${H - P.b}L${N(x(0))} ${H - P.b}Z" fill="url(#${id}a${k})"/>` + m; }
      if (main) { d += `<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="${P.l}" y1="0" x2="${W - P.r}" y2="0"><stop offset="0" style="stop-color:${lift(c)}"/><stop offset=".6" style="stop-color:${c}"/></linearGradient><filter id="${id}b" x="-10%" y="-40%" width="120%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>`; m += `<path class="gl" d="${p}" stroke="${c}" filter="url(#${id}b)"/>`; }
      m += `<path class="ln${s.muted ? ' mu' : ''}" pathLength="1" d="${p}" stroke="${main ? `url(#${id}s)` : c}"/>`;
      const e = pts[n - 1]; if (!s.muted) m += `<g class="end">${main && o.live ? `<circle class="pu" cx="${N(e[0])}" cy="${N(e[1])}" r="5" fill="${c}"/>` : ''}<circle class="dt" cx="${N(e[0])}" cy="${N(e[1])}" r="5.5" fill="${c}"/></g>`;
      if (o.names && S.length > 1 && W > 560) m += text(e[0] + 14, e[1] + 4, s.name, 'start', 'n');
    });
    el.innerHTML = svg(W, H, `<defs>${d}</defs>${g}<g class="rv">${m}</g><g class="hv"><path class="hl" d="M0 ${P.t - 8}V${H - P.b}"/>${S.map((s, k) => s.muted ? '' : `<circle class="dt" r="6" fill="${col(s.color ?? k + 1)}" data-k="${k}"/>`).join('')}</g><rect width="${W}" height="${H}" fill="transparent"/>`, o.label);
    const hv = el.querySelector('.hv');
    scan(el, n, i => {
      hv.classList.toggle('on', i >= 0); if (i < 0) { untip(el); head(el); return; }
      hv.querySelector('.hl').setAttribute('transform', `translate(${N(x(i))} 0)`);
      hv.querySelectorAll('circle').forEach(c => { c.setAttribute('cx', N(x(i))); c.setAttribute('cy', N(y(S[c.dataset.k].data[i]))); });
      head(el, num(S[0].data[i], f), (o.full || o.labels)[i]);
      const top = y(Math.max(...S.map(s => s.data[i])));
      tip(el, S.length > 1 ? rows((o.full || o.labels)[i], S.map((s, k) => [s.muted ? 'var(--text-disabled)' : col(s.color ?? k + 1), s.name, num(s.data[i], f)])) : `<b>${num(S[0].data[i], f)}</b><small>${(o.full || o.labels)[i]}</small>`, x(i), top);
    }, P.l, (W - P.l - P.r) / (n - 1));
  };

  /* ── Columns: one series on tracks, grouped or stacked ── */
  T.bar = (el, o, W) => {
    const H = o.height || 260, id = 'cx' + ++uid, S = o.series, L = o.labels, n = L.length, f = o.format, one = S.length === 1, st = o.stacked;
    const tot = L.map((_, i) => S.reduce((a, s) => a + s.data[i], 0)), max = nice(Math.max(...(st ? tot : S.flatMap(s => s.data))) * 1.02);
    const ax = !one || o.y, P = { l: ax ? 44 : 0, r: 0, t: 40, b: 30 }, bw = (W - P.l - P.r) / n, y = v => P.t + (1 - v / max) * (H - P.t - P.b), y0 = y(0);
    let d = S.map((s, k) => fillGrad(id + 'f' + k, col(s.color ?? k + 1))).join(''), g = '', m = '', act = o.active ?? n - 1;
    if (ax) for (let k = 0; k <= 4; k++) g += `<path class="g" d="M${P.l} ${N(y(max * k / 4))}H${W}"/>` + text(P.l - 12, y(max * k / 4) + 4, num(max * k / 4, { ...f, dec: 0 }), 'end');
    const w = one ? Math.min(46, bw * .68) : st ? Math.min(34, bw * .56) : Math.min(16, bw * .3), r = Math.min(one ? 12 : 7, w / 2);
    L.forEach((lb, i) => {
      const cx = P.l + bw * (i + .5); let b = '';
      if (one) { const v = S[0].data[i]; b = `<rect class="tr" x="${N(cx - w / 2)}" y="${P.t}" width="${N(w)}" height="${N(y0 - P.t)}" rx="${r}"/><rect class="br" x="${N(cx - w / 2)}" y="${N(y(v))}" width="${N(w)}" height="${N(Math.max(r, y0 - y(v)))}" rx="${r}" fill="${tint(col(S[0].color), 34)}"/><rect class="br on" x="${N(cx - w / 2)}" y="${N(y(v))}" width="${N(w)}" height="${N(Math.max(r, y0 - y(v)))}" rx="${r}" fill="url(#${id}f0)"/><g class="bb" transform="translate(${N(cx)} ${N(y(v) - 10)})"><text text-anchor="middle" class="n">${num(v, f)}</text></g>`; }
      else if (st) { let a = 0; S.forEach((s, k) => { const v = s.data[i], h = y(a) - y(a + v) - 3; if (h > 1) b += `<rect class="br on" x="${N(cx - w / 2)}" y="${N(y(a + v))}" width="${N(w)}" height="${N(h)}" rx="${Math.min(r, h / 2)}" fill="${k ? col(s.color ?? k + 1) : `url(#${id}f0)`}"/>`; a += v; }); b += `<g class="bb"><text x="${N(cx)}" y="${N(y(tot[i]) - 10)}" text-anchor="middle" class="n">${num(tot[i], f)}</text></g>`; }
      else S.forEach((s, k) => { const v = s.data[i], q = cx + (k - S.length / 2) * (w + 4) + 2; b += `<rect class="br on" x="${N(q)}" y="${N(y(v))}" width="${N(w)}" height="${N(y0 - y(v))}" rx="${r}" fill="url(#${id}f${k})"/>`; });
      m += `<g class="c" data-i="${i}" style="--i:${i}"><rect x="${N(cx - bw / 2)}" y="0" width="${N(bw)}" height="${H}" fill="transparent"/>${b}${bw > 34 || i % 2 === 0 ? text(cx, H - 6, lb, 'middle', 'lb') : ''}</g>`;
    });
    el.innerHTML = svg(W, H, `<defs>${d}</defs>${g}<g class="cols${one ? ' one' : ''}">${m}</g>`, o.label);
    const cs = [...el.querySelectorAll('.c')], set = i => cs.forEach((c, k) => c.classList.toggle('is', k === i));
    if (one) set(act);
    const show = i => { if (one) { set(i < 0 ? act : i); const k = i < 0 ? act : i; if (i < 0) head(el); else head(el, num(S[0].data[k], f), (o.full || L)[k]); } else { el.querySelector('.cols').classList.toggle('dim', i >= 0); set(i); if (i < 0) untip(el); else tip(el, rows((o.full || L)[i], S.map((s, k) => [col(s.color ?? k + 1), s.name, num(s.data[i], f)])), P.l + bw * (i + .5), st ? y(tot[i]) - 22 : y(Math.max(...S.map(s => s.data[i])))); } };
    scan(el, n, show, P.l + bw / 2, bw);
    if (one) el.querySelector('svg').addEventListener('click', e => { const c = e.target.closest('.c'); if (c) { act = +c.dataset.i; set(act); } });
  };

  /* ── Donut and pie, with rounded segments ── */
  const sector = (c, r0, r1, a0, a1, q) => {
    const at = (a, r) => `${N(c + r * Math.cos(a))} ${N(c + r * Math.sin(a))}`, big = a1 - a0 > Math.PI ? 1 : 0;
    q = Math.min(q, (r1 - r0) / 2, (a1 - a0) * Math.max(r0, r1 * .4) / 2.4); const u = q / r1, v = r0 ? q / r0 : 0;
    return r0 ? `M${at(a0 + u, r1)}A${r1} ${r1} 0 ${a1 - a0 - 2 * u > Math.PI ? 1 : 0} 1 ${at(a1 - u, r1)}Q${at(a1, r1)} ${at(a1, r1 - q)}L${at(a1, r0 + q)}Q${at(a1, r0)} ${at(a1 - v, r0)}A${r0} ${r0} 0 ${a1 - a0 - 2 * v > Math.PI ? 1 : 0} 0 ${at(a0 + v, r0)}Q${at(a0, r0)} ${at(a0, r0 + q)}L${at(a0, r1 - q)}Q${at(a0, r1)} ${at(a0 + u, r1)}Z`
      : `M${at((a0 + a1) / 2, 6)}L${at(a0, r1 - q)}Q${at(a0, r1)} ${at(a0 + u, r1)}A${r1} ${r1} 0 ${big} 1 ${at(a1 - u, r1)}Q${at(a1, r1)} ${at(a1, r1 - q)}Z`;
  };
  T.donut = (el, o, W) => {
    const D = o.size || Math.min(W, 280), c = D / 2, r1 = c - 8, r0 = o.pie ? 0 : r1 * (o.hole || .68), id = 'cx' + ++uid, tot = o.data.reduce((a, d) => a + d.value, 0), sweep = (o.half ? 1 : 2) * Math.PI, gap = o.pie ? .035 : .045;
    let a = o.half ? Math.PI : -Math.PI / 2, d = '', m = '';
    o.data.forEach((s, i) => { const e = a + s.value / tot * sweep, k = col(s.color ?? i + 1); d += fillGrad(id + i, k); m += `<path class="sg" data-i="${i}" tabindex="0" role="listitem" aria-label="${s.name}, ${num(s.value, o.format)}" d="${sector(c, r0, r1, a + gap / 2, e - gap / 2, o.pie ? 10 : 9)}" fill="url(#${id + i})"/>`; if (o.pie && s.value / tot > .07) { const q = (a + e) / 2; m += text(c + r1 * .64 * Math.cos(q), c + r1 * .64 * Math.sin(q) + 5, Math.round(s.value / tot * 100) + '%', 'middle', 'w'); } a = e; });
    const h = o.half ? c + 12 : D;
    el.innerHTML = `<div class="cx-do" style="width:${D}px;height:${h}px">${svg(D, D, `<defs>${d}</defs><g style="transform-origin:${c}px ${c}px" class="sgs">${m}</g>`, o.label)}${o.pie ? '' : `<div class="cx-c${o.half ? ' hf' : ''}"><b>${o.center || num(tot, o.format)}</b><small>${o.sub || 'Total'}</small></div>`}</div>`;
    const box = el.closest('[data-cx-card]') || el, C = el.querySelector('.cx-c'), base = C && C.innerHTML; let keep = -1;
    const set = i => { box.querySelectorAll('.sg,[data-cx-i]').forEach(x => { const k = +(x.dataset.i ?? x.dataset.cxI); x.classList.toggle('is', k === i); x.classList.toggle('off', i >= 0 && k !== i); }); if (C) C.innerHTML = i < 0 ? base : `<b>${num(o.data[i].value, o.format)}</b><small>${o.data[i].name}</small>`; };
    box.querySelectorAll('.sg,[data-cx-i]').forEach(x => { const k = +(x.dataset.i ?? x.dataset.cxI); x.onpointerenter = x.onfocus = () => set(k); x.onpointerleave = x.onblur = () => set(keep); x.onclick = () => { keep = keep === k ? -1 : k; set(keep); }; });
  };

  /* ── Gauge: ticks or one thick arc ── */
  T.gauge = (el, o, W) => {
    const D = Math.min(W, o.size || 260), c = D / 2, a0 = o.half ? Math.PI : Math.PI * .8, sw = o.half ? Math.PI : Math.PI * 1.4, v = (o.value - (o.min || 0)) / ((o.max || 100) - (o.min || 0)), id = 'cx' + ++uid, k = col(o.color), at = (a, r) => [c + r * Math.cos(a), c + r * Math.sin(a)].map(N).join(' ');
    let m = '', d = ''; const R = c - 14;
    if (o.ticks !== false && !o.arc) { const n = o.half ? 41 : 57; for (let i = 0; i < n; i++) { const t = i / (n - 1), a = a0 + sw * t, on = t <= v + .001; m += `<path class="tk${on ? ' on' : ''}" style="--i:${i};stroke:${on ? `color-mix(in oklab,${o.from || 'var(--cx-light,#7DD3FC)'},${k} ${Math.round(t / Math.max(v, .01) * 100)}%)` : ''}" d="M${at(a, R - 20)}L${at(a, R + (i === Math.round(v * (n - 1)) ? 9 : 0))}"/>`; } }
    else { const p = `M${at(a0, R - 6)}A${R - 6} ${R - 6} 0 ${sw > Math.PI ? 1 : 0} 1 ${at(a0 + sw, R - 6)}`; d = `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" style="stop-color:${o.from || 'var(--cx-light,#7DD3FC)'}"/><stop offset="1" style="stop-color:${k}"/></linearGradient>`; m = `<path class="at" d="${p}"/><path class="av1" d="${p}" stroke="url(#${id})" pathLength="1" stroke-dasharray="${N(v)} 2"/><circle class="kn" cx="${at(a0 + sw * v, R - 6).split(' ')[0]}" cy="${at(a0 + sw * v, R - 6).split(' ')[1]}" r="7"/>`; }
    const h = o.half ? c + 26 : D * .86;
    el.innerHTML = `<div class="cx-do" style="width:${N(D)}px;height:${N(h)}px">${svg(N(D), N(h), `<defs>${d}</defs>${m}`, `${o.label || 'Gauge'}: ${o.text || o.value}`)}<div class="cx-c${o.half ? ' hf' : ''}"><b>${o.text || num(o.value, o.format)}</b><small>${o.sub || ''}</small></div></div>`;
  };
  T.rings = (el, o, W) => {
    const D = Math.min(W, o.size || 240), c = D / 2, w = o.width || D * .1, id = 'cx' + ++uid; let d = '', m = '';
    o.data.forEach((s, i) => { const r = c - w / 2 - 4 - i * (w + 5), k = col(s.color ?? i + 1), p = Math.min(1, s.value / s.max); d += `<linearGradient id="${id + i}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:${k}"/><stop offset="1" style="stop-color:${lift(k)}"/></linearGradient>`; m += `<circle cx="${c}" cy="${c}" r="${N(r)}" stroke="${k}" stroke-opacity=".14" stroke-width="${N(w)}" fill="none"/><circle class="rg" style="--i:${i}" cx="${c}" cy="${c}" r="${N(r)}" stroke="url(#${id + i})" stroke-width="${N(w)}" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="${N(p * 100)} 200" transform="rotate(-90 ${c} ${c})"/>`; });
    el.innerHTML = `<div class="cx-do" style="width:${N(D)}px;height:${N(D)}px">${svg(N(D), N(D), `<defs>${d}</defs>${m}`, o.label)}${o.center ? `<div class="cx-c"><b>${o.center}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</div>` : ''}</div>`;
  };

  /* ── Radar ── */
  T.radar = (el, o, W) => {
    const H = Math.min(o.height || 340, W + 24), X = W / 2, Y = H / 2, R = Math.min(W / 2 - (W < 420 ? 58 : 74), H / 2 - 40), n = o.labels.length, id = 'cx' + ++uid, at = (i, v) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return [X + Math.cos(a) * R * v / 100, Y + Math.sin(a) * R * v / 100]; };
    let d = '', m = [100, 75, 50, 25].map((v, i) => `<circle class="rr${i % 2 ? '' : ' f'}" cx="${X}" cy="${Y}" r="${N(R * v / 100)}"/>`).join('');
    o.labels.forEach((l, i) => { const p = at(i, 100), q = at(i, 100 + 1900 / R), s = q[0] > X + 9 ? 'start' : q[0] < X - 9 ? 'end' : 'middle'; m += `<path class="g" d="M${X} ${Y}L${p.map(N).join(' ')}"/>` + text(q[0], q[1] + (s === 'middle' ? (q[1] < Y ? -8 : 6) : -2), l, s, 's') + text(q[0], q[1] + (s === 'middle' ? (q[1] < Y ? 8 : 22) : 15), o.series[0].data[i], s, 'n'); });
    [...o.series].map((s, k) => [s, k]).reverse().forEach(([s, k]) => { const c = s.muted ? 'var(--text-tertiary)' : col(s.color ?? k + 1), p = s.data.map((v, i) => at(i, v).map(N)); d += `<radialGradient id="${id + k}" gradientUnits="userSpaceOnUse" cx="${X}" cy="${Y}" r="${R}"><stop offset="0" stop-color="${c}" stop-opacity=".08"/><stop offset="1" stop-color="${c}" stop-opacity=".5"/></radialGradient>`; m += `<g class="rd" style="transform-origin:${X}px ${Y}px"><path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="${s.muted ? 'none' : `url(#${id + k})`}" stroke="${c}" stroke-width="${s.muted ? 1.5 : 2.5}" ${s.muted ? 'stroke-dasharray="5 5"' : ''} stroke-linejoin="round"/>${s.muted ? '' : p.map((q, i) => `<circle class="dt" cx="${q[0]}" cy="${q[1]}" r="6" fill="${c}" tabindex="0" data-i="${i}" aria-label="${o.labels[i]} ${s.data[i]}"/>`).join('')}</g>`; });
    el.innerHTML = svg(W, H, `<defs>${d}</defs>${m}`, o.label);
    el.querySelectorAll('.dt').forEach(c => { const i = +c.dataset.i, on = () => tip(el, rows(o.labels[i], o.series.map((s, k) => [s.muted ? 'var(--text-tertiary)' : col(s.color ?? k + 1), s.name, s.data[i]])), +c.getAttribute('cx'), +c.getAttribute('cy')); c.onpointerenter = c.onfocus = on; c.onpointerleave = c.onblur = () => untip(el); });
  };

  /* ── Heatmap ── */
  T.heat = (el, o, W) => {
    const R = o.rows.length, C = o.data[0].length, L = o.rows.some(Boolean) ? 40 : 0, g = W / C < 22 ? 3 : 5, s = Math.min(o.cell || 60, (W - L + g) / C - g), h = o.square ? s : Math.min(38, Math.max(22, s)), w = L + C * (s + g) - g, H = R * (h + g) + 24, k = col(o.color), max = Math.max(...o.data.flat());
    let m = '', pk = [0, 0]; o.data.forEach((r, i) => { if (o.rows[i]) m += text(0, i * (h + g) + h / 2 + 4, o.rows[i], 'start'); r.forEach((v, j) => { if (v === max) pk = [i, j]; m += `<rect class="hc" tabindex="${C > 30 ? -1 : 0}" style="--i:${j + i};fill:color-mix(in oklab,${k} ${Math.round(6 + (v / max) ** 1.15 * 94)}%,var(--cx-cell))" x="${N(L + j * (s + g))}" y="${N(i * (h + g))}" width="${N(s)}" height="${N(h)}" rx="${N(Math.min(10, s * .3))}" data-r="${i}" data-c="${j}" aria-label="${o.rowsFull?.[i] || o.rows[i]} ${o.cols[j] || ''}, ${v}"/>`; }); });
    let lx = -99; o.cols.forEach((c, j) => { const x = L + j * (s + g) + (o.square ? 0 : s / 2); if (c && x - lx > 38) { m += text(x, H - 4, c, o.square ? 'start' : 'middle'); lx = x; } });
    if (o.peak) m += `<rect class="pk" x="${N(L + pk[1] * (s + g) - 3)}" y="${N(pk[0] * (h + g) - 3)}" width="${N(s + 6)}" height="${N(h + 6)}" rx="${N(Math.min(12, s * .3 + 3))}"/>`;
    el.innerHTML = svg(N(w), N(H), m, o.label); el.querySelector('svg').style.margin = '0 auto';
    const off = (el.clientWidth - w) / 2;
    const on = e => { const c = e.target.closest?.('.hc'); if (!c) return untip(el); tip(el, `<b>${num(o.data[c.dataset.r][c.dataset.c], o.format)}</b><small>${(o.tip || '{r}, {c}').replace('{r}', o.rowsFull?.[c.dataset.r] || o.rows[c.dataset.r]).replace('{c}', (o.colsFull || o.cols)[c.dataset.c])}</small>`, Math.max(0, off) + +c.getAttribute('x') + s / 2, +c.getAttribute('y') + 4); };
    el.onpointerover = on; el.onfocusin = on; el.onpointerleave = () => untip(el); el.onfocusout = () => untip(el);
  };

  /* ── Scatter and bubble ── */
  T.scatter = (el, o, W) => {
    const H = o.height || 340, P = { l: 40, r: 8, t: 14, b: 34 }, id = 'cx' + ++uid, X = o.x, Y = o.y, x = v => P.l + (v - X.min) / (X.max - X.min) * (W - P.l - P.r), y = v => P.t + (1 - (v - Y.min) / (Y.max - Y.min)) * (H - P.t - P.b), rm = Math.max(...o.data.map(p => p.size || 1)), z = W < 480 ? .62 : 1;
    let d = o.groups.map((g, k) => `<radialGradient id="${id + k}" cx=".34" cy=".28" r=".85"><stop offset="0" style="stop-color:color-mix(in srgb,${col(g.color ?? k + 1)} 38%,#fff)"/><stop offset="1" style="stop-color:${col(g.color ?? k + 1)}"/></radialGradient>`).join(''), m = '';
    for (let i = 0; i <= 4; i++) { const v = Y.min + (Y.max - Y.min) * i / 4; m += `<path class="g" d="M${P.l} ${N(y(v))}H${W - P.r}"/>` + text(P.l - 10, y(v) + 4, num(v, Y.format), 'end'); }
    const nx = W < 480 ? 3 : 5; for (let i = 0; i <= nx; i++) { const v = X.min + (X.max - X.min) * i / nx; m += text(x(v), H - 8, num(v, X.format), i === nx ? 'end' : 'middle'); }
    if (o.zone) m += `<rect class="zn" x="${N(x(o.zone.x[0]))}" y="${N(y(o.zone.y[1]))}" width="${N(x(o.zone.x[1]) - x(o.zone.x[0]))}" height="${N(y(o.zone.y[0]) - y(o.zone.y[1]))}" rx="16"/>` + text(x(o.zone.x[1]) - 4, y(o.zone.y[0]) + 20, o.zone.name, 'end', 's');
    o.data.map((p, i) => [p, i]).sort((a, b) => (b[0].size || 1) - (a[0].size || 1)).forEach(([p, i]) => { const r = (6 + Math.sqrt((p.size || 1) / rm) * 26) * z; m += `<g class="bu" style="--i:${i};transform-origin:${N(x(p.x))}px ${N(y(p.y))}px" data-i="${i}" tabindex="0" aria-label="${p.name}: ${num(p.x, X.format)}, ${num(p.y, Y.format)}"><circle cx="${N(x(p.x))}" cy="${N(y(p.y))}" r="${N(r)}" fill="url(#${id + (p.group || 0)})"/>${r > 21 && p.short ? text(x(p.x), y(p.y) + 4.5, p.short, 'middle', 'w') : ''}</g>`; });
    el.innerHTML = svg(W, H, `<defs>${d}</defs>${m}`, o.label);
    el.querySelectorAll('.bu').forEach(b => { const p = o.data[b.dataset.i], on = () => { el.classList.add('dim'); b.classList.add('is'); tip(el, rows(p.name, [['transparent', X.name, num(p.x, X.format)], ['transparent', Y.name, num(p.y, Y.format)]].concat(p.size ? [['transparent', o.sizeName || 'Size', num(p.size)]] : [])), x(p.x), y(p.y) - 20 * z); }, of = () => { el.classList.remove('dim'); b.classList.remove('is'); untip(el); }; b.onpointerenter = b.onfocus = on; b.onpointerleave = b.onblur = of; });
  };

  /* ── Funnel: one flowing shape ── */
  T.funnel = (el, o, W) => {
    const D = o.data, n = D.length, id = 'cx' + ++uid, max = D[0].value, v = W < 560, q = i => Math.max(.07, D[Math.min(n - 1, i)].value / max), k = col(o.color);
    const pct = i => Math.round(D[i].value / max * 100) + '%', drop = i => i ? `−${Math.round(100 - D[i].value / D[i - 1].value * 100)}%` : '';
    const H = v ? n * 92 : o.height || 230, len = v ? H : W, amp = v ? W * .24 : H / 2 - 4, mid = v ? W - amp - 4 : H / 2, st = len / n;
    const pt = (a, b) => v ? `${N(b)} ${N(a)}` : `${N(a)} ${N(b)}`;
    const edge = (s, m) => { let p = ''; const seg = (i, back) => { const a = i * st, b = a + st, w0 = q(i) * amp * m, w1 = q(i + 1) * amp * m; return back ? `C${pt(a + st * .55, mid + s * w1)} ${pt(a + st * .45, mid + s * w0)} ${pt(a, mid + s * w0)}` : `C${pt(a + st * .45, mid + s * w0)} ${pt(a + st * .55, mid + s * w1)} ${pt(b, mid + s * w1)}`; }; if (s < 0) { p = `M${pt(0, mid - q(0) * amp * m)}`; for (let i = 0; i < n; i++) p += seg(i); } else { p = `L${pt(len, mid + q(n) * amp * m)}`; for (let i = n - 1; i >= 0; i--) p += seg(i, 1); } return p; };
    const shape = m => edge(-1, m) + edge(1, m) + 'Z', dir = v ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" x2="1"';
    let s = `<defs><linearGradient id="${id}" ${dir}><stop offset="0" style="stop-color:var(--cx-light,#7DD3FC)"/><stop offset="1" style="stop-color:${k}"/></linearGradient></defs><g class="fn"><path d="${shape(1)}" fill="url(#${id})" opacity=".18"/><path d="${shape(.8)}" fill="url(#${id})" opacity=".32"/><path d="${shape(.58)}" fill="url(#${id})"/></g>`;
    for (let i = 1; i < n; i++) s += `<path class="fs" d="M${pt(i * st, v ? 0 : 0)}L${pt(i * st, v ? W : H)}"/>`;
    el.innerHTML = `<div class="cx-fn${v ? ' v' : ''}" style="--n:${n}"><div class="cx-fh">${D.map((x, i) => `<div><small>${x.name}</small><b>${num(x.value, o.format)}</b><span>${pct(i)}${i ? `<em>${drop(i)}</em>` : ''}</span></div>`).join('')}</div>${svg(W, H, s, o.label)}</div>`;
  };

  /* ── Treemap ── */
  T.tree = (el, o, W) => {
    const H = W < 520 ? 420 : o.height || 340, D = [...o.data].sort((a, b) => b.value - a.value), tot = D.reduce((a, d) => a + d.value, 0), out = [];
    const lay = (it, x, y, w, h) => { if (!it.length) return; const sum = it.reduce((a, d) => a + d.value, 0), wide = w >= h, side = wide ? h : w; let row = [], best = 1e9, k = 0; for (let i = 1; i <= it.length; i++) { const r = it.slice(0, i), rs = r.reduce((a, d) => a + d.value, 0), th = rs / sum * (wide ? w : h), worst = Math.max(...r.map(d => { const l = d.value / rs * side; return Math.max(th / l, l / th); })); if (worst > best) break; best = worst; row = r; k = i; } const rs = row.reduce((a, d) => a + d.value, 0), th = rs / sum * (wide ? w : h); let p = 0; row.forEach(d => { const l = d.value / rs * side; out.push([d, wide ? x : x + p, wide ? y + p : y, wide ? th : l, wide ? l : th]); p += l; }); lay(it.slice(k), wide ? x + th : x, wide ? y : y + th, wide ? w - th : w, wide ? h : h - th); };
    lay(D, 0, 0, W + 6, H + 6);
    el.innerHTML = `<div class="cx-tm${W < 520 ? ' nr' : ''}" role="list" aria-label="${o.label || 'Treemap'}" style="height:${H}px">${out.map(([d, x, y, w, h], i) => { const p = Math.round(100 - i * (74 / Math.max(1, D.length - 1))), s = Math.min(w, h); return `<div role="listitem" tabindex="0" class="${p > 60 ? 'dk' : ''}${s < 100 ? ' sm' : ''}${s < 58 ? ' xs' : ''}" style="--i:${i};--p:${p}%;left:${N(x)}px;top:${N(y)}px;width:${N(w - 6)}px;height:${N(h - 6)}px" aria-label="${d.name}, ${num(d.value, o.format)}">${d.icon ? `<i>${d.icon}</i>` : ''}<span><small>${d.name}</small><b>${num(d.value, o.format)}</b></span><em>${Math.round(d.value / tot * 100)}%</em></div>`; }).join('')}</div>`;
  };

  /* ── Waterfall ── */
  T.waterfall = (el, o, W) => {
    const H = o.height || 300, P = { t: 34, b: 32 }, id = 'cx' + ++uid, D = o.data; let run = 0; const B = D.map(d => { if (d.total) { run = d.value; return [0, d.value, 0]; } const a = run; run += d.value; return [a, run, Math.sign(d.value)]; });
    const max = Math.max(...B.flat()) * 1.05, y = v => P.t + (1 - v / max) * (H - P.t - P.b), bw = W / D.length, w = Math.min(64, bw * .66), K = s => s > 0 ? 'var(--cx-up)' : s < 0 ? 'var(--cx-down)' : 'var(--viz-1)';
    let m = `<defs>${fillGrad(id + '0', K(0))}${[1, -1].map(s => `<linearGradient id="${id + s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,${K(s)} 72%,#fff)"/><stop offset="1" style="stop-color:${K(s)}"/></linearGradient>`).join('')}</defs><path class="g" d="M0 ${N(y(0))}H${W}"/>`;
    B.forEach((b, i) => { const x = bw * (i + .5) - w / 2, a = Math.max(b[0], b[1]), z = Math.min(b[0], b[1]), h = Math.max(6, y(z) - y(a)); if (i < D.length - 1) m += `<path class="cn" d="M${N(x + w)} ${N(y(b[1]))}H${N(x + bw)}"/>`; m += `<g class="wf" style="--i:${i}"><rect x="${N(x)}" y="${N(y(a))}" width="${N(w)}" height="${N(h)}" rx="${Math.min(12, h / 2)}" fill="url(#${id + b[2]})"/>${text(x + w / 2, bw < 48 && b[2] < 0 ? y(z) + 18 : y(a) - 10, num(b[2] ? D[i].value : b[1], bw < 48 ? { ...o.format, pre: '', sign: b[2] !== 0 } : { ...o.format, sign: b[2] !== 0 }), 'middle', 'n')}${text(x + w / 2, H - 8, bw < 62 && D[i].short ? D[i].short : D[i].name)}</g>`; });
    el.innerHTML = svg(W, H, m, o.label);
  };

  /* ── Candlestick with volume ── */
  T.candle = (el, o, W) => {
    const H = o.height || 360, R = 58, V = 54, B = 26, D = W < 520 ? o.data.slice(-24) : o.data, n = D.length, hi = Math.max(...D.map(d => d.h)), lo = Math.min(...D.map(d => d.l)), pad = (hi - lo) * .08, bw = (W - R) / n, w = Math.max(3, Math.min(11, bw * .62)), y = v => 10 + (1 - (v - lo + pad) / (hi - lo + pad * 2)) * (H - V - B - 24), vm = Math.max(...D.map(d => d.v)), f = o.format, up = d => d.c >= d.o, k = d => up(d) ? 'var(--cx-up)' : 'var(--cx-down)';
    let m = ''; for (let i = 0; i < 5; i++) { const v = lo + (hi - lo) * i / 4; m += `<path class="g" d="M0 ${N(y(v))}H${W - R}"/>` + text(W, y(v) + 4, num(v, f), 'end'); }
    D.forEach((d, i) => { const x = bw * (i + .5); m += `<g class="cd" style="--i:${i}"><rect x="${N(x - w / 2)}" y="${N(H - B - d.v / vm * V)}" width="${N(w)}" height="${N(d.v / vm * V)}" rx="2" fill="${k(d)}" opacity=".22"/><path d="M${N(x)} ${N(y(d.h))}V${N(y(d.l))}" stroke="${k(d)}" stroke-width="1.5" stroke-linecap="round"/><rect x="${N(x - w / 2)}" y="${N(y(Math.max(d.o, d.c)))}" width="${N(w)}" height="${N(Math.max(2, Math.abs(y(d.o) - y(d.c))))}" rx="${N(Math.min(3, w / 3))}" fill="${up(d) ? k(d) : 'var(--bg-surface)'}" stroke="${k(d)}" stroke-width="1.5"/></g>`; if (i % Math.ceil(n / (W / 90)) === 0) m += text(Math.max(20, x), H - 6, d.t); });
    const L = D[n - 1], tag = (v, c) => `<g class="${c}"><path class="tl" d="M0 0H${W - R}"/><rect x="${W - R + 4}" y="-11" width="${R - 4}" height="22" rx="7"/><text x="${W - R / 2 + 2}" y="4.5" text-anchor="middle">${num(v, f)}</text></g>`;
    m += `<g style="--k:${k(L)}" transform="translate(0 ${N(y(L.c))})">${tag(L.c, 'lp')}</g><g class="hv"><path class="hl" d="M0 0V${H - B}"/><circle r="5" class="dt" fill="var(--viz-1)"/></g><rect width="${W - R}" height="${H}" fill="transparent"/>`;
    el.innerHTML = svg(W, H, m, o.label); const hv = el.querySelector('.hv'), ro = el.closest('[data-cx-card]')?.querySelector('[data-cx-ohlc]');
    const read = d => { if (ro) ro.innerHTML = [['Open', d.o], ['High', d.h], ['Low', d.l], ['Close', d.c]].map(r => `<span><small>${r[0]}</small><b>${num(r[1], f)}</b></span>`).join(''); }; read(L);
    scan(el, n, i => { hv.classList.toggle('on', i >= 0); if (i < 0) { read(L); head(el); return; } const x = bw * (i + .5); hv.querySelector('.hl').setAttribute('transform', `translate(${N(x)} 0)`); const c = hv.querySelector('circle'); c.setAttribute('cx', N(x)); c.setAttribute('cy', N(y(D[i].c))); read(D[i]); head(el, num(D[i].c, f), D[i].t); }, bw / 2, bw);
  };

  /* ── Sparklines ── */
  T.spark = (el, o, W) => {
    const H = o.height || 40, id = 'cx' + ++uid, D = o.data, hi = Math.max(...D), lo = Math.min(...D), k = col(o.color);
    if (o.bars) { el.innerHTML = `<div class="cx-sb" role="img" aria-label="${o.label || 'Trend'}" style="height:${H}px">${D.map((v, i) => `<i style="--i:${i};height:${N(12 + v / hi * 88)}%;background:${i === D.length - 1 ? k : tint(k, 26)}"></i>`).join('')}</div>`; return; }
    const p = D.map((v, i) => [4 + i * (W - 10) / (D.length - 1), 5 + (1 - (v - lo) / (hi - lo || 1)) * (H - 12)]), c = curve(p), e = p[p.length - 1];
    el.innerHTML = svg(W, H, `<defs>${vgrad(id, k, .28, 0)}</defs><path d="${c}L${N(e[0])} ${H}L4 ${H}Z" fill="url(#${id})"/><path class="ln" pathLength="1" d="${c}" stroke="${k}"/><circle class="dt s" cx="${N(e[0])}" cy="${N(e[1])}" r="4" fill="${k}"/>`, o.label || 'Trend');
  };

  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  const mount = (root = document) => root.querySelectorAll('[data-cx]').forEach(el => {
    if (el._cx) return; let o; try { o = JSON.parse(el.dataset.cx); } catch (e) { return console.warn('Mudra charts: this data-cx is not valid JSON', el); }
    el._cx = 1; el.classList.add('cx-plot'); let w = 0;
    const draw = force => { const W = Math.floor(el.clientWidth); if (!W || (W === w && !force)) return; w = W; T[o.type]?.(el, o, W); };
    /* Ranges: buttons that swap the data. {"ranges":{"1M":{"labels":[],"series":[]}}} */
    if (o.ranges) { const seg = el.closest('[data-cx-card]')?.querySelector('[data-cx-seg]'), pick = k => { Object.assign(o, o.ranges[k]); const card = el.closest('[data-cx-card]'), v = card.querySelector('[data-cx-v]'), d = card.querySelector('[data-cx-d]'), l = card.querySelector('[data-cx-l]'); if (v && o.value) { delete v.dataset.o; v.innerHTML = o.value; } if (l && o.caption) { delete l.dataset.o; l.innerHTML = o.caption; } if (d && o.delta) d.innerHTML = o.delta; el.classList.remove('in'); draw(1); void el.offsetWidth; el.classList.add('in'); }; if (seg) { const ks = Object.keys(o.ranges), cur = o.range || ks[0]; seg.innerHTML = ks.map(k => `<button type="button" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}">${k}</button>`).join(''); seg.onclick = e => { const b = e.target.closest('button'); if (!b) return; [...seg.children].forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); pick(b.textContent); }; Object.assign(o, o.ranges[cur]); } }
    draw(); new ResizeObserver(() => draw()).observe(el);
    if (!io || still()) el.classList.add('in'); else io.observe(el);
  });
  window.MudraCharts = { mount };
  if (document.readyState !== 'loading') mount(); else document.addEventListener('DOMContentLoaded', () => mount());
})();
