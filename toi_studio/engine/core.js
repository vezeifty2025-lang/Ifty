// core.js - maths, easing, camera, projection and drawing helpers
const { createCanvas, Path2D } = require('@napi-rs/canvas');
const W = 1920, H = 1080, FPS = 30, INK = '#24055c';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, v) => clamp((v - a) / (b - a));
const ease = {
  io: t => t * t * (3 - 2 * t), io5: t => t * t * t * (t * (6 * t - 15) + 10),
  out: t => 1 - Math.pow(1 - t, 3), in: t => t * t * t, out5: t => 1 - Math.pow(1 - t, 5), lin: t => t,
  back: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
};
// ramp(t, a, b): 0 before a, 1 after b, eased between
const ramp = (t, a, b, e = 'io') => ease[e](inv(a, b, t));
// keyframes: kf(t, [[time, value, ease], ...]) - value may be a number or an array
function kf(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) {
    const [t0, a] = K[i - 1], [t1, b, e = 'io'] = K[i], u = ease[e]((t - t0) / (t1 - t0));
    return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], u)) : lerp(a, b, u);
  }
  return K[K.length - 1][1];
}
// decaying spring kick that starts at t0: follow-through, impacts, settle
const kick = (t, t0, amp = 1, freq = 3, damp = 6) => t < t0 ? 0 : amp * Math.exp(-damp * (t - t0)) * Math.sin(2 * Math.PI * freq * (t - t0));
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noise = (t, s = 0) => { const i = Math.floor(t), f = ease.io(t - i); return lerp(hash(i + s * 57), hash(i + 1 + s * 57), f) * 2 - 1; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };
const rgba = (h, a) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

class Camera {
  // pos metres, yaw + = look right, pitch + = look up, roll radians, f = focal length in frame heights
  constructor(o) { Object.assign(this, { x: 0, y: 1.2, z: 0, yaw: 0, pitch: 0, roll: 0, f: 1, sx: 0, sy: 0 }, o); this.F = this.f * H; this.cy = Math.cos(this.yaw); this.sY = Math.sin(this.yaw); this.cp = Math.cos(this.pitch); this.sp = Math.sin(this.pitch); this.cr = Math.cos(this.roll); this.sr = Math.sin(this.roll); }
  view(p) { const dx = p[0] - this.x, dy = p[1] - this.y, dz = p[2] - this.z, a = dx * this.cy - dz * this.sY, b = dx * this.sY + dz * this.cy; return [a, dy * this.cp - b * this.sp, dy * this.sp + b * this.cp]; }
  scr(v) { const k = this.F / v[2], x = v[0] * k, y = -v[1] * k; return [W / 2 + x * this.cr - y * this.sr + this.sx, H / 2 + x * this.sr + y * this.cr + this.sy]; }
  pt(p) { const v = this.view(p); v[2] = Math.max(v[2], .03); const s = this.scr(v); s.push(v[2]); return s; }
  mirrored() { const c = Object.create(this); c.view = p => Camera.prototype.view.call(this, [p[0], -p[1], p[2]]); return c; }
}
const NEAR = .06;
function clip3(cam, P) { // near-plane clip, returns screen points or null
  const v = P.map(p => cam.view(p)), o = [];
  for (let i = 0; i < v.length; i++) {
    const a = v[i], b = v[(i + 1) % v.length], ia = a[2] > NEAR, ib = b[2] > NEAR;
    if (ia) o.push(cam.scr(a));
    if (ia !== ib) { const t = (NEAR - a[2]) / (b[2] - a[2]); o.push(cam.scr([lerp(a[0], b[0], t), lerp(a[1], b[1], t), NEAR])); }
  }
  if (o.length < 3) return null;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of o) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  if (x1 < -40 || x0 > W + 40 || y1 < -40 || y0 > H + 40) return null; o.h = y1 - y0; o.w = x1 - x0; o.y0 = y0; o.y1 = y1; o.x0 = x0; o.x1 = x1; return o;
}
function trace(c, q) { c.beginPath(); c.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) c.lineTo(q[i][0], q[i][1]); c.closePath(); }
function poly(c, cam, P, fill, stroke, lw = 1.5) { const q = clip3(cam, P); if (!q) return null; trace(c, q); if (fill) { c.fillStyle = typeof fill === 'function' ? fill(q) : fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } return q; }
function seg(c, cam, a, b, col, wm, min = .5) { // line with width in metres
  let u = cam.view(a), v = cam.view(b); if (u[2] < NEAR && v[2] < NEAR) return;
  if (u[2] < NEAR) { const t = (NEAR - u[2]) / (v[2] - u[2]); u = u.map((x, i) => lerp(x, v[i], t)); } else if (v[2] < NEAR) { const t = (NEAR - v[2]) / (u[2] - v[2]); v = v.map((x, i) => lerp(x, u[i], t)); }
  const p = cam.scr(u), q = cam.scr(v); c.strokeStyle = col; c.lineCap = 'butt'; c.lineWidth = Math.max(min, cam.F * wm * 2 / (u[2] + v[2])); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
}
const vgrad = (c, q, a, b) => { const g = c.createLinearGradient(0, q.y0, 0, q.y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
// layers: reused scratch canvases
const pool = {};
function layer(name, w = W, h = H) { let l = pool[name]; if (!l) { const cv = createCanvas(w, h); l = pool[name] = { cv, c: cv.getContext('2d'), w, h }; } const c = l.c; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.clearRect(0, 0, w, h); return l; }
function blurInto(src, name, r) { // cheap wide blur at half size
  const l = layer(name, W / 2, H / 2); l.c.filter = `blur(${Math.max(.3, r / 2)}px)`; l.c.drawImage(src, 0, 0, W / 2, H / 2); l.c.filter = 'none'; return l.cv;
}
module.exports = { W, H, FPS, INK, clamp, lerp, inv, ease, ramp, kf, kick, hash, noise, mix, rgba, Camera, clip3, trace, poly, seg, vgrad, layer, blurInto, createCanvas, Path2D };
