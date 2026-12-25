/* the three animated scenes: still first, loop only while on screen, and stillness on request */
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [...document.querySelectorAll('.motion')], seen = new Set();
let paused = false;
try { paused = localStorage.getItem('sam-motion') === 'paused'; } catch {}
function paint(box) {
  const img = box.querySelector('img'), anim = img.dataset.anim, still = img.dataset.still || anim.replace('motion/', 'motion/still/');
  const on = !paused && !reduce.matches && seen.has(box);
  if (!on) { box.classList.remove('playing'); if (img.getAttribute('src') !== still) img.src = still; return; }
  if (img.getAttribute('src') === anim) { box.classList.add('playing'); return; }
  const next = new Image(); next.src = anim;           /* keep the still up until the loop has arrived */
  next.decode().catch(() => {}).then(() => {
    if (paused || reduce.matches || !seen.has(box) || !next.naturalWidth) return;
    img.src = anim; box.classList.add('playing');
  });
}
function sync() {
  document.querySelectorAll('.m-toggle').forEach(b => { b.textContent = paused ? 'play motion' : 'pause motion'; b.setAttribute('aria-pressed', paused); });
  scenes.forEach(paint);
}
const watch = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); paint(e.target); }));
scenes.forEach(b => watch.observe(b));
document.addEventListener('click', e => {
  if (!e.target.closest('.m-toggle')) return;
  paused = !paused; try { localStorage.setItem('sam-motion', paused ? 'paused' : 'playing'); } catch {}
  sync();
});
reduce.addEventListener('change', sync);
sync();
})();

/* the wave: a soft bend, so elbow, wrist and hand move as one arm */
(() => {
const box = document.querySelector('.m-wave'), cv = box && box.querySelector('.wave-cv');
const gl = cv && cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
if (!gl) return;                                   /* without it the still drawing simply stays */
const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
const prog = gl.createProgram();
gl.attachShader(prog, shader(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `precision highp float;
varying vec2 v;uniform sampler2D art,bend;uniform float arm,hand;
const vec2 O=vec2(200.,440.),S=vec2(280.,320.),E=vec2(352.,775.),W=vec2(333.,662.);
vec2 turn(vec2 p,vec2 c,float a){vec2 d=p-c;float s=sin(a),k=cos(a);return c+vec2(k*d.x-s*d.y,s*d.x+k*d.y);}
void main(){vec2 p=O+v*S,q=p;
  for(int i=0;i<8;i++){vec2 w=texture2D(bend,(q-O)/S).rg;q=turn(turn(p,E,-arm*w.r),W,-hand*w.g);}
  gl_FragColor=texture2D(art,(q-O)/S);}`));
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const at = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
const uArm = gl.getUniformLocation(prog, 'arm'), uHand = gl.getUniformLocation(prog, 'hand');
gl.uniform1i(gl.getUniformLocation(prog, 'art'), 0); gl.uniform1i(gl.getUniformLocation(prog, 'bend'), 1);
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const texture = (unit, img) => {
  gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
};
const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function pose(t) {                                 /* three lively swings, then a breather; the hand trails the arm */
  const c = t % 3.8, env = smooth(c / .35) * smooth((2.75 - c) / .55), beat = c * Math.PI * 2 / .84, idle = .012 * Math.sin(t * Math.PI * 2 / 3.8);
  gl.uniform1f(uArm, env * (.045 * Math.sin(beat) - .018) + idle);
  gl.uniform1f(uHand, env * .105 * Math.sin(beat - .85) + idle);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
let frame = 0, start = 0;
const tick = now => { start ||= now; pose((now - start) / 1000); frame = requestAnimationFrame(tick); };
Promise.all([load('img/motion/wave-art.png'), load('img/motion/wave-w.png')]).then(([art, bend]) => {
  texture(0, art); texture(1, bend);
  cv.wavePose = pose;
  const sync = () => {
    const on = box.classList.contains('playing');
    if (on && !frame) { start = 0; frame = requestAnimationFrame(tick); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  new MutationObserver(sync).observe(box, { attributes: true, attributeFilter: ['class'] });
  pose(0); sync();
}).catch(() => cv.remove());
})();
