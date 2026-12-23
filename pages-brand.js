/* Brand: the Mudra logo and app icons */
const MARKS = {
  bindu: `<path d="M7 25V13a4.5 4.5 0 0 1 9 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M16 13a4.5 4.5 0 0 1 9 0v12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="23.4" r="2.6" fill="currentColor"/>`,
};
const LOGO_PICK = 'bindu';
const MARK = (s = 24, cls = '') => `<svg class="mk ${cls}" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${MARKS[LOGO_PICK]}</svg>`;
const APPICON = (s, shape = 'ios', tone = 'blue') => `<span class="appic ${shape} ${tone}" style="--z:${s}px">${MARK(Math.round(s * .6))}</span>`;

(() => {
  const ios = [['App Store', 1024, 'Marketing'], ['iPhone home', 180, '60pt @3x'], ['iPhone home', 120, '60pt @2x'], ['iPad Pro home', 167, '83.5pt @2x'], ['iPad home', 152, '76pt @2x'], ['Spotlight', 120, '40pt @3x'], ['Spotlight', 80, '40pt @2x'], ['Settings', 87, '29pt @3x'], ['Settings', 58, '29pt @2x'], ['Notification', 60, '20pt @3x'], ['Notification', 40, '20pt @2x']];
  const android = [['Play Store', 512, 'Listing icon'], ['Adaptive layer', 432, '108dp @xxxhdpi, foreground and background'], ['Launcher xxxhdpi', 192, '48dp @4x'], ['Launcher xxhdpi', 144, '48dp @3x'], ['Launcher xhdpi', 96, '48dp @2x'], ['Launcher hdpi', 72, '48dp @1.5x'], ['Launcher mdpi', 48, '48dp @1x'], ['Notification', 96, '24dp @4x, white on clear']];
  const web = [['favicon.svg', 'any', 'Scales to every size'], ['favicon.ico', 32, '16 and 32 inside'], ['apple-touch-icon.png', 180, 'iOS home screen bookmark'], ['icon-192.png', 192, 'PWA manifest'], ['icon-512.png', 512, 'PWA manifest and splash'], ['maskable-512.png', 512, 'PWA, art inside the 80% safe circle']];
  const tbl = (rows, unit) => `<div class="tbl-wrap"><table class="doc"><thead><tr><th>Use</th><th>Size</th><th>Notes</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td><code>${r[1] === 'any' ? 'vector' : r[1] + ' × ' + r[1] + (unit || ' px')}</code></td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`;
  const svgCode = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\n  ${MARKS[LOGO_PICK].replace(/currentColor/g, '#11141C')}\n</svg>`;

  const p = {
    id: 'logo', title: 'Logo & app icon', keys: 'brand logo mark app icon ios android favicon store', intro: 'Mudra means a gesture of the hand, and in Sanskrit the bindu is the point every form grows from. The mark is a lowercase m whose middle stroke has become that point: two fingertips meeting.',
    body: () => [
      sec('Download', 'Everything in one zip, or pick a single file. SVGs have the type outlined, so they open anywhere without fonts.', `<div class="dl-grid">${[['https://aanandkarthikeyan.github.io/mudra-ds/brand/mudra-brand-kit.zip', 'Full brand kit', 'All SVGs and PNG app icons, zip'], ['brand/mudra-mark.svg', 'Mark, ink', 'SVG'], ['brand/mudra-mark-white.svg', 'Mark, white', 'SVG'], ['brand/mudra-lockup.svg', 'Lockup', 'SVG'], ['brand/mudra-lockup-sanskrit.svg', 'Lockup with मुद्रा', 'SVG'], ['brand/mudra-lockup-sanskrit-white.svg', 'Lockup with मुद्रा, white', 'SVG'], ['brand/mudra-app-icon-ios-1024.svg', 'iOS app icon master', '1024 SVG, square'], ['brand/png/mudra-ios-1024.png', 'App Store icon', '1024 PNG'], ['brand/png/mudra-android-512.png', 'Play Store icon', '512 PNG'], ['brand/mudra-android-foreground-432.svg', 'Android adaptive foreground', '432 SVG'], ['brand/favicon.svg', 'Favicon', 'SVG']].map(d => `<a class="dl" href="${d[0]}" download>${I('Download01', 18)}<span><b>${d[1]}</b><small>${d[2]}</small></span></a>`).join('')}</div>`),
      sec('The mark', 'One mark, three tiles. Use the ink tile on light surfaces, the paper tile on dark, and the blue tile only where the app icon appears.', demo('Mark on tiles', `<div class="row center" style="gap:20px;flex-wrap:wrap">${['paper', 'ink', 'blue'].map(t => `<div class="col" style="align-items:center;gap:8px">${APPICON(96, 'ios', t)}<small style="color:var(--text-tertiary);font-size:12px">${t === 'paper' ? 'Paper' : t === 'ink' ? 'Ink' : 'Blue'}</small></div>`).join('')}</div>`)),
      sec('Lockups', 'The horizontal lockup is the default. The Sanskrit lockup adds मुद्रा for brand moments: covers, splash screens and the case study.', demo('Lockups', `<div class="col" style="gap:28px;align-items:center"><span class="lockup">${MARK(36)}<b>Mudra</b></span><span class="lockup">${MARK(36)}<b>Mudra</b><i lang="sa">मुद्रा</i></span><span class="lockup sm">${MARK(20)}<b>Mudra</b></span></div>`)),
      sec('Clear space and minimum size', 'Keep clear space equal to the bindu’s diameter times two on every side. Below 16px use the mark alone.', demo('Clear space', `<div class="row center" style="gap:40px;flex-wrap:wrap"><span class="lg-clear">${MARK(72)}</span><div class="row" style="gap:18px;align-items:flex-end">${[48, 32, 24, 16].map(s => `<div class="col" style="align-items:center;gap:6px">${MARK(s)}<small style="color:var(--text-tertiary);font-size:12px">${s}px</small></div>`).join('')}</div></div>`)),
      sec('iOS app icon', 'Supply one 1024 × 1024 square with no transparency and no rounded corners; iOS applies the mask. The sizes below are what Xcode generates from it.', demo('iOS sizes, actual pixels', `<div class="row" style="gap:16px;align-items:flex-end;flex-wrap:wrap;justify-content:center">${[180, 120, 87, 80, 60, 58, 40].map(s => `<div class="col" style="align-items:center;gap:6px">${APPICON(s / 2, 'ios')}<small style="color:var(--text-tertiary);font-size:11.5px">${s}</small></div>`).join('')}</div>`) + tbl(ios)),
      sec('Android app icon', 'Adaptive icons have a 108dp foreground and background. Keep the mark inside the central 66dp safe zone; the launcher can crop to a circle, squircle or rounded square.', demo('Android masks', `<div class="row center" style="gap:22px;flex-wrap:wrap">${['circle', 'squircle', 'rsq'].map(s => `<div class="col" style="align-items:center;gap:8px">${APPICON(88, s)}<small style="color:var(--text-tertiary);font-size:12px">${s === 'rsq' ? 'Rounded square' : s[0].toUpperCase() + s.slice(1)}</small></div>`).join('')}<div class="col" style="align-items:center;gap:8px"><span class="safe">${APPICON(88, 'sq')}</span><small style="color:var(--text-tertiary);font-size:12px">66dp safe zone</small></div></div>`) + tbl(android)),
      sec('Web and favicon', '', demo('Browser tab', `<div class="tabmock"><span>${MARK(16)}</span>Mudra · Button<span class="x">${I('Cancel01', 12)}</span></div>`) + tbl(web)),
      sec('SVG source', 'The mark on a 32 × 32 grid. In this site it uses currentColor, so it follows the theme.', codeBlock(svgCode, 'SVG')),
    ],
    usage: { do: ['Use the ink mark on light surfaces and the paper mark on dark.', 'Keep the blue tile for the app icon and splash screen.', 'Export app icons from the 1024 master so every size matches.'], dont: ['Stretch, rotate or outline the mark.', 'Put the mark on busy photos without a tile.', 'Add a gradient, shadow or second colour.', 'Set मुद्रा in a different typeface from Noto Sans Devanagari.'] },
  };
  p.group = 'Foundations';
  const at = PAGES.findIndex(x => x.id === 'iconography');
  PAGES.splice(at + 1, 0, p);
})();

/* Put the mark in the sidebar and top bar, and use it as the favicon */
document.querySelectorAll('.s-mark').forEach(e => { e.innerHTML = MARK(18); e.classList.add('has-mk'); });

