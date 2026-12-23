/* Mudra — design tokens.
   Three layers: primitives (raw palette and scales) → semantic (theme-aware roles) → component (in styles.css).
   This file is the single source of truth: it writes the CSS custom properties for both themes,
   and the Tokens and Colors pages read from it. */
{
const PRIM = {
  blue:    {50:'#eff5ff',100:'#dbe8fe',200:'#bfd6fe',300:'#93bbfd',400:'#609afa',500:'#3b82f6',600:'#2563eb',700:'#1d4fd8',800:'#1e40af',900:'#1e3a8a',950:'#172554'},
  indigo:  {50:'#eef2ff',100:'#e0e7ff',200:'#c7d2fe',300:'#a5b4fc',400:'#818cf8',500:'#6366f1',600:'#4f46e5',700:'#4338ca',800:'#3730a3',900:'#312e81',950:'#1e1b4b'},
  neutral: {0:'#ffffff',25:'#fbfcfd',50:'#f6f7f9',100:'#eef0f3',200:'#e2e5ea',300:'#cbd0d8',400:'#9aa2b1',500:'#6b7385',600:'#4f5666',700:'#3a404c',800:'#262a33',850:'#1b1f26',900:'#13161c',950:'#0b0d11'},
  green:   {50:'#effdf4',100:'#dcfce6',200:'#bbf7d0',300:'#86efac',400:'#4ade80',500:'#22c55e',600:'#16a34a',700:'#15803d',800:'#166534',900:'#14532d',950:'#052e16'},
  amber:   {50:'#fffbeb',100:'#fef3c7',200:'#fde68a',300:'#fcd34d',400:'#fbbf24',500:'#f59e0b',600:'#d97706',700:'#b45309',800:'#92400e',900:'#78350f',950:'#451a03'},
  red:     {50:'#fef2f2',100:'#fee2e2',200:'#fecaca',300:'#fca5a5',400:'#f87171',500:'#ef4444',600:'#dc2626',700:'#b91c1c',800:'#991b1b',900:'#7f1d1d',950:'#450a0a'},
  sky:     {50:'#f0f9ff',100:'#e0f2fe',200:'#bae6fd',300:'#7dd3fc',400:'#38bdf8',500:'#0ea5e9',600:'#0284c7',700:'#0369a1',800:'#075985',900:'#0c4a6e',950:'#082f49'},
};

/* Semantic roles. Values reference primitives as "family.step". */
const SEM = {
  light: {
    'bg/canvas':'neutral.50', 'bg/surface':'neutral.0', 'bg/surface-sunken':'neutral.50', 'bg/surface-raised':'neutral.0', 'bg/hover':'neutral.100', 'bg/pressed':'neutral.200', 'bg/inverse':'neutral.900', 'bg/disabled':'neutral.100', 'bg/overlay':'rgba(11,13,17,.48)',
    'text/primary':'neutral.900', 'text/secondary':'neutral.600', 'text/tertiary':'neutral.500', 'text/disabled':'neutral.400', 'text/inverse':'neutral.0', 'text/on-color':'neutral.0', 'text/brand':'blue.700', 'text/link':'blue.700',
    'border/subtle':'neutral.100', 'border/default':'neutral.200', 'border/strong':'neutral.300', 'border/input':'neutral.200', 'border/focus':'blue.600',
    'primary/default':'blue.600', 'primary/hover':'blue.700', 'primary/pressed':'blue.800', 'primary/subtle':'blue.50', 'primary/subtle-hover':'blue.100', 'primary/text':'blue.700',
    'secondary/default':'indigo.600', 'secondary/hover':'indigo.700', 'secondary/pressed':'indigo.800', 'secondary/subtle':'indigo.50', 'secondary/text':'indigo.700',
    'success/default':'green.700', 'success/subtle':'green.50', 'success/border':'green.200', 'success/text':'green.700',
    'warning/default':'amber.500', 'warning/subtle':'amber.50', 'warning/border':'amber.200', 'warning/text':'amber.700', 'warning/on':'neutral.950',
    'error/default':'red.600', 'error/hover':'red.700', 'error/subtle':'red.50', 'error/border':'red.200', 'error/text':'red.700',
    'info/default':'sky.700', 'info/subtle':'sky.50', 'info/border':'sky.200', 'info/text':'sky.700',
  },
  dark: {
    'bg/canvas':'neutral.950', 'bg/surface':'neutral.900', 'bg/surface-sunken':'neutral.950', 'bg/surface-raised':'neutral.850', 'bg/hover':'neutral.800', 'bg/pressed':'neutral.700', 'bg/inverse':'neutral.50', 'bg/disabled':'neutral.850', 'bg/overlay':'rgba(0,0,0,.64)',
    'text/primary':'neutral.50', 'text/secondary':'neutral.300', 'text/tertiary':'neutral.400', 'text/disabled':'neutral.600', 'text/inverse':'neutral.900', 'text/on-color':'neutral.0', 'text/brand':'blue.400', 'text/link':'blue.400',
    'border/subtle':'neutral.850', 'border/default':'neutral.800', 'border/strong':'neutral.700', 'border/input':'neutral.700', 'border/focus':'blue.400',
    'primary/default':'blue.600', 'primary/hover':'blue.700', 'primary/pressed':'blue.800', 'primary/subtle':'rgba(59,130,246,.16)', 'primary/subtle-hover':'rgba(59,130,246,.24)', 'primary/text':'blue.400',
    'secondary/default':'indigo.600', 'secondary/hover':'indigo.500', 'secondary/pressed':'indigo.700', 'secondary/subtle':'rgba(99,102,241,.18)', 'secondary/text':'indigo.300',
    'success/default':'green.700', 'success/subtle':'rgba(34,197,94,.14)', 'success/border':'rgba(34,197,94,.32)', 'success/text':'green.400',
    'warning/default':'amber.400', 'warning/subtle':'rgba(245,158,11,.14)', 'warning/border':'rgba(245,158,11,.32)', 'warning/text':'amber.300', 'warning/on':'neutral.950',
    'error/default':'red.600', 'error/hover':'red.500', 'error/subtle':'rgba(239,68,68,.14)', 'error/border':'rgba(239,68,68,.34)', 'error/text':'red.400',
    'info/default':'sky.700', 'info/subtle':'rgba(14,165,233,.14)', 'info/border':'rgba(14,165,233,.32)', 'info/text':'sky.300',
  }
};

/* Data visualisation: 8 categorical colours (first 5 are the core set), plus sequential and diverging ramps. */
const VIZ = {
  light: ['#2563eb','#0d9488','#f59e0b','#db2777','#7c3aed','#ea580c','#0891b2','#65a30d'],
  dark:  ['#60a5fa','#2dd4bf','#fbbf24','#f472b6','#a78bfa','#fb923c','#22d3ee','#a3e635'],
  names: ['Blue','Teal','Amber','Pink','Violet','Orange','Cyan','Lime'],
  seq: ['#eff5ff','#bfd6fe','#93bbfd','#609afa','#3b82f6','#2563eb','#1e40af','#172554'],
  div: ['#b91c1c','#f87171','#fecaca','#eef0f3','#bfd6fe','#609afa','#1d4fd8'],
};

const SPACE = {0:0,'0.5':2,1:4,2:8,3:12,4:16,5:20,6:24,8:32,10:40,12:48,16:64,20:80,24:96};
const RADIUS = {none:0,xs:2,sm:4,md:8,lg:12,xl:16,'2xl':24,full:9999};
const BORDER = {thin:1,medium:1.5,thick:2};
const SHADOW = {
  0:'none',
  1:'0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.08)',
  2:'0 2px 4px -1px rgba(16,24,40,.06), 0 4px 8px -2px rgba(16,24,40,.08)',
  3:'0 4px 8px -2px rgba(16,24,40,.06), 0 12px 20px -4px rgba(16,24,40,.10)',
  4:'0 8px 16px -4px rgba(16,24,40,.08), 0 20px 32px -8px rgba(16,24,40,.14)',
  5:'0 24px 48px -12px rgba(16,24,40,.24)',
};
const MOTION = {
  duration: {instant:'0ms',fast:'100ms',quick:'150ms',base:'200ms',slow:'300ms',slower:'500ms'},
  easing: {standard:'cubic-bezier(.2,0,0,1)',enter:'cubic-bezier(0,0,0,1)',exit:'cubic-bezier(.3,0,1,1)',emphasized:'cubic-bezier(.2,0,0,1.2)'},
};
/* Type scale. size/line-height in px, weight, tracking in em. Mobile overrides apply below 600px. */
const TYPE = [
  ['display/lg',56,64,400,-0.02,'Hero headlines on marketing pages',40,48],
  ['display/md',44,52,400,-0.02,'Section heroes, empty landing states',34,42],
  ['heading/h1',36,44,400,-0.015,'Page title, one per page',30,38],
  ['heading/h2',30,38,400,-0.01,'Major sections',26,34],
  ['heading/h3',24,32,400,-0.005,'Sub-sections, card groups',22,30],
  ['heading/h4',20,28,400,0,'Card titles, modal titles',20,28],
  ['heading/h5',18,26,500,0,'Small group titles',18,26],
  ['heading/h6',16,24,500,0,'List headers, form sections',16,24],
  ['body/lg',18,28,400,0,'Intros and long-form reading',17,26],
  ['body/md',16,24,400,0,'Default body copy',16,24],
  ['body/sm',14,20,400,0,'Dense UI, tables, helper text',14,20],
  ['label/lg',16,24,500,0,'Large buttons and inputs',16,24],
  ['label/md',14,20,500,0,'Buttons, tabs, form labels',14,20],
  ['label/sm',12,16,500,0.01,'Badges, small buttons',12,16],
  ['caption',12,16,400,0.01,'Timestamps, footnotes, chart labels',12,16],
  ['overline',12,16,600,0.06,'Eyebrows above titles (uppercase)',12,16],
  ['code',14,20,400,0,'Inline code and code blocks (JetBrains Mono)',13,20],
];
const BREAKPOINTS = [
  ['xs','0–599','Mobile',4,16,16],
  ['sm','600–904','Large mobile / small tablet',8,16,24],
  ['md','905–1239','Tablet / small laptop',12,24,32],
  ['lg','1240–1439','Desktop',12,24,'auto (max 1200)'],
  ['xl','1440+','Wide desktop',12,32,'auto (max 1320)'],
];

const ref = v => { if (!/^[a-z]+\.\d+$/.test(v)) return v; const [f,s]=v.split('.'); return PRIM[f][s]; };
const cssName = k => '--' + k.replace(/\//g,'-');
function themeBlock(mode){
  const s = SEM[mode]; let out='';
  for (const k in s) out += `${cssName(k)}:${ref(s[k])};`;
  VIZ[mode].forEach((c,i)=> out += `--viz-${i+1}:${c};`);
  out += `--shadow-color-scale:${mode==='dark'?2.2:1};`;
  return out;
}
const FONTS = { heading: '"Literata", Georgia, "Times New Roman", serif', body: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif', mono: '"JetBrains Mono", ui-monospace, Menlo, monospace' };
let css = ':root{';
/* A gentle bounce, sampled from a real spring so plain CSS can use it */
const SPRING = 'linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)';
for (const k in FONTS) css += `--font-${k}:${FONTS[k]};`;
TYPE.forEach(t => { const n = t[0].replace('/', '-'); css += `--type-${n}-size:${t[1]}px;--type-${n}-line:${t[2]}px;--type-${n}-weight:${t[3]};`; });
for (const f in PRIM) for (const s in PRIM[f]) css += `--${f}-${s}:${PRIM[f][s]};`;
for (const k in SPACE) css += `--space-${String(k).replace('.','_')}:${SPACE[k]}px;`;
for (const k in RADIUS) css += `--radius-${k}:${RADIUS[k] > 999 ? RADIUS[k] + 'px' : `calc(${RADIUS[k]}px * var(--rs,1))`};`;
for (const k in BORDER) css += `--border-${k}:${BORDER[k]}px;`;
for (const k in SHADOW) css += `--shadow-${k}:${SHADOW[k]};`;
for (const k in MOTION.duration) css += `--duration-${k}:${MOTION.duration[k]};`;
for (const k in MOTION.easing) css += `--ease-${k}:${MOTION.easing[k]};`;
css += `--ease-spring:${SPRING};`;
VIZ.seq.forEach((c,i)=>css+=`--viz-seq-${i+1}:${c};`);
VIZ.div.forEach((c,i)=>css+=`--viz-div-${i+1}:${c};`);
css += '}';
css += `:root,[data-mode=light]{color-scheme:light;${themeBlock('light')}}`;
css += `[data-mode=dark]{color-scheme:dark;${themeBlock('dark')}}`;
/* dark shadows are deeper */
css += `[data-mode=dark]{` + Object.keys(SHADOW).filter(k=>k>0).map(k=>`--shadow-${k}:${SHADOW[k].replace(/rgba\(16,24,40,\.(\d+)\)/g,(m,a)=>`rgba(0,0,0,${Math.min(.9,('.'+a)*2.6).toFixed(2)})`)}`).join(';') + '}';
const st = document.createElement('style'); st.id='tokens'; st.textContent = css; document.head.appendChild(st);

/* WCAG contrast helpers */
const hex2rgb = h => { h=h.replace('#',''); return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255); };
const lum = h => { const [r,g,b]=hex2rgb(h).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4); return .2126*r+.7152*g+.0722*b; };
const contrast = (a,b) => { const L1=lum(a),L2=lum(b); return (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05); };

window.DS = {FONTS,PRIM,SEM,VIZ,SPACE,RADIUS,BORDER,SHADOW,MOTION,TYPE,BREAKPOINTS,ref,cssName,contrast};
}
