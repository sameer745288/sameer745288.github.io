(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const W = window.WORKSHOP;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 760px)');
const clamp = v => Math.max(0, Math.min(1, v));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const art = (inner, box = '0 0 120 90') => `<svg viewBox="${box}" aria-hidden="true">${inner.replace(/<(path|circle|rect|ellipse)/g, '<$1 pathLength="1"')}</svg>`;

/* marquee */
const words = ['Android', 'Linux', 'Systems', 'Custom ROMs', 'Open source'];
const mq = $('.mq'); mq.textContent = (words.join(' ✦ ') + ' ✦ ').repeat(6);

/* SAM: steam, typing fingers, code leaving the laptop */
$$('.sam').forEach((box, n) => {
  const svg = $('svg', box), paths = $$('path', svg).filter(p => !p.closest('g'));
  [174, 175, 176, 177].forEach((i, k) => { paths[i]?.classList.add('steam'); if (paths[i]) paths[i].style.animationDelay = k * .45 + 's'; });
  [171, 172, 173].forEach(i => paths[i]?.classList.add('accent'));
  const NS = 'http://www.w3.org/2000/svg';
  const id = 'art' + n, g = document.createElementNS(NS, 'g'); g.id = id;
  while (svg.firstChild) g.appendChild(svg.firstChild);
  svg.appendChild(g);
  svg.insertAdjacentHTML('beforeend', `<clipPath id="f${n}"><path d="M800 1180 L822 1148 L850 1150 L875 1170 L905 1195 L940 1188 L930 1230 L800 1225Z" transform="translate(0,-205)"/></clipPath>
    <g class="fingers"><g clip-path="url(#f${n})"><use href="#${id}"/></g></g>
    ${['{ }', '</>', '$_'].map((t, k) => `<text class="bit" x="${400 + k * 75}" y="1000" style="animation-delay:${k * 1.5}s">${t}</text>`).join('')}`);
});

/* pointer: gentle reaction */
if (!still.matches) addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $$('[data-par]').forEach(el => { el.style.setProperty('--px', x * 14 * el.dataset.par + 'px'); el.style.setProperty('--py', y * 10 * el.dataset.par + 'px'); });
});

/* 02: the sentence tells itself once, when it comes into view */
const tell = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); tell.unobserve(e.target); } }), { threshold: .3 });
tell.observe($('.about-copy')); tell.observe($('.about .orbit'));
/* notes hiding behind the orbiting things: hover to peek, click or tap to keep */
(() => {
  const spots = $$('.spot'), line = $('.found'), note = b => document.getElementById(b.getAttribute('aria-controls'));
  spots.forEach(b => {
    const peek = on => note(b).classList.toggle('peek', on);
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') peek(true); });
    b.addEventListener('pointerleave', () => peek(false));
    b.addEventListener('focus', () => peek(true)); b.addEventListener('blur', () => peek(false));
    b.addEventListener('click', () => {
      note(b).classList.add('kept'); b.classList.add('got'); b.setAttribute('aria-expanded', true);
      b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
      const n = spots.filter(x => x.classList.contains('got')).length;
      line.textContent = n === spots.length ? 'that\u2019s all of them. nice poking!' : n + ' of ' + spots.length + ' found';
    });
  });
})();

/* 03 */
const stack = $('#stack'); let chosen = null, auto = 'surface';
const paintSide = () => {
  const side = chosen || auto;
  stack.className = 'stack f-' + side;
  $$('.side').forEach(b => { b.classList.toggle('on', b.dataset.side === side); b.setAttribute('aria-pressed', chosen === b.dataset.side); });
};
$$('.side').forEach(b => b.onclick = () => { chosen = chosen === b.dataset.side ? null : b.dataset.side; paintSide(); });

/* 04: journey */
const stops = [
  ['the first line', 'Learning to code', 'Java and C++. I still go back to the fundamentals, one small finished thing at a time.',
    '<rect x="14" y="12" width="70" height="66" rx="4"/><path d="M26 12v66"/><path class="g" d="M46 34l-9 11 9 11M62 34l9 11-9 11"/><path class="m" d="M92 70l16-44 6 3-16 44-7 6z"/>'],
  ['things on screens', 'Discovering web development', 'React, TypeScript and Vite. Interfaces you can see the moment you save.',
    '<rect x="8" y="12" width="104" height="66" rx="6"/><path d="M8 28h104M18 20h.5M26 20h.5"/><path class="m" d="M20 38h34v30H20z"/><path class="g" d="M64 42h36M64 52h28"/><path d="M78 56l8 24 4-10 11-2z"/>'],
  ['what is under all this?', 'Becoming curious about Linux', 'It became where I build and debug everything.',
    '<rect x="10" y="10" width="100" height="70" rx="6"/><path class="g" d="M22 30l12 9-12 9"/><path d="M40 50h24"/><path class="m" d="M22 64h60"/>'],
  ['opening the phone', 'Exploring Android internals', 'Where the framework, vendor code and SELinux policy meet.',
    '<rect x="34" y="6" width="42" height="78" rx="9"/><path d="M48 14h14"/><circle class="g" cx="76" cy="52" r="18"/><path class="g" d="M89 65l18 17"/><path class="m" d="M46 34h14M46 44h10"/>'],
  ['my own build', 'Building custom operating systems', 'LineageOS 24 (Android 17) for the Nothing Phone (3a), codename asteroids.',
    '<circle cx="60" cy="45" r="34"/><circle class="m" cx="60" cy="45" r="10"/><path class="g" d="M60 11a34 34 0 0 1 34 34"/><path d="M14 45h6M100 45h6M60 82v6"/>'],
  ['out in the open', 'My own open-source projects', 'AsteroidsParts, a Kotlin app for Glyph and the Assist key, is on GitHub.',
    '<circle cx="30" cy="18" r="8"/><circle cx="30" cy="72" r="8"/><circle class="g" cx="88" cy="34" r="8"/><path d="M30 26v38"/><path class="g" d="M88 42c0 20-34 14-55 26"/><path class="m" d="M60 8l4 8 9 1-6 6"/>'],
  ['where I am heading', 'Backend and systems engineering', 'The direction I\'m growing in, with Rust pulling me closer to the machine.',
    '<rect x="20" y="10" width="80" height="20" rx="5"/><rect x="20" y="35" width="80" height="20" rx="5"/><rect x="20" y="60" width="80" height="20" rx="5"/><path class="g" d="M32 20h.5M32 45h.5M32 70h.5"/><path class="m" d="M52 20h34M52 45h34M52 70h34"/>']
];
const icons = ['code', 'web', 'terminal', 'android', 'phone', 'branch', 'server'];
$('.stops').innerHTML = stops.map(([k, h, p], i) => `<li><div class="art"><img src="img/sam/icons/${icons[i]}.webp" alt="" width="444" height="444" loading="lazy" draggable="false"></div><div class="txt"><span class="hand">${k}</span><h3>${h}</h3><p>${p}</p></div></li>`).join('');
const wrap = $('.path-wrap'), ink = $('.thread .ink'), ghost = $('.thread .ghost'), walker = $('.walker'), tsvg = $('.thread');
let len = 0, ys = [];
function drawThread() {
  const w = narrow.matches ? 46 : wrap.clientWidth, h = wrap.clientHeight, n = stops.length;
  tsvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const mid = w / 2, sw = narrow.matches ? 16 : 60;
  let d = `M${mid} 0`, y = 0;
  for (let i = 0; i < n * 2; i++) { const ny = h * (i + 1) / (n * 2), x = mid + (i % 2 ? -sw : sw); d += ` C${x} ${y + (ny - y) * .35} ${x} ${y + (ny - y) * .65} ${mid} ${ny}`; y = ny; }
  ink.setAttribute('d', d); ghost.setAttribute('d', d);
  len = ink.getTotalLength(); ink.style.strokeDasharray = len;
  ys = Array.from({ length: 121 }, (_, i) => ink.getPointAtLength(len * i / 120).y);
}
function walk() {
  if (!len) return;
  const target = innerHeight * .55 - wrap.getBoundingClientRect().top;
  let i = ys.findIndex(y => y >= target); if (i < 0) i = 120;
  const at = still.matches ? len : len * i / 120, pt = ink.getPointAtLength(at);
  ink.style.strokeDashoffset = len - at;
  walker.style.left = pt.x + 'px'; walker.style.top = pt.y + 'px';
}

/* 06 */
const notes = [
    ['Understand the problem', 'I like knowing <em class="mk">why</em> something works before I change how it works.', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-understand\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><g class=\"mag\"><g transform=\"rotate(-5 48 48)\"><path fill=\"#64c9b7\" d=\"M55 62l9-9 22 22q5 11-8 12z\"/><path d=\"M65 71l8-8\"/><circle cx=\"39\" cy=\"37\" r=\"28\" fill=\"#fff9e9\"/><circle cx=\"39\" cy=\"37\" r=\"22\" fill=\"#daf4ed\" stroke-width=\"2\"/><path d=\"M31 31c0-11 18-11 17 0 0 7-9 6-9 12\" stroke=\"#226c64\" stroke-width=\"5\"/><circle cx=\"39\" cy=\"51\" r=\"2.8\" fill=\"#226c64\" stroke=\"none\"/></g></g><path stroke=\"#f6bb38\" d=\"M73 21l5-7m-1 15 9-2\"/></svg>"],
  ['Design before implementing', 'A rough sketch is cheaper to throw away than a week of code.', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-design\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><g transform=\"rotate(-6 40 45)\"><path fill=\"#fff9e9\" d=\"M12 14h43l12 13v52H12z\"/><path fill=\"#f6bb38\" d=\"M55 14v14h12z\"/><path fill=\"#64c9b7\" d=\"M22 26h22v14H22z\"/><path stroke=\"#226c64\" d=\"M22 50h30M22 60h18\"/></g><g class=\"pen\"><g transform=\"rotate(29 66 54)\"><path fill=\"#f6bb38\" d=\"M59 20h15v53l-8 12-7-12z\"/><path d=\"M59 30h15v7H59zM59 73h15l-8 12z\" fill=\"#fff9e9\"/><path d=\"M64 44v22\" stroke=\"#ffedac\" stroke-width=\"2\"/></g></g></svg>"],
  ['Keep it simple', 'If I have to explain a clever solution three times, I probably need a simpler one.', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-simplify\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path class=\"knot\" pathLength=\"1\" d=\"M8 54C10 15 48 70 34 76S16 12 38 18 13 62 37 64C52 65 57 26 42 32S42 50 58 50\"/><circle cx=\"9\" cy=\"54\" r=\"5\" fill=\"#64c9b7\"/><path fill=\"#f6bb38\" d=\"M54 44h16l-1-10 19 16-19 16 1-10H54Z\"/></svg>"],
  ['Debug patiently', 'Getting it working is usually where the interesting part begins.', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-debug\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><g transform=\"rotate(11 48 48)\"><path d=\"M30 44L16 39l-2-7m14 24H11m20 12L17 76v6m49-38 14-5 2-7M68 56h17M65 68l14 8v6\"/><path class=\"feelers\" d=\"M41 25l-9-13m23 13 9-13\"/><circle cx=\"48\" cy=\"35\" r=\"15\" fill=\"#64c9b7\"/><path fill=\"#f6bb38\" d=\"M26 46Q26 35 36 35H60Q70 35 70 46V59C70 91 26 91 26 59Z\"/><path d=\"M48 36v45\"/><path stroke=\"#fff9e9\" d=\"M34 52v-5q0-4 4-4\"/></g></svg>"],
  ['Refine the details', '<s>Ship it, nobody will notice the spacing.</s> <span class="hand">I noticed.</span>', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-refine\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><g transform=\"rotate(-7 48 60)\"><rect x=\"8\" y=\"48\" width=\"80\" height=\"27\" rx=\"5\" fill=\"#f6bb38\"/><path d=\"M20 49v13m9-13v7m9-7v13m10-13v7m10-7v13m9-13v7m9-7v13\"/></g><path class=\"tick\" pathLength=\"1\" d=\"M27 27l13 12 26-25\" stroke-width=\"8\"/><path class=\"tick\" pathLength=\"1\" d=\"M27 27l13 12 26-25\" stroke=\"#64c9b7\" stroke-width=\"4\"/></svg>"],
  ['Build with intention', 'Every screen, service and policy rule should have a reason to exist.', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\" class=\"ic ic-intention\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"#24201d\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"42\" cy=\"54\" r=\"33\" fill=\"#64c9b7\"/><circle cx=\"42\" cy=\"54\" r=\"23\" fill=\"#fff9e9\"/><circle cx=\"42\" cy=\"54\" r=\"12\" fill=\"#f6bb38\"/><g class=\"dart\"><path d=\"M42 54L82 14\" stroke-width=\"5\"/><path fill=\"#f6bb38\" d=\"M63 33l1-12L78 7l1 11 11 1-14 14z\"/><path d=\"M65 32l14-14\"/></g></svg>"]
];
$('.pages').innerHTML = notes.map(([h, p, a]) => `<li tabindex="0">${a}<div><h3>${h}</h3><p>${p}</p></div></li>`).join('');

/* 07: stickers */
const drawer = $('#drawer'), tags = [];
$$('.slot').forEach((slot, g) => slot.dataset.s.split(',').forEach(name => {
  const t = document.createElement('button'); t.type = 'button'; t.className = 'tag' + ['', ' teal', ' gold'][g]; t.textContent = name;
  slot.appendChild(t); tags.push(t);
  let from = null, dx = 0, dy = 0;
  t.onpointerdown = e => { from = [e.clientX - dx, e.clientY - dy]; t.setPointerCapture(e.pointerId); t.style.zIndex = 5; };
  t.onpointermove = e => { if (!from) return; dx = e.clientX - from[0]; dy = e.clientY - from[1]; t.style.setProperty('--dx', dx + 'px'); t.style.setProperty('--dy', dy + 'px'); t.style.rotate = Math.max(-18, Math.min(18, e.movementX * 1.5)) + 'deg'; };
  t.onpointerup = t.onpointercancel = () => from = null;
  t.reset = () => { dx = dy = 0; t.style.setProperty('--dx', '0px'); t.style.setProperty('--dy', '0px'); t.style.rotate = ''; };
}));
$('.tidy').onclick = () => { tags.forEach(t => t.reset()); peek(); };
/* SAM behind the drawer: one format only, one blink, then rest on the still */
const PK = 'img/sam/drawer/', peeker = $('.peeker');
const apple = /apple/i.test(navigator.vendor);  /* WebKit plays VP9 without its transparency */
let pk = null, open = false, rest = 0;
function makePeeker() {
  if (pk) return;
  const webm = !still.matches && !apple && document.createElement('video').canPlayType('video/webm; codecs="vp9"');
  pk = document.createElement(webm ? 'video' : 'img'); pk.width = pk.height = 440;
  if (webm) {
    pk.muted = true; pk.playsInline = true; pk.preload = 'auto'; pk.poster = PK + 'still.webp'; pk.src = PK + 'peek.webm';
    pk.onerror = () => { const i = new Image(440, 440); i.src = PK + 'still.webp'; pk.replaceWith(i); pk = i; };
  } else { pk.alt = ''; pk.src = PK + 'still.webp'; }
  peeker.appendChild(pk);
}
function peek() {
  makePeeker(); peeker.classList.remove('up'); void peeker.offsetWidth; peeker.classList.add('up');
  if (still.matches) return;
  if (pk.tagName === 'VIDEO') { pk.currentTime = 0; pk.play().catch(() => {}); }
  else { clearTimeout(rest); pk.src = PK + 'peek.gif'; rest = setTimeout(() => pk.src = PK + 'still.webp', 1600); }
}
new IntersectionObserver(([e]) => { if (e.isIntersecting) makePeeker(); else { open = false; if (pk?.pause) pk.pause(); } }, { rootMargin: '200px' }).observe(drawer);
tags.forEach(t => t.addEventListener('pointerdown', () => peeker.classList.add('curious')));
addEventListener('pointerup', () => peeker.classList.remove('curious'));
function openDrawer(p) {
  if (still.matches) p = 1;
  if ((p > .06 || still.matches) !== open) { open = !open; if (open) peek(); }
  drawer.style.setProperty('--open', clamp(p * 2.5)); drawer.style.setProperty('--o', clamp((p - .5) * 3));
  const box = $('.box', drawer).getBoundingClientRect(), bx = box.left + box.width / 2, by = box.top + box.height / 2;
  tags.forEach((t, i) => {
    const k = clamp((p - .08 - i * .025) / .35), e = 1 - Math.pow(1 - k, 3);
    const home = t.parentElement.getBoundingClientRect();
    const hx = home.left + t.offsetLeft - t.parentElement.offsetLeft, hy = home.top + t.offsetTop - t.parentElement.offsetTop;
    t.style.transform = `translate(${(bx - hx - t.offsetWidth / 2) * (1 - e)}px,${(by - hy) * (1 - e)}px) rotate(${(i % 5 - 2) * 3 + (1 - e) * 90}deg) scale(${.5 + e * .5})`;
    t.style.opacity = k ? 1 : 0;
  });
}

/* 08: desk */
const deskReduce = matchMedia('(prefers-reduced-motion: reduce)');
function deskStill() { try { if (localStorage.getItem('sam-motion') === 'paused') return true; } catch {} return deskReduce.matches; }
function animateDesk(art,n){
const screen=art.querySelector('.boot-screen')
const frame=i=>screen.setAttribute('viewBox','39 '+(i*80)+' 162 80')
art.removeAttribute('data-active');art.getBoundingClientRect();art.dataset.active=String(n);frame(185)
let id=0
if(n===2&&!deskStill()){
let start,last=-1
function draw(t){if(start===undefined)start=t;const i=Math.min(208,Math.floor((t-start)*.03));if(last!==i)frame(i);last=i;if(i<208)id=requestAnimationFrame(draw);else frame(185)}
id=requestAnimationFrame(draw)
}
return ()=>cancelAnimationFrame(id)
}
function mountDesk(art, onPick, initial=1) {
  const items=Array.from(art.querySelectorAll('.sdItem')).sort((a,b)=>a.dataset.item-b.dataset.item)
  const names=['My laptop','My daily driver','The pen holder','My notebook','The coffee mug','The calendar']
  const controller=new AbortController()
  const options={signal:controller.signal}
  let stop=()=>{}, active=1
  function select(value){
    const n=Number(value)
    if(!Number.isInteger(n)||n<1||n>6||controller.signal.aborted)return
    stop()
    active=n
    items.forEach((el,i)=>{
      el.toggleAttribute('data-active',i+1===n)
      el.setAttribute('aria-pressed',String(i+1===n))
      el.setAttribute('tabindex',i+1===n?'0':'-1')
    })
    stop=animateDesk(art,n)
  }
  art.setAttribute('role','group')
  items.forEach((el,i)=>{
    el.setAttribute('role','button')
    el.setAttribute('aria-label',names[i])
    const pick=()=>{select(i+1);onPick?.(i+1)}
    el.addEventListener('click',pick,options)
    el.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();return}
      const d={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key]
      if(!d)return
      e.preventDefault()
      const j=(i+d+6)%6
      select(j+1)
      items[j].focus()
      onPick?.(j+1)
    },options)
  })
  select(initial)
  return {select,replay:()=>select(active),get active(){return active},destroy(){stop();controller.abort()}}
}

/* motion layer for the desk: nothing here shows while the drawing is at rest */
/* motion layer for the desk: nothing here shows while the drawing is at rest */
function deskMotion(art, still) {
  const NS = 'http://www.w3.org/2000/svg', q = s => art.querySelector(s), qa = s => [...art.querySelectorAll(s)];
  const OUT = 'cubic-bezier(.16,1,.3,1)', SWING = 'cubic-bezier(.45,0,.3,1)', PEN = 'cubic-bezier(.4,.1,.3,1)';
  const make = (tag, attrs, parent, before = null) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.insertBefore(e, before); return e; };
  const wrap = nodes => { const g = document.createElementNS(NS, 'g'); nodes[0].before(g); g.append(...nodes); return g; };
  const item = n => q(`.sdItem[data-item="${n}"]`);

  const wait = (el, frames, duration, delay = 0, more = {}) => run(el, frames, { duration, delay, ...more });
  const kids = n => [...item(n).children];
  const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
  const pins = n => { const pin = item(n).querySelector('.sdDot').parentNode, [x, y] = pin.getAttribute('transform').match(/[\d.]+/g); return { pin, x, y }; };
  const rings = [1, 2, 3, 4, 5, 6].map(n => { const { pin, x, y } = pins(n); return make('circle', { cx: x, cy: y, r: 18, class: 'mo-ring' }, item(n), pin); });
  const badges = [1, 2, 3, 4, 5, 6].map(n => wrap([pins(n).pin]));
  badges.forEach((g, i) => { const { x, y } = pins(i + 1); g.style.transformOrigin = `${x}px ${y}px`; });
  const group = (nodes, origin) => { const g = wrap(nodes); g.style.transformOrigin = origin; return g; };

  /* the things that can jump */
  const texts = qa('text'), cmd = texts.find(t => t.textContent.startsWith('$ ')), comp = texts.find(t => t.textContent.startsWith('compiling'));
  const command = cmd.textContent, bar = q('.progress'), caret = q('.caret');
  const done = make('text', { x: 272, y: 318, class: 'mo-done' }, caret.parentNode); done.textContent = '✓ build completed';
  const keys = [...item(1).querySelectorAll(':scope>rect[fill="#fff7e8"]')];
  const laptop = group(kids(1).slice(2, 54), '390px 455px');
  const sparks = group([kids(1)[1]], '207px 108px');

  const boot = q('.boot-screen'), body = boot.parentNode;
  const screen = { x: -39.4, y: -86.4, width: 78.8, height: 168.8, rx: 10.4 };
  make('rect', screen, make('clipPath', { id: 'mo-glass' }, q('defs')));
  const wake = make('rect', { ...screen, class: 'mo-wake' }, body);
  const glass = make('g', { 'clip-path': 'url(#mo-glass)' }, body);
  const shine = make('path', { d: 'M-22-100h26l-52 200h-26zM12-100h8l-52 200h-8z', class: 'mo-shine' }, glass);
  const floor = make('ellipse', { cx: 505, cy: 640, rx: 62, ry: 15, class: 'mo-floor' }, item(2), kids(2)[1]);
  const phone = group([body], '505px 605px');              /* the phone alone: its pointer line stays put */
  const buzz = [['M430 560q-16 14-17 36', 0], ['M416 548q-24 22-25 58', 1], ['M590 560q16 6 24 20', 0]].map(([d]) => make('path', { d, class: 'mo-buzz' }, item(2), kids(2)[0]));

  const pot = q('#sam-pot'), pencil = q('.samPotPencil');
  const tools = ['translate(643 350)', 'translate(657 350)', 'translate(673 342)'].map(t => group([pot.querySelector(`:scope>g[transform^="${t}"]`)], t.slice(10, -1).split(' ').map(v => v + 'px').join(' ')));
  const bowl = group([pot], '661px 385px');
  pencil.style.transformOrigin = '0 0';

  const penRoot = q('#samDesk g[transform^="translate(278 496)"]'), pen = group([penRoot], '278px 496px');
  const ink = q('.sd-ink'), stroke = q('.sketch path');
  const nodes = [...ink.parentNode.querySelectorAll('ellipse[rx="6"],circle[r="4"]')];
  const book = group([kids(4)[1], kids(4)[2], kids(4)[3], kids(4)[4]], '165px 640px');

  const steam = qa('.sdSteam path'), code = q('.steamCode');
  const mug = group(kids(5).slice(6, 14), '690px 535px');
  const bits = [['{ }', 735, 396], [';', 628, 440], ['#', 752, 428]].map(([t, x, y]) => { const e = make('text', { x, y, class: 'mo-bit' }, item(5), mug.nextSibling); e.textContent = t; return e; });
  const marker = group([q('#samDesk g[transform^="translate(759 544)"]')], '725px 600px');

  const sheet = group(kids(6).filter(e => !e.matches('.halo,.mo-ring,g:has(.sdDot)') && !(e.getAttribute('d') || '').startsWith('M745 106')), '611px 68px');

  const movers = [laptop, sparks, phone, pencil, bowl, ...tools, pen, book, mug, marker, sheet, ...badges];
  const bits0 = make('g', { class: 'mo-fx' }, art);
  let live = [], timers = [];
  const run = (el, frames, o) => { const a = el.animate(frames, o); live.push(a); return a; };
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));

  /* squash, leap, land, settle */
  const hop = (el, height, delay = 0, duration = 760, tilt = 0) => run(el, [
    { transform: 'none' }, { transform: 'scale(1.09,.88)', offset: .14 },
    { transform: `translateY(${-height}px) rotate(${tilt}deg) scale(.93,1.09)`, offset: .4 },
    { transform: `translateY(${-height * 1.04}px) rotate(${-tilt * .4}deg) scale(1,1)`, offset: .5 },
    { transform: 'scale(1.12,.86)', offset: .68 }, { transform: `translateY(${-height * .16}px) scale(.97,1.04)`, offset: .8 },
    { transform: 'scale(1.03,.97)', offset: .9 }, { transform: 'none' }
  ], { duration, delay, easing: 'ease-in-out' });
  const pop = (el, delay = 0, duration = 420) => run(el, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1.35)', opacity: 1, offset: .6 }, { transform: 'scale(.9)', offset: .8 }, { transform: 'scale(1)', opacity: 1 }], { duration, delay, easing: 'ease-out', fill: 'backwards' });
  const bump = el => run(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.35)', offset: .4 }, { transform: 'scale(.92)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
  /* confetti, stars and drops: thrown, pulled down by gravity, then removed */
  const SHAPES = { bit: 'M-4-3h8v6h-8z', star: 'M0-9Q1.5-1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5-9 0Q-1.5-1.5 0-9z', drop: 'M0-6C4 0 5 2 5 4a5 5 0 0 1-10 0c0-2 1-4 5-10z', dot: 'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0' };
  const PAINT = ['#ffc442', '#4fd3c4', '#ff8a5c', '#1f6c68', '#fff4dc'];
  function burst(x, y, { n = 12, shape = 'bit', spread = 80, lift = 70, delay = 0, colors = PAINT, angle = [0, 6.283] } = {}) {
    later(delay, () => {
      for (let i = 0; i < n; i++) {
        const at = make('g', { transform: `translate(${x} ${y})` }, bits0);
        const p = make('path', { d: SHAPES[shape], fill: colors[i % colors.length], stroke: '#251f1c', 'stroke-width': shape === 'bit' ? 1 : 1.4 }, at);
        const a = angle[0] + (angle[1] - angle[0]) * ((i + .5) / n), r = spread * (.6 + ((i * 37) % 10) / 22);
        const dx = Math.cos(a) * r, dy = Math.sin(a) * r * .7 - lift, spin = (i % 2 ? 1 : -1) * (160 + i * 23 % 200);
        const anim = run(p, [
          { transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: `translate(${dx * .65}px,${dy}px) rotate(${spin * .5}deg) scale(1.6)`, opacity: 1, offset: .42, easing: 'cubic-bezier(.5,0,.9,.6)' },
          { transform: `translate(${dx}px,${dy + 75}px) rotate(${spin}deg) scale(.9)`, opacity: 0 }
        ], { duration: 900 + i % 4 * 90, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' });
        anim.finished.then(() => at.remove()).catch(() => {});
      }
    });
  }
  const draw = (el, duration, delay = 0, easing = 'linear') => {
    const l = el.getTotalLength(), dash = `${l} ${l + 8}`;
    run(el, [{ strokeDasharray: dash, strokeDashoffset: l, opacity: 0 }, { opacity: 1, offset: .03 }, { strokeDasharray: dash, strokeDashoffset: 0, opacity: 1 }], { duration, delay, easing, fill: 'backwards' });
  };
  /* keyframes that walk the pen tip along a drawn line */
  const trace = (path, from, to, total) => {
    const l = path.getTotalLength(), out = [];
    for (let i = 0; i <= 24; i++) { const p = path.getPointAtLength(l * i / 24); out.push({ transform: `translate(${p.x - 278}px,${p.y - 496}px) rotate(${i % 2 ? -7 : 3}deg)`, offset: (from + (to - from) * i / 24) / total }); }
    return out;
  };

  /* interrupting: whatever is mid-move eases home from where it is */
  function stop() {
    timers.forEach(clearTimeout); timers = [];
    const pose = movers.map(el => getComputedStyle(el).transform);
    live.forEach(a => a.cancel()); live = [];
    bits0.textContent = ''; cmd.textContent = command;
    if (!still()) movers.forEach((el, i) => { if (pose[i] !== 'none') run(el, [{ transform: pose[i] }, { transform: 'none' }], { duration: 200, easing: OUT }); });
  }

  const scenes = {
    1() {
      hop(laptop, 30, 0, 700, -2);
      run(sparks, [{ transform: 'scale(1)' }, { transform: 'scale(1.6) rotate(-14deg)', offset: .3 }, { transform: 'scale(.85)', offset: .65 }, { transform: 'scale(1)' }], { duration: 600, delay: 260 });
      const jitter = [62, 88, 55, 118, 52, 76, 140, 60, 66, 96, 54, 82, 50, 108, 70, 58];
      cmd.textContent = '$ ';
      let caretAt = run(caret, [{ opacity: 1 }], 1);
      const follow = () => { caretAt.cancel(); caretAt = run(caret, [{ transform: `translate(${cmd.getComputedTextLength() + 1}px,-77px)` }], { duration: 1, fill: 'forwards' }); };
      follow();
      let t = 620;
      [...command.slice(2)].forEach((c, i) => later(t += jitter[i % jitter.length], () => {
        cmd.textContent += c; follow();
        run(keys[(i * 7 + 3) % keys.length], [{ fill: '#ffc442', transform: 'translateY(3px)' }, { fill: '#fff7e8', transform: 'none' }], 240);
      }));
      t += 260;
      const later0 = { fill: 'backwards' };
      wait(comp, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 300, t, { easing: BOUNCE, ...later0 });
      wait(bar, [[0, 0], [.3, .2], [.33, .34], [.62, .55], [.66, .66], [.96, .86], [1, 1]].map(([x, offset]) => ({ transform: `scaleX(${x})`, offset, easing: 'cubic-bezier(.45,0,.3,1)' })), 2200, t, later0);
      keys.forEach((k, i) => wait(k, [{ fill: '#fff7e8' }, { fill: '#4fd3c4', offset: .5 }, { fill: '#fff7e8' }], 420, t + 2200 + (k.x.baseVal.value - 217) * 1.6));
      later(t, () => { caretAt.cancel(); run(caret, [{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0, offset: .5 }, { opacity: 0 }], { duration: 900, iterations: Infinity }); });
      hop(laptop, 20, t + 2250, 620, 2);
      burst(390, 190, { n: 22, spread: 190, lift: 80, delay: t + 2450 });
      wait(done, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.15)', offset: .08 }, { opacity: 1, transform: 'scale(1)', offset: .13 }, { opacity: 1, offset: .88 }, { opacity: 0 }], 3200, t + 2350);
    },
    2() {
      const up = (y, r, offset) => ({ transform: `translate(0,${y}px) rotate(${r}deg)`, offset });
      run(phone, [{ transform: 'scale(1)' }, { transform: 'scale(1.08,.9)', offset: .03 }, up(-52, -11, .09), up(-38, 6, .13), up(-44, -5, .17), up(-41, 3, .21),
        up(-44, 0, .25), up(-36, -1.5, .45), up(-46, 1.5, .65), up(-40, 0, .86), { transform: 'scale(1.12,.86)', offset: .92 }, up(-9, 0, .96), { transform: 'none' }], { duration: 7600, easing: 'ease-in-out' });
      run(floor, [{ opacity: 0, transform: 'scale(1)' }, { opacity: .3, transform: 'scale(.75)', offset: .1 }, { opacity: .3, transform: 'scale(.75)', offset: .86 }, { opacity: 0, transform: 'scale(1.1)' }], 7600);
      buzz.forEach((p, i) => wait(p, [{ opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .55 }, { opacity: 1, offset: .75 }, { opacity: 0 }], 800, 500 + i * 90));
      run(wake, [{ opacity: 0 }, { opacity: .28, offset: .25 }, { opacity: 0 }], 700);
      [700, 6900].forEach(d => wait(shine, [{ transform: 'translateX(-75px)', opacity: 0 }, { opacity: .2, offset: .35 }, { opacity: .2, offset: .65 }, { transform: 'translateX(120px)', opacity: 0 }], 850, d));
      burst(505, 560, { n: 10, shape: 'star', spread: 110, lift: 50, delay: 6300 });
    },
    3() {
      hop(bowl, 24, 0, 800, 4);
      run(pencil, [{ transform: 'none' }, { transform: 'translateY(8px)', offset: .12 }, { transform: 'translateY(-30px) rotate(16deg)', offset: .36 }, { transform: 'translateY(-34px) rotate(-12deg)', offset: .52 }, { transform: 'translateY(4px) rotate(7deg)', offset: .72 }, { transform: 'translateY(-4px) rotate(-3deg)', offset: .86 }, { transform: 'none' }], { duration: 1300, delay: 90, easing: 'ease-in-out' });
      tools.forEach((g, i) => run(g, [{ transform: 'none' }, { transform: `translateY(6px)`, offset: .12 }, { transform: `translateY(${-20 + i * 3}px) rotate(${[-14, 11, -9][i]}deg)`, offset: .4 }, { transform: `translateY(3px) rotate(${[8, -7, 6][i]}deg)`, offset: .66 }, { transform: `translateY(-3px) rotate(${[-4, 3, -3][i]}deg)`, offset: .83 }, { transform: 'none' }], { duration: 1150, delay: 190 + i * 110, easing: 'ease-in-out' }));
      burst(661, 285, { n: 9, shape: 'star', spread: 85, lift: 35, delay: 420, angle: [3.4, 6] });
      bump(badges[2]);
    },
    4() {
      const T = 3000, P = (x, y, r, at) => ({ transform: `translate(${x}px,${y}px) rotate(${r}deg)`, offset: at / T });
      hop(book, 14, 0, 560, -3);
      run(pen, [P(0, 0, 0, 0), P(-30, 10, -24, 200), ...trace(ink, 450, 1500, T), P(-50, 110, 14, 1650), ...trace(stroke, 1750, 2300, T),
        P(20, 60, -200, 2620), P(0, -14, -360, 2840), { transform: 'rotate(-360deg)', offset: 1 }], { duration: T, easing: 'linear' });
      draw(ink, 1050, 450); draw(stroke, 550, 1750);
      nodes.forEach(n => { n.style.transformBox = 'fill-box'; n.style.transformOrigin = 'center'; const y = n.getAttribute('cy'); pop(n, y === '546' ? 380 : y === '587' ? 1010 : y === '616' ? 1210 : 1500); });
      burst(252, 600, { n: 8, shape: 'star', spread: 75, lift: 45, delay: 2350 });
      hop(book, 10, 2300, 500, 2);
    },
    5() {
      hop(mug, 22, 0, 820, 9);
      burst(690, 428, { n: 9, shape: 'drop', spread: 52, lift: 30, delay: 260, colors: ['#8a5a3c', '#b47a4f', '#5b3929'], angle: [3.5, 5.9] });
      steam.forEach((p, i) => wait(p, [
        { transform: 'none' }, { transform: 'skewX(-13deg) scale(1.1,1.4)', offset: .3 }, { transform: 'skewX(9deg) scale(.92,1.15)', offset: .55 }, { transform: 'skewX(14deg) scale(1.05,1.32)', offset: .78 }, { transform: 'none' }
      ], [1500, 1850, 1650][i], 500 + i * 160, { iterations: Infinity, easing: 'ease-in-out' }));
      [code, ...bits].forEach((el, i) => {
        el.style.transformBox = 'fill-box'; el.style.transformOrigin = 'center';
        const side = [-1, 1, -1, 1][i];
        wait(el, [{ opacity: 0, transform: 'translate(0,16px) scale(.2)' }, { opacity: 1, transform: `translate(${side * 7}px,-2px) scale(1.3) rotate(${side * 14}deg)`, offset: .24 }, { opacity: 1, transform: `translate(${side * 2}px,-9px) scale(1) rotate(${-side * 8}deg)`, offset: .6 }, { opacity: 0, transform: `translate(${side * 12}px,-30px) scale(.8) rotate(${side * 18}deg)` }], 2400, 420 + i * 560, { iterations: Infinity, easing: 'ease-in-out', fill: 'backwards' });
      });
      hop(marker, 9, 640, 500, -8);
    },
    6() {
      run(sheet, [[0, 0], [-7, .12], [6, .28], [-4.4, .44], [3, .6], [-1.8, .74], [.8, .88], [0, 1]].map(([r, offset]) => ({ transform: `rotate(${r}deg)`, offset, easing: 'cubic-bezier(.45,0,.55,1)' })), 2100);
      const [loop, tick] = qa('.plan path');
      draw(loop, 520, 260, 'ease-in-out');
      draw(tick, 260, 1150, 'cubic-bezier(.6,0,.2,1)');
      burst(597, 175, { n: 14, spread: 100, lift: 55, delay: 1390 });
      burst(597, 175, { n: 6, shape: 'star', spread: 70, lift: 30, delay: 1450 });
    }
  };

  return {
    play(n) {
      stop();
      if (still()) return;
      run(rings[n - 1], [{ opacity: .9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(2.3)' }], { duration: 560, easing: OUT });
      if (n !== 3) bump(badges[n - 1]);
      scenes[n]();
    },
    stop
  };
}

const things = [
  { n: 'My laptop', t: 'openSUSE Tumbleweed. Somewhere between compiling Android and figuring out why it didn\u2019t compile.', ic: '<path d="M6 5h12v9H6zM3 18h18M9 8l2 2-2 2"/>' },
  { n: 'My daily driver', t: 'Nothing Phone (3a). My daily driver, test device and occasional victim of experimental builds.', ic: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M9.5 7h5"/>' },
  { n: 'The pen holder', t: 'For when explaining something to myself requires a diagram.', ic: '<path d="M6 12h12l-1.5 8h-9zM9 12L8 4M13 12V6l2-2 2 2v6"/>' },
  { n: 'My notebook', t: 'Half-finished ideas, architecture sketches and things I promised myself I\u2019d remember.', ic: '<path d="M7 4h11v16H7zM5 8h4M5 12h4M5 16h4M11 9h4"/>' },
  { n: 'The coffee mug', t: 'The only dependency I haven\u2019t managed to remove.', ic: '<path d="M5 10h11v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM16 12h2a2.5 2.5 0 0 1 0 5h-2M8 7c-1-1 1-2 0-3M12 7c-1-1 1-2 0-3"/>' },
  { n: 'The calendar', t: 'College, deadlines, ROM builds and whatever project I\u2019ve decided to start this week.', ic: '<path d="M5 6h14v14H5zM5 10h14M9 4v4M15 4v4M9 15l2 2 4-4"/>' }
];
const list = $('.desk-list'), two = i => String(i + 1).padStart(2, '0');
things.forEach((o, i) => {
  list.insertAdjacentHTML('beforeend', `<li><button type="button" data-i="${i}"><span class="mono">${two(i)}</span><svg viewBox="0 0 24 24" aria-hidden="true">${o.ic}</svg><b>${o.n}</b></button></li>`);
  $('.dk-story').insertAdjacentHTML('beforeend', `<div data-i="${i}"><h3>${o.n}</h3><p>${o.t}</p></div>`);
});
function updatePanel(n, say = true) {
  const i = n - 1;
  $('#dn').textContent = `${two(i)} / ${two(things.length - 1)}`;
  $$('button', list).forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $$('.dk-story>div').forEach(d => d.classList.toggle('on', +d.dataset.i === i));
  if (say) $('.sr-live').textContent = `${things[i].n}. ${things[i].t}`;
}
const deskSvg = $('#samDesk'), deskFx = deskMotion(deskSvg, deskStill);
const desk = mountDesk(deskSvg, n => { updatePanel(n); deskFx.play(n); }, 1);
updatePanel(1, false);
function choose(n) { updatePanel(n); desk.select(n); deskFx.play(n); }
$$('button', list).forEach(b => {
  const n = +b.dataset.i + 1, hl = on => deskSvg.querySelector(`.sdItem[data-item="${n}"]`).classList.toggle('hl', on);
  b.addEventListener('click', () => choose(n));
  ['pointerenter', 'focus'].forEach(e => b.addEventListener(e, () => hl(true)));
  ['pointerleave', 'blur'].forEach(e => b.addEventListener(e, () => hl(false)));
});
list.addEventListener('keydown', e => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key], b = e.target.closest('button');
  if (!step || !b) return;
  e.preventDefault();
  const i = (+b.dataset.i + step + things.length) % things.length;
  choose(i + 1); $$('button', list)[i].focus();
});
const replay = () => { desk.replay(); deskFx.play(desk.active); };
new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { replay(); ob.disconnect(); } }, { threshold: .45 }).observe(deskSvg);
document.addEventListener('click', e => { if (e.target.closest('.m-toggle')) setTimeout(replay); });
deskReduce.addEventListener('change', replay);

/* 09 */
$('.now .pins').innerHTML = [
  ['Building', 'AsteroidsParts', 'Glyph interface and Assist key. Calls, notifications and the music visualizer still need more testing.', -2],
  ['Learning', 'Java', 'Strengthening fundamentals, one small finished thing at a time.', 1.5],
  ['Exploring', 'Android platform internals', 'Where the framework, vendor code and SELinux policy meet.', -1],
  ['Experimenting', 'Systems programming', 'Linux, C++ and Rust: close enough to the machine to see what it is doing.', 2]
].map(([v, w, n, r]) => `<article class="note-card" style="--r:${r}deg"><span class="hand">${v}</span><h3>${w}</h3><p>${n}</p></article>`).join('');

/* phone with Glyph lights */
const phone = () => `<button type="button" class="gphone" aria-label="Nothing Phone (3a): play the Glyph lights">${PHONE3A()}</button>`;
$('.w-ast .w-art').insertAdjacentHTML('afterbegin', phone());
const lights = (el, n) => $$('[data-strip]', el).forEach((l, i) => l.classList.toggle('on', i < n));
function play(el) { clearTimeout(el.t); lights(el, 0); [1, 2, 3].forEach(n => setTimeout(() => lights(el, n), n * 260)); el.t = setTimeout(() => lights(el, el.base || 0), 2800); }
document.addEventListener('click', e => { const p = e.target.closest('.gphone'); if (p) play(p); });

/* project pages */
const list_ = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const sec = (h, body) => `<section><h2>${h}</h2>${body}</section>`;
const P = x => `<p>${x}</p>`;
const steps = [
  ['Your finger', 'You tap a toggle, or the phone starts charging, ringing or gets a notification.', 0],
  ['A Settings page', 'A settings page or a monitor asks for an animation.', 0],
  ['Glyph controller', 'The controller decides which animation plays.', 1],
  ['GlyphEngine', 'A separate app, and the only one that writes to the lights. They talk over private AIDL.', 1],
  ['Kernel lease', 'One owner at a time. The lights reset when that owner closes it.', 2],
  ['Light', 'The AW20036 LED driver lights the 36 channels.', 3]
];
const gh = (u, t) => `<a class="link" href="https://github.com/sameer745288/${u}" target="_blank" rel="noopener">${t} ↗</a>`;
const projects = {
  asteroids: {
    tone: 'dark', kicker: 'engineering journal · Android, AOSP / LineageOS', title: 'AsteroidsParts and LineageOS 24', sub: 'An Android 17 build for real hardware: the Nothing Phone (3a), codename asteroids.', art: () => phone() + '<span class="hand">press the phone</span>',
    press: true, rom: true,
    body: () => sec('Overview', P('An Android 17 device bring-up and integration project. The goal is a usable custom system that keeps the parts of the device that matter: camera integration, Glyph features and essential hardware behavior.'))
      + sec('The problem', P('The Phone (3a) has Glyph lights and an Assist key that LineageOS doesn’t drive on its own.'))
      + sec('My contribution', list_(['Android device configuration and build integration', 'Kernel and vendor components for the Snapdragon platform', 'SELinux policy work and troubleshooting services', 'AsteroidsParts, my Kotlin app that adds Glyph interface and Assist key pages to Settings']))
      + sec('Design decisions', list_(['One writer: only GlyphEngine touches the lights', 'GlyphEngine is its own app, so nothing depends on Nothing’s Glyph apps', 'A kernel lease enforces the single owner']))
      + sec('Engineering challenges', P('The hard parts live at the boundaries between kernel, vendor, framework, policies and hardware services.'))
      + sec('Architecture', `<div class="flow"><span>Settings pages and monitors</span><b>→</b><span>Glyph controller</span><b>→</b><span>GlyphEngine (private AIDL)</span><b>→</b><span>Kernel lease</span><b>→</b><span>AW20036 driver</span></div>`)
      + sec('Where it stands', list_(['<b>Working on the phone:</b> settings pages, GlyphEngine and physical lights, Flip to Glyph, charging, Assist key, camera light and countdown', '<b>Tested in development builds with one SIM:</b> cellular calls, contacts and ringtones', '<b>Needs more testing:</b> dual SIM and calling apps, notifications, progress, volume and music visualizer']))
      + sec('Lessons learned', P('Getting a build to compile is only the start. I write down changes and the reasons behind them so the next build is easier to understand.'))
      + sec('Source and releases', `<p class="warn">Flashing erases data and needs an unlocked bootloader. Use only files from the official release page, and read the flashing guide first. <a href="#roms">Open the ROM release center →</a></p><p style="margin-top:1rem">${gh('AsteroidsParts', 'AsteroidsParts source')} &nbsp; ${gh('Lineage_Enhanced', 'LineageOS Enhanced')}</p>`)
  },
  college: {
    tone: 'sky', kicker: 'web · React, Tailwind CSS', title: 'College Website Redesign', sub: 'A thoughtful redesign of an outdated college website.', art: () => '<img src="img/college.webp" alt="Illustration of the redesigned college website"><span class="hand">illustration, not a screenshot</span>',
    body: () => sec('Overview', P('A frontend redesign built with React, Tailwind CSS, Vite and Motion, with clearer information architecture, mobile responsiveness and careful interactions.'))
      + sec('The problem', P('My college’s website felt dated and was awkward to browse.'))
      + sec('Design decisions', P('Structure first, effects second: clear navigation, consistent spacing, and layouts that adapt from phones to desktops.'))
      + sec('Stack', list_(['React for reusable interface components', 'Tailwind CSS for styling and responsive layouts', 'Vite for the development workflow', 'Motion for transitions']))
  },
  printverse: {
    tone: 'gold', kicker: 'web · HTML, CSS, JavaScript', title: 'Printverse.in', sub: 'A storefront landing page concept for 3D printing.', art: () => '<img src="img/printverse.webp" alt="Illustration of the Printverse storefront"><span class="hand">illustration, not a screenshot</span>',
    body: () => sec('Overview', P('A product-focused landing page concept introducing a 3D-printing store.'))
      + sec('The problem', P('A 3D-printing store needs to show what it sells, quickly.'))
      + sec('Design decisions', list_(['Straightforward navigation', 'Clear product presentation', 'Purposeful spacing and emphasis', 'A responsive layout in plain HTML, CSS and JavaScript']))
      + sec('The challenge', P('Clear hierarchy with very little content.'))
  }
};
Object.assign(projects, W.details);
const order = W.items.map(x => x.key), home = $('#home'), pv = $('#project'), ws = $('#workshop');
const inbox = $('#inbox'), lost = $('#lost'), learning = $('#learning');
function setDrop(open) { $('.drop').classList.toggle('open', open); $('.drop-btn').setAttribute('aria-expanded', open); }
function closeMenu() { $('.top').classList.remove('open'); $('.menu').setAttribute('aria-expanded', false); setDrop(false); }
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if ($('.drop').classList.contains('open')) $('.drop-btn').focus(); closeMenu(); });
/* Projects menu: hover with a mouse, click or keys everywhere */
(() => {
  const drop = $('.drop'); let t = 0, opened = 0;
  drop.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(t); if (!drop.classList.contains('open')) { opened = Date.now(); setDrop(true); } });
  drop.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') t = setTimeout(() => setDrop(false), 220); });
  drop.addEventListener('focusout', e => { if (!drop.contains(e.relatedTarget)) t = setTimeout(() => setDrop(false), 120); });
  drop.addEventListener('focusin', () => clearTimeout(t));
  $('.drop-btn').addEventListener('click', () => setDrop(Date.now() - opened < 500 || !drop.classList.contains('open')));
  document.addEventListener('pointerdown', e => { if (!drop.contains(e.target)) setDrop(false); });
})();
/* the logo says hello when poked */
$('.brand').addEventListener('click', () => {
  const b = $('.brand'), wait = current && !still.matches ? 950 : 0;   /* let the page wipe pass first */
  clearTimeout(b.poked); b.classList.remove('poke');
  b.poked = setTimeout(() => {
    void b.offsetWidth; b.classList.add('poke');
    b.poked = setTimeout(() => b.classList.remove('poke'), 1100);
  }, wait);
});
/* rail: chapters of whichever room has them */
let chapters = [], railFor = null;
function buildRail(room) {
  if (room === railFor) return; railFor = room;
  chapters = room === 'contact' ? $$('#inbox [data-ch]') : $$('#home [data-ch]');
  $('.rail ol').innerHTML = chapters.map((s, i) => `<li style="top:${i / (chapters.length - 1) * 100}%"><button ${room === 'contact' ? 'data-jump' : 'data-go'}="${s.id}" aria-label="${s.dataset.ch}"></button></li>`).join('');
}
function moveRail() {
  if (!chapters.length) buildRail('');
  const vh = innerHeight; let i = 0; chapters.forEach((s, k) => { if (s.getBoundingClientRect().top < vh * .5) i = k; });
  const r = chapters[i].getBoundingClientRect(), inside = clamp((vh * .5 - r.top) / r.height);
  const atEnd = scrollY >= document.documentElement.scrollHeight - vh - 2;
  const at = atEnd ? 1 : scrollY <= 2 ? 0 : clamp((i + inside) / (chapters.length - 1));
  const head = $('.rail-head');
  if (head.dataset.ch !== undefined && head.dataset.ch !== String(i)) { head.classList.remove('pop'); void head.offsetWidth; head.classList.add('pop'); }
  head.dataset.ch = i;
  head.setAttribute('aria-valuenow', Math.round(at * 100)); head.setAttribute('aria-valuetext', chapters[i].dataset.ch);
  if (!holding) placeHead(at);
}
/* hold the face and drag to run through the page */
let holding = false;
function placeHead(at) { $('.rail-head').style.top = at * 100 + '%'; $('.rail-fill').style.height = at * 100 + '%'; }
function scrubTo(at) {
  const last = chapters.length - 1, i = Math.min(Math.floor(at * last), last), r = chapters[i].getBoundingClientRect();
  const max = document.documentElement.scrollHeight - innerHeight;
  const y = at <= 0 ? 0 : at >= 1 ? max : r.top + scrollY + (at * last - i) * r.height - innerHeight * .5;
  scrollTo({ top: Math.max(0, Math.min(max, y)), behavior: 'instant' });
}
(() => {
  const rail = $('.rail'), head = $('.rail-head');
  Object.entries({ role: 'slider', tabindex: '0', 'aria-label': 'Scroll through the page', 'aria-orientation': 'vertical', 'aria-valuemin': '0', 'aria-valuemax': '100' }).forEach(([k, v]) => head.setAttribute(k, v));
  let grab = 0;
  const follow = e => { const r = rail.getBoundingClientRect(), at = clamp((e.clientY - grab - r.top) / r.height); placeHead(at); scrubTo(at); };
  rail.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('li')) return;                 /* the chapter ticks keep their own click */
    e.preventDefault(); holding = true; rail.classList.add('holding'); rail.setPointerCapture(e.pointerId);
    const h = head.getBoundingClientRect();
    grab = head.contains(e.target) ? e.clientY - (h.top + h.height / 2) : 0;   /* no jump when the face itself is picked up */
    follow(e);
  });
  rail.addEventListener('pointermove', e => { if (holding) follow(e); });
  const drop = () => { if (!holding) return; holding = false; rail.classList.remove('holding'); moveRail(); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => rail.addEventListener(t, drop));
  head.addEventListener('keydown', e => {
    const step = { ArrowDown: .2, ArrowUp: -.2, PageDown: .9, PageUp: -.9 }[e.key];
    if (step) scrollBy({ top: innerHeight * step, behavior: 'instant' });
    else if (e.key === 'Home' || e.key === 'End') scrubTo(e.key === 'Home' ? 0 : 1);
    else return;
    e.preventDefault(); e.stopPropagation();
  });
})();
const views = { '': home, projects: ws, contact: inbox, learning, lost }, pos = {};
let current = '', from = '', shown = null;
history.scrollRestoration = 'manual';
const known = h => !h ? '' : h === 'projects' || h === 'roms' || h === 'contact' || h === 'learning' || projects[h] ? h : 'lost';
const related = { asteroids: ['lineage-enhanced', 'device-trees'], 'lineage-enhanced': ['asteroids', 'nothing-camera'], 'nothing-camera': ['lineage-enhanced', 'device-trees'], 'device-trees': ['lineage-enhanced', 'asteroids'], college: ['printverse'], printverse: ['college'], 'flash-tool': ['device-trees'] };
const nameOf = k => W.items.find(x => x.key === k).name;
function render(key) {
  if (key === 'roms') { pv.innerHTML = W.roms; return; }
  const p = projects[key], i = order.indexOf(key), prev = order[(i + order.length - 1) % order.length], next = order[(i + 1) % order.length];
  const press = p.press ? `<div class="press" id="press"><div class="intro"><span class="hand">how one feature travels through the system</span><h2>One press, all the way down<b>.</b></h2></div><div class="ph">${phone()}<span class="hand">the lights fill as you scroll</span></div><ol>${steps.map(([h, t], n) => `<li><span class="mono">${n + 1} / ${steps.length}</span><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol></div>` : '';
  const back = '<a class="link" href="#projects">← Back to the workshop</a>' + (from === 'projects' ? '' : ' &nbsp; <a class="link" href="#" data-nav="home">The story</a>');
  const rel = (related[key] || []).map(k => `<a class="rel" href="#${k}"><strong>${nameOf(k)}</strong><span>${W.items.find(x => x.key === k).desc}</span></a>`).join('');
  const step = (k, dir) => `<a class="step ${dir}" href="#${k}"><span class="step-art" aria-hidden="true">${W.drawing(k)}</span><span><span class="hand">${dir === 'prev' ? '← previous' : 'next →'}</span><strong>${nameOf(k)}</strong></span></a>`;
  const local = [p.journal ? '<button class="link" data-jump="journal">Project journal ↓</button>' : '', p.rom ? '<a class="link" href="#roms">ROM release center →</a>' : ''].join('');
  pv.innerHTML = `<div class="p-hero ${p.tone}"><div>${back}<p class="hand" style="margin-top:2rem">${p.kicker}</p><h1>${p.title}</h1><p>${p.sub}</p><div class="p-local">${local}</div></div><div class="w-art">${p.art()}</div></div>${press}<div class="p-body">${p.body()}${rel ? `<section><h2>Related</h2><div class="rels">${rel}</div></section>` : ''}</div><nav class="steps" aria-label="More projects">${step(prev, 'prev')}<a class="link all" href="#projects">All projects</a>${step(next, 'next')}</nav>`;
}
function route(first) {
  const key = known(location.hash.slice(1));
  if (!first && key === shown) return;
  const swap = () => {
    const now = known(location.hash.slice(1));
    from = current; current = shown = now;
    Object.entries(views).forEach(([k, el]) => el.hidden = k !== now); pv.hidden = !!views[now];
    $('.rail').style.display = now === '' || now === 'contact' ? '' : 'none';
    buildRail(now);
    const here = now === 'contact' || now === 'learning' ? now : now && now !== 'lost' ? 'projects' : '';
    $$('.top nav [data-nav]').forEach(n => n.toggleAttribute('aria-current', n.dataset.nav === here));
    closeMenu();
    if (!views[now]) render(now); else if (!now) drawThread();
    scrollTo({ top: views[now] ? pos[now] || 0 : 0, behavior: 'instant' });
    tick();
  };
  if (still.matches || first) return swap();
  shown = key;
  const w = $('.wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); setTimeout(swap, 430);
}
addEventListener('hashchange', () => route());
addEventListener('popstate', () => route());
/* remember where each room was left */
addEventListener('scroll', () => { if (views[current] && known(location.hash.slice(1)) === current && (current || location.hash.length < 2)) pos[current] = scrollY; }, { passive: true });
const goHash = h => { history.pushState(null, '', h ? '#' + h : '#'); route(); };
document.addEventListener('click', e => {
  if (e.target.closest('.menu')) { const open = $('.top').classList.toggle('open'); $('.menu').setAttribute('aria-expanded', open); return; }
  if (e.target.closest('.top nav a, .top nav button:not(.drop-btn), .brand')) closeMenu();
  if (e.target.closest('[data-resume]')) {
    e.preventDefault();
    const away = current !== 'contact'; if (away) goHash('contact');
    setTimeout(() => $('#in-resume').scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' }), away ? 500 : 0);
    return;
  }
  if (e.target.closest('[data-story]')) { e.preventDefault(); pos[''] = 0; goHash(''); return; }
  const jump = e.target.closest('[data-jump]');
  if (jump) { document.getElementById(jump.dataset.jump).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); return; }
  const nav = e.target.closest('[data-nav="home"]');
  if (nav) { e.preventDefault(); goHash(''); return; }
  const go = e.target.closest('[data-go]'); if (!go) return;
  e.preventDefault();
  const away = current !== '';
  if (away) { pos[''] = 0; goHash(''); }
  setTimeout(() => { const s = document.getElementById(go.dataset.go); scrollTo({ top: go.dataset.go === 'meet' ? 0 : s.offsetTop, behavior: still.matches ? 'auto' : 'smooth' }); }, away ? 500 : 0);
});


/* the scroll engine: reads native scroll, never changes it */
const prog = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
let mqx = 0;
function tick() {
  const vh = innerHeight;
  if (current) {
    if (current === 'contact') moveRail();
    if (views[current] || current === 'roms') return;
    const press = $('#press');
    if (press) {
      const items = $$('li', press);
      let at = -1; items.forEach((li, i) => { if (li.getBoundingClientRect().top < vh * (narrow.matches ? .8 : .6)) at = i; });
      items.forEach((li, i) => li.classList.toggle('on', still.matches || i === at));
      const ph = $('.gphone', press); ph.base = at < 0 ? 0 : steps[at][2]; lights(ph, ph.base);
    }
    return;
  }
  moveRail();

  if (!still.matches) {
    mq.style.transform = `translateX(${-((mqx + scrollY * .35) % (mq.scrollWidth / 6))}px)`;
  }

  const pd = still.matches ? 1 : prog($('#do'));
  stack.style.setProperty('--e', clamp((pd - .08) / .45));
  const next = pd < .35 ? 'surface' : 'under'; if (next !== auto) { auto = next; } paintSide();

  const j = $('#journey'), jt = j.getBoundingClientRect().top;
  j.style.setProperty('--open', still.matches || jt <= 0 ? '300%' : clamp((vh - jt) / (vh * .8)) * 150 + 12 + '%');
  if (jt <= 0) j.style.clipPath = 'none'; else j.style.clipPath = '';
  $$('.stops li').forEach(li => { if (still.matches || li.getBoundingClientRect().top < vh * .7) li.classList.add('seen'); });
  walk();

  const work = $('#work'), track = $('.track');
  if (!still.matches && !narrow.matches) {
    const p = clamp((prog(work) - .08) / .84);
    track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`;
    $('.dots').innerHTML = [0, 1, 2].map(k => `<i class="${k === Math.round(p * 2) ? 'on' : ''}"></i>`).join('');
  } else track.style.transform = '';

  $$('.pages li').forEach(li => { if (still.matches || li.getBoundingClientRect().top < vh * .82) li.classList.add('seen'); });
  const d = drawer.getBoundingClientRect();
  if (d.top < vh && d.bottom > 0) openDrawer(clamp((vh * .4 - d.top) / (d.height - vh * .8)));
  const end = $('#ending'); end.classList.toggle('here', end.getBoundingClientRect().top < vh * .45);
}
let queued = false;
const ask = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; tick(); }); };
addEventListener('scroll', ask, { passive: true });
/* a tab from focus must not be stranded off screen in the sideways track */
$$('.world a').forEach((a, i) => a.addEventListener('focus', () => { if (narrow.matches || still.matches || !a.matches(':focus-visible')) return; const w = $('#work'); scrollTo({ top: w.offsetTop + (w.offsetHeight - innerHeight) * (.08 + .84 * i / 2), behavior: 'instant' }); }));
addEventListener('resize', () => { if (!current) drawThread(); ask(); });
W.init({ phone, still });
if (!still.matches) setInterval(() => { if (!current && scrollY < innerHeight) { mqx += 1; ask(); } }, 33);
drawThread(); tick(); route(true);
document.fonts?.ready.then(() => { drawThread(); tick(); });
})();
