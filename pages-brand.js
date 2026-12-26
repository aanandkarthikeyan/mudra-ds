/* Brand: the Mudra logo and app icons */
const MARKS = {
  bindu: `<path d="M7 25V13a4.5 4.5 0 0 1 9 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M16 13a4.5 4.5 0 0 1 9 0v12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="23.4" r="2.6" fill="currentColor"/>`,
};
/* The wordmark and मुद्रा as outlines, so a download opens anywhere without fonts */
const WORD = 'M41.2 27V5.2H47.1L51.2 16.4Q51.5 17.1 51.7 18.1Q52 19 52.3 20.2Q52.6 21.3 52.8 22.4Q53.1 23.5 53.3 24.3H52.5Q52.6 23.5 52.9 22.5Q53.2 21.4 53.4 20.2Q53.7 19.1 54 18.1Q54.3 17.1 54.5 16.4L58.6 5.2H64.5V27H60.6V16Q60.6 15.3 60.6 14.3Q60.6 13.3 60.6 12.1Q60.7 11 60.7 9.8Q60.7 8.7 60.7 7.6H61Q60.7 8.8 60.4 10Q60 11.2 59.7 12.3Q59.3 13.5 59 14.4Q58.7 15.4 58.5 16L54.5 27H51.2L47.1 16Q46.9 15.4 46.6 14.4Q46.3 13.5 45.9 12.4Q45.6 11.3 45.2 10Q44.9 8.8 44.6 7.6H44.9Q44.9 8.6 44.9 9.8Q44.9 10.9 45 12.1Q45 13.2 45 14.2Q45 15.3 45 16V27Z M73.4 27.2Q71.7 27.2 70.5 26.5Q69.2 25.8 68.5 24.4Q67.8 23 67.8 21V10.6H71.6V20.5Q71.6 22.1 72.5 23Q73.3 24 74.8 24Q75.8 24 76.6 23.5Q77.4 23.1 77.8 22.2Q78.3 21.4 78.3 20.2V10.6H82.1V27H78.5L78.5 23H78.7Q78.1 25.1 76.7 26.2Q75.4 27.2 73.4 27.2Z M91.3 27.3Q89.4 27.3 87.8 26.3Q86.3 25.3 85.4 23.4Q84.5 21.5 84.5 18.8Q84.5 16.1 85.4 14.2Q86.3 12.4 87.9 11.4Q89.4 10.4 91.3 10.4Q92.7 10.4 93.7 10.9Q94.6 11.4 95.2 12.1Q95.7 12.7 96 13.3H96.1V5.2H100V27H96.2V24.4H96Q95.7 25 95.1 25.7Q94.6 26.3 93.6 26.8Q92.7 27.3 91.3 27.3ZM92.3 24.2Q93.6 24.2 94.4 23.5Q95.3 22.8 95.8 21.6Q96.2 20.4 96.2 18.8Q96.2 17.2 95.8 16.1Q95.3 14.9 94.5 14.2Q93.6 13.6 92.3 13.6Q91 13.6 90.2 14.2Q89.3 14.9 88.9 16.1Q88.4 17.3 88.4 18.8Q88.4 20.3 88.9 21.6Q89.3 22.8 90.2 23.5Q91.1 24.2 92.3 24.2Z M103.1 27V10.6H106.8V13.4H106.9Q107.4 11.9 108.5 11.2Q109.6 10.4 111 10.4Q111.3 10.4 111.7 10.4Q112.1 10.5 112.4 10.5V14Q112.1 13.9 111.6 13.9Q111.1 13.8 110.6 13.8Q109.5 13.8 108.7 14.3Q107.8 14.7 107.4 15.5Q106.9 16.3 106.9 17.4V27Z M118.4 27.3Q116.8 27.3 115.6 26.8Q114.3 26.2 113.6 25.1Q112.9 24 112.9 22.4Q112.9 21 113.4 20.1Q113.9 19.2 114.8 18.7Q115.7 18.1 116.8 17.8Q117.9 17.6 119.1 17.4Q120.6 17.3 121.5 17.2Q122.4 17 122.8 16.8Q123.2 16.5 123.2 16V15.9Q123.2 15.1 122.9 14.5Q122.5 13.9 121.9 13.6Q121.3 13.3 120.3 13.3Q119.4 13.3 118.7 13.6Q118 13.9 117.5 14.4Q117.1 14.9 116.9 15.4L113.4 14.7Q113.9 13.2 114.9 12.3Q115.9 11.4 117.3 10.9Q118.7 10.4 120.3 10.4Q121.5 10.4 122.7 10.7Q123.8 11 124.8 11.6Q125.8 12.2 126.4 13.3Q127 14.4 127 16.1V27H123.3V24.7H123.2Q122.8 25.4 122.2 26Q121.6 26.6 120.6 27Q119.7 27.3 118.4 27.3ZM119.4 24.5Q120.6 24.5 121.4 24Q122.3 23.6 122.7 22.8Q123.2 22 123.2 21.1V19.2Q123 19.3 122.6 19.5Q122.1 19.6 121.6 19.7Q121 19.8 120.5 19.9Q120 20 119.6 20Q118.7 20.1 118.1 20.4Q117.4 20.6 117 21.1Q116.6 21.6 116.6 22.4Q116.6 23.1 117 23.5Q117.3 24 117.9 24.3Q118.6 24.5 119.4 24.5Z';
const WORD_SA = 'M148.7 15.2V26H146.7V21.2H142.5V21.8Q142.5 22.5 142.2 22.8Q141.9 23.2 141.4 23.2Q141 23.2 140.6 22.9Q140.1 22.6 139.7 22.2Q139.3 21.8 139.1 21.4Q138.9 20.9 138.9 20.5Q138.9 20.1 139.1 19.8Q139.4 19.5 140.2 19.5H140.6V15.2H138.1V13.6H150.7V15.2ZM146.7 15.2H142.5V19.5H146.7Z M147 31.4Q145.8 31.4 144.8 31Q143.8 30.6 142.8 29.9Q141.9 29.2 141.1 28.2L142.4 27Q143.2 28 143.9 28.6Q144.7 29.2 145.4 29.5Q146.1 29.7 146.9 29.7Q147.9 29.7 148.4 29.4Q148.9 29 148.9 28.4Q148.9 27.9 148.6 27.5Q148.3 27.2 147.6 27.2Q147.1 27.2 146.6 27.4Q146.1 27.7 145.7 28.1L144.8 26.8Q145.3 26.2 146 26Q146.7 25.7 147.7 25.7Q149.1 25.7 149.9 26.5Q150.7 27.3 150.7 28.5Q150.7 29.8 149.7 30.6Q148.8 31.4 147 31.4Z M151.2 25.7 156.9 23.3 158.3 24.1 152.1 27.3ZM158.7 27.3Q158.2 26.5 157.9 25.6Q157.6 24.7 157.4 24.1L157.1 23.3Q157 23 156.9 22.7Q156.9 22.4 156.9 22.1Q156.9 21.5 157.3 21.1Q157.7 20.8 158.4 20.8Q159.2 20.8 159.7 21.3Q160.2 21.8 160.2 22.4Q160.2 23 159.8 23.4Q159.5 23.9 158.8 24.2L158.4 24.3Q157.9 24.4 157.4 24.5Q157 24.6 156.3 24.6Q155.4 24.6 154.5 24.4Q153.6 24.2 152.9 23.7Q152.2 23.2 151.8 22.4Q151.4 21.7 151.4 20.6Q151.4 18.7 152.6 17.8Q153.9 16.9 156.4 16.9H157.7L157.4 17.6V15.2H150.4V13.6H161.4V15.2H159.3V18.5H156.7Q155 18.5 154.2 19Q153.3 19.6 153.3 20.7Q153.3 21.7 154.1 22.3Q155 22.9 156.3 22.9Q156.7 22.9 157.1 22.9Q157.5 22.8 157.9 22.6L159 23.7Q159.3 24.4 159.6 25.1Q159.9 25.7 160.4 26.6Z M164.9 15.2V26H162.9V15.2H161.2V13.6H166.9V15.2Z';
const LOGO_PICK = 'bindu';
const MARK = (s = 24, cls = '') => `<svg class="mk ${cls}" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${MARKS[LOGO_PICK]}</svg>`;
const APPICON = (s, shape = 'ios', tone = 'blue') => `<span class="appic ${shape} ${tone}" style="--z:${s}px">${MARK(Math.round(s * .6))}</span>`;

/* The logo as a file: the mark alone, with the name, or with मुद्रा */
const LOGO_KINDS = { mark: ['Mark', 32, 32], word: ['Name', 132, 36], sa: ['With मुद्रा', 170, 36] };
const logoSvg = (kind, c, sub = c) => {
  const [, w, h] = LOGO_KINDS[kind], m = MARKS.bindu.replace(/currentColor/g, c);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${kind === 'mark' ? m : `<g transform="translate(0 2)">${m}</g><path d="${WORD}" fill="${c}"/>${kind === 'sa' ? `<path d="${WORD_SA}" fill="${sub}"/>` : ''}`}</svg>`;
};
const saveAs = (href, name) => { const a = document.createElement('a'); a.href = href; a.download = name; a.click(); };
const logoFile = (kind, c, how, name) => {
  const svg = logoSvg(kind, c, kind === 'sa' && c === '#11141C' ? '#5B6475' : c);
  if (how === 'copy') return navigator.clipboard?.writeText(svg);
  if (how === 'svg') return saveAs(URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), name + '.svg');
  const [, w, h] = LOGO_KINDS[kind], img = new Image(), k = 1600 / w;
  const cb = how === 'cpng', out = new Promise(ok => { img.onload = () => { const cv = document.createElement('canvas'); cv.width = 1600; cv.height = Math.round(h * k); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); cb ? cv.toBlob(ok) : saveAs(cv.toDataURL('image/png'), name + '.png'); }; });
  if (cb) navigator.clipboard?.write([new ClipboardItem({ 'image/png': out })]).catch(() => { });
  img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${w * k}" height="${h * k}" `));
};
const GLOW = 'radial-gradient(90% 120% at 88% 0%,#93C5FD 0,#3B82F600 58%),radial-gradient(80% 90% at 100% 100%,#0B1437 0,#0B143700 72%),linear-gradient(120deg,#2563EB,#1E3A9E)', NIGHT = 'radial-gradient(70% 110% at 12% 100%,#2563EB 0,#2563EB00 70%),linear-gradient(200deg,#11141C,#0B1437)';
const GROUNDS = { white: ['White', '#FFFFFF', '#11141C'], ink: ['Ink', '#11141C', '#FFFFFF'], blue: ['Blue', '#2563EB', '#FFFFFF'], glow: ['Glow', GLOW, '#FFFFFF'] };
const FILES = [['copy', 'Copy01', 'Copy SVG'], ['cpng', 'Copy01', 'Copy PNG'], ['svg', 'Download01', 'Save SVG'], ['png', 'Download01', 'Save PNG']];
const fileRow = () => `<div class="bm-files">${FILES.map(b => `<button data-lgf="${b[0]}">${I(b[1], 16)}<span>${b[2]}</span></button>`).join('')}</div>`;
const inkOf = (kind, g) => logoSvg(kind, GROUNDS[g][2], kind === 'sa' ? { white: '#5B6475', ink: '#B4BCCB' }[g] || GROUNDS[g][2] : GROUNDS[g][2]);
const sheet = (kind, g = 'white') => `<article class="bm-sheet" data-lgs data-kind="${kind}" data-ground="${g}"><div class="bm-stage"><i style="background:${GROUNDS[g][1]}"></i>${inkOf(kind, g)}</div><div class="seg-mini" role="group" aria-label="Background">${Object.entries(GROUNDS).map(([k, v]) => `<button data-lgg="${k}" class="${k === g ? 'on' : ''}">${v[0]}</button>`).join('')}</div>${fileRow()}</article>`;
const PLAY = { kind: 'sa', ink: 'auto', bg: 3, size: 56, pic: null };
/* A ground is what it looks like, and the one colour that stands for it when contrast is checked */
const INKS = ['auto', '#2563EB', '#11141C', '#FFFFFF'], BGS = [['#FFFFFF', '#FFFFFF'], ['#F2F4F7', '#F2F4F7'], ['#DBE8FE', '#DBE8FE'], ['#2563EB', '#2563EB'], ['#122B7A', '#122B7A'], ['#11141C', '#11141C'], [GLOW, '#2C5FDB'], [NIGHT, '#12204F']];
const lin = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
const pairOk = (a, b) => { const [x, y] = [lin(a), lin(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const FRAMES = [['0.2', 'Guides'], ['0.42', 'Outline'], ['0.6', 'Points'], ['0.76', 'Fill'], ['1', 'Bindu lands']];
const WRONG = [['Stretch it', 'transform:scaleX(1.5)'], ['Tilt it', 'transform:rotate(-18deg)'], ['Fade it into the ground', 'color:#D6DAE2'], ['Add a shadow', 'filter:drop-shadow(0 8px 6px rgb(0 0 0/.45))'], ['Use another colour', 'color:#D97706'], ['Crowd it', '']];

(() => {
  const ios = [['App Store', 1024, 'Marketing'], ['iPhone home', 180, '60pt @3x'], ['iPhone home', 120, '60pt @2x'], ['iPad Pro home', 167, '83.5pt @2x'], ['iPad home', 152, '76pt @2x'], ['Spotlight', 120, '40pt @3x'], ['Spotlight', 80, '40pt @2x'], ['Settings', 87, '29pt @3x'], ['Settings', 58, '29pt @2x'], ['Notification', 60, '20pt @3x'], ['Notification', 40, '20pt @2x']];
  const android = [['Play Store', 512, 'Listing icon'], ['Adaptive layer', 432, '108dp @xxxhdpi, foreground and background'], ['Launcher xxxhdpi', 192, '48dp @4x'], ['Launcher xxhdpi', 144, '48dp @3x'], ['Launcher xhdpi', 96, '48dp @2x'], ['Launcher hdpi', 72, '48dp @1.5x'], ['Launcher mdpi', 48, '48dp @1x'], ['Notification', 96, '24dp @4x, white on clear']];
  const web = [['favicon.svg', 'any', 'Scales to every size'], ['favicon.ico', 32, '16 and 32 inside'], ['apple-touch-icon.png', 180, 'iOS home screen bookmark'], ['icon-192.png', 192, 'PWA manifest'], ['icon-512.png', 512, 'PWA manifest and splash'], ['maskable-512.png', 512, 'PWA, art inside the 80% safe circle']];
  const tbl = (rows, unit) => `<div class="tbl-wrap"><table class="doc"><thead><tr><th>Use</th><th>Size</th><th>Notes</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td><code>${r[1] === 'any' ? 'vector' : r[1] + '&nbsp;×&nbsp;' + r[1] + (unit || '&nbsp;px')}</code></td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`;
  const svgCode = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\n  ${MARKS[LOGO_PICK].replace(/currentColor/g, '#11141C')}\n</svg>`;

  const p = {
    id: 'logo', title: 'Logo & app icon', keys: 'brand logo mark app icon ios android favicon store', intro: 'Mudra means a gesture of the hand, and in Sanskrit the bindu is the point every form grows from. The mark is a lowercase m whose middle stroke has become that point: two fingertips meeting.',
    body: () => [
      film(),
      sec('Construction', 'Two arches, one stroke width and one point. Turn the layers on to see how it is measured.', `<div class="bm-build" data-lgbuild>${drawnMark('', { grid: 1, space: 1 })}<div class="bm-tog" role="group" aria-label="Show">${[['geo', 'Geometry'], ['grid', 'Grid'], ['space', 'Clear space']].map((t, i) => `<button class="chip ${i ? '' : 'sel'}" data-lgt="${t[0]}" aria-pressed="${!i}">${t[1]}</button>`).join('')}</div></div>`),
      sec('Motion', 'The mark draws itself in 3.2 seconds. The bindu always lands last.', `<div class="bm-move" data-lgmove>${drawnMark('', { style: '--t:0' })}<button class="btn sm bm-re" data-lgplay>${I('Refresh', 16)}Replay</button><div class="bm-line"><output>0.0 s</output><input type="range" min="0" max="1000" value="0" aria-label="Position in the animation"></div></div><div class="cards bm-thumbs">${FRAMES.map(f => `<button data-lgat="${f[0]}">${drawnMark('', { style: `--t:${f[0]}` })}<span>${f[1]}<small>${(f[0] * 3.2).toFixed(1)} s</small></span></button>`).join('')}</div>`),
      sec('Logos', 'Change the background, then copy or download the version that goes on it. The letters are outlines, so no font is needed.', `<div class="cards bm-two">${sheet('sa')}${sheet('word', 'ink')}${sheet('mark', 'blue')}</div>`),
      sec('Playground', 'Try it on any colour, or drop in your own picture.', `<div class="cards bm-play" data-lgpl><div class="bm-stage"></div><div class="bm-ctl"><div><b>Background</b><div class="bm-sw" role="group" aria-label="Background">${BGS.map((c, i) => `<button data-plb="${i}" class="${i === PLAY.bg ? 'on' : ''}" style="background:${c[0]}" aria-label="Background ${i + 1}"></button>`).join('')}</div><label class="bm-drop"><input type="file" accept="image/*" data-plp>${I('Image01', 18)}<span>Use your own picture</span></label></div><div><b>Logo</b><div class="seg" role="group" aria-label="Version">${Object.entries(LOGO_KINDS).map(([k, v]) => `<button data-plk="${k}" class="${k === PLAY.kind ? 'on' : ''}">${v[0]}</button>`).join('')}</div></div><div><b>Colour</b><div class="seg" role="group" aria-label="Logo colour">${INKS.map((c, i) => `<button data-pli="${c}" class="${c === PLAY.ink ? 'on' : ''}">${['Auto', 'Blue', 'Ink', 'White'][i]}</button>`).join('')}</div></div><label><b>Size</b><div class="slider"><input type="range" min="16" max="86" value="${PLAY.size}" data-pls style="--p:${(PLAY.size - 16) / .7}%" aria-label="Size"></div></label><p class="bm-say" role="status"></p>${fileRow()}</div></div>`),
      sec('Colour versions', 'Ink on light, white on dark, blue for the app icon.', `<div class="cards bm-ways">${[['#FFFFFF', '#11141C', 'Ink on white'], ['#11141C', '#FFFFFF', 'White on ink'], ['#2563EB', '#FFFFFF', 'White on blue'], ['#FFFFFF', '#2563EB', 'Blue on white'], ['#122B7A', '#93C5FD', 'Sky on navy'], ['#DBE8FE', '#1D4ED8', 'Blue on mist']].map(w => `<figure style="background:${w[0]};color:${w[1]}">${MARK(84)}<figcaption>${w[2]}</figcaption></figure>`).join('')}</div>`),
      sec('Clear space and minimum size', 'Keep one bindu of space on every side. Below 16px, use the mark alone.', `<div class="cards bm-half"><div class="bm-box">${drawnMark('only-space', { space: 1 })}</div><div class="bm-box bm-sizes">${[64, 48, 32, 24, 16].map(z => `<figure>${MARK(z)}<figcaption>${z}px</figcaption></figure>`).join('')}</div></div>`),
      sec('In use', 'On a phone, a card, a poster and a tab.', `<div class="cards bm-use"><figure class="u-poster">${MARK(560)}<figcaption>${logoSvg('word', '#FFFFFF')}<span>Small, exact and easy to repeat</span></figcaption></figure><figure class="u-splash">${MARK(96)}<span>${logoSvg('word', '#FFFFFF').replace('viewBox="0 0 132 36"', 'viewBox="40 0 92 36"')}</span></figure><figure class="u-home"><div>${[...Array(5)].map(() => '<i></i>').join('')}${APPICON(76, 'ios')}${[...Array(2)].map(() => '<i></i>').join('')}</div></figure><figure class="u-card"><div class="back">${MARK(64)}</div><div class="front">${logoSvg('sa', '#11141C', '#5B6475')}<small>AK<br>Product designer</small></div></figure><figure class="u-tab"><div><span>${APPICON(26, 'ios')}</span><b>Mudra</b>${I('Cancel01', 16)}</div></figure></div>`),
      sec('Please don’t', '', `<div class="cards bm-no">${WRONG.map((w, i) => `<figure><div>${i === 5 ? `<span class="crowd">Sale ${MARK(56)} today</span>` : `<span style="${w[1]}">${MARK(72)}</span>`}</div><figcaption>${I('CancelCircle', 18)}${w[0]}</figcaption></figure>`).join('')}</div>`),
      sec('iOS app icon', 'Supply one 1024 × 1024 square with no transparency and no rounded corners; iOS applies the mask. The sizes below are what Xcode generates from it.', demo('iOS sizes, actual pixels', `<div class="row" style="gap:16px;align-items:flex-end;flex-wrap:wrap;justify-content:center">${[180, 120, 87, 80, 60, 58, 40].map(s => `<div class="col" style="align-items:center;gap:6px">${APPICON(s / 2, 'ios')}<small style="color:var(--text-tertiary);font-size:11.5px">${s}</small></div>`).join('')}</div>`) + tbl(ios)),
      sec('Android app icon', 'Adaptive icons have a 108dp foreground and background. Keep the mark inside the central 66dp safe zone; the launcher can crop to a circle, squircle or rounded square.', demo('Android masks', `<div class="row center" style="gap:22px;flex-wrap:wrap">${['circle', 'squircle', 'rsq'].map(s => `<div class="col" style="align-items:center;gap:8px">${APPICON(88, s)}<small style="color:var(--text-tertiary);font-size:12px">${s === 'rsq' ? 'Rounded square' : s[0].toUpperCase() + s.slice(1)}</small></div>`).join('')}<div class="col" style="align-items:center;gap:8px"><span class="safe">${APPICON(88, 'sq')}</span><small style="color:var(--text-tertiary);font-size:12px">66dp safe zone</small></div></div>`) + tbl(android)),
      sec('Web and favicon', '', demo('Browser tab', `<div class="tabmock"><span>${MARK(16)}</span>Mudra · Button<span class="x">${I('Cancel01', 12)}</span></div>`) + tbl(web)),
      sec('Download', 'Everything in one zip, or pick a single file. SVGs have the type outlined, so they open anywhere without fonts.', `<div class="dl-grid">${[['https://aanandkarthikeyan.github.io/mudra-ds/brand/mudra-brand-kit.zip', 'Full brand kit', 'All SVGs and PNG app icons, zip'], ['brand/mudra-mark.svg', 'Mark, ink', 'SVG'], ['brand/mudra-mark-white.svg', 'Mark, white', 'SVG'], ['brand/mudra-lockup.svg', 'Lockup', 'SVG'], ['brand/mudra-lockup-sanskrit.svg', 'Lockup with मुद्रा', 'SVG'], ['brand/mudra-lockup-sanskrit-white.svg', 'Lockup with मुद्रा, white', 'SVG'], ['brand/mudra-app-icon-ios-1024.svg', 'iOS app icon master', '1024 SVG, square'], ['brand/png/mudra-ios-1024.png', 'App Store icon', '1024 PNG'], ['brand/png/mudra-android-512.png', 'Play Store icon', '512 PNG'], ['brand/mudra-android-foreground-432.svg', 'Android adaptive foreground', '432 SVG'], ['brand/favicon.svg', 'Favicon', 'SVG']].map(d => `<a class="dl" href="${d[0]}" download>${I('Download01', 18)}<span><b>${d[1]}</b><small>${d[2]}</small></span></a>`).join('')}</div>`),
      sec('SVG source', 'The mark on a 32 × 32 grid. In this site it uses currentColor, so it follows the theme.', codeBlock(svgCode, 'SVG')),
    ],
    after: m => {
      const build = m.querySelector('[data-lgbuild]'), move = m.querySelector('[data-lgmove]'), art = move.querySelector('.dm'), bar = move.querySelector('input'), thumbs = [...m.querySelectorAll('[data-lgat]')];
      build.dataset.show = 'geo';
      let run = 0; const clock = move.querySelector('output');
      const at = t => { art.style.setProperty('--t', t); clock.textContent = (t * 3.2).toFixed(1) + ' s'; bar.value = t * 1000; bar.style.setProperty('--p', t * 100 + '%'); const on = thumbs.findLast(b => t >= +b.dataset.lgat - .02) || thumbs[0]; thumbs.forEach(b => b.toggleAttribute('data-on', b === on)); };
      const play = () => { cancelAnimationFrame(run); const t0 = performance.now(), step = n => { const t = Math.max(0, Math.min(1, (n - t0) / 3200)); at(t); if (t < 1 && move.isConnected) run = requestAnimationFrame(step); }; run = requestAnimationFrame(step); };
      if (isReduced()) at(1); else { at(0); const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: .55 }); io.observe(move); }
      bar.addEventListener('input', () => { cancelAnimationFrame(run); at(bar.value / 1000); });
      const pl = m.querySelector('[data-lgpl]');
      const tone = () => PLAY.pic ? PLAY.pic.tone : BGS[PLAY.bg][1], ink = () => PLAY.ink === 'auto' ? (pairOk('#FFFFFF', tone()) >= 3 ? '#FFFFFF' : '#2563EB') : PLAY.ink;
      const paint = () => {
        const st = pl.querySelector('.bm-stage'), c = ink(), ok = pairOk(c, tone()) >= 3;
        st.style.background = PLAY.pic ? `center/cover url(${PLAY.pic.url})` : BGS[PLAY.bg][0]; st.innerHTML = logoSvg(PLAY.kind, c); st.firstChild.style.width = PLAY.size * (PLAY.kind === 'mark' ? .4 : 1) + '%';
        const say = pl.querySelector('.bm-say'); say.className = 'bm-say ' + (ok ? 'ok' : 'no'); say.innerHTML = I(ok ? 'CheckmarkCircle02' : 'Alert02', 17) + (ok ? 'Easy to see here' : 'Hard to see here. Try Auto.');
      };
      /* A picture stays on this device: it is only read to find out how light it is behind the logo */
      const usePic = f => {
        if (!f?.type.startsWith('image/')) return; const url = URL.createObjectURL(f), im = new Image();
        im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 12; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 12, 12); const d = x.getImageData(3, 4, 6, 4).data, a = [0, 0, 0]; d.forEach((v, i) => { if (i % 4 < 3) a[i % 4] += v / (d.length / 4); }); if (PLAY.pic) URL.revokeObjectURL(PLAY.pic.url); PLAY.pic = { url, tone: '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('') }; pl.querySelectorAll('[data-plb]').forEach(b => b.classList.remove('on')); paint(); };
        im.src = url;
      };
      pl.querySelector('[data-plp]').addEventListener('change', e => usePic(e.target.files[0]));
      pl.addEventListener('dragover', e => e.preventDefault()); pl.addEventListener('drop', e => { e.preventDefault(); usePic(e.dataTransfer.files[0]); });
      paint();
      pl.querySelector('[data-pls]').addEventListener('input', e => { PLAY.size = +e.target.value; e.target.style.setProperty('--p', (PLAY.size - 16) / .7 + '%'); paint(); });
      m.onclick = e => {
        const b = e.target.closest('button'); if (!b) return; const d = b.dataset, pick = () => b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        if (d.lgt) { b.classList.toggle('sel'); b.setAttribute('aria-pressed', b.classList.contains('sel')); build.dataset.show = [...build.querySelectorAll('.sel')].map(x => x.dataset.lgt).join(' '); }
        if ('lgplay' in d) play();
        if (d.lgat) { cancelAnimationFrame(run); at(+d.lgat); }
        if (d.lgg) {
          /* The new ground opens from the button you pressed */
          pick(); const c = b.closest('[data-lgs]'), st = c.querySelector('.bm-stage'), g = GROUNDS[d.lgg], r = st.getBoundingClientRect(), q = b.getBoundingClientRect(), i = document.createElement('i'), xy = `${q.left + q.width / 2 - r.left}px ${q.top + q.height / 2 - r.top}px`;
          c.dataset.ground = d.lgg; i.style.background = g[1]; st.querySelector('svg').before(i); st.querySelector('svg').outerHTML = inkOf(c.dataset.kind, d.lgg);
          const done = () => { while (st.children.length > 2) st.firstChild.remove(); };
          if (isReduced()) done(); else i.animate({ clipPath: [`circle(0 at ${xy})`, `circle(150% at ${xy})`] }, { duration: 650, easing: 'cubic-bezier(.3,.7,.2,1)' }).onfinish = done;
        }
        if (d.plk) { pick(); PLAY.kind = d.plk; paint(); }
        if (d.pli) { pick(); PLAY.ink = d.pli; paint(); }
        if (d.plb) { pick(); PLAY.bg = +d.plb; PLAY.pic = null; paint(); }
        if (d.lgf) {
          const c = b.closest('[data-lgs]'), k = c ? c.dataset.kind : PLAY.kind, tint = c ? GROUNDS[c.dataset.ground][2] : ink();
          logoFile(k, tint, d.lgf, 'mudra-' + (k === 'sa' ? 'lockup-sanskrit' : k === 'word' ? 'lockup' : 'mark'));
          const t = b.querySelector('span'), old = FILES.find(f => f[0] === d.lgf)[2]; t.textContent = d.lgf[0] === 'c' ? 'Copied' : 'Saved'; setTimeout(() => { t.textContent = old; }, 1400);
        }
      };
    },
    usage: { do: ['Use the ink mark on light surfaces and the paper mark on dark.', 'Keep the blue tile for the app icon and splash screen.', 'Export app icons from the 1024 master so every size matches.'], dont: ['Stretch, rotate or outline the mark.', 'Put the mark on busy photos without a tile.', 'Add a gradient, shadow or second colour.', 'Set मुद्रा in a different typeface from Noto Sans Devanagari.'] },
  };
  p.group = 'Foundations';
  const at = PAGES.findIndex(x => x.id === 'iconography');
  PAGES.splice(at + 1, 0, p);
})();

/* Put the mark in the sidebar and top bar, and use it as the favicon */
document.querySelectorAll('.s-mark').forEach(e => { e.innerHTML = MARK(18); e.classList.add('has-mk'); });

