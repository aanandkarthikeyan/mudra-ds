(()=>{const h=window.X={},C=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function v(d,e,n={}){const t={duration:300,easing:"cubic-bezier(.2,0,0,1)",fill:"both",...n};return d.animate(e,C()?{duration:1,fill:t.fill}:t)}function k(d,e,{stiffness:n=170,damping:t=18,signal:a}={}){const r={...d},o={...d},i={};let c=0,s=0;const l=p=>{const u=Math.min(.032,(p-s)/1e3||.016);let x=!1;s=p;for(const m in r)i[m]=(i[m]||0)+((o[m]-r[m])*n-(i[m]||0)*t)*u,r[m]+=i[m]*u,Math.abs(i[m])>.01||Math.abs(o[m]-r[m])>.01?x=!0:r[m]=o[m];e(r),c=x?requestAnimationFrame(l):0};return a?.addEventListener("abort",()=>cancelAnimationFrame(c)),(p,u)=>{if(Object.assign(o,p),u||C()){Object.assign(r,o);for(const x in i)i[x]=0;e(r)}else c||(s=performance.now(),c=requestAnimationFrame(l))}}function A(d,e,n){let t=0;const a=o=>{e(o),t=requestAnimationFrame(a)},r=new IntersectionObserver(([o])=>{cancelAnimationFrame(t),o.isIntersecting&&(C()?e(4e3):t=requestAnimationFrame(a))});r.observe(d),n.addEventListener("abort",()=>{r.disconnect(),cancelAnimationFrame(t)})}function Z(d,e){const n=d.getContext("2d"),t={c:n,w:0,h:0},a=()=>{const o=Math.min(2,devicePixelRatio||1);t.w=d.clientWidth,t.h=d.clientHeight,d.width=t.w*o,d.height=t.h*o,n.setTransform(o,0,0,o,0,0)},r=new ResizeObserver(a);return a(),r.observe(d),e.addEventListener("abort",()=>r.disconnect()),t}function I(d,{rim:e=18,bend:n=40,blur:t=2,signal:a}={}){if(!/Chrome\//.test(navigator.userAgent)||matchMedia("(prefers-reduced-transparency: reduce)").matches)return;const r="glass-"+Math.random().toString(36).slice(2,8),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("width",0),i.setAttribute("height",0),i.setAttribute("aria-hidden","true"),i.style.position="absolute";const c=()=>{const l=d.offsetWidth,p=d.offsetHeight;if(!l||!p)return;const u=Math.min(parseFloat(getComputedStyle(d).borderTopLeftRadius)||0,l/2,p/2),x=document.createElement("canvas"),m=x.getContext("2d");x.width=l,x.height=p;const f=m.createImageData(l,p);for(let b=0;b<p;b++)for(let g=0;g<l;g++){const y=Math.abs(g+.5-l/2)-(l/2-u),M=Math.abs(b+.5-p/2)-(p/2-u),w=Math.max(y,0),B=Math.max(M,0),E=Math.hypot(w,B),S=u-E-Math.min(Math.max(y,M),0),L=Math.max(0,1-Math.min(S,e)/e)**2,$=E?w/E:+(y>M),j=E?B/E:+(M>=y),q=(b*l+g)*4;f.data[q]=128-Math.sign(g+.5-l/2)*$*L*127,f.data[q+1]=128-Math.sign(b+.5-p/2)*j*L*127,f.data[q+2]=128,f.data[q+3]=255}m.putImageData(f,0,0),i.innerHTML=`<filter id="${r}" x="0" y="0" width="${l}" height="${p}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${t}" result="b"/><feImage href="${x.toDataURL()}" x="0" y="0" width="${l}" height="${p}" result="m"/><feDisplacementMap in="b" in2="m" scale="${n}" xChannelSelector="R" yChannelSelector="G"/></filter>`,d.style.backdropFilter=`url(#${r}) saturate(1.5)`};document.body.append(i);const s=new ResizeObserver(c);s.observe(d),a?.addEventListener("abort",()=>{s.disconnect(),i.remove()})}const U={calm:`/* True when the person asked their device for less motion */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;`,move:`/* Plays keyframes. With reduced motion it jumps straight to the end. */
function move(el, frames, options = {}) {
  const o = { duration: 300, easing: 'cubic-bezier(.2,0,0,1)', fill: 'both', ...options };
  return el.animate(frames, calm() ? { duration: 1, fill: o.fill } : o);
}`,spring:`/* A spring that chases a target. Call it again at any time: it keeps its speed, so nothing jumps. */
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
}`,loop:`/* Runs draw(time) on every frame, only while the element is on screen */
function loop(el, draw, signal) {
  let id = 0;
  const tick = t => { draw(t); id = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(id);
    if (e.isIntersecting) calm() ? draw(4000) : id = requestAnimationFrame(tick);
  });
  io.observe(el);
  signal.addEventListener('abort', () => { io.disconnect(); cancelAnimationFrame(id); });
}`,fit:`/* Sizes a canvas to its box and keeps it sharp on high-density screens */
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
}`,glass:`/* Bends whatever is behind an element, like the rim of a lens. Chrome and Edge only; other browsers keep the plain blur. */
function glass(el, { rim = 18, bend = 40, blur = 2, signal } = {}) {
  if (!/Chrome\\//.test(navigator.userAgent) || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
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
    svg.innerHTML = \`<filter id="\${id}" x="0" y="0" width="\${w}" height="\${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="\${blur}" result="b"/><feImage href="\${cv.toDataURL()}" x="0" y="0" width="\${w}" height="\${h}" result="m"/><feDisplacementMap in="b" in2="m" scale="\${bend}" xChannelSelector="R" yChannelSelector="G"/></filter>\`;
    el.style.backdropFilter = \`url(#\${id}) saturate(1.5)\`;
  };
  document.body.append(svg);
  const ro = new ResizeObserver(build);
  ro.observe(el);
  signal?.addEventListener('abort', () => { ro.disconnect(); svg.remove(); });
}`};h["add-to-cart"]={h:'<button class="mx-btn mx-cart"><span class="say">Add to cart</span><span class="cart" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm8.5 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM2 3h.2c1.33 0 2 0 2.43.4s.47 1.07.57 2.39l.25 3.51c.14 2 .21 2.99.51 3.8a6 6 0 0 0 3.94 3.66c.82.24 1.83.24 3.83.24 2.1 0 3.16 0 4.01-.26a6 6 0 0 0 4-4c.26-.85.26-1.9.26-3.99 0-.7 0-1.05-.09-1.33a2 2 0 0 0-1.33-1.33C20.3 6 19.95 6 19.25 6H5.5M16 10v3m-5-3v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><i class="box" aria-hidden="true"></i><span class="ok" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14l 3.5 3.5L19 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Added</span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-cart{overflow:hidden;min-width:calc(var(--fs)*11)}
.mx-btn.mx-cart>*{position:absolute;inset:0;margin:auto;display:flex;align-items:center;justify-content:center;gap:8px}
.mx-btn.mx-cart .cart,.mx-btn.mx-cart .box,.mx-btn.mx-cart .ok{opacity:0;width:fit-content;height:fit-content}
.mx-btn.mx-cart .box{width:9px;height:9px;border-radius:2px;background:#fde68a;translate:2px -5px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-cart{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
@supports(corner-shape:squircle){.mx-cart,.mx-cart *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-cart,.mx-cart *,.mx-cart ::before,.mx-cart ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-cart,.mx-cart *{box-sizing:border-box}
`,j:`function addToCart(root, signal) {
  const [say, cart, box, ok] = root.children;
  let busy = false;
  root.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    move(say, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-24px)', opacity: 0 }], { duration: 220 });
    await move(cart, [{ transform: 'translateX(-110px)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 420 }).finished;
    await move(box, [{ transform: 'translateY(-26px)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.5,0,1,.6)' }).finished;
    move(cart, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(3px)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 180 });
    await new Promise(r => setTimeout(r, 200));
    move(box, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(130px)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.5,0,1,.6)' });
    await move(cart, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(130px)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.5,0,1,.6)' }).finished;
    await move(ok, [{ transform: 'translateY(20px)', opacity: 0 }, { transform: 'none', opacity: 1 }]).finished;
    await new Promise(r => setTimeout(r, 1300));
    move(ok, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    move(say, [{ transform: 'translateY(20px)', opacity: 0 }, { transform: 'none', opacity: 1 }]);
    busy = false;
  }, { signal });
}`,n:["calm","move"],k:"mx-cart",p:"addToCart",f:(()=>{function d(e,n){const[t,a,r,o]=e.children;let i=!1;e.addEventListener("click",async()=>{i||(i=!0,v(t,[{transform:"none",opacity:1},{transform:"translateY(-24px)",opacity:0}],{duration:220}),await v(a,[{transform:"translateX(-110px)",opacity:1},{transform:"none",opacity:1}],{duration:420}).finished,await v(r,[{transform:"translateY(-26px)",opacity:1},{transform:"none",opacity:1}],{duration:260,easing:"cubic-bezier(.5,0,1,.6)"}).finished,v(a,[{transform:"none",opacity:1},{transform:"translateY(3px)",opacity:1},{transform:"none",opacity:1}],{duration:180}),await new Promise(c=>setTimeout(c,200)),v(r,[{transform:"none",opacity:1},{transform:"translateX(130px)",opacity:1}],{duration:420,easing:"cubic-bezier(.5,0,1,.6)"}),await v(a,[{transform:"none",opacity:1},{transform:"translateX(130px)",opacity:1}],{duration:420,easing:"cubic-bezier(.5,0,1,.6)"}).finished,await v(o,[{transform:"translateY(20px)",opacity:0},{transform:"none",opacity:1}]).finished,await new Promise(c=>setTimeout(c,1300)),v(o,[{opacity:1},{opacity:0}],{duration:200}),v(t,[{transform:"translateY(20px)",opacity:0},{transform:"none",opacity:1}]),i=!1)},{signal:n})}return d})()},h["arrow-swap"]={h:'<button class="mx-btn mx-swap">Explore Mudra<span class="dot" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6.65s6.94-.54 7.92.43c.97.98.43 7.92.43 7.92m-.85-7.5-10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6.65s6.94-.54 7.92.43c.97.98.43 7.92.43 7.92m-.85-7.5-10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-swap{border-radius:999px;corner-shape:round;padding-right:calc(var(--h)*.12);gap:14px}
.mx-btn.mx-swap .dot{position:relative;width:calc(var(--h)*.76);aspect-ratio:1;border-radius:50%;corner-shape:round;background:#fff;color:var(--mx-color);overflow:hidden;transition:scale .35s var(--ease-spring)}
.mx-btn.mx-swap svg{position:absolute;inset:0;margin:auto;transition:translate .35s var(--ease-standard)}
.mx-btn.mx-swap svg:first-child{translate:-150% 150%}
.mx-btn.mx-swap:is(:hover,:focus-visible) svg:first-child{translate:0;transition-delay:60ms}
.mx-btn.mx-swap:is(:hover,:focus-visible) svg:last-child{translate:150% -150%}
.mx-btn.mx-swap:active .dot{scale:.88}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-swap{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--ease-standard:cubic-bezier(.2,0,0,1)}
@supports(corner-shape:squircle){.mx-swap,.mx-swap *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-swap,.mx-swap *,.mx-swap ::before,.mx-swap ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-swap,.mx-swap *{box-sizing:border-box}
`,j:"",n:[],k:"mx-swap",p:"",f:null},h.confetti={h:'<button class="mx-btn mx-party"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9c0-.75 0-1.12.2-1.4q.2-.27.55-.44C4.1 7 4.57 7 5.5 7h13c.93 0 1.4 0 1.75.16q.35.16.55.44c.2.28.2.65.2 1.4s0 1.12-.2 1.4q-.2.27-.55.44c-.35.16-.82.16-1.75.16h-13c-.93 0-1.4 0-1.75-.16q-.35-.16-.55-.44C3 10.12 3 9.75 3 9Zm3-5.21C6 2.79 6.8 2 7.79 2h.35A3.86 3.86 0 0 1 12 5.86V7H9.21A3.2 3.2 0 0 1 6 3.79Zm12 0c0-1-.8-1.79-1.79-1.79h-.35A3.86 3.86 0 0 0 12 5.86V7h2.79A3.2 3.2 0 0 0 18 3.79ZM4 11v4c0 3.3 0 4.95 1.03 5.97C6.05 22 7.7 22 11 22h2c3.3 0 4.95 0 5.97-1.03C20 19.95 20 18.3 20 15v-4m-8 0v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Claim reward</button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-party{transition:scale .3s var(--ease-spring)}
.mx-btn.mx-party:active{scale:.94}
.mx-btn.mx-party i{position:absolute;left:50%;top:50%;width:8px;height:12px;border-radius:2px;pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-party{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-party,.mx-party *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-party,.mx-party *,.mx-party ::before,.mx-party ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-party,.mx-party *{box-sizing:border-box}
`,j:`function confetti(root, signal) {
  const colors = ['#2563eb', '#0d9488', '#f59e0b', '#db2777', '#ea580c'];
  root.addEventListener('click', () => {
    if (calm()) return;
    for (let n = 0; n < 36; n++) {
      const bit = document.createElement('i'), side = (Math.random() - .5) * 300, up = 60 + Math.random() * 120, turn = Math.random() * 900 - 450;
      bit.style.background = colors[n % colors.length];
      root.append(bit);
      move(bit, [
        { transform: 'translate(-50%,-50%) scale(0)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
        { transform: \`translate(\${side * .7}px,\${-up}px) rotate(\${turn / 2}deg) scale(1)\`, opacity: 1, offset: .35, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: \`translate(\${side}px,\${120 - up * .3}px) rotate(\${turn}deg) scale(.8)\`, opacity: 0 },
      ], { duration: 1100 + Math.random() * 600 }).finished.then(() => bit.remove(), () => { });
    }
  }, { signal });
}`,n:["calm","move"],k:"mx-party",p:"confetti",f:(()=>{function d(e,n){const t=["#2563eb","#0d9488","#f59e0b","#db2777","#ea580c"];e.addEventListener("click",()=>{if(!C())for(let a=0;a<36;a++){const r=document.createElement("i"),o=(Math.random()-.5)*300,i=60+Math.random()*120,c=Math.random()*900-450;r.style.background=t[a%t.length],e.append(r),v(r,[{transform:"translate(-50%,-50%) scale(0)",opacity:1,easing:"cubic-bezier(.1,.7,.4,1)"},{transform:`translate(${o*.7}px,${-i}px) rotate(${c/2}deg) scale(1)`,opacity:1,offset:.35,easing:"cubic-bezier(.5,0,.9,.6)"},{transform:`translate(${o}px,${120-i*.3}px) rotate(${c}deg) scale(.8)`,opacity:0}],{duration:1100+Math.random()*600}).finished.then(()=>r.remove(),()=>{})}},{signal:n})}return d})()},h["copy-code"]={h:'<button class="mx-btn mx-copy" data-copy-text="npm install mudra-ui"><span class="ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 14.5c0-3.3 0-4.95 1.03-5.97C9.55 7.5 11.2 7.5 14.5 7.5s4.95 0 5.97 1.03c1.03 1.02 1.03 2.67 1.03 5.97s0 4.95-1.03 5.97c-1.02 1.03-2.67 1.03-5.97 1.03s-4.95 0-5.97-1.03C7.5 19.45 7.5 17.8 7.5 14.5ZM7.5 16.5c-1.4 0-2.1 0-2.66-.2a3.5 3.5 0 0 1-2.14-2.14c-.2-.57-.2-1.26-.2-2.66v-2c0-3.3 0-4.95 1.03-5.97C4.55 2.5 6.2 2.5 9.5 2.5h2c1.4 0 2.1 0 2.66.2a3.5 3.5 0 0 1 2.14 2.14c.2.57.2 1.26.2 2.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14l 3.5 3.5L19 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="tx"><span>Copy link</span><span aria-hidden="true">Copied</span></span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-copy{background:var(--bg-surface);color:var(--text-primary);box-shadow:inset 0 0 0 1px var(--border-default);transition:background .2s,scale .2s}
.mx-btn.mx-copy:hover{background:var(--bg-hover)}
.mx-btn.mx-copy:active{scale:.97}
.mx-btn.mx-copy .ic{display:grid}
.mx-btn.mx-copy .ic svg{grid-area:1/1;transition:scale .25s var(--ease-spring),opacity .2s,filter .2s}
.mx-btn.mx-copy .ic svg:last-child,.mx-btn.mx-copy.ok .ic svg:first-child{scale:.4;opacity:0;filter:blur(3px)}
.mx-btn.mx-copy.ok .ic svg:last-child{scale:1;opacity:1;filter:none;color:#16a34a}
.mx-btn.mx-copy .tx{display:grid;height:1.4em;line-height:1.4;overflow:hidden;text-align:left}
.mx-btn.mx-copy .tx span{transition:translate .3s var(--ease-standard)}
.mx-btn.mx-copy.ok .tx span{translate:0 -100%}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-copy{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--bg-surface:#ffffff;--text-primary:#13161c;--border-default:#e2e5ea;--bg-hover:#eef0f3;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-copy{--bg-surface:#13161c;--text-primary:#f6f7f9;--border-default:#262a33;--bg-hover:#262a33}
@supports(corner-shape:squircle){.mx-copy,.mx-copy *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-copy,.mx-copy *,.mx-copy ::before,.mx-copy ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-copy,.mx-copy *{box-sizing:border-box}
`,j:`function copyCode(root, signal) {
  let id;
  root.addEventListener('click', () => {
    navigator.clipboard?.writeText(root.dataset.copyText).catch(() => { });
    root.classList.add('ok');
    clearTimeout(id);
    id = setTimeout(() => root.classList.remove('ok'), 1600);
  }, { signal });
}`,n:[],k:"mx-copy",p:"copyCode",f:(()=>{function d(e,n){let t;e.addEventListener("click",()=>{navigator.clipboard?.writeText(e.dataset.copyText).catch(()=>{}),e.classList.add("ok"),clearTimeout(t),t=setTimeout(()=>e.classList.remove("ok"),1600)},{signal:n})}return d})()},h.download={h:'<button class="mx-btn mx-down" data-state="idle"><i class="a"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 17c0 .93 0 1.4.1 1.78a3 3 0 0 0 2.12 2.12c.38.1.85.1 1.78.1h10c.93 0 1.4 0 1.78-.1a3 3 0 0 0 2.12-2.12c.1-.38.1-.85.1-1.78m-4.5-5.5S13.19 16 12 16s-4.5-4.5-4.5-4.5M12 15V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></i><i class="b"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14l 3.5 3.5L19 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span aria-live="polite">Statement</span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-down{--p:0;min-width:calc(var(--fs)*11.5);overflow:hidden;isolation:isolate;transition:background .3s}
.mx-btn.mx-down::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--mx-color);transform-origin:left;scale:var(--p) 1}
.mx-btn.mx-down[data-state=busy]{background:color-mix(in srgb,var(--mx-color) 60%,#0b1220);pointer-events:none}
.mx-btn.mx-down svg{transition:translate .3s}
.mx-btn.mx-down:hover svg{animation:mx-nudge .7s var(--ease-standard)}
.mx-btn.mx-down span{font-variant-numeric:tabular-nums}
@keyframes mx-nudge{40%{translate:0 4px}}
.mx-btn.mx-down i{display:grid}
.mx-btn.mx-down .b,.mx-btn.mx-down[data-state=done] .a{display:none}
.mx-btn.mx-down[data-state=done] .b{display:grid;animation:mx-tick .4s var(--ease-spring)}
@keyframes mx-tick{from{scale:0}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-down{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-standard:cubic-bezier(.2,0,0,1);--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-down,.mx-down *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-down,.mx-down *,.mx-down ::before,.mx-down ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-down,.mx-down *{box-sizing:border-box}
`,j:`function download(root, signal) {
  const text = root.querySelector('span'), first = text.textContent;
  const set = p => root.style.setProperty('--p', p);
  root.addEventListener('click', () => {
    if (root.dataset.state !== 'idle') return;
    root.dataset.state = 'busy';
    let p = 0;
    const id = setInterval(() => {                       // use your real progress instead
      p = Math.min(1, p + .02 + Math.random() * .06);
      set(p);
      text.textContent = Math.round(p * 100) + '%';
      if (p < 1) return;
      clearInterval(id);
      root.dataset.state = 'done';
      text.textContent = 'Open file';
      setTimeout(() => { root.dataset.state = 'idle'; text.textContent = first; set(0); }, 2200);
    }, 70);
    signal.addEventListener('abort', () => clearInterval(id));
  }, { signal });
}`,n:[],k:"mx-down",p:"download",f:(()=>{function d(e,n){const t=e.querySelector("span"),a=t.textContent,r=o=>e.style.setProperty("--p",o);e.addEventListener("click",()=>{if(e.dataset.state!=="idle")return;e.dataset.state="busy";let o=0;const i=setInterval(()=>{o=Math.min(1,o+.02+Math.random()*.06),r(o),t.textContent=Math.round(o*100)+"%",!(o<1)&&(clearInterval(i),e.dataset.state="done",t.textContent="Open file",setTimeout(()=>{e.dataset.state="idle",t.textContent=a,r(0)},2200))},70);n.addEventListener("abort",()=>clearInterval(i))},{signal:n})}return d})()},h["hold-confirm"]={h:'<button class="mx-btn mx-hold"><span class="base"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.85 16.37 19.5 6h-15l.65 10.37c.17 2.67.25 4 1.11 4.82.87.81 2.2.81 4.88.81h1.72c2.67 0 4.01 0 4.88-.81.86-.82.95-2.15 1.11-4.82ZM16 6l-.62-1.66c-.38-1-.57-1.5-.94-1.84a2 2 0 0 0-.39-.27C13.61 2 13.07 2 12 2s-1.61 0-2.05.23a2 2 0 0 0-.39.27c-.37.33-.56.84-.94 1.84L8 6zM16 6h5M3 6h5m1.5 5v6m5-6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Hold to delete</span><span class="top" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.85 16.37 19.5 6h-15l.65 10.37c.17 2.67.25 4 1.11 4.82.87.81 2.2.81 4.88.81h1.72c2.67 0 4.01 0 4.88-.81.86-.82.95-2.15 1.11-4.82ZM16 6l-.62-1.66c-.38-1-.57-1.5-.94-1.84a2 2 0 0 0-.39-.27C13.61 2 13.07 2 12 2s-1.61 0-2.05.23a2 2 0 0 0-.39.27c-.37.33-.56.84-.94 1.84L8 6zM16 6h5M3 6h5m1.5 5v6m5-6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Hold to delete</b></span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-hold{--mx-color:#dc2626;--hold:1.2;background:color-mix(in srgb,var(--mx-color) 14%,var(--bg-surface));color:var(--error-text);overflow:hidden;touch-action:none;transition:scale .2s}
.mx-btn.mx-hold .top{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--mx-color);color:#fff;clip-path:inset(0 100% 0 0);transition:clip-path .25s var(--ease-standard)}
.mx-btn.mx-hold .base{display:inline-flex;align-items:center;gap:8px}
.mx-btn.mx-hold.on{scale:.97}
.mx-btn.mx-hold.on .top{clip-path:inset(0);transition:clip-path calc(var(--hold)*1s) linear}
.mx-btn.mx-hold.ok .top{clip-path:inset(0);background:#15803d;transition:background .3s}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-hold{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--bg-surface:#ffffff;--error-text:#b91c1c;--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-hold{--bg-surface:#13161c;--error-text:#f87171}
@supports(corner-shape:squircle){.mx-hold,.mx-hold *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-hold,.mx-hold *,.mx-hold ::before,.mx-hold ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-hold,.mx-hold *{box-sizing:border-box}
`,j:`function holdConfirm(root, signal) {
  const top = root.querySelector('.top'), text = root.querySelector('b');
  const start = () => { if (!root.classList.contains('ok')) root.classList.add('on'); };
  const stop = () => root.classList.remove('on');
  root.addEventListener('pointerdown', start, { signal });
  for (const type of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) root.addEventListener(type, stop, { signal });
  root.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } }, { signal });
  root.addEventListener('keyup', stop, { signal });
  top.addEventListener('transitionend', e => {
    if (e.propertyName !== 'clip-path' || !root.classList.contains('on')) return;
    root.classList.replace('on', 'ok');
    text.textContent = 'Deleted';                       // run your action here
    setTimeout(() => { root.classList.remove('ok'); text.textContent = 'Hold to delete'; }, 1800);
  }, { signal });
}`,n:[],k:"mx-hold",p:"holdConfirm",f:(()=>{function d(e,n){const t=e.querySelector(".top"),a=e.querySelector("b"),r=()=>{e.classList.contains("ok")||e.classList.add("on")},o=()=>e.classList.remove("on");e.addEventListener("pointerdown",r,{signal:n});for(const i of["pointerup","pointerleave","pointercancel","blur"])e.addEventListener(i,o,{signal:n});e.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),r())},{signal:n}),e.addEventListener("keyup",o,{signal:n}),t.addEventListener("transitionend",i=>{i.propertyName!=="clip-path"||!e.classList.contains("on")||(e.classList.replace("on","ok"),a.textContent="Deleted",setTimeout(()=>{e.classList.remove("ok"),a.textContent="Hold to delete"},1800))},{signal:n})}return d})()},h["ink-fill"]={h:'<button class="mx-btn mx-ink">See all funds</button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-ink{background:transparent;color:var(--text-primary);box-shadow:inset 0 0 0 1.5px var(--border-strong);overflow:hidden;isolation:isolate;transition:color .3s,box-shadow .3s}
.mx-btn.mx-ink::before{content:"";position:absolute;z-index:-1;left:var(--x,50%);top:var(--y,50%);width:240%;aspect-ratio:1;border-radius:50%;corner-shape:round;background:var(--mx-color);translate:-50% -50%;scale:0;transition:scale .5s var(--ease-standard)}
.mx-btn.mx-ink:hover,.mx-btn.mx-ink:focus-visible{color:#fff;box-shadow:inset 0 0 0 1.5px var(--mx-color)}
.mx-btn.mx-ink:hover::before,.mx-btn.mx-ink:focus-visible::before{scale:1}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-ink{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-strong:#cbd0d8;--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-ink{--text-primary:#f6f7f9;--border-strong:#3a404c}
@supports(corner-shape:squircle){.mx-ink,.mx-ink *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-ink,.mx-ink *,.mx-ink ::before,.mx-ink ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-ink,.mx-ink *{box-sizing:border-box}
`,j:`function inkFill(root, signal) {
  const mark = e => {
    const r = root.getBoundingClientRect();
    root.style.setProperty('--x', e.clientX - r.left + 'px');
    root.style.setProperty('--y', e.clientY - r.top + 'px');
  };
  root.addEventListener('pointerenter', mark, { signal });
  root.addEventListener('pointerleave', mark, { signal });
}`,n:[],k:"mx-ink",p:"inkFill",f:(()=>{function d(e,n){const t=a=>{const r=e.getBoundingClientRect();e.style.setProperty("--x",a.clientX-r.left+"px"),e.style.setProperty("--y",a.clientY-r.top+"px")};e.addEventListener("pointerenter",t,{signal:n}),e.addEventListener("pointerleave",t,{signal:n})}return d})()},h["key-press"]={h:'<button class="mx-btn mx-key"><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.9 12.85c-.36 1.34-2.03 2.29-5.37 4.19-3.23 1.83-4.85 2.75-6.15 2.38a3 3 0 0 1-1.42-.84C5 17.6 5 15.74 5 12s0-5.61.96-6.58q.6-.6 1.42-.84c1.3-.37 2.92.55 6.15 2.38 3.34 1.9 5 2.85 5.36 4.2q.22.84 0 1.69Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Continue lesson</span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-key{background:none;padding:0;height:calc(var(--h) + 5px);align-items:flex-start}
.mx-btn.mx-key::before{content:"";position:absolute;inset:5px 0 0;border-radius:var(--radius-lg);background:color-mix(in srgb,var(--mx-color) 65%,#000)}
.mx-btn.mx-key span{position:relative;display:flex;align-items:center;gap:8px;height:var(--h);padding:0 var(--px);border-radius:var(--radius-lg);background:var(--mx-color);box-shadow:inset 0 1.5px rgb(255 255 255/.3);transition:translate .25s var(--ease-spring)}
.mx-btn.mx-key:hover span{translate:0 -1px}
.mx-btn.mx-key:active span{translate:0 5px;transition-duration:80ms}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-key{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--radius-lg:12px;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-key,.mx-key *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-key,.mx-key *,.mx-key ::before,.mx-key ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-key,.mx-key *{box-sizing:border-box}
`,j:"",n:[],k:"mx-key",p:"",f:null},h["light-border"]={h:'<button class="mx-btn mx-light"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 2l .54 2.4a5.4 5.4 0 0 0 4.07 4.06L22 9l-2.4.54a5.4 5.4 0 0 0-4.06 4.07L15 16l-.54-2.4a5.4 5.4 0 0 0-4.07-4.06L8 9l2.4-.54a5.4 5.4 0 0 0 4.06-4.07zM7 12l.38 1.7a3.9 3.9 0 0 0 2.91 2.92L12 17l-1.7.38a3.9 3.9 0 0 0-2.92 2.91L7 22l-.38-1.7a3.9 3.9 0 0 0-2.91-2.92L2 17l1.7-.38a3.9 3.9 0 0 0 2.92-2.91z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Go premium</button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
@property --mx-angle{syntax:"<angle>";inherits:false;initial-value:0deg}
.mx-btn.mx-light{--lap:3;background:#0b1220;box-shadow:0 6px 20px -8px var(--mx-color)}
.mx-btn.mx-light::before,.mx-btn.mx-light::after{content:"";position:absolute;inset:-1.5px;border-radius:inherit;padding:2px;background:conic-gradient(from var(--mx-angle),transparent 40%,var(--mx-color) 78%,#fff 95%,transparent);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:mx-lap calc(var(--lap)*1s) linear infinite}
.mx-btn.mx-light::after{filter:blur(6px);opacity:.8}
.mx-btn.mx-light:hover::before,.mx-btn.mx-light:hover::after{animation-duration:calc(var(--lap)*.5s)}
@keyframes mx-lap{to{--mx-angle:360deg}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-light{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
@supports(corner-shape:squircle){.mx-light,.mx-light *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-light,.mx-light *,.mx-light ::before,.mx-light ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-light,.mx-light *{box-sizing:border-box}
`,j:"",n:[],k:"mx-light",p:"",f:null},h.magnetic={h:'<button class="mx-btn mx-magnetic"><span>Start investing <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6s6 4.42 6 6-6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-magnetic{will-change:transform}
.mx-btn.mx-magnetic span{display:inline-flex;align-items:center;gap:8px;pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-magnetic{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
@supports(corner-shape:squircle){.mx-magnetic,.mx-magnetic *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-magnetic,.mx-magnetic *,.mx-magnetic ::before,.mx-magnetic ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-magnetic,.mx-magnetic *{box-sizing:border-box}
`,j:`function magnetic(root, signal) {
  const label = root.firstElementChild, reach = 80;
  const pull = parseFloat(getComputedStyle(root).getPropertyValue('--pull')) || .35;
  let at = { x: 0, y: 0 };
  const go = spring({ x: 0, y: 0 }, p => {
    at = p;
    root.style.transform = \`translate(\${p.x}px,\${p.y}px)\`;
    label.style.transform = \`translate(\${p.x * .4}px,\${p.y * .4}px)\`;
  }, { stiffness: 200, damping: 14, signal });
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = root.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2 - at.x), dy = e.clientY - (r.top + r.height / 2 - at.y);
    const near = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
    go(near ? { x: dx * pull, y: dy * pull } : { x: 0, y: 0 });
  }, { signal });
}`,n:["calm","spring"],k:"mx-magnetic",p:"magnetic",f:(()=>{function d(e,n){const t=e.firstElementChild,a=80,r=parseFloat(getComputedStyle(e).getPropertyValue("--pull"))||.35;let o={x:0,y:0};const i=k({x:0,y:0},c=>{o=c,e.style.transform=`translate(${c.x}px,${c.y}px)`,t.style.transform=`translate(${c.x*.4}px,${c.y*.4}px)`},{stiffness:200,damping:14,signal:n});addEventListener("pointermove",c=>{if(c.pointerType==="touch")return;const s=e.getBoundingClientRect(),l=c.clientX-(s.left+s.width/2-o.x),p=c.clientY-(s.top+s.height/2-o.y),u=Math.abs(l)<s.width/2+a&&Math.abs(p)<s.height/2+a;i(u?{x:l*r,y:p*r}:{x:0,y:0})},{signal:n})}return d})()},h.ripple={h:'<button class="mx-btn mx-ripple">Add money</button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-ripple{overflow:hidden;transition:scale .15s}
.mx-btn.mx-ripple:active{scale:.97}
.mx-btn.mx-ripple i{position:absolute;width:10px;height:10px;border-radius:50%;corner-shape:round;background:rgb(255 255 255/.5);translate:-50% -50%;pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-ripple{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
@supports(corner-shape:squircle){.mx-ripple,.mx-ripple *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-ripple,.mx-ripple *,.mx-ripple ::before,.mx-ripple ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-ripple,.mx-ripple *{box-sizing:border-box}
`,j:`function ripple(root, signal) {
  root.addEventListener('click', e => {
    const r = root.getBoundingClientRect(), dot = document.createElement('i');
    dot.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + 'px';
    dot.style.top = (e.clientY ? e.clientY - r.top : r.height / 2) + 'px';
    root.append(dot);
    move(dot, [{ scale: 0, opacity: 1 }, { scale: r.width / 4, opacity: 0 }], { duration: 600, easing: 'cubic-bezier(0,0,0,1)' })
      .finished.then(() => dot.remove(), () => { });
  }, { signal });
}`,n:["calm","move"],k:"mx-ripple",p:"ripple",f:(()=>{function d(e,n){e.addEventListener("click",t=>{const a=e.getBoundingClientRect(),r=document.createElement("i");r.style.left=(t.clientX?t.clientX-a.left:a.width/2)+"px",r.style.top=(t.clientY?t.clientY-a.top:a.height/2)+"px",e.append(r),v(r,[{scale:0,opacity:1},{scale:a.width/4,opacity:0}],{duration:600,easing:"cubic-bezier(0,0,0,1)"}).finished.then(()=>r.remove(),()=>{})},{signal:n})}return d})()},h["share-split"]={h:'<div class="mx-share"><button class="mx-btn main" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 6.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 5.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8.73 10.75l 6.5-3m-6.5 5.5 6.5 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Share</button><div class="set"><button style="--d:-1.5;--i:1" aria-label="Copy link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.14 10.7l.21-.22a5.07 5.07 0 1 1 7.17 7.17l-2.87 2.87a5.07 5.07 0 1 1-7.17-7.17l.47-.46m10.1-1.78.47-.46a5.07 5.07 0 1 0-7.17-7.17L7.48 6.35a5.07 5.07 0 1 0 7.17 7.17l.2-.21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--d:-.5;--i:0" aria-label="Send by message"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21.96 13c-.27 4.23-3.6 7.61-7.79 7.9-.71.04-1.44.1-2.17.1-1.6 0-3.05-.14-4.55-.71 0 0-1.89 1.47-3.75 1.17-.39-.06-.58-.1-.7-.33s0-.45.25-.91c.41-.77.67-1.55.55-2.39-.06-.44-.3-.83-.52-1.22l-.01-.02c-.64-1.07-1.15-2.3-1.23-3.6q-.08-1.26 0-2.52c.27-4.24 3.6-7.62 7.79-7.9 1.42-.1 2.91-.1 4.34 0 4.18.28 7.52 3.66 7.79 7.9.05.83.05 1.7 0 2.52ZM8.75 14.5h6.5m-6.5-5h3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--d:.5;--i:0" aria-label="Send by email"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 4h6c3.3 0 4.95 0 5.97 1.03C22 6.05 22 7.7 22 11v2c0 3.3 0 4.95-1.03 5.97C19.95 20 18.3 20 15 20H9c-3.3 0-4.95 0-5.97-1.03C2 17.95 2 16.3 2 13v-2c0-3.3 0-4.95 1.03-5.97C4.05 4 5.7 4 9 4ZM21.5 8l-7.45 3.56a5 5 0 0 1-4.1 0L2.5 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--d:1.5;--i:1" aria-label="Show QR code"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6c0-1.41 0-2.12.44-2.56S4.59 3 6 3s2.12 0 2.56.44S9 4.59 9 6s0 2.12-.44 2.56S7.41 9 6 9s-2.12 0-2.56-.44S3 7.41 3 6Zm0 12c0-1.41 0-2.12.44-2.56S4.59 15 6 15s2.12 0 2.56.44S9 16.59 9 18s0 2.12-.44 2.56S7.41 21 6 21s-2.12 0-2.56-.44S3 19.41 3 18ZM15 6c0-1.41 0-2.12.44-2.56S16.59 3 18 3s2.12 0 2.56.44S21 4.59 21 6s0 2.12-.44 2.56S19.41 9 18 9s-2.12 0-2.56-.44S15 7.41 15 6ZM3 12h6m3-9v5m9 4h-6c-1.41 0-2.12 0-2.56.44S12 13.59 12 15m0 2.77v2.77M15 15v1.5c0 1.45.78 1.5 2 1.5a1 1 0 0 1 1 1m-2 2h-1m3-6c1.41 0 2.12 0 2.56.44S21 16.59 21 18s0 2.13-.44 2.57c-.32.32-.78.4-1.56.43" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-share{display:inline-grid;place-items:center;--gap:8px}
.mx-share>*{grid-area:1/1}
.mx-share .main{border-radius:999px;corner-shape:round;transition:opacity .2s,scale .35s var(--ease-spring)}
.mx-share .set{display:flex;gap:var(--gap)}
.mx-share .set button{--h:44px;width:44px;height:44px;border:0;border-radius:50%;corner-shape:round;display:grid;place-items:center;background:var(--mx-color,var(--primary-default));color:#fff;cursor:pointer;opacity:0;visibility:hidden;translate:calc(var(--d)*-52px) 0;scale:.5;transition:translate .5s var(--ease-spring) calc(var(--i)*40ms),scale .5s var(--ease-spring) calc(var(--i)*40ms),opacity .2s,visibility .2s}
.mx-share.open .main{opacity:0;scale:.6;pointer-events:none}
.mx-share.open .set button{opacity:1;visibility:visible;translate:0;scale:1}
.mx-share .set button:hover{filter:brightness(1.12)}
.mx-share .set button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-share{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-share{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-share,.mx-share *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-share,.mx-share *,.mx-share ::before,.mx-share ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-share,.mx-share *{box-sizing:border-box}
`,j:`function shareSplit(root, signal) {
  const main = root.querySelector('.main');
  const set = open => { root.classList.toggle('open', open); main.setAttribute('aria-expanded', open); };
  main.addEventListener('click', () => set(true), { signal });
  root.querySelector('.set').addEventListener('click', () => set(false), { signal });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); main.focus(); } }, { signal });
  document.addEventListener('pointerdown', e => { if (!root.contains(e.target)) set(false); }, { signal });
}`,n:[],k:"mx-share",p:"shareSplit",f:(()=>{function d(e,n){const t=e.querySelector(".main"),a=r=>{e.classList.toggle("open",r),t.setAttribute("aria-expanded",r)};t.addEventListener("click",()=>a(!0),{signal:n}),e.querySelector(".set").addEventListener("click",()=>a(!1),{signal:n}),e.addEventListener("keydown",r=>{r.key==="Escape"&&(a(!1),t.focus())},{signal:n}),document.addEventListener("pointerdown",r=>{e.contains(r.target)||a(!1)},{signal:n})}return d})()},h["slide-to-pay"]={h:'<div class="mx-slide"><span class="fill"></span><span class="text">Slide to pay \u20B92,500</span><span class="ok" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM8 12.5l 2.5 2.5L16 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Paid</span><button aria-label="Slide to pay \u20B92,500. Press Enter to pay."><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.5 12H5m8 6s6-4.42 6-6-6-6-6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>',c:`.mx-slide{--mx-color:var(--primary-default);--p:0;position:relative;width:280px;max-width:100%;height:60px;padding:5px;border-radius:999px;corner-shape:round;background:color-mix(in srgb,var(--mx-color) 14%,var(--bg-surface));font:600 15px/1 var(--font-body);color:var(--text-primary);overflow:hidden;touch-action:none;user-select:none}
.mx-slide .fill{position:absolute;inset:5px auto 5px 5px;width:calc(50px + (100% - 60px)*var(--p));border-radius:999px;corner-shape:round;background:var(--mx-color)}
.mx-slide .text{position:absolute;inset:0;display:grid;place-items:center;padding-left:36px;opacity:calc(1 - var(--p)*1.6);background:linear-gradient(100deg,var(--text-secondary) 40%,var(--bg-surface) 50%,var(--text-secondary) 60%) 100% 0/260% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:mx-sheen 2.6s linear infinite}
.mx-slide .ok{position:absolute;inset:0;display:flex;gap:8px;align-items:center;justify-content:center;color:#fff;opacity:0;translate:0 10px;transition:opacity .3s,translate .4s var(--ease-spring)}
.mx-slide button{position:absolute;left:5px;top:5px;width:50px;height:50px;border:0;border-radius:50%;corner-shape:round;display:grid;place-items:center;background:#fff;color:var(--mx-color);box-shadow:0 2px 8px rgb(0 0 0/.2);cursor:grab;transition:opacity .2s}
.mx-slide button:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 55%,transparent);outline-offset:-3px}
.mx-slide.done .ok{opacity:1;translate:0}
.mx-slide.done button,.mx-slide.done .text{opacity:0;pointer-events:none}
@keyframes mx-sheen{to{background-position:0 0}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-slide{--primary-default:#2563eb;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--text-secondary:#4f5666;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-slide{--bg-surface:#13161c;--text-primary:#f6f7f9;--text-secondary:#cbd0d8}
@supports(corner-shape:squircle){.mx-slide,.mx-slide *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-slide,.mx-slide *,.mx-slide ::before,.mx-slide ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-slide,.mx-slide *{box-sizing:border-box}
`,j:`function slideToPay(root, signal) {
  const knob = root.querySelector('button');
  let start = null, at = 0;
  const room = () => root.clientWidth - 60;
  const go = spring({ x: 0 }, p => {
    at = p.x;
    knob.style.transform = \`translateX(\${p.x}px)\`;
    root.style.setProperty('--p', Math.max(0, p.x / room()));
  }, { stiffness: 260, damping: 24, signal });
  const pay = () => {
    go({ x: room() });
    root.classList.add('done');                         // call your payment here
    setTimeout(() => { if (!signal.aborted) { root.classList.remove('done'); go({ x: 0 }); } }, 2200);
  };
  knob.addEventListener('pointerdown', e => { start = e.clientX - at; knob.setPointerCapture(e.pointerId); }, { signal });
  knob.addEventListener('pointermove', e => { if (start !== null) go({ x: Math.min(room(), Math.max(0, e.clientX - start)) }, true); }, { signal });
  const drop = () => { if (start === null) return; start = null; at > room() * .85 ? pay() : go({ x: 0 }); };
  knob.addEventListener('pointerup', drop, { signal });
  knob.addEventListener('pointercancel', drop, { signal });
  knob.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pay(); } }, { signal });
}`,n:["calm","spring"],k:"mx-slide",p:"slideToPay",f:(()=>{function d(e,n){const t=e.querySelector("button");let a=null,r=0;const o=()=>e.clientWidth-60,i=k({x:0},l=>{r=l.x,t.style.transform=`translateX(${l.x}px)`,e.style.setProperty("--p",Math.max(0,l.x/o()))},{stiffness:260,damping:24,signal:n}),c=()=>{i({x:o()}),e.classList.add("done"),setTimeout(()=>{n.aborted||(e.classList.remove("done"),i({x:0}))},2200)};t.addEventListener("pointerdown",l=>{a=l.clientX-r,t.setPointerCapture(l.pointerId)},{signal:n}),t.addEventListener("pointermove",l=>{a!==null&&i({x:Math.min(o(),Math.max(0,l.clientX-a))},!0)},{signal:n});const s=()=>{a!==null&&(a=null,r>o()*.85?c():i({x:0}))};t.addEventListener("pointerup",s,{signal:n}),t.addEventListener("pointercancel",s,{signal:n}),t.addEventListener("keydown",l=>{l.key==="Enter"&&(l.preventDefault(),c())},{signal:n})}return d})()},h["submit-morph"]={h:'<button class="mx-btn mx-submit" data-state="idle"><span class="a">Place order</span><span class="b" aria-hidden="true"></span><span class="c" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Placed</span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-submit{border-radius:999px;corner-shape:round;overflow:hidden;transition:width .35s var(--ease-standard),background .3s}
.mx-btn.mx-submit>*{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;opacity:0;scale:.8;transition:opacity .2s,scale .35s var(--ease-spring)}
.mx-btn.mx-submit .a{position:relative;inset:auto}
.mx-btn.mx-submit[data-state=idle] .a,.mx-btn.mx-submit[data-state=busy] .b,.mx-btn.mx-submit[data-state=done] .c{opacity:1;scale:1}
.mx-btn.mx-submit[data-state=busy]{pointer-events:none}
.mx-btn.mx-submit[data-state=done]{background:#15803d}
.mx-btn.mx-submit .b::before{content:"";width:calc(var(--h)*.42);aspect-ratio:1;border-radius:50%;corner-shape:round;border:2.5px solid rgb(255 255 255/.35);border-top-color:#fff;animation:mx-turn .7s linear infinite}
.mx-btn.mx-submit .c path{stroke-dasharray:24;stroke-dashoffset:24}
.mx-btn.mx-submit[data-state=done] .c path{stroke-dashoffset:0;transition:stroke-dashoffset .35s .15s}
@keyframes mx-turn{to{rotate:1turn}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-submit{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-standard:cubic-bezier(.2,0,0,1);--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-submit,.mx-submit *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-submit,.mx-submit *,.mx-submit ::before,.mx-submit ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-submit,.mx-submit *{box-sizing:border-box}
`,j:`function submitMorph(root, signal) {
  const work = () => new Promise(done => setTimeout(done, 1500));  // swap in your request
  root.addEventListener('click', async () => {
    if (root.dataset.state !== 'idle') return;
    const wide = root.offsetWidth;
    root.style.width = wide + 'px';
    root.offsetWidth;
    root.dataset.state = 'busy';
    root.setAttribute('aria-busy', 'true');
    root.style.width = root.offsetHeight + 'px';
    await work();
    root.dataset.state = 'done';
    root.removeAttribute('aria-busy');
    root.style.width = wide + 'px';
    setTimeout(() => { if (!signal.aborted) { root.dataset.state = 'idle'; root.style.width = ''; } }, 2200);
  }, { signal });
}`,n:[],k:"mx-submit",p:"submitMorph",f:(()=>{function d(e,n){const t=()=>new Promise(a=>setTimeout(a,1500));e.addEventListener("click",async()=>{if(e.dataset.state!=="idle")return;const a=e.offsetWidth;e.style.width=a+"px",e.offsetWidth,e.dataset.state="busy",e.setAttribute("aria-busy","true"),e.style.width=e.offsetHeight+"px",await t(),e.dataset.state="done",e.removeAttribute("aria-busy"),e.style.width=a+"px",setTimeout(()=>{n.aborted||(e.dataset.state="idle",e.style.width="")},2200)},{signal:n})}return d})()},h["text-roll"]={h:'<button class="mx-btn mx-roll" aria-label="Open account"><span class="w" aria-hidden="true">Open account</span></button>',c:`.mx-btn{--mx-color:var(--primary-default);--h:44px;--px:20px;--fs:15px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--h);padding:0 var(--px);border:0;border-radius:var(--radius-md);background:var(--mx-color);color:#fff;font:600 var(--fs)/1 var(--font-body);white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.mx-btn.sm{--h:36px;--px:14px;--fs:13px}
.mx-btn.lg{--h:56px;--px:28px;--fs:17px}
.mx-btn:focus-visible{outline:3px solid color-mix(in srgb,var(--mx-color) 45%,transparent);outline-offset:2px}
.mx-btn.mx-roll{background:var(--mx-color)}
.mx-btn.mx-roll .w{display:inline-flex;overflow:hidden;line-height:1.4;height:1.4em}
.mx-btn.mx-roll i{position:relative;font-style:normal;white-space:pre;transition:transform .35s var(--ease-standard) calc(var(--i)*18ms)}
.mx-btn.mx-roll i::after{content:attr(data-c);position:absolute;left:0;top:100%}
.mx-btn.mx-roll:hover i,.mx-btn.mx-roll:focus-visible i{transform:translateY(-100%)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-roll{--primary-default:#2563eb;--radius-md:8px;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-standard:cubic-bezier(.2,0,0,1)}
@supports(corner-shape:squircle){.mx-roll,.mx-roll *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-roll,.mx-roll *,.mx-roll ::before,.mx-roll ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-roll,.mx-roll *{box-sizing:border-box}
`,j:`function textRoll(root) {
  const word = root.querySelector('.w');
  word.innerHTML = [...root.getAttribute('aria-label')].map((c, i) => \`<i data-c="\${c}" style="--i:\${i}">\${c}</i>\`).join('');
}`,n:[],k:"mx-roll",p:"textRoll",f:(()=>{function d(e){const n=e.querySelector(".w");n.innerHTML=[...e.getAttribute("aria-label")].map((t,a)=>`<i data-c="${t}" style="--i:${a}">${t}</i>`).join("")}return d})()},h["bubble-slider"]={h:'<div class="mx-balloon"><output><b>40</b></output><input type="range" min="0" max="100" value="40" aria-label="Risk level"></div>',c:`.mx-balloon{--mx-color:var(--primary-default);--p:40%;position:relative;width:280px;max-width:100%;padding-top:58px;font:600 14px/1 var(--font-body)}
.mx-balloon input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:28px;margin:0;background:linear-gradient(var(--mx-color) 0 0) 0 50%/var(--p) 6px no-repeat,linear-gradient(var(--border-default) 0 0) 0 50%/100% 6px no-repeat;border-radius:9px;corner-shape:round;cursor:grab}
.mx-balloon input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;corner-shape:round;background:#fff;border:7px solid var(--mx-color);box-shadow:0 2px 6px rgb(0 0 0/.2)}
.mx-balloon input::-moz-range-thumb{width:14px;height:14px;border-radius:50%;corner-shape:round;background:#fff;border:7px solid var(--mx-color)}
.mx-balloon input:focus-visible{outline:2px solid var(--border-focus);outline-offset:4px}
.mx-balloon output{position:absolute;top:4px;left:calc(14px + (100% - 28px)*var(--v,.4));width:46px;height:46px;margin-left:-23px;display:grid;place-items:center;color:#fff;transform-origin:50% 120%;font-variant-numeric:tabular-nums}
.mx-balloon output::before{content:"";position:absolute;inset:0;rotate:45deg;border-radius:50% 50% 4px 50%;corner-shape:round;background:var(--mx-color)}
.mx-balloon output b{position:relative;font-weight:600}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-balloon{--primary-default:#2563eb;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-default:#e2e5ea;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-balloon{--border-default:#262a33;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-balloon,.mx-balloon *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-balloon,.mx-balloon *,.mx-balloon ::before,.mx-balloon ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-balloon,.mx-balloon *{box-sizing:border-box}
`,j:`function bubbleSlider(root, signal) {
  const out = root.querySelector('output'), input = root.querySelector('input'), text = root.querySelector('b');
  let last = +input.value, rest;
  const go = spring({ r: 0 }, p => { out.style.transform = \`rotate(\${p.r}deg)\`; }, { stiffness: 120, damping: 9, signal });
  go({ r: 0 }, true);
  input.addEventListener('input', () => {
    const v = +input.value;
    text.textContent = v;
    root.style.setProperty('--v', v / 100);
    root.style.setProperty('--p', \`calc(14px + (100% - 28px) * \${v / 100})\`);
    go({ r: Math.max(-50, Math.min(50, (last - v) * 9)) });
    last = v;
    clearTimeout(rest);
    rest = setTimeout(() => go({ r: 0 }), 60);
  }, { signal });
}`,n:["calm","spring"],k:"mx-balloon",p:"bubbleSlider",f:(()=>{function d(e,n){const t=e.querySelector("output"),a=e.querySelector("input"),r=e.querySelector("b");let o=+a.value,i;const c=k({r:0},s=>{t.style.transform=`rotate(${s.r}deg)`},{stiffness:120,damping:9,signal:n});c({r:0},!0),a.addEventListener("input",()=>{const s=+a.value;r.textContent=s,e.style.setProperty("--v",s/100),e.style.setProperty("--p",`calc(14px + (100% - 28px) * ${s/100})`),c({r:Math.max(-50,Math.min(50,(o-s)*9))}),o=s,clearTimeout(i),i=setTimeout(()=>c({r:0}),60)},{signal:n})}return d})()},h["float-field"]={h:'<label class="mx-field"><input type="email" required placeholder=" " pattern="[^@\\s]+@[^@\\s]+\\.[a-z]{2,}" autocomplete="off"><span>Email address</span><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10"/><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></label>',c:`.mx-field{position:relative;display:block;width:280px;max-width:100%;font:400 16px/1.4 var(--font-body);color:var(--text-primary)}
.mx-field input{width:100%;height:56px;padding:18px 44px 0 14px;border:1px solid var(--border-input);border-radius:var(--radius-md);background:var(--bg-surface);color:inherit;font:inherit;outline:0;transition:border-color .2s,box-shadow .2s}
.mx-field input:focus{border-color:var(--border-focus);box-shadow:0 0 0 3px var(--primary-subtle)}
.mx-field span{position:absolute;left:15px;top:17px;color:var(--text-tertiary);transform-origin:left top;transition:transform .2s var(--ease-standard),color .2s;pointer-events:none}
.mx-field input:is(:focus,:not(:placeholder-shown))~span{transform:translateY(-10px) scale(.75)}
.mx-field input:focus~span{color:var(--primary-text)}
.mx-field svg{position:absolute;right:14px;top:17px;color:#16a34a}
.mx-field circle{fill:currentColor;scale:0;transform-origin:center;transition:scale .35s var(--ease-spring)}
.mx-field path{stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .1s}
.mx-field input:valid:not(:placeholder-shown)~svg circle{scale:1}
.mx-field input:valid:not(:placeholder-shown)~svg path{stroke-dashoffset:0;transition:stroke-dashoffset .35s .15s}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-field{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-input:#e2e5ea;--radius-md:8px;--bg-surface:#ffffff;--border-focus:#2563eb;--primary-subtle:#eff5ff;--text-tertiary:#6b7385;--ease-standard:cubic-bezier(.2,0,0,1);--primary-text:#1d4fd8;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-field{--text-primary:#f6f7f9;--border-input:#3a404c;--bg-surface:#13161c;--border-focus:#609afa;--primary-subtle:rgba(59,130,246,.16);--text-tertiary:#9aa2b1;--primary-text:#609afa}
@supports(corner-shape:squircle){.mx-field,.mx-field *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-field,.mx-field *,.mx-field ::before,.mx-field ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-field,.mx-field *{box-sizing:border-box}
`,j:"",n:[],k:"mx-field",p:"",f:null},h["jelly-tabs"]={h:'<div class="mx-stretch" role="radiogroup" aria-label="Period"><span class="pill"></span><button role="radio" aria-checked="true">1M</button><button role="radio" aria-checked="false">6M</button><button role="radio" aria-checked="false">1Y</button><button role="radio" aria-checked="false">5Y</button></div>',c:`.mx-stretch{--mx-color:var(--primary-default);position:relative;display:inline-flex;padding:4px;border-radius:999px;corner-shape:round;background:var(--bg-hover);font:600 14px/1 var(--font-body)}
.mx-stretch .pill{position:absolute;left:0;top:4px;bottom:4px;border-radius:999px;corner-shape:round;background:var(--mx-color)}
.mx-stretch button{position:relative;height:36px;padding:0 18px;border:0;border-radius:999px;corner-shape:round;background:none;color:var(--text-secondary);cursor:pointer;transition:color .25s}
.mx-stretch button[aria-checked=true]{color:#fff}
.mx-stretch button:focus-visible{outline:2px solid var(--border-focus);outline-offset:1px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-stretch{--primary-default:#2563eb;--bg-hover:#eef0f3;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-stretch{--bg-hover:#262a33;--text-secondary:#cbd0d8;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-stretch,.mx-stretch *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-stretch,.mx-stretch *,.mx-stretch ::before,.mx-stretch ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-stretch,.mx-stretch *{box-sizing:border-box}
`,j:`function jellyTabs(root, signal) {
  const pill = root.firstElementChild, tabs = [...root.querySelectorAll('button')], edge = { a: 0, b: 0 };
  const draw = () => { pill.style.left = Math.min(edge.a, edge.b) + 'px'; pill.style.width = Math.abs(edge.b - edge.a) + 'px'; };
  const box = t => ({ a: t.offsetLeft, b: t.offsetLeft + t.offsetWidth });
  const fast = { stiffness: 420, damping: 32, signal }, slow = { stiffness: 180, damping: 24, signal };
  const a = [fast, slow].map(o => spring({ v: 0 }, p => { edge.a = p.v; draw(); }, o));
  const b = [fast, slow].map(o => spring({ v: 0 }, p => { edge.b = p.v; draw(); }, o));
  let on = 0;
  const pick = (i, jump) => {
    const to = box(tabs[i]), right = i >= on;
    // one spring owns each edge at a time, so hand the current position over first
    a.forEach((s, n) => n === +right || s({ v: edge.a }, true));
    b.forEach((s, n) => n === +!right || s({ v: edge.b }, true));
    a[+right]({ v: edge.a }, true); b[+!right]({ v: edge.b }, true);
    a[+right]({ v: to.a }, jump); b[+!right]({ v: to.b }, jump);
    tabs.forEach((t, n) => { t.setAttribute('aria-checked', n === i); t.tabIndex = n === i ? 0 : -1; });
    on = i;
  };
  pick(0, true);
  root.addEventListener('click', e => { const i = tabs.indexOf(e.target.closest('button')); if (i >= 0) pick(i); }, { signal });
  root.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); pick((on + step + tabs.length) % tabs.length); tabs[on].focus(); }
  }, { signal });
}`,n:["calm","spring"],k:"mx-stretch",p:"jellyTabs",f:(()=>{function d(e,n){const t=e.firstElementChild,a=[...e.querySelectorAll("button")],r={a:0,b:0},o=()=>{t.style.left=Math.min(r.a,r.b)+"px",t.style.width=Math.abs(r.b-r.a)+"px"},i=m=>({a:m.offsetLeft,b:m.offsetLeft+m.offsetWidth}),c={stiffness:420,damping:32,signal:n},s={stiffness:180,damping:24,signal:n},l=[c,s].map(m=>k({v:0},f=>{r.a=f.v,o()},m)),p=[c,s].map(m=>k({v:0},f=>{r.b=f.v,o()},m));let u=0;const x=(m,f)=>{const b=i(a[m]),g=m>=u;l.forEach((y,M)=>M===+g||y({v:r.a},!0)),p.forEach((y,M)=>M===+!g||y({v:r.b},!0)),l[+g]({v:r.a},!0),p[+!g]({v:r.b},!0),l[+g]({v:b.a},f),p[+!g]({v:b.b},f),a.forEach((y,M)=>{y.setAttribute("aria-checked",M===m),y.tabIndex=M===m?0:-1}),u=m};x(0,!0),e.addEventListener("click",m=>{const f=a.indexOf(m.target.closest("button"));f>=0&&x(f)},{signal:n}),e.addEventListener("keydown",m=>{const f={ArrowRight:1,ArrowLeft:-1}[m.key];f&&(m.preventDefault(),x((u+f+a.length)%a.length),a[u].focus())},{signal:n})}return d})()},h["jelly-toggle"]={h:'<button class="mx-jelly" role="switch" aria-checked="false" aria-label="Autopay"><i></i></button>',c:`.mx-jelly{--mx-color:var(--primary-default);--p:0;position:relative;width:72px;height:42px;padding:0;border:0;border-radius:999px;corner-shape:round;background:color-mix(in srgb,var(--mx-color) calc(var(--p)*100%),var(--border-strong));cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}
.mx-jelly:focus-visible{outline:3px solid var(--border-focus);outline-offset:3px}
.mx-jelly i{position:absolute;left:4px;top:4px;width:34px;height:34px;border-radius:50%;corner-shape:round;background:#fff;box-shadow:0 2px 8px rgb(0 0 0/.25)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-jelly{--primary-default:#2563eb;--border-strong:#cbd0d8;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-jelly{--border-strong:#3a404c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-jelly,.mx-jelly *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-jelly,.mx-jelly *,.mx-jelly ::before,.mx-jelly ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-jelly,.mx-jelly *{box-sizing:border-box}
`,j:`function jellyToggle(root, signal) {
  const knob = root.firstElementChild, room = 30;
  let last = 0, from = null, moved = false;
  const go = spring({ x: 0 }, p => {
    const pull = Math.min(.32, Math.abs(p.x - last) * .07);
    last = p.x;
    knob.style.transform = \`translateX(\${p.x}px) scale(\${1 + pull},\${1 - pull * .7})\`;
    root.style.setProperty('--p', Math.min(1, Math.max(0, p.x / room)));
  }, { stiffness: 220, damping: 16, signal });
  const set = on => { root.setAttribute('aria-checked', on); go({ x: on ? room : 0 }); };
  root.addEventListener('pointerdown', e => { from = e.clientX - last; moved = false; root.setPointerCapture(e.pointerId); }, { signal });
  root.addEventListener('pointermove', e => {
    if (from === null) return;
    const x = Math.min(room + 4, Math.max(-4, e.clientX - from));
    if (Math.abs(x - last) > 3) moved = true;
    if (moved) go({ x });
  }, { signal });
  root.addEventListener('pointerup', () => { if (moved) set(last > room / 2); from = null; }, { signal });
  root.addEventListener('click', () => { if (!moved) set(root.getAttribute('aria-checked') !== 'true'); moved = false; }, { signal });
}`,n:["calm","spring"],k:"mx-jelly",p:"jellyToggle",f:(()=>{function d(e,n){const t=e.firstElementChild,a=30;let r=0,o=null,i=!1;const c=k({x:0},l=>{const p=Math.min(.32,Math.abs(l.x-r)*.07);r=l.x,t.style.transform=`translateX(${l.x}px) scale(${1+p},${1-p*.7})`,e.style.setProperty("--p",Math.min(1,Math.max(0,l.x/a)))},{stiffness:220,damping:16,signal:n}),s=l=>{e.setAttribute("aria-checked",l),c({x:l?a:0})};e.addEventListener("pointerdown",l=>{o=l.clientX-r,i=!1,e.setPointerCapture(l.pointerId)},{signal:n}),e.addEventListener("pointermove",l=>{if(o===null)return;const p=Math.min(a+4,Math.max(-4,l.clientX-o));Math.abs(p-r)>3&&(i=!0),i&&c({x:p})},{signal:n}),e.addEventListener("pointerup",()=>{i&&s(r>a/2),o=null},{signal:n}),e.addEventListener("click",()=>{i||s(e.getAttribute("aria-checked")!=="true"),i=!1},{signal:n})}return d})()},h["like-heart"]={h:'<button class="mx-like" aria-pressed="false" aria-label="Like"><span class="h" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n" aria-hidden="true"><span>128</span><span>129</span></span></button>',c:`.mx-like{--mx-color:#e11d48;display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 18px 0 14px;border:1px solid var(--border-default);border-radius:999px;corner-shape:round;background:var(--bg-surface);color:var(--text-secondary);font:600 15px/1.4 var(--font-body);cursor:pointer;-webkit-tap-highlight-color:transparent}
.mx-like:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-like .h{position:relative;display:grid;place-items:center;width:24px;height:24px}
.mx-like .h svg{grid-area:1/1;transition:color .2s}
.mx-like .h svg:nth-child(2){color:var(--mx-color);scale:0}
.mx-like[aria-pressed=true]{color:var(--text-primary)}
.mx-like[aria-pressed=true] .h svg:nth-child(2){scale:1;transition:scale .5s var(--ease-spring) .08s}
.mx-like .h::after{content:"";position:absolute;width:8px;height:8px;border-radius:50%;corner-shape:round;opacity:0;box-shadow:0 -20px 0 -1px var(--mx-color),14px -14px 0 -2px #f59e0b,20px 0 0 -1px var(--mx-color),14px 14px 0 -2px #f59e0b,0 20px 0 -1px var(--mx-color),-14px 14px 0 -2px #f59e0b,-20px 0 0 -1px var(--mx-color),-14px -14px 0 -2px #f59e0b}
.mx-like[aria-pressed=true] .h::after{animation:mx-burst .6s var(--ease-enter)}
.mx-like .n{display:grid;height:1.4em;overflow:hidden;font-variant-numeric:tabular-nums}
.mx-like .n span{transition:translate .35s var(--ease-standard)}
.mx-like[aria-pressed=true] .n span{translate:0 -100%}
@keyframes mx-burst{0%{scale:.2;opacity:1}60%{opacity:1}to{scale:1.35;opacity:0}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-like{--border-default:#e2e5ea;--bg-surface:#ffffff;--text-secondary:#4f5666;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-focus:#2563eb;--text-primary:#13161c;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--ease-enter:cubic-bezier(0,0,0,1);--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-like{--border-default:#262a33;--bg-surface:#13161c;--text-secondary:#cbd0d8;--border-focus:#609afa;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-like,.mx-like *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-like,.mx-like *,.mx-like ::before,.mx-like ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-like,.mx-like *{box-sizing:border-box}
`,j:`function likeHeart(root, signal) {
  root.addEventListener('click', () => root.setAttribute('aria-pressed', root.getAttribute('aria-pressed') !== 'true'), { signal });
}`,n:[],k:"mx-like",p:"likeHeart",f:(()=>{function d(e,n){e.addEventListener("click",()=>e.setAttribute("aria-pressed",e.getAttribute("aria-pressed")!=="true"),{signal:n})}return d})()},h["menu-cross"]={h:'<div class="mx-morph"><button aria-pressed="false" aria-label="Menu"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="m1" d="M5 12h14"/><path class="m2" d="M5 12h14"/><path class="m3" d="M5 12h14"/></svg></button><button aria-pressed="false" aria-label="Play"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path class="p1" d="M7 5 L13 8.5 L13 15.5 L7 19 Z"/><path class="p2" d="M12.9 8.45 L19 12 L19 12 L12.9 15.55 Z"/></svg></button><button aria-pressed="false" aria-label="Expand"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="u1" d="M12 5v14"/><path class="u2" d="M5 12h14"/></svg></button></div>',c:`.mx-morph{display:flex;gap:14px}
.mx-morph button{width:56px;height:56px;display:grid;place-items:center;border:1px solid var(--border-default);border-radius:var(--radius-xl);background:var(--bg-surface);color:var(--text-primary);cursor:pointer;transition:background .2s,scale .2s}
.mx-morph button:hover{background:var(--bg-hover)}
.mx-morph button:active{scale:.94}
.mx-morph button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-morph svg *{transform-origin:center;transition:all .35s var(--ease-standard)}
.mx-morph .m1{transform:translateY(-6px)}.mx-morph .m3{transform:translateY(6px)}
.mx-morph [aria-pressed=true] .m1{transform:rotate(45deg)}
.mx-morph [aria-pressed=true] .m2{transform:scaleX(0);opacity:0}
.mx-morph [aria-pressed=true] .m3{transform:rotate(-45deg)}
.mx-morph .p1{d:path("M7 5 L13 8.5 L13 15.5 L7 19 Z")}
.mx-morph .p2{d:path("M12.9 8.45 L19 12 L19 12 L12.9 15.55 Z")}
.mx-morph [aria-pressed=true] .p1{d:path("M6 5 L10 5 L10 19 L6 19 Z")}
.mx-morph [aria-pressed=true] .p2{d:path("M14 5 L18 5 L18 19 L14 19 Z")}
.mx-morph [aria-pressed=true] .u1{transform:rotate(90deg)}
.mx-morph [aria-pressed=true] .u2{transform:rotate(180deg)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-morph{--border-default:#e2e5ea;--radius-xl:16px;--bg-surface:#ffffff;--text-primary:#13161c;--bg-hover:#eef0f3;--border-focus:#2563eb;--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-morph{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--bg-hover:#262a33;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-morph,.mx-morph *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-morph,.mx-morph *,.mx-morph ::before,.mx-morph ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-morph,.mx-morph *{box-sizing:border-box}
`,j:`function menuCross(root, signal) {
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }, { signal });
}`,n:[],k:"mx-morph",p:"menuCross",f:(()=>{function d(e,n){e.addEventListener("click",t=>{const a=t.target.closest("button");a&&a.setAttribute("aria-pressed",a.getAttribute("aria-pressed")!=="true")},{signal:n})}return d})()},h["quantity-roll"]={h:'<div class="mx-qty" role="group" aria-label="Quantity"><button aria-label="Remove one" disabled><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><output><span>1</span></output><button aria-label="Add one"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m8-8H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>',c:`.mx-qty{--mx-color:var(--primary-default);display:inline-flex;align-items:center;height:48px;padding:4px;border-radius:999px;corner-shape:round;background:var(--bg-surface);border:1px solid var(--border-default);font:600 18px/1 var(--font-body);color:var(--text-primary)}
.mx-qty button{display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;corner-shape:round;background:color-mix(in srgb,var(--mx-color) 12%,transparent);color:color-mix(in srgb,var(--mx-color) 72%,var(--text-primary));cursor:pointer;transition:scale .2s var(--ease-spring),opacity .2s}
.mx-qty button:active{scale:.86}
.mx-qty button:disabled{opacity:.35;cursor:default}
.mx-qty button:focus-visible{outline:2px solid var(--border-focus);outline-offset:1px}
.mx-qty output{position:relative;width:52px;height:38px;overflow:hidden;font-variant-numeric:tabular-nums}
.mx-qty output span{position:absolute;inset:0;display:grid;place-items:center}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-qty{--primary-default:#2563eb;--bg-surface:#ffffff;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-qty{--bg-surface:#13161c;--border-default:#262a33;--text-primary:#f6f7f9;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-qty,.mx-qty *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-qty,.mx-qty *,.mx-qty ::before,.mx-qty ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-qty,.mx-qty *{box-sizing:border-box}
`,j:`function quantityRoll(root, signal) {
  const [less, out, more] = root.children;
  let n = 1;
  const step = d => {
    n += d;
    const old = out.lastElementChild, now = document.createElement('span');
    now.textContent = n;
    out.append(now);
    move(old, [{ transform: 'none', opacity: 1 }, { transform: \`translateY(\${-d * 100}%)\`, opacity: 0 }], { duration: 280 }).finished.then(() => old.remove(), () => { });
    move(now, [{ transform: \`translateY(\${d * 100}%)\`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280 });
    less.disabled = n < 2; more.disabled = n > 98;
  };
  less.addEventListener('click', () => step(-1), { signal });
  more.addEventListener('click', () => step(1), { signal });
}`,n:["calm","move"],k:"mx-qty",p:"quantityRoll",f:(()=>{function d(e,n){const[t,a,r]=e.children;let o=1;const i=c=>{o+=c;const s=a.lastElementChild,l=document.createElement("span");l.textContent=o,a.append(l),v(s,[{transform:"none",opacity:1},{transform:`translateY(${-c*100}%)`,opacity:0}],{duration:280}).finished.then(()=>s.remove(),()=>{}),v(l,[{transform:`translateY(${c*100}%)`,opacity:0},{transform:"none",opacity:1}],{duration:280}),t.disabled=o<2,r.disabled=o>98};t.addEventListener("click",()=>i(-1),{signal:n}),r.addEventListener("click",()=>i(1),{signal:n})}return d})()},h["reaction-bar"]={h:'<div class="mx-react"><div class="mx-bar" role="menu"><button role="menuitem" style="--i:0;--c:#2563eb" aria-label="Agree"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12.5v6c0 .46 0 .7.04.89a2 2 0 0 0 1.57 1.57c.2.04.43.04.89.04s.7 0 .89-.04a2 2 0 0 0 1.57-1.57c.04-.2.04-.43.04-.89v-6c0-.46 0-.7-.04-.89a2 2 0 0 0-1.57-1.57C5.19 10 4.96 10 4.5 10s-.7 0-.89.04a2 2 0 0 0-1.57 1.57c-.04.2-.04.43-.04.89ZM14 10h5.51A2.5 2.5 0 0 1 22 12.49q0 1.51-.41 2.96l-.66 2.29A4.5 4.5 0 0 1 16.61 21H13.5c-2.8 0-5.67-1.17-6.5-2v-7c0-1 1.23-2.73 3-4.5 1.38-1.38 1.73-2.61 1.87-3.5.09-.58.55-1 1.13-1 1 0 2.5 1 2.5 3s-1 3-1.5 4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button role="menuitem" style="--i:1;--c:#e11d48" aria-label="Love"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button role="menuitem" style="--i:2;--c:#d97706" aria-label="Clap"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.4 10.87a1.23 1.23 0 0 1 1.69 0c.46.45.46 1.18 0 1.63l-1.13 1.08m-.56-2.71 1.12-1.09c.47-.45.47-1.18 0-1.63a1.23 1.23 0 0 0-1.69 0l-.84.82m1.4 1.9-3.1 2.98M18 8.97c.46-.45.46-1.18 0-1.63a1.23 1.23 0 0 0-1.7 0l-4.76 4.6v-1.77c0-.77-.7-1.37-1.5-1.29-.6.07-1.09.52-1.18 1.11l-.56 4.45c-.1.85-.66 1.8-1.29 2.4m10.99-7.87-2.82 2.71M12.35 22l.66-.63q.47-.44 1.13-.48c.49-.03 1.13-.1 1.52-.27.68-.29 1.3-.88 2.52-2.06l3.47-3.35c.47-.45.47-1.18 0-1.63a1.23 1.23 0 0 0-1.7 0m-2.53 2.45 2.54-2.45M13.48 4.1c.5-.48.5-1.26 0-1.74a1.26 1.26 0 0 0-1.76 0l-4.99 4.9V5.38c0-.82-.72-1.46-1.55-1.37a1.4 1.4 0 0 0-1.24 1.18l-.6 4.75c-.1.91-.68 1.91-1.34 2.56m11.48-8.4.89-.87a1.26 1.26 0 0 1 1.76 0q.37.38.37.87m-3.02 0L11 6.54" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button role="menuitem" style="--i:3;--c:#ea580c" aria-label="Fire"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.86 22c12.22-3 5.37-15-2.94-20-.97 3.5-2.44 4.5-5.38 8-3.88 4.63-1.95 10 3.43 12-.82-1-2.92-3.1-1.47-6 .5-1 1.5-2 1-4 .98.5 3 1 3.5 3.5.81-1 1.66-3.1.88-5.5 6.12 4.5 3.62 9 .98 12Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button role="menuitem" style="--i:4;--c:#0d9488" aria-label="Celebrate"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im569" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 10.5l 7 7m-9-2 4 4M16 8l3-3m2.88 1h-.13M22 6a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-1.12 7.25h-.13m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-2.87-11H18m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-7.12 1H11m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM14.2 2c.4.67.72 2.4-1.2 4m9 3.8c-.67-.4-2.4-.72-4 1.2" stroke="#fff"/><path d="M4.19 14.31l 1.47-3.3C6.78 8.47 7.34 7.22 8.4 7.02c1.08-.2 2.06.77 4 2.72l1.84 1.84c1.95 1.94 2.93 2.92 2.73 4-.2 1.07-1.46 1.63-3.98 2.75l-3.31 1.47c-4.17 1.86-6.26 2.79-7.27 1.77-1.02-1-.09-3.1 1.77-7.27Z" fill="#fff" stroke="#fff"/><clipPath id="im569c"><path d="M4.19 14.31l 1.47-3.3C6.78 8.47 7.34 7.22 8.4 7.02c1.08-.2 2.06.77 4 2.72l1.84 1.84c1.95 1.94 2.93 2.92 2.73 4-.2 1.07-1.46 1.63-3.98 2.75l-3.31 1.47c-4.17 1.86-6.26 2.79-7.27 1.77-1.02-1-.09-3.1 1.77-7.27Z"/></clipPath><path d="M6.5 10.5l 7 7m-9-2 4 4M16 8l3-3m2.88 1h-.13M22 6a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-1.12 7.25h-.13m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-2.87-11H18m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-7.12 1H11m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM14.2 2c.4.67.72 2.4-1.2 4m9 3.8c-.67-.4-2.4-.72-4 1.2" stroke="#000" clip-path="url(#im569c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im569)"/></svg></button></div><button class="main" aria-expanded="false"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM8 15a5 5 0 0 0 4 2 5 5 0 0 0 4-2m-.37-6.61v.53m-7.26-.53v.53m.38-.17c0-.41-.17-.75-.37-.75-.21 0-.38.34-.38.75s.17.75.38.75.37-.34.37-.75Zm7.25 0c0-.41-.17-.75-.37-.75-.21 0-.38.34-.38.75s.17.75.38.75.37-.34.37-.75Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>React</b></button></div>',c:`.mx-react{position:relative;display:inline-block;padding-top:70px;font:600 14px/1 var(--font-body)}
.mx-react .main{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border:1px solid var(--border-default);border-radius:999px;corner-shape:round;background:var(--bg-surface);color:var(--text-primary);cursor:pointer}
.mx-react .mx-bar{position:absolute;left:50%;top:0;translate:-50% 0;display:flex;align-items:flex-end;gap:4px;height:56px;padding:6px;border-radius:999px;corner-shape:round;background:var(--bg-surface-raised);box-shadow:var(--shadow-4),0 0 0 1px var(--border-subtle);opacity:0;visibility:hidden;scale:.6;transform-origin:50% 120%;transition:scale .3s var(--ease-standard),opacity .15s,visibility .15s}
.mx-react.open .mx-bar{opacity:1;visibility:visible;scale:1;transition:scale .45s var(--ease-spring),opacity .15s}
.mx-react .mx-bar button{width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;corner-shape:round;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);cursor:pointer;transform-origin:50% 100%;translate:0 30px;scale:.3;transition:scale .3s var(--ease-spring),translate .3s var(--ease-spring),margin .3s var(--ease-standard)}
.mx-react.open .mx-bar button{translate:0;scale:1;transition-delay:calc(var(--i)*35ms)}
.mx-react.open .mx-bar button:is(:hover,:focus-visible){scale:1.5;margin:0 12px;transition-delay:0s}
.mx-react button:focus-visible{outline:3px solid var(--border-focus);outline-offset:1px}
.mx-react .main span{display:grid}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-react{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-default:#e2e5ea;--bg-surface:#ffffff;--text-primary:#13161c;--bg-surface-raised:#ffffff;--shadow-4:0 8px 16px -4px rgba(16,24,40,.08), 0 20px 32px -8px rgba(16,24,40,.14);--border-subtle:#eef0f3;--ease-standard:cubic-bezier(.2,0,0,1);--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-react{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--bg-surface-raised:#1b1f26;--shadow-4:0 8px 16px -4px rgba(0,0,0,0.21), 0 20px 32px -8px rgba(0,0,0,0.36);--border-subtle:#1b1f26;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-react,.mx-react *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-react,.mx-react *,.mx-react ::before,.mx-react ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-react,.mx-react *{box-sizing:border-box}
`,j:`function reactionBar(root, signal) {
  const main = root.querySelector('.main'), icon = main.querySelector('.ic'), word = main.querySelector('b');
  const set = open => { root.classList.toggle('open', open); main.setAttribute('aria-expanded', open); };
  main.addEventListener('click', () => set(!root.classList.contains('open')), { signal });
  root.querySelector('.mx-bar').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const from = b.getBoundingClientRect(), to = icon.getBoundingClientRect();
    icon.innerHTML = b.innerHTML;
    icon.style.color = getComputedStyle(b).color;
    word.textContent = b.getAttribute('aria-label');
    move(icon, [{ transform: \`translate(\${from.left - to.left}px,\${from.top - to.top}px) scale(1.6)\` }, { transform: 'none' }], { duration: 450 });
    set(false);
    if (e.detail === 0) main.focus();
  }, { signal });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); main.focus(); } }, { signal });
}`,n:["calm","move"],k:"mx-react",p:"reactionBar",f:(()=>{function d(e,n){const t=e.querySelector(".main"),a=t.querySelector(".ic"),r=t.querySelector("b"),o=i=>{e.classList.toggle("open",i),t.setAttribute("aria-expanded",i)};t.addEventListener("click",()=>o(!e.classList.contains("open")),{signal:n}),e.querySelector(".mx-bar").addEventListener("click",i=>{const c=i.target.closest("button");if(!c)return;const s=c.getBoundingClientRect(),l=a.getBoundingClientRect();a.innerHTML=c.innerHTML,a.style.color=getComputedStyle(c).color,r.textContent=c.getAttribute("aria-label"),v(a,[{transform:`translate(${s.left-l.left}px,${s.top-l.top}px) scale(1.6)`},{transform:"none"}],{duration:450}),o(!1),i.detail===0&&t.focus()},{signal:n}),e.addEventListener("keydown",i=>{i.key==="Escape"&&(o(!1),t.focus())},{signal:n})}return d})()},h["search-expand"]={h:'<div class="mx-find"><input type="text" placeholder="Search funds" aria-label="Search funds" tabindex="-1"><button aria-label="Open search" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.2"/><line class="a" x1="15.6" y1="15.6" x2="20" y2="20"/><line class="b" x1="18" y1="6" x2="6" y2="18"/></svg></button></div>',c:`.mx-find{position:relative;display:inline-flex;width:48px;height:48px;border-radius:999px;corner-shape:round;background:var(--bg-surface);border:1px solid var(--border-default);overflow:hidden;transition:width .45s var(--ease-standard),border-color .2s}
.mx-find.open{width:280px}
.mx-find:focus-within{border-color:var(--border-focus)}
.mx-find input{position:absolute;inset:0;width:100%;padding:0 52px 0 20px;border:0;background:none;color:var(--text-primary);font:400 16px/1 var(--font-body);outline:0;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}
.mx-find.open input{opacity:1;visibility:visible;transition-delay:.15s}
.mx-find button{position:absolute;right:0;top:0;width:46px;height:46px;display:grid;place-items:center;border:0;border-radius:50%;corner-shape:round;background:none;color:var(--text-primary);cursor:pointer}
.mx-find button:focus-visible{outline:2px solid var(--border-focus);outline-offset:-4px}
.mx-find :is(circle,line){transition:all .4s var(--ease-standard)}
.mx-find circle{stroke-dasharray:40;stroke-dashoffset:0}
.mx-find .b{stroke-dasharray:18;stroke-dashoffset:18}
.mx-find.open circle{stroke-dashoffset:40}
.mx-find.open .a{transform:translate(-2px,-2px) scale(2.727);transform-origin:20px 20px;transform-box:view-box;stroke-width:.7}
.mx-find.open .b{stroke-dashoffset:0}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-find{--bg-surface:#ffffff;--border-default:#e2e5ea;--ease-standard:cubic-bezier(.2,0,0,1);--border-focus:#2563eb;--text-primary:#13161c;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-find{--bg-surface:#13161c;--border-default:#262a33;--border-focus:#609afa;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-find,.mx-find *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-find,.mx-find *,.mx-find ::before,.mx-find ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-find,.mx-find *{box-sizing:border-box}
`,j:`function searchExpand(root, signal) {
  const [input, button] = root.children;
  const set = open => {
    root.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    button.setAttribute('aria-label', open ? 'Close search' : 'Open search');
    input.tabIndex = open ? 0 : -1;
    if (!open) input.value = '';
  };
  button.addEventListener('click', e => { const open = !root.classList.contains('open'); set(open); if (open && e.isTrusted) input.focus(); }, { signal });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); button.focus(); } }, { signal });
}`,n:[],k:"mx-find",p:"searchExpand",f:(()=>{function d(e,n){const[t,a]=e.children,r=o=>{e.classList.toggle("open",o),a.setAttribute("aria-expanded",o),a.setAttribute("aria-label",o?"Close search":"Open search"),t.tabIndex=o?0:-1,o||(t.value="")};a.addEventListener("click",o=>{const i=!e.classList.contains("open");r(i),i&&o.isTrusted&&t.focus()},{signal:n}),e.addEventListener("keydown",o=>{o.key==="Escape"&&(r(!1),a.focus())},{signal:n})}return d})()},h["star-rating"]={h:'<fieldset class="mx-stars" aria-label="Rate your experience"><div class="mx-row"><label style="--i:0"><input type="radio" name="mx-star" value="1" aria-label="1 star"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label><label style="--i:1"><input type="radio" name="mx-star" value="2" aria-label="2 stars"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label><label style="--i:2"><input type="radio" name="mx-star" value="3" aria-label="3 stars"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label><label style="--i:3"><input type="radio" name="mx-star" value="4" aria-label="4 stars"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label><label style="--i:4"><input type="radio" name="mx-star" value="5" aria-label="5 stars"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 2.9c.46.67 1.15 1.8 1.85 3.15.54 1.03.82 1.54 1.2 1.82.4.28.96.36 2.1.53 1.57.24 2.73.5 3.4.66.38.09.65.44.65.84a1 1 0 0 1-.24.61c-.7.77-1.41 1.57-2.29 2.45-.86.86-1.3 1.3-1.44 1.77-.15.47-.05 1.05.16 2.22q.29 1.52.5 3.47c.06.58-.4 1.08-.98 1.08q-.08 0-.17-.02-.73-.17-3.42-1.76c-1.05-.62-1.57-.93-2.12-.93s-1.07.31-2.13.93Q7.2 21.3 6.46 21.48l-.17.02c-.58 0-1.04-.5-.98-1.08.13-1.29.32-2.48.5-3.47.2-1.17.31-1.75.16-2.22s-.58-.9-1.44-1.77c-.88-.88-1.6-1.68-2.3-2.45A1 1 0 0 1 2 9.9c0-.4.27-.75.65-.84.67-.17 1.83-.42 3.4-.66 1.14-.17 1.7-.25 2.1-.53.38-.28.66-.8 1.2-1.82.7-1.34 1.4-2.48 1.85-3.15.18-.26.48-.4.8-.4s.62.14.8.4Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label></div><output>How was it?</output></fieldset>',c:`.mx-stars{border:0;margin:0;padding:0;text-align:center;font:500 14px/1.4 var(--font-body);color:var(--text-secondary)}
.mx-stars .mx-row{display:flex;justify-content:center}
.mx-stars label{position:relative;display:grid;padding:6px;color:var(--border-strong);cursor:pointer;border-radius:12px}
.mx-stars label:has(:focus-visible){outline:2px solid var(--border-focus)}
.mx-stars input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.mx-stars svg{grid-area:1/1}
.mx-stars svg:last-child{color:#f59e0b;scale:0;rotate:-72deg;transition:scale .2s,rotate .2s}
.mx-stars label.on svg:last-child{scale:1;rotate:0deg;transition:scale .4s var(--ease-spring) calc(var(--i)*50ms),rotate .4s var(--ease-spring) calc(var(--i)*50ms)}
.mx-stars output{display:block;height:1.4em;margin-top:6px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-stars{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--border-strong:#cbd0d8;--border-focus:#2563eb;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-stars{--text-secondary:#cbd0d8;--border-strong:#3a404c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-stars,.mx-stars *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-stars,.mx-stars *,.mx-stars ::before,.mx-stars ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-stars,.mx-stars *{box-sizing:border-box}
`,j:`function starRating(root, signal) {
  const words = ['Poor', 'Not great', 'Okay', 'Good', 'Loved it'], out = root.querySelector('output');
  root.addEventListener('change', e => {
    const n = +e.target.value;
    root.querySelectorAll('label').forEach((l, i) => l.classList.toggle('on', i < n));
    out.textContent = words[n - 1];
    move(out, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 250 });
  }, { signal });
}`,n:["calm","move"],k:"mx-stars",p:"starRating",f:(()=>{function d(e,n){const t=["Poor","Not great","Okay","Good","Loved it"],a=e.querySelector("output");e.addEventListener("change",r=>{const o=+r.target.value;e.querySelectorAll("label").forEach((i,c)=>i.classList.toggle("on",c<o)),a.textContent=t[o-1],v(a,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:250})},{signal:n})}return d})()},h["theme-switch"]={h:'<button class="mx-sky" role="switch" aria-checked="false" aria-label="Dark theme"><span class="cloud"></span><span class="star"></span><span class="knob"></span></button>',c:`.mx-sky{position:relative;width:104px;height:48px;padding:0;border:0;border-radius:999px;corner-shape:round;background:linear-gradient(#38a3f1,#9bd7ff);overflow:hidden;cursor:pointer;box-shadow:inset 0 2px 6px rgb(0 0 0/.25);-webkit-tap-highlight-color:transparent}
.mx-sky:focus-visible{outline:3px solid var(--border-focus);outline-offset:3px}
.mx-sky::before{content:"";position:absolute;inset:0;background:linear-gradient(#0b1533,#1e3a6e);opacity:0;transition:opacity .5s}
.mx-sky .knob{position:absolute;left:5px;top:5px;width:38px;height:38px;border-radius:50%;corner-shape:round;background:#fbbf24;box-shadow:0 0 0 9px rgb(255 255 255/.2),0 0 0 19px rgb(255 255 255/.12);overflow:hidden;transition:translate .6s var(--ease-spring),background .4s}
.mx-sky .knob::after{content:"";position:absolute;inset:0;border-radius:50%;corner-shape:round;background:#1a3260;translate:110% -40%;transition:translate .5s var(--ease-standard)}
.mx-sky .cloud{position:absolute;right:10px;bottom:-4px;width:20px;height:20px;border-radius:50%;corner-shape:round;background:#fff;box-shadow:-16px 6px 0 2px #fff,12px 4px 0 3px #fff,-30px 12px 0 2px #fff;transition:translate .5s var(--ease-standard)}
.mx-sky .star{position:absolute;left:18px;top:12px;width:3px;height:3px;border-radius:50%;corner-shape:round;background:#fff;box-shadow:16px 12px 0 -.5px #fff,26px -3px 0 0 #fff,6px 20px 0 -.5px #fff,34px 18px 0 -.3px #fff;translate:0 -46px;transition:translate .6s var(--ease-spring)}
.mx-sky[aria-checked=true]::before{opacity:1}
.mx-sky[aria-checked=true] .knob{translate:56px 0;background:#e6ecf5}
.mx-sky[aria-checked=true] .knob::after{translate:34% -14%}
.mx-sky[aria-checked=true] .cloud{translate:0 40px}
.mx-sky[aria-checked=true] .star{translate:0}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-sky{--border-focus:#2563eb;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-sky{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-sky,.mx-sky *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-sky,.mx-sky *,.mx-sky ::before,.mx-sky ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-sky,.mx-sky *{box-sizing:border-box}
`,j:`function themeSwitch(root, signal) {
  root.addEventListener('click', () => root.setAttribute('aria-checked', root.getAttribute('aria-checked') !== 'true'), { signal });
}`,n:[],k:"mx-sky",p:"themeSwitch",f:(()=>{function d(e,n){e.addEventListener("click",()=>e.setAttribute("aria-checked",e.getAttribute("aria-checked")!=="true"),{signal:n})}return d})()},h["todo-strike"]={h:'<div class="mx-todo"><div class="mx-bar"><i></i></div><label><input type="checkbox" checked><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M5.5 11.5l3.6 3.5L16.5 7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Verify your PAN</span></label><label><input type="checkbox"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M5.5 11.5l3.6 3.5L16.5 7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Add a bank account</span></label><label><input type="checkbox"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M5.5 11.5l3.6 3.5L16.5 7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Start your first SIP</span></label></div>',c:`.mx-todo{width:280px;max-width:100%;padding:18px;border:1px solid var(--border-default);border-radius:var(--radius-xl);background:var(--bg-surface);font:500 15px/1.4 var(--font-body);color:var(--text-primary)}
.mx-todo .mx-bar{height:6px;margin-bottom:12px;border-radius:9px;corner-shape:round;background:var(--bg-hover);overflow:hidden}
.mx-todo .mx-bar i{display:block;height:100%;border-radius:9px;corner-shape:round;background:var(--primary-default);transform-origin:left;scale:var(--p,.34) 1;transition:scale .5s var(--ease-standard),background .3s}
.mx-todo.all .mx-bar i{background:#16a34a}
.mx-todo label{display:flex;align-items:center;gap:12px;min-height:44px;cursor:pointer}
.mx-todo input{position:absolute;opacity:0}
.mx-todo svg{flex:none;border-radius:7px;box-shadow:inset 0 0 0 1.5px var(--border-strong);transition:background .2s,box-shadow .2s,scale .3s var(--ease-spring)}
.mx-todo path{stroke-dasharray:18;stroke-dashoffset:18;transition:stroke-dashoffset .25s}
.mx-todo :checked+svg{background:var(--primary-default);box-shadow:none}
.mx-todo :checked+svg path{stroke-dashoffset:0}
.mx-todo label:active svg{scale:.85}
.mx-todo :focus-visible+svg{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-todo span{background:linear-gradient(currentColor 0 0) 0 55%/0 1.5px no-repeat;transition:background-size .3s var(--ease-standard),color .3s}
.mx-todo :checked~span{background-size:100% 1.5px;color:var(--text-tertiary)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-todo{--border-default:#e2e5ea;--radius-xl:16px;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--bg-hover:#eef0f3;--primary-default:#2563eb;--ease-standard:cubic-bezier(.2,0,0,1);--border-strong:#cbd0d8;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb;--text-tertiary:#6b7385}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-todo{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--bg-hover:#262a33;--border-strong:#3a404c;--border-focus:#609afa;--text-tertiary:#9aa2b1}
@supports(corner-shape:squircle){.mx-todo,.mx-todo *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-todo,.mx-todo *,.mx-todo ::before,.mx-todo ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-todo,.mx-todo *{box-sizing:border-box}
`,j:`function todoStrike(root, signal) {
  const boxes = [...root.querySelectorAll('input')];
  root.addEventListener('change', () => {
    const p = boxes.filter(b => b.checked).length / boxes.length;
    root.style.setProperty('--p', p);
    root.classList.toggle('all', p === 1);
  }, { signal });
}`,n:[],k:"mx-todo",p:"todoStrike",f:(()=>{function d(e,n){const t=[...e.querySelectorAll("input")];e.addEventListener("change",()=>{const a=t.filter(r=>r.checked).length/t.length;e.style.setProperty("--p",a),e.classList.toggle("all",a===1)},{signal:n})}return d})()},h["balance-reveal"]={h:'<div class="mx-bal" data-value="\u20B92,80,550.40"><div>Total balance<b aria-live="polite">\u20B9\u2022\u2022\u2022\u2022\u2022\u2022</b></div><button aria-label="Show balance" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21.54 11.05c.3.42.46.63.46.95s-.15.53-.46.96C20.18 14.87 16.7 19 12 19s-8.18-4.13-9.54-6.04c-.3-.43-.46-.64-.46-.96s.15-.53.46-.95C3.82 9.13 7.3 5 12 5s8.18 4.13 9.54 6.05ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 8s-4 6-10 6S2 8 2 8m13 5.5 1.5 2.5m3.5-5 2 2M2 13l2-2m5 2.5L7.5 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>',c:`.mx-bal{display:inline-flex;align-items:center;gap:14px;padding:18px 20px;border-radius:var(--radius-2xl);border:1px solid var(--border-default);background:var(--bg-surface);font:500 13px/1.4 var(--font-body);color:var(--text-tertiary)}
.mx-bal b{display:block;min-width:7.6em;font:600 28px/1.25 var(--font-body);letter-spacing:-.02em;color:var(--text-primary);font-variant-numeric:tabular-nums}
.mx-bal button{width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;corner-shape:round;background:var(--bg-hover);color:var(--text-secondary);cursor:pointer}
.mx-bal button:focus-visible{outline:2px solid var(--border-focus);outline-offset:2px}
.mx-bal svg{grid-area:1/1;transition:scale .3s var(--ease-spring),opacity .2s}
.mx-bal svg:last-child,.mx-bal.show svg:first-child{scale:.4;opacity:0}
.mx-bal.show svg:last-child{scale:1;opacity:1}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-bal{--radius-2xl:24px;--border-default:#e2e5ea;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-tertiary:#6b7385;--text-primary:#13161c;--bg-hover:#eef0f3;--text-secondary:#4f5666;--border-focus:#2563eb;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-bal{--border-default:#262a33;--bg-surface:#13161c;--text-tertiary:#9aa2b1;--text-primary:#f6f7f9;--bg-hover:#262a33;--text-secondary:#cbd0d8;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-bal,.mx-bal *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-bal,.mx-bal *,.mx-bal ::before,.mx-bal ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-bal,.mx-bal *{box-sizing:border-box}
`,j:`function balanceReveal(root, signal) {
  const out = root.querySelector('b'), button = root.querySelector('button'), value = root.dataset.value;
  let id;
  button.addEventListener('click', () => {
    const show = root.classList.toggle('show');
    button.setAttribute('aria-pressed', show);
    button.setAttribute('aria-label', show ? 'Hide balance' : 'Show balance');
    clearInterval(id);
    if (!show) {
      out.textContent = '\u20B9\u2022\u2022\u2022\u2022\u2022\u2022';
      move(out, [{ filter: 'blur(8px)', opacity: .3 }, { filter: 'none', opacity: 1 }], { duration: 250 });
      return;
    }
    let step = calm() ? 99 : 0;
    const draw = () => {
      const fixed = Math.floor(step++ / 2);
      out.textContent = [...value].map((c, i) => i < fixed || !/\\d/.test(c) ? c : Math.floor(Math.random() * 10)).join('');
      if (fixed >= value.length) clearInterval(id);
    };
    id = setInterval(draw, 30); draw();
  }, { signal });
  signal.addEventListener('abort', () => clearInterval(id));
}`,n:["calm","move"],k:"mx-bal",p:"balanceReveal",f:(()=>{function d(e,n){const t=e.querySelector("b"),a=e.querySelector("button"),r=e.dataset.value;let o;a.addEventListener("click",()=>{const i=e.classList.toggle("show");if(a.setAttribute("aria-pressed",i),a.setAttribute("aria-label",i?"Hide balance":"Show balance"),clearInterval(o),!i){t.textContent="\u20B9\u2022\u2022\u2022\u2022\u2022\u2022",v(t,[{filter:"blur(8px)",opacity:.3},{filter:"none",opacity:1}],{duration:250});return}let c=C()?99:0;const s=()=>{const l=Math.floor(c++/2);t.textContent=[...r].map((p,u)=>u<l||!/\d/.test(p)?p:Math.floor(Math.random()*10)).join(""),l>=r.length&&clearInterval(o)};o=setInterval(s,30),s()},{signal:n}),n.addEventListener("abort",()=>clearInterval(o))}return d})()},h["bank-card"]={h:'<button class="mx-card" aria-label="Flip the card"><span class="in"><span class="f"><span class="mx-row"><b>Mudra</b><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 18a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM8.25 14.5c2-2 5.5-2 7.5 0m2.75-3c-3.77-3.33-9-3.33-13 0M2 8.5c6.32-5.33 13.68-5.33 20 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="mx-chip"></span><span class="num">\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 4821</span><span class="mx-row"><span>Asha Rao</span><span>09/29</span></span></span><span class="f k"><span class="strip"></span><span class="cvv">CVV 128</span><small>Never share this number with anyone.</small></span></span></button>',c:`.mx-card{--mx-color:#1d4ed8;width:300px;max-width:100%;aspect-ratio:1.586;padding:0;border:0;background:none;perspective:900px;cursor:pointer;color:#fff;font:500 14px/1.4 var(--font-body);-webkit-tap-highlight-color:transparent}
.mx-card:focus-visible{outline:3px solid var(--border-focus);outline-offset:6px;border-radius:18px}
.mx-card .in{position:relative;display:block;width:100%;height:100%;transform-style:preserve-3d}
.mx-card .f{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:20px;border-radius:18px;text-align:left;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;background:radial-gradient(120% 140% at 90% -20%,color-mix(in srgb,var(--mx-color) 55%,#fff) 0,transparent 45%),linear-gradient(135deg,var(--mx-color),color-mix(in srgb,var(--mx-color) 45%,#020617));box-shadow:0 20px 40px -18px rgb(2 6 23/.6)}
.mx-card .f::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--gx,30%) var(--gy,0%),rgb(255 255 255/.45),transparent 45%);mix-blend-mode:soft-light}
.mx-card .k{transform:rotateY(180deg);padding:20px 0}
.mx-card .mx-row{display:flex;justify-content:space-between;align-items:center}
.mx-card .mx-chip{width:40px;height:30px;border-radius:7px;background:repeating-linear-gradient(90deg,transparent 0 11px,rgb(120 80 0/.45) 11px 12px),linear-gradient(#fde68a,#d9a441)}
.mx-card .num{font-size:19px;letter-spacing:.09em;font-variant-numeric:tabular-nums}
.mx-card .strip{height:42px;background:#020617}
.mx-card .cvv{margin:0 20px;padding:8px 12px;border-radius:6px;background:#fff;color:#0f172a;text-align:right;font-weight:600}
.mx-card small{padding:0 20px;font-size:12px;opacity:.85}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-card{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-card{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-card,.mx-card *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-card,.mx-card *,.mx-card ::before,.mx-card ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-card,.mx-card *{box-sizing:border-box}
`,j:`function bankCard(root, signal) {
  const card = root.firstElementChild;
  let turn = 0;
  const go = spring({ x: 0, y: 0, f: 0 }, p => { card.style.transform = \`rotateX(\${p.x}deg) rotateY(\${p.y + p.f}deg)\`; }, { stiffness: 150, damping: 16, signal });
  root.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    go({ x: (.5 - y) * 22, y: (x - .5) * 28 });
    root.style.setProperty('--gx', x * 100 + '%');
    root.style.setProperty('--gy', y * 100 + '%');
  }, { signal });
  root.addEventListener('pointerleave', () => go({ x: 0, y: 0 }), { signal });
  root.addEventListener('click', () => go({ f: turn += 180 }), { signal });
}`,n:["calm","spring"],k:"mx-card",p:"bankCard",f:(()=>{function d(e,n){const t=e.firstElementChild;let a=0;const r=k({x:0,y:0,f:0},o=>{t.style.transform=`rotateX(${o.x}deg) rotateY(${o.y+o.f}deg)`},{stiffness:150,damping:16,signal:n});e.addEventListener("pointermove",o=>{const i=e.getBoundingClientRect(),c=(o.clientX-i.left)/i.width,s=(o.clientY-i.top)/i.height;r({x:(.5-s)*22,y:(c-.5)*28}),e.style.setProperty("--gx",c*100+"%"),e.style.setProperty("--gy",s*100+"%")},{signal:n}),e.addEventListener("pointerleave",()=>r({x:0,y:0}),{signal:n}),e.addEventListener("click",()=>r({f:a+=180}),{signal:n})}return d})()},h["bell-notify"]={h:'<div class="mx-bell"><div class="mx-bar"><b>Portfolio</b><button class="send">Send one</button><button class="bell" aria-label="Notifications" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.23 18H4.77a1.77 1.77 0 0 1-1.25-3.02l.6-.6A3 3 0 0 0 5 12.26V9.5a7 7 0 0 1 14 0v2.76a3 3 0 0 0 .88 2.12l.6.6A1.77 1.77 0 0 1 19.23 18ZM15.5 18a3.5 3.5 0 1 1-7 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><i></i></button></div><div class="mx-tip" role="status"></div><div class="mx-panel"><ul></ul></div></div>',c:`.mx-bell{position:relative;width:300px;max-width:100%;height:290px;font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-bell .mx-bar{display:flex;align-items:center;gap:8px}
.mx-bell .mx-bar b{flex:1;font-size:18px;font-weight:600}
.mx-bell button{border:0;font:inherit;color:inherit;cursor:pointer}
.mx-bell button:focus-visible{outline:2px solid var(--border-focus);outline-offset:2px}
.mx-bell .send{height:36px;padding:0 14px;border-radius:999px;corner-shape:round;background:var(--bg-hover);font-weight:600;font-size:13px}
.mx-bell .bell{position:relative;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;corner-shape:round;background:var(--bg-surface);box-shadow:inset 0 0 0 1px var(--border-default)}
.mx-bell .bell svg{transform-origin:50% 10%}
.mx-bell .bell i{position:absolute;right:-2px;top:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;corner-shape:round;background:#dc2626;color:#fff;font:600 12px/20px var(--font-body);text-align:center;scale:0;transition:scale .4s var(--ease-spring)}
.mx-bell .bell.has i{scale:1}
.mx-bell .mx-tip,.mx-bell .mx-panel{position:absolute;right:0;top:54px;width:100%;border-radius:var(--radius-xl);background:var(--bg-surface-raised);box-shadow:var(--shadow-4),0 0 0 1px var(--border-subtle);transform-origin:calc(100% - 22px) 0}
.mx-bell .mx-tip,.mx-bell li{display:flex;align-items:center;gap:12px;padding:12px}
.mx-bell .mx-tip{opacity:0;visibility:hidden}
.mx-bell .mx-panel{scale:.4;opacity:0;visibility:hidden;transition:scale .3s var(--ease-standard),opacity .2s,visibility .2s;overflow:hidden}
.mx-bell.open .mx-panel{scale:1;opacity:1;visibility:visible;transition:scale .45s var(--ease-spring),opacity .2s}
.mx-bell ul{list-style:none;margin:0;padding:4px}
.mx-bell li{padding:10px;opacity:0;translate:0 -12px;transition:opacity .3s calc(.08s + var(--i)*60ms),translate .4s var(--ease-standard) calc(.08s + var(--i)*60ms)}
.mx-bell.open li{opacity:1;translate:0}
.mx-bell .ic{flex:none;width:36px;height:36px;border-radius:50%;corner-shape:round;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 18%,transparent);color:color-mix(in srgb,var(--c) 72%,var(--text-primary))}
.mx-bell .tx b{display:block;font-weight:600}.mx-bell .tx small{font-size:12px;color:var(--text-tertiary)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-bell{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-focus:#2563eb;--bg-hover:#eef0f3;--bg-surface:#ffffff;--border-default:#e2e5ea;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--radius-xl:16px;--bg-surface-raised:#ffffff;--shadow-4:0 8px 16px -4px rgba(16,24,40,.08), 0 20px 32px -8px rgba(16,24,40,.14);--border-subtle:#eef0f3;--ease-standard:cubic-bezier(.2,0,0,1);--text-tertiary:#6b7385}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-bell{--text-primary:#f6f7f9;--border-focus:#609afa;--bg-hover:#262a33;--bg-surface:#13161c;--border-default:#262a33;--bg-surface-raised:#1b1f26;--shadow-4:0 8px 16px -4px rgba(0,0,0,0.21), 0 20px 32px -8px rgba(0,0,0,0.36);--border-subtle:#1b1f26;--text-tertiary:#9aa2b1}
@supports(corner-shape:squircle){.mx-bell,.mx-bell *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-bell,.mx-bell *,.mx-bell ::before,.mx-bell ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-bell,.mx-bell *{box-sizing:border-box}
`,j:`function bellNotify(root, signal) {
  const news = [
    ['#15803d', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Green Energy is up 3.1%', 'Your best fund today'],
    ['#2563eb', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h-2C7.23 4 5.34 4 4.17 5.17S3 8.23 3 12v2c0 3.77 0 5.66 1.17 6.83S7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17S21 17.77 21 14v-2c0-3.77 0-5.66-1.17-6.83S16.77 4 13 4ZM16 2v4M8 2v4m-5 4h18m-8.87 4H12m.13 4H12m-4.37-4H7.5m.13 4H7.5m9.13-4h-.13m-4.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-4.5-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm9-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'SIP of \u20B95,000 is due', 'Tomorrow, from HDFC \u2022\u202242'],
    ['#d97706', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Dividend of \u20B9820 arrived', 'Added to your wallet'],
    ['#db2777', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.74 4.34l-.55-1.98c-.1-.33-.5-.46-.76-.24-1.44 1.17-3 2.75-1.73 5.24 2.58 1.2 4.05-.41 5.17-1.77.23-.28.1-.68-.25-.78zM17 12a5 5 0 1 1-5-5m2-4.8q-.98-.2-2-.2a10 10 0 1 0 9.8 8m-9.77 1.96 4.55-4.55" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Goa trip goal is 80% there', 'Two months to go'],
  ];
  const $ = s => root.querySelector(s), bell = $('.bell'), tip = $('.mx-tip'), list = $('ul');
  let sent = 0, unread = 0, hide;
  const row = n => \`<span class="ic" style="--c:\${n[0]}">\${n[1]}</span><span class="tx"><b>\${n[2]}</b><small>\${n[3]}</small></span>\`;
  const away = () => { if (tip.style.visibility === 'visible') move(tip, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.5)' }], { duration: 220 }).finished.then(() => { tip.style.visibility = ''; }, () => { }); };
  const send = () => {
    const n = news[sent++ % news.length];
    list.insertAdjacentHTML('afterbegin', \`<li>\${row(n)}</li>\`);
    while (list.children.length > 4) list.lastChild.remove();
    [...list.children].forEach((li, i) => li.style.setProperty('--i', i));
    move(bell.querySelector('svg'), [0, 18, -15, 11, -8, 4, 0].map(d => ({ transform: \`rotate(\${d}deg)\` })), { duration: 900, easing: 'ease-in-out' });
    if (root.classList.contains('open')) return;
    bell.querySelector('i').textContent = ++unread;
    bell.classList.add('has');
    tip.innerHTML = row(n);
    tip.style.visibility = 'visible';
    move(tip, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,0,0,1.2)' });
    clearTimeout(hide);
    hide = setTimeout(away, 2600);
  };
  bell.addEventListener('click', () => {
    if (!list.children.length) send();
    clearTimeout(hide); away();
    bell.setAttribute('aria-expanded', root.classList.toggle('open'));
    unread = 0; bell.classList.remove('has');
  }, { signal });
  $('.send').addEventListener('click', send, { signal });
  signal.addEventListener('abort', () => clearTimeout(hide));
}`,n:["calm","move"],k:"mx-bell",p:"bellNotify",f:(()=>{function d(e,n){const t=[["#15803d",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Green Energy is up 3.1%","Your best fund today"],["#2563eb",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h-2C7.23 4 5.34 4 4.17 5.17S3 8.23 3 12v2c0 3.77 0 5.66 1.17 6.83S7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17S21 17.77 21 14v-2c0-3.77 0-5.66-1.17-6.83S16.77 4 13 4ZM16 2v4M8 2v4m-5 4h18m-8.87 4H12m.13 4H12m-4.37-4H7.5m.13 4H7.5m9.13-4h-.13m-4.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-4.5-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm9-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"SIP of \u20B95,000 is due","Tomorrow, from HDFC \u2022\u202242"],["#d97706",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Dividend of \u20B9820 arrived","Added to your wallet"],["#db2777",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.74 4.34l-.55-1.98c-.1-.33-.5-.46-.76-.24-1.44 1.17-3 2.75-1.73 5.24 2.58 1.2 4.05-.41 5.17-1.77.23-.28.1-.68-.25-.78zM17 12a5 5 0 1 1-5-5m2-4.8q-.98-.2-2-.2a10 10 0 1 0 9.8 8m-9.77 1.96 4.55-4.55" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Goa trip goal is 80% there","Two months to go"]],a=m=>e.querySelector(m),r=a(".bell"),o=a(".mx-tip"),i=a("ul");let c=0,s=0,l;const p=m=>`<span class="ic" style="--c:${m[0]}">${m[1]}</span><span class="tx"><b>${m[2]}</b><small>${m[3]}</small></span>`,u=()=>{o.style.visibility==="visible"&&v(o,[{opacity:1,transform:"none"},{opacity:0,transform:"scale(.5)"}],{duration:220}).finished.then(()=>{o.style.visibility=""},()=>{})},x=()=>{const m=t[c++%t.length];for(i.insertAdjacentHTML("afterbegin",`<li>${p(m)}</li>`);i.children.length>4;)i.lastChild.remove();[...i.children].forEach((f,b)=>f.style.setProperty("--i",b)),v(r.querySelector("svg"),[0,18,-15,11,-8,4,0].map(f=>({transform:`rotate(${f}deg)`})),{duration:900,easing:"ease-in-out"}),!e.classList.contains("open")&&(r.querySelector("i").textContent=++s,r.classList.add("has"),o.innerHTML=p(m),o.style.visibility="visible",v(o,[{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,0,0,1.2)"}),clearTimeout(l),l=setTimeout(u,2600))};r.addEventListener("click",()=>{i.children.length||x(),clearTimeout(l),u(),r.setAttribute("aria-expanded",e.classList.toggle("open")),s=0,r.classList.remove("has")},{signal:n}),a(".send").addEventListener("click",x,{signal:n}),n.addEventListener("abort",()=>clearTimeout(l))}return d})()},h["fund-info"]={h:'<article class="mx-finfo"><button class="sum" aria-expanded="false"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n"><b>Green Energy</b><small>Thematic</small></span><span class="r">\u20B948,250<small>+21.6%</small></span></button><div class="more"><div class="in"><div class="bars" style="--i:0" role="img" aria-label="Seven year growth, rising each year"><i style="--h:34%;--n:0"></i><i style="--h:42%;--n:1"></i><i style="--h:38%;--n:2"></i><i style="--h:56%;--n:3"></i><i style="--h:64%;--n:4"></i><i style="--h:80%;--n:5"></i><i style="--h:100%;--n:6"></i></div><dl style="--i:1"><div><dt>Risk</dt><dd>High</dd></div><div><dt>Fee</dt><dd>0.42%</dd></div><div><dt>Min</dt><dd>\u20B9500</dd></div></dl><button class="go" style="--i:2">Invest more</button></div></div></article>',c:`.mx-finfo{width:300px;max-width:100%;border:1px solid var(--border-default);border-radius:var(--radius-2xl);background:var(--bg-surface);font:500 14px/1.4 var(--font-body);color:var(--text-primary);overflow:hidden;transition:box-shadow .3s}
.mx-finfo.open{box-shadow:var(--shadow-4)}
.mx-finfo .sum{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.mx-finfo .sum:focus-visible{outline:2px solid var(--border-focus);outline-offset:-3px;border-radius:var(--radius-2xl)}
.mx-finfo .ic{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:var(--radius-lg);background:color-mix(in srgb,#0d9488 18%,transparent);color:color-mix(in srgb,#0d9488 72%,var(--text-primary))}
.mx-finfo .n{flex:1}.mx-finfo .n b{display:block;font-size:15px;font-weight:600}.mx-finfo small{font-size:12px;color:var(--text-tertiary)}
.mx-finfo .r{text-align:right;font-weight:600}.mx-finfo .r small{display:block;color:var(--success-text,#15803d);font-weight:600}
.mx-finfo .more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--ease-standard)}
.mx-finfo.open .more{grid-template-rows:1fr}
.mx-finfo .in{overflow:hidden;min-height:0;visibility:hidden;transition:visibility .3s}
.mx-finfo.open .in{visibility:visible}
.mx-finfo .in>*{opacity:0;translate:0 14px;transition:opacity .2s,translate .3s}
.mx-finfo.open .in>*{opacity:1;translate:0;transition:opacity .35s calc(.1s + var(--i)*50ms),translate .5s var(--ease-standard) calc(.1s + var(--i)*50ms)}
.mx-finfo .bars{display:flex;align-items:flex-end;gap:6px;height:84px;margin:4px 14px 12px}
.mx-finfo .bars i{flex:1;height:var(--h);border-radius:5px 5px 2px 2px;background:color-mix(in srgb,#0d9488 35%,var(--bg-surface));transform-origin:bottom;scale:1 0;transition:scale .3s}
.mx-finfo .bars i:last-child{background:#0d9488}
.mx-finfo.open .bars i{scale:1;transition:scale .5s var(--ease-spring) calc(.15s + var(--n)*40ms)}
.mx-finfo dl{display:grid;grid-template-columns:repeat(3,1fr);margin:0 14px 14px;text-align:center}
.mx-finfo dt{font-size:12px;color:var(--text-tertiary)}.mx-finfo dd{margin:2px 0 0;font-weight:600}
.mx-finfo .go{display:block;width:calc(100% - 28px);height:44px;margin:0 14px 14px;border:0;border-radius:var(--radius-lg);background:var(--primary-default);color:#fff;font:600 15px/1 var(--font-body);cursor:pointer}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-finfo{--border-default:#e2e5ea;--radius-2xl:24px;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--shadow-4:0 8px 16px -4px rgba(16,24,40,.08), 0 20px 32px -8px rgba(16,24,40,.14);--border-focus:#2563eb;--radius-lg:12px;--text-tertiary:#6b7385;--success-text:#15803d;--ease-standard:cubic-bezier(.2,0,0,1);--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--primary-default:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-finfo{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--shadow-4:0 8px 16px -4px rgba(0,0,0,0.21), 0 20px 32px -8px rgba(0,0,0,0.36);--border-focus:#609afa;--text-tertiary:#9aa2b1;--success-text:#4ade80}
@supports(corner-shape:squircle){.mx-finfo,.mx-finfo *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-finfo,.mx-finfo *,.mx-finfo ::before,.mx-finfo ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-finfo,.mx-finfo *{box-sizing:border-box}
`,j:`function fundInfo(root, signal) {
  const sum = root.querySelector('.sum');
  sum.addEventListener('click', () => sum.setAttribute('aria-expanded', root.classList.toggle('open')), { signal });
}`,n:[],k:"mx-finfo",p:"fundInfo",f:(()=>{function d(e,n){const t=e.querySelector(".sum");t.addEventListener("click",()=>t.setAttribute("aria-expanded",e.classList.toggle("open")),{signal:n})}return d})()},h["fund-loading"]={h:'<article class="mx-fload"><div class="head"><span class="ic" data-s style="--i:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><b><span data-s style="--i:1">Bluechip Growth</span></b><small data-s style="--i:2">Large cap \xB7 5 years</small></div><button class="again" aria-label="Reload"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 2v3.13c0 .3-.36.43-.55.2A10 10 0 1 0 22 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="val"><span data-s class="num" style="--i:3">\u20B91,24,800</span><em data-s style="--i:4">+14.2%</em></div><svg class="line" viewBox="0 0 264 72" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="M0 58C24 54 36 60 58 48S92 40 112 44s34-22 58-20 30 8 50-6 30-12 44-16v70H0z"/><path class="s" pathLength="1" d="M0 58C24 54 36 60 58 48S92 40 112 44s34-22 58-20 30 8 50-6 30-12 44-16"/></svg></article>',c:`.mx-fload{width:300px;max-width:100%;padding:18px;border:1px solid var(--border-default);border-radius:var(--radius-2xl);background:var(--bg-surface);font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-fload .head{display:flex;align-items:center;gap:12px}
.mx-fload .ic{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:var(--radius-lg);background:var(--primary-subtle);color:var(--primary-text)}
.mx-fload .head div{flex:1}.mx-fload .head b{display:block;font-size:15px;font-weight:600}
.mx-fload .head small{font-size:12px;color:var(--text-tertiary)}
.mx-fload .again{width:36px;height:36px;display:grid;place-items:center;border:0;border-radius:50%;corner-shape:round;background:var(--bg-hover);color:var(--text-secondary);cursor:pointer}
.mx-fload .again:focus-visible{outline:2px solid var(--border-focus)}
.mx-fload .val{display:flex;align-items:baseline;gap:8px;margin:18px 0 10px;font-size:26px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mx-fload .val em{font:600 13px/1 var(--font-body);color:var(--success-text,#15803d);letter-spacing:0}
.mx-fload svg.line{display:block;width:100%;height:72px;overflow:visible;border-radius:10px;color:var(--primary-default);transition:background .3s .2s}
.mx-fload .line .s{fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset .8s var(--ease-standard) .25s}
.mx-fload .line .a{fill:currentColor;opacity:.12;transition:opacity .5s .7s}
.mx-fload [data-s]{position:relative;transition:color .3s calc(var(--i)*90ms)}
.mx-fload [data-s]::after{content:"";position:absolute;inset:-1px;border-radius:7px;background:linear-gradient(100deg,var(--bg-hover) 35%,var(--bg-surface-sunken) 50%,var(--bg-hover) 65%) 0 0/300% 100%;opacity:0;transition:opacity .3s calc(var(--i)*90ms);pointer-events:none}
.mx-fload.load [data-s]::after{opacity:1;transition:none;animation:mx-shim 1.2s linear infinite}
.mx-fload.load [data-s]{color:transparent;transition:none}
.mx-fload.load svg.line{background:var(--bg-hover)}
.mx-fload.load .line .s{stroke-dashoffset:1;transition:none}.mx-fload.load .line .a{opacity:0;transition:none}
.mx-fload.load .again svg{animation:mx-spin 1s linear infinite}
@keyframes mx-shim{from{background-position:100% 0}to{background-position:0 0}}
@keyframes mx-spin{to{rotate:1turn}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-fload{--border-default:#e2e5ea;--radius-2xl:24px;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--radius-lg:12px;--primary-subtle:#eff5ff;--primary-text:#1d4fd8;--text-tertiary:#6b7385;--bg-hover:#eef0f3;--text-secondary:#4f5666;--border-focus:#2563eb;--success-text:#15803d;--primary-default:#2563eb;--ease-standard:cubic-bezier(.2,0,0,1);--bg-surface-sunken:#f6f7f9}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-fload{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--primary-subtle:rgba(59,130,246,.16);--primary-text:#609afa;--text-tertiary:#9aa2b1;--bg-hover:#262a33;--text-secondary:#cbd0d8;--border-focus:#609afa;--success-text:#4ade80;--bg-surface-sunken:#0b0d11}
@supports(corner-shape:squircle){.mx-fload,.mx-fload *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-fload,.mx-fload *,.mx-fload ::before,.mx-fload ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-fload,.mx-fload *{box-sizing:border-box}
`,j:`function fundLoading(root, signal) {
  const num = root.querySelector('.num'), end = 124800;
  let id;
  const load = () => {
    clearTimeout(id);
    root.classList.add('load');
    root.setAttribute('aria-busy', 'true');
    id = setTimeout(() => {                              // your data has arrived
      root.classList.remove('load');
      root.removeAttribute('aria-busy');
      const t0 = performance.now();
      const count = t => {
        const p = calm() ? 1 : Math.min(1, (t - t0) / 700), ease = 1 - (1 - p) ** 4;
        num.textContent = '\u20B9' + Math.round(end * Math.max(0, ease)).toLocaleString('en-IN');
        if (p < 1 && !signal.aborted) requestAnimationFrame(count);
      };
      requestAnimationFrame(count);
    }, 1400);
  };
  root.querySelector('.again').addEventListener('click', load, { signal });
  signal.addEventListener('abort', () => clearTimeout(id));
}`,n:["calm"],k:"mx-fload",p:"fundLoading",f:(()=>{function d(e,n){const t=e.querySelector(".num"),a=124800;let r;const o=()=>{clearTimeout(r),e.classList.add("load"),e.setAttribute("aria-busy","true"),r=setTimeout(()=>{e.classList.remove("load"),e.removeAttribute("aria-busy");const i=performance.now(),c=s=>{const l=C()?1:Math.min(1,(s-i)/700),p=1-(1-l)**4;t.textContent="\u20B9"+Math.round(a*Math.max(0,p)).toLocaleString("en-IN"),l<1&&!n.aborted&&requestAnimationFrame(c)};requestAnimationFrame(c)},1400)};e.querySelector(".again").addEventListener("click",o,{signal:n}),n.addEventListener("abort",()=>clearTimeout(r))}return d})()},h["fund-stack"]={h:'<section class="mx-funds"><button class="top" aria-expanded="false">Your funds<small><span>Show all 4</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 9s-4.42 6-6 6-6-6-6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></small></button><ul><li style="--i:0;--c:#2563eb"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n"><b>Bluechip Growth</b><span>Large cap</span></span><span class="r">\u20B91,24,800<span>+14.2%</span></span></li><li style="--i:1;--c:#0d9488"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n"><b>Green Energy</b><span>Thematic</span></span><span class="r">\u20B948,250<span>+21.6%</span></span></li><li style="--i:2;--c:#d97706"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n"><b>Gold Savings</b><span>Commodity</span></span><span class="r">\u20B932,100<span>+9.8%</span></span></li><li style="--i:3;--c:#db2777"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.7 3.5C16.83 2.55 14.5 2 12 2s-4.82.55-6.7 1.5c-.94.46-1.4.69-1.85 1.41C3 5.64 3 6.34 3 7.75v3.49c0 5.68 4.54 8.84 7.17 10.2.74.37 1.1.56 1.83.56s1.1-.19 1.83-.57c2.63-1.35 7.17-4.5 7.17-10.2V7.76c0-1.4 0-2.11-.45-2.84-.45-.72-.91-.95-1.84-1.41Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="n"><b>Short Term Debt</b><span>Low risk</span></span><span class="r">\u20B975,400<span>+6.9%</span></span></li></ul></section>',c:`.mx-funds{width:300px;max-width:100%;font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-funds .top{display:flex;align-items:center;justify-content:space-between;width:100%;padding:4px 2px 12px;border:0;background:none;color:inherit;font:600 16px/1.4 var(--font-body);cursor:pointer}
.mx-funds .top small{display:inline-flex;align-items:center;gap:4px;font-weight:500;font-size:13px;color:var(--primary-text)}
.mx-funds .top svg{transition:rotate .4s var(--ease-spring)}
.mx-funds.open .top svg{rotate:180deg}
.mx-funds button:focus-visible{outline:2px solid var(--border-focus);outline-offset:2px;border-radius:8px}
.mx-funds ul{position:relative;list-style:none;margin:0;padding:0;height:104px;transition:height .5s var(--ease-standard)}
.mx-funds.open ul{height:304px}
.mx-funds li{position:absolute;inset:0 0 auto;z-index:calc(9 - var(--i));display:flex;align-items:center;gap:12px;height:70px;padding:0 14px;border:1px solid var(--border-default);border-radius:var(--radius-xl);background:var(--bg-surface);box-shadow:0 6px 14px -8px rgb(16 24 40/.25);transform:translateY(calc(min(var(--i),2)*13px)) scale(calc(1 - min(var(--i),2)*.055));opacity:calc(3 - var(--i));transition:transform .55s var(--ease-spring) calc(var(--i)*45ms),opacity .3s}
.mx-funds.open li{transform:translateY(calc(var(--i)*78px));opacity:1}
.mx-funds .ic{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:var(--radius-lg);background:color-mix(in srgb,var(--c) 18%,transparent);color:color-mix(in srgb,var(--c) 72%,var(--text-primary))}
.mx-funds .n{flex:1;min-width:0}.mx-funds .n b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mx-funds .n span{font-size:12px;color:var(--text-tertiary)}
.mx-funds .r{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.mx-funds .r span{display:block;font-size:12px;color:var(--success-text,#15803d)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-funds{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--primary-text:#1d4fd8;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb;--ease-standard:cubic-bezier(.2,0,0,1);--border-default:#e2e5ea;--radius-xl:16px;--bg-surface:#ffffff;--radius-lg:12px;--text-tertiary:#6b7385;--success-text:#15803d}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-funds{--text-primary:#f6f7f9;--primary-text:#609afa;--border-focus:#609afa;--border-default:#262a33;--bg-surface:#13161c;--text-tertiary:#9aa2b1;--success-text:#4ade80}
@supports(corner-shape:squircle){.mx-funds,.mx-funds *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-funds,.mx-funds *,.mx-funds ::before,.mx-funds ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-funds,.mx-funds *{box-sizing:border-box}
`,j:`function fundStack(root, signal) {
  const top = root.querySelector('.top'), word = top.querySelector('span');
  root.addEventListener('click', () => {
    const open = root.classList.toggle('open');
    top.setAttribute('aria-expanded', open);
    word.textContent = open ? 'Stack up' : 'Show all 4';
  }, { signal });
}`,n:[],k:"mx-funds",p:"fundStack",f:(()=>{function d(e,n){const t=e.querySelector(".top"),a=t.querySelector("span");e.addEventListener("click",()=>{const r=e.classList.toggle("open");t.setAttribute("aria-expanded",r),a.textContent=r?"Stack up":"Show all 4"},{signal:n})}return d})()},h["fund-story"]={h:'<div class="mx-story" data-step="0"><header><div><small>Your funds</small><b>\u20B92,05,150</b></div><span class="bell"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.23 18H4.77a1.77 1.77 0 0 1-1.25-3.02l.6-.6A3 3 0 0 0 5 12.26V9.5a7 7 0 0 1 14 0v2.76a3 3 0 0 0 .88 2.12l.6.6A1.77 1.77 0 0 1 19.23 18ZM15.5 18a3.5 3.5 0 1 1-7 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><i>1</i></span></header><div class="news" role="status"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Bluechip Growth is up 3.1%</b>Best day this month</span></div><div class="mx-list"><article class="f" style="--i:0;--c:#2563eb"><div class="t"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><b>Bluechip Growth</b><small>Large cap</small></div><div><b>\u20B91,24,800</b><small class="up">+14.2%</small></div></div><div class="bars"><i style="--h:34;--n:0"></i><i style="--h:42;--n:1"></i><i style="--h:38;--n:2"></i><i style="--h:55;--n:3"></i><i style="--h:62;--n:4"></i><i style="--h:80;--n:5"></i><i style="--h:100;--n:6"></i></div><div class="facts"><span><small>Risk</small><b>Medium</b></span><span><small>Fee</small><b>0.38%</b></span><span><small>Minimum</small><b>\u20B9500</b></span></div></article><article class="f" style="--i:1;--c:#0d9488"><div class="t"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><b>Green Energy</b><small>Thematic</small></div><div><b>\u20B948,250</b><small class="up">+21.6%</small></div></div></article><article class="f" style="--i:2;--c:#d97706"><div class="t"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><b>Gold Savings</b><small>Commodity</small></div><div><b>\u20B932,100</b><small class="up">+9.8%</small></div></div></article></div><nav aria-label="Steps"><button aria-label="Loading" aria-current="step"></button><button aria-label="Arriving"></button><button aria-label="Stacked"></button><button aria-label="Details"></button><button aria-label="New alert"></button></nav></div>',c:`.mx-story{--mx-color:var(--primary-default);position:relative;width:320px;max-width:100%;height:508px;padding:18px;border-radius:32px;background:var(--bg-surface-sunken);box-shadow:inset 0 0 0 1px var(--border-default);overflow:hidden;font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-story header{display:flex;align-items:center;justify-content:space-between}
.mx-story header small,.mx-story .f small{display:block;font-size:12px;color:var(--text-tertiary);font-weight:500}
.mx-story header b{font-size:24px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mx-story .bell{position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;corner-shape:round;background:var(--bg-surface);box-shadow:0 0 0 1px var(--border-default)}
.mx-story .bell svg{transform-origin:50% 15%}
.mx-story .bell i{position:absolute;right:-1px;top:-2px;min-width:18px;border-radius:99px;corner-shape:round;background:#dc2626;color:#fff;font:600 11px/18px var(--font-body);text-align:center;scale:0;transition:scale .4s var(--ease-spring) .5s}
.mx-story .mx-list{position:relative;height:330px;margin-top:18px}
.mx-story .f{position:absolute;left:0;right:0;top:0;height:68px;padding:0 14px;border-radius:18px;background:var(--bg-surface);box-shadow:0 0 0 1px var(--border-default),0 6px 14px -10px rgb(2 6 23/.3);overflow:hidden;z-index:calc(5 - var(--i));transform:translateY(calc(var(--i)*78px));transition:transform .6s var(--ease-spring) calc(var(--i)*60ms),height .5s var(--ease-standard),opacity .3s}
.mx-story .t{display:flex;align-items:center;gap:12px;height:68px}
.mx-story .t>span{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--bg-surface));color:color-mix(in srgb,var(--c) 72%,var(--text-primary))}
.mx-story .t div{flex:1}.mx-story .t div+div{flex:none;text-align:right;font-variant-numeric:tabular-nums}
.mx-story .t b{font-weight:600}
.mx-story .t .up{color:var(--success-text,#15803d)}
.mx-story .t>*{position:relative}
.mx-story .t>*::after{content:"";position:absolute;inset:2px 0;border-radius:10px;background:linear-gradient(100deg,var(--bg-hover) 35%,var(--bg-surface-sunken) 50%,var(--bg-hover) 65%) 0 0/300% 100%;box-shadow:0 0 0 2px var(--bg-surface);opacity:0;transition:opacity .35s calc(var(--i)*110ms)}
.mx-story .t>span::after{inset:0}
.mx-story[data-step="0"] .t>*::after{opacity:1;animation:mx-glint 1.2s linear infinite}
.mx-story[data-step="1"] .f{animation:mx-land .6s var(--ease-spring) calc(var(--i)*110ms)}
.mx-story[data-step="2"] .f{transform:translateY(calc(var(--i)*11px)) scale(calc(1 - var(--i)*.05))}
.mx-story[data-step="2"] .f:not(:first-child) .t{opacity:0}
.mx-story .t{transition:opacity .25s}
.mx-story:is([data-step="3"],[data-step="4"]) .f{transform:translateY(calc(var(--i)*70px + 150px));opacity:.55}
.mx-story:is([data-step="3"],[data-step="4"]) .f:first-child{height:210px;transform:none;opacity:1}
.mx-story .bars{display:flex;align-items:flex-end;gap:6px;height:72px}
.mx-story .bars i{flex:1;height:calc(var(--h)*1%);border-radius:5px;background:color-mix(in srgb,var(--mx-color) 30%,var(--bg-surface));transform-origin:bottom;scale:1 0}
.mx-story .bars i:last-child{background:var(--mx-color)}
.mx-story:is([data-step="3"],[data-step="4"]) .bars i{scale:1;transition:scale .5s var(--ease-spring) calc(var(--n)*40ms + .15s)}
.mx-story .facts{display:flex;justify-content:space-between;margin-top:14px;text-align:center}
.mx-story .facts b{font-weight:600}
.mx-story .news{position:absolute;z-index:9;left:14px;right:14px;top:72px;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:var(--bg-inverse);color:var(--text-inverse);box-shadow:0 18px 30px -14px rgb(2 6 23/.6);transform-origin:92% -10px;transform:scale(.2);opacity:0;transition:transform .5s var(--ease-spring),opacity .2s}
.mx-story .news b{display:block;font-weight:600}.mx-story .news svg{flex:none}
.mx-story[data-step="4"] .news{transform:none;opacity:1;transition-delay:.55s}
.mx-story[data-step="4"] .bell i{scale:1}
.mx-story[data-step="4"] .bell svg{animation:mx-swing 1s ease-in-out}
.mx-story nav{position:absolute;inset:auto 0 14px;display:flex;justify-content:center;gap:2px}
.mx-story nav button{display:grid;place-items:center;height:32px;min-width:26px;padding:0;border:0;background:none;color:inherit;font:600 12px/1 var(--font-body);cursor:pointer}
.mx-story nav button::before{content:"";width:8px;height:8px;border-radius:99px;corner-shape:round;background:var(--border-strong)}
.mx-story nav [aria-current]::before{content:attr(aria-label);width:auto;height:auto;padding:8px 12px;background:var(--mx-color);color:#fff}
.mx-story nav button:focus-visible{outline:2px solid var(--border-focus);border-radius:99px;corner-shape:round}
@keyframes mx-glint{from{background-position:100% 0}to{background-position:0 0}}
@keyframes mx-land{from{transform:translateY(calc(var(--i)*78px + 60px)) scale(.94)}}
@keyframes mx-swing{20%{rotate:18deg}40%{rotate:-15deg}60%{rotate:10deg}80%{rotate:-6deg}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-story{--primary-default:#2563eb;--bg-surface-sunken:#f6f7f9;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--text-tertiary:#6b7385;--bg-surface:#ffffff;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--ease-standard:cubic-bezier(.2,0,0,1);--success-text:#15803d;--bg-hover:#eef0f3;--bg-inverse:#13161c;--text-inverse:#ffffff;--border-strong:#cbd0d8;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-story{--bg-surface-sunken:#0b0d11;--border-default:#262a33;--text-primary:#f6f7f9;--text-tertiary:#9aa2b1;--bg-surface:#13161c;--success-text:#4ade80;--bg-hover:#262a33;--bg-inverse:#f6f7f9;--text-inverse:#13161c;--border-strong:#3a404c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-story,.mx-story *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-story,.mx-story *,.mx-story ::before,.mx-story ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-story,.mx-story *{box-sizing:border-box}
`,j:`function fundStory(root, signal) {
  const steps = [...root.querySelectorAll('nav button')];
  let on = 0, id;
  const show = i => {
    on = i;
    root.dataset.step = i;
    steps.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  };
  const play = () => { clearInterval(id); id = setInterval(() => { if (!document.hidden) show((on + 1) % steps.length); }, 2200); };
  steps.forEach((b, i) => b.addEventListener('click', () => { clearInterval(id); show(i); }, { signal }));
  signal.addEventListener('abort', () => clearInterval(id));
  show(0);
  calm() ? show(3) : play();
}`,n:["calm"],k:"mx-story",p:"fundStory",f:(()=>{function d(e,n){const t=[...e.querySelectorAll("nav button")];let a=0,r;const o=c=>{a=c,e.dataset.step=c,t.forEach((s,l)=>l===c?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current"))},i=()=>{clearInterval(r),r=setInterval(()=>{document.hidden||o((a+1)%t.length)},2200)};t.forEach((c,s)=>c.addEventListener("click",()=>{clearInterval(r),o(s)},{signal:n})),n.addEventListener("abort",()=>clearInterval(r)),o(0),C()?o(3):i()}return d})()},h["goal-ring"]={h:'<div class="mx-goal"><div class="orb" role="progressbar" aria-label="Goa trip" aria-valuenow="45"><i></i><i></i><span class="say"><span class="n">45%</span><small>Goa trip</small></span><span class="say up" aria-hidden="true"><span class="n">45%</span><small>Goa trip</small></span></div><button>Add \u20B95,000</button></div>',c:`.mx-goal{--mx-color:var(--primary-default);--p:.45;position:relative;display:grid;justify-items:center;gap:16px;font:600 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-goal .orb{position:relative;width:168px;height:168px;border-radius:50%;corner-shape:round;overflow:hidden;background:color-mix(in srgb,var(--mx-color) 10%,var(--bg-surface));box-shadow:inset 0 0 0 5px color-mix(in srgb,var(--mx-color) 22%,var(--bg-surface));transition:background .4s}
.mx-goal .orb i{position:absolute;left:50%;top:calc(100% - var(--p)*100%);width:360px;height:360px;margin-left:-180px;border-radius:42%;corner-shape:round;background:color-mix(in srgb,var(--mx-color) 45%,transparent);transition:top .9s var(--ease-standard),background .4s;animation:mx-wave 7s linear infinite}
.mx-goal .orb i+i{border-radius:40%;corner-shape:round;background:var(--mx-color);margin-top:7px;animation-duration:10s;animation-direction:reverse}
.mx-goal .say{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-size:34px;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mx-goal .say small{font-size:13px;letter-spacing:0;font-weight:500}
.mx-goal .up{color:#fff;clip-path:inset(calc(101% - var(--p)*100%) 0 0 0);transition:clip-path .9s var(--ease-standard)}
.mx-goal.full{--mx-color:#15803d!important}
.mx-goal button{height:40px;padding:0 18px;border:0;border-radius:99px;corner-shape:round;background:var(--mx-color);color:#fff;font:inherit;cursor:pointer;transition:scale .2s}
.mx-goal button:active{scale:.95}
.mx-goal button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-goal .coin{position:absolute;bottom:6px;width:26px;height:26px;border-radius:50%;corner-shape:round;background:#fbbf24;color:#78350f;display:grid;place-items:center;pointer-events:none;box-shadow:inset 0 0 0 2px #f59e0b}
@keyframes mx-wave{to{rotate:1turn}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-goal{--primary-default:#2563eb;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--bg-surface:#ffffff;--ease-standard:cubic-bezier(.2,0,0,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-goal{--text-primary:#f6f7f9;--bg-surface:#13161c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-goal,.mx-goal *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-goal,.mx-goal *,.mx-goal ::before,.mx-goal ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-goal,.mx-goal *{box-sizing:border-box}
`,j:`function goalRing(root, signal) {
  const orb = root.querySelector('.orb'), button = root.querySelector('button');
  let p = 45;
  button.addEventListener('click', async () => {
    p = p >= 100 ? 0 : Math.min(100, p + 11);
    const coin = document.createElement('span');
    coin.className = 'coin'; coin.textContent = '\u20B9';
    root.append(coin);
    await move(coin, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'translateY(-150px)', opacity: 1, offset: .5, easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: 'translateY(-90px) scale(.7)', opacity: 0 }], { duration: 500 }).finished.catch(() => { });
    coin.remove();
    root.style.setProperty('--p', p / 100);
    root.classList.toggle('full', p === 100);
    root.querySelectorAll('.n').forEach(n => { n.textContent = p + '%'; });
    orb.setAttribute('aria-valuenow', p);
    button.textContent = p === 100 ? 'Start a new goal' : 'Add \u20B95,000';
  }, { signal });
}`,n:["calm","move"],k:"mx-goal",p:"goalRing",f:(()=>{function d(e,n){const t=e.querySelector(".orb"),a=e.querySelector("button");let r=45;a.addEventListener("click",async()=>{r=r>=100?0:Math.min(100,r+11);const o=document.createElement("span");o.className="coin",o.textContent="\u20B9",e.append(o),await v(o,[{transform:"scale(.4)",opacity:0},{transform:"translateY(-150px)",opacity:1,offset:.5,easing:"cubic-bezier(.5,0,1,.6)"},{transform:"translateY(-90px) scale(.7)",opacity:0}],{duration:500}).finished.catch(()=>{}),o.remove(),e.style.setProperty("--p",r/100),e.classList.toggle("full",r===100),e.querySelectorAll(".n").forEach(i=>{i.textContent=r+"%"}),t.setAttribute("aria-valuenow",r),a.textContent=r===100?"Start a new goal":"Add \u20B95,000"},{signal:n})}return d})()},h["live-prices"]={h:'<div class="mx-live" role="table" aria-label="Live prices"></div>',c:`.mx-live{width:300px;max-width:100%;padding:6px 14px;border:1px solid var(--border-default);border-radius:var(--radius-2xl);background:var(--bg-surface);font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-live .mx-row{display:grid;grid-template-columns:1fr 64px 92px;align-items:center;gap:12px;height:60px;border-bottom:1px solid var(--border-subtle)}
.mx-live .mx-row:last-child{border:0}
.mx-live b{display:block;font-weight:600}.mx-live small{font-size:12px;color:var(--text-tertiary)}
.mx-live svg{width:64px;height:28px;overflow:visible}
.mx-live polyline{fill:none;stroke:var(--c);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;transition:stroke .3s}
.mx-live .p{justify-self:end;display:inline-flex;padding:3px 7px;border-radius:7px;font-weight:600;font-variant-numeric:tabular-nums;overflow:hidden}
.mx-live .p span{display:inline-block;white-space:pre}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-live{--border-default:#e2e5ea;--radius-2xl:24px;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-subtle:#eef0f3;--text-tertiary:#6b7385}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-live{--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9;--border-subtle:#1b1f26;--text-tertiary:#9aa2b1}
@supports(corner-shape:squircle){.mx-live,.mx-live *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-live,.mx-live *,.mx-live ::before,.mx-live ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-live,.mx-live *{box-sizing:border-box}
`,j:`function livePrices(root, signal) {
  const rows = [['NIFTY 50', 'Index', 24812.4], ['Gold', '10 g', 78240.5], ['USD / INR', 'Currency', 84.62]].map(([name, note, price]) => {
    const el = document.createElement('div');
    el.className = 'mx-row'; el.setAttribute('role', 'row');
    el.innerHTML = \`<div role="cell"><b>\${name}</b><small>\${note}</small></div><svg viewBox="0 0 64 28" aria-hidden="true"><polyline/></svg><span class="p" role="cell"></span>\`;
    let v = price;
    const past = Array.from({ length: 24 }, () => (v *= 1 + (Math.random() - .5) * .003)).reverse();
    return { el, price, past, text: '' };
  });
  root.replaceChildren(...rows.map(r => r.el));
  const show = (r, up) => {
    const box = r.el.querySelector('.p'), text = r.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const color = up ? '#16a34a' : '#dc2626', old = r.text.padStart(text.length);
    box.innerHTML = [...text].map(c => \`<span>\${c}</span>\`).join('');
    if (r.text) {
      [...box.children].forEach((s, i) => { if (text[i] !== old[i]) move(s, [{ transform: \`translateY(\${up ? 100 : -100}%)\`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350 }); });
      move(box, [{ background: color + '33' }, { background: color + '00' }], { duration: 900 });
    }
    r.text = text;
    const lo = Math.min(...r.past), span = Math.max(...r.past) - lo || 1;
    r.el.querySelector('polyline').setAttribute('points', r.past.map((v, i) => \`\${i * 64 / 23},\${26 - (v - lo) / span * 24}\`).join(' '));
    r.el.style.setProperty('--c', color);
  };
  rows.forEach(r => show(r, r.past.at(-1) >= r.past[0]));
  const id = setInterval(() => {                         // replace with your price feed
    if (document.hidden || !root.isConnected) return;
    const r = rows[Math.floor(Math.random() * rows.length)], d = (Math.random() - .48) * .003;
    r.price *= 1 + d;
    r.past = [...r.past.slice(1), r.price];
    show(r, d > 0);
  }, 1100);
  signal.addEventListener('abort', () => clearInterval(id));
}`,n:["calm","move"],k:"mx-live",p:"livePrices",f:(()=>{function d(e,n){const t=[["NIFTY 50","Index",24812.4],["Gold","10 g",78240.5],["USD / INR","Currency",84.62]].map(([o,i,c])=>{const s=document.createElement("div");s.className="mx-row",s.setAttribute("role","row"),s.innerHTML=`<div role="cell"><b>${o}</b><small>${i}</small></div><svg viewBox="0 0 64 28" aria-hidden="true"><polyline/></svg><span class="p" role="cell"></span>`;let l=c;const p=Array.from({length:24},()=>l*=1+(Math.random()-.5)*.003).reverse();return{el:s,price:c,past:p,text:""}});e.replaceChildren(...t.map(o=>o.el));const a=(o,i)=>{const c=o.el.querySelector(".p"),s=o.price.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}),l=i?"#16a34a":"#dc2626",p=o.text.padStart(s.length);c.innerHTML=[...s].map(m=>`<span>${m}</span>`).join(""),o.text&&([...c.children].forEach((m,f)=>{s[f]!==p[f]&&v(m,[{transform:`translateY(${i?100:-100}%)`,opacity:0},{transform:"none",opacity:1}],{duration:350})}),v(c,[{background:l+"33"},{background:l+"00"}],{duration:900})),o.text=s;const u=Math.min(...o.past),x=Math.max(...o.past)-u||1;o.el.querySelector("polyline").setAttribute("points",o.past.map((m,f)=>`${f*64/23},${26-(m-u)/x*24}`).join(" ")),o.el.style.setProperty("--c",l)};t.forEach(o=>a(o,o.past.at(-1)>=o.past[0]));const r=setInterval(()=>{if(document.hidden||!e.isConnected)return;const o=t[Math.floor(Math.random()*t.length)],i=(Math.random()-.48)*.003;o.price*=1+i,o.past=[...o.past.slice(1),o.price],a(o,i>0)},1100);n.addEventListener("abort",()=>clearInterval(r))}return d})()},h["pay-success"]={h:'<div class="mx-paid"><span class="mx-badge"><svg class="t" width="76" height="76" viewBox="0 0 76 76" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Payment sent"><circle cx="38" cy="38" r="33" pathLength="1" stroke-dasharray="1" transform="rotate(-90 38 38)"/><path d="M24 39l10 10 19-21" pathLength="1" stroke-dasharray="1"/></svg></span><h4>\u20B92,500 sent</h4><p>to Meera Iyer</p><div class="mx-slot"><div class="bill"><div><span>From</span><b>HDFC \u2022\u202242</b></div><div><span>Reference</span><b>MD84 2210</b></div><div><span>Time</span><b>10:42 am</b></div></div></div><button class="again">Pay again</button></div>',c:`.mx-paid{position:relative;width:280px;max-width:100%;text-align:center;font:500 14px/1.4 var(--font-body);color:var(--text-secondary)}
.mx-paid .mx-badge{position:relative;display:grid;place-items:center;width:76px;height:76px;margin:0 auto 12px;color:#16a34a}
.mx-paid .mx-badge::before{content:"";position:absolute;inset:6px;border-radius:50%;corner-shape:round;background:currentColor;opacity:0}
.mx-paid svg.t{position:relative}.mx-paid circle{fill:color-mix(in srgb,currentColor 14%,transparent)}
.mx-paid h4{margin:0;font:600 26px/1.2 var(--font-body);letter-spacing:-.02em;color:var(--text-primary)}
.mx-paid p{margin:4px 0 14px}
.mx-paid .mx-slot{overflow:hidden;border-top:3px solid var(--border-strong);border-radius:3px;padding:0 10px}
.mx-paid .bill{padding:14px 14px 20px;background:var(--bg-surface);box-shadow:0 0 0 1px var(--border-default);-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/14px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/14px 100%}
.mx-paid .bill div{display:flex;justify-content:space-between;padding:5px 0}.mx-paid .bill b{color:var(--text-primary);font-weight:600}
.mx-paid .again{height:36px;margin-top:12px;padding:0 14px;border:0;border-radius:99px;corner-shape:round;background:var(--bg-hover);color:var(--text-primary);font:600 13px/1 var(--font-body);cursor:pointer}
.mx-paid .again:focus-visible{outline:2px solid var(--border-focus)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-paid{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--text-primary:#13161c;--border-strong:#cbd0d8;--bg-surface:#ffffff;--border-default:#e2e5ea;--bg-hover:#eef0f3;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-paid{--text-secondary:#cbd0d8;--text-primary:#f6f7f9;--border-strong:#3a404c;--bg-surface:#13161c;--border-default:#262a33;--bg-hover:#262a33;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-paid,.mx-paid *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-paid,.mx-paid *,.mx-paid ::before,.mx-paid ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-paid,.mx-paid *{box-sizing:border-box}
`,j:`function paySuccess(root, signal) {
  const $ = s => root.querySelector(s);
  const play = () => {
    const draw = [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }];
    move($('circle'), draw, { duration: 600 });
    move($('.t path'), draw, { duration: 300, delay: 480 });
    move($('.t'), [{ transform: 'none' }, { transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 380, delay: 620 });
    $('.mx-badge').animate([{ transform: 'scale(1)', opacity: .5 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: calm() ? 1 : 800, delay: calm() ? 0 : 640, pseudoElement: '::before', easing: 'cubic-bezier(0,0,0,1)', fill: 'both' });
    move($('h4'), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 350, delay: 700 });
    move($('p'), [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 820 });
    move($('.bill'), [{ transform: 'translateY(-101%)' }, { transform: 'translateY(-58%)', offset: .35 }, { transform: 'translateY(-58%)', offset: .5 }, { transform: 'none' }], { duration: 900, delay: 900, easing: 'ease-in-out' });
  };
  $('.again').addEventListener('click', play, { signal });
}`,n:["calm","move"],k:"mx-paid",p:"paySuccess",f:(()=>{function d(e,n){const t=r=>e.querySelector(r),a=()=>{const r=[{strokeDashoffset:1},{strokeDashoffset:0}];v(t("circle"),r,{duration:600}),v(t(".t path"),r,{duration:300,delay:480}),v(t(".t"),[{transform:"none"},{transform:"scale(1.14)"},{transform:"none"}],{duration:380,delay:620}),t(".mx-badge").animate([{transform:"scale(1)",opacity:.5},{transform:"scale(1.9)",opacity:0}],{duration:C()?1:800,delay:C()?0:640,pseudoElement:"::before",easing:"cubic-bezier(0,0,0,1)",fill:"both"}),v(t("h4"),[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:350,delay:700}),v(t("p"),[{opacity:0},{opacity:1}],{duration:300,delay:820}),v(t(".bill"),[{transform:"translateY(-101%)"},{transform:"translateY(-58%)",offset:.35},{transform:"translateY(-58%)",offset:.5},{transform:"none"}],{duration:900,delay:900,easing:"ease-in-out"})};t(".again").addEventListener("click",a,{signal:n})}return d})()},h["sip-growth"]={h:'<div class="mx-sip">In 10 years you could have<output class="big">\u20B911.6 L</output><div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="key"><span>You put in</span><span>Growth at 12%</span></div><label><span>Monthly SIP</span><span class="amt">\u20B95,000</span></label><input type="range" min="500" max="25000" step="500" value="5000" aria-label="Monthly SIP amount"></div>',c:`.mx-sip{--mx-color:var(--primary-default);width:300px;max-width:100%;padding:18px;border:1px solid var(--border-default);border-radius:var(--radius-2xl);background:var(--bg-surface);font:500 13px/1.4 var(--font-body);color:var(--text-tertiary)}
.mx-sip .big{display:block;margin:2px 0 14px;font:600 30px/1.2 var(--font-body);letter-spacing:-.02em;color:var(--text-primary);font-variant-numeric:tabular-nums}
.mx-sip .bars{display:flex;align-items:flex-end;gap:6px;height:110px}
.mx-sip .bars i{flex:1;height:100%;border-radius:6px;background:linear-gradient(var(--mx-color) 0 0) bottom/100% var(--a,20%) no-repeat,linear-gradient(color-mix(in srgb,var(--mx-color) 35%,transparent) 0 0) bottom/100% var(--b,30%) no-repeat}
.mx-sip .key{display:flex;gap:14px;margin:10px 0 14px;font-size:12px}
.mx-sip .key span::before{content:"";display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:3px;background:var(--mx-color)}
.mx-sip .key span+span::before{opacity:.35}
.mx-sip label{display:flex;justify-content:space-between;color:var(--text-primary);font-weight:600}
.mx-sip input{width:100%;height:28px;margin:6px 0 0;accent-color:var(--mx-color);cursor:grab}
.mx-sip input{appearance:none;background:none}
.mx-sip input::-webkit-slider-runnable-track{height:6px;border-radius:99px;corner-shape:round;background:linear-gradient(90deg,var(--mx-color) var(--at,20%),var(--border-default) 0)}
.mx-sip input::-moz-range-track{height:6px;border-radius:99px;corner-shape:round;background:linear-gradient(90deg,var(--mx-color) var(--at,20%),var(--border-default) 0)}
.mx-sip input::-webkit-slider-thumb{appearance:none;width:22px;height:22px;margin-top:-8px;border:2px solid var(--mx-color);border-radius:50%;corner-shape:round;background:#fff;box-shadow:var(--shadow-1)}
.mx-sip input::-moz-range-thumb{width:18px;height:18px;border:2px solid var(--mx-color);border-radius:50%;corner-shape:round;background:#fff}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-sip{--primary-default:#2563eb;--border-default:#e2e5ea;--radius-2xl:24px;--bg-surface:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-tertiary:#6b7385;--text-primary:#13161c;--shadow-1:0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.08)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-sip{--border-default:#262a33;--bg-surface:#13161c;--text-tertiary:#9aa2b1;--text-primary:#f6f7f9;--shadow-1:0 1px 2px rgba(0,0,0,0.16), 0 1px 3px rgba(0,0,0,0.21)}
@supports(corner-shape:squircle){.mx-sip,.mx-sip *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-sip,.mx-sip *,.mx-sip ::before,.mx-sip ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-sip,.mx-sip *{box-sizing:border-box}
`,j:`function sipGrowth(root, signal) {
  const $ = s => root.querySelector(s), bars = [...root.querySelectorAll('i')], input = $('input'), rate = .12 / 12, most = 25000;
  const worth = (m, y) => m * ((1 + rate) ** (y * 12) - 1) / rate * (1 + rate);
  const roof = worth(most, 10);
  const go = spring({ m: 5000 }, ({ m }) => {
    bars.forEach((b, i) => {
      const scale = v => Math.max(2, Math.sqrt(v / roof) * 100) + '%';  // square root keeps small amounts readable
      b.style.setProperty('--a', scale(m * 12 * (i + 1)));
      b.style.setProperty('--b', scale(worth(m, i + 1)));
    });
    $('.big').textContent = '\u20B9' + (worth(m, 10) / 1e5).toFixed(1) + ' L';
  }, { stiffness: 210, damping: 24, signal });
  const read = jump => { input.style.setProperty('--at', (input.value - input.min) / (input.max - input.min) * 100 + '%'); $('.amt').textContent = '\u20B9' + (+input.value).toLocaleString('en-IN'); go({ m: +input.value }, jump); };
  input.addEventListener('input', () => read(), { signal });
  read(true);
}`,n:["calm","spring"],k:"mx-sip",p:"sipGrowth",f:(()=>{function d(e,n){const t=u=>e.querySelector(u),a=[...e.querySelectorAll("i")],r=t("input"),o=.12/12,i=25e3,c=(u,x)=>u*((1+o)**(x*12)-1)/o*(1+o),s=c(i,10),l=k({m:5e3},({m:u})=>{a.forEach((x,m)=>{const f=b=>Math.max(2,Math.sqrt(b/s)*100)+"%";x.style.setProperty("--a",f(u*12*(m+1))),x.style.setProperty("--b",f(c(u,m+1)))}),t(".big").textContent="\u20B9"+(c(u,10)/1e5).toFixed(1)+" L"},{stiffness:210,damping:24,signal:n}),p=u=>{r.style.setProperty("--at",(r.value-r.min)/(r.max-r.min)*100+"%"),t(".amt").textContent="\u20B9"+(+r.value).toLocaleString("en-IN"),l({m:+r.value},u)};r.addEventListener("input",()=>p(),{signal:n}),p(!0)}return d})()},h["accordion-gallery"]={h:'<div class="mx-strips"><button class="on" style="--a:#fb923c;--b:#7c2d12"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20H2l3.22-9.24C6.8 6.26 7.58 4 9 4c1.34 0 2.11 2 3.51 6M6 20h16l-4.6-7.34C15.89 10.22 15.13 9 14 9s-1.88 1.22-3.4 3.66L9.12 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Hills</b>12 stays</span></button><button style="--a:#22d3ee;--b:#164e63"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.9 2.98a5.8 5.8 0 0 0-6.69 1.5c-.52.6-.78.9-.67 1.4s.55.7 1.43 1.07l7.25 3.12c.89.38 1.33.57 1.77.3s.46-.67.5-1.46c.17-2.48-1.2-4.9-3.59-5.93ZM10.51 8.5l-3.02 7M3 16.5s1.62-1 4.5-1C12 15.5 15 18 21 18M3 20.5h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Beaches</b>28 stays</span></button><button style="--a:#4ade80;--b:#14532d"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 22V9m-3 8.42A8 8 0 0 1 12 2a8 8 0 0 1 3 15.42M12 15l2.5-2.5M12 13l-2.5-2.5M10 22h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Forests</b>9 stays</span></button><button style="--a:#fbbf24;--b:#854d0e"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12.12 3.25H12m.12 17.5H12m8.75-8.62V12m-17.5.13V12m15.03-6.1-.1-.09M5.9 18.28l-.09-.1m12.29.1.09-.1M5.72 5.9l.1-.09m6.43-2.56a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 17.5a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm8.5-8.5a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm-17.5 0a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm15.11-6.26a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35ZM6 18.36a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35Zm12.02 0a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35ZM5.64 6a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Deserts</b>6 stays</span></button></div>',c:`.mx-strips{display:flex;gap:8px;width:460px;max-width:100%;height:260px;font:500 13px/1.4 var(--font-body)}
.mx-strips button{position:relative;flex:1;min-width:0;padding:0;border:0;border-radius:20px;overflow:hidden;background:linear-gradient(170deg,var(--a),var(--b));color:#fff;text-align:left;cursor:pointer;transition:flex-grow .55s var(--ease-standard)}
.mx-strips button.on{flex-grow:5}
.mx-strips button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-strips svg{position:absolute;left:50%;bottom:16px;translate:-50% 0;transition:left .55s var(--ease-standard)}
.mx-strips .on svg{left:32px}
.mx-strips span{position:absolute;left:56px;bottom:13px;width:180px;opacity:0;translate:0 10px;transition:opacity .15s,translate .15s}
.mx-strips .on span{opacity:1;translate:0;transition:opacity .3s .25s,translate .4s var(--ease-standard) .25s}
.mx-strips b{display:block;font-size:15px;font-weight:600}
@media(max-width:420px){.mx-strips span{width:110px}}
.mx-strips>*{font:inherit}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-strips{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-standard:cubic-bezier(.2,0,0,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-strips{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-strips,.mx-strips *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-strips,.mx-strips *,.mx-strips ::before,.mx-strips ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-strips,.mx-strips *{box-sizing:border-box}
`,j:`function accordionGallery(root, signal) {
  const pick = e => {
    const b = e.target.closest('button');
    if (b) for (const c of root.children) c.classList.toggle('on', c === b);
  };
  for (const type of ['pointerover', 'click', 'focusin']) root.addEventListener(type, pick, { signal });
}`,n:[],k:"mx-strips",p:"accordionGallery",f:(()=>{function d(e,n){const t=a=>{const r=a.target.closest("button");if(r)for(const o of e.children)o.classList.toggle("on",o===r)};for(const a of["pointerover","click","focusin"])e.addEventListener(a,t,{signal:n})}return d})()},h["card-to-list"]={h:'<div class="mx-shift"><nav><button aria-pressed="true" aria-label="Grid"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.89 9.66c.5.34 1.2.34 2.61.34 1.4 0 2.1 0 2.61-.34a2 2 0 0 0 .55-.55c.34-.5.34-1.2.34-2.61 0-1.4 0-2.1-.34-2.61a2 2 0 0 0-.55-.55C8.61 3 7.91 3 6.5 3c-1.4 0-2.1 0-2.61.34a2 2 0 0 0-.55.55C3 4.39 3 5.09 3 6.5c0 1.4 0 2.1.34 2.61a2 2 0 0 0 .55.55Zm11 0c.5.34 1.2.34 2.61.34 1.4 0 2.1 0 2.61-.34a2 2 0 0 0 .55-.55c.34-.5.34-1.2.34-2.61 0-1.4 0-2.1-.34-2.61a2 2 0 0 0-.55-.55C19.61 3 18.91 3 17.5 3c-1.4 0-2.1 0-2.61.34a2 2 0 0 0-.55.55C14 4.39 14 5.09 14 6.5c0 1.4 0 2.1.34 2.61a2 2 0 0 0 .55.55Zm-11 11c.5.34 1.2.34 2.61.34 1.4 0 2.1 0 2.61-.34a2 2 0 0 0 .55-.55c.34-.5.34-1.2.34-2.61 0-1.4 0-2.1-.34-2.61a2 2 0 0 0-.55-.55C8.61 14 7.91 14 6.5 14c-1.4 0-2.1 0-2.61.34a2 2 0 0 0-.55.55C3 15.39 3 16.09 3 17.5c0 1.4 0 2.1.34 2.61a2 2 0 0 0 .55.55Zm11 0c.5.34 1.2.34 2.61.34 1.4 0 2.1 0 2.61-.34a2 2 0 0 0 .55-.55c.34-.5.34-1.2.34-2.61 0-1.4 0-2.1-.34-2.61a2 2 0 0 0-.55-.55c-.5-.34-1.2-.34-2.61-.34-1.4 0-2.1 0-2.61.34a2 2 0 0 0-.55.55c-.34.5-.34 1.2-.34 2.61 0 1.4 0 2.1.34 2.61a2 2 0 0 0 .55.55Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button aria-pressed="false" aria-label="List"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 11.4c0-1.16.24-1.4 1.4-1.4h17.2c1.16 0 1.4.24 1.4 1.4v1.2c0 1.16-.24 1.4-1.4 1.4H3.4C2.24 14 2 13.76 2 12.6zm0-8C2 2.24 2.24 2 3.4 2h17.2c1.16 0 1.4.24 1.4 1.4v1.2c0 1.16-.24 1.4-1.4 1.4H3.4C2.24 6 2 5.76 2 4.6zm0 16c0-1.16.24-1.4 1.4-1.4h17.2c1.16 0 1.4.24 1.4 1.4v1.2c0 1.16-.24 1.4-1.4 1.4H3.4C2.24 22 2 21.76 2 20.6z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav><ul><li style="--c:#2563eb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.65 9h18.7c.36 0 .65-.3.65-.66a.7.7 0 0 0-.3-.55l-6.43-4.23C13.68 2.52 12.89 2 12 2s-1.68.52-3.27 1.56L2.29 7.8a.7.7 0 0 0-.29.55c0 .37.29.66.65.66Zm17.7 10.59.69.7c.7.73 1.06 1.1.94 1.4-.13.31-.63.31-1.63.31H3.65c-1 0-1.5 0-1.63-.3-.12-.32.23-.68.94-1.4l.69-.71c.28-.3.42-.44.6-.51s.38-.08.77-.08h13.96c.4 0 .6 0 .77.08s.32.22.6.5ZM12.13 5.75H12m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM9 9v10m-4 0V9m14 0v10m-4 0V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Bank</li><li style="--c:#0d9488"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5M14.5 5S12.7 2.5 12 2.5 9.5 5 9.5 5M12 3v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Send</li><li style="--c:#d97706"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 18.65V8.05c0-2.85 0-4.28.88-5.16C5.76 2 7.18 2 10 2h4c2.83 0 4.24 0 5.12.89.88.88.88 2.31.88 5.16v10.6c0 1.5 0 2.26-.46 2.56-.76.49-1.92-.53-2.51-.9-.49-.3-.73-.46-1-.47-.29-.01-.54.14-1.06.47l-1.91 1.2c-.52.33-.77.49-1.06.49s-.54-.16-1.06-.49l-1.91-1.2c-.49-.3-.73-.46-1-.47-.29-.01-.54.14-1.06.47-.59.37-1.75 1.39-2.5.9C4 20.91 4 20.16 4 18.65ZM11 11H8m6-4H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Bills</li><li style="--c:#db2777"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.46 9.34c-.24 0-.47-.2-.46-.46.07-1.54.25-2.55.78-3.34q.46-.7 1.1-1.18C5.07 3.5 6.7 3.5 10 3.5h4.02c3.29 0 4.93 0 6.1.86q.64.49 1.11 1.18c.53.8.71 1.8.78 3.34.01.26-.22.46-.46.46-1.4 0-2.51 1.2-2.51 2.66s1.12 2.66 2.5 2.66c.25 0 .48.2.47.46-.07 1.54-.25 2.55-.78 3.34q-.46.7-1.1 1.18c-1.18.86-2.82.86-6.11.86H9.99c-3.29 0-4.93 0-6.1-.86q-.65-.48-1.11-1.18c-.53-.8-.71-1.8-.78-3.34-.01-.26.22-.46.46-.46 1.39 0 2.51-1.2 2.51-2.66s-1.12-2.66-2.5-2.66ZM9 3.5v17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Tickets</li><li style="--c:#ea580c"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9c0-.75 0-1.12.2-1.4q.2-.27.55-.44C4.1 7 4.57 7 5.5 7h13c.93 0 1.4 0 1.75.16q.35.16.55.44c.2.28.2.65.2 1.4s0 1.12-.2 1.4q-.2.27-.55.44c-.35.16-.82.16-1.75.16h-13c-.93 0-1.4 0-1.75-.16q-.35-.16-.55-.44C3 10.12 3 9.75 3 9Zm3-5.21C6 2.79 6.8 2 7.79 2h.35A3.86 3.86 0 0 1 12 5.86V7H9.21A3.2 3.2 0 0 1 6 3.79Zm12 0c0-1-.8-1.79-1.79-1.79h-.35A3.86 3.86 0 0 0 12 5.86V7h2.79A3.2 3.2 0 0 0 18 3.79ZM4 11v4c0 3.3 0 4.95 1.03 5.97C6.05 22 7.7 22 11 22h2c3.3 0 4.95 0 5.97-1.03C20 19.95 20 18.3 20 15v-4m-8 0v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Rewards</li><li style="--c:#475569"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.96 10.58l-.93-1.5a1.5 1.5 0 0 1-.01-1.55l.62-1.06a1.5 1.5 0 0 1 1.32-.74l1.73.03q.36 0 .65-.21.69-.5 1.46-.85.33-.15.5-.45l.82-1.47a1.5 1.5 0 0 1 1.31-.77h1.26c.55 0 1.05.3 1.31.77l.82 1.47q.18.3.5.45.78.35 1.46.85.3.22.65.21l1.73-.03a1.5 1.5 0 0 1 1.33.74l.62 1.06a1.5 1.5 0 0 1-.02 1.54l-.92 1.51q-.18.3-.15.66.08.77 0 1.53-.03.36.15.66l.92 1.51c.29.48.3 1.07.02 1.54l-.62 1.06a1.5 1.5 0 0 1-1.33.75l-1.73-.04q-.36 0-.65.22-.68.5-1.46.84-.32.15-.5.46L14 21.24a1.5 1.5 0 0 1-1.3.77h-1.27a1.5 1.5 0 0 1-1.31-.77l-.82-1.47q-.17-.3-.5-.46a8 8 0 0 1-1.46-.84 1 1 0 0 0-.65-.22l-1.73.04a1.5 1.5 0 0 1-1.32-.75l-.62-1.06a1.5 1.5 0 0 1 .01-1.54l.93-1.5q.18-.31.14-.67a8 8 0 0 1 0-1.53q.04-.35-.14-.66ZM8.56 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Settings</li></ul></div>',c:`.mx-shift{width:300px;max-width:100%;font:600 14px/1.3 var(--font-body);color:var(--text-primary)}
.mx-shift nav{display:flex;gap:4px;width:fit-content;margin:0 auto 14px;padding:4px;border-radius:12px;background:var(--bg-hover)}
.mx-shift nav button{width:44px;height:34px;display:grid;place-items:center;border:0;border-radius:9px;corner-shape:round;background:none;color:var(--text-secondary);cursor:pointer}
.mx-shift nav button[aria-pressed=true]{background:var(--bg-surface);color:var(--text-primary);box-shadow:var(--shadow-1)}
.mx-shift nav button:focus-visible{outline:2px solid var(--border-focus)}
.mx-shift ul{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;height:260px;align-content:start;margin:0;padding:0;list-style:none}
.mx-shift li{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;height:96px;border-radius:16px;background:var(--bg-surface);box-shadow:inset 0 0 0 1px var(--border-default);font-size:13px}
.mx-shift li svg{color:var(--c)}
.mx-shift ul.mx-list{grid-template-columns:1fr;gap:6px}
.mx-shift .mx-list li{flex-direction:row;justify-content:flex-start;height:38px;padding:0 14px;border-radius:12px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-shift{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--bg-hover:#eef0f3;--text-secondary:#4f5666;--bg-surface:#ffffff;--shadow-1:0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.08);--border-focus:#2563eb;--border-default:#e2e5ea}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-shift{--text-primary:#f6f7f9;--bg-hover:#262a33;--text-secondary:#cbd0d8;--bg-surface:#13161c;--shadow-1:0 1px 2px rgba(0,0,0,0.16), 0 1px 3px rgba(0,0,0,0.21);--border-focus:#609afa;--border-default:#262a33}
@supports(corner-shape:squircle){.mx-shift,.mx-shift *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-shift,.mx-shift *,.mx-shift ::before,.mx-shift ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-shift,.mx-shift *{box-sizing:border-box}
`,j:`function cardToList(root, signal) {
  const list = root.querySelector('ul'), tabs = root.querySelectorAll('nav button'), items = [...list.children];
  root.querySelector('nav').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    const before = items.map(i => i.getBoundingClientRect());
    list.classList.toggle('mx-list', b === tabs[1]);
    tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
    items.forEach((item, i) => {
      item.getAnimations().forEach(a => a.cancel());
      const a = before[i], z = item.getBoundingClientRect(), k = z.width / item.offsetWidth || 1;
      move(item, [
        { transform: \`translate(\${(a.left - z.left) / k}px,\${(a.top - z.top) / k}px)\`, width: a.width / k + 'px', height: a.height / k + 'px' },
        { transform: 'none', width: z.width / k + 'px', height: z.height / k + 'px' },
      ], { duration: 500, delay: i * 25, fill: 'backwards' });
    });
  }, { signal });
}`,n:["calm","move"],k:"mx-shift",p:"cardToList",f:(()=>{function d(e,n){const t=e.querySelector("ul"),a=e.querySelectorAll("nav button"),r=[...t.children];e.querySelector("nav").addEventListener("click",o=>{const i=o.target.closest("button");if(!i||i.getAttribute("aria-pressed")==="true")return;const c=r.map(s=>s.getBoundingClientRect());t.classList.toggle("mx-list",i===a[1]),a.forEach(s=>s.setAttribute("aria-pressed",s===i)),r.forEach((s,l)=>{s.getAnimations().forEach(m=>m.cancel());const p=c[l],u=s.getBoundingClientRect(),x=u.width/s.offsetWidth||1;v(s,[{transform:`translate(${(p.left-u.left)/x}px,${(p.top-u.top)/x}px)`,width:p.width/x+"px",height:p.height/x+"px"},{transform:"none",width:u.width/x+"px",height:u.height/x+"px"}],{duration:500,delay:l*25,fill:"backwards"})})},{signal:n})}return d})()},h["cover-flow"]={h:'<div class="mx-flow"><article style="--a:#fb923c;--b:#9a3412"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 19.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM18 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM7 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0V2c.33.5.6 2.6 3 3m3 14.5V11c0-.91 0-1.36.25-1.65.24-.28.74-.35 1.74-.48 3.02-.42 5.21-1.67 6.38-2.44.28-.18.42-.28.52-.22s.11.22.11.55v11.17M13 13c4.8 0 8-2.33 9-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Morning ragas<small>42 songs</small></span></article><article style="--a:#38bdf8;--b:#075985"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.98 19.6l-1.74-4.99c-.19-.46-.78-.7-1.27-.58a2.9 2.9 0 0 0-1.82 3.66l.44 1.33a2.9 2.9 0 0 0 3.64 1.83c.46-.2.87-.76.75-1.25Zm6.04 0 1.74-4.99c.19-.46.78-.7 1.27-.58a2.9 2.9 0 0 1 1.82 3.66l-.44 1.33a2.9 2.9 0 0 1-3.64 1.83c-.46-.2-.87-.76-.75-1.25ZM20.08 17c.5-1.5.92-3.56.92-5a9 9 0 1 0-18 0c0 1.44.42 3.5.92 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Deep focus<small>3 hours</small></span></article><article style="--a:#2dd4bf;--b:#115e59"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15 21l-.66-2.62a5 5 0 0 0-1.32-2.28l-1.52-1.5M20 8.2c-2.04 2.3-3.85 1.94-5 1.08a2 2 0 0 1-.35-.35c-.41-.5-.62-.74-.82-.84s-.46-.1-.96-.1L12 8c-3.46.04-5 1.18-6 3.15M12 8l-1.27 1.96c-.7 1.08-1.05 1.61-1.06 2.18q0 .38.12.74c.2.53.7.93 1.71 1.72M15 9.28l-3.5 5.32M4 17.73l.68.16C6.4 18.3 8.2 17.52 9 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Long run<small>28 songs</small></span></article><article style="--a:#fbbf24;--b:#92400e"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.56 7.95Q8.52 9 8.4 9.09c-.3.22-.07.1-.44.22-.1.03-.47.1-1.2.22-1.04.17-2 .63-2.77 1.4-2.19 2.18-3.3 4.6.6 8.49s6.3 2.78 8.49.6a5 5 0 0 0 1.4-2.78c.12-.73.18-1.1.21-1.2.12-.36 0-.13.23-.44q.07-.1 1.14-1.16c1.63-1.63 2.5-3.42-.29-6.2-2.78-2.79-4.57-1.93-6.2-.3ZM21.51 4.5l-1 1.01q-.16.16-.22.2c-.46.38-1.13.38-1.59 0q-.06-.04-.21-.2-.16-.14-.2-.21a1.26 1.26 0 0 1 0-1.6l.2-.2 1-1.01q.16-.16.22-.2a1.26 1.26 0 0 1 1.59 0q.06.04.21.2.16.14.2.21c.38.46.38 1.13 0 1.6zM18 6l-4.33 4.33m-2.1 4.9a1.98 1.98 0 0 1-2.8-2.8 1.98 1.98 0 1 1 2.8 2.8Zm-5.58 1.4 1.4 1.39" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Indie Chennai<small>36 songs</small></span></article><article style="--a:#f472b6;--b:#9d174d"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.19 14.31l 1.47-3.3C6.78 8.47 7.34 7.22 8.4 7.02c1.08-.2 2.06.77 4 2.72l1.84 1.84c1.95 1.94 2.93 2.92 2.73 4-.2 1.07-1.46 1.63-3.98 2.75l-3.31 1.47c-4.17 1.86-6.26 2.79-7.27 1.77-1.02-1-.09-3.1 1.77-7.27ZM6.5 10.5l 7 7m-9-2 4 4M16 8l3-3m2.88 1h-.13M22 6a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-1.12 7.25h-.13m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-2.87-11H18m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-7.12 1H11m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM14.2 2c.4.67.72 2.4-1.2 4m9 3.8c-.67-.4-2.4-.72-4 1.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Friday night<small>51 songs</small></span></article><nav aria-label="Choose a playlist"></nav></div>',c:`.mx-flow{position:relative;width:460px;max-width:100%;height:270px;perspective:900px;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;font:600 15px/1.3 var(--font-body);color:#fff}
.mx-flow article{position:absolute;left:50%;top:16px;width:160px;height:200px;margin-left:-80px;border-radius:20px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,var(--a),var(--b));box-shadow:0 20px 30px -18px rgb(2 6 23/.7)}
.mx-flow small{display:block;font-weight:500;opacity:.9}
.mx-flow nav{position:absolute;inset:auto 0 0;display:flex;justify-content:center;gap:2px}
.mx-flow nav button{width:28px;height:32px;border:0;background:none;padding:0;display:grid;place-items:center;cursor:pointer}
.mx-flow nav button::before{content:"";width:8px;height:8px;border-radius:9px;corner-shape:round;background:var(--border-strong);transition:width .3s var(--ease-standard),background .3s}
.mx-flow nav [aria-current=true]::before{width:22px;background:var(--primary-default)}
.mx-flow nav button:focus-visible{outline:2px solid var(--border-focus);border-radius:8px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-flow{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-strong:#cbd0d8;--ease-standard:cubic-bezier(.2,0,0,1);--primary-default:#2563eb;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-flow{--border-strong:#3a404c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-flow,.mx-flow *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-flow,.mx-flow *,.mx-flow ::before,.mx-flow ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-flow,.mx-flow *{box-sizing:border-box}
`,j:`function coverFlow(root, signal) {
  const cards = [...root.querySelectorAll('article')], nav = root.querySelector('nav'), last = cards.length - 1;
  nav.innerHTML = cards.map((c, i) => \`<button \${i === 3 ? 'class="to"' : ''} aria-label="Playlist \${i + 1}"></button>\`).join('');
  let at = 1, on = 1, from = null, speed = 0, px = 0, moved = 0;
  const go = spring({ v: 1 }, ({ v }) => {
    at = v;
    cards.forEach((c, i) => {
      const d = i - v, k = Math.max(-1, Math.min(1, d));
      c.style.transform = \`translateX(\${k * 74 + d * 44}px) translateZ(\${-Math.abs(k) * 110}px) rotateY(\${-k * 46}deg)\`;
      c.style.zIndex = 20 - Math.round(Math.abs(d) * 2);
      c.style.opacity = Math.max(0, 1.9 - Math.abs(d) * .6);
    });
  }, { stiffness: 120, damping: 20, signal });
  const to = (i, jump) => { on = Math.max(0, Math.min(last, i)); go({ v: on }, jump); [...nav.children].forEach((b, n) => b.setAttribute('aria-current', n === on)); };
  to(1, true);
  root.addEventListener('pointerdown', e => { from = { x: e.clientX, v: at }; px = e.clientX; speed = moved = 0; }, { signal });
  addEventListener('pointermove', e => { if (!from) return; speed = e.clientX - px; px = e.clientX; moved = Math.abs(px - from.x); go({ v: Math.max(-.4, Math.min(last + .4, from.v - (e.clientX - from.x) / 130)) }, true); }, { signal });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { if (!from) return; from = null; if (moved > 4) to(Math.round(at - speed / 22)); }, { signal });
  root.addEventListener('click', e => {
    const dot = [...nav.children].indexOf(e.target.closest('nav button')), card = cards.indexOf(e.target.closest('article'));
    if (dot >= 0) to(dot); else if (card >= 0 && moved < 5) to(card);
  }, { signal });
}`,n:["calm","spring"],k:"mx-flow",p:"coverFlow",f:(()=>{function d(e,n){const t=[...e.querySelectorAll("article")],a=e.querySelector("nav"),r=t.length-1;a.innerHTML=t.map((m,f)=>`<button ${f===3?'class="to"':""} aria-label="Playlist ${f+1}"></button>`).join("");let o=1,i=1,c=null,s=0,l=0,p=0;const u=k({v:1},({v:m})=>{o=m,t.forEach((f,b)=>{const g=b-m,y=Math.max(-1,Math.min(1,g));f.style.transform=`translateX(${y*74+g*44}px) translateZ(${-Math.abs(y)*110}px) rotateY(${-y*46}deg)`,f.style.zIndex=20-Math.round(Math.abs(g)*2),f.style.opacity=Math.max(0,1.9-Math.abs(g)*.6)})},{stiffness:120,damping:20,signal:n}),x=(m,f)=>{i=Math.max(0,Math.min(r,m)),u({v:i},f),[...a.children].forEach((b,g)=>b.setAttribute("aria-current",g===i))};x(1,!0),e.addEventListener("pointerdown",m=>{c={x:m.clientX,v:o},l=m.clientX,s=p=0},{signal:n}),addEventListener("pointermove",m=>{c&&(s=m.clientX-l,l=m.clientX,p=Math.abs(l-c.x),u({v:Math.max(-.4,Math.min(r+.4,c.v-(m.clientX-c.x)/130))},!0))},{signal:n});for(const m of["pointerup","pointercancel"])addEventListener(m,()=>{c&&(c=null,p>4&&x(Math.round(o-s/22)))},{signal:n});e.addEventListener("click",m=>{const f=[...a.children].indexOf(m.target.closest("nav button")),b=t.indexOf(m.target.closest("article"));f>=0?x(f):b>=0&&p<5&&x(b)},{signal:n})}return d})()},h["folder-open"]={h:'<button class="mx-folder" aria-label="Statements, 3 files"><span class="back"></span><span class="doc" style="--i:0"></span><span class="doc" style="--i:2"></span><span class="doc" style="--i:1"></span><span class="flap">Statements</span></button>',c:`.mx-folder{--mx-color:#f59e0b;position:relative;width:190px;height:150px;margin-top:40px;padding:0;border:0;background:none;perspective:700px;cursor:pointer;font:600 14px/1 var(--font-body);-webkit-tap-highlight-color:transparent}
.mx-folder:focus-visible{outline:3px solid var(--border-focus);outline-offset:8px;border-radius:16px}
.mx-folder .back{position:absolute;inset:0;border-radius:6px 18px 18px;background:color-mix(in srgb,var(--mx-color) 80%,#000)}
.mx-folder .back::before{content:"";position:absolute;left:0;bottom:calc(100% - 1px);width:76px;height:18px;border-radius:12px 12px 0 0;background:inherit}
.mx-folder .flap{position:absolute;inset:18px 0 0;border-radius:14px 14px 18px 18px;background:linear-gradient(color-mix(in srgb,var(--mx-color) 82%,#fff),var(--mx-color));box-shadow:inset 0 1px rgb(255 255 255/.5);transform-origin:50% 100%;transition:transform .5s var(--ease-spring);display:flex;align-items:flex-end;padding:16px;color:#451a03}
.mx-folder .doc{position:absolute;left:18px;right:18px;top:14px;height:110px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgb(2 6 23/.18);transition:transform .5s var(--ease-spring) calc(var(--i)*50ms)}
.mx-folder .doc::before{content:"";position:absolute;inset:14px 34px auto 14px;height:5px;border-radius:9px;corner-shape:round;background:#cbd5e1;box-shadow:0 12px #e2e8f0,0 24px #e2e8f0}
.mx-folder:is(:hover,:focus-visible,.open) .flap{transform:rotateX(-38deg)}
.mx-folder:is(:hover,:focus-visible,.open) .doc{transform:translate(calc((var(--i) - 1)*30px),calc(-46px - (1 - abs(var(--i) - 1))*12px)) rotate(calc((var(--i) - 1)*9deg))}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-folder{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-focus:#2563eb;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-folder{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-folder,.mx-folder *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-folder,.mx-folder *,.mx-folder ::before,.mx-folder ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-folder,.mx-folder *{box-sizing:border-box}
`,j:`function folderOpen(root, signal) {
  root.addEventListener('click', () => root.classList.toggle('open'), { signal });
}`,n:[],k:"mx-folder",p:"folderOpen",f:(()=>{function d(e,n){e.addEventListener("click",()=>e.classList.toggle("open"),{signal:n})}return d})()},h["shared-expand"]={h:'<div class="mx-grow"><div class="grid"><button style="--a:#f97316;--b:#7c2d12">Hampi</button><button style="--a:#22d3ee;--b:#155e75">Andaman</button><button style="--a:#4ade80;--b:#14532d">Munnar</button><button style="--a:#fbbf24;--b:#92400e">Jaisalmer</button></div><div class="page"><div class="pic"></div><button class="mx-x" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 19 5 5m14 0L5 19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="txt"><b></b>Three nights, breakfast and a local guide. Free to cancel until two days before.</div></div></div>',c:`.mx-grow{position:relative;width:300px;max-width:100%;height:340px;overflow:hidden;border-radius:24px;background:var(--bg-surface);box-shadow:0 0 0 1px var(--border-default);font:500 14px/1.45 var(--font-body);color:var(--text-secondary)}
.mx-grow .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;height:100%}
.mx-grow .grid button{position:relative;border:0;border-radius:16px;background:linear-gradient(150deg,var(--a),var(--b));color:#fff;font:600 14px/1.3 var(--font-body);cursor:pointer;display:flex;align-items:flex-end;padding:12px;text-align:left}
.mx-grow .grid button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
.mx-grow .page{position:absolute;inset:0;background:var(--bg-surface);visibility:hidden}
.mx-grow .pic{position:absolute;inset:0 0 auto;height:180px;background:linear-gradient(150deg,var(--a),var(--b));transform-origin:0 0}
.mx-grow .txt{position:absolute;inset:196px 18px 0}
.mx-grow .txt b{display:block;margin-bottom:4px;font:400 24px/1.2 var(--font-heading);color:var(--text-primary)}
.mx-grow .mx-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border:0;border-radius:50%;corner-shape:round;display:grid;place-items:center;background:rgb(2 6 23/.45);color:#fff;cursor:pointer}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-grow{--bg-surface:#ffffff;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--border-focus:#2563eb;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-grow{--bg-surface:#13161c;--border-default:#262a33;--text-secondary:#cbd0d8;--border-focus:#609afa;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-grow,.mx-grow *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-grow,.mx-grow *,.mx-grow ::before,.mx-grow ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-grow,.mx-grow *{box-sizing:border-box}
`,j:`function sharedExpand(root, signal) {
  const $ = s => root.querySelector(s), page = $('.page'), pic = $('.pic'), txt = $('.txt'), x = $('.mx-x');
  let tile, open = false;
  const frames = () => {
    const a = tile.getBoundingClientRect(), b = root.getBoundingClientRect(), k = b.width / root.offsetWidth;
    return [
      { left: (a.left - b.left) / k + 'px', top: (a.top - b.top) / k + 'px', width: a.width / k + 'px', height: a.height / k + 'px', borderRadius: '16px' },
      { left: '0px', top: '0px', width: root.clientWidth + 'px', height: '180px', borderRadius: '0px' },
    ];
  };
  const o = { duration: 480 };
  root.addEventListener('click', e => {
    const t = e.target.closest('.grid button');
    if (t && !open) {
      open = true; tile = t;
      pic.style.cssText = t.style.cssText;
      txt.querySelector('b').textContent = t.textContent;
      page.style.visibility = 'visible';
      t.style.opacity = 0;
      move(page, [{ backgroundColor: 'transparent' }, {}], o);
      move(pic, frames(), o);
      move(txt, [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 160 });
      move(x, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 250, delay: 260 });
      if (e.detail) x.focus({ preventScroll: true });
    } else if (open && e.target.closest('.mx-x')) {
      open = false;
      move(txt, [{ opacity: 1 }, { opacity: 0 }], { duration: 120 });
      move(x, [{ opacity: 1 }, { opacity: 0 }], { duration: 120 });
      move(page, [{}, { backgroundColor: 'transparent' }], { duration: 300 });
      move(pic, frames().reverse(), { duration: 400 }).finished.then(() => { page.style.visibility = ''; tile.style.opacity = ''; }, () => { });
    }
  }, { signal });
}`,n:["calm","move"],k:"mx-grow",p:"sharedExpand",f:(()=>{function d(e,n){const t=u=>e.querySelector(u),a=t(".page"),r=t(".pic"),o=t(".txt"),i=t(".mx-x");let c,s=!1;const l=()=>{const u=c.getBoundingClientRect(),x=e.getBoundingClientRect(),m=x.width/e.offsetWidth;return[{left:(u.left-x.left)/m+"px",top:(u.top-x.top)/m+"px",width:u.width/m+"px",height:u.height/m+"px",borderRadius:"16px"},{left:"0px",top:"0px",width:e.clientWidth+"px",height:"180px",borderRadius:"0px"}]},p={duration:480};e.addEventListener("click",u=>{const x=u.target.closest(".grid button");x&&!s?(s=!0,c=x,r.style.cssText=x.style.cssText,o.querySelector("b").textContent=x.textContent,a.style.visibility="visible",x.style.opacity=0,v(a,[{backgroundColor:"transparent"},{}],p),v(r,l(),p),v(o,[{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"none"}],{duration:380,delay:160}),v(i,[{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"none"}],{duration:250,delay:260}),u.detail&&i.focus({preventScroll:!0})):s&&u.target.closest(".mx-x")&&(s=!1,v(o,[{opacity:1},{opacity:0}],{duration:120}),v(i,[{opacity:1},{opacity:0}],{duration:120}),v(a,[{},{backgroundColor:"transparent"}],{duration:300}),v(r,l().reverse(),{duration:400}).finished.then(()=>{a.style.visibility="",c.style.opacity=""},()=>{}))},{signal:n})}return d})()},h["spotlight-cards"]={h:'<div class="mx-spot"><article><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.23 11.33l 7-8.98c.54-.7 1.57-.27 1.57.67v6.95c0 .56.4 1.01.9 1.01h3.4c.77 0 1.19 1.03.67 1.7l-7 8.97c-.54.7-1.57.27-1.57-.67v-6.95c0-.56-.4-1.01-.9-1.01H5.9c-.77 0-1.19-1.03-.67-1.7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Instant</b>Money moves in seconds</article><article><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.7 3.5C16.83 2.55 14.5 2 12 2s-4.82.55-6.7 1.5c-.94.46-1.4.69-1.85 1.41C3 5.64 3 6.34 3 7.75v3.49c0 5.68 4.54 8.84 7.17 10.2.74.37 1.1.56 1.83.56s1.1-.19 1.83-.57c2.63-1.35 7.17-4.5 7.17-10.2V7.76c0-1.4 0-2.11-.45-2.84-.45-.72-.91-.95-1.84-1.41Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Protected</b>Insured up to \u20B95 lakh</article><article><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Growing</b>Earn while you save</article><article><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM8 12c0 6 4 10 4 10s4-4 4-10-4-10-4-10-4 4-4 10Zm13 3H3m18-6H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Anywhere</b>Spend in 140 countries</article></div>',c:`.mx-spot{--mx-color:var(--primary-default);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:440px;max-width:100%;font:500 13px/1.45 var(--font-body);color:var(--text-secondary)}
.mx-spot article{position:relative;padding:18px;border-radius:var(--radius-xl);background:var(--border-default);isolation:isolate;overflow:hidden}
.mx-spot article::before,.mx-spot article::after{content:"";position:absolute;z-index:-1;transition:opacity .3s}
.mx-spot article::before{inset:0;opacity:0;background:radial-gradient(180px at var(--x) var(--y),var(--mx-color),transparent)}
.mx-spot article::after{inset:1px;border-radius:calc(var(--radius-xl) - 1px);background:radial-gradient(260px at var(--x,50%) var(--y,-200px),color-mix(in srgb,var(--mx-color) 14%,var(--bg-surface)),var(--bg-surface))}
.mx-spot:hover article::before{opacity:1}
.mx-spot svg{color:var(--mx-color)}
.mx-spot b{display:block;margin:10px 0 2px;color:var(--text-primary);font-size:15px;font-weight:600}
@media(max-width:420px){.mx-spot article{padding:14px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-spot{--primary-default:#2563eb;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--radius-xl:16px;--border-default:#e2e5ea;--bg-surface:#ffffff;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-spot{--text-secondary:#cbd0d8;--border-default:#262a33;--bg-surface:#13161c;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-spot,.mx-spot *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-spot,.mx-spot *,.mx-spot ::before,.mx-spot ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-spot,.mx-spot *{box-sizing:border-box}
`,j:`function spotlightCards(root, signal) {
  root.addEventListener('pointermove', e => {
    for (const card of root.children) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', e.clientX - r.left + 'px');
      card.style.setProperty('--y', e.clientY - r.top + 'px');
    }
  }, { signal });
}`,n:[],k:"mx-spot",p:"spotlightCards",f:(()=>{function d(e,n){e.addEventListener("pointermove",t=>{for(const a of e.children){const r=a.getBoundingClientRect();a.style.setProperty("--x",t.clientX-r.left+"px"),a.style.setProperty("--y",t.clientY-r.top+"px")}},{signal:n})}return d})()},h["swipe-deck"]={h:'<div class="mx-deck" aria-label="Fund ideas"><nav><button data-go="-1" style="--c:#dc2626" aria-label="Skip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 19 5 5m14 0L5 19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button data-go="1" style="--c:#16a34a" aria-label="Save"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav></div>',c:`.mx-deck{position:relative;width:250px;max-width:100%;height:350px;font:500 14px/1.4 var(--font-body);color:#fff}
.mx-deck article{position:absolute;inset:0 0 78px;display:flex;flex-direction:column;justify-content:space-between;padding:20px;border-radius:22px;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c) 74%,#020617));box-shadow:0 14px 28px -16px rgb(2 6 23/.6);transform:translateY(calc(var(--i)*12px)) scale(calc(1 - var(--i)*.06));transform-origin:50% 100%;transition:transform .45s var(--ease-spring);touch-action:none;user-select:none}
.mx-deck article.top{cursor:grab;transition:none}
.mx-deck article.top:active{cursor:grabbing}
.mx-deck b{display:block;font:400 26px/1.15 var(--font-heading)}
.mx-deck em{position:absolute;top:20px;right:18px;padding:4px 10px;border:2.5px solid;border-radius:8px;font:700 15px/1.2 var(--font-body);opacity:0;rotate:10deg}
.mx-deck em+em{rotate:-10deg}
.mx-deck nav{position:absolute;inset:auto 0 0;display:flex;justify-content:center;gap:14px}
.mx-deck nav button{width:46px;height:46px;border:1px solid var(--border-default);border-radius:50%;corner-shape:round;display:grid;place-items:center;background:var(--bg-surface);color:var(--c);cursor:pointer;transition:scale .2s}
.mx-deck nav button:active{scale:.9}
.mx-deck nav button:focus-visible{outline:3px solid var(--border-focus)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-deck{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--font-heading:"Literata", Georgia, "Times New Roman", serif;--border-default:#e2e5ea;--bg-surface:#ffffff;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-deck{--border-default:#262a33;--bg-surface:#13161c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-deck,.mx-deck *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-deck,.mx-deck *,.mx-deck ::before,.mx-deck ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-deck,.mx-deck *{box-sizing:border-box}
`,j:`function swipeDeck(root, signal) {
  const ideas = [['#1d4ed8', '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Bluechip Growth', '14.2% a year, medium risk'], ['#0f766e', '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Green Energy', '21.6% a year, high risk'], ['#b45309', '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Gold Savings', '9.8% a year, low risk'], ['#be185d', '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM8 12c0 6 4 10 4 10s4-4 4-10-4-10-4-10-4 4-4 10Zm13 3H3m18-6H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'World Tech', '18.1% a year, high risk']];
  let next = 0, from = null, go, busy = false;
  const cards = () => [...root.querySelectorAll('article')];
  const add = () => {
    const [c, icon, name, note] = ideas[next++ % ideas.length], el = document.createElement('article');
    el.style.cssText = \`--c:\${c}\`;
    el.innerHTML = \`\${icon}<em>Save</em><em>Skip</em><div><b>\${name}</b>\${note}</div>\`;
    root.prepend(el);
  };
  const order = () => {
    const all = cards().reverse();
    all.forEach((el, i) => { el.style.setProperty('--i', i); el.style.zIndex = 9 - i; el.classList.toggle('top', !i); });
    const top = all[0], [save, skip] = top.querySelectorAll('em');
    go = spring({ x: 0, y: 0 }, p => {
      top.style.transform = \`translate(\${p.x}px,\${p.y}px) rotate(\${p.x / 14}deg)\`;
      top.at = p;
      save.style.opacity = p.x / 80; skip.style.opacity = -p.x / 80;
    }, { stiffness: 260, damping: 24, signal });
    root.top = top;
  };
  const fling = side => {
    if (busy) return;
    busy = true;
    const top = root.top, at = top.at || { x: 0, y: 0 };
    move(top, [{ transform: \`translate(\${at.x}px,\${at.y}px) rotate(\${at.x / 14}deg)\`, opacity: 1 }, { transform: \`translate(\${side * 420}px,\${at.y + 30}px) rotate(\${side * 28}deg)\`, opacity: 0 }], { duration: 350, easing: 'cubic-bezier(.3,0,.8,.6)' })
      .finished.then(() => { top.remove(); add(); order(); busy = false; }, () => { });
    cards().reverse().slice(1).forEach((el, i) => el.style.setProperty('--i', i));
  };
  add(); add(); add(); order();
  root.addEventListener('pointerdown', e => { if (!busy && e.target.closest('article') === root.top) { from = { x: e.clientX, y: e.clientY }; root.top.setPointerCapture(e.pointerId); } }, { signal });
  root.addEventListener('pointermove', e => { if (from) go({ x: e.clientX - from.x, y: (e.clientY - from.y) * .4 }, true); }, { signal });
  const drop = e => { if (!from) return; const x = e.clientX - from.x; from = null; Math.abs(x) > 80 ? fling(Math.sign(x)) : go({ x: 0, y: 0 }); };
  root.addEventListener('pointerup', drop, { signal });
  root.addEventListener('pointercancel', () => { from = null; go({ x: 0, y: 0 }); }, { signal });
  root.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) fling(+b.dataset.go); }, { signal });
}`,n:["calm","move","spring"],k:"mx-deck",p:"swipeDeck",f:(()=>{function d(e,n){const t=[["#1d4ed8",'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Bluechip Growth","14.2% a year, medium risk"],["#0f766e",'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Green Energy","21.6% a year, high risk"],["#b45309",'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Gold Savings","9.8% a year, low risk"],["#be185d",'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM8 12c0 6 4 10 4 10s4-4 4-10-4-10-4-10-4 4-4 10Zm13 3H3m18-6H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"World Tech","18.1% a year, high risk"]];let a=0,r=null,o,i=!1;const c=()=>[...e.querySelectorAll("article")],s=()=>{const[x,m,f,b]=t[a++%t.length],g=document.createElement("article");g.style.cssText=`--c:${x}`,g.innerHTML=`${m}<em>Save</em><em>Skip</em><div><b>${f}</b>${b}</div>`,e.prepend(g)},l=()=>{const x=c().reverse();x.forEach((g,y)=>{g.style.setProperty("--i",y),g.style.zIndex=9-y,g.classList.toggle("top",!y)});const m=x[0],[f,b]=m.querySelectorAll("em");o=k({x:0,y:0},g=>{m.style.transform=`translate(${g.x}px,${g.y}px) rotate(${g.x/14}deg)`,m.at=g,f.style.opacity=g.x/80,b.style.opacity=-g.x/80},{stiffness:260,damping:24,signal:n}),e.top=m},p=x=>{if(i)return;i=!0;const m=e.top,f=m.at||{x:0,y:0};v(m,[{transform:`translate(${f.x}px,${f.y}px) rotate(${f.x/14}deg)`,opacity:1},{transform:`translate(${x*420}px,${f.y+30}px) rotate(${x*28}deg)`,opacity:0}],{duration:350,easing:"cubic-bezier(.3,0,.8,.6)"}).finished.then(()=>{m.remove(),s(),l(),i=!1},()=>{}),c().reverse().slice(1).forEach((b,g)=>b.style.setProperty("--i",g))};s(),s(),s(),l(),e.addEventListener("pointerdown",x=>{!i&&x.target.closest("article")===e.top&&(r={x:x.clientX,y:x.clientY},e.top.setPointerCapture(x.pointerId))},{signal:n}),e.addEventListener("pointermove",x=>{r&&o({x:x.clientX-r.x,y:(x.clientY-r.y)*.4},!0)},{signal:n});const u=x=>{if(!r)return;const m=x.clientX-r.x;r=null,Math.abs(m)>80?p(Math.sign(m)):o({x:0,y:0})};e.addEventListener("pointerup",u,{signal:n}),e.addEventListener("pointercancel",()=>{r=null,o({x:0,y:0})},{signal:n}),e.addEventListener("click",x=>{const m=x.target.closest("[data-go]");m&&p(+m.dataset.go)},{signal:n})}return d})()},h["tilt-card"]={h:'<div class="mx-tilt"><div class="l" style="--d:-8"><svg viewBox="0 0 300 360" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="360" fill="#f97316"/><rect width="300" height="150" fill="#0e7490" opacity=".75"/><circle cx="196" cy="150" r="44" fill="#fff7ed"/></svg></div><div class="l" style="--d:6"><svg viewBox="0 0 300 360" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 240L70 130l60 70 56-54 70 66 70-30v220H-20z" fill="#9a3412"/></svg></div><div class="l" style="--d:16"><svg viewBox="0 0 300 360" preserveAspectRatio="none" aria-hidden="true"><path d="M-30 290c60-60 120-10 170-36s100-30 190 20v120H-30z" fill="#431407"/><path d="M60 268v-34M52 250l8-20 8 20zM226 262v-40M216 244l10-26 10 26z" stroke="#1c0a03" stroke-width="4" fill="#1c0a03"/></svg></div><div class="l t" style="--d:26"><b>Hampi at dusk</b>3 days \xB7 from \u20B98,400</div></div>',c:`.mx-tilt{--tilt:12;position:relative;display:block;width:260px;max-width:100%;height:320px;border-radius:24px;overflow:hidden;transform-style:preserve-3d;background:#0c4a6e;color:#fff;font:500 14px/1.4 var(--font-body);box-shadow:0 24px 48px -24px rgb(2 6 23/.6);will-change:transform}
.mx-tilt .l{position:absolute;inset:-24px;transform:translate(calc(var(--mx,0)*var(--d)*1px),calc(var(--my,0)*var(--d)*1px))}
.mx-tilt svg{width:100%;height:100%;display:block}
.mx-tilt .t{inset:auto 20px 18px;text-shadow:0 1px 8px rgb(0 0 0/.35)}
.mx-tilt .t b{display:block;font:400 26px/1.2 var(--font-heading)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-tilt{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--font-heading:"Literata", Georgia, "Times New Roman", serif}
@supports(corner-shape:squircle){.mx-tilt,.mx-tilt *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-tilt,.mx-tilt *,.mx-tilt ::before,.mx-tilt ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-tilt,.mx-tilt *{box-sizing:border-box}
`,j:`function tiltCard(root, signal) {
  const go = spring({ x: 0, y: 0 }, p => {
    const tilt = parseFloat(getComputedStyle(root).getPropertyValue('--tilt'));
    root.style.transform = \`perspective(900px) rotateX(\${-p.y * tilt}deg) rotateY(\${p.x * tilt}deg)\`;
    root.style.setProperty('--mx', p.x);
    root.style.setProperty('--my', p.y);
  }, { stiffness: 140, damping: 15, signal });
  const box = root.parentElement;
  box.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
    go(Math.abs(x) < 1.1 && Math.abs(y) < 1.1 ? { x, y } : { x: 0, y: 0 });
  }, { signal });
  box.addEventListener('pointerleave', () => go({ x: 0, y: 0 }), { signal });
}`,n:["calm","spring"],k:"mx-tilt",p:"tiltCard",f:(()=>{function d(e,n){const t=k({x:0,y:0},r=>{const o=parseFloat(getComputedStyle(e).getPropertyValue("--tilt"));e.style.transform=`perspective(900px) rotateX(${-r.y*o}deg) rotateY(${r.x*o}deg)`,e.style.setProperty("--mx",r.x),e.style.setProperty("--my",r.y)},{stiffness:140,damping:15,signal:n}),a=e.parentElement;a.addEventListener("pointermove",r=>{const o=e.getBoundingClientRect(),i=(r.clientX-o.left)/o.width*2-1,c=(r.clientY-o.top)/o.height*2-1;t(Math.abs(i)<1.1&&Math.abs(c)<1.1?{x:i,y:c}:{x:0,y:0})},{signal:n}),a.addEventListener("pointerleave",()=>t({x:0,y:0}),{signal:n})}return d})()},h["blur-in"]={h:'<p class="mx-focus" aria-label="A good system disappears and leaves only the work">A good system disappears and leaves only the work</p>',c:`.mx-focus{max-width:440px;margin:0;font:400 32px/1.3 var(--font-heading);letter-spacing:-.015em;text-align:center;color:var(--text-primary);text-wrap:balance}
.mx-focus span{display:inline-block;white-space:nowrap}
.mx-focus i{display:inline-block;font-style:normal}
@media(max-width:480px){.mx-focus{font-size:27px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-focus{--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-focus{--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-focus,.mx-focus *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-focus,.mx-focus *,.mx-focus ::before,.mx-focus ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-focus,.mx-focus *{box-sizing:border-box}
`,j:`function blurIn(root, signal) {
  const text = root.getAttribute('aria-label');
  root.innerHTML = text.split(' ').map(w => \`<span aria-hidden="true">\${[...w].map(c => \`<i>\${c}</i>\`).join('')}</span>\`).join(' ');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    root.querySelectorAll('i').forEach((c, i) => move(c, [{ filter: 'blur(12px)', opacity: 0, transform: 'translateY(8px)' }, { filter: 'blur(0)', opacity: 1, transform: 'none' }], { duration: 600, delay: i * 22 }));
  }, { threshold: .5 });
  io.observe(root);
  signal.addEventListener('abort', () => io.disconnect());
}`,n:["calm","move"],k:"mx-focus",p:"blurIn",f:(()=>{function d(e,n){const t=e.getAttribute("aria-label");e.innerHTML=t.split(" ").map(r=>`<span aria-hidden="true">${[...r].map(o=>`<i>${o}</i>`).join("")}</span>`).join(" ");const a=new IntersectionObserver(([r])=>{r.isIntersecting&&(a.disconnect(),e.querySelectorAll("i").forEach((o,i)=>v(o,[{filter:"blur(12px)",opacity:0,transform:"translateY(8px)"},{filter:"blur(0)",opacity:1,transform:"none"}],{duration:600,delay:i*22})))},{threshold:.5});a.observe(e),n.addEventListener("abort",()=>a.disconnect())}return d})()},h["decode-text"]={h:'<p class="mx-decode" aria-label="End-to-end encrypted" tabindex="0">End-to-end encrypted</p>',c:`.mx-decode{display:inline-block;margin:0;font:500 24px/1.4 var(--font-mono);letter-spacing:.01em;color:var(--text-primary);cursor:default;white-space:nowrap}
.mx-decode i{font-style:normal;color:var(--primary-text)}
@media(max-width:480px){.mx-decode{font-size:19px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-decode{--font-mono:"JetBrains Mono", ui-monospace, Menlo, monospace;--text-primary:#13161c;--primary-text:#1d4fd8}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-decode{--text-primary:#f6f7f9;--primary-text:#609afa}
@supports(corner-shape:squircle){.mx-decode,.mx-decode *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-decode,.mx-decode *,.mx-decode ::before,.mx-decode ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-decode,.mx-decode *{box-sizing:border-box}
`,j:`function decodeText(root, signal) {
  const text = root.getAttribute('aria-label'), pool = '#%*+=?/\\\\{}[]01';
  let id;
  const run = () => {
    if (calm()) return;
    clearInterval(id);
    let step = 0;
    id = setInterval(() => {
      const fixed = step++ / 2;
      root.innerHTML = [...text].map((c, i) => i < fixed || c === ' ' ? c : \`<i>\${pool[Math.floor(Math.random() * pool.length)]}</i>\`).join('');
      if (fixed >= text.length) { clearInterval(id); root.textContent = text; }
    }, 45);
  };
  root.addEventListener('pointerenter', run, { signal });
  root.addEventListener('focus', run, { signal });
  signal.addEventListener('abort', () => clearInterval(id));
  run();
}`,n:["calm"],k:"mx-decode",p:"decodeText",f:(()=>{function d(e,n){const t=e.getAttribute("aria-label"),a="#%*+=?/\\{}[]01";let r;const o=()=>{if(C())return;clearInterval(r);let i=0;r=setInterval(()=>{const c=i++/2;e.innerHTML=[...t].map((s,l)=>l<c||s===" "?s:`<i>${a[Math.floor(Math.random()*a.length)]}</i>`).join(""),c>=t.length&&(clearInterval(r),e.textContent=t)},45)};e.addEventListener("pointerenter",o,{signal:n}),e.addEventListener("focus",o,{signal:n}),n.addEventListener("abort",()=>clearInterval(r)),o()}return d})()},h["logo-marquee"]={h:'<div class="mx-ticker"><ul><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.23 11.33l 7-8.98c.54-.7 1.57-.27 1.57.67v6.95c0 .56.4 1.01.9 1.01h3.4c.77 0 1.19 1.03.67 1.7l-7 8.97c-.54.7-1.57.27-1.57-.67v-6.95c0-.56-.4-1.01-.9-1.01H5.9c-.77 0-1.19-1.03-.67-1.7Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Instant payouts</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.7 3.5C16.83 2.55 14.5 2 12 2s-4.82.55-6.7 1.5c-.94.46-1.4.69-1.85 1.41C3 5.64 3 6.34 3 7.75v3.49c0 5.68 4.54 8.84 7.17 10.2.74.37 1.1.56 1.83.56s1.1-.19 1.83-.57c2.63-1.35 7.17-4.5 7.17-10.2V7.76c0-1.4 0-2.11-.45-2.84-.45-.72-.91-.95-1.84-1.41Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Bank-grade safety</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im570" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12c0 6 4 10 4 10s4-4 4-10-4-10-4-10-4 4-4 10Zm13 3H3m18-6H3" stroke="#fff"/><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z" fill="#fff" stroke="#fff"/><clipPath id="im570c"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z"/></clipPath><path d="M8 12c0 6 4 10 4 10s4-4 4-10-4-10-4-10-4 4-4 10Zm13 3H3m18-6H3" stroke="#000" clip-path="url(#im570c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im570)"/></svg>140 countries</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im571" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16l-.01 3M18 4.5l1.44.19a2.93 2.93 0 0 1 .2 5.78L17.5 11M6 4.5l-1.44.19a2.93 2.93 0 0 0-.2 5.78L6.5 11" stroke="#fff"/><path d="M12 19c-1.82 0-3.37.87-3.93 2.03-.25.5.23.97.8.97h6.25c.58 0 1.06-.47.81-.97C15.37 19.87 13.83 19 12 19Zm0-3c3.33 0 4.82-3.3 5.48-6.53.34-1.64.46-3.4.5-4.98l.02-.56C18.02 2.86 17.12 2 16 2H8c-1.12 0-2.02.86-2 1.93l.01.54c.05 1.59.17 3.36.5 5C7.19 12.7 8.68 16 12 16Z" fill="#fff" stroke="#fff"/><clipPath id="im571c"><path d="M12 19c-1.82 0-3.37.87-3.93 2.03-.25.5.23.97.8.97h6.25c.58 0 1.06-.47.81-.97C15.37 19.87 13.83 19 12 19Zm0-3c3.33 0 4.82-3.3 5.48-6.53.34-1.64.46-3.4.5-4.98l.02-.56C18.02 2.86 17.12 2 16 2H8c-1.12 0-2.02.86-2 1.93l.01.54c.05 1.59.17 3.36.5 5C7.19 12.7 8.68 16 12 16Z"/></clipPath><path d="M12 16l-.01 3M18 4.5l1.44.19a2.93 2.93 0 0 1 .2 5.78L17.5 11M6 4.5l-1.44.19a2.93 2.93 0 0 0-.2 5.78L6.5 11" stroke="#000" clip-path="url(#im571c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im571)"/></svg>Zero hidden fees</li></ul></div>',c:`.mx-ticker{--speed:60;display:flex;width:100%;max-width:560px;overflow:hidden;font:600 18px/1 var(--font-body);color:var(--text-secondary);-webkit-mask:linear-gradient(90deg,transparent,#000 12% 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12% 88%,transparent)}
.mx-ticker ul{flex:none;display:flex;align-items:center;margin:0;padding:16px 0;list-style:none;will-change:transform}
.mx-ticker li{display:flex;align-items:center;gap:10px;margin-right:44px;white-space:nowrap}
.mx-ticker svg{color:var(--primary-default)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-ticker{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-secondary:#4f5666;--primary-default:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-ticker{--text-secondary:#cbd0d8}
@supports(corner-shape:squircle){.mx-ticker,.mx-ticker *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-ticker,.mx-ticker *,.mx-ticker ::before,.mx-ticker ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-ticker,.mx-ticker *{box-sizing:border-box}
`,j:`function logoMarquee(root, signal) {
  const first = root.firstElementChild;
  for (let i = 0; i < 2; i++) { const c = first.cloneNode(true); c.setAttribute('aria-hidden', 'true'); root.append(c); }
  let x = 0, last = 0, pace = 1, goal = 1;
  root.addEventListener('pointerenter', () => { goal = .2; }, { signal });
  root.addEventListener('pointerleave', () => { goal = 1; }, { signal });
  loop(root, t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    pace += (goal - pace) * Math.min(1, dt * 5);
    x = (x + dt * pace * parseFloat(getComputedStyle(root).getPropertyValue('--speed'))) % first.offsetWidth;
    for (const c of root.children) c.style.transform = \`translateX(\${-x}px)\`;
  }, signal);
}`,n:["calm","loop"],k:"mx-ticker",p:"logoMarquee",f:(()=>{function d(e,n){const t=e.firstElementChild;for(let c=0;c<2;c++){const s=t.cloneNode(!0);s.setAttribute("aria-hidden","true"),e.append(s)}let a=0,r=0,o=1,i=1;e.addEventListener("pointerenter",()=>{i=.2},{signal:n}),e.addEventListener("pointerleave",()=>{i=1},{signal:n}),A(e,c=>{const s=Math.min(.05,(c-r)/1e3);r=c,o+=(i-o)*Math.min(1,s*5),a=(a+s*o*parseFloat(getComputedStyle(e).getPropertyValue("--speed")))%t.offsetWidth;for(const l of e.children)l.style.transform=`translateX(${-a}px)`},n)}return d})()},h["marker-text"]={h:'<p class="mx-marker">People save more when the goal has <mark>a name</mark> and they can <mark style="--i:1;--c:#86efac">see it grow</mark>.</p>',c:`.mx-marker{max-width:400px;margin:0;font:400 26px/1.55 var(--font-heading);color:var(--text-primary);text-align:center}
.mx-marker mark{--c:#fde047;padding:0 .12em;border-radius:.5em .2em .6em .25em;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 60%,transparent),var(--c) 5% 92%,color-mix(in srgb,var(--c) 50%,transparent)) 0 60%/0 78% no-repeat;color:inherit;box-decoration-break:clone;-webkit-box-decoration-break:clone;transition:background-size .8s var(--ease-standard) calc(var(--i,0)*.5s)}
.mx-marker.on mark{background-size:100% 78%;color:#1c1917}
@media(max-width:480px){.mx-marker{font-size:22px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-marker{--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c;--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-marker{--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-marker,.mx-marker *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-marker,.mx-marker *,.mx-marker ::before,.mx-marker ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-marker,.mx-marker *{box-sizing:border-box}
`,j:`function markerText(root, signal) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('on'); io.disconnect(); } }, { threshold: .8 });
  io.observe(root);
  signal.addEventListener('abort', () => io.disconnect());
}`,n:[],k:"mx-marker",p:"markerText",f:(()=>{function d(e,n){const t=new IntersectionObserver(([a])=>{a.isIntersecting&&(e.classList.add("on"),t.disconnect())},{threshold:.8});t.observe(e),n.addEventListener("abort",()=>t.disconnect())}return d})()},h["number-roll"]={h:'<button class="mx-wheel" data-values="\u20B984,290|\u20B91,26,540|\u20B997,815" aria-label="\u20B984,290"></button>',c:`.mx-wheel{display:inline-flex;padding:4px 8px;border:0;border-radius:12px;background:none;font:600 52px/1.1 var(--font-body);letter-spacing:-.04em;font-variant-numeric:tabular-nums;color:var(--text-primary);cursor:pointer}
.mx-wheel:focus-visible{outline:3px solid var(--border-focus)}
.mx-wheel .d{height:1.1em;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 14% 86%,transparent);mask:linear-gradient(transparent,#000 14% 86%,transparent)}
.mx-wheel .d span{display:block;transition:transform .9s var(--ease-standard) calc(var(--i)*50ms)}
.mx-wheel .d i{display:block;font-style:normal;height:1.1em}
@media(max-width:480px){.mx-wheel{font-size:42px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-wheel{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-focus:#2563eb;--ease-standard:cubic-bezier(.2,0,0,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-wheel{--text-primary:#f6f7f9;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-wheel,.mx-wheel *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-wheel,.mx-wheel *,.mx-wheel ::before,.mx-wheel ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-wheel,.mx-wheel *{box-sizing:border-box}
`,j:`function numberRoll(root, signal) {
  const values = root.dataset.values.split('|'), size = Math.max(...values.map(v => v.length));
  const ten = Array.from({ length: 10 }, (_, i) => \`<i>\${i}</i>\`).join('');
  let n = -1;
  const show = () => {
    const text = values[n = (n + 1) % values.length];
    root.setAttribute('aria-label', text);
    if (root.childElementCount !== text.length) root.innerHTML = [...text].map((c, i) => /\\d/.test(c) ? \`<span class="d" style="--i:\${i}"><span>\${ten}</span></span>\` : \`<span>\${c}</span>\`).join('');
    root.offsetWidth;                                    // lets the new wheels start from zero
    [...text].forEach((c, i) => { const d = root.children[i].firstElementChild; if (d) d.style.transform = \`translateY(-\${c * 10}%)\`; });
  };
  root.addEventListener('click', show, { signal });
  show();
}`,n:[],k:"mx-wheel",p:"numberRoll",f:(()=>{function d(e,n){const t=e.dataset.values.split("|"),a=Math.max(...t.map(c=>c.length)),r=Array.from({length:10},(c,s)=>`<i>${s}</i>`).join("");let o=-1;const i=()=>{const c=t[o=(o+1)%t.length];e.setAttribute("aria-label",c),e.childElementCount!==c.length&&(e.innerHTML=[...c].map((s,l)=>/\d/.test(s)?`<span class="d" style="--i:${l}"><span>${r}</span></span>`:`<span>${s}</span>`).join("")),e.offsetWidth,[...c].forEach((s,l)=>{const p=e.children[l].firstElementChild;p&&(p.style.transform=`translateY(-${s*10}%)`)})};e.addEventListener("click",i,{signal:n}),i()}return d})()},h["ring-text"]={h:'<button class="mx-ring" aria-label="Watch the film"><svg class="t" viewBox="0 0 160 160" aria-hidden="true"><path id="mx-ring-path" d="M80 14a66 66 0 1 1 0 132a66 66 0 1 1 0-132" fill="none"/><text><textPath href="#mx-ring-path" textLength="408">Watch the film \xB7 Watch the film \xB7 </textPath></text></svg><span class="c"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.9 12.85c-.36 1.34-2.03 2.29-5.37 4.19-3.23 1.83-4.85 2.75-6.15 2.38a3 3 0 0 1-1.42-.84C5 17.6 5 15.74 5 12s0-5.61.96-6.58q.6-.6 1.42-.84c1.3-.37 2.92.55 6.15 2.38 3.34 1.9 5 2.85 5.36 4.2q.22.84 0 1.69Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>',c:`.mx-ring{--mx-color:var(--primary-default);position:relative;display:grid;place-items:center;width:160px;height:160px;border:0;border-radius:50%;corner-shape:round;background:none;color:var(--text-primary);cursor:pointer}
.mx-ring:focus-visible{outline:3px solid var(--border-focus)}
.mx-ring svg.t{position:absolute;inset:0;overflow:visible;animation:mx-orbit 12s linear infinite}
.mx-ring text{font:600 15.2px/1 var(--font-body);letter-spacing:.06em;fill:currentColor}
.mx-ring .c{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;corner-shape:round;background:var(--mx-color);color:#fff;transition:scale .4s var(--ease-spring)}
.mx-ring:hover .c{scale:1.12}
@keyframes mx-orbit{to{rotate:1turn}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-ring{--primary-default:#2563eb;--text-primary:#13161c;--border-focus:#2563eb;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-ring{--text-primary:#f6f7f9;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-ring,.mx-ring *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-ring,.mx-ring *,.mx-ring ::before,.mx-ring ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-ring,.mx-ring *{box-sizing:border-box}
`,j:`function ringText(root, signal) {
  const spin = root.querySelector('.t').getAnimations()[0];
  root.addEventListener('pointerenter', () => spin?.updatePlaybackRate(3), { signal });
  root.addEventListener('pointerleave', () => spin?.updatePlaybackRate(1), { signal });
}`,n:[],k:"mx-ring",p:"ringText",f:(()=>{function d(e,n){const t=e.querySelector(".t").getAnimations()[0];e.addEventListener("pointerenter",()=>t?.updatePlaybackRate(3),{signal:n}),e.addEventListener("pointerleave",()=>t?.updatePlaybackRate(1),{signal:n})}return d})()},h["rise-text"]={h:'<h2 class="mx-rise">Money that moves the way you do</h2>',c:`.mx-rise{max-width:460px;margin:0;font:400 40px/1.15 var(--font-heading);letter-spacing:-.02em;text-align:center;color:var(--text-primary);text-wrap:balance}
.mx-rise span{display:inline-block;overflow:hidden;padding:.05em .02em .16em;margin-bottom:-.16em;vertical-align:top}
.mx-rise i{display:inline-block;font-style:normal}
@media(max-width:480px){.mx-rise{font-size:32px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-rise{--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-rise{--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-rise,.mx-rise *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-rise,.mx-rise *,.mx-rise ::before,.mx-rise ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-rise,.mx-rise *{box-sizing:border-box}
`,j:`function riseText(root, signal) {
  const text = root.textContent.trim().split(/\\s+/);
  root.innerHTML = text.map(w => \`<span><i>\${w}</i></span>\`).join(' ');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    root.querySelectorAll('i').forEach((w, i) => move(w, [{ transform: 'translateY(115%) rotate(6deg)' }, { transform: 'none' }], { duration: 700, delay: i * 70 }));
  }, { threshold: .5 });
  io.observe(root);
  signal.addEventListener('abort', () => io.disconnect());
}`,n:["calm","move"],k:"mx-rise",p:"riseText",f:(()=>{function d(e,n){const t=e.textContent.trim().split(/\s+/);e.innerHTML=t.map(r=>`<span><i>${r}</i></span>`).join(" ");const a=new IntersectionObserver(([r])=>{r.isIntersecting&&(a.disconnect(),e.querySelectorAll("i").forEach((o,i)=>v(o,[{transform:"translateY(115%) rotate(6deg)"},{transform:"none"}],{duration:700,delay:i*70})))},{threshold:.5});a.observe(e),n.addEventListener("abort",()=>a.disconnect())}return d})()},h["weight-wave"]={h:'<h2 class="mx-weight" aria-label="Expressive">Expressive</h2>',c:`.mx-weight{--mx-color:var(--text-primary);display:flex;margin:0;padding:20px 0;font:300 56px/1 var(--font-body);letter-spacing:-.03em;color:var(--mx-color);cursor:default}
.mx-weight i{font-style:normal;white-space:pre;transition:font-variation-settings .15s linear,transform .15s linear}
@media(max-width:480px){.mx-weight{font-size:44px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-weight{--text-primary:#13161c;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-weight{--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-weight,.mx-weight *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-weight,.mx-weight *,.mx-weight ::before,.mx-weight ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-weight,.mx-weight *{box-sizing:border-box}
`,j:`function weightWave(root, signal) {
  root.innerHTML = [...root.getAttribute('aria-label')].map(c => \`<i aria-hidden="true">\${c}</i>\`).join('');
  const letters = [...root.children];
  const set = x => letters.forEach(l => {
    const r = l.getBoundingClientRect(), k = x === null ? 0 : Math.max(0, 1 - Math.abs(x - r.left - r.width / 2) / 110);
    l.style.fontVariationSettings = \`"wght" \${Math.round(300 + 600 * k)}\`;
    l.style.transform = \`translateY(\${-6 * k}px)\`;
  });
  root.addEventListener('pointermove', e => set(e.clientX), { signal });
  root.addEventListener('pointerleave', () => set(null), { signal });
}`,n:[],k:"mx-weight",p:"weightWave",f:(()=>{function d(e,n){e.innerHTML=[...e.getAttribute("aria-label")].map(r=>`<i aria-hidden="true">${r}</i>`).join("");const t=[...e.children],a=r=>t.forEach(o=>{const i=o.getBoundingClientRect(),c=r===null?0:Math.max(0,1-Math.abs(r-i.left-i.width/2)/110);o.style.fontVariationSettings=`"wght" ${Math.round(300+600*c)}`,o.style.transform=`translateY(${-6*c}px)`});e.addEventListener("pointermove",r=>a(r.clientX),{signal:n}),e.addEventListener("pointerleave",()=>a(null),{signal:n})}return d})()},h["word-rotate"]={h:'<h2 class="mx-turns">Built for <span class="mx-slot" data-words="founders,students,families,freelancers">founders</span></h2>',c:`.mx-turns{--mx-color:var(--primary-default);margin:0;font:400 34px/1.35 var(--font-heading);letter-spacing:-.02em;color:var(--text-primary);text-align:center}
.mx-turns .mx-slot{position:relative;display:inline-block;height:1.35em;vertical-align:bottom;padding:0 .3em;border-radius:12px;background:color-mix(in srgb,var(--mx-color) 13%,transparent);color:color-mix(in srgb,var(--mx-color) 72%,var(--text-primary));overflow:hidden;white-space:nowrap}
.mx-turns .mx-slot span{position:absolute;left:.3em;top:0}
.mx-turns .mx-slot span.ghost{position:static;visibility:hidden}
@media(max-width:480px){.mx-turns{font-size:27px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-turns{--primary-default:#2563eb;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-turns{--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-turns,.mx-turns *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-turns,.mx-turns *,.mx-turns ::before,.mx-turns ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-turns,.mx-turns *{box-sizing:border-box}
`,j:`function wordRotate(root, signal) {
  const slot = root.querySelector('.mx-slot'), words = slot.dataset.words.split(',');
  let n = 0;
  slot.innerHTML = \`<span>\${words[0]}</span>\`;
  slot.setAttribute('aria-label', words.join(', '));
  const fit = w => {
    const g = document.createElement('span');
    g.className = 'ghost'; g.textContent = w; slot.append(g);
    const width = g.getBoundingClientRect().width / (slot.getBoundingClientRect().width / slot.offsetWidth || 1);
    g.remove();
    return width + parseFloat(getComputedStyle(slot).paddingLeft) * 2;
  };
  slot.style.width = fit(words[0]) + 'px';
  const next = () => {
    if (document.hidden || calm()) return;
    n = (n + 1) % words.length;
    const old = slot.lastElementChild, now = document.createElement('span');
    now.textContent = words[n];
    slot.append(now);
    move(slot, [{ width: slot.offsetWidth + 'px' }, { width: fit(words[n]) + 'px' }], { duration: 500 });
    move(old, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], { duration: 400 }).finished.then(() => old.remove(), () => { });
    move(now, [{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500 });
  };
  const id = setInterval(next, 2200);
  signal.addEventListener('abort', () => clearInterval(id));
  document.fonts?.ready.then(() => { if (!signal.aborted) slot.style.width = fit(words[n]) + 'px'; });
}`,n:["calm","move","fit"],k:"mx-turns",p:"wordRotate",f:(()=>{function d(e,n){const t=e.querySelector(".mx-slot"),a=t.dataset.words.split(",");let r=0;t.innerHTML=`<span>${a[0]}</span>`,t.setAttribute("aria-label",a.join(", "));const o=s=>{const l=document.createElement("span");l.className="ghost",l.textContent=s,t.append(l);const p=l.getBoundingClientRect().width/(t.getBoundingClientRect().width/t.offsetWidth||1);return l.remove(),p+parseFloat(getComputedStyle(t).paddingLeft)*2};t.style.width=o(a[0])+"px";const c=setInterval(()=>{if(document.hidden||C())return;r=(r+1)%a.length;const s=t.lastElementChild,l=document.createElement("span");l.textContent=a[r],t.append(l),v(t,[{width:t.offsetWidth+"px"},{width:o(a[r])+"px"}],{duration:500}),v(s,[{transform:"none",opacity:1},{transform:"translateY(-100%)",opacity:0}],{duration:400}).finished.then(()=>s.remove(),()=>{}),v(l,[{transform:"translateY(100%)",opacity:0},{transform:"none",opacity:1}],{duration:500})},2200);n.addEventListener("abort",()=>clearInterval(c)),document.fonts?.ready.then(()=>{n.aborted||(t.style.width=o(a[r])+"px")})}return d})()},h.dock={h:'<nav class="mx-dock" aria-label="Dock"><button style="--a:#60a5fa;--b:#1d4ed8" aria-label="Home"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11.99v2.51c0 3.3 0 4.95 1.03 5.97C5.05 21.5 6.7 21.5 10 21.5h4c3.3 0 4.95 0 5.97-1.03C21 19.45 21 17.8 21 14.5v-2.51c0-1.68 0-2.52-.36-3.25-.35-.73-1.02-1.24-2.34-2.28l-2-1.55C14.23 3.3 13.2 2.5 12 2.5s-2.23.8-4.3 2.4l-2 1.56C4.38 7.5 3.71 8.01 3.36 8.74 3 9.47 3 10.31 3 11.99Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--a:#2dd4bf;--b:#0f766e" aria-label="Wallet"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 3h9c.93 0 1.4 0 1.78.1a3 3 0 0 1 2.12 2.12c.1.39.1.85.1 1.78H5a2 2 0 1 1 0-4ZM3 5v10c0 2.83 0 4.24.88 5.12S6.18 21 9 21h6c2.83 0 4.24 0 5.12-.88S21 17.82 21 15v-2c0-2.83 0-4.24-.88-5.12S17.82 7 15 7H7m14 5h-2c-.46 0-.7 0-.89.05a1.5 1.5 0 0 0-1.06 1.06c-.05.2-.05.43-.05.89s0 .7.05.89c.14.52.54.92 1.06 1.06.2.05.43.05.89.05h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--a:#fbbf24;--b:#b45309" aria-label="Goals"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.74 4.34l-.55-1.98c-.1-.33-.5-.46-.76-.24-1.44 1.17-3 2.75-1.73 5.24 2.58 1.2 4.05-.41 5.17-1.77.23-.28.1-.68-.25-.78zM17 12a5 5 0 1 1-5-5m2-4.8q-.98-.2-2-.2a10 10 0 1 0 9.8 8m-9.77 1.96 4.55-4.55" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--a:#f472b6;--b:#be185d" aria-label="Rewards"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9c0-.75 0-1.12.2-1.4q.2-.27.55-.44C4.1 7 4.57 7 5.5 7h13c.93 0 1.4 0 1.75.16q.35.16.55.44c.2.28.2.65.2 1.4s0 1.12-.2 1.4q-.2.27-.55.44c-.35.16-.82.16-1.75.16h-13c-.93 0-1.4 0-1.75-.16q-.35-.16-.55-.44C3 10.12 3 9.75 3 9Zm3-5.21C6 2.79 6.8 2 7.79 2h.35A3.86 3.86 0 0 1 12 5.86V7H9.21A3.2 3.2 0 0 1 6 3.79Zm12 0c0-1-.8-1.79-1.79-1.79h-.35A3.86 3.86 0 0 0 12 5.86V7h2.79A3.2 3.2 0 0 0 18 3.79ZM4 11v4c0 3.3 0 4.95 1.03 5.97C6.05 22 7.7 22 11 22h2c3.3 0 4.95 0 5.97-1.03C20 19.95 20 18.3 20 15v-4m-8 0v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--a:#fb923c;--b:#c2410c" aria-label="Insights"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6v15H9V6c0-.93 0-1.4.15-1.77a2 2 0 0 1 1.08-1.08C10.6 3 11.07 3 12 3s1.4 0 1.77.15a2 2 0 0 1 1.08 1.08C15 4.6 15 5.07 15 6Zm0 2h2c1.89 0 2.83 0 3.41.59.59.58.59 1.52.59 3.41v5c0 1.89 0 2.83-.59 3.41-.58.59-1.52.59-3.41.59h-2zm-8 5h2v8H7c-1.89 0-2.83 0-3.41-.59C3 19.83 3 18.9 3 17s0-2.83.59-3.41C4.17 13 5.1 13 7 13Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="--a:#94a3b8;--b:#334155" aria-label="Settings"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.96 10.58l-.93-1.5a1.5 1.5 0 0 1-.01-1.55l.62-1.06a1.5 1.5 0 0 1 1.32-.74l1.73.03q.36 0 .65-.21.69-.5 1.46-.85.33-.15.5-.45l.82-1.47a1.5 1.5 0 0 1 1.31-.77h1.26c.55 0 1.05.3 1.31.77l.82 1.47q.18.3.5.45.78.35 1.46.85.3.22.65.21l1.73-.03a1.5 1.5 0 0 1 1.33.74l.62 1.06a1.5 1.5 0 0 1-.02 1.54l-.92 1.51q-.18.3-.15.66.08.77 0 1.53-.03.36.15.66l.92 1.51c.29.48.3 1.07.02 1.54l-.62 1.06a1.5 1.5 0 0 1-1.33.75l-1.73-.04q-.36 0-.65.22-.68.5-1.46.84-.32.15-.5.46L14 21.24a1.5 1.5 0 0 1-1.3.77h-1.27a1.5 1.5 0 0 1-1.31-.77l-.82-1.47q-.17-.3-.5-.46a8 8 0 0 1-1.46-.84 1 1 0 0 0-.65-.22l-1.73.04a1.5 1.5 0 0 1-1.32-.75l-.62-1.06a1.5 1.5 0 0 1 .01-1.54l.93-1.5q.18-.31.14-.67a8 8 0 0 1 0-1.53q.04-.35-.14-.66ZM8.56 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav>',c:`.mx-dock{--grow:1.6;display:flex;align-items:flex-end;gap:10px;height:66px;margin-top:40px;padding:10px;border-radius:22px;background:color-mix(in srgb,var(--bg-surface) 80%,transparent);box-shadow:0 0 0 1px var(--border-default),var(--shadow-3)}
.mx-dock button{position:relative;flex:none;width:46px;height:46px;padding:0;border:0;border-radius:26%;corner-shape:round;display:grid;place-items:center;background:linear-gradient(var(--a),var(--b));color:#fff;cursor:pointer}
.mx-dock svg{width:52%;height:52%}
.mx-dock button::after{content:attr(aria-label);position:absolute;bottom:calc(100% + 8px);left:50%;translate:-50% 4px;padding:5px 9px;border-radius:8px;background:var(--bg-inverse);color:var(--text-inverse);font:500 12px/1.3 var(--font-body);opacity:0;pointer-events:none;transition:opacity .15s,translate .2s}
.mx-dock button:is(:hover,:focus-visible)::after{opacity:1;translate:-50% 0}
.mx-dock button:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
@media(max-width:480px){.mx-dock{gap:7px}.mx-dock button{width:40px;height:40px}.mx-dock{height:60px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-dock{--bg-surface:#ffffff;--border-default:#e2e5ea;--shadow-3:0 4px 8px -2px rgba(16,24,40,.06), 0 12px 20px -4px rgba(16,24,40,.10);--bg-inverse:#13161c;--text-inverse:#ffffff;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-dock{--bg-surface:#13161c;--border-default:#262a33;--shadow-3:0 4px 8px -2px rgba(0,0,0,0.16), 0 12px 20px -4px rgba(0,0,0,0.26);--bg-inverse:#f6f7f9;--text-inverse:#13161c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-dock,.mx-dock *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-dock,.mx-dock *,.mx-dock ::before,.mx-dock ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-dock,.mx-dock *{box-sizing:border-box}
`,j:`function dock(root, signal) {
  const items = [...root.children], base = items[0].offsetWidth;
  const grow = () => parseFloat(getComputedStyle(root).getPropertyValue('--grow'));
  const springs = items.map(el => spring({ s: 1 }, ({ s }) => { el.style.width = el.style.height = base * s + 'px'; }, { stiffness: 300, damping: 26, signal }));
  root.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect(), k = Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / (base * 2.6));
      springs[i]({ s: 1 + (grow() - 1) * Math.sin(k * Math.PI / 2) ** 2 });
    });
  }, { signal });
  root.addEventListener('pointerleave', () => springs.forEach(s => s({ s: 1 })), { signal });
}`,n:["calm","spring"],k:"mx-dock",p:"dock",f:(()=>{function d(e,n){const t=[...e.children],a=t[0].offsetWidth,r=()=>parseFloat(getComputedStyle(e).getPropertyValue("--grow")),o=t.map(i=>k({s:1},({s:c})=>{i.style.width=i.style.height=a*c+"px"},{stiffness:300,damping:26,signal:n}));e.addEventListener("pointermove",i=>{i.pointerType!=="touch"&&t.forEach((c,s)=>{const l=c.getBoundingClientRect(),p=Math.max(0,1-Math.abs(i.clientX-l.left-l.width/2)/(a*2.6));o[s]({s:1+(r()-1)*Math.sin(p*Math.PI/2)**2})})},{signal:n}),e.addEventListener("pointerleave",()=>o.forEach(i=>i({s:1})),{signal:n})}return d})()},h["dynamic-island"]={h:'<div class="mx-island"><button aria-label="Status, tap for the next one"><span class="v on" data-size="126,36" style="justify-content:space-between"><span class="ic" style="flex:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM12 8v4l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b style="font-variant-numeric:tabular-nums">4:32</b></span><span class="v" data-size="208,44"><span class="ic" style="color:#34d399"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 19.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM18 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM7 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0V2c.33.5.6 2.6 3 3m3 14.5V11c0-.91 0-1.36.25-1.65.24-.28.74-.35 1.74-.48 3.02-.42 5.21-1.67 6.38-2.44.28-.18.42-.28.52-.22s.11.22.11.55v11.17M13 13c4.8 0 8-2.33 9-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Night drive</span><span class="eq" style="flex:none"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i></span></span><span class="v" data-size="310,84"><span class="ic" style="--s:48px;--c:#1d4ed8"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM20 21a7.5 7.5 0 0 0-7-6.93L12 14l-1 .04c-3.7.18-6.72 3.27-7 6.96" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><small>Incoming call</small><b>Meera Iyer</b></span><span class="ic" style="--s:40px;--c:#dc2626"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.69 11.86l 3.58-2.94c.82-.67 1.23-1 1.36-1.48.12-.48-.08-.97-.47-1.96l-.07-.17c-.53-1.32-.79-1.97-1.36-2.22-.57-.24-1.23.02-2.54.55l-.96.38c-.62.25-.93.37-1.1.66s-.14.59-.08 1.2c.2 1.88.76 4.22 1.64 5.98a16.6 16.6 0 0 0 7.46 7.46l2.93-3.58c.68-.83 1.01-1.24 1.49-1.36.47-.12.97.07 1.95.47l.17.07c1.32.52 1.97.79 2.22 1.36.24.57-.02 1.23-.55 2.54l-.38.96c-.24.61-.37.92-.66 1.1-.3.17-.6.13-1.2.06-1.75-.22-4.28-.77-5.97-1.62M21 3l-5 5m5 0-5-5" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ic" style="--s:40px;--c:#16a34a"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.69 11.86l 3.58-2.94c.82-.67 1.23-1 1.36-1.48.12-.48-.08-.97-.47-1.96l-.07-.17c-.53-1.32-.79-1.97-1.36-2.22-.57-.24-1.23.02-2.54.55l-.96.38c-.62.25-.93.37-1.1.66s-.14.59-.08 1.2c.2 1.88.76 4.22 1.64 5.98a16.6 16.6 0 0 0 7.46 7.46l2.93-3.58c.68-.83 1.01-1.24 1.49-1.36.47-.12.97.07 1.95.47l.17.07c1.32.52 1.97.79 2.22 1.36.24.57-.02 1.23-.55 2.54l-.38.96c-.24.61-.37.92-.66 1.1-.3.17-.6.13-1.2.06-1.75-.22-4.28-.77-5.97-1.62" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span><span class="v" data-size="286,64"><span class="ic" style="--s:38px;--c:#16a34a"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14l 3.5 3.5L19 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><b>\u20B92,500 paid</b><small>Metro card top-up</small></span></span></button></div>',c:`.mx-island{display:flex;justify-content:center;width:320px;max-width:100%;height:110px;font:500 14px/1.35 var(--font-body)}
.mx-island button{position:relative;padding:0;border:0;background:#05070c;color:#fff;cursor:pointer;overflow:hidden;box-shadow:0 0 0 1px rgb(255 255 255/.14),0 12px 30px -12px rgb(2 6 23/.6);text-align:left}
.mx-island button:focus-visible{outline:3px solid var(--border-focus);outline-offset:3px}
.mx-island .v{position:absolute;inset:0;display:flex;align-items:center;gap:12px;padding:0 14px;opacity:0;filter:blur(6px);scale:.9;transition:opacity .2s,filter .3s,scale .3s}
.mx-island .v.on{opacity:1;filter:none;scale:1;transition-delay:.1s}
.mx-island .v>span:not(.ic){flex:1;min-width:0}
.mx-island small{display:block;color:#94a3b8;font-size:12px}
.mx-island .ic{flex:none;display:grid;place-items:center;width:var(--s,24px);height:var(--s,24px);border-radius:50%;corner-shape:round;background:var(--c,transparent)}
.mx-island .eq{display:flex;gap:3px;align-items:center;height:18px}
.mx-island .eq i{width:3px;height:100%;border-radius:9px;corner-shape:round;background:#34d399;animation:mx-eq .9s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.27s)}
@keyframes mx-eq{from{scale:1 .25}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-island{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-island{--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-island,.mx-island *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-island,.mx-island *,.mx-island ::before,.mx-island ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-island,.mx-island *{box-sizing:border-box}
`,j:`function dynamicIsland(root, signal) {
  const pill = root.firstElementChild, views = [...pill.children];
  let on = 0;
  const go = spring({ w: 126, h: 36 }, p => {
    pill.style.width = p.w + 'px'; pill.style.height = p.h + 'px';
    pill.style.borderRadius = Math.min(p.h / 2, 30) + 'px';
  }, { stiffness: 210, damping: 20, signal });
  const show = (i, jump) => {
    on = i;
    views.forEach((v, n) => v.classList.toggle('on', n === i));
    const [w, h] = views[i].dataset.size.split(',').map(Number);
    go({ w, h }, jump);
  };
  show(0, true);
  pill.addEventListener('click', () => show((on + 1) % views.length), { signal });
}`,n:["calm","spring"],k:"mx-island",p:"dynamicIsland",f:(()=>{function d(e,n){const t=e.firstElementChild,a=[...t.children];let r=0;const o=k({w:126,h:36},c=>{t.style.width=c.w+"px",t.style.height=c.h+"px",t.style.borderRadius=Math.min(c.h/2,30)+"px"},{stiffness:210,damping:20,signal:n}),i=(c,s)=>{r=c,a.forEach((u,x)=>u.classList.toggle("on",x===c));const[l,p]=a[c].dataset.size.split(",").map(Number);o({w:l,h:p},s)};i(0,!0),t.addEventListener("click",()=>i((r+1)%a.length),{signal:n})}return d})()},h["liquid-tabs"]={h:'<nav class="mx-tabs" aria-label="Main"><svg aria-hidden="true"><path fill="currentColor"/></svg><span class="dot"></span><button style="left:0" aria-label="Home"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11.99v2.51c0 3.3 0 4.95 1.03 5.97C5.05 21.5 6.7 21.5 10 21.5h4c3.3 0 4.95 0 5.97-1.03C21 19.45 21 17.8 21 14.5v-2.51c0-1.68 0-2.52-.36-3.25-.35-.73-1.02-1.24-2.34-2.28l-2-1.55C14.23 3.3 13.2 2.5 12 2.5s-2.23.8-4.3 2.4l-2 1.56C4.38 7.5 3.71 8.01 3.36 8.74 3 9.47 3 10.31 3 11.99Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="left:20%" aria-label="Search"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 11a8 8 0 1 0-16 0 8 8 0 0 0 16 0ZM17 17l 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="left:40%" aria-label="Pay"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 13c-.93 0-1.4 0-1.77-.15a2 2 0 0 1-1.08-1.08C7 11.4 7 10.93 7 10s0-1.4.15-1.77a2 2 0 0 1 1.08-1.08C8.6 7 9.07 7 10 7s1.4 0 1.77.15a2 2 0 0 1 1.08 1.08c.15.37.15.84.15 1.77s0 1.4-.15 1.77a2 2 0 0 1-1.08 1.08c-.37.15-.84.15-1.77.15ZM2.5 8.19c.1-2.1.42-3.41 1.35-4.34S6.09 2.6 8.19 2.5M21.5 8.19c-.1-2.1-.42-3.41-1.35-4.34S17.91 2.6 15.81 2.5m0 19c2.1-.1 3.41-.42 4.34-1.35s1.25-2.24 1.35-4.34M8.19 21.5c-2.1-.1-3.41-.42-4.34-1.35S2.6 17.91 2.5 15.81M17 7zm0 4v2c0 1.89 0 2.83-.59 3.41-.58.59-1.52.59-3.41.59m-4 0H7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="left:60%" aria-label="Cards"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 4h4c3.77 0 5.66 0 6.83 1.17S22 8.23 22 12s0 5.66-1.17 6.83S17.77 20 14 20h-4c-3.77 0-5.66 0-6.83-1.17S2 15.77 2 12s0-5.66 1.17-6.83S6.23 4 10 4ZM2.5 9h19M14 15h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button style="left:80%" aria-label="Profile"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM20 21a7.5 7.5 0 0 0-7-6.93L12 14l-1 .04c-3.7.18-6.72 3.27-7 6.96" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav>',c:`.mx-tabs{--mx-color:var(--primary-default);position:relative;width:320px;max-width:100%;height:92px}
.mx-tabs>svg{position:absolute;inset:auto 0 0;width:100%;height:66px;overflow:visible;color:var(--bg-surface);filter:drop-shadow(0 0 .8px rgb(100 116 139/.7)) drop-shadow(0 8px 14px rgb(2 6 23/.12))}
.mx-tabs .dot{position:absolute;left:-24px;top:4px;width:48px;height:48px;border-radius:50%;corner-shape:round;background:var(--mx-color);box-shadow:0 8px 16px -6px var(--mx-color)}
.mx-tabs button{position:absolute;bottom:0;width:20%;height:66px;border:0;background:none;color:var(--text-tertiary);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mx-tabs button svg{transition:translate .4s var(--ease-spring),color .25s}
.mx-tabs button[aria-current=page]{color:#fff}
.mx-tabs button[aria-current=page] svg{translate:0 -31px}
.mx-tabs button:focus-visible{outline:2px solid var(--border-focus);outline-offset:-6px;border-radius:16px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-tabs{--primary-default:#2563eb;--bg-surface:#ffffff;--text-tertiary:#6b7385;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-tabs{--bg-surface:#13161c;--text-tertiary:#9aa2b1;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-tabs,.mx-tabs *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-tabs,.mx-tabs *,.mx-tabs ::before,.mx-tabs ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-tabs,.mx-tabs *{box-sizing:border-box}
`,j:"function liquidTabs(root, signal) {\n  const path = root.querySelector('path'), dot = root.querySelector('.dot'), tabs = [...root.querySelectorAll('button')];\n  const spot = i => root.clientWidth * (i * .2 + .1);\n  let on = 0;\n  const go = spring({ x: spot(0) }, ({ x }) => {\n    const w = root.clientWidth, a = 44, d = 34, r = 22;\n    const l = Math.max(r, x - a), z = Math.min(w - r, x + a);\n    path.setAttribute('d', `M0 ${r}Q0 0 ${Math.min(r, l)} 0H${l}C${x - 26} 0 ${x - 30} ${d} ${x} ${d}S${x + 26} 0 ${z} 0H${Math.max(w - r, z)}Q${w} 0 ${w} ${r}V44Q${w} 66 ${w - r} 66H${r}Q0 66 0 44Z`);\n    dot.style.transform = `translateX(${x}px)`;\n  }, { stiffness: 190, damping: 17, signal });\n  const pick = (i, jump) => { on = i; go({ x: spot(i) }, jump); tabs.forEach((t, n) => n === i ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current')); };\n  tabs.forEach((t, i) => t.addEventListener('click', () => pick(i), { signal }));\n  const ro = new ResizeObserver(() => go({ x: spot(on) }, true));\n  ro.observe(root);\n  signal.addEventListener('abort', () => ro.disconnect());\n  pick(0, true);\n}",n:["calm","spring"],k:"mx-tabs",p:"liquidTabs",f:(()=>{function d(e,n){const t=e.querySelector("path"),a=e.querySelector(".dot"),r=[...e.querySelectorAll("button")],o=p=>e.clientWidth*(p*.2+.1);let i=0;const c=k({x:o(0)},({x:p})=>{const u=e.clientWidth,x=44,m=34,f=22,b=Math.max(f,p-x),g=Math.min(u-f,p+x);t.setAttribute("d",`M0 ${f}Q0 0 ${Math.min(f,b)} 0H${b}C${p-26} 0 ${p-30} ${m} ${p} ${m}S${p+26} 0 ${g} 0H${Math.max(u-f,g)}Q${u} 0 ${u} ${f}V44Q${u} 66 ${u-f} 66H${f}Q0 66 0 44Z`),a.style.transform=`translateX(${p}px)`},{stiffness:190,damping:17,signal:n}),s=(p,u)=>{i=p,c({x:o(p)},u),r.forEach((x,m)=>m===p?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"))};r.forEach((p,u)=>p.addEventListener("click",()=>s(u),{signal:n}));const l=new ResizeObserver(()=>c({x:o(i)},!0));l.observe(e),n.addEventListener("abort",()=>l.disconnect()),s(0,!0)}return d})()},h["mega-menu"]={h:'<div class="mx-mega"><nav aria-label="Main"><i></i><button aria-expanded="false">Products<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 9s-4.42 6-6 6-6-6-6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button aria-expanded="false">Learn<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 9s-4.42 6-6 6-6-6-6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button aria-expanded="false">Help<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 9s-4.42 6-6 6-6-6-6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav><div class="mx-panel"><div class="page" style="width:300px"><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Mutual funds<small>Start from \u20B9500 a month</small></span></a><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 5.5h4c.61-1.23 1.87-2 3.24-2H18v3c.83.67 2 2 2 3.5l.49.12c.72.18 1.09.27 1.3.55.21.27.21.64.21 1.4v.3c0 .78 0 1.17-.23 1.44-.22.28-.6.36-1.38.51l-.89.18a6.5 6.5 0 0 1-2.5 2.98l-.29 1.74c-.07.42-.1.63-.2.8a1 1 0 0 1-.5.41c-.17.07-.38.07-.81.07-.4 0-.6 0-.77-.06a1 1 0 0 1-.47-.38c-.1-.14-.15-.34-.25-.72l-.21-.84h-3l-.2.84c-.1.38-.15.58-.26.72a1 1 0 0 1-.47.38c-.17.06-.37.06-.77.06-.43 0-.64 0-.82-.07a1 1 0 0 1-.49-.42c-.1-.16-.13-.37-.2-.8L7 17.49A6.5 6.5 0 0 1 10.5 5.5ZM15.88 9.75h-.13m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM2 8v2c0 1.1.9 2 2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Fixed deposits<small>Up to 8.1% a year</small></span></a><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 11a6.5 2 0 1 0 13 0 6.5 2 0 1 0-13 0ZM2 4a6.5 2 0 1 0 13 0A6.5 2 0 1 0 2 4ZM22 15.5c0 1.1-2.91 2-6.5 2s-6.5-.9-6.5-2M22 11v8.8c0 1.21-2.91 2.2-6.5 2.2S9 21.02 9 19.8V11m-3 0c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2m4 7c-1.9-.23-3.63-.83-4-2V4m13 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Digital gold<small>Buy from \u20B910</small></span></a></div><div class="page" style="width:250px"><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 22H6a2 2 0 1 1 0-4h12a2 2 0 0 0 2-2V2a2 2 0 0 1-2 2h-8c-2.83 0-4.24 0-5.12.88S4 7.18 4 10v10m14.5-2s-1 .76-1 2 1 2 1 2M9 4v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Guides<small>Ten-minute reads</small></span></a><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 3v5M8 5.5H3M8 16l-2 2-2 2m2-2 2 2m-2-2-2-2M20 6h-4m4 12.5h-4m4-3h-4m6-3.5H2m10 10V2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Calculators<small>SIP, tax and loans</small></span></a></div><div class="page" style="width:220px"><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21.5A9.5 9.5 0 1 0 2.5 12c0 1.34.16 2.56.62 3.7.7 1.74.56 3.22-.62 4.8 1.36.66 3.37.64 4.5-.43a9.4 9.4 0 0 0 5 1.43ZM12.2 12H12m-4.3 0h-.2m9.2 0h-.2m-4.1 0a.4.4 0 1 1-.8 0 .4.4 0 0 1 .8 0Zm-4.5 0a.4.4 0 1 1-.8 0 .4.4 0 0 1 .8 0Zm9 0a.4.4 0 1 1-.8 0 .4.4 0 0 1 .8 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Chat with us</span></a><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.69 11.86l 3.58-2.94c.82-.67 1.23-1 1.36-1.48.12-.48-.08-.97-.47-1.96l-.07-.17c-.53-1.32-.79-1.97-1.36-2.22-.57-.24-1.23.02-2.54.55l-.96.38c-.62.25-.93.37-1.1.66s-.14.59-.08 1.2c.2 1.88.76 4.22 1.64 5.98a16.6 16.6 0 0 0 7.46 7.46l2.93-3.58c.68-.83 1.01-1.24 1.49-1.36.47-.12.97.07 1.95.47l.17.07c1.32.52 1.97.79 2.22 1.36.24.57-.02 1.23-.55 2.54l-.38.96c-.24.61-.37.92-.66 1.1-.3.17-.6.13-1.2.06-1.75-.22-4.28-.77-5.97-1.62" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Call back</span></a><a href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM9.5 9.5a2.5 2.5 0 1 1 3.91 2.06c-.68.47-1.41 1.11-1.41 1.94m.13 3.25H12m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Common questions</span></a></div></div></div>',c:`.mx-mega{position:relative;width:520px;max-width:100%;height:270px;font:500 14px/1.4 var(--font-body);color:var(--text-primary)}
.mx-mega nav{position:relative;display:flex;justify-content:center}
.mx-mega nav i{position:absolute;left:0;top:0;height:40px;border-radius:12px;background:var(--bg-hover);opacity:0;transition:transform .3s var(--ease-standard),width .3s var(--ease-standard),opacity .2s}
.mx-mega nav button{position:relative;display:flex;align-items:center;gap:6px;height:40px;padding:0 14px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;cursor:pointer}
.mx-mega nav svg{transition:rotate .3s}
.mx-mega nav [aria-expanded=true] svg{rotate:180deg}
.mx-mega :focus-visible{outline:2px solid var(--border-focus);outline-offset:1px}
.mx-mega .mx-panel{position:absolute;left:0;top:50px;overflow:hidden;border-radius:18px;background:var(--bg-surface-raised);box-shadow:var(--shadow-4),0 0 0 1px var(--border-subtle);opacity:0;visibility:hidden;scale:.96;transform-origin:50% 0;transition:opacity .2s,visibility .2s,scale .2s}
.mx-mega.open .mx-panel{opacity:1;visibility:visible;scale:1}
.mx-mega.warm .mx-panel{transition:transform .35s var(--ease-standard),width .35s var(--ease-standard),height .35s var(--ease-standard),opacity .2s,visibility .2s,scale .2s}
.mx-mega .page{position:absolute;left:0;top:0;display:grid;gap:4px;padding:10px;visibility:hidden}
.mx-mega .page.on{visibility:visible}
.mx-mega .page a{display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;color:inherit;text-decoration:none}
.mx-mega .page a:hover{background:var(--bg-hover)}
.mx-mega .page a svg{flex:none;color:var(--primary-text)}
.mx-mega small{display:block;color:var(--text-tertiary);font-size:12px;font-weight:400}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-mega{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--bg-hover:#eef0f3;--ease-standard:cubic-bezier(.2,0,0,1);--border-focus:#2563eb;--bg-surface-raised:#ffffff;--shadow-4:0 8px 16px -4px rgba(16,24,40,.08), 0 20px 32px -8px rgba(16,24,40,.14);--border-subtle:#eef0f3;--primary-text:#1d4fd8;--text-tertiary:#6b7385}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-mega{--text-primary:#f6f7f9;--bg-hover:#262a33;--border-focus:#609afa;--bg-surface-raised:#1b1f26;--shadow-4:0 8px 16px -4px rgba(0,0,0,0.21), 0 20px 32px -8px rgba(0,0,0,0.36);--border-subtle:#1b1f26;--primary-text:#609afa;--text-tertiary:#9aa2b1}
@supports(corner-shape:squircle){.mx-mega,.mx-mega *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-mega,.mx-mega *,.mx-mega ::before,.mx-mega ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-mega,.mx-mega *{box-sizing:border-box}
`,j:`function megaMenu(root, signal) {
  const links = [...root.querySelectorAll('nav button')], pill = root.querySelector('nav i'), panel = root.querySelector('.mx-panel'), pages = [...panel.children];
  let on = -1, wait;
  const open = i => {
    clearTimeout(wait);
    if (i === on) return;
    const link = links[i], page = pages[i], w = page.offsetWidth, first = on < 0;
    if (first) { root.classList.remove('warm'); root.offsetWidth; }
    const x = Math.max(0, Math.min(root.clientWidth - w, link.offsetLeft + link.offsetWidth / 2 - w / 2));
    panel.style.width = w + 'px'; panel.style.height = page.offsetHeight + 'px';
    panel.style.transform = \`translateX(\${x}px)\`;
    pill.style.cssText = \`width:\${link.offsetWidth}px;transform:translateX(\${link.offsetLeft}px);opacity:1\`;
    pages.forEach((p, n) => p.classList.toggle('on', n === i));
    links.forEach((l, n) => l.setAttribute('aria-expanded', n === i));
    if (!first) move(page, [{ transform: \`translateX(\${i > on ? 60 : -60}px)\`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350 });
    root.offsetWidth;
    root.classList.add('open', 'warm');
    on = i;
  };
  const close = () => { on = -1; root.classList.remove('open'); pill.style.opacity = 0; links.forEach(l => l.setAttribute('aria-expanded', false)); };
  links.forEach((l, i) => {
    l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(i); }, { signal });
    l.addEventListener('click', () => open(i), { signal });
  });
  panel.addEventListener('pointerenter', () => clearTimeout(wait), { signal });
  panel.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) { e.preventDefault(); close(); } }, { signal });
  root.addEventListener('pointerleave', () => { wait = setTimeout(close, 250); }, { signal });
  root.addEventListener('focusout', e => { if (e.relatedTarget && !root.contains(e.relatedTarget)) close(); }, { signal });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && on >= 0) { const l = links[on]; close(); l.focus(); } }, { signal });
}`,n:["calm","move"],k:"mx-mega",p:"megaMenu",f:(()=>{function d(e,n){const t=[...e.querySelectorAll("nav button")],a=e.querySelector("nav i"),r=e.querySelector(".mx-panel"),o=[...r.children];let i=-1,c;const s=p=>{if(clearTimeout(c),p===i)return;const u=t[p],x=o[p],m=x.offsetWidth,f=i<0;f&&(e.classList.remove("warm"),e.offsetWidth);const b=Math.max(0,Math.min(e.clientWidth-m,u.offsetLeft+u.offsetWidth/2-m/2));r.style.width=m+"px",r.style.height=x.offsetHeight+"px",r.style.transform=`translateX(${b}px)`,a.style.cssText=`width:${u.offsetWidth}px;transform:translateX(${u.offsetLeft}px);opacity:1`,o.forEach((g,y)=>g.classList.toggle("on",y===p)),t.forEach((g,y)=>g.setAttribute("aria-expanded",y===p)),f||v(x,[{transform:`translateX(${p>i?60:-60}px)`,opacity:0},{transform:"none",opacity:1}],{duration:350}),e.offsetWidth,e.classList.add("open","warm"),i=p},l=()=>{i=-1,e.classList.remove("open"),a.style.opacity=0,t.forEach(p=>p.setAttribute("aria-expanded",!1))};t.forEach((p,u)=>{p.addEventListener("pointerenter",x=>{x.pointerType==="mouse"&&s(u)},{signal:n}),p.addEventListener("click",()=>s(u),{signal:n})}),r.addEventListener("pointerenter",()=>clearTimeout(c),{signal:n}),r.addEventListener("click",p=>{p.target.closest('a[href="#"]')&&(p.preventDefault(),l())},{signal:n}),e.addEventListener("pointerleave",()=>{c=setTimeout(l,250)},{signal:n}),e.addEventListener("focusout",p=>{p.relatedTarget&&!e.contains(p.relatedTarget)&&l()},{signal:n}),e.addEventListener("keydown",p=>{if(p.key==="Escape"&&i>=0){const u=t[i];l(),u.focus()}},{signal:n})}return d})()},h["radial-menu"]={h:'<div class="mx-radial"><button class="item" style="--i:0" aria-label="Scan"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 13c-.93 0-1.4 0-1.77-.15a2 2 0 0 1-1.08-1.08C7 11.4 7 10.93 7 10s0-1.4.15-1.77a2 2 0 0 1 1.08-1.08C8.6 7 9.07 7 10 7s1.4 0 1.77.15a2 2 0 0 1 1.08 1.08c.15.37.15.84.15 1.77s0 1.4-.15 1.77a2 2 0 0 1-1.08 1.08c-.37.15-.84.15-1.77.15ZM2.5 8.19c.1-2.1.42-3.41 1.35-4.34S6.09 2.6 8.19 2.5M21.5 8.19c-.1-2.1-.42-3.41-1.35-4.34S17.91 2.6 15.81 2.5m0 19c2.1-.1 3.41-.42 4.34-1.35s1.25-2.24 1.35-4.34M8.19 21.5c-2.1-.1-3.41-.42-4.34-1.35S2.6 17.91 2.5 15.81M17 7zm0 4v2c0 1.89 0 2.83-.59 3.41-.58.59-1.52.59-3.41.59m-4 0H7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="item" style="--i:1" aria-label="Send"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5M14.5 5S12.7 2.5 12 2.5 9.5 5 9.5 5M12 3v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="item" style="--i:2" aria-label="Receive"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5m7.5-2S12.7 8 12 8 9.5 5.5 9.5 5.5m2.5 2v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="item" style="--i:3" aria-label="Split"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.25 9.25a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0ZM18.5 20.5c-.23-2.93-2.66-5.25-5.7-5.45L12 15q-.43 0-.81.03c-3 .14-5.46 2.57-5.69 5.47m0-12q-.49-.76-.5-1.75a3.25 3.25 0 0 1 4.5-3m9 4.75q.49-.76.5-1.75a3.25 3.25 0 0 0-4.5-3M22 18c-.18-2.26-2-4.5-4-5M2 18c.18-2.26 2-4.5 4-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="main" aria-label="Quick actions" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m8-8H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>',c:`.mx-radial{--mx-color:var(--primary-default);position:relative;width:240px;height:160px}
.mx-radial button{position:absolute;left:50%;bottom:8px;display:grid;place-items:center;border:0;border-radius:50%;corner-shape:round;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mx-radial .main{z-index:1;width:60px;height:60px;margin-left:-30px;background:var(--mx-color);color:#fff;box-shadow:0 10px 20px -8px var(--mx-color);transition:scale .2s}
.mx-radial .main:active{scale:.92}
.mx-radial .main svg{transition:rotate .45s var(--ease-spring)}
.mx-radial.open .main svg{rotate:45deg}
.mx-radial .item{width:48px;height:48px;margin:0 0 6px -24px;background:var(--bg-surface);color:color-mix(in srgb,var(--mx-color) 72%,var(--text-primary));box-shadow:var(--shadow-3),0 0 0 1px var(--border-default);opacity:0;visibility:hidden;scale:.3;transition:transform .3s var(--ease-standard),scale .3s,opacity .2s,visibility .3s}
.mx-radial.open .item{opacity:1;visibility:visible;scale:1;transform:rotate(calc(-72deg + var(--i)*48deg)) translateY(-92px) rotate(calc(72deg - var(--i)*48deg));transition:transform .5s var(--ease-spring) calc(var(--i)*40ms),scale .5s var(--ease-spring) calc(var(--i)*40ms),opacity .2s calc(var(--i)*40ms)}
.mx-radial button:focus-visible{outline:3px solid var(--border-focus);outline-offset:3px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-radial{--primary-default:#2563eb;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--bg-surface:#ffffff;--text-primary:#13161c;--shadow-3:0 4px 8px -2px rgba(16,24,40,.06), 0 12px 20px -4px rgba(16,24,40,.10);--border-default:#e2e5ea;--ease-standard:cubic-bezier(.2,0,0,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-radial{--bg-surface:#13161c;--text-primary:#f6f7f9;--shadow-3:0 4px 8px -2px rgba(0,0,0,0.16), 0 12px 20px -4px rgba(0,0,0,0.26);--border-default:#262a33;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-radial,.mx-radial *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-radial,.mx-radial *,.mx-radial ::before,.mx-radial ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-radial,.mx-radial *{box-sizing:border-box}
`,j:`function radialMenu(root, signal) {
  const main = root.querySelector('.main');
  const set = open => { root.classList.toggle('open', open); main.setAttribute('aria-expanded', open); };
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b === main && !root.classList.contains('open')); }, { signal });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); main.focus(); } }, { signal });
}`,n:[],k:"mx-radial",p:"radialMenu",f:(()=>{function d(e,n){const t=e.querySelector(".main"),a=r=>{e.classList.toggle("open",r),t.setAttribute("aria-expanded",r)};e.addEventListener("click",r=>{const o=r.target.closest("button");o&&a(o===t&&!e.classList.contains("open"))},{signal:n}),e.addEventListener("keydown",r=>{r.key==="Escape"&&(a(!1),t.focus())},{signal:n})}return d})()},h.aurora={h:'<section class="mx-aurora"><h3>Good evening, Asha</h3></section>',c:`.mx-aurora{--lap:24;position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;overflow:hidden;background:#04101c;color:#fff;isolation:isolate}
.mx-aurora::before{content:"";position:absolute;inset:-40% -10%;z-index:-1;background:repeating-linear-gradient(100deg,#04101c 0 7%,transparent 10% 12%,#04101c 16%),repeating-linear-gradient(100deg,#2563eb 8%,#22d3ee 16%,#34d399 24%,#0ea5e9 32%,#1d4ed8 40%);background-size:300%,200%;filter:blur(26px) saturate(1.3);opacity:.75;animation:mx-drift calc(var(--lap)*1s) linear infinite;-webkit-mask:radial-gradient(70% 60% at 60% 20%,#000,transparent);mask:radial-gradient(70% 60% at 60% 30%,#000,transparent)}
.mx-aurora h3{margin:0;padding:0 20px;font:400 34px/1.2 var(--font-heading);text-align:center;text-wrap:balance}
@keyframes mx-drift{from{background-position:50% 50%,50% 50%}to{background-position:350% 50%,250% 50%}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-aurora{--font-heading:"Literata", Georgia, "Times New Roman", serif}
@supports(corner-shape:squircle){.mx-aurora,.mx-aurora *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-aurora,.mx-aurora *,.mx-aurora ::before,.mx-aurora ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-aurora,.mx-aurora *{box-sizing:border-box}
`,j:"",n:[],k:"mx-aurora",p:"",f:null},h.constellation={h:'<section class="mx-stars-net"><canvas aria-hidden="true"></canvas><h3>Everyone, connected</h3></section>',c:`.mx-stars-net{--mx-color:var(--primary-default);position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;overflow:hidden;background:var(--bg-surface)}
.mx-stars-net canvas{position:absolute;inset:0;width:100%;height:100%}
.mx-stars-net h3{position:relative;margin:0;padding:4px 20px;font:400 34px/1.2 var(--font-heading);color:var(--text-primary);text-align:center;pointer-events:none;background:radial-gradient(closest-side,var(--bg-surface) 40%,transparent)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-stars-net{--primary-default:#2563eb;--bg-surface:#ffffff;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-stars-net{--bg-surface:#13161c;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-stars-net,.mx-stars-net *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-stars-net,.mx-stars-net *,.mx-stars-net ::before,.mx-stars-net ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-stars-net,.mx-stars-net *{box-sizing:border-box}
`,j:`function constellation(root, signal) {
  const canvas = root.querySelector('canvas'), box = fit(canvas, signal);
  const dots = Array.from({ length: 54 }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 7, r: 1.4 + Math.random() * 1.8 }));
  let mouse = null, last = 0;
  root.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse = { x: (e.clientX - r.left) * box.w / r.width, y: (e.clientY - r.top) * box.h / r.height }; }, { signal });
  root.addEventListener('pointerleave', () => { mouse = null; }, { signal });
  loop(root, t => {
    const { c, w, h } = box, dt = Math.min(.05, (t - last) / 1000), reach = 104;
    last = t;
    c.clearRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = getComputedStyle(root).getPropertyValue('--mx-color');
    const pts = dots.map(d => {
      d.x += Math.cos(d.a) * 14 * dt / w; d.y += Math.sin(d.a) * 14 * dt / h;
      if (d.x < 0 || d.x > 1) { d.a = Math.PI - d.a; d.x = Math.min(1, Math.max(0, d.x)); }
      if (d.y < 0 || d.y > 1) { d.a = -d.a; d.y = Math.min(1, Math.max(0, d.y)); }
      c.globalAlpha = .75; c.beginPath(); c.arc(d.x * w, d.y * h, d.r, 0, 7); c.fill();
      return { x: d.x * w, y: d.y * h };
    });
    if (mouse) pts.push(mouse);
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const far = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y), max = pts[j] === mouse ? reach * 1.5 : reach;
      if (far > max) continue;
      c.globalAlpha = (1 - far / max) * .5; c.beginPath(); c.moveTo(pts[i].x, pts[i].y); c.lineTo(pts[j].x, pts[j].y); c.stroke();
    }
  }, signal);
}`,n:["calm","loop","fit"],k:"mx-stars-net",p:"constellation",f:(()=>{function d(e,n){const t=e.querySelector("canvas"),a=Z(t,n),r=Array.from({length:54},()=>({x:Math.random(),y:Math.random(),a:Math.random()*7,r:1.4+Math.random()*1.8}));let o=null,i=0;e.addEventListener("pointermove",c=>{const s=t.getBoundingClientRect();o={x:(c.clientX-s.left)*a.w/s.width,y:(c.clientY-s.top)*a.h/s.height}},{signal:n}),e.addEventListener("pointerleave",()=>{o=null},{signal:n}),A(e,c=>{const{c:s,w:l,h:p}=a,u=Math.min(.05,(c-i)/1e3),x=104;i=c,s.clearRect(0,0,l,p),s.fillStyle=s.strokeStyle=getComputedStyle(e).getPropertyValue("--mx-color");const m=r.map(f=>(f.x+=Math.cos(f.a)*14*u/l,f.y+=Math.sin(f.a)*14*u/p,(f.x<0||f.x>1)&&(f.a=Math.PI-f.a,f.x=Math.min(1,Math.max(0,f.x))),(f.y<0||f.y>1)&&(f.a=-f.a,f.y=Math.min(1,Math.max(0,f.y))),s.globalAlpha=.75,s.beginPath(),s.arc(f.x*l,f.y*p,f.r,0,7),s.fill(),{x:f.x*l,y:f.y*p}));o&&m.push(o);for(let f=0;f<m.length;f++)for(let b=f+1;b<m.length;b++){const g=Math.hypot(m[f].x-m[b].x,m[f].y-m[b].y),y=m[b]===o?x*1.5:x;g>y||(s.globalAlpha=(1-g/y)*.5,s.beginPath(),s.moveTo(m[f].x,m[f].y),s.lineTo(m[b].x,m[b].y),s.stroke())}},n)}return d})()},h["dot-field"]={h:'<section class="mx-dots"><canvas aria-hidden="true"></canvas><h3>Touch the grid</h3></section>',c:`.mx-dots{--mx-color:var(--primary-default);position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;background:var(--bg-surface);overflow:hidden}
.mx-dots canvas{position:absolute;inset:0;width:100%;height:100%}
.mx-dots h3{position:relative;margin:0;padding:0 20px;font:400 34px/1.2 var(--font-heading);color:var(--text-primary);text-align:center;pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-dots{--primary-default:#2563eb;--bg-surface:#ffffff;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c;--border-strong:#cbd0d8}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-dots{--bg-surface:#13161c;--text-primary:#f6f7f9;--border-strong:#3a404c}
@supports(corner-shape:squircle){.mx-dots,.mx-dots *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-dots,.mx-dots *,.mx-dots ::before,.mx-dots ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-dots,.mx-dots *{box-sizing:border-box}
`,j:`function dotField(root, signal) {
  const canvas = root.querySelector('canvas'), box = fit(canvas, signal), gap = 22, dots = new Map();
  let mouse = null, waves = [];
  const at = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * box.w / r.width, y: (e.clientY - r.top) * box.h / r.height }; };
  root.addEventListener('pointermove', e => { mouse = at(e); }, { signal });
  root.addEventListener('pointerleave', () => { mouse = null; }, { signal });
  root.addEventListener('pointerdown', e => waves.push({ ...at(e), t: performance.now() }), { signal });
  loop(root, t => {
    const { c, w, h } = box, style = getComputedStyle(root), on = style.getPropertyValue('--mx-color'), off = style.getPropertyValue('--border-strong');
    c.clearRect(0, 0, w, h);
    waves = waves.filter(v => t - v.t < 1400);
    for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) {
      const key = x * 9999 + y, d = dots.get(key) || { x: 0, y: 0, k: 0 };
      let gx = 0, gy = 0, k = 0;
      if (mouse) {
        const dx = x - mouse.x, dy = y - mouse.y, far = Math.hypot(dx, dy) || 1;
        k = Math.max(0, 1 - far / 120); gx = dx / far * k * 16; gy = dy / far * k * 16;
      }
      for (const v of waves) {
        const dx = x - v.x, dy = y - v.y, far = Math.hypot(dx, dy) || 1, p = Math.max(0, 1 - Math.abs(far - (t - v.t) * .42) / 40) * (1 - (t - v.t) / 1400);
        gx += dx / far * p * 16; gy += dy / far * p * 16; k = Math.max(k, p);
      }
      d.x += (gx - d.x) * .16; d.y += (gy - d.y) * .16; d.k += (k - d.k) * .16;
      dots.set(key, d);
      c.globalAlpha = .55 + d.k * .45;
      c.fillStyle = d.k > .06 ? on : off;
      c.beginPath(); c.arc(x + d.x, y + d.y, 1.5 + d.k * 2.6, 0, 7); c.fill();
    }
  }, signal);
}`,n:["calm","loop","fit"],k:"mx-dots",p:"dotField",f:(()=>{function d(e,n){const t=e.querySelector("canvas"),a=Z(t,n),r=22,o=new Map;let i=null,c=[];const s=l=>{const p=t.getBoundingClientRect();return{x:(l.clientX-p.left)*a.w/p.width,y:(l.clientY-p.top)*a.h/p.height}};e.addEventListener("pointermove",l=>{i=s(l)},{signal:n}),e.addEventListener("pointerleave",()=>{i=null},{signal:n}),e.addEventListener("pointerdown",l=>c.push({...s(l),t:performance.now()}),{signal:n}),A(e,l=>{const{c:p,w:u,h:x}=a,m=getComputedStyle(e),f=m.getPropertyValue("--mx-color"),b=m.getPropertyValue("--border-strong");p.clearRect(0,0,u,x),c=c.filter(g=>l-g.t<1400);for(let g=r/2;g<x;g+=r)for(let y=r/2;y<u;y+=r){const M=y*9999+g,w=o.get(M)||{x:0,y:0,k:0};let B=0,E=0,S=0;if(i){const L=y-i.x,$=g-i.y,j=Math.hypot(L,$)||1;S=Math.max(0,1-j/120),B=L/j*S*16,E=$/j*S*16}for(const L of c){const $=y-L.x,j=g-L.y,q=Math.hypot($,j)||1,V=Math.max(0,1-Math.abs(q-(l-L.t)*.42)/40)*(1-(l-L.t)/1400);B+=$/q*V*16,E+=j/q*V*16,S=Math.max(S,V)}w.x+=(B-w.x)*.16,w.y+=(E-w.y)*.16,w.k+=(S-w.k)*.16,o.set(M,w),p.globalAlpha=.55+w.k*.45,p.fillStyle=w.k>.06?f:b,p.beginPath(),p.arc(y+w.x,g+w.y,1.5+w.k*2.6,0,7),p.fill()}},n)}return d})()},h["grid-glow"]={h:'<section class="mx-cells"><canvas aria-hidden="true"></canvas><h3>Built on a grid</h3></section>',c:`.mx-cells{--mx-color:#38bdf8;position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;overflow:hidden;background:#070c16}
.mx-cells canvas{position:absolute;inset:0;width:100%;height:100%;-webkit-mask:radial-gradient(75% 80% at 50% 50%,#000 40%,transparent);mask:radial-gradient(75% 80% at 50% 50%,#000 40%,transparent)}
.mx-cells h3{position:relative;margin:0;padding:0 20px;font:400 34px/1.2 var(--font-heading);color:#fff;text-align:center;pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-cells{--font-heading:"Literata", Georgia, "Times New Roman", serif}
@supports(corner-shape:squircle){.mx-cells,.mx-cells *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-cells,.mx-cells *,.mx-cells ::before,.mx-cells ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-cells,.mx-cells *{box-sizing:border-box}
`,j:`function gridGlow(root, signal) {
  const canvas = root.querySelector('canvas'), box = fit(canvas, signal), size = 34, heat = new Map();
  let idle = 0;
  const light = (cx, cy, v = 1) => heat.set(cx + ',' + cy, Math.max(v, heat.get(cx + ',' + cy) || 0));
  root.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) * box.w / r.width / size), y = Math.floor((e.clientY - r.top) * box.h / r.height / size);
    light(x, y);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.random() < .3) light(x + a, y + b, .5);
    idle = performance.now() + 1500;
  }, { signal });
  loop(root, t => {
    const { c, w, h } = box, color = getComputedStyle(root).getPropertyValue('--mx-color');
    if (t > idle && Math.random() < .08) light(Math.floor(Math.random() * w / size), Math.floor(Math.random() * h / size), .6);
    c.clearRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = color;
    c.globalAlpha = .16; c.lineWidth = 1; c.beginPath();
    for (let x = .5; x < w; x += size) { c.moveTo(x, 0); c.lineTo(x, h); }
    for (let y = .5; y < h; y += size) { c.moveTo(0, y); c.lineTo(w, y); }
    c.stroke();
    for (const [key, v] of heat) {
      const [x, y] = key.split(',');
      c.globalAlpha = v * .7;
      c.fillRect(x * size + 1.5, y * size + 1.5, size - 2, size - 2);
      v < .02 ? heat.delete(key) : heat.set(key, v * .955);
    }
  }, signal);
}`,n:["calm","loop","fit"],k:"mx-cells",p:"gridGlow",f:(()=>{function d(e,n){const t=e.querySelector("canvas"),a=Z(t,n),r=34,o=new Map;let i=0;const c=(s,l,p=1)=>o.set(s+","+l,Math.max(p,o.get(s+","+l)||0));e.addEventListener("pointermove",s=>{const l=t.getBoundingClientRect(),p=Math.floor((s.clientX-l.left)*a.w/l.width/r),u=Math.floor((s.clientY-l.top)*a.h/l.height/r);c(p,u);for(const[x,m]of[[1,0],[-1,0],[0,1],[0,-1]])Math.random()<.3&&c(p+x,u+m,.5);i=performance.now()+1500},{signal:n}),A(e,s=>{const{c:l,w:p,h:u}=a,x=getComputedStyle(e).getPropertyValue("--mx-color");s>i&&Math.random()<.08&&c(Math.floor(Math.random()*p/r),Math.floor(Math.random()*u/r),.6),l.clearRect(0,0,p,u),l.fillStyle=l.strokeStyle=x,l.globalAlpha=.16,l.lineWidth=1,l.beginPath();for(let m=.5;m<p;m+=r)l.moveTo(m,0),l.lineTo(m,u);for(let m=.5;m<u;m+=r)l.moveTo(0,m),l.lineTo(p,m);l.stroke();for(const[m,f]of o){const[b,g]=m.split(",");l.globalAlpha=f*.7,l.fillRect(b*r+1.5,g*r+1.5,r-2,r-2),f<.02?o.delete(m):o.set(m,f*.955)}},n)}return d})()},h["light-rays"]={h:'<section class="mx-rays"><h3>A brighter morning</h3></section>',c:`.mx-rays{--mx-color:#f59e0b;position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;overflow:hidden;background:var(--bg-surface);isolation:isolate}
.mx-rays::before,.mx-rays::after{content:"";position:absolute;z-index:-1;left:50%;top:-460px;width:1300px;height:1300px;margin-left:-650px;transform-origin:50% 460px;background:repeating-conic-gradient(from 0deg at 50% 35.4%,transparent 0 4deg,color-mix(in srgb,var(--mx-color) 42%,transparent) 7deg,transparent 11deg 15deg);-webkit-mask:radial-gradient(circle at 50% 35.4%,#000,transparent 420px);mask:radial-gradient(circle at 50% 35.4%,#000,transparent 420px);animation:mx-sway 20s ease-in-out infinite alternate}
.mx-rays::after{animation-duration:31s;animation-direction:alternate-reverse;opacity:.7}
.mx-rays h3{margin:0;padding:0 20px;font:400 34px/1.2 var(--font-heading);color:var(--text-primary);text-align:center}
@keyframes mx-sway{from{rotate:-14deg}to{rotate:14deg}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-rays{--bg-surface:#ffffff;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-rays{--bg-surface:#13161c;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-rays,.mx-rays *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-rays,.mx-rays *,.mx-rays ::before,.mx-rays ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-rays,.mx-rays *{box-sizing:border-box}
`,j:"",n:[],k:"mx-rays",p:"",f:null},h["wave-lines"]={h:'<section class="mx-waves"><canvas aria-hidden="true"></canvas><h3>Find your calm</h3></section>',c:`.mx-waves{--mx-color:#2dd4bf;position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:300px;background:#062028;overflow:hidden}
.mx-waves canvas{position:absolute;inset:0;width:100%;height:100%}
.mx-waves h3{position:relative;margin:0;padding:0 20px;font:400 34px/1.2 var(--font-heading);color:#fff;text-align:center;pointer-events:none;text-shadow:0 0 24px #062028,0 0 12px #062028}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-waves{--font-heading:"Literata", Georgia, "Times New Roman", serif}
@supports(corner-shape:squircle){.mx-waves,.mx-waves *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-waves,.mx-waves *,.mx-waves ::before,.mx-waves ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-waves,.mx-waves *{box-sizing:border-box}
`,j:`function waveLines(root, signal) {
  const box = fit(root.querySelector('canvas'), signal);
  const go = spring({ x: 0, y: .5, k: 0 }, p => { at = p; }, { stiffness: 60, damping: 14, signal });
  let at = { x: 0, y: .5, k: 0 };
  root.addEventListener('pointermove', e => { const r = root.getBoundingClientRect(); go({ x: (e.clientX - r.left) / r.width * box.w, y: (e.clientY - r.top) / r.height, k: 1 }); }, { signal });
  root.addEventListener('pointerleave', () => go({ k: 0 }), { signal });
  loop(root, t => {
    const { c, w, h } = box, s = t / 1000, lines = 26;
    c.clearRect(0, 0, w, h);
    c.strokeStyle = getComputedStyle(root).getPropertyValue('--mx-color');
    c.lineWidth = 1.2;
    for (let i = 0; i < lines; i++) {
      const base = (i + .5) / lines, near = Math.max(0, 1 - Math.abs(base - at.y) * 3) * at.k;
      c.globalAlpha = .16 + .6 * Math.sin(base * Math.PI) ** 2;
      c.beginPath();
      for (let x = -10; x <= w + 10; x += 10) {
        const bump = Math.exp(-(((x - at.x) / 90) ** 2)) * near * (base < at.y ? -26 : 26);
        const y = base * h + Math.sin(x * .008 + s * .7 + i * .24) * 13 + Math.sin(x * .015 - s * .45 + i * .4) * 7 + Math.sin(x * .003 + s * .3) * 12 + bump;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  }, signal);
}`,n:["calm","spring","loop","fit"],k:"mx-waves",p:"waveLines",f:(()=>{function d(e,n){const t=Z(e.querySelector("canvas"),n),a=k({x:0,y:.5,k:0},o=>{r=o},{stiffness:60,damping:14,signal:n});let r={x:0,y:.5,k:0};e.addEventListener("pointermove",o=>{const i=e.getBoundingClientRect();a({x:(o.clientX-i.left)/i.width*t.w,y:(o.clientY-i.top)/i.height,k:1})},{signal:n}),e.addEventListener("pointerleave",()=>a({k:0}),{signal:n}),A(e,o=>{const{c:i,w:c,h:s}=t,l=o/1e3,p=26;i.clearRect(0,0,c,s),i.strokeStyle=getComputedStyle(e).getPropertyValue("--mx-color"),i.lineWidth=1.2;for(let u=0;u<p;u++){const x=(u+.5)/p,m=Math.max(0,1-Math.abs(x-r.y)*3)*r.k;i.globalAlpha=.16+.6*Math.sin(x*Math.PI)**2,i.beginPath();for(let f=-10;f<=c+10;f+=10){const b=Math.exp(-(((f-r.x)/90)**2))*m*(x<r.y?-26:26),g=x*s+Math.sin(f*.008+l*.7+u*.24)*13+Math.sin(f*.015-l*.45+u*.4)*7+Math.sin(f*.003+l*.3)*12+b;i.lineTo(f,g)}i.stroke()}},n)}return d})()},h["click-spark"]={h:'<div class="mx-spark">Click me anywhere</div>',c:`.mx-spark{--mx-color:#ea580c;position:relative;display:grid;place-items:center;width:400px;max-width:100%;height:220px;border:1.5px dashed var(--border-strong);border-radius:24px;overflow:hidden;font:400 24px/1.3 var(--font-heading);color:var(--text-primary);cursor:pointer;user-select:none}
.mx-spark i{position:absolute;width:3px;height:14px;margin:-7px 0 0 -1.5px;border-radius:9px;corner-shape:round;background:var(--mx-color);pointer-events:none}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-spark{--border-strong:#cbd0d8;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-spark{--border-strong:#3a404c;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-spark,.mx-spark *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-spark,.mx-spark *,.mx-spark ::before,.mx-spark ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-spark,.mx-spark *{box-sizing:border-box}
`,j:`function clickSpark(root, signal) {
  root.addEventListener('click', e => {
    const r = root.getBoundingClientRect(), k = r.width / root.offsetWidth;
    const x = e.clientX ? (e.clientX - r.left) / k : root.offsetWidth / 2, y = e.clientY ? (e.clientY - r.top) / k : root.offsetHeight / 2;
    for (let n = 0; n < 8; n++) {
      const ray = document.createElement('i'), at = d => \`translate(\${x}px,\${y}px) rotate(\${n * 45}deg) translateY(\${-d}px)\`;
      ray.style.left = ray.style.top = 0;
      root.append(ray);
      move(ray, [{ transform: at(8) + ' scaleY(1)' }, { transform: at(38) + ' scaleY(0)' }], { duration: 450, easing: 'cubic-bezier(0,0,0,1)' }).finished.then(() => ray.remove(), () => { });
    }
  }, { signal });
}`,n:["calm","move"],k:"mx-spark",p:"clickSpark",f:(()=>{function d(e,n){e.addEventListener("click",t=>{const a=e.getBoundingClientRect(),r=a.width/e.offsetWidth,o=t.clientX?(t.clientX-a.left)/r:e.offsetWidth/2,i=t.clientY?(t.clientY-a.top)/r:e.offsetHeight/2;for(let c=0;c<8;c++){const s=document.createElement("i"),l=p=>`translate(${o}px,${i}px) rotate(${c*45}deg) translateY(${-p}px)`;s.style.left=s.style.top=0,e.append(s),v(s,[{transform:l(8)+" scaleY(1)"},{transform:l(38)+" scaleY(0)"}],{duration:450,easing:"cubic-bezier(0,0,0,1)"}).finished.then(()=>s.remove(),()=>{})}},{signal:n})}return d})()},h["cursor-label"]={h:'<div class="mx-cursor"><div data-say="View trip" style="--a:#fb923c;--b:#7c2d12">Ladakh</div><div data-say="Play film" style="--a:#22d3ee;--b:#155e75">Film</div><div data-say="Drag" style="--a:#4ade80;--b:#14532d">Map</div><span class="mx-tip" aria-hidden="true"><b></b></span></div>',c:`.mx-cursor{--mx-color:var(--primary-default);position:relative;display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:1fr 1fr;gap:10px;width:440px;max-width:100%;height:270px}
.mx-cursor>div{border-radius:20px;background:linear-gradient(150deg,var(--a),var(--b));display:flex;align-items:flex-end;padding:16px;color:#fff;font:600 15px/1.3 var(--font-body)}
.mx-cursor>div:first-child{grid-row:span 2}
.mx-cursor .mx-tip{position:absolute;left:0;top:0;z-index:2;display:grid;place-items:center;min-width:14px;height:14px;padding:0;margin:0;border-radius:99px;corner-shape:round;background:var(--mx-color);color:#fff;font:600 13px/1 var(--font-body);pointer-events:none;opacity:0;white-space:nowrap;transition:opacity .2s}
.mx-cursor .mx-tip b{font-weight:600;display:block;overflow:hidden;width:var(--w,0px);opacity:0;transition:width .3s var(--ease-standard),opacity .2s;text-align:center}
.mx-cursor .mx-tip.say{height:34px}
.mx-cursor .mx-tip.say b{opacity:1}
@media(hover:hover){.mx-cursor:hover{cursor:none}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-cursor{--primary-default:#2563eb;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-standard:cubic-bezier(.2,0,0,1)}
@supports(corner-shape:squircle){.mx-cursor,.mx-cursor *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-cursor,.mx-cursor *,.mx-cursor ::before,.mx-cursor ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-cursor,.mx-cursor *{box-sizing:border-box}
`,j:`function cursorLabel(root, signal) {
  const tip = root.querySelector('.mx-tip'), word = tip.firstElementChild;
  const go = spring({ x: 0, y: 0 }, p => { tip.style.transform = \`translate(\${p.x}px,\${p.y}px) translate(-50%,-50%)\`; }, { stiffness: 320, damping: 28, signal });
  let inside = false;
  root.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect(), k = r.width / root.offsetWidth;
    go({ x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }, !inside);
    inside = true;
    tip.style.opacity = 1;
    const say = e.target.closest('[data-say]')?.dataset.say || '';
    if (say !== word.dataset.now) {
      word.dataset.now = say;
      if (say) word.textContent = say;
      tip.style.setProperty('--w', say ? say.length * 7.6 + 24 + 'px' : '0px');
      tip.classList.toggle('say', !!say);
    }
  }, { signal });
  root.addEventListener('pointerleave', () => { inside = false; tip.style.opacity = 0; }, { signal });
}`,n:["calm","spring"],k:"mx-cursor",p:"cursorLabel",f:(()=>{function d(e,n){const t=e.querySelector(".mx-tip"),a=t.firstElementChild,r=k({x:0,y:0},i=>{t.style.transform=`translate(${i.x}px,${i.y}px) translate(-50%,-50%)`},{stiffness:320,damping:28,signal:n});let o=!1;e.addEventListener("pointermove",i=>{const c=e.getBoundingClientRect(),s=c.width/e.offsetWidth;r({x:(i.clientX-c.left)/s,y:(i.clientY-c.top)/s},!o),o=!0,t.style.opacity=1;const l=i.target.closest("[data-say]")?.dataset.say||"";l!==a.dataset.now&&(a.dataset.now=l,l&&(a.textContent=l),t.style.setProperty("--w",l?l.length*7.6+24+"px":"0px"),t.classList.toggle("say",!!l))},{signal:n}),e.addEventListener("pointerleave",()=>{o=!1,t.style.opacity=0},{signal:n})}return d})()},h["picture-trail"]={h:'<div class="mx-trail"><p>Move around in here</p></div>',c:`.mx-trail{position:relative;display:grid;place-items:center;width:460px;max-width:100%;height:280px;border-radius:24px;background:var(--bg-surface);box-shadow:inset 0 0 0 1px var(--border-default);overflow:hidden}
.mx-trail p{margin:0;font:400 26px/1.3 var(--font-heading);color:var(--text-primary);text-align:center;pointer-events:none}
.mx-trail i{position:absolute;left:-38px;top:-48px;width:76px;height:96px;border-radius:14px;background:linear-gradient(150deg,var(--a),var(--b));color:#fff;display:grid;place-items:center;pointer-events:none;box-shadow:0 12px 20px -10px rgb(2 6 23/.5)}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-trail{--bg-surface:#ffffff;--border-default:#e2e5ea;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-trail{--bg-surface:#13161c;--border-default:#262a33;--text-primary:#f6f7f9}
@supports(corner-shape:squircle){.mx-trail,.mx-trail *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-trail,.mx-trail *,.mx-trail ::before,.mx-trail ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-trail,.mx-trail *{box-sizing:border-box}
`,j:`function pictureTrail(root, signal) {
  const looks = [['#fb923c', '#9a3412', '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20H2l3.22-9.24C6.8 6.26 7.58 4 9 4c1.34 0 2.11 2 3.51 6M6 20h16l-4.6-7.34C15.89 10.22 15.13 9 14 9s-1.88 1.22-3.4 3.66L9.12 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'], ['#22d3ee', '#155e75', '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.9 2.98a5.8 5.8 0 0 0-6.69 1.5c-.52.6-.78.9-.67 1.4s.55.7 1.43 1.07l7.25 3.12c.89.38 1.33.57 1.77.3s.46-.67.5-1.46c.17-2.48-1.2-4.9-3.59-5.93ZM10.51 8.5l-3.02 7M3 16.5s1.62-1 4.5-1C12 15.5 15 18 21 18M3 20.5h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'], ['#4ade80', '#166534', '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 22V9m-3 8.42A8 8 0 0 1 12 2a8 8 0 0 1 3 15.42M12 15l2.5-2.5M12 13l-2.5-2.5M10 22h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'], ['#fbbf24', '#92400e', '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12.12 3.25H12m.12 17.5H12m8.75-8.62V12m-17.5.13V12m15.03-6.1-.1-.09M5.9 18.28l-.09-.1m12.29.1.09-.1M5.72 5.9l.1-.09m6.43-2.56a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 17.5a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm8.5-8.5a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm-17.5 0a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm15.11-6.26a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35ZM6 18.36a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35Zm12.02 0a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35ZM5.64 6a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'], ['#f472b6', '#9d174d', '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c2.2 0 4 1.92 4 4.13A4 4 0 0 1 21 11a4 4 0 0 1-2.29 3.62A4 4 0 1 1 12 18.94 4 4 0 0 1 4.5 17c0-.9.3-1.72.79-2.38A4 4 0 0 1 8 7.12C8 4.93 9.8 3 12 3ZM14.5 12.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
  let last = null, n = 0;
  root.addEventListener('pointermove', e => {
    if (calm()) return;
    const r = root.getBoundingClientRect(), k = r.width / root.offsetWidth, x = (e.clientX - r.left) / k, y = (e.clientY - r.top) / k;
    if (last && Math.hypot(x - last.x, y - last.y) < 60) return;
    const dx = last ? x - last.x : 0, el = document.createElement('i'), [a, b, icon] = looks[n++ % looks.length], turn = Math.max(-16, Math.min(16, dx / 5));
    last = { x, y };
    el.style.cssText = \`--a:\${a};--b:\${b};z-index:\${n}\`;
    el.innerHTML = icon;
    root.append(el);
    move(el, [
      { transform: \`translate(\${x}px,\${y}px) scale(.3)\`, opacity: 0 },
      { transform: \`translate(\${x}px,\${y}px) rotate(\${turn}deg)\`, opacity: 1, offset: .3 },
      { transform: \`translate(\${x}px,\${y}px) rotate(\${turn}deg)\`, opacity: 1, offset: .65 },
      { transform: \`translate(\${x}px,\${y + 50}px) rotate(\${turn * 1.6}deg) scale(.5)\`, opacity: 0 },
    ], { duration: 900 }).finished.then(() => el.remove(), () => { });
  }, { signal });
  root.addEventListener('pointerleave', () => { last = null; }, { signal });
}`,n:["calm","move"],k:"mx-trail",p:"pictureTrail",f:(()=>{function d(e,n){const t=[["#fb923c","#9a3412",'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20H2l3.22-9.24C6.8 6.26 7.58 4 9 4c1.34 0 2.11 2 3.51 6M6 20h16l-4.6-7.34C15.89 10.22 15.13 9 14 9s-1.88 1.22-3.4 3.66L9.12 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'],["#22d3ee","#155e75",'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.9 2.98a5.8 5.8 0 0 0-6.69 1.5c-.52.6-.78.9-.67 1.4s.55.7 1.43 1.07l7.25 3.12c.89.38 1.33.57 1.77.3s.46-.67.5-1.46c.17-2.48-1.2-4.9-3.59-5.93ZM10.51 8.5l-3.02 7M3 16.5s1.62-1 4.5-1C12 15.5 15 18 21 18M3 20.5h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'],["#4ade80","#166534",'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 22V9m-3 8.42A8 8 0 0 1 12 2a8 8 0 0 1 3 15.42M12 15l2.5-2.5M12 13l-2.5-2.5M10 22h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'],["#fbbf24","#92400e",'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12.12 3.25H12m.12 17.5H12m8.75-8.62V12m-17.5.13V12m15.03-6.1-.1-.09M5.9 18.28l-.09-.1m12.29.1.09-.1M5.72 5.9l.1-.09m6.43-2.56a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 17.5a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm8.5-8.5a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm-17.5 0a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5Zm15.11-6.26a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35ZM6 18.36a.25.25 0 1 1-.35-.35.25.25 0 0 1 .35.35Zm12.02 0a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35ZM5.64 6a.25.25 0 1 1 .35-.35.25.25 0 0 1-.35.35Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'],["#f472b6","#9d174d",'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c2.2 0 4 1.92 4 4.13A4 4 0 0 1 21 11a4 4 0 0 1-2.29 3.62A4 4 0 1 1 12 18.94 4 4 0 0 1 4.5 17c0-.9.3-1.72.79-2.38A4 4 0 0 1 8 7.12C8 4.93 9.8 3 12 3ZM14.5 12.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>']];let a=null,r=0;e.addEventListener("pointermove",o=>{if(C())return;const i=e.getBoundingClientRect(),c=i.width/e.offsetWidth,s=(o.clientX-i.left)/c,l=(o.clientY-i.top)/c;if(a&&Math.hypot(s-a.x,l-a.y)<60)return;const p=a?s-a.x:0,u=document.createElement("i"),[x,m,f]=t[r++%t.length],b=Math.max(-16,Math.min(16,p/5));a={x:s,y:l},u.style.cssText=`--a:${x};--b:${m};z-index:${r}`,u.innerHTML=f,e.append(u),v(u,[{transform:`translate(${s}px,${l}px) scale(.3)`,opacity:0},{transform:`translate(${s}px,${l}px) rotate(${b}deg)`,opacity:1,offset:.3},{transform:`translate(${s}px,${l}px) rotate(${b}deg)`,opacity:1,offset:.65},{transform:`translate(${s}px,${l+50}px) rotate(${b*1.6}deg) scale(.5)`,opacity:0}],{duration:900}).finished.then(()=>u.remove(),()=>{})},{signal:n}),e.addEventListener("pointerleave",()=>{a=null},{signal:n})}return d})()},h["scroll-header"]={h:'<div class="mx-shrink" tabindex="0" role="region" aria-label="Account"><header><small>Balance</small><h4>\u20B984,290.50</h4></header><ul><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7l 1.76 10.4c.3 1.81.46 2.72 1 3.34 1.45 1.68 7.03 1.68 8.48 0 .54-.62.7-1.53 1-3.34L19 7l-.74-1.71c-.61-1.4-.92-2.1-1.55-2.5-1.76-1.1-7.83-1-9.42 0-.63.4-.94 1.1-1.55 2.5zM4 7h16m-10 7.5a2 2.5 0 1 0 4 0 2 2.5 0 1 0-4 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Third Wave</b>\u2212\u20B9320</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 11v-1c0-3.77 0-5.66 1.17-6.83S8.23 2 12 2s5.66 0 6.83 1.17S20 6.23 20 10v1c0 3.77 0 5.66-1.17 6.83S15.77 19 12 19s-5.66 0-6.83-1.17S4 14.77 4 11ZM4 12s3.73 1 8 1 8-1 8-1M7 19l-2 3m12-3 2 3M4.5 16h2m11 0h2M5 5h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Metro card</b>\u2212\u20B9500</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5m7.5-2S12.7 8 12 8 9.5 5.5 9.5 5.5m2.5 2v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Salary</b>+\u20B996,000</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.32 13.01c.35-3 .87-5.25 1.34-6.85.39-1.31.58-1.97 1.38-2.56S7.66 3 9.3 3h5.42c1.63 0 2.45 0 3.25.6s.99 1.25 1.38 2.56c.47 1.6.99 3.85 1.34 6.85.41 3.54.62 5.3-.58 6.65C18.9 21 16.98 21 13.1 21h-2.2c-3.88 0-5.8 0-7-1.34S2.9 16.55 3.32 13ZM9 7a3 3 0 1 0 6 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Groceries</b>\u2212\u20B91,840</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12c0-4.48 0-6.72 1.4-8.1C5.27 2.5 7.51 2.5 12 2.5s6.72 0 8.1 1.4c1.4 1.38 1.4 3.62 1.4 8.1s0 6.72-1.4 8.1c-1.38 1.4-3.62 1.4-8.1 1.4s-6.72 0-8.1-1.4c-1.4-1.38-1.4-3.62-1.4-8.1ZM2.5 7h19m-19 10h19M12 17V7M8 7V3m8 4V3M8 21v-4m8 4v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Cinema</b>\u2212\u20B9760</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 2h-1.33C12.79 2 12 2.93 12 4.67 12 5.53 11.6 6 10.67 6H7c-1.89 0-2.83 0-3.41.59C3 7.17 3 8.1 3 10v5c0 3.3 0 4.95 1.03 5.97C5.05 22 6.7 22 10 22h4c3.3 0 4.95 0 5.97-1.03C21 19.95 21 18.3 21 15V7c0-2.36 0-3.54-.73-4.27S18.36 2 16 2ZM5 6v-.5c0-.94 0-1.41.3-1.7.29-.3.76-.3 1.7-.3s1.41 0 1.7.3c.3.29.3.76.3 1.7V6m6-1h3m-9 9.59c0-1.47 1.26-2.91 2.15-3.75a1.23 1.23 0 0 1 1.7 0c.89.84 2.15 2.28 2.15 3.75a2.93 2.93 0 0 1-3 2.91c-1.86 0-3-1.48-3-2.91Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Fuel</b>\u2212\u20B92,000</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9c0-.75 0-1.12.2-1.4q.2-.27.55-.44C4.1 7 4.57 7 5.5 7h13c.93 0 1.4 0 1.75.16q.35.16.55.44c.2.28.2.65.2 1.4s0 1.12-.2 1.4q-.2.27-.55.44c-.35.16-.82.16-1.75.16h-13c-.93 0-1.4 0-1.75-.16q-.35-.16-.55-.44C3 10.12 3 9.75 3 9Zm3-5.21C6 2.79 6.8 2 7.79 2h.35A3.86 3.86 0 0 1 12 5.86V7H9.21A3.2 3.2 0 0 1 6 3.79Zm12 0c0-1-.8-1.79-1.79-1.79h-.35A3.86 3.86 0 0 0 12 5.86V7h2.79A3.2 3.2 0 0 0 18 3.79ZM4 11v4c0 3.3 0 4.95 1.03 5.97C6.05 22 7.7 22 11 22h2c3.3 0 4.95 0 5.97-1.03C20 19.95 20 18.3 20 15v-4m-8 0v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Cashback</b>+\u20B945</li><li><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 18.65V8.05c0-2.85 0-4.28.88-5.16C5.76 2 7.18 2 10 2h4c2.83 0 4.24 0 5.12.89.88.88.88 2.31.88 5.16v10.6c0 1.5 0 2.26-.46 2.56-.76.49-1.92-.53-2.51-.9-.49-.3-.73-.46-1-.47-.29-.01-.54.14-1.06.47l-1.91 1.2c-.52.33-.77.49-1.06.49s-.54-.16-1.06-.49l-1.91-1.2c-.49-.3-.73-.46-1-.47-.29-.01-.54.14-1.06.47-.59.37-1.75 1.39-2.5.9C4 20.91 4 20.16 4 18.65ZM11 11H8m6-4H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Electricity</b>\u2212\u20B91,310</li></ul></div>',c:`.mx-shrink{position:relative;width:310px;max-width:100%;height:420px;overflow:auto;overscroll-behavior:contain;border-radius:30px;background:var(--bg-surface);box-shadow:inset 0 0 0 1px var(--border-default);font:500 14px/1.4 var(--font-body);color:var(--text-primary);scrollbar-width:none;--p:0}
.mx-shrink header{position:sticky;top:0;z-index:2;height:60px;background:color-mix(in srgb,var(--bg-surface) calc(var(--p)*82%),transparent);-webkit-backdrop-filter:blur(calc(var(--p)*14px));backdrop-filter:blur(calc(var(--p)*14px));border-bottom:1px solid color-mix(in srgb,var(--border-default) calc(var(--p)*100%),transparent)}
.mx-shrink h4{position:absolute;left:20px;top:62px;margin:0;font:600 36px/1.2 var(--font-body);letter-spacing:-.03em;transform-origin:0 0;transform:translateY(calc(var(--p)*-44px)) scale(calc(1 - var(--p)*.48));white-space:nowrap}
.mx-shrink header small{position:absolute;left:20px;top:44px;color:var(--text-tertiary);opacity:calc(1 - var(--p)*2.5)}
.mx-shrink ul{list-style:none;margin:0;padding:76px 20px 20px}
.mx-shrink li{display:flex;align-items:center;gap:12px;height:62px;border-bottom:1px solid var(--border-subtle)}
.mx-shrink li span{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--bg-hover);color:var(--text-secondary)}
.mx-shrink li b{flex:1;font-weight:500}
.mx-shrink:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-shrink{--bg-surface:#ffffff;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--text-tertiary:#6b7385;--border-subtle:#eef0f3;--bg-hover:#eef0f3;--text-secondary:#4f5666;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-shrink{--bg-surface:#13161c;--border-default:#262a33;--text-primary:#f6f7f9;--text-tertiary:#9aa2b1;--border-subtle:#1b1f26;--bg-hover:#262a33;--text-secondary:#cbd0d8;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-shrink,.mx-shrink *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-shrink,.mx-shrink *,.mx-shrink ::before,.mx-shrink ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-shrink,.mx-shrink *{box-sizing:border-box}
`,j:`function scrollHeader(root, signal) {
  const draw = () => root.style.setProperty('--p', Math.min(1, root.scrollTop / 110).toFixed(3));
  root.addEventListener('scroll', draw, { signal, passive: true });
  draw();
}`,n:[],k:"mx-shrink",p:"scrollHeader",f:(()=>{function d(e,n){const t=()=>e.style.setProperty("--p",Math.min(1,e.scrollTop/110).toFixed(3));e.addEventListener("scroll",t,{signal:n,passive:!0}),t()}return d})()},h["scroll-stack"]={h:'<div class="mx-pile" tabindex="0" role="region" aria-label="How it works"><article style="--i:0;--a:#3b82f6;--b:#1e3a8a"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 6.5a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM3 20.5c.28-3.7 3.3-6.78 7-6.96l1-.04 1 .07q1.05.06 2 .4m4 1.53v6m3-3h-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>Sign up</b>Two minutes with your PAN and a selfie.</div></article><article style="--i:1;--a:#14b8a6;--b:#134e4a"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.74 4.34l-.55-1.98c-.1-.33-.5-.46-.76-.24-1.44 1.17-3 2.75-1.73 5.24 2.58 1.2 4.05-.41 5.17-1.77.23-.28.1-.68-.25-.78zM17 12a5 5 0 1 1-5-5m2-4.8q-.98-.2-2-.2a10 10 0 1 0 9.8 8m-9.77 1.96 4.55-4.55" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>Pick a goal</b>A trip, a home, or just a safety net.</div></article><article style="--i:2;--a:#f59e0b;--b:#78350f"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16.39 3l 1 .98c.45.43.67.65.6.83-.08.19-.4.19-1.03.19H9.19C5.22 5 2 8.13 2 12c0 1.49.48 2.87 1.29 4m4.32 5-1-.98c-.45-.43-.67-.65-.6-.83.08-.19.4-.19 1.03-.19h7.77c3.97 0 7.19-3.13 7.19-7 0-1.49-.48-2.87-1.29-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>Automate it</b>We move the money on the day you choose.</div></article><article style="--i:3;--a:#ec4899;--b:#831843"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10c-3.3 0-4.95 0-5.97-1.03C3 18.95 3 17.3 3 14V3m5 14c3.53 0 10.91-1.47 10.7-10.57m-2.21 1.61 1.88-1.9c.2-.19.51-.19.7 0L21 8.04" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>Watch it grow</b>One calm update a week. No noise.</div></article></div>',c:`.mx-pile{width:320px;max-width:100%;height:400px;overflow:auto;overscroll-behavior:contain;padding:16px;border-radius:26px;background:var(--bg-surface-sunken);box-shadow:inset 0 0 0 1px var(--border-default);font:500 15px/1.45 var(--font-body);color:#fff;scrollbar-width:none}
.mx-pile article{position:sticky;top:calc(var(--i)*12px);height:250px;margin-bottom:90px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;border-radius:22px;background:linear-gradient(150deg,var(--a),var(--b));transform-origin:50% 0}
.mx-pile article:last-child{margin-bottom:60px}
.mx-pile b{display:block;margin-bottom:4px;font:400 26px/1.2 var(--font-heading)}
.mx-pile:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-pile{--bg-surface-sunken:#f6f7f9;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--font-heading:"Literata", Georgia, "Times New Roman", serif;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-pile{--bg-surface-sunken:#0b0d11;--border-default:#262a33;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-pile,.mx-pile *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-pile,.mx-pile *,.mx-pile ::before,.mx-pile ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-pile,.mx-pile *{box-sizing:border-box}
`,j:`function scrollStack(root, signal) {
  const cards = [...root.children];
  const draw = () => cards.forEach((c, i) => {
    const next = cards[i + 1];
    if (!next) return;
    const p = Math.max(0, Math.min(1, 1 - (next.offsetTop - c.offsetTop - 12) / 250));
    c.style.transform = \`scale(\${1 - p * .07})\`;
    c.style.filter = \`brightness(\${1 - p * .28})\`;
  });
  root.addEventListener('scroll', draw, { signal, passive: true });
  draw();
}`,n:[],k:"mx-pile",p:"scrollStack",f:(()=>{function d(e,n){const t=[...e.children],a=()=>t.forEach((r,o)=>{const i=t[o+1];if(!i)return;const c=Math.max(0,Math.min(1,1-(i.offsetTop-r.offsetTop-12)/250));r.style.transform=`scale(${1-c*.07})`,r.style.filter=`brightness(${1-c*.28})`});e.addEventListener("scroll",a,{signal:n,passive:!0}),a()}return d})()},h["scroll-words"]={h:'<div class="mx-read" tabindex="0" role="region" aria-label="Our promise"><p>Most money apps shout. We made one that waits. It tells you what changed, why it matters, and what you can do about it, then gets out of your way.</p></div>',c:`.mx-read{width:440px;max-width:100%;height:320px;overflow:auto;overscroll-behavior:contain;border-radius:24px;background:var(--bg-surface);box-shadow:inset 0 0 0 1px var(--border-default);scrollbar-width:none}
.mx-read p{margin:0;padding:150px 32px 190px;font:400 28px/1.42 var(--font-heading);letter-spacing:-.01em;color:var(--text-primary)}
.mx-read i{font-style:normal;opacity:.16}
.mx-read:focus-visible{outline:3px solid var(--border-focus);outline-offset:2px}
@media(max-width:480px){.mx-read p{font-size:24px;padding-inline:22px}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-read{--bg-surface:#ffffff;--border-default:#e2e5ea;--font-heading:"Literata", Georgia, "Times New Roman", serif;--text-primary:#13161c;--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-read{--bg-surface:#13161c;--border-default:#262a33;--text-primary:#f6f7f9;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-read,.mx-read *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-read,.mx-read *,.mx-read ::before,.mx-read ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-read,.mx-read *{box-sizing:border-box}
`,j:`function scrollWords(root, signal) {
  const p = root.firstElementChild;
  p.innerHTML = p.textContent.split(' ').map(w => \`<i>\${w}</i>\`).join(' ');
  const words = [...p.children];
  const draw = () => {
    const line = (root.scrollTop + 40) / (root.scrollHeight - root.clientHeight) * words.length;
    words.forEach((w, i) => { w.style.opacity = Math.max(.16, Math.min(1, line - i)); });
  };
  root.addEventListener('scroll', draw, { signal, passive: true });
  draw();
}`,n:[],k:"mx-read",p:"scrollWords",f:(()=>{function d(e,n){const t=e.firstElementChild;t.innerHTML=t.textContent.split(" ").map(o=>`<i>${o}</i>`).join(" ");const a=[...t.children],r=()=>{const o=(e.scrollTop+40)/(e.scrollHeight-e.clientHeight)*a.length;a.forEach((i,c)=>{i.style.opacity=Math.max(.16,Math.min(1,o-c))})};e.addEventListener("scroll",r,{signal:n,passive:!0}),r()}return d})()},h["glass-button"]={h:'<div class="mx-gbtn"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><button>Not now</button><button class="tint">Book a stay</button><button class="round" aria-label="Save"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="round" aria-label="Share"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 6.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 5.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8.73 10.75l 6.5-3m-6.5 5.5 6.5 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>',c:`.mx-gbtn{--mx-color:#2563eb;--a:220deg;position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;width:440px;max-width:100%;height:260px;padding:20px 0;border-radius:28px;overflow:hidden;isolation:isolate}
.mx-gbtn .mx-scene{position:absolute;inset:0;z-index:-1;width:100%;height:100%}
.mx-gbtn button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 24px;border:0;border-radius:99px;corner-shape:round;background:rgb(15 23 42/.3);color:#fff;font:600 16px/1 var(--font-body);text-shadow:0 1px 3px rgb(2 6 23/.45);box-shadow:0 12px 24px -12px rgb(2 6 23/.7);-webkit-backdrop-filter:blur(6px) saturate(1.6);backdrop-filter:blur(6px) saturate(1.6);cursor:pointer;transition:scale .35s var(--ease-spring),background .2s}
.mx-gbtn button::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--a),rgb(255 255 255/.95),rgb(255 255 255/.12) 22% 40%,rgb(255 255 255/.6) 52%,rgb(255 255 255/.12) 64% 82%,rgb(255 255 255/.95));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.mx-gbtn button::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 6px 12px -6px rgb(255 255 255/.55),inset 0 -8px 14px -8px rgb(255 255 255/.3);pointer-events:none}
.mx-gbtn .tint{background:color-mix(in srgb,var(--mx-color) 72%,transparent)}
.mx-gbtn .round{width:52px;padding:0}
.mx-gbtn button:hover{background:rgb(15 23 42/.2)}
.mx-gbtn .tint:hover{background:color-mix(in srgb,var(--mx-color) 82%,transparent)}
.mx-gbtn button:active{scale:1.07}
.mx-gbtn button:focus-visible{outline:3px solid #fff;outline-offset:3px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-gbtn{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-gbtn,.mx-gbtn *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-gbtn,.mx-gbtn *,.mx-gbtn ::before,.mx-gbtn ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-gbtn,.mx-gbtn *{box-sizing:border-box}
`,j:`function glassButton(root, signal) {
  root.querySelectorAll('button').forEach(b => glass(b, { rim: 16, bend: 34, blur: 3, signal }));
  root.addEventListener('pointermove', e => {
    root.querySelectorAll('button').forEach(b => {
      const r = b.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
      b.style.setProperty('--a', a * 180 / Math.PI + 90 + 'deg');
    });
  }, { signal });
}`,n:["glass"],k:"mx-gbtn",p:"glassButton",f:(()=>{function d(e,n){e.querySelectorAll("button").forEach(t=>I(t,{rim:16,bend:34,blur:3,signal:n})),e.addEventListener("pointermove",t=>{e.querySelectorAll("button").forEach(a=>{const r=a.getBoundingClientRect(),o=Math.atan2(t.clientY-r.top-r.height/2,t.clientX-r.left-r.width/2);a.style.setProperty("--a",o*180/Math.PI+90+"deg")})},{signal:n})}return d})()},h["glass-controls"]={h:'<div class="mx-cc"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><div class="grid"><button class="t w2" aria-pressed="true" style="--c:#1d4ed8"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 18a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM8.25 14.5c2-2 5.5-2 7.5 0m2.75-3c-3.77-3.33-9-3.33-13 0M2 8.5c6.32-5.33 13.68-5.33 20 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Wi-Fi</button><button class="t w2" aria-pressed="false" style="--c:#1d4ed8"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.47 12l 3.77-2.94c1.08-.85 1.62-1.27 1.73-1.81q.07-.31 0-.62c-.1-.55-.64-.97-1.7-1.82-1.61-1.29-2.42-1.93-3.1-1.8q-.37.09-.67.34c-.52.45-.52 1.5-.52 3.57v4.7zm0 0-.5.39v4.69c0 2.08 0 3.12.53 3.57q.3.26.67.33c.68.14 1.49-.5 3.1-1.79 1.06-.85 1.6-1.27 1.7-1.82q.07-.31 0-.62c-.11-.54-.65-.96-1.73-1.8zM11.98 12.39 6 17.05m5.98-4.66v-.78L6 6.94M5.38 12h-.13m13.63 0h-.13M5.5 12a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0ZM19 12a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Bluetooth</button><button class="t" aria-pressed="false" style="--c:#c2410c" aria-label="Torch"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.23 11.33l 7-8.98c.54-.7 1.57-.27 1.57.67v6.95c0 .56.4 1.01.9 1.01h3.4c.77 0 1.19 1.03.67 1.7l-7 8.97c-.54.7-1.57.27-1.57-.67v-6.95c0-.56-.4-1.01-.9-1.01H5.9c-.77 0-1.19-1.03-.67-1.7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="t" aria-pressed="true" style="--c:#0f766e" aria-label="Quiet mode"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21.5 14.08A8.56 8.56 0 0 1 9.92 2.5a9.63 9.63 0 0 0 2.2 19 9.6 9.6 0 0 0 9.38-7.42Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><label class="t tall" style="--v:.7"><i></i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v1.5m0 17V22m7.07-2.93-1.06-1.06M5.99 6 4.93 4.93M22 12h-1.5m-17 0H2m17.07-7.07-1.06 1.06M6 18l-1.06 1.06" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><input type="range" min="0" max="100" value="70" aria-label="Brightness"></label><label class="t tall" style="--v:.4"><i></i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 14.81V9.2c0-3.15 0-4.72-.93-5.11-.92-.4-2.01.72-4.19 2.94-1.13 1.15-1.77 1.4-3.37 1.4-1.4 0-2.1 0-2.61.35C1.85 9.5 2 10.88 2 12s-.15 2.51.9 3.23c.5.34 1.2.34 2.6.34 1.61 0 2.25.26 3.38 1.4 2.18 2.23 3.27 3.34 4.2 2.95.92-.39.92-1.96.92-5.1ZM17 9c.63.82 1 1.86 1 3s-.37 2.18-1 3m3-8c1.25 1.37 2 3.1 2 5s-.75 3.63-2 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><input type="range" min="0" max="100" value="40" aria-label="Volume"></label><button class="t" aria-pressed="false" style="--c:#be185d" aria-label="Camera"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.7 3.5h-1.4c-.71 0-1.07 0-1.39.11a2 2 0 0 0-.54.3c-.28.2-.47.5-.87 1.09h0c-.2.3-.5.75-.62.88a2 2 0 0 1-1.1.59c-.18.03-.36.03-.73.03-.98 0-1.47 0-1.87.11a3 3 0 0 0-2.07 2.07c-.11.4-.11.9-.11 1.87v3.95c0 2.83 0 4.24.88 5.12s2.3.88 5.12.88h8c2.83 0 4.24 0 5.12-.88s.88-2.3.88-5.12v-3.95c0-.98 0-1.47-.11-1.87a3 3 0 0 0-2.07-2.07c-.4-.11-.9-.11-1.87-.11-.37 0-.55 0-.72-.03a2 2 0 0 1-1.1-.6C16 5.76 15.7 5.3 15.5 5c-.4-.6-.6-.9-.87-1.1a2 2 0 0 0-.54-.29c-.32-.11-.68-.11-1.4-.11ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3.13-3.5H19m.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="t" aria-pressed="false" style="--c:#b45309" aria-label="Timer"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11.08 13.15 8 7l5.42 4.28c.77.6.77 1.77 0 2.38-.76.61-1.9.37-2.34-.5ZM5 4.82a10 10 0 0 0-3 7.16C2 17.5 6.48 22 12 22s10-4.49 10-10.02c0-4.86-3.44-8.9-8.01-9.83-.84-.17-1.26-.25-1.62.05S12 2.99 12 3.96v1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="t w2" aria-pressed="false" style="--c:#15803d"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.65 15.71A6 6 0 0 1 7 13c0-3.22 2.5-5.5 6-6 4.08-.58 5.83-2.83 7-4 3.5 13-3 16-7 16-1.1 0-2.12-.3-3-.8M3 21c.5-3 2.46-4.86 7-6 3.22-.8 5.46-2.82 7-4.95" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Saver</button><button class="t w2" aria-pressed="false" style="--c:#0f766e"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 6.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 5.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8.73 10.75l 6.5-3m-6.5 5.5 6.5 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Share</button><button class="t w2" aria-pressed="false" style="--c:#1d4ed8"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.87 3.78c.92-.75 1.96-.8 3.1-.78.58.01.87.01 1.1.1.38.15.68.45.82.82.1.24.1.53.1 1.12.02 1.13-.02 2.17-.77 3.1-.63.77-1.71 1.18-2.24 2.04-.4.66-.2 1.34-.04 2.04l1.28 5.25c.26 1.04.06 1.71-.67 2.44q-.57.61-1.02-.13l-3.87-6.16-1.84 1.47c-.67.53-1 .8-1.18 1.17-.41.88-.15 2.2-.14 3.14.01.53-.44 1.56-1.09 1.6-.4.02-.53-.45-.66-.74l-1.23-2.8c-.3-.68-.3-.69-.97-.98l-2.8-1.23c-.3-.13-.77-.27-.75-.66.04-.65 1.07-1.1 1.6-1.1.95.02 2.26.28 3.14-.13.37-.17.64-.5 1.17-1.18l1.47-1.84-6.16-3.87q-.73-.45-.13-1.02c.73-.73 1.4-.93 2.44-.67l5.25 1.28c.7.17 1.38.35 2.04-.04.86-.53 1.27-1.6 2.05-2.24Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Airplane</button></div></div>',c:`.mx-cc{position:relative;width:320px;max-width:100%;height:394px;border-radius:36px;overflow:hidden;color:#fff;font:600 13px/1.3 var(--font-body)}
.mx-cc>.mx-scene{position:absolute;inset:0;width:100%;height:100%;filter:brightness(.8)}
.mx-cc .grid{position:absolute;inset:18px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:62px;gap:12px}
.mx-cc .t{position:relative;border:0;padding:0;color:inherit;font:inherit;border-radius:31px;background:rgb(15 23 42/.36);box-shadow:inset 0 0 0 1px rgb(255 255 255/.18),inset 0 1.5px 2px rgb(255 255 255/.45),0 8px 18px -10px rgb(2 6 23/.6);-webkit-backdrop-filter:blur(12px) saturate(1.5);backdrop-filter:blur(12px) saturate(1.5);display:flex;align-items:center;justify-content:center;gap:10px;overflow:hidden}
.mx-cc button.t{cursor:pointer;transition:scale .3s var(--ease-spring),background .25s,color .25s}
.mx-cc button.t:active{scale:.92}
.mx-cc button.t[aria-pressed=true]{background:rgb(255 255 255/.92);color:var(--c)}
.mx-cc .w2{grid-column:span 2;justify-content:flex-start;padding:0 16px;text-align:left}
.mx-cc .tall{grid-row:span 3;touch-action:none;cursor:ns-resize;transform-origin:50% 100%}
.mx-cc .tall i{position:absolute;inset:auto 0 0;height:100%;background:rgb(255 255 255/.9);transform-origin:bottom;scale:1 var(--v)}
.mx-cc .tall svg{position:absolute;bottom:16px;color:#334155;z-index:1}
.mx-cc .tall input{position:absolute;inset:0;opacity:0;pointer-events:none}
.mx-cc :focus-visible,.mx-cc .tall:has(:focus-visible){outline:3px solid #fff;outline-offset:2px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-cc{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-cc,.mx-cc *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-cc,.mx-cc *,.mx-cc ::before,.mx-cc ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-cc,.mx-cc *{box-sizing:border-box}
`,j:`function glassControls(root, signal) {
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }, { signal });
  root.querySelectorAll('.tall').forEach(el => {
    const input = el.querySelector('input');
    let from = null;
    const go = spring({ over: 0 }, ({ over }) => { el.style.transform = \`scale(\${1 - Math.abs(over) * .06},\${1 + Math.abs(over) * .1})\`; el.style.transformOrigin = over < 0 ? '50% 0' : '50% 100%'; }, { stiffness: 300, damping: 18, signal });
    const set = v => { input.value = v * 100; el.style.setProperty('--v', Math.max(0, Math.min(1, v))); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); from = { y: e.clientY, v: input.value / 100 }; el.setPointerCapture(e.pointerId); }, { signal });
    el.addEventListener('pointermove', e => {
      if (!from) return;
      const v = from.v + (from.y - e.clientY) / el.getBoundingClientRect().height;
      set(v);
      go({ over: v > 1 ? Math.min(1, v - 1) : v < 0 ? Math.max(-1, v) : 0 }, true);
    }, { signal });
    for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, () => { from = null; go({ over: 0 }); }, { signal });
    input.addEventListener('input', () => set(input.value / 100), { signal });
  });
  [...root.querySelectorAll('.t')].forEach((t, i) => move(t, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: i * 30, easing: 'cubic-bezier(.2,0,0,1.2)', fill: 'backwards' }));
}`,n:["calm","move","spring"],k:"mx-cc",p:"glassControls",f:(()=>{function d(e,n){e.addEventListener("click",t=>{const a=t.target.closest("button");a&&a.setAttribute("aria-pressed",a.getAttribute("aria-pressed")!=="true")},{signal:n}),e.querySelectorAll(".tall").forEach(t=>{const a=t.querySelector("input");let r=null;const o=k({over:0},({over:c})=>{t.style.transform=`scale(${1-Math.abs(c)*.06},${1+Math.abs(c)*.1})`,t.style.transformOrigin=c<0?"50% 0":"50% 100%"},{stiffness:300,damping:18,signal:n}),i=c=>{a.value=c*100,t.style.setProperty("--v",Math.max(0,Math.min(1,c)))};t.addEventListener("pointerdown",c=>{c.preventDefault(),r={y:c.clientY,v:a.value/100},t.setPointerCapture(c.pointerId)},{signal:n}),t.addEventListener("pointermove",c=>{if(!r)return;const s=r.v+(r.y-c.clientY)/t.getBoundingClientRect().height;i(s),o({over:s>1?Math.min(1,s-1):s<0?Math.max(-1,s):0},!0)},{signal:n});for(const c of["pointerup","pointercancel"])t.addEventListener(c,()=>{r=null,o({over:0})},{signal:n});a.addEventListener("input",()=>i(a.value/100),{signal:n})}),[...e.querySelectorAll(".t")].forEach((t,a)=>v(t,[{opacity:0,transform:"scale(.7)"},{opacity:1,transform:"none"}],{duration:400,delay:a*30,easing:"cubic-bezier(.2,0,0,1.2)",fill:"backwards"}))}return d})()},h["glass-lens"]={h:'<div class="mx-lens"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><p>Look closer</p><button aria-label="Lens. Drag it, or use the arrow keys."></button></div>',c:`.mx-lens{position:relative;width:480px;max-width:100%;height:320px;border-radius:28px;overflow:hidden;touch-action:none;color:#fff}
.mx-lens .mx-scene{position:absolute;inset:0;width:100%;height:100%}
.mx-lens p{position:absolute;inset:auto 0 28px;margin:0;text-align:center;font:400 32px/1.2 var(--font-heading)}
.mx-lens button{position:absolute;left:0;top:0;width:128px;height:128px;border:0;padding:0;border-radius:50%;corner-shape:round;background:radial-gradient(circle at 32% 20%,rgb(255 255 255/.28),transparent 42%);box-shadow:inset 0 0 0 1px rgb(255 255 255/.35),inset 0 2px 5px rgb(255 255 255/.65),inset 0 -8px 18px rgb(255 255 255/.14),0 16px 34px -10px rgb(2 6 23/.55);-webkit-backdrop-filter:blur(1px) saturate(1.5);backdrop-filter:blur(1px) saturate(1.5);cursor:grab;touch-action:none}
.mx-lens button:active{cursor:grabbing}
.mx-lens button:focus-visible{outline:3px solid #fff;outline-offset:3px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-lens{--font-heading:"Literata", Georgia, "Times New Roman", serif}
@supports(corner-shape:squircle){.mx-lens,.mx-lens *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-lens,.mx-lens *,.mx-lens ::before,.mx-lens ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-lens,.mx-lens *{box-sizing:border-box}
`,j:`function glassLens(root, signal) {
  const lens = root.querySelector('button'), half = 64;
  let at = { x: 0, y: 0 }, old = { x: 0, y: 0 }, goal = { x: root.clientWidth * .5 - half, y: 70 }, from = null;
  glass(lens, { rim: 40, bend: 78, blur: 0, signal });
  const go = spring({ ...goal }, p => {
    const vx = p.x - old.x, vy = p.y - old.y, v = Math.min(.22, Math.hypot(vx, vy) * .014), a = Math.atan2(vy, vx);
    old = { ...p }; at = { ...p };
    lens.style.transform = \`translate(\${p.x}px,\${p.y}px) rotate(\${a}rad) scale(\${1 + v},\${1 - v}) rotate(\${-a}rad)\`;
  }, { stiffness: 260, damping: 22, signal });
  const inside = (v, size) => Math.max(-20, Math.min(size - half * 2 + 20, v));
  const to = (x, y, jump) => {
    goal = { x: inside(x, root.clientWidth), y: inside(y, root.clientHeight) };
    if (jump) old = goal;
    go(goal, jump);
  };
  to(goal.x, goal.y, true);
  lens.addEventListener('pointerdown', e => { from = { x: e.clientX - at.x, y: e.clientY - at.y }; lens.setPointerCapture(e.pointerId); }, { signal });
  lens.addEventListener('pointermove', e => { if (from) to(e.clientX - from.x, e.clientY - from.y); }, { signal });
  for (const t of ['pointerup', 'pointercancel']) lens.addEventListener(t, () => { from = null; }, { signal });
  lens.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
    if (d) { e.preventDefault(); to(goal.x + d[0], goal.y + d[1]); }
  }, { signal });
}`,n:["calm","spring","glass"],k:"mx-lens",p:"glassLens",f:(()=>{function d(e,n){const t=e.querySelector("button"),a=64;let r={x:0,y:0},o={x:0,y:0},i={x:e.clientWidth*.5-a,y:70},c=null;I(t,{rim:40,bend:78,blur:0,signal:n});const s=k({...i},u=>{const x=u.x-o.x,m=u.y-o.y,f=Math.min(.22,Math.hypot(x,m)*.014),b=Math.atan2(m,x);o={...u},r={...u},t.style.transform=`translate(${u.x}px,${u.y}px) rotate(${b}rad) scale(${1+f},${1-f}) rotate(${-b}rad)`},{stiffness:260,damping:22,signal:n}),l=(u,x)=>Math.max(-20,Math.min(x-a*2+20,u)),p=(u,x,m)=>{i={x:l(u,e.clientWidth),y:l(x,e.clientHeight)},m&&(o=i),s(i,m)};p(i.x,i.y,!0),t.addEventListener("pointerdown",u=>{c={x:u.clientX-r.x,y:u.clientY-r.y},t.setPointerCapture(u.pointerId)},{signal:n}),t.addEventListener("pointermove",u=>{c&&p(u.clientX-c.x,u.clientY-c.y)},{signal:n});for(const u of["pointerup","pointercancel"])t.addEventListener(u,()=>{c=null},{signal:n});t.addEventListener("keydown",u=>{const x={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[u.key];x&&(u.preventDefault(),p(i.x+x[0],i.y+x[1]))},{signal:n})}return d})()},h["glass-notifications"]={h:'<div class="mx-gnote"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><time>9:41</time><p class="none"><button>Bring them back</button></p></div>',c:`.mx-gnote{position:relative;width:320px;max-width:100%;height:412px;border-radius:36px;overflow:hidden;color:#fff;font:500 13px/1.35 var(--font-body);touch-action:pan-y}
.mx-gnote>.mx-scene{position:absolute;inset:0;width:100%;height:100%}
.mx-gnote time{position:absolute;inset:26px 0 auto;text-align:center;font:500 62px/1 var(--font-body);letter-spacing:-.04em;text-shadow:0 2px 14px rgb(2 6 23/.35)}
.mx-gnote article{position:absolute;left:14px;right:14px;top:108px;display:flex;align-items:center;gap:12px;height:68px;padding:0 14px;border-radius:24px;background:rgb(15 23 42/.42);box-shadow:inset 0 0 0 1px rgb(255 255 255/.2),inset 0 1.5px 2px rgb(255 255 255/.45),0 10px 22px -12px rgb(2 6 23/.7);-webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5);transform:translateY(calc(min(var(--i),2)*11px)) scale(calc(1 - min(var(--i),2)*.06));opacity:calc(3 - var(--i));z-index:calc(9 - var(--i));transition:transform .5s var(--ease-spring) calc(var(--i)*40ms),opacity .3s;cursor:pointer;user-select:none}
.mx-gnote.open article{transform:translateY(calc(var(--i)*73px));opacity:1}
.mx-gnote:not(.open) article:not([style*="--i: 0"]):not([style*="--i:0"]) *{opacity:0}
.mx-gnote .ic{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--c)}
.mx-gnote b{display:block;font-weight:600;font-size:14px}
.mx-gnote .none{position:absolute;inset:150px 0 auto;margin:0;text-align:center;opacity:0;transition:opacity .4s}
.mx-gnote .none button{border:0;border-radius:99px;corner-shape:round;height:44px;padding:0 18px;background:rgb(15 23 42/.5);color:#fff;font:600 14px/1 var(--font-body);cursor:pointer}
.mx-gnote.mx-empty .none{opacity:1}
.mx-gnote:not(.mx-empty) .none{visibility:hidden}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-gnote{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-gnote,.mx-gnote *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-gnote,.mx-gnote *,.mx-gnote ::before,.mx-gnote ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-gnote,.mx-gnote *{box-sizing:border-box}
`,j:`function glassNotifications(root, signal) {
  const news = [['#16a34a', '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5m7.5-2S12.7 8 12 8 9.5 5.5 9.5 5.5m2.5 2v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Meera paid you \u20B91,200', 'Dinner on Friday'], ['#2563eb', '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h-2C7.23 4 5.34 4 4.17 5.17S3 8.23 3 12v2c0 3.77 0 5.66 1.17 6.83S7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17S21 17.77 21 14v-2c0-3.77 0-5.66-1.17-6.83S16.77 4 13 4ZM16 2v4M8 2v4m-5 4h18m-8.87 4H12m.13 4H12m-4.37-4H7.5m.13 4H7.5m9.13-4h-.13m-4.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-4.5-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm9-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Design review at 11:00', 'Room Kaveri, 30 minutes'], ['#ea580c', '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.33 9.7 5.4 8.27C3.8 7.5 3 7.1 3 6.5s.8-1 2.4-1.78l2.93-1.41C10.13 2.44 11.03 2 12 2s1.87.44 3.67 1.3l2.93 1.42C20.2 5.5 21 5.9 21 6.5s-.8 1-2.4 1.78l-2.93 1.41c-1.8.87-2.7 1.31-3.67 1.31s-1.87-.44-3.67-1.3ZM21 7v5M3 7v10.16c0 1.38 1.95 2.2 5.84 3.85 1.56.66 2.34.99 3.16.99V11.35M15 19s.88 0 1.75 2c0 0 2.78-5 5.25-6M6 12l2 1m9-9L7 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Your parcel is close', 'Arriving in ten minutes'], ['#db2777', '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Asha liked your photo', 'Hampi at dusk']];
  const cards = () => [...root.querySelectorAll('article')];
  const order = () => { cards().forEach((c, i) => c.style.setProperty('--i', i)); root.classList.toggle('mx-empty', !cards().length); };
  const fill = () => {
    root.classList.remove('open');
    news.forEach(([c, icon, a, b], i) => {
      const el = document.createElement('article');
      el.tabIndex = 0;
      el.style.cssText = \`--i:\${i}\`;
      el.innerHTML = \`<span class="ic" style="--c:\${c}">\${icon}</span><span><b>\${a}</b>\${b}</span>\`;
      root.append(el);
    });
    order();
  };
  let drag = null;
  root.addEventListener('pointerdown', e => { const el = e.target.closest('article'); if (el) drag = { el, x: e.clientX, d: 0 }; }, { signal });
  addEventListener('pointermove', e => {
    if (!drag || !root.classList.contains('open')) return;
    drag.d = e.clientX - drag.x;
    if (Math.abs(drag.d) > 4) { drag.el.style.transition = 'none'; drag.el.style.translate = drag.d + 'px 0'; drag.el.style.opacity = 1 - Math.abs(drag.d) / 320; }
  }, { signal });
  const drop = () => {
    if (!drag) return;
    const { el, d } = drag;
    el.style.transition = el.style.opacity = '';
    if (Math.abs(d) > 90) move(el, [{ translate: d + 'px 0', opacity: .7 }, { translate: Math.sign(d) * 360 + 'px 0', opacity: 0 }], { duration: 220 }).finished.then(() => { el.remove(); order(); }, () => { });
    else if (d) { move(el, [{ translate: d + 'px 0' }, { translate: '0 0' }], { duration: 300, fill: 'none' }); el.style.translate = ''; }
    setTimeout(() => { drag = null; });
  };
  addEventListener('pointerup', drop, { signal });
  addEventListener('pointercancel', drop, { signal });
  root.addEventListener('click', e => {
    if (e.target.closest('.none')) return fill();
    if (e.target.closest('article') && Math.abs(drag?.d || 0) < 5) root.classList.toggle('open');
  }, { signal });
  root.addEventListener('keydown', e => {
    const el = e.target.closest('article');
    if (!el) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); root.classList.toggle('open'); }
    if (e.key === 'Delete' || e.key === 'Backspace') { el.remove(); order(); cards()[0]?.focus(); }
  }, { signal });
  fill();
}`,n:["calm","move"],k:"mx-gnote",p:"glassNotifications",f:(()=>{function d(e,n){const t=[["#16a34a",'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 14.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2.02 17.5c2.2 0 3.98 1.78 3.98 3.98m12 0v-.09a3.9 3.9 0 0 1 3.9-3.9M6 7.53c0 2.2-1.78 3.98-3.98 3.98m19.92 0A4 4 0 0 1 18 7.52m-1-.02c2.18.01 3.35.11 4.12.88.88.88.88 2.3.88 5.12v2c0 2.83 0 4.24-.88 5.12s-2.3.88-5.12.88H8c-2.83 0-4.24 0-5.12-.88S2 18.32 2 15.5v-2c0-2.83 0-4.24.88-5.12C3.65 7.6 4.82 7.5 7 7.5m7.5-2S12.7 8 12 8 9.5 5.5 9.5 5.5m2.5 2v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Meera paid you \u20B91,200","Dinner on Friday"],["#2563eb",'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 4h-2C7.23 4 5.34 4 4.17 5.17S3 8.23 3 12v2c0 3.77 0 5.66 1.17 6.83S7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17S21 17.77 21 14v-2c0-3.77 0-5.66-1.17-6.83S16.77 4 13 4ZM16 2v4M8 2v4m-5 4h18m-8.87 4H12m.13 4H12m-4.37-4H7.5m.13 4H7.5m9.13-4h-.13m-4.25 0a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm-4.5-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm0 4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Zm9-4a.25.25 0 1 1-.5 0 .25.25 0 0 1 .5 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Design review at 11:00","Room Kaveri, 30 minutes"],["#ea580c",'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.33 9.7 5.4 8.27C3.8 7.5 3 7.1 3 6.5s.8-1 2.4-1.78l2.93-1.41C10.13 2.44 11.03 2 12 2s1.87.44 3.67 1.3l2.93 1.42C20.2 5.5 21 5.9 21 6.5s-.8 1-2.4 1.78l-2.93 1.41c-1.8.87-2.7 1.31-3.67 1.31s-1.87-.44-3.67-1.3ZM21 7v5M3 7v10.16c0 1.38 1.95 2.2 5.84 3.85 1.56.66 2.34.99 3.16.99V11.35M15 19s.88 0 1.75 2c0 0 2.78-5 5.25-6M6 12l2 1m9-9L7 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Your parcel is close","Arriving in ten minutes"],["#db2777",'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',"Asha liked your photo","Hampi at dusk"]],a=()=>[...e.querySelectorAll("article")],r=()=>{a().forEach((s,l)=>s.style.setProperty("--i",l)),e.classList.toggle("mx-empty",!a().length)},o=()=>{e.classList.remove("open"),t.forEach(([s,l,p,u],x)=>{const m=document.createElement("article");m.tabIndex=0,m.style.cssText=`--i:${x}`,m.innerHTML=`<span class="ic" style="--c:${s}">${l}</span><span><b>${p}</b>${u}</span>`,e.append(m)}),r()};let i=null;e.addEventListener("pointerdown",s=>{const l=s.target.closest("article");l&&(i={el:l,x:s.clientX,d:0})},{signal:n}),addEventListener("pointermove",s=>{!i||!e.classList.contains("open")||(i.d=s.clientX-i.x,Math.abs(i.d)>4&&(i.el.style.transition="none",i.el.style.translate=i.d+"px 0",i.el.style.opacity=1-Math.abs(i.d)/320))},{signal:n});const c=()=>{if(!i)return;const{el:s,d:l}=i;s.style.transition=s.style.opacity="",Math.abs(l)>90?v(s,[{translate:l+"px 0",opacity:.7},{translate:Math.sign(l)*360+"px 0",opacity:0}],{duration:220}).finished.then(()=>{s.remove(),r()},()=>{}):l&&(v(s,[{translate:l+"px 0"},{translate:"0 0"}],{duration:300,fill:"none"}),s.style.translate=""),setTimeout(()=>{i=null})};addEventListener("pointerup",c,{signal:n}),addEventListener("pointercancel",c,{signal:n}),e.addEventListener("click",s=>{if(s.target.closest(".none"))return o();s.target.closest("article")&&Math.abs(i?.d||0)<5&&e.classList.toggle("open")},{signal:n}),e.addEventListener("keydown",s=>{const l=s.target.closest("article");l&&((s.key==="Enter"||s.key===" ")&&(s.preventDefault(),e.classList.toggle("open")),(s.key==="Delete"||s.key==="Backspace")&&(l.remove(),r(),a()[0]?.focus()))},{signal:n}),o()}return d})()},h["glass-player"]={h:'<div class="mx-gplay"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><div class="g" style="--p:0"><span class="art"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 19.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM18 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM7 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0V2c.33.5.6 2.6 3 3m3 14.5V11c0-.91 0-1.36.25-1.65.24-.28.74-.35 1.74-.48 3.02-.42 5.21-1.67 6.38-2.44.28-.18.42-.28.52-.22s.11.22.11.55v11.17M13 13c4.8 0 8-2.33 9-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="tt"><b>Monsoon raga</b><small>Ananya &amp; Co</small></span><span class="mx-bar"><i></i></span><button class="open" aria-label="Open the player" aria-expanded="false"></button><div class="mx-row"><button class="mx-side" aria-label="Previous"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im572" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16" stroke="#fff"/><path d="M8.06 12.63c.26 1.2 1.61 2.08 4.32 3.82 2.94 1.9 4.42 2.84 5.6 2.47q.63-.19 1.1-.63C20 17.42 20 15.6 20 12s0-5.42-.92-6.29q-.48-.44-1.09-.63c-1.2-.37-2.67.58-5.61 2.47-2.7 1.74-4.06 2.61-4.32 3.82q-.12.63 0 1.26Z" fill="#fff" stroke="#fff"/><clipPath id="im572c"><path d="M8.06 12.63c.26 1.2 1.61 2.08 4.32 3.82 2.94 1.9 4.42 2.84 5.6 2.47q.63-.19 1.1-.63C20 17.42 20 15.6 20 12s0-5.42-.92-6.29q-.48-.44-1.09-.63c-1.2-.37-2.67.58-5.61 2.47-2.7 1.74-4.06 2.61-4.32 3.82q-.12.63 0 1.26Z"/></clipPath><path d="M4 4v16" stroke="#000" clip-path="url(#im572c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im572)"/></svg></button><button class="pp" aria-label="Pause"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7c0-1.41 0-2.12.44-2.56S5.59 4 7 4s2.12 0 2.56.44S10 5.59 10 7v10c0 1.41 0 2.12-.44 2.56S8.41 20 7 20s-2.12 0-2.56-.44S4 18.41 4 17zm10 0c0-1.41 0-2.12.44-2.56S15.59 4 17 4s2.12 0 2.56.44S20 5.59 20 7v10c0 1.41 0 2.12-.44 2.56S18.41 20 17 20s-2.12 0-2.56-.44S14 18.41 14 17z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="mx-side" aria-label="Next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im573" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v14" stroke="#fff"/><path d="M15.94 12.63c-.26 1.2-1.61 2.08-4.32 3.82-2.94 1.9-4.42 2.84-5.6 2.47q-.62-.19-1.1-.63C4 17.42 4 15.6 4 12s0-5.42.92-6.29q.47-.44 1.1-.63c1.18-.37 2.66.58 5.6 2.47 2.7 1.74 4.06 2.61 4.32 3.82q.12.63 0 1.26Z" fill="#fff" stroke="#fff"/><clipPath id="im573c"><path d="M15.94 12.63c-.26 1.2-1.61 2.08-4.32 3.82-2.94 1.9-4.42 2.84-5.6 2.47q-.62-.19-1.1-.63C4 17.42 4 15.6 4 12s0-5.42.92-6.29q.47-.44 1.1-.63c1.18-.37 2.66.58 5.6 2.47 2.7 1.74 4.06 2.61 4.32 3.82q.12.63 0 1.26Z"/></clipPath><path d="M20 5v14" stroke="#000" clip-path="url(#im573c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im573)"/></svg></button></div></div></div>',c:`.mx-gplay{position:relative;width:320px;max-width:100%;height:400px;border-radius:36px;overflow:hidden;color:#fff;font:500 14px/1.35 var(--font-body)}
.mx-gplay>.mx-scene{position:absolute;inset:0;width:100%;height:100%}
.mx-gplay .g{position:absolute;left:50%;bottom:16px;translate:-50% 0;overflow:hidden;background:rgb(15 23 42/.38);box-shadow:inset 0 0 0 1px rgb(255 255 255/.22),inset 0 1.5px 2px rgb(255 255 255/.55),0 18px 36px -12px rgb(2 6 23/.7);-webkit-backdrop-filter:blur(12px) saturate(1.6);backdrop-filter:blur(12px) saturate(1.6)}
.mx-gplay .art{position:absolute;border-radius:calc(10px + var(--p)*8px);background:linear-gradient(140deg,#fbbf24,#ea580c 60%,#7c2d12);display:grid;place-items:center;left:calc(10px + var(--p)*10px);top:calc(10px + var(--p)*10px);width:calc(44px + var(--p)*44px);height:calc(44px + var(--p)*44px)}
.mx-gplay .tt{position:absolute;left:calc(66px + var(--p)*58px);top:calc(13px + var(--p)*28px);text-shadow:0 1px 4px rgb(2 6 23/.5)}
.mx-gplay .tt b{display:block;font-weight:600}.mx-gplay .tt small{opacity:.85}
.mx-gplay button{border:0;background:none;color:#fff;cursor:pointer;display:grid;place-items:center}
.mx-gplay .open{position:absolute;inset:0;width:100%}
.mx-gplay :focus-visible{outline:2px solid #fff;outline-offset:-4px;border-radius:20px}
.mx-gplay .mx-row{position:absolute;bottom:0;right:0;display:flex;align-items:center;justify-content:center;height:calc(64px + var(--p)*24px);width:calc(76px + var(--p)*212px);gap:calc(var(--p)*18px)}
.mx-gplay .mx-row button{width:44px;height:44px}
.mx-gplay .mx-row .mx-side{width:calc(var(--p)*44px);opacity:var(--p);overflow:hidden}
.mx-gplay .mx-bar{position:absolute;left:20px;right:20px;bottom:96px;height:6px;border-radius:9px;corner-shape:round;background:rgb(255 255 255/.28);opacity:calc(var(--p)*2 - 1);overflow:hidden}
.mx-gplay .mx-bar i{display:block;height:100%;width:100%;transform-origin:left;background:#fff;scale:.4 1}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-gplay{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif}
@supports(corner-shape:squircle){.mx-gplay,.mx-gplay *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-gplay,.mx-gplay *,.mx-gplay ::before,.mx-gplay ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-gplay,.mx-gplay *{box-sizing:border-box}
`,j:`function glassPlayer(root, signal) {
  const g = root.querySelector('.g'), open = root.querySelector('.open'), pp = root.querySelector('.pp'), fill = root.querySelector('.mx-bar i');
  const icons = { true: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7c0-1.41 0-2.12.44-2.56S5.59 4 7 4s2.12 0 2.56.44S10 5.59 10 7v10c0 1.41 0 2.12-.44 2.56S8.41 20 7 20s-2.12 0-2.56-.44S4 18.41 4 17zm10 0c0-1.41 0-2.12.44-2.56S15.59 4 17 4s2.12 0 2.56.44S20 5.59 20 7v10c0 1.41 0 2.12-.44 2.56S18.41 20 17 20s-2.12 0-2.56-.44S14 18.41 14 17z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', false: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.9 12.85c-.36 1.34-2.03 2.29-5.37 4.19-3.23 1.83-4.85 2.75-6.15 2.38a3 3 0 0 1-1.42-.84C5 17.6 5 15.74 5 12s0-5.61.96-6.58q.6-.6 1.42-.84c1.3-.37 2.92.55 6.15 2.38 3.34 1.9 5 2.85 5.36 4.2q.22.84 0 1.69Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  let on = false, playing = true, done = .4, last = 0;
  const go = spring({ p: 0 }, ({ p }) => {
    g.style.setProperty('--p', Math.max(0, Math.min(1, p)));
    g.style.width = '288px';
    g.style.height = 64 + p * 154 + 'px';
    g.style.borderRadius = 32 - p * 2 + 'px';
  }, { stiffness: 190, damping: 21, signal });
  go({ p: 0 }, true);
  const sides = root.querySelectorAll('.mx-side');
  const set = v => { on = v; go({ p: +on }); open.setAttribute('aria-expanded', on); open.setAttribute('aria-label', on ? 'Close the player' : 'Open the player'); sides.forEach(s => { s.tabIndex = on ? 0 : -1; }); };
  sides.forEach(s => { s.tabIndex = -1; s.addEventListener('click', () => { done = 0; }, { signal }); });
  open.addEventListener('click', () => set(!on), { signal });
  pp.addEventListener('click', () => { playing = !playing; pp.innerHTML = icons[playing]; pp.setAttribute('aria-label', playing ? 'Pause' : 'Play'); }, { signal });
  loop(root, t => { if (playing) done = (done + Math.min(100, t - last) / 60000) % 1; last = t; fill.style.scale = \`\${done} 1\`; }, signal);
}`,n:["calm","spring","loop"],k:"mx-gplay",p:"glassPlayer",f:(()=>{function d(e,n){const t=e.querySelector(".g"),a=e.querySelector(".open"),r=e.querySelector(".pp"),o=e.querySelector(".mx-bar i"),i={true:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7c0-1.41 0-2.12.44-2.56S5.59 4 7 4s2.12 0 2.56.44S10 5.59 10 7v10c0 1.41 0 2.12-.44 2.56S8.41 20 7 20s-2.12 0-2.56-.44S4 18.41 4 17zm10 0c0-1.41 0-2.12.44-2.56S15.59 4 17 4s2.12 0 2.56.44S20 5.59 20 7v10c0 1.41 0 2.12-.44 2.56S18.41 20 17 20s-2.12 0-2.56-.44S14 18.41 14 17z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',false:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.9 12.85c-.36 1.34-2.03 2.29-5.37 4.19-3.23 1.83-4.85 2.75-6.15 2.38a3 3 0 0 1-1.42-.84C5 17.6 5 15.74 5 12s0-5.61.96-6.58q.6-.6 1.42-.84c1.3-.37 2.92.55 6.15 2.38 3.34 1.9 5 2.85 5.36 4.2q.22.84 0 1.69Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'};let c=!1,s=!0,l=.4,p=0;const u=k({p:0},({p:f})=>{t.style.setProperty("--p",Math.max(0,Math.min(1,f))),t.style.width="288px",t.style.height=64+f*154+"px",t.style.borderRadius=32-f*2+"px"},{stiffness:190,damping:21,signal:n});u({p:0},!0);const x=e.querySelectorAll(".mx-side"),m=f=>{c=f,u({p:+c}),a.setAttribute("aria-expanded",c),a.setAttribute("aria-label",c?"Close the player":"Open the player"),x.forEach(b=>{b.tabIndex=c?0:-1})};x.forEach(f=>{f.tabIndex=-1,f.addEventListener("click",()=>{l=0},{signal:n})}),a.addEventListener("click",()=>m(!c),{signal:n}),r.addEventListener("click",()=>{s=!s,r.innerHTML=i[s],r.setAttribute("aria-label",s?"Pause":"Play")},{signal:n}),A(e,f=>{s&&(l=(l+Math.min(100,f-p)/6e4)%1),p=f,o.style.scale=`${l} 1`},n)}return d})()},h["glass-switch"]={h:'<div class="mx-gctl"><div>Autopay<button class="mx-sw" role="switch" aria-checked="true" aria-label="Autopay"><span class="k"></span></button></div><div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 14.81V9.2c0-3.15 0-4.72-.93-5.11-.92-.4-2.01.72-4.19 2.94-1.13 1.15-1.77 1.4-3.37 1.4-1.4 0-2.1 0-2.61.35C3.85 9.5 4 10.88 4 12s-.15 2.51.9 3.23c.5.34 1.2.34 2.6.34 1.61 0 2.25.26 3.38 1.4 2.18 2.23 3.27 3.34 4.2 2.95.92-.39.92-1.96.92-5.1ZM19 9c.63.82 1 1.86 1 3s-.37 2.18-1 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sl"><input type="range" min="0" max="1" step="0.01" value="0.6" aria-label="Volume"><span class="k"></span></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 14.81V9.2c0-3.15 0-4.72-.93-5.11-.92-.4-2.01.72-4.19 2.94-1.13 1.15-1.77 1.4-3.37 1.4-1.4 0-2.1 0-2.61.35C1.85 9.5 2 10.88 2 12s-.15 2.51.9 3.23c.5.34 1.2.34 2.6.34 1.61 0 2.25.26 3.38 1.4 2.18 2.23 3.27 3.34 4.2 2.95.92-.39.92-1.96.92-5.1ZM17 9c.63.82 1 1.86 1 3s-.37 2.18-1 3m3-8c1.25 1.37 2 3.1 2 5s-.75 3.63-2 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>',c:`.mx-gctl{--mx-color:#16a34a;display:grid;gap:26px;width:300px;max-width:100%;padding:24px;border-radius:26px;background:var(--bg-surface);box-shadow:0 0 0 1px var(--border-default);font:600 15px/1 var(--font-body);color:var(--text-primary)}
.mx-gctl>div{display:flex;align-items:center;justify-content:space-between;gap:16px}
.mx-gctl .mx-sw{position:relative;width:66px;height:32px;padding:0;border:0;border-radius:99px;corner-shape:round;background:var(--border-strong);cursor:pointer;transition:background .3s;touch-action:none}
.mx-gctl .mx-sw[aria-checked=true]{background:var(--mx-color)}
.mx-gctl .k{position:absolute;display:block;border-radius:99px;corner-shape:round;background:#fff;box-shadow:0 2px 6px rgb(2 6 23/.22);transition:translate .4s var(--ease-spring),scale .3s var(--ease-spring),background .2s,box-shadow .2s;pointer-events:none}
.mx-gctl .mx-sw .k{left:3px;top:3px;width:38px;height:26px}
.mx-gctl .mx-sw[aria-checked=true] .k{translate:22px 0}
.mx-gctl :is(.mx-sw:active .k,.sl:active .k){scale:1.4;background:rgb(255 255 255/.16);box-shadow:inset 0 0 0 1px rgb(255 255 255/.55),inset 0 2px 3px rgb(255 255 255/.9),inset 0 -3px 6px rgb(255 255 255/.4),0 8px 18px -4px rgb(2 6 23/.35);-webkit-backdrop-filter:blur(1px) brightness(1.08);backdrop-filter:blur(1px) brightness(1.08)}
.mx-gctl .sl{--v:.6;position:relative;flex:1;height:32px}
.mx-gctl .sl::before{content:"";position:absolute;inset:13px 0;border-radius:9px;corner-shape:round;background:linear-gradient(90deg,var(--mx-color) calc(19px + (100% - 38px)*var(--v)),var(--border-default) 0)}
.mx-gctl .sl .k{left:calc((100% - 38px)*var(--v));top:3px;width:38px;height:26px}
.mx-gctl input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:grab}
.mx-gctl .mx-sw:focus-visible,.mx-gctl .sl:has(:focus-visible) .k{outline:3px solid var(--border-focus);outline-offset:2px}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-gctl{--bg-surface:#ffffff;--border-default:#e2e5ea;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--text-primary:#13161c;--border-strong:#cbd0d8;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);--border-focus:#2563eb}
:is(.dark,[data-mode=dark],[data-theme=dark]) .mx-gctl{--bg-surface:#13161c;--border-default:#262a33;--text-primary:#f6f7f9;--border-strong:#3a404c;--border-focus:#609afa}
@supports(corner-shape:squircle){.mx-gctl,.mx-gctl *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-gctl,.mx-gctl *,.mx-gctl ::before,.mx-gctl ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-gctl,.mx-gctl *{box-sizing:border-box}
`,j:`function glassSwitch(root, signal) {
  const sw = root.querySelector('.mx-sw'), input = root.querySelector('input');
  sw.addEventListener('click', () => sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true'), { signal });
  input.addEventListener('input', () => input.parentElement.style.setProperty('--v', input.value), { signal });
}`,n:[],k:"mx-gctl",p:"glassSwitch",f:(()=>{function d(e,n){const t=e.querySelector(".mx-sw"),a=e.querySelector("input");t.addEventListener("click",()=>t.setAttribute("aria-checked",t.getAttribute("aria-checked")!=="true"),{signal:n}),a.addEventListener("input",()=>a.parentElement.style.setProperty("--v",a.value),{signal:n})}return d})()},h["glass-tabs"]={h:'<div class="mx-gtabs"><div class="page"><svg class="mx-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mxs-a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c4a6e"/><stop offset=".45" stop-color="#f97316"/><stop offset=".62" stop-color="#fde68a"/></linearGradient><linearGradient id="mxs-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e7490"/><stop offset="1" stop-color="#082f49"/></linearGradient></defs><rect width="400" height="300" fill="url(#mxs-a)"/><circle cx="268" cy="142" r="34" fill="#fff7ed"/><path d="M0 170l52-46 38 30 56-66 62 70 44-34 58 50 42-28 48 40v114H0z" fill="#9a3412"/><path d="M146 88l-24 28 16 6 10-10 12 14 18-6z" fill="#fff7ed"/><path d="M0 196l70-30 66 26 72-34 84 36 58-20 50 22v104H0z" fill="#7c2d12"/><rect y="212" width="400" height="88" fill="url(#mxs-b)"/><path d="M236 218h66M246 228h46M228 240h78M250 253h34M240 268h58" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M20 232h60M110 250h50M36 272h84M330 246h50M320 276h40" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg><i style="--a:#fb923c;--b:#9a3412"></i><i style="--a:#22d3ee;--b:#155e75"></i><i style="--a:#fbbf24;--b:#92400e"></i><i style="--a:#f472b6;--b:#9d174d"></i><i style="--a:#4ade80;--b:#14532d"></i><i style="--a:#60a5fa;--b:#1e3a8a"></i></div><nav aria-label="Main"><span class="mx-drop"></span><button aria-current="page"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11.99v2.51c0 3.3 0 4.95 1.03 5.97C5.05 21.5 6.7 21.5 10 21.5h4c3.3 0 4.95 0 5.97-1.03C21 19.45 21 17.8 21 14.5v-2.51c0-1.68 0-2.52-.36-3.25-.35-.73-1.02-1.24-2.34-2.28l-2-1.55C14.23 3.3 13.2 2.5 12 2.5s-2.23.8-4.3 2.4l-2 1.56C4.38 7.5 3.71 8.01 3.36 8.74 3 9.47 3 10.31 3 11.99Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11.99v2.51c0 3.3 0 4.95 1.03 5.97C5.05 21.5 6.7 21.5 10 21.5h4c3.3 0 4.95 0 5.97-1.03C21 19.45 21 17.8 21 14.5v-2.51c0-1.68 0-2.52-.36-3.25-.35-.73-1.02-1.24-2.34-2.28l-2-1.55C14.23 3.3 13.2 2.5 12 2.5s-2.23.8-4.3 2.4l-2 1.56C4.38 7.5 3.71 8.01 3.36 8.74 3 9.47 3 10.31 3 11.99Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Home</button><button><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 11a8 8 0 1 0-16 0 8 8 0 0 0 16 0ZM17 17l 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im574" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17l 4 4" stroke="#fff"/><path d="M19 11a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z" fill="#fff" stroke="#fff"/><clipPath id="im574c"><path d="M19 11a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/></clipPath><path d="M17 17l 4 4" stroke="#000" clip-path="url(#im574c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im574)"/></svg>Explore</button><button><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 8.7c0 4.33 5.59 9.16 8.41 11.27.95.7 2.23.7 3.18 0C16.4 17.86 22 13.03 22 8.69c0-2.86-2.1-5.19-5-5.19-1.5 0-3 .5-5 2.5-2-2-3.5-2.5-5-2.5-2.9 0-5 2.33-5 5.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Saved</button><button><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM20 21a7.5 7.5 0 0 0-7-6.93L12 14l-1 .04c-3.7.18-6.72 3.27-7 6.96" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="im575" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a7.5 7.5 0 0 0-7-6.93L12 14l-1 .04c-3.7.18-6.72 3.27-7 6.96" stroke="#fff"/><path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z" fill="#fff" stroke="#fff"/><clipPath id="im575c"><path d="M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z"/></clipPath><path d="M20 21a7.5 7.5 0 0 0-7-6.93L12 14l-1 .04c-3.7.18-6.72 3.27-7 6.96" stroke="#000" clip-path="url(#im575c)"/></mask><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#im575)"/></svg>You</button></nav></div>',c:`.mx-gtabs{position:relative;width:320px;max-width:100%;height:420px;border-radius:36px;overflow:hidden;font:600 11px/1.2 var(--font-body);color:#fff}
.mx-gtabs .page{position:absolute;inset:0;overflow:auto;scrollbar-width:none;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start;padding:14px 14px 110px;background:#0b1220}
.mx-gtabs .page i{height:128px;border-radius:20px;background:linear-gradient(150deg,var(--a),var(--b))}
.mx-gtabs .page .mx-scene{grid-column:span 2;width:100%;height:168px;border-radius:20px}
.mx-gtabs nav{position:absolute;inset:auto 16px 16px;height:64px;border-radius:99px;corner-shape:round;background:rgb(15 23 42/.34);box-shadow:inset 0 0 0 1px rgb(255 255 255/.2),inset 0 1.5px 2px rgb(255 255 255/.5),inset 0 -2px 6px rgb(255 255 255/.12),0 14px 30px -10px rgb(2 6 23/.7);-webkit-backdrop-filter:blur(10px) saturate(1.6);backdrop-filter:blur(10px) saturate(1.6);touch-action:none}
.mx-gtabs .mx-drop{position:absolute;left:0;top:5px;bottom:5px;width:25%;padding:0 5px}
.mx-gtabs .mx-drop::before{content:"";display:block;height:100%;border-radius:99px;corner-shape:round;background:rgb(255 255 255/.2);box-shadow:inset 0 0 0 1px rgb(255 255 255/.25),inset 0 1.5px 1px rgb(255 255 255/.6),0 4px 12px rgb(2 6 23/.25);transition:scale .3s var(--ease-spring),background .2s}
.mx-gtabs nav.hold .mx-drop::before{scale:1.12 1.22;background:rgb(255 255 255/.12)}
.mx-gtabs button{position:relative;float:left;width:25%;height:100%;border:0;background:none;color:#fff;font:inherit;display:grid;place-content:center;justify-items:center;gap:3px;cursor:pointer;text-shadow:0 1px 3px rgb(2 6 23/.6);-webkit-tap-highlight-color:transparent}
.mx-gtabs button:focus-visible{outline:2px solid #fff;outline-offset:-6px;border-radius:99px;corner-shape:round}
.mx-gtabs button svg:last-of-type{display:none}
.mx-gtabs [aria-current=page] svg:first-of-type{display:none}.mx-gtabs [aria-current=page] svg:last-of-type{display:block}
@media(prefers-reduced-transparency:reduce){.mx-gtabs nav{background:#1e293b;backdrop-filter:none!important}}`,t:`/* Values from the Mudra tokens. Using mudra.css already? Delete this part. */
.mx-gtabs{--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--ease-spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)}
@supports(corner-shape:squircle){.mx-gtabs,.mx-gtabs *{corner-shape:superellipse(1.4)}}
@media(prefers-reduced-motion:reduce){.mx-gtabs,.mx-gtabs *,.mx-gtabs ::before,.mx-gtabs ::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
.mx-gtabs,.mx-gtabs *{box-sizing:border-box}
`,j:`function glassTabs(root, signal) {
  const bar = root.querySelector('nav'), drop = root.querySelector('.mx-drop'), tabs = [...bar.querySelectorAll('button')];
  glass(bar, { rim: 20, bend: 46, blur: 5, signal });
  let last = 0, held = false, on = 0;
  const go = spring({ x: 0 }, ({ x }) => {
    const v = Math.min(.25, Math.abs(x - last) * .02);
    last = x;
    drop.style.transform = \`translateX(\${x}px) scale(\${1 + v},\${1 - v * .5})\`;
  }, { stiffness: 230, damping: 21, signal });
  const pick = i => {
    on = Math.max(0, Math.min(3, i));
    go({ x: on * bar.clientWidth / 4 });
    tabs.forEach((t, n) => n === on ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  };
  const spot = e => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
  bar.addEventListener('pointerdown', e => { held = true; bar.classList.add('hold'); bar.setPointerCapture(e.pointerId); }, { signal });
  bar.addEventListener('pointermove', e => { if (held) go({ x: Math.max(0, Math.min(.75, spot(e) - .125)) * bar.clientWidth }); }, { signal });
  bar.addEventListener('pointerup', e => { if (!held) return; held = false; bar.classList.remove('hold'); pick(Math.floor(spot(e) * 4)); }, { signal });
  bar.addEventListener('pointercancel', () => { held = false; bar.classList.remove('hold'); pick(on); }, { signal });
  tabs.forEach((t, i) => t.addEventListener('click', e => { if (e.detail === 0 || !e.isTrusted) pick(i); }, { signal }));
}`,n:["calm","spring","glass"],k:"mx-gtabs",p:"glassTabs",f:(()=>{function d(e,n){const t=e.querySelector("nav"),a=e.querySelector(".mx-drop"),r=[...t.querySelectorAll("button")];I(t,{rim:20,bend:46,blur:5,signal:n});let o=0,i=!1,c=0;const s=k({x:0},({x:u})=>{const x=Math.min(.25,Math.abs(u-o)*.02);o=u,a.style.transform=`translateX(${u}px) scale(${1+x},${1-x*.5})`},{stiffness:230,damping:21,signal:n}),l=u=>{c=Math.max(0,Math.min(3,u)),s({x:c*t.clientWidth/4}),r.forEach((x,m)=>m===c?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"))},p=u=>{const x=t.getBoundingClientRect();return(u.clientX-x.left)/x.width};t.addEventListener("pointerdown",u=>{i=!0,t.classList.add("hold"),t.setPointerCapture(u.pointerId)},{signal:n}),t.addEventListener("pointermove",u=>{i&&s({x:Math.max(0,Math.min(.75,p(u)-.125))*t.clientWidth})},{signal:n}),t.addEventListener("pointerup",u=>{i&&(i=!1,t.classList.remove("hold"),l(Math.floor(p(u)*4)))},{signal:n}),t.addEventListener("pointercancel",()=>{i=!1,t.classList.remove("hold"),l(c)},{signal:n}),r.forEach((u,x)=>u.addEventListener("click",m=>{(m.detail===0||!m.isTrusted)&&l(x)},{signal:n}))}return d})()};const D=/^(input|img|br|hr|path|circle|rect|ellipse|line|polyline|polygon|stop|use|meta)$/i,Y={class:"className",for:"htmlFor",tabindex:"tabIndex",readonly:"readOnly",maxlength:"maxLength",autocomplete:"autoComplete",inputmode:"inputMode",viewbox:"viewBox",value:"defaultValue",checked:"defaultChecked"},T=d=>d.replace(/-([a-z])/g,(e,n)=>n.toUpperCase()),X=d=>"{{ "+d.split(/;(?![^(]*\))/).map(e=>e.trim()).filter(Boolean).map(e=>{const n=e.indexOf(":"),t=e.slice(0,n).trim(),a=e.slice(n+1).trim();return`${t.startsWith("--")?`'${t}'`:T(t)}: ${JSON.stringify(a).replace(/^"|"$/g,"'").replace(/\\"/g,'"')}`}).join(", ")+" }}";function G(d){let e=2;const n=[],t=()=>"  ".repeat(e),a=d.match(/<[^>]+>|[^<]+/g)||[];for(const r of a){if(r.startsWith("<!--"))continue;if(r.startsWith("</")){e--,n.push(t()+r);continue}if(!r.startsWith("<")){const s=r.replace(/\s+/g," ");s.trim()&&n.push(t()+(/^ | $/.test(s)||/[{}]/.test(s)?`{${JSON.stringify(s.replace(/&amp;/g,"&").replace(/&nbsp;/g,"\xA0"))}}`:s));continue}const o=r.match(/^<([\w-]+)/)[1],i=/\/>$/.test(r)||D.test(o),c=[...r.slice(o.length+1).replace(/\/?>$/,"").matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([,s,l])=>{let p=Y[s.toLowerCase()]||(/^(data|aria)-/.test(s)?s:T(s.replace(":","-")));return(p==="defaultValue"||p==="defaultChecked")&&!/^(input|textarea|select)$/i.test(o)&&(p=s),l===void 0?/^(data|aria)-/.test(s)?`${p}=""`:p:s==="style"?`style=${X(l)}`:/^-?\d+(\.\d+)?$/.test(l)&&!/^(aria|data)-/.test(s)&&s!=="d"?`${p}={${l}}`:`${p}="${l}"`});n.push(`${t()}<${[o,...c].join(" ")}${i?" /":""}>`),i||e++}return n.join(`
`)}const W=d=>d.split("-").map(e=>e[0].toUpperCase()+e.slice(1)).join(""),H=d=>T(d.replace(/^--/,""));function F(d,e){const n=W(d.id),t=d.controls.filter(b=>b.type==="range"),a=d.controls.some(b=>b.type==="size"),r=d.controls.some(b=>b.type==="color"),o=[a&&"size",r&&"color",...t.map(b=>H(b.v))].filter(Boolean),i=[r&&"'--mx-color': color",...t.map(b=>`'${b.v}': ${H(b.v)}`)].filter(Boolean);let c=G(d.html),s=c.slice(0,c.indexOf(`
`)<0?void 0:c.indexOf(`
`));const l=i.length?`{{ ${i.join(", ")}, ...style }}`:null,p=s.match(/ style=\{\{ (.*?) \}\}/);let u=s.replace(/className="([^"]*)"/,(b,g)=>"className={`"+g+(a?" ${size}":"")+" ${className}`}").replace(/ style=\{\{ .*? \}\}/,"");const x=p&&l?`{{ ${p[1]}, ${i.join(", ")}, ...style }}`:p?`{{ ${p[1]}, ...style }}`:l;u=u.replace(/(\s*\/?>)$/,`${d.js?" ref={ref}":""}${x?` style=${x}`:""} {...props}$1`),c=u+c.slice(s.length);const m=[...o.map(b=>b==="size"?"size = ''":b),"className = ''",...x?["style"]:[],"...props"].join(", "),f=e?`
type Props = React.HTMLAttributes<HTMLElement> & {${[a&&" size?: '' | 'sm' | 'lg'",r&&" color?: string",...t.map(b=>` ${H(b.v)}?: number`)].filter(Boolean).map(b=>b+";").join("")} };
`:"";return`${e?`// @ts-nocheck
// The props are typed. The animation code is plain JavaScript.
`:""}'use client';
${e?`import * as React from 'react';
`:""}${d.js?`import { useEffect, useRef } from 'react';
`:""}import './${d.id}.css';
${f}
${d.js?d.js.trim()+`

`:""}export default function ${n}({ ${m} }${e?": Props":""}) {
${d.js?`  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current, before = el.innerHTML, stop = new AbortController();
    ${d.fn}(el, stop.signal);
    return () => { stop.abort(); el.innerHTML = before; };
  }, []);
`:""}  return (
${c}
  );
}
`}const P=d=>`${d.tokens}
${d.css.trim()}
`,R=d=>d.js?`${d.js.trim()}

document.querySelectorAll('.${d.cls}').forEach(el => ${d.fn}(el, new AbortController().signal));`:"",N=(d,e)=>`<!doctype html>
<html lang="en"${e==="dark"?' data-mode="dark"':""}>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${d.title} \xB7 Mudra</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Literata:opsz,wght@7..72,400..500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:24px;background:${e==="dark"?"#0b0d12":"#f7f8fa"}}
${P(d)}</style>
<body>
${d.html}
${d.js?`<script>
${R(d)}
<\/script>
`:""}</body>
</html>
`,z=d=>{const e=h[d.id];return{...d,html:e.h,css:e.c,tokens:e.t,cls:e.k,fn:e.p,js:e.j&&[...e.n.map(n=>U[n]),e.j].join(`

`)}};window.XCODE={react:(d,e)=>F(z(d),e),css:d=>P(z(d)),html:d=>z(d).html,js:d=>R(z(d)),page:(d,e)=>N(z(d),e)}})();
