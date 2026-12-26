/* Chart, gauge, statistic and portfolio previews. The drawing lives in charts.js. */
{
const cx = (o, c = '') => `<div${c ? ` class="${c}"` : ''} data-cx='${JSON.stringify(o)}'></div>`;
const dl = (v, up = 1) => `<em class="cx-dl ${up ? 'up' : 'down'}">${I(up ? 'ArrowUpRight01' : 'ArrowDownRight01', 14)}${v}</em>`;
const seg = '<div class="cx-seg" data-cx-seg role="group" aria-label="Time range"></div>';
const headr = (label, value, more = '', side = '') => `<header class="cx-h"><div><small>${label}</small>${value ? `<b data-cx-v>${value}</b>` : ''}${more ? `<p>${more}</p>` : ''}</div>${side}</header>`;
const card = (h, body, c = '') => `<article class="cx ${c}" data-cx-card>${h}${body}</article>`;
const key = (list, c = '') => `<ul class="cx-key ${c}">${list.map((x, i) => `<li${x.i != null ? ` data-cx-i="${x.i}" tabindex="0"` : ''}><i style="background:${x.c || `var(--viz-${i + 1})`}"></i><span>${x.n}</span>${x.v ? `<b>${x.v}</b>` : ''}</li>`).join('')}</ul>`;
const grid = (...c) => `<div class="cx-grid">${c.join('')}</div>`;
const cap = t => `<span data-cx-l>${t}</span>`;
const rework = (id, body) => { PAGES.find(p => p.id === id).body = body; };
const L = { pre: '₹', suf: 'L', dec: 1 }, IN = { pre: '₹' }, PC = { suf: '%' };
const MO = MONTHS, FULL = MONTHS.map(m => m + ' 2026');
/* Repeatable pretend data: a trend with some life in it */
const walk = (n, a, b, amp, seed) => Array.from({ length: n }, (_, i) => +(a + (b - a) * (i / (n - 1)) ** 1.25 + Math.sin(i * 1.7 + seed) * amp * .5 + Math.sin(i * .63 + seed * 2) * amp).toFixed(1));
const days = (n, f) => Array.from({ length: n }, (_, i) => f(new Date(2026, 11, 26 - n + 1 + i)));
const dm = d => d.getDate() + ' ' + MO[d.getMonth()];

/* ── Line and area ── */
const revenue = { type: 'line', format: L, live: 1, height: 280, label: 'Revenue over time', range: '1Y', ranges: {
  '1W': { labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], full: days(7, dm), series: [{ name: 'Revenue', data: [2.4, 2.9, 2.6, 3.3, 3.1, 3.9, 4.4] }], value: '₹22.6L', delta: dl('8.2%'), caption: 'this week' },
  '1M': { labels: days(30, dm), series: [{ name: 'Revenue', data: walk(30, 2, 3.9, .34, 1) }], value: '₹84.2L', delta: dl('12.4%'), caption: 'this month' },
  '6M': { labels: MO.slice(6), full: FULL.slice(6), series: [{ name: 'Revenue', data: [52.1, 58.4, 56.9, 66.2, 74.9, 84.2] }], value: '₹3.93Cr', delta: dl('21.7%'), caption: 'in six months' },
  '1Y': { labels: MO, full: FULL, series: [{ name: 'Revenue', data: [31.8, 36.4, 34.9, 43.6, 41.2, 50.7, 52.1, 58.4, 56.9, 66.2, 74.9, 84.2] }], value: '₹6.31Cr', delta: dl('34.1%'), caption: 'in 2026' } } };
const target = { type: 'line', format: L, height: 250, labels: MO.slice(6), full: FULL.slice(6), goal: { name: 'Target', value: 70 }, series: [{ name: 'This year', data: [46, 54, 51, 63, 72, 84.2] }, { name: 'Last year', data: [40, 42, 47, 49, 55, 60], muted: 1 }], area: true, label: 'This year against last year and the target' };
const channels = { type: 'line', format: { suf: 'k' }, names: 1, height: 300, labels: MO, full: FULL, area: true, series: [{ name: 'Direct', data: [32, 38, 35, 44, 48, 52, 50, 58, 62, 66, 71, 78] }, { name: 'Organic', data: [20, 22, 26, 25, 30, 34, 38, 37, 42, 46, 48, 54], color: 2 }, { name: 'Referral', data: [12, 14, 13, 18, 16, 20, 24, 22, 26, 25, 30, 32], color: 3 }], label: 'Visitors by channel' };
rework('line-chart', () => [
  demo('Revenue', card(headr('Revenue', '₹6.31Cr', `<span data-cx-d>${dl('34.1%')}</span>${cap('in 2026')}`, seg), cx(revenue)), { bg: 'tone-sky' }),
  sec('Compare', 'Name each line where it ends, so nobody has to match colours.', demo('Three channels', card(headr('Visitors by channel', '', '', key([{ n: 'Direct' }, { n: 'Organic' }, { n: 'Referral' }])), cx(channels)), { bg: 'tone-mint' })),
  sec('Against a target', 'The dashed rule is the goal. Last year stays grey and quiet behind this year.', demo('Target and last year', grid(card(headr('Sales', '₹84.2L', `${dl('20%')}${cap('above target')}`, key([{ n: 'This year' }, { n: 'Last year', c: 'var(--text-disabled)' }])), cx(target), 'w2'),
    card(headr('Net worth', '₹18,42,600', cap('Today')), cx({ type: 'line', bare: 1, zero: false, live: 1, height: 176, format: IN, color: 1, labels: days(24, dm), series: [{ name: 'Net worth', data: walk(24, 1702000, 1842600, 14000, 3), color: '#ffffff' }], label: 'Net worth, rising' }), 'cx-ink')), { bg: 'tone-sand' })),
]);

/* ── Bars ── */
rework('bar-chart', () => [
  demo('Spending', grid(card(headr('Spending', '₹38,400', cap('December 2026')), cx({ type: 'bar', format: IN, height: 280, labels: MO.slice(4), full: FULL.slice(4), active: 7, series: [{ name: 'Spending', data: [26500, 31200, 24800, 35100, 29600, 41200, 33800, 38400] }], label: 'Spending by month' }), 'w2'),
    card(headr('Where it went', ''), `<ul class="cx-rank">${[['Home01', 'Rent', 18000, 47], ['Restaurant01', 'Food', 8900, 23], ['Car01', 'Travel', 6400, 17], ['ShoppingBag01', 'Shopping', 5100, 13]].map((r, i) => `<li><i>${I(r[0], 18)}</i><span><b>${r[1]}</b><em style="--w:${r[3] * 2}%;--i:${i}"></em></span><strong>₹${r[2].toLocaleString('en-IN')}</strong></li>`).join('')}</ul>`)), { bg: 'tone-sky' }),
  sec('Grouped', 'Two or three series side by side. Hover a group to focus it.', demo('This year and last', card(headr('Sign-ups', '4,812', `${dl('18.6%')}<span>vs 2025</span>`, key([{ n: '2026' }, { n: '2025', c: 'var(--viz-seq-3)' }])), cx({ type: 'bar', height: 270, labels: MO, full: FULL, series: [{ name: '2026', data: [320, 356, 390, 412, 370, 428, 440, 402, 466, 452, 508, 568] }, { name: '2025', data: [262, 280, 318, 340, 322, 350, 361, 338, 372, 390, 402, 431], color: 'var(--viz-seq-3)' }], label: 'Sign-ups in 2026 and 2025' })), { bg: 'tone-sand' })),
  sec('Stacked', 'The whole and its parts at once. The total sits on top.', demo('Revenue mix', card(headr('Revenue mix', '₹5.6Cr', `${dl('24%')}<span>in six months</span>`, key([{ n: 'Subscriptions' }, { n: 'Services' }, { n: 'Partners' }])), cx({ type: 'bar', stacked: 1, height: 300, format: { suf: 'L' }, labels: MO.slice(6), full: FULL.slice(6), series: [{ name: 'Subscriptions', data: [38, 44, 46, 52, 58, 66] }, { name: 'Services', data: [22, 21, 26, 28, 30, 33] }, { name: 'Partners', data: [10, 13, 12, 16, 18, 21] }], label: 'Revenue mix by month' })), { bg: 'tone-mint' })),
]);

/* ── Donut and pie ── */
const DV = [{ name: 'Mobile', value: 58200 }, { name: 'Desktop', value: 44900, color: 7 }, { name: 'Tablet', value: 15400, color: 3 }, { name: 'TV', value: 9500, color: 4 }], dk = DV.map((d, i) => ({ n: d.name, v: Math.round(d.value / 1280) + '%', c: `var(--viz-${d.color || 1})`, i }));
rework('pie-chart', () => [
  demo('Visits by device', grid(card(headr('Visits by device', ''), `<div class="cx-side">${cx({ type: 'donut', size: 264, sub: 'Visits', data: DV, label: 'Visits by device' })}${key(dk, 'rows')}</div>`, 'w2'),
    card(headr('Storage', ''), `<div class="cx-mid">${cx({ type: 'donut', half: 1, size: 230, hole: .74, center: '72%', sub: '7.2 of 10 GB', data: [{ name: 'Used', value: 72 }, { name: 'Free', value: 28, color: 'var(--cx-cell)' }], format: PC, label: 'Storage, 72% used' })}<button class="btn tonal block">Free up space</button></div>`)), { bg: 'tone-sky' }),
  sec('Pie', 'Shares printed on the slices. Tap a slice or its row to lift it.', demo('Portfolio split', card(headr('Portfolio split', '₹12.4L', `${dl('9.8%')}<span>this year</span>`), `<div class="cx-side">${cx({ type: 'donut', pie: 1, size: 260, format: PC, data: [{ name: 'Equity', value: 48 }, { name: 'Debt', value: 26, color: 2 }, { name: 'Gold', value: 16, color: 3 }, { name: 'Cash', value: 10, color: 7 }], label: 'Portfolio split' })}${key([{ n: 'Equity', v: '₹5.95L', i: 0 }, { n: 'Debt', v: '₹3.22L', i: 1, c: 'var(--viz-2)' }, { n: 'Gold', v: '₹1.98L', i: 2, c: 'var(--viz-3)' }, { n: 'Cash', v: '₹1.24L', i: 3, c: 'var(--viz-7)' }], 'rows')}</div>`), { bg: 'tone-sand' })),
]);

/* ── Legend and tooltip ── */
rework('legend-tooltip', () => [
  demo('Hover the chart', card(headr('Orders today', '1,284', `${dl('6.4%')}${cap('vs yesterday')}`, key([{ n: 'Online' }, { n: 'In store' }])), cx({ type: 'line', area: true, height: 260, labels: ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'], series: [{ name: 'Online', data: [18, 34, 52, 71, 96, 88, 74, 82, 104, 121] }, { name: 'In store', data: [8, 15, 28, 44, 62, 70, 58, 49, 55, 68], color: 3 }], label: 'Orders today' })), { bg: 'tone-sky' }),
  sec('Legends', 'Above the chart for two to five series; as rows with values when there is room.', demo('Legend styles', grid(`<div class="cx"><small class="cx-cap">Inline</small>${key([{ n: 'Direct' }, { n: 'Organic' }, { n: 'Referral' }, { n: 'Paid' }])}</div>`, `<div class="cx"><small class="cx-cap">Rows with values</small>${key([{ n: 'Mobile', v: '46%' }, { n: 'Desktop', v: '35%' }, { n: 'Tablet', v: '12%' }], 'rows')}</div>`, `<div class="cx"><small class="cx-cap">Scale</small><div class="cx-scale"><span>Quiet</span><i></i><span>Busy</span></div></div>`), { bg: 'tone-mint' })),
  sec('Tooltips', 'One number, a breakdown, or a change. Always beside the mark, never over it.', demo('Tooltip styles', `<div class="cx-tips"><div class="cx-tip on"><b>₹84.2L</b><small>December 2026</small></div><div class="cx-tip on"><b class="h">4 PM</b><span><i style="background:var(--viz-1)"></i>Online<b>104</b></span><span><i style="background:var(--viz-3)"></i>In store<b>55</b></span></div><div class="cx-tip on"><b>₹2,418.60 ${dl('1.8%')}</b><small>Close, 24 Dec</small></div></div>`, { bg: 'tone-sand' })),
]);

/* ── Radar ── */
rework('radar-chart', () => [
  demo('Team skills', grid(card(headr('Design team', '82', '<span>average score</span>', key([{ n: 'Your team' }, { n: 'Industry', c: 'var(--text-tertiary)' }])), cx({ type: 'radar', height: 400, labels: ['Research', 'Visual', 'Motion', 'Systems', 'Writing', 'Code'], series: [{ name: 'Your team', data: [78, 92, 74, 95, 81, 70] }, { name: 'Industry', data: [70, 72, 58, 64, 66, 52], muted: 1 }], label: 'Team skills against the industry' }), 'w2'),
    `<div class="cx-stack">${[['Strongest', 'Systems', '95', 31], ['Most improved', 'Motion', '74', 12], ['Next to grow', 'Code', '70', 4]].map(s => `<div class="cx cx-mini"><small>${s[0]}</small><b>${s[1]}</b><p>${dl(s[3] + ' pts')}<span>score ${s[2]}</span></p></div>`).join('')}</div>`), { bg: 'tone-sky' }),
]);

/* ── Heatmap ── */
const WK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], WF = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hr = h => (h % 12 || 12) + (h < 12 ? ' AM' : ' PM');
const busy = WK.map((_, y) => Array.from({ length: 14 }, (_, x) => Math.round(12 + 150 * (Math.exp(-(((x - 4.5) / 2.2) ** 2)) * (y < 5 ? .62 : .4) + Math.exp(-(((x - 11) / 1.7) ** 2)) * (y > 3 && y < 6 ? 1 : .55)) + ((x * 7 + y * 5) % 9))).map(v => Math.min(v, 152)));
busy[5][11] = 162;
const year = WK.map((_, y) => Array.from({ length: 40 }, (_, x) => { const v = (Math.sin(x * .42) + 1.15) * 3.2 + ((x * 13 + y * 29) % 7) - (y > 4 ? 4 : 0) - ((x * 5 + y * 3) % 11 === 0 ? 9 : 0); return Math.max(0, Math.round(v)); }));
rework('heatmap', () => [
  demo('Busy hours', card(headr('Busiest time', 'Saturday, 7 PM', '<span>162 payments an hour</span>', '<div class="cx-scale"><span>Quiet</span><i></i><span>Busy</span></div>'), cx({ type: 'heat', peak: 1, rows: WK, rowsFull: WF, cols: Array.from({ length: 14 }, (_, i) => hr(8 + i)), data: busy, tip: '{r}, {c}', format: { suf: ' payments' }, label: 'Payments by day and hour' })), { bg: 'tone-sky' }),
  sec('Calendar', 'One square a day. The shade shows how much happened.', demo('A year of rides', card(headr('Days on the bike', '184', `${dl('26 more')}<span>than last year</span>`), cx({ type: 'heat', square: 1, cell: 18, color: 2, rows: ['Mon', '', 'Wed', '', 'Fri', '', ''], rowsFull: WF, cols: Array.from({ length: 40 }, (_, i) => i % 4.4 < 1 ? MO[2 + Math.floor(i / 4.4)] || '' : ''), colsFull: Array.from({ length: 40 }, (_, i) => 'week ' + (i + 12)), data: year, format: { suf: ' km' }, label: 'Rides by day' })), { bg: 'tone-mint' })),
]);

/* ── Scatter ── */
rework('scatter-chart', () => [
  demo('Price and rating', card(headr('Coffee gear', 'Price and rating', '<span>Bigger bubble, more orders</span>', key([{ n: 'Grinders' }, { n: 'Kettles', c: 'var(--viz-3)' }, { n: 'Drippers', c: 'var(--viz-2)' }])), cx({ type: 'scatter', height: 380, sizeName: 'Orders', x: { name: 'Price', min: 0, max: 10000, format: IN }, y: { name: 'Rating', min: 3, max: 5, format: { dec: 1 } }, groups: [{}, { color: 3 }, { color: 2 }], zone: { x: [300, 4200], y: [4.35, 4.95], name: 'Great value' }, data: [{ name: 'Hand mill', x: 3400, y: 4.62, size: 920, short: '920' }, { name: 'Steel burr', x: 7200, y: 4.71, size: 540, group: 0, short: '540' }, { name: 'Mini mill', x: 1900, y: 3.92, size: 310 }, { name: 'Pro burr', x: 9100, y: 4.84, size: 260 }, { name: 'Gooseneck', x: 4900, y: 4.48, size: 760, group: 1, short: '760' }, { name: 'Travel kettle', x: 2700, y: 3.7, size: 190, group: 1 }, { name: 'Smart kettle', x: 8200, y: 4.18, size: 330, group: 1 }, { name: 'V-dripper', x: 900, y: 4.7, size: 1240, group: 2, short: '1.2k' }, { name: 'Flat dripper', x: 1600, y: 4.42, size: 420, group: 2 }, { name: 'Glass cone', x: 5900, y: 3.86, size: 150, group: 2 }], label: 'Price against rating for coffee gear' })), { bg: 'tone-sky' }),
]);

/* ── Funnel ── */
rework('funnel-chart', () => [
  demo('Checkout', card(headr('Checkout, last 30 days', '17%', `${dl('2.1 pts')}<span>of visitors buy</span>`), cx({ type: 'funnel', height: 250, data: [{ name: 'Visited', value: 12400 }, { name: 'Added to cart', value: 6210 }, { name: 'Started checkout', value: 3380 }, { name: 'Paid', value: 2140 }], label: 'Checkout funnel' })), { bg: 'tone-sky' }),
]);

/* ── Sparkline ── */
const ST = [['NIMBUS', 'Nimbus Cloud', '₹2,418.60', '1.8%', 1, [12, 14, 13, 17, 16, 21, 20, 25, 28]], ['TARAH', 'Tarah Motors', '₹912.35', '0.6%', 1, [10, 12, 11, 13, 15, 14, 17, 16, 18]], ['SUTRA', 'Sutra Textiles', '₹1,604.10', '2.3%', 0, [26, 24, 25, 21, 22, 18, 19, 15, 13]], ['ORBIT', 'Orbit Foods', '₹388.75', '3.1%', 1, [8, 9, 12, 11, 15, 18, 17, 22, 26]]];
rework('sparkline', () => [
  demo('Watchlist and stats', grid(`<div class="cx w2 cx-flush"><ul class="cx-wl">${ST.map((s, i) => `<li><i style="--k:var(--viz-${[1, 2, 6, 7][i]})">${s[1][0]}</i><span><b>${s[1]}</b><small>${s[0]}</small></span>${cx({ type: 'spark', data: s[5], color: s[4] ? 'var(--cx-up)' : 'var(--cx-down)', height: 38, label: s[1] + ', last 9 days' })}<strong>${s[2]}${dl(s[3], s[4])}</strong></li>`).join('')}</ul></div>`,
    `<div class="cx-stack"><div class="cx cx-mini"><small>Orders</small><b>1,284</b>${cx({ type: 'spark', bars: 1, height: 56, data: [40, 62, 38, 71, 58, 84, 96], label: 'Orders this week' })}</div><div class="cx cx-mini cx-ink"><small>Active now</small><b>3,906</b>${cx({ type: 'spark', height: 56, color: '#ffffff', data: [12, 18, 15, 24, 22, 31, 29, 38], label: 'Active people, rising' })}</div></div>`), { bg: 'tone-sky' }),
]);

/* ── Treemap ── */
rework('treemap', () => [
  demo('Where it went', card(headr('December spending', '₹75,500', `${dl('4.2%', 0)}<span>less than November</span>`), cx({ type: 'tree', format: IN, height: 380, data: [['Rent', 28000, 'Home01'], ['Food', 14400, 'Restaurant01'], ['Travel', 11200, 'Airplane01'], ['Bills', 8600, 'Invoice01'], ['Fun', 6200, 'Ticket01'], ['Health', 4300, 'Heart'], ['Other', 2800, 'MoreHorizontal']].map(t => ({ name: t[0], value: t[1], icon: I(t[2], 18) })), label: 'Spending by category' })), { bg: 'tone-sky' }),
]);

/* ── Waterfall ── */
rework('waterfall-chart', () => [
  demo('Cash this month', card(headr('Cash at month end', '₹96k', `${dl('₹34k')}<span>since 1 December</span>`, key([{ n: 'Balance' }, { n: 'In', c: 'var(--cx-up)' }, { n: 'Out', c: 'var(--cx-down)' }])), cx({ type: 'waterfall', height: 330, format: { pre: '₹', suf: 'k' }, data: [{ name: 'Start', value: 62, total: 1 }, { name: 'Sales', value: 58 }, { name: 'Grants', short: 'Aid', value: 18 }, { name: 'Refunds', short: 'Back', value: -12 }, { name: 'Salaries', short: 'Pay', value: -22 }, { name: 'Fees', value: -8 }, { name: 'End', value: 96, total: 1 }], label: 'Cash from 62 to 96 thousand rupees' })), { bg: 'tone-sky' }),
]);

/* ── Candlestick ── */
const candles = (() => { let p = 2180, out = []; for (let i = 0; i < 46; i++) { const o = p, c = +(o + Math.sin(i * .8) * 22 + Math.sin(i * 2.3 + 1) * 17 + 5.1).toFixed(1), a = 9 + (i * 7 % 13), b = 8 + (i * 5 % 14), d = new Date(2026, 9, 20 + Math.round(i * 1.45)); out.push({ t: dm(d), o: +o.toFixed(1), c, h: +(Math.max(o, c) + a).toFixed(1), l: +(Math.min(o, c) - b).toFixed(1), v: 40 + (i * 37 % 60) + Math.abs(c - o) * 1.4 }); p = c; } return out; })();
const lastC = candles[candles.length - 1].c.toLocaleString('en-IN', { minimumFractionDigits: 1 });
rework('candlestick', () => [
  demo('Daily price', card(`<header class="cx-h"><div class="cx-co"><i>N</i><div><small>Nimbus Cloud, sample data</small><b data-cx-v>₹${lastC}</b><p>${dl('1.8%')}<span data-cx-l>Last close</span></p></div></div><div class="cx-ohlc" data-cx-ohlc></div></header>`, cx({ type: 'candle', height: 400, format: { pre: '₹', dec: 1 }, data: candles, label: 'Daily candlesticks, price rising' })), { bg: 'tone-sky' }),
]);

/* ── Gauge and rings ── */
const RG = [{ name: 'Move', value: 412, max: 500, color: 4 }, { name: 'Exercise', value: 26, max: 30, color: 2 }, { name: 'Stand', value: 9, max: 12, color: 7 }];
rework('gauge', () => [
  demo('Score, limit and temperature', grid(card(headr('Credit score', ''), `<div class="cx-mid">${cx({ type: 'gauge', size: 270, value: 782, min: 300, max: 900, text: '782', sub: 'Excellent', from: 'var(--viz-3)', color: 'var(--cx-up)', label: 'Credit score' })}<p>${dl('14 pts')}<span>since October</span></p></div>`),
    card(headr('Storage', ''), `<div class="cx-mid">${cx({ type: 'gauge', arc: 1, size: 270, value: 68, text: '68%', sub: '6.8 of 10 GB', label: 'Storage used' })}<p><span>3.2 GB free</span></p></div>`),
    card(headr('Living room', ''), `<div class="cx-mid">${cx({ type: 'gauge', size: 270, value: 22.5, min: 14, max: 30, text: '22.5°', sub: 'Heating to 24°', color: 6, from: 'var(--viz-3)', label: 'Temperature' })}<p><span>Warm by 6:40 PM</span></p></div>`)), { bg: 'tone-sky' }),
  sec('Activity rings', 'Three goals at most, each with its number beside it.', demo('Rings', card(headr('Today', ''), `<div class="cx-side">${cx({ type: 'rings', size: 240, data: RG, label: 'Move 82%, exercise 87%, stand 75%' })}<ul class="cx-goals">${RG.map((g, i) => `<li><i style="--k:var(--viz-${g.color})">${I(['Fire', 'Activity01', 'User'][i], 18)}</i><span><small>${g.name}</small><b>${g.value}<em>/${g.max} ${['kcal', 'min', 'hours'][i]}</em></b></span></li>`).join('')}</ul></div>`), { bg: 'tone-mint' })),
]);
rework('progress-circle', () => [
  demo('In use', grid(card(headr('Your course', ''), `<div class="cx-mid">${cx({ type: 'rings', size: 190, width: 16, center: '65%', sub: '13 of 20 lessons', data: [{ name: 'Lessons', value: 65, max: 100 }], label: '65% complete' })}<button class="btn primary block">Continue</button></div>`),
    card(headr('Uploads', ''), `<ul class="cx-ups">${[['Brand film.mp4', '248 MB', 72, 1, '72%'], ['Cover.psd', '84 MB', 100, 'var(--success-default)', 'Done'], ['Sound.wav', '31 MB', 18, 1, '18%'], ['Notes.pdf', '2 MB', 46, 'var(--error-default)', 'Failed']].map(u => `<li><span class="ring" style="--v:${u[2]};--s:44px;--w:4px;--c:${u[3] === 1 ? 'var(--primary-default)' : u[3]}"><span>${u[2] === 100 ? I('Tick02', 18) : u[4] === 'Failed' ? I('Cancel01', 16) : u[2]}</span></span><span><b>${u[0]}</b><small>${u[1]}</small></span><em>${u[4]}</em></li>`).join('')}</ul>`),
    card(headr('Focus', ''), `<div class="cx-mid">${cx({ type: 'rings', size: 190, width: 16, center: '18:24', sub: 'left', data: [{ name: 'Focus', value: 27, max: 100, color: 6 }], label: 'Focus timer, 18 minutes left' })}<div class="cx-btns"><button class="btn icon outline round lg" aria-label="Stop">${I('Cancel01', 20)}</button><button class="btn icon primary round lg" aria-label="Pause">${I('Pause', 20)}</button></div></div>`)), { bg: 'tone-sky' }),
  sec('Sizes and states', '', demo('Rings', `<div class="row center" style="gap:28px">${[[25, 48, '', '25%'], [65, 64, '', '65%'], [100, 64, 'var(--success-default)', I('Tick02', 24)], [92, 80, 'var(--warning-default)', '92%'], [40, 64, 'var(--error-default)', '40%']].map(r => `<span class="ring" style="--v:${r[0]};--s:${r[1]}px;${r[2] ? `--c:${r[2]}` : ''}"><span>${r[3]}</span></span>`).join('')}<span class="ring ind" style="--s:48px" role="progressbar" aria-label="Loading"></span></div>`, { bg: 'tone-sand' })),
]);

/* ── Statistic ── */
const kpi = (l, v, d, up, c, ic, x = '') => `<div class="cx cx-kpi ${x}" data-cx-card><header><i>${I(ic, 18)}</i><small>${l}</small></header><b>${v}</b><p>${dl(d, up)}<span>vs last month</span></p>${c}</div>`;
rework('statistic', () => [
  demo('Row of stats', `<div class="cx-grid four">${kpi('Revenue', '₹8.42L', '12.4%', 1, cx({ type: 'spark', height: 52, data: [12, 15, 14, 19, 18, 24, 27], label: 'Revenue, rising', color: '#ffffff' }), 'Wallet01', 'cx-ink')}${kpi('Orders', '1,284', '8.1%', 1, cx({ type: 'spark', bars: 1, height: 52, data: [44, 58, 40, 72, 66, 81, 95], label: 'Orders by day' }), 'ShoppingBag01')}${kpi('New people', '392', '4.6%', 1, cx({ type: 'spark', height: 52, data: [10, 12, 15, 13, 17, 19, 22], color: 2, label: 'New people, rising' }), 'UserGroup')}${kpi('Refund rate', '2.6%', '0.4 pts', 0, cx({ type: 'spark', height: 52, data: [24, 22, 23, 19, 18, 17, 15], color: 6, label: 'Refund rate, falling' }), 'Invoice01')}</div>`, { bg: 'tone-sky' }),
  sec('Countdown', 'For launches, sales and one-time codes.', demo('Until the sale', `<div class="cx cx-cd"><small>Winter sale opens in</small><div data-cdown="187199">${[['02', 'days'], ['04', 'hours'], ['59', 'min'], ['59', 'sec']].map(c => `<span><b>${c[0]}</b><small>${c[1]}</small></span>`).join('<i>:</i>')}</div><button class="btn primary lg">${I('Notification01', 18)}Remind me</button></div>`, { bg: 'tone-sand' })),
  sec('Loading and empty', 'Keep the card and its label. Only the number waits.', demo('Before there is data', `<div class="cx-grid"><div class="cx cx-kpi"><header><i>${I('Wallet01', 18)}</i><small>Revenue</small></header><span class="sk" style="height:34px;width:60%"></span><span class="sk" style="height:14px;width:42%"></span></div><div class="cx cx-kpi"><header><i>${I('ShoppingBag01', 18)}</i><small>Orders</small></header><b>0</b><p><span>No orders yet today</span></p></div><div class="cx cx-kpi"><header><i>${I('Invoice01', 18)}</i><small>Refund rate</small></header><b>–</b><p><span>Needs 7 days of data</span></p></div></div>`, { bg: 'tone-mint' })),
]);

/* ── Portfolio ── */
const pf = (n, a, b, amp, s, step = 1) => ({ labels: days((n - 1) * step + 1, dm).filter((_, i) => i % step === 0), series: [{ name: 'Value', data: walk(n, a, b, amp, s) }] });
rework('portfolio', () => [
  demo('Overview', grid(card(headr('Current value', '₹4,82,360', `<span data-cx-d>${dl('15.4%')}</span>${cap('in a year')}`, seg), cx({ type: 'line', zero: false, y: false, live: 1, height: 250, format: IN, label: 'Portfolio value, rising', range: '1Y', ranges: { '1M': { ...pf(30, 466000, 482360, 2600, 2), value: '₹4,82,360', delta: dl('3.5%'), caption: 'this month' }, '6M': { ...pf(26, 441000, 482360, 5200, 5, 7), value: '₹4,82,360', delta: dl('9.4%'), caption: 'in six months' }, '1Y': { ...pf(40, 418000, 482360, 6400, 1, 9), value: '₹4,82,360', delta: dl('15.4%'), caption: 'in a year' } } }), 'w2'),
    card(headr('Split', ''), `<div class="cx-mid">${cx({ type: 'donut', size: 210, center: '3', sub: 'holdings', format: PC, data: [{ name: 'Index fund', value: 44 }, { name: 'Gold', value: 31, color: 3 }, { name: 'Tech basket', value: 25, color: 2 }], label: 'Portfolio split' })}</div>${key([{ n: 'Index fund', v: '44%', i: 0 }, { n: 'Gold', v: '31%', i: 1, c: 'var(--viz-3)' }, { n: 'Tech basket', v: '25%', i: 2, c: 'var(--viz-2)' }], 'rows')}`)), { bg: 'tone-sky' }),
  sec('Holdings', 'Name, what it is worth, how it moved. Nothing that sounds like advice.', demo('Holdings', `<div class="cx cx-flush"><ul class="cx-wl">${[['Index fund', '182.4 units', '₹2,10,400', '12.4%', 1, [12, 14, 13, 17, 19, 22, 25]], ['Gold', '18.5 g', '₹1,48,200', '6.1%', 1, [14, 15, 14, 16, 18, 17, 20]], ['Tech basket', '96 units', '₹1,23,760', '2.3%', 0, [22, 23, 20, 21, 18, 17, 16]]].map((s, i) => `<li><i style="--k:var(--viz-${[1, 3, 2][i]})">${s[0][0]}</i><span><b>${s[0]}</b><small>${s[1]}</small></span>${cx({ type: 'spark', data: s[5], color: s[4] ? 'var(--cx-up)' : 'var(--cx-down)', height: 38, label: s[0] + ' trend' })}<strong>${s[2]}${dl(s[3], s[4])}</strong></li>`).join('')}</ul></div>`, { bg: 'tone-mint' })),
]);
/* The countdown really counts */
setInterval(() => document.querySelectorAll('[data-cdown]').forEach(d => { const t = d.dataset.cdown = Math.max(0, d.dataset.cdown - 1), v = [t / 86400, t / 3600 % 24, t / 60 % 60, t % 60]; d.querySelectorAll('b').forEach((b, i) => { const x = String(Math.floor(v[i])).padStart(2, '0'); if (b.textContent !== x) b.textContent = x; }); }), 1000);
window.CXK = { cx, dl, headr, card, key, grid, cap, seg, walk };
}
