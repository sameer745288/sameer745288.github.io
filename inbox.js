/* SAM's inbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
/* Only accounts that are verified. Fill a blank and its card (and button) appears by itself. */
const CONTACT = { email: 'samking9955@gmail.com', github: 'https://github.com/sameer745288', linkedin: '', telegram: 'devSAM_001', instagram: '', resume: '' };

const ic = d => `<svg class="ric" viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const routes = [
  CONTACT.email && { name: 'Email', line: 'Straight to my inbox.', url: 'mailto:' + CONTACT.email, shown: CONTACT.email, copy: CONTACT.email, icon: ic('<rect x="6" y="14" width="52" height="36" rx="5" fill="#fffaee"/><path d="M8 18l24 18 24-18" fill="none"/>') },
  CONTACT.github && { name: 'GitHub', line: 'See what I\'m building.', url: CONTACT.github, shown: 'github.com/sameer745288', icon: "<svg class=\"rt\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#231e1a\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M29 23V74 M29 60C29 42 68 61 68 32\" stroke-width=\"5\"/><circle cx=\"29\" cy=\"20\" r=\"12\" fill=\"#fffbee\"/><circle cx=\"29\" cy=\"75\" r=\"12\" fill=\"#84e0ce\"/><circle cx=\"68\" cy=\"26\" r=\"13\" fill=\"#ffbf36\"/><path d=\"M63 25l4 4 7-8\" stroke-width=\"3.5\"/></svg>" },
  CONTACT.linkedin && { name: 'LinkedIn', line: 'The professional version of me.', url: CONTACT.linkedin, shown: CONTACT.linkedin, icon: ic('<rect x="8" y="18" width="48" height="36" rx="5" fill="#c1ede4"/><path d="M24 18v-8h16v8M8 34h48" fill="none"/>') },
  CONTACT.telegram && { name: 'Telegram', line: 'Android builds and conversations.', url: 'https://t.me/' + CONTACT.telegram, shown: '@' + CONTACT.telegram, copy: '@' + CONTACT.telegram, extra: ['https://t.me/NothingPhone3a', 'Nothing Phone (3a) group'], icon: "<svg class=\"rt\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 96 96\" fill=\"none\" stroke=\"#231e1a\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"#fffbee\" d=\"M8 39L87 10 61 84 43 61 29 74 28 48Z\"/><path fill=\"#84e0ce\" d=\"M28 48L87 10 39 55 29 74Z\"/><path d=\"M39 55L61 84\"/><path stroke=\"#ffbf36\" stroke-width=\"5\" d=\"M10 65l6-5M15 82l5-5\"/></svg>" },
  CONTACT.instagram && { name: 'Instagram', line: 'Off the clock.', url: CONTACT.instagram, shown: CONTACT.instagram, icon: ic('<rect x="8" y="16" width="48" height="38" rx="9" fill="#f7d98a"/><circle cx="32" cy="35" r="11" fill="#fffaee"/>') }
].filter(Boolean);
const ext = 'target="_blank" rel="noopener"';
$('.routes').innerHTML = routes.map(r => `<li>${r.icon}<div><h3>${r.name}</h3><p class="hand">${r.line}</p></div><div class="r-act"><a class="link" href="${r.url}" ${ext}>${r.shown} ↗</a>${r.copy ? `<button class="copy" data-copy="${r.copy}">Copy ${r.name === 'Email' ? 'email' : 'handle'}</button>` : ''}${r.extra ? `<a class="link" href="${r.extra[0]}" ${ext}>${r.extra[1]} ↗</a>` : ''}</div></li>`).join('');

/* copy with feedback, also used by the ROM checksums */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const old = b.dataset.label || b.textContent; b.dataset.label = old;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied ✓'; b.classList.add('done'); }
  catch { b.textContent = 'Copy blocked. Select: ' + b.dataset.copy; }
  setTimeout(() => { b.textContent = old; b.classList.remove('done'); }, 2600);
});

/* reasons and reactions */
const reasons = [
  ['work', 'Work opportunity', 'A role you might be a fit for', 'Let’s talk opportunities.', 'work'],
  ['collab', 'Project collaboration', 'Let’s build something together', 'Let’s put something together.', 'collaboration'],
  ['oss', 'Open-source contribution', 'A contribution idea for one of your repos', 'Show me the repo.', 'open-source'],
  ['rom', 'Android or ROM feedback', 'Feedback on LineageOS Enhanced', 'Let me grab the logs.', 'rom'],
  ['design', 'Design discussion', 'A thought about your design', 'Let’s obsess over the details.', 'design'],
  ['hello', 'Just saying hello', 'Hello!', 'Hey there!', 'hello']
];
const art = k => k ? `img/sam/contact/${k}.webp` : 'img/sam/states/inbox.webp';
const slot = $$('.rslot img'); let front = 0, wanted = art();
function react(src, line) {
  wanted = src;
  if (slot[front].getAttribute('src') === src) { $('#say').textContent = line; return; }
  const next = slot[1 - front]; next.src = src;
  next.decode().catch(() => {}).then(() => {
    if (wanted !== src || next !== slot[1 - front]) return;
    next.classList.add('on'); slot[front].classList.remove('on'); front = 1 - front; $('#say').textContent = line;
  });
}
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { reasons.forEach(r => new Image().src = art(r[4])); o.disconnect(); } }, { rootMargin: '300px' }).observe($('#in-reason'));
$('.labels').innerHTML = reasons.map(([k, t], i) => `<button type="button" data-r="${k}" aria-pressed="false" style="--r:${[-1.5, 1, -.5, 1.5, -1, .8][i]}deg">${t}</button>`).join('');
const subject = $('#cf-subject'); let auto = '';
function suggest(sub) {
  if (!subject.value || subject.value === auto) { subject.value = sub; subject.dispatchEvent(new Event('input', { bubbles: true })); }
  auto = sub;
}
$('.labels').onclick = e => {
  const b = e.target.closest('[data-r]'); if (!b) return;
  const [, , sub, line, file] = reasons.find(r => r[0] === b.dataset.r);
  $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b));
  suggest(sub); react(art(file), line);
};
/* the bug on the homepage */
document.addEventListener('click', e => {
  if (!e.target.closest('.bugbtn')) return;
  location.hash = 'contact';
  setTimeout(() => {
    $('.landed').hidden = true; $('.postcard').hidden = false;
    $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', false)); react(art(), 'I’m listening.');
    suggest('Bug report'); $('#in-card').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
  }, 800);
});

/* the postcard */
const form = $('.postcard'), landed = $('.landed'), banner = $('.banner'), send = $('[type=submit]', form);
const fields = ['name', 'email', 'subject', 'message'].map(n => $('#cf-' + n));
const problem = el => !el.value.trim() ? { 'cf-name': 'Who should I reply to?', 'cf-email': 'I need an email to write back.', 'cf-subject': 'Give it a short subject.', 'cf-message': 'The card is blank. Say a little something.' }[el.id]
  : el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) ? 'That email looks incomplete, like name@example.com.' : '';
function mark(el, msg) {
  $('#' + el.id + '-e').textContent = msg; el.parentElement.classList.toggle('bad', !!msg);
  el.setAttribute('aria-invalid', !!msg);
  if (msg) el.setAttribute('aria-describedby', el.id + '-e'); else el.removeAttribute('aria-describedby');
}
fields.forEach(el => el.addEventListener('input', () => {
  if (el.parentElement.classList.contains('bad')) mark(el, problem(el));
  el.parentElement.classList.toggle('typed', !!el.value);
  if (el.id === 'cf-name') $('#sig').textContent = el.value.trim();
}));
const say = (cls, text) => { banner.hidden = !text; banner.className = 'banner wide ' + cls; banner.textContent = text; };
const offlineText = 'You’re offline. Your words are safe here, so try again when you’re back.';
addEventListener('offline', () => say('off', offlineText));
addEventListener('online', () => banner.classList.contains('off') && say('', ''));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (form.classList.contains('sending')) return;
  fields.forEach(el => mark(el, problem(el)));
  const bad = fields.find(el => problem(el));
  if (bad) { say('', ''); bad.focus(); return; }
  /* hand the postcard to the visitor's email app, addressed to Sam */
  const [name, email, sub, msg] = fields.map(el => el.value.trim());
  const body = `${msg}\n\n${name}\n${email}`.replace(/\r?\n/g, '\r\n');
  const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  $('#mail-direct').href = href;
  say('', ''); form.classList.add('sending'); send.textContent = 'Opening your email…'; send.setAttribute('aria-busy', 'true'); fields.forEach(el => el.readOnly = true);
  location.href = href;
  setTimeout(() => {
    fields.forEach(el => el.readOnly = false); send.removeAttribute('aria-busy');
    form.classList.add('fold');
    setTimeout(() => {
      form.classList.remove('sending', 'fold'); form.hidden = true; landed.hidden = false; send.textContent = 'Send message';
      form.reset(); fields.forEach(el => { mark(el, ''); el.parentElement.classList.remove('typed'); }); $('#sig').textContent = ''; auto = '';
      $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', false)); react(art(), 'I’m listening.');
      landed.focus({ preventScroll: true }); landed.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
    }, still.matches ? 0 : 900);
  }, 600);
});
$('#again').onclick = () => { landed.hidden = true; form.hidden = false; fields[0].focus(); };

new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: .35 }).observe($('.bye-art'));

/* resume: only when a real file exists */
$('.cv').innerHTML = CONTACT.resume
  ? `<p><a class="btn" href="${CONTACT.resume}" ${ext}>View resume</a> <a class="link" href="${CONTACT.resume}" download>Download resume</a></p>`
  : '<p>Ask me for my resume and tell me what the role is.</p><button class="btn" id="ask">Ask for it →</button>';
$('#ask') && ($('#ask').onclick = () => { $('[data-r=work]').click(); $('#in-card').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); });

/* real time in India */
function setIST(clock){
const paint=()=>{const d=new Date(Date.now()+19800000),s=d.getUTCSeconds(),m=d.getUTCMinutes()+s/60,h=d.getUTCHours()%12+m/60;
for(const [name,angle] of Object.entries({h:h*30,m:m*6,s:s*6}))clock.querySelector('[data-hand='+name+']').setAttribute('transform','rotate('+angle+' 60 62)');
clock.querySelector('[data-hand=s]').style.display=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'';
}; paint();const timer=setInterval(paint,1000);return ()=>clearInterval(timer)}
setIST($('.clock'));
const scenes = {
  morning: ["morning here. coffee first.", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#28221f\" stroke-width=\"3.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><ellipse cx=\"51\" cy=\"106\" rx=\"40\" ry=\"4\" fill=\"#edbd83\" opacity=\".52\" stroke=\"none\"/><ellipse cx=\"50\" cy=\"104\" rx=\"44\" ry=\"10\" fill=\"#f1c692\" stroke=\"none\"/><g stroke-width=\"3\"><path d=\"M8 94Q8 80 49 80T90 94V99C90 117 8 117 8 99Z\" fill=\"#ba7946\"/><ellipse cx=\"49\" cy=\"94\" rx=\"41\" ry=\"13\" fill=\"#edb573\" stroke-width=\"1.5\"/><path d=\"M14 94q2 7 22 8m38-2 8-4\" stroke=\"#ffdc9c\" stroke-width=\"2\"/><path d=\"M20 104l-1 3m14 0-1 3m31-4 1 4m13-7 2 4\" stroke=\"#95532c\" stroke-width=\"1.4\"/><path fill=\"#fff4e6\" fill-rule=\"evenodd\" d=\"M16 31C16 17 83 16 83 31V42C122 35 121 90 82 83V87C82 108 17 108 17 87Z M83 53V74C105 76 104 48 83 53Z\"/><path d=\"M20 42L21 85Q21 93 33 96\" stroke=\"#fffdf5\" stroke-width=\"4\"/><path d=\"M24 33Q48 26 75 33Q52 42 24 33Z\" fill=\"#85543d\" stroke-width=\"1.4\"/><path d=\"M22 32Q48 42 77 32\" stroke-width=\"2\"/><path d=\"M38 60l-9 8 9 7m23-15 9 8-9 7M54 56l-9 24\" stroke=\"#50cdbf\" stroke-width=\"4.9\"/><g fill=\"#28221f\" stroke=\"none\"><path d=\"M39 27C41 20 29 14 36 6C34 13 47 19 39 27Z\"/><path d=\"M51 26C55 18 40 12 49 2C46 12 60 17 51 26Z\"/><path d=\"M63 26C65 20 54 14 61 6C59 13 71 19 63 26Z\"/></g></g></svg>"],
  day: ["daytime here. notebook open.", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#28221f\" stroke-width=\"3.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"105\" rx=\"47\" ry=\"4\" fill=\"#edbd83\" opacity=\".52\" stroke=\"none\"/><g transform=\"rotate(-9 60 60)\"><rect x=\"20\" y=\"15\" width=\"76\" height=\"89\" rx=\"7\" fill=\"#36bfae\"/><rect x=\"21\" y=\"10\" width=\"72\" height=\"88\" rx=\"6\" fill=\"#a1efda\"/><path d=\"M34 11v86\" stroke-width=\"2.5\"/><path d=\"M16 26h11m-11 14h11M16 54h11M16 68h11M16 82h11\" stroke-width=\"5\"/><path d=\"M45 29h28m-28 11h34M45 51h26M45 62h20\" stroke=\"#266b62\" stroke-width=\"3\"/><path d=\"M45 98v11l7-5 7 5V98Z\" fill=\"#ffbe43\" stroke-width=\"3\"/></g><g transform=\"rotate(31 89 64)\" stroke-width=\"3\"><rect x=\"82\" y=\"20\" width=\"14\" height=\"70\" rx=\"4\" fill=\"#ffc54c\"/><path d=\"M82 31h14v6H82Z\" fill=\"#fff7e6\"/><path d=\"M82 89h14l-7 15Z\" fill=\"#ffdda8\"/><path d=\"M89 103v-4\"/></g></svg>"],
  evening: ["evening here. lamp on.", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#28221f\" stroke-width=\"3.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"105\" rx=\"47\" ry=\"4\" fill=\"#edbd83\" opacity=\".52\" stroke=\"none\"/><path d=\"M26 39L3 101Q30 108 66 101L72 58Z\" fill=\"#ffdf78\" opacity=\".5\" stroke=\"none\"/><path d=\"M34 43L13 101H51L62 54Z\" fill=\"#fff3b0\" opacity=\".82\" stroke=\"none\"/><ellipse cx=\"34.5\" cy=\"101\" rx=\"31.5\" ry=\"4\" stroke=\"none\" fill=\"#ffda67\"/><path d=\"M84 96l18-44-40-35\" stroke-width=\"10\"/><path d=\"M84 96l18-44-40-35\" stroke=\"#79dfce\" stroke-width=\"3.5\"/><circle cx=\"102\" cy=\"52\" r=\"7\" fill=\"#ffbf3b\"/><path d=\"M62 104q1-12 13-12h20q12 0 13 12Z\" fill=\"#ffbe35\"/><g transform=\"rotate(23 53 37)\"><rect x=\"45\" y=\"5\" width=\"16\" height=\"18\" rx=\"5\" fill=\"#54cfba\"/><circle cx=\"53\" cy=\"49\" r=\"10\" fill=\"#fff9ca\" stroke-width=\"3\"/><path d=\"M24 49l13-25q3-6 10-6h12q7 0 10 6l13 25Z\" fill=\"#ffc136\"/><path d=\"M37 40l7-13\" stroke=\"#fff1a5\" stroke-width=\"4\"/><path d=\"M23 49h60\" stroke-width=\"5\"/></g><path d=\"M28 56l-6 5m19 5-3 8m18-6 1 7\" stroke=\"#db911a\" stroke-width=\"3.3\"/></svg>"],
  night: ["late here. screen still glowing.", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#28221f\" stroke-width=\"3.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"105\" rx=\"47\" ry=\"4\" fill=\"#edbd83\" opacity=\".52\" stroke=\"none\"/><circle cx=\"60\" cy=\"56\" r=\"54\" fill=\"#7adfce\" opacity=\".21\" stroke=\"none\"/><rect x=\"13\" y=\"25\" width=\"94\" height=\"70\" rx=\"7\" fill=\"#80daca\"/><rect x=\"20\" y=\"32\" width=\"80\" height=\"54\" rx=\"3\" fill=\"#263734\" stroke-width=\"3\"/><path d=\"M25 42h70\" stroke=\"#55716a\" stroke-width=\"2\"/><path d=\"M27 37h.1\" stroke=\"#ff9859\"/><path d=\"M34 37h.1\" stroke=\"#ffcf52\"/><path d=\"M41 37h.1\" stroke=\"#88efcf\"/><path d=\"M35 53l13 10-13 10\" stroke=\"#8cf1d5\" stroke-width=\"5\"/><path d=\"M56 73h15\" stroke=\"#ffcd65\" stroke-width=\"5\"/><path d=\"M5 93h110q-2 11-13 11H18Q7 104 5 93Z\" fill=\"#fff1d5\"/><path d=\"M49 94l3 4h16l3-4\" stroke-width=\"2.6\"/><path d=\"M95 2Q96 15 108 16Q96 17 95 30Q94 17 82 16Q94 15 95 2Z\" fill=\"#ffcb47\" stroke-width=\"2.6\"/></svg>"]
};
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
let part = '';
function tickClock() {
  const t = fmt.format(new Date()), [h, m, s] = t.split(':').map(Number);
  $('#ist').textContent = t.slice(0, 5);
  const now = h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'day' : h >= 17 && h < 21 ? 'evening' : 'night';
  if (now !== part) { part = now; $('#tod').textContent = scenes[now][0]; $('.todobj').innerHTML = scenes[now][1]; }
}
tickClock(); setInterval(tickClock, 1000);
})();
