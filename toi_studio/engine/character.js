// character.js - jointed 2D character rig. Local units: feet at y=0, up is negative; hero is 800 units = 1.30 m tall.
const { INK, clamp, lerp, mix, rgba, hash, Path2D, layer, W, H } = require('./core');
const UNIT = 1.30 / 800;
const rad = d => d * Math.PI / 180;

// ---------- casts ----------
const BODY = { hero: { r: 138, headY: -662, sh: -520, hip: -178, shW: 92, hemW: 122, armU: 150, armL: 142, armW: 84, legW: 76, hem: -148 }, tall: { r: 142, headY: -893, sh: -745, hip: -385, shW: 118, hemW: 122, armU: 190, armL: 182, armW: 90, legW: 88, hem: -365 }, kid: { r: 128, headY: -750, sh: -622, hip: -330, shW: 88, hemW: 108, armU: 160, armL: 150, armW: 70, legW: 72, hem: -290 } };
const CAST = {
  hero: { body: 'hero', top: 'hoodie', col: '#0049cf', dk: '#0038a4', lt: '#3f83f5', pants: '#14288c', pantsD: '#0e1c6a', trim: '#49cbe8', shoe: '#ece8f4', stripe: '#3a8ee0' },
  kabir: { body: 'tall', top: 'varsity', col: '#7d1529', dk: '#5a0d21', lt: '#a22c42', sleeve: '#ecd9ba', sleeveD: '#d3bb98', pants: '#231e36', pantsD: '#181428', trim: '#f4e4cc', side: '#e8d8c0', shoe: '#e9dcc4', stripe: '#8c1c30', hair: 'short', hairC: '#43222a', hairL: '#7a4a50', lids: 'flat' },
  meera: { body: 'kid', top: 'sweater', col: '#b79bcb', dk: '#9a7db3', lt: '#d6c2e4', pants: '#55637f', pantsD: '#434f69', shoe: '#e9e3ee', hair: 'bob', hairC: '#5b3724', hairL: '#8a5a3a' },
  zoya: { body: 'kid', top: 'sweater', col: '#2b7a70', dk: '#1d5b54', lt: '#4aa294', pants: '#a08a66', pantsD: '#84714f', shoe: '#e9e3ee', hair: 'long', hairC: '#241b2c', hairL: '#4a3d57' },
  arjun: { body: 'kid', top: 'sweater', col: '#c9c0cf', dk: '#a99fb3', lt: '#e6dfea', pants: '#2a6068', pantsD: '#1d484f', shoe: '#e9e3ee', hair: 'curly', hairC: '#4a2d20', hairL: '#7d523a' },
  dev: { body: 'kid', top: 'sweater', col: '#d98a35', dk: '#b56c22', lt: '#f2ae62', pants: '#3b4666', pantsD: '#2c3550', shoe: '#e9e3ee', hair: 'short', hairC: '#2a2030', hairL: '#574a63', glasses: true },
  sana: { body: 'kid', top: 'sweater', col: '#d9807f', dk: '#b86463', lt: '#efa9a5', pants: '#6a7488', pantsD: '#535c70', shoe: '#e9e3ee', hair: 'bun', hairC: '#2a1d2c', hairL: '#554059' },
  rohan: { body: 'kid', top: 'sweater', col: '#3f9a4f', dk: '#2c7a3b', lt: '#69bd75', pants: '#4a4358', pantsD: '#373144', shoe: '#e9e3ee', hair: 'curly', hairC: '#c98f35', hairL: '#e8bd68' },
};
// ---------- expressions (blendable numbers) ----------
const EXP = {
  neutral: { open: .92, browY: 0, browIn: .02, browOut: -.05, browArc: .05, asym: 0, mc: 0, mw: .13, mo: 0, pupil: 1 },
  sad: { open: .9, browY: .03, browIn: .13, browOut: -.09, browArc: .06, asym: 0, mc: -.5, mw: .13, mo: 0, pupil: 1.05 },
  worried: { open: 1, browY: .07, browIn: .12, browOut: -.07, browArc: .07, asym: 0, mc: -.25, mw: .1, mo: .12, pupil: 1.05 },
  shock: { open: 1.12, browY: .17, browIn: .05, browOut: -.03, browArc: .1, asym: 0, mc: 0, mw: .1, mo: .75, pupil: .92 },
  smile: { open: .92, browY: .07, browIn: .05, browOut: -.05, browArc: .1, asym: 0, mc: .8, mw: .17, mo: 0, pupil: 1.06 },
  soft: { open: .86, browY: .05, browIn: .11, browOut: -.07, browArc: .06, asym: 0, mc: .55, mw: .15, mo: 0, pupil: 1.1 },
  smirk: { open: .5, browY: -.02, browIn: -.06, browOut: .0, browArc: .03, asym: .12, mc: .6, mw: .17, mo: 0, pupil: 1 },
  angry: { open: .56, browY: -.05, browIn: -.13, browOut: .07, browArc: .01, asym: 0, mc: -.4, mw: .15, mo: 0, pupil: 1 },
  scared: { open: 1.1, browY: .12, browIn: .16, browOut: -.08, browArc: .06, asym: 0, mc: -.6, mw: .15, mo: .1, pupil: .8 },
  sly: { open: .6, browY: .02, browIn: -.02, browOut: -.02, browArc: .06, asym: .06, mc: .4, mw: .12, mo: 0, pupil: 1 },
};
const blend = (a, b, t) => { a = typeof a === 'string' ? EXP[a] : a; b = typeof b === 'string' ? EXP[b] : b; const o = {}; for (const k in a) o[k] = lerp(a[k], b[k], clamp(t)); return o; };
// automatic blinks: closes for ~4 frames at the given times
const blink = (t, times) => { let v = 1; for (const b of times) { const d = Math.abs(t - b - .07) / .085; if (d < 1) v = Math.min(v, d * d); } return v; };

// ---------- primitives ----------
function limbPath(a, k, b, w0, w1, n = 18) { // tapered tube with a soft joint
  const m0 = [(a[0] + k[0]) / 2, (a[1] + k[1]) / 2], m1 = [(k[0] + b[0]) / 2, (k[1] + b[1]) / 2], P = [];
  const push = (x, y) => { const l = P[P.length - 1]; if (!l || Math.hypot(l[0] - x, l[1] - y) > .5) P.push([x, y]); };
  for (let i = 0; i <= 4; i++) push(lerp(a[0], m0[0], i / 4), lerp(a[1], m0[1], i / 4));
  for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; push(u * u * m0[0] + 2 * u * t * k[0] + t * t * m1[0], u * u * m0[1] + 2 * u * t * k[1] + t * t * m1[1]); }
  for (let i = 1; i <= 4; i++) push(lerp(m1[0], b[0], i / 4), lerp(m1[1], b[1], i / 4));
  const L = [], R = [], N = P.length;
  for (let i = 0; i < N; i++) { const p = P[Math.max(0, i - 1)], q = P[Math.min(N - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / d, ny = (q[0] - p[0]) / d, w = lerp(w0, w1, i / (N - 1)) / 2; L.push([P[i][0] + nx * w, P[i][1] + ny * w]); R.push([P[i][0] - nx * w, P[i][1] - ny * w]); }
  const p = new Path2D(), a0 = Math.atan2(L[0][1] - P[0][1], L[0][0] - P[0][0]), a1 = Math.atan2(R[N - 1][1] - P[N - 1][1], R[N - 1][0] - P[N - 1][0]);
  p.moveTo(L[0][0], L[0][1]); L.forEach(q => p.lineTo(q[0], q[1])); p.arc(P[N - 1][0], P[N - 1][1], w1 / 2, a1 + Math.PI, a1, true); R.reverse().forEach(q => p.lineTo(q[0], q[1])); p.arc(P[0][0], P[0][1], w0 / 2, a0 + Math.PI, a0, true); p.closePath(); p.mid = P; return p;
}
function ik(a, b, l1, l2, bend) { // two-bone solve; returns joint and reachable end
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), m = (l1 + l2) * .995; if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; } d = Math.max(d, Math.abs(l1 - l2) + 1);
  const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), h = Math.sqrt(Math.max(0, 1 - c * c)) * l1 * bend; return { k: [a[0] + dx / d * l1 * c - dy / d * h, a[1] + dy / d * l1 * c + dx / d * h], e: b };
}
const cap = (c, x0, y0, x1, y1, w, ink, fill) => { c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = INK; c.lineWidth = w + ink * 2; c.stroke(); c.strokeStyle = fill; c.lineWidth = w; c.stroke(); };

// hand poses: finger angles (deg from hand direction), finger lengths, thumb angle, thumb length
const HANDS = { rest: [[-20, 0, 20], [27, 31, 26], -62, 22], open: [[-34, -3, 28], [42, 47, 41], -84, 38], fist: [[-26, 0, 26], [12, 14, 12], -40, 16], point: [[-8, 14, 30], [50, 12, 10], -50, 18], grip: [[-22, 0, 22], [18, 20, 18], -70, 24], flat: [[-14, 0, 14], [44, 50, 44], -58, 34] };
function hand(c, x, y, ang, pose, side, ink, sc = 1) {
  const h = typeof pose === 'string' ? HANDS[pose] : pose, skin = HANDS.glove || '#f1ebf8'; c.save(); c.translate(x, y); c.rotate(ang); c.scale(sc, side * sc); ink /= sc;
  const th = rad(h[2]); cap(c, 6, -8, 8 + Math.cos(th) * h[3], -12 + Math.sin(th) * h[3], 17, ink, skin);
  c.beginPath(); c.ellipse(12, 0, 25, 25, 0, 0, 7); c.fillStyle = skin; c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke();
  for (const i of [0, 2, 1]) { const a = rad(h[0][i]), b = -13 + i * 13; cap(c, 20, b, 24 + Math.cos(a) * h[1][i], b + Math.sin(a) * h[1][i], 16, ink, skin); }
  c.beginPath(); c.ellipse(13, 0, 19, 20, 0, 0, 7); c.fillStyle = skin; c.fill(); c.fillStyle = 'rgba(170,150,205,.25)'; c.beginPath(); c.ellipse(7, 9, 13, 9, 0, 0, 7); c.fill(); c.restore();
}
function shoe(c, x, y, rot, dir, C, ink) { // dir -1..1 : 0 front view, ±1 side view
  c.save(); c.translate(x, y); c.rotate(rot); const s = dir < 0 ? -1 : 1, k = Math.abs(dir), l = lerp(34, 40, k), f = lerp(34, 66, k); c.scale(s, 1);
  c.beginPath(); c.moveTo(-l, -8); c.quadraticCurveTo(-l - 2, -44, -l + 22, -52); c.quadraticCurveTo(lerp(8, 20, k), -56, lerp(20, 34, k), -34); c.quadraticCurveTo(f + 3, -28, f, -8); c.closePath(); c.fillStyle = C.shoe; c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.lineJoin = 'round'; c.stroke();
  c.strokeStyle = C.stripe || '#a9a2b8'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-l + 13, -22); c.lineTo(f - 16, -20); c.stroke();
  c.beginPath(); c.roundRect(-l - 4, -11, l + f + 8, 13, 5); c.fillStyle = mix(C.shoe, '#5a5480', .55); c.fill(); c.lineWidth = ink * .9; c.strokeStyle = INK; c.stroke(); c.restore();
}

// ---------- head ----------
const HAIRLINE = { // hairline latitude (radians) for |longitude| 0 (front) .. PI (back)
  short: l => l < .85 ? .60 + .10 * Math.cos(l * 3.4) : l < 1.25 ? lerp(.55, -.12, (l - .85) / .4) : l < 1.7 ? lerp(-.12, .02, (l - 1.25) / .45) : lerp(.02, -.52, clamp((l - 1.7) / .7)),
  bob: l => l < .75 ? .30 + .05 * Math.cos(l * 9) : lerp(.28, -1.05, clamp((l - .75) / .28)),
  long: l => l < .8 ? .34 + .16 * Math.sin(l * 2) : lerp(.44, -1.15, clamp((l - .8) / .25)),
  curly: l => l < .95 ? .40 + .05 * Math.cos(l * 14) : lerp(.38, -.45, clamp((l - .95) / .4)), pig: l => l < .8 ? .36 + .05 * Math.cos(l * 12) : lerp(.38, -.62, clamp((l - .8) / .4)), bald: l => l < .85 ? .86 : lerp(.86, -.45, clamp((l - .85) / .35)), fringe: (l, s) => l < .95 ? .17 + .15 * s + .035 * Math.cos(l * 16) : lerp(.17 + .15 * Math.sign(s) * .95, -.62, clamp((l - .95) / .42)), bun: l => l < 1 ? .56 : lerp(.56, -.6, clamp((l - 1) / .35)),
};
function head(c, C, B, P, ink) {
  const r = B.r, yaw = P.yaw || 0, pit = P.pitch || 0, E = P.exp;
  const sp = (lon, lat) => { const a = lon + yaw, x = Math.sin(a) * Math.cos(lat), y0 = Math.sin(lat), z0 = Math.cos(a) * Math.cos(lat); return [x * r, -(y0 * Math.cos(pit) + z0 * Math.sin(pit)) * r, z0 * Math.cos(pit) - y0 * Math.sin(pit)]; };
  const curls = C.hair === 'curly'; if (C.before) C.before(c, { r, sp, ink, yaw, pit });
  if (C.hair === 'bun') { const b = sp(Math.PI, 1.05); c.beginPath(); c.arc(b[0] * .5, -r * 1.12, r * .34, 0, 7); c.fillStyle = C.hairC; c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(); }
  // skull
  const g = c.createRadialGradient(-r * .1, -r * .25, r * .1, 0, 0, r * 1.05); g.addColorStop(0, '#ffffff'); g.addColorStop(.55, '#f8f3f8'); g.addColorStop(1, '#e3d6e6');
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = g; c.fill(); c.save(); c.clip();
  c.beginPath(); c.arc(0, 0, r * 1.02, 0, 7); c.arc(r * .10, r * .045, r * 1.0, 0, 7, true); c.fillStyle = 'rgba(178,158,218,.55)'; c.fill('evenodd');
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = r * .022; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r * .955, Math.PI * 1.06, Math.PI * 1.2); c.stroke();
  // face
  const D = '#24025c', eyeLat = -.24;
  if (P.blush) for (const s of [-1, 1]) { const q = sp(s * .62, -.46); if (q[2] > .1) { const bg = c.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * .17); bg.addColorStop(0, `rgba(244,120,140,${.45 * P.blush})`); bg.addColorStop(1, 'rgba(244,120,140,0)'); c.fillStyle = bg; c.beginPath(); c.arc(q[0], q[1], r * .17, 0, 7); c.fill(); } }
  for (const s of [-1, 1]) {
    const q = sp(s * .41, eyeLat); if (q[2] < .12) continue; const fx = clamp(Math.cos(s * .41 + yaw) * 1.08, .25, 1), rx = r * .172 * E.pupil, ry = r * .212 * E.pupil, op = E.open * (P.blink ?? 1);
    c.save(); c.translate(q[0] + (P.lookX || 0) * r * .05, q[1] + (P.lookY || 0) * r * .05); c.scale(fx, 1); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = D;
    if (op < .14) { c.lineWidth = r * .05; c.beginPath(); c.moveTo(-rx * 1.15, -ry * .05); c.quadraticCurveTo(0, ry * .62, rx * 1.15, -ry * .05); c.stroke(); }
    else {
      const flat = C.lids === 'flat' || E.open < .72, ly = -ry + 2 * ry * (1 - Math.min(1, op)) * .92, sy = Math.max(1, op);
      c.save(); if (op < .98) { c.beginPath(); c.rect(-rx * 2, ly, rx * 4, ry * 3); c.clip(); }
      c.beginPath(); c.ellipse(0, 0, rx, ry * sy, 0, 0, 7); c.fill(); const eg = c.createLinearGradient(0, -ry, 0, ry); eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(92,58,190,.55)'); c.fillStyle = eg; c.beginPath(); c.ellipse(0, 0, rx * .9, ry * .92 * sy, 0, 0, 7); c.fill();
      
      if (P.glow) { const gg = c.createRadialGradient(0, ry * .35, 0, 0, ry * .25, ry * .95); gg.addColorStop(0, `rgba(120,240,255,${.95 * P.glow})`); gg.addColorStop(.55, `rgba(60,150,255,${.55 * P.glow})`); gg.addColorStop(1, 'rgba(60,120,255,0)'); c.fillStyle = gg; c.beginPath(); c.ellipse(0, 0, rx * .92, ry * .94 * sy, 0, 0, 7); c.fill(); }
      if (P.tear) { c.fillStyle = 'rgba(190,225,255,.75)'; c.beginPath(); c.ellipse(0, ry * .72, rx * .8, ry * .3 * P.tear, 0, 0, 7); c.fill(); }
      c.restore();
      if (flat) { c.lineWidth = r * .062; c.beginPath(); const tl = (P.lidTilt || 0) * s * ry; c.moveTo(-rx * 1.42, ly - tl); c.lineTo(rx * 1.42, ly + tl); c.stroke(); }
      else { const m = clamp((op - .3) / .5), q = lerp(.02, .82, m), th = lerp(.26, .36, m); c.fillStyle = D; c.beginPath(); c.moveTo(-rx * 1.28, ly + ry * q); c.quadraticCurveTo(-rx * 1.05, ly - ry * .1 * m, 0, ly - ry * lerp(-.1, .13, m)); c.quadraticCurveTo(rx * 1.05, ly - ry * .1 * m, rx * 1.28, ly + ry * q); c.quadraticCurveTo(rx * .8, ly + ry * lerp(.26, .72, m), 0, ly + ry * th); c.quadraticCurveTo(-rx * .8, ly + ry * lerp(.26, .72, m), -rx * 1.28, ly + ry * q); c.fill(); }
      c.fillStyle = '#fff'; if (op > .55) { c.beginPath(); c.arc(-rx * .27, Math.max(-ry * .3, ly + ry * .52), rx * .2, 0, 7); c.fill(); } c.beginPath(); c.arc(rx * .22, ry * .38, rx * .085, 0, 7); c.fill();
    }
    c.restore();
    const b = sp(s * .41, .06 + E.browY + (s > 0 ? E.asym : 0)); c.save(); c.translate(b[0], b[1]); c.scale(fx, 1); c.lineWidth = r * .078; c.lineCap = 'round'; c.strokeStyle = D; const hw = r * .29, yi = -E.browIn * r, yo = -E.browOut * r, ar = (E.browArc + (s > 0 ? E.asym * .8 : 0)) * r;
    c.beginPath(); c.moveTo(-s * hw, yi); c.quadraticCurveTo(0, (yi + yo) / 2 - ar * 1.6, s * hw, yo); c.stroke(); c.restore();
  }
  { const m = sp(P.mouthLon || 0, -.66); if (m[2] > .08) { c.save(); c.translate(m[0], m[1]); c.scale(clamp(Math.cos(yaw) * 1.05, .3, 1), 1); c.strokeStyle = c.fillStyle = D; c.lineCap = 'round'; c.lineJoin = 'round'; const w = E.mw * r, k = E.mc * r * .11, o = E.mo * r * .15;
      if (o < r * .02) { c.lineWidth = r * .075; c.beginPath(); c.moveTo(-w, -k * .55 + (E.asym > .08 ? k * .5 : 0)); c.quadraticCurveTo(0, k * 1.35, w, -k * .55 - (E.asym > .08 ? k * .8 : 0)); c.stroke(); }
      else { c.lineWidth = r * .05; c.beginPath(); if (E.mc > .4) { c.moveTo(-w, -o * .5); c.quadraticCurveTo(0, -o * .2, w, -o * .5); c.quadraticCurveTo(w * .8, o * 1.5, 0, o * 1.5); c.quadraticCurveTo(-w * .8, o * 1.5, -w, -o * .5); } else c.ellipse(0, 0, w * .8, o, 0, 0, 7); c.fill(); c.stroke(); if (E.mc > .4) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-w * .8, -o * .32); c.quadraticCurveTo(0, -o * .02, w * .8, -o * .32); c.lineTo(w * .7, o * .15); c.quadraticCurveTo(0, o * .42, -w * .7, o * .15); c.fill(); } }
      c.restore(); } }
  if (C.face) C.face(c, { r, sp, ink, yaw, pit }); if (P.face) P.face(c, { r, sp, ink, yaw, pit });
  if (C.glasses) for (const s of [-1, 1]) { const q = sp(s * .41, eyeLat); if (q[2] < .1) continue; const fx = clamp(Math.cos(s * .41 + yaw) * 1.08, .25, 1); c.strokeStyle = INK; c.lineWidth = r * .045; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(q[0] - r * .27 * fx, q[1] - r * .23, r * .54 * fx, r * .46, r * .1); c.fill(); c.stroke(); }
  c.restore();
  // outline then hair
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.strokeStyle = INK; c.lineWidth = ink; c.stroke();
  if (C.hair) {
    const HL = HAIRLINE[C.hair], pts = [], R = r * (curls ? 1.08 : 1.035);
    for (let i = 0; i <= 44; i++) { const a = -Math.PI / 2 + Math.PI * i / 44; let lon = a - yaw; lon = Math.atan2(Math.sin(lon), Math.cos(lon)); const lat = HL(Math.abs(lon), lon); const x = Math.sin(a) * Math.cos(lat), y0 = Math.sin(lat), z0 = Math.cos(a) * Math.cos(lat); pts.push([x * R, -(y0 * Math.cos(pit) + z0 * Math.sin(pit)) * R]); }
    const a1 = Math.atan2(pts[44][1], pts[44][0]), a0 = Math.atan2(pts[0][1], pts[0][0]), p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); pts.forEach(q => p.lineTo(q[0], q[1]));
    let e = a0; while (e > a1) e -= 2 * Math.PI; while (e < a1 - 2 * Math.PI) e += 2 * Math.PI; const n = curls ? 13 : 40;
    for (let i = 1; i <= n; i++) { const a = lerp(a1, e, i / n); if (curls) { const am = lerp(a1, e, (i - .5) / n); p.quadraticCurveTo(Math.cos(am) * R * 1.26, Math.sin(am) * R * 1.26, Math.cos(a) * R * 1.03, Math.sin(a) * R * 1.03); } else { const v = C.hair === 'short' ? 1 + .05 * Math.max(0, -Math.sin(a - .25 * Math.sin(yaw))) : 1.02; p.lineTo(Math.cos(a) * R * v, Math.sin(a) * R * v); } } p.closePath();
    const hg = c.createRadialGradient(-r * .3, -r * .75, r * .05, 0, -r * .2, r * 1.3); hg.addColorStop(0, mix(C.hairC, C.hairL, .55)); hg.addColorStop(.6, C.hairC); hg.addColorStop(1, mix(C.hairC, '#120a20', .35)); c.fillStyle = hg; c.fill(p); c.save(); c.clip(p); c.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const x = (-.55 + i * .17) * r - yaw * -r * .2; c.strokeStyle = i % 3 == 1 ? rgba(C.hairL, .65) : 'rgba(20,8,30,.35)'; c.lineWidth = r * (i % 3 == 1 ? .045 : .022); c.beginPath(); if (curls) c.arc(x * 1.2, -r * (.62 + .22 * hash(i)), r * .12, 2.6, 5.4); else { c.moveTo(x, -r * .93); c.quadraticCurveTo(x + r * .16, -r * .96, x + r * .34, -r * .8); } c.stroke(); }
    c.restore(); c.strokeStyle = INK; c.lineWidth = ink; c.lineJoin = 'round'; c.stroke(p);
  }
  if (C.after) C.after(c, { r, sp, ink, yaw, pit }); if (P.after) P.after(c, { r, sp, ink, yaw, pit });
}

// ---------- whole figure ----------
function figure(c, who, P, s) {
  const C = typeof who === 'string' ? CAST[who] : who, B = BODY[C.body]; let e = P.exp || 'neutral'; P = { ...P, exp: typeof e === 'string' ? EXP[e] : e };
  const ink = clamp(5.4 * Math.pow(s, .45), 1.1, 10.5) / s, by = P.bodyYaw || 0, sn = Math.sin(by), cs = Math.cos(by), back = cs < -.3, nar = lerp(.80, 1, Math.abs(cs)), bob = P.bob || 0, lean = P.lean || 0, hipX = P.hipX || 0, hip = [hipX, B.hip + bob];
  const up = (x, y) => { const dx = x, dy = y - B.hip, cl = Math.cos(lean), sl = Math.sin(lean); return [hip[0] + dx * cl - dy * sl, hip[1] + dx * sl + dy * cl]; };
  c.lineJoin = 'round';
  const legs = [['legL', -1], ['legR', 1]]; if (sn < 0) legs.reverse();
  const doLeg = ([k, sd]) => { if (P.noLegs) return; if (P.sit) { const hx = hipX + sd * 46 * nar, kk = (sd < 0 ? P.kickL : P.kickR) || 0, pa = limbPath([hx, -285], [hx + sd * 2, -160 - kk * .3], [hx, -44 - kk], B.legW * 1.02, B.legW * (.86 + kk * .002)); c.strokeStyle = INK; c.lineWidth = ink * 1.9; c.stroke(pa); c.fillStyle = C.pants; c.fill(pa); shoe(c, hx, -kk, 0, Math.abs(sn) < .2 ? 0 : sn, C, ink); return; } const l = P[k] || {}, f = l.foot || [sd * 44, 0], h = [hip[0] + sd * 42 * nar * (Math.abs(cs) * .75 + .25), hip[1] + 10], an = [f[0], f[1] - 44], len = (-B.hip - 54) / 2 * 1.004, q = ik(h, an, len, len, (l.bend ?? (sn < -.2 ? -1 : sn > .2 ? 1 : sd * .12)) * -1 * (Math.abs(sn) > .2 && Math.abs(sn) < .75 ? .45 : 1)), path = limbPath(h, q.k, q.e, B.legW, B.legW * .86);
    const g = c.createLinearGradient(h[0] - 45, 0, h[0] + 45, 0); g.addColorStop(0, C.pants); g.addColorStop(.6, mix(C.pants, C.pantsD, .35)); g.addColorStop(1, C.pantsD); c.strokeStyle = INK; c.lineWidth = ink * 1.9; c.stroke(path); c.fillStyle = g; c.fill(path); c.save(); c.clip(path);
    if (C.side) { c.strokeStyle = C.side; c.lineWidth = 13; c.beginPath(); path.mid.forEach((p, i) => { const o = B.legW * (Math.abs(sn) > .5 ? .02 : sd * .3); i ? c.lineTo(p[0] + o, p[1]) : c.moveTo(p[0] + o, p[1]); }); c.stroke(); } else { c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = 15; c.beginPath(); path.mid.forEach((p, i) => i ? c.lineTo(p[0] - 16, p[1]) : c.moveTo(p[0] - 16, p[1])); c.stroke(); }
    c.fillStyle = 'rgba(8,4,40,.28)'; c.fillRect(h[0] - 90, h[1] - 60, 180, 100); c.restore(); shoe(c, q.e[0], q.e[1] + 44, l.rot || 0, Math.abs(sn) < .2 ? 0 : sn, C, ink); };
  const part = P.part || 'all', wantBody = part !== 'arms', wantArms = part !== 'body';
  if (wantBody) legs.forEach(doLeg);
  // arms: nearer arm is drawn in front of the torso
  const arm = (k, sd) => { const a = P[k] || {}, S = up(sd * B.shW * nar * (.35 + .65 * Math.abs(cs)) + sn * 10, B.sh + 42), t = a.hand || [S[0] + sd * 34, S[1] + B.armU + B.armL - 26], q = ik(S, t, B.armU, B.armL, a.bend ?? sd * -1), sl = C.sleeve || C.col, sd2 = C.sleeveD || C.dk, wr = q.e, ang = a.ang ?? Math.atan2(wr[1] - q.k[1], wr[0] - q.k[0]), ux = Math.cos(Math.atan2(wr[1] - q.k[1], wr[0] - q.k[0])), uy = Math.sin(Math.atan2(wr[1] - q.k[1], wr[0] - q.k[0])), hs = a.hs || (C.body === 'tall' ? 1.16 : C.body === 'hero' ? 1.02 : .95);
    HANDS.glove = a.glove === undefined ? C.glove : a.glove; hand(c, wr[0] + ux * 10, wr[1] + uy * 10, ang, a.pose || 'rest', a.side ?? sd, ink, hs); HANDS.glove = null; const path = limbPath(S, q.k, wr, B.armW, B.armW * .88); c.strokeStyle = INK; c.lineWidth = ink * 1.9; c.stroke(path); c.fillStyle = sl; c.fill(path); c.save(); c.clip(path); c.lineCap = 'round';
    for (const [o, w, col] of [[15, .52, rgba(sd2, .5)], [21, .28, rgba(sd2, .55)], [-20, .13, rgba(C.sleeve ? '#fff8ea' : C.lt, .32)]]) { c.strokeStyle = col; c.lineWidth = B.armW * w; c.beginPath(); path.mid.forEach((p, i) => i ? c.lineTo(p[0] + o, p[1] + 4) : c.moveTo(p[0] + o, p[1] + 4)); c.stroke(); }
    c.strokeStyle = rgba(sd2, .95); c.lineWidth = 3.2; const kx = q.k[0], ky = q.k[1]; for (const [dx, dy, l] of [[-24, -14, 30], [-8, 12, 34], [10, -22, 22]]) { c.beginPath(); c.moveTo(kx + dx, ky + dy); c.quadraticCurveTo(kx + dx + l * .5, ky + dy + 11, kx + dx + l, ky + dy - 5); c.stroke(); }
    // cuff
    c.translate(wr[0], wr[1]); c.rotate(Math.atan2(uy, ux)); const cw = B.armW; c.fillStyle = C.top === 'varsity' ? C.col : C.dk; c.fillRect(-26, -cw, 90, cw * 2); c.strokeStyle = INK; c.lineWidth = ink * .85; c.beginPath(); c.moveTo(-26, -cw); c.quadraticCurveTo(-18, 0, -26, cw); c.stroke(); if (C.top === 'varsity') { c.strokeStyle = C.trim; c.lineWidth = 7; c.beginPath(); c.moveTo(-6, -cw); c.quadraticCurveTo(2, 0, -6, cw); c.stroke(); } else { c.strokeStyle = rgba(C.lt, .4); c.lineWidth = 2.4; for (let i = -4; i < 5; i++) { c.beginPath(); c.moveTo(-14, i * 9); c.lineTo(20, i * 9); c.stroke(); } }
    c.restore(); };
  const far = sn > 0 ? [['armR', 1]] : [['armL', -1]], near = sn > 0 ? [['armL', -1]] : [['armR', 1]]; const farBack = Math.abs(sn) > .28; const fronts = P.front || {}; const order = [...far, ...near];
  const isBack = ([k]) => fronts[k] === false || (fronts[k] === undefined && farBack && k === far[0][0]);
  if (wantArms) order.filter(isBack).forEach(a => arm(...a));
  // hood behind the head
  const hd = up(0, B.headY); hd[0] += (P.headX || 0); hd[1] += (P.headY || 0);
  if (wantBody) {
  if (C.top === 'hoodie' && !back) { const n = up(0, B.sh - 8); c.save(); c.translate(n[0], n[1]); c.rotate(lean); c.beginPath(); c.moveTo(-B.r * .92 - sn * 14, 22); c.bezierCurveTo(-B.r * 1.16 - sn * 26, -44, -B.r * .86 - sn * 20, -96, -B.r * .5, -70); c.lineTo(B.r * .5, -70); c.bezierCurveTo(B.r * .86 - sn * 20, -96, B.r * 1.16 - sn * 26, -44, B.r * .92 - sn * 14, 22); c.closePath(); c.fillStyle = mix(C.col, C.dk, .5); c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(); c.restore(); }
  if (P.pack) { const n = up(-sn * 95, B.sh + 130); c.save(); c.translate(n[0], n[1]); c.rotate(lean); c.beginPath(); c.roundRect(-72, -118, 144, 236, 46); c.fillStyle = '#1d2a66'; c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(); c.strokeStyle = C.trim || '#8fa0d8'; c.lineWidth = 9; c.beginPath(); c.moveTo(-sn * 52 - 4, -20); c.lineTo(-sn * 52 + 4, 34); c.stroke(); c.restore(); }
  if (C.hair === 'long') { const r = B.r; c.save(); c.translate(hd[0], hd[1]); c.rotate(lean * .45 + (P.tilt || 0)); c.beginPath(); c.moveTo(-r * 1.02, -r * .2); c.bezierCurveTo(-r * 1.3, r * .8, -r * 1.05, r * 1.5, -r * .75, r * 1.75); c.lineTo(r * .75, r * 1.75); c.bezierCurveTo(r * 1.05, r * 1.5, r * 1.3, r * .8, r * 1.02, -r * .2); c.closePath(); c.fillStyle = mix(C.hairC, '#120a20', .25); c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke();  c.restore(); }
  // torso
  c.save(); c.translate(hip[0], hip[1]); c.rotate(lean); c.translate(0, -B.hip); const sw = P.sway || 0, a = B.shW * nar, b = B.hemW * nar, y0 = B.sh, y1 = B.hem, md = lerp(y0, y1, .62), T = new Path2D(); T.moveTo(-a * .55, y0 - 6); T.quadraticCurveTo(-a * 1.02, y0 + 4, -a * 1.1, y0 + 62); T.quadraticCurveTo(-b * 1.12, md, -b + sw, y1 - 22); T.quadraticCurveTo(-b * .96 + sw, y1 + 2, -b * .7 + sw, y1 + 6); T.quadraticCurveTo(sw, y1 + 15, b * .7 + sw, y1 + 6); T.quadraticCurveTo(b * .96 + sw, y1 + 2, b + sw, y1 - 22); T.quadraticCurveTo(b * 1.12, md, a * 1.1, y0 + 62); T.quadraticCurveTo(a * 1.02, y0 + 4, a * .55, y0 - 6); T.closePath();
  const tg = c.createLinearGradient(-b, y0, b, y1); tg.addColorStop(0, mix(C.col, C.lt, .22)); tg.addColorStop(.4, C.col); tg.addColorStop(1, mix(C.col, C.dk, .75)); c.fillStyle = tg; c.fill(T); c.save(); c.clip(T);
  const sh = c.createRadialGradient(0, y0 - 10, 20, 0, y0 - 10, B.r * 1.15); sh.addColorStop(0, 'rgba(10,5,60,.42)'); sh.addColorStop(1, 'rgba(10,5,60,0)'); c.fillStyle = sh; c.fillRect(-200, y0 - 40, 400, 240); const cx = sn * a * .62; c.lineCap = 'round';
  c.strokeStyle = rgba(C.dk, .9); c.lineWidth = 3.4; for (const [x, y, l, k] of [[-62, y0 + 120, 60, 14], [40, y0 + 170, 46, -12], [-80, y1 - 74, 40, -20], [58, y1 - 90, 34, 18]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + k, y + l / 2, x + k * .4, y + l); c.stroke(); }
  c.strokeStyle = rgba(C.lt, .4); c.lineWidth = 8; c.beginPath(); c.moveTo(-a * .86, y0 + 80); c.lineTo(-a * .74, y0 + 124); c.stroke();
  // hem band
  c.beginPath(); c.moveTo(-b * 1.2 + sw, y1 - 32); c.quadraticCurveTo(sw, y1 - 20, b * 1.2 + sw, y1 - 32); c.lineTo(b * 1.3 + sw, y1 + 40); c.lineTo(-b * 1.3 + sw, y1 + 40); c.closePath(); c.fillStyle = C.top === 'varsity' ? C.dk : mix(C.col, C.dk, .55); c.fill(); c.strokeStyle = INK; c.lineWidth = ink * .85; c.stroke();
  if (C.top === 'varsity') { c.strokeStyle = C.trim; c.lineWidth = 7; c.beginPath(); c.moveTo(-b * 1.2 + sw, y1 - 15); c.quadraticCurveTo(sw, y1 - 3, b * 1.2 + sw, y1 - 15); c.stroke(); } else { c.strokeStyle = rgba(C.lt, .3); c.lineWidth = 2.4; for (let i = -9; i < 10; i++) { c.beginPath(); c.moveTo(i * 13 + sw, y1 - 20); c.lineTo(i * 13 + sw, y1 + 4); c.stroke(); } }
  if (C.top === 'hoodie' && !back) { const px = cx, k = lerp(.55, 1, Math.abs(cs)), py = lerp(y0, y1, .52), pb = y1 - 44; c.beginPath(); c.moveTo(px - 44 * k, py); c.lineTo(px + 44 * k, py); c.lineTo(px + 82 * k, py + 62); c.lineTo(px + 82 * k, pb); c.lineTo(px - 82 * k, pb); c.lineTo(px - 82 * k, py + 62); c.closePath(); c.fillStyle = mix(C.col, C.lt, .1); c.fill(); c.strokeStyle = INK; c.lineWidth = ink * .9; c.stroke(); c.strokeStyle = C.trim; c.lineWidth = 5; c.setLineDash([12, 9]); for (const z of [-1, 1]) { c.beginPath(); c.moveTo(px + z * 40 * k, py + 13); c.lineTo(px + z * 71 * k, py + 65); c.lineTo(px + z * 71 * k, pb - 8); c.stroke(); } c.setLineDash([]); }
  if (C.top === 'varsity') { if (!back) { const zx = cx; c.strokeStyle = INK; c.lineWidth = ink; c.beginPath(); c.moveTo(zx, y0 - 10); c.quadraticCurveTo(zx + sn * 16, (y0 + y1) / 2, zx + sw, y1 + 20); c.stroke(); for (let i = 0; i < 6; i++) { const y = lerp(y0 + 40, y1 - 52, i / 5); c.beginPath(); c.arc(zx + 13 + sn * 8 * Math.sin(i / 5 * 3), y, 6.4, 0, 7); c.fillStyle = '#fff3e6'; c.fill(); c.lineWidth = ink * .6; c.stroke(); } const bx = cx + 62 * Math.abs(cs) + 6; c.beginPath(); c.moveTo(bx - 25, y0 + 66); c.lineTo(bx + 25, y0 + 66); c.lineTo(bx + 25, y0 + 98); c.lineTo(bx, y0 + 130); c.lineTo(bx - 25, y0 + 98); c.closePath(); c.fillStyle = '#f6e8d4'; c.fill(); c.lineWidth = ink * .7; c.stroke(); c.strokeStyle = '#a8344a'; c.lineWidth = 9; c.beginPath(); c.moveTo(bx - 12, y0 + 98); c.lineTo(bx + 13, y0 + 80); c.stroke(); c.strokeStyle = C.trim; c.lineWidth = 11; for (const z of [-1, 1]) { c.beginPath(); c.moveTo(cx + z * 78, y1 - 110); c.lineTo(cx + z * 56, y1 - 56); c.stroke(); } } else { c.fillStyle = C.trim; c.fillRect(-150, y0 + 78, 300, 11); c.fillRect(-150, y0 + 104, 300, 18); } c.strokeStyle = C.trim; c.lineWidth = 9; for (const z of [-1, 1]) { c.beginPath(); c.moveTo(z * a * .42, y0 - 6); c.quadraticCurveTo(z * a * .9, y0 + 18, z * a * 1.0, y0 + 90); c.stroke(); } }
  if (C.top === 'sweater' && !back) { c.strokeStyle = rgba(C.dk, .9); c.lineWidth = 5; c.beginPath(); c.arc(cx * .6, y0 - 26, 58, .35, Math.PI - .35); c.stroke(); }
  if (C.deco) C.deco(c, { y0, y1, a, b, cx, sn, cs, back, ink }); if (P.deco) P.deco(c, { y0, y1, a, b, cx, sn, cs, back, ink });
  c.restore(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(T);
  if (C.top === 'hoodie' && !back) { // collar and drawstrings
    c.save(); c.translate(sn * 34, 0); c.beginPath(); c.moveTo(-B.r * .72, y0 - 22); c.quadraticCurveTo(-B.r * .3, y0 + 40, 0, y0 + 34); c.quadraticCurveTo(B.r * .3, y0 + 40, B.r * .72, y0 - 22); c.quadraticCurveTo(0, y0 - 60, -B.r * .72, y0 - 22); c.closePath(); c.fillStyle = mix(C.col, C.dk, .4); c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(); const sg = P.string || 0; for (const z of [-1, 1]) { const x = z * 27, q = sg * (z > 0 ? 1 : .8); const Q = () => { c.beginPath(); c.moveTo(x, y0 + 14); c.bezierCurveTo(x - 13 + q * 6, y0 + 42, x - 12 + q * 12, y0 + 56, x + 3 + q * 17, y0 + 66); c.quadraticCurveTo(x + 13 + q * 21, y0 + 78, x + 2 + q * 24, y0 + 100); }; c.lineCap = 'round'; Q(); c.strokeStyle = INK; c.lineWidth = 13 + ink * 2; c.stroke(); Q(); c.strokeStyle = C.trim; c.lineWidth = 13; c.stroke(); Q(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3.5; c.stroke(); c.save(); c.translate(x + 2 + q * 24, y0 + 98); c.rotate(-q * .3 + .08); c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.lineTo(14, 32); c.lineTo(-14, 32); c.closePath(); c.fillStyle = '#5fd0e2'; c.fill(); c.strokeStyle = INK; c.lineWidth = ink * .85; c.stroke(); c.beginPath(); c.moveTo(-11, 9); c.lineTo(11, 9); c.stroke(); c.restore(); } c.restore(); }
  c.restore();
  }
  const headDraw = () => { if (wantBody) headDraw_(); }, headDraw_ = () => { c.save(); c.translate(hd[0], hd[1]); c.rotate(lean * .45 + (P.tilt || 0)); head(c, C, B, P, ink); c.restore(); };
  const fr = order.filter(x => !isBack(x)), over = fr.filter(([k]) => fronts[k] === 'over');
  if (wantArms) fr.filter(([k]) => fronts[k] !== 'over').forEach(x => arm(...x)); if (P.prop) P.prop(c, ink, 'mid'); headDraw();
  if (wantBody && C.top === 'hoodie' && back) { const n = up(0, B.sh - 40); c.save(); c.translate(n[0], n[1]); c.beginPath(); c.moveTo(-B.r * .8, -34); c.quadraticCurveTo(0, 4, B.r * .8, -34); c.bezierCurveTo(B.r * .96, 50, B.r * .5, 128, 0, 130); c.bezierCurveTo(-B.r * .5, 128, -B.r * .96, 50, -B.r * .8, -34); c.closePath(); c.fillStyle = C.col; c.fill(); c.strokeStyle = INK; c.lineWidth = ink; c.stroke(); c.strokeStyle = rgba(C.dk, .9); c.lineWidth = 4; c.beginPath(); c.moveTo(0, 8); c.lineTo(0, 118); c.stroke(); c.restore(); }
  if (wantArms) over.forEach(x => arm(...x)); if (P.prop) P.prop(c, ink, 'top');
}

// ---------- placing a figure in the 3D set ----------
function xform(cam, who, x, z, y = 0) { const C = typeof who === 'string' ? CAST[who] : who, h = 1.3; const f = cam.pt([x, y, z]), t = cam.pt([x, y + h, z]); const dx = t[0] - f[0], dy = t[1] - f[1], s = Math.hypot(dx, dy) / 800, rot = Math.atan2(dx, -dy); return { x: f[0], y: f[1], s, rot, d: f[2] }; }
function local(cam, X, p) { const q = cam.pt(p), dx = (q[0] - X.x) / X.s, dy = (q[1] - X.y) / X.s, c = Math.cos(-X.rot), s = Math.sin(-X.rot); return [dx * c - dy * s, dx * s + dy * c]; }
const toScreen = (X, p) => { const c = Math.cos(X.rot), s = Math.sin(X.rot); return [X.x + (p[0] * c - p[1] * s) * X.s, X.y + (p[0] * s + p[1] * c) * X.s]; };
/* place(ctx, cam, who, {x,z,y,scale}, pose, light) light: {tint,'#hex',amt, sun:0..1, shade:0..1} */
function place(ctx, cam, who, at, pose, L = {}) {
  const X = xform(cam, who, at.x, at.z, at.y || 0); if (X.d < .25) return X; const s = X.s * (at.scale || 1); X.s = s; const l = layer('char'), c = l.c;
  if (at.shadow !== false) { const g = cam.pt([at.x, 0, at.z]); ctx.save(); ctx.translate(g[0], g[1]); ctx.rotate(X.rot); const w = 150 * s, h = Math.max(3, w * clamp(cam.y / X.d, .05, .5)); const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); sg.addColorStop(0, 'rgba(50,14,60,.5)'); sg.addColorStop(.6, 'rgba(50,14,60,.26)'); sg.addColorStop(1, 'rgba(50,14,60,0)'); ctx.scale(w, h); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore(); }
  c.save(); c.translate(X.x, X.y); c.rotate(X.rot); c.scale(s, s); figure(c, who, pose, s); c.restore();
  // lighting pass, only on painted pixels
  c.globalCompositeOperation = 'source-atop'; const top = toScreen(X, [0, -800])[1], bot = X.y; if (L.tint) { c.fillStyle = rgba(L.tint, L.amt ?? .15); c.fillRect(0, 0, W, H); }
  if (L.shade !== 0) { const g = c.createLinearGradient(X.x - 170 * s, 0, X.x + 170 * s, 0); g.addColorStop(0, 'rgba(255,240,215,.10)'); g.addColorStop(.45, 'rgba(255,240,215,0)'); g.addColorStop(1, `rgba(40,10,70,${L.shade ?? .16})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  if (L.sun) { const y = lerp(bot, top, L.sunY ?? .42), g = c.createLinearGradient(0, y - 60 * s, 0, y + 30 * s); g.addColorStop(0, 'rgba(255,214,150,0)'); g.addColorStop(1, `rgba(255,214,150,${.11 * L.sun})`); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.save(); c.translate(X.x, y); c.rotate(-.12); c.translate(-X.x, -y); c.fillRect(-W, y - 60 * s, 3 * W, 2 * H); c.restore(); }
  c.globalCompositeOperation = 'source-over';
  if (at.reflect !== false && Math.abs(X.y) < H * 3) { ctx.save(); ctx.globalAlpha = .17 * (at.reflectAmt ?? 1); ctx.translate(0, 2 * X.y - 4 * s); ctx.scale(1, -1); ctx.drawImage(l.cv, 0, 0); ctx.restore(); }
  ctx.save(); if (at.blur) ctx.filter = `blur(${at.blur}px)`; ctx.globalAlpha = at.alpha ?? 1; ctx.drawImage(l.cv, 0, 0); ctx.restore(); return X;
}
// ---------- walk cycles ----------
// front-view walk: ph in steps; returns leg/arm/body channels
function walkFront(ph, amp = 1) {
  const p = ph * Math.PI, L = {}, f = (o, sd) => { const a = p + o, lift = Math.max(0, Math.sin(a)); return { foot: [sd * 34 + Math.cos(a) * 3 * sd, -lift * 46 * amp - (Math.cos(a) < 0 ? 0 : 0)], rot: sd * lift * .1 }; };
  L.legL = f(0, -1); L.legR = f(Math.PI, 1); const st = Math.abs(Math.sin(p)); L.bob = 12 * amp * (1 - st); L.hipX = Math.sin(p) * 9 * amp; L.lean = Math.sin(p) * .028 * amp; L.sway = -Math.sin(p - .7) * 9 * amp; L.string = Math.sin(p - 1.1) * .55 * amp; L.tilt = -Math.sin(p - .5) * .03 * amp; const d = Math.sin(p); L.aL = d * 20 * amp; L.aR = -d * 20 * amp; return L;
}
// side-view walk with planted feet: dist in local units travelled, dir ±1, stride in local units
function walkSide(dist, dir, stride = 230, B = BODY.tall) {
  const cyc = dist / (stride * 2), f = o => { const u = ((cyc + o) % 1 + 1) % 1; if (u < .5) return { foot: [dir * stride * (.5 - 2 * u), 0], rot: u < .08 ? -dir * (.08 - u) * 3 : u > .42 ? dir * (u - .42) * 4 : 0 }; const v = (u - .5) * 2, e = v * v * (3 - 2 * v); return { foot: [dir * stride * (-.5 + e), -Math.sin(v * Math.PI) * 62], rot: dir * lerp(.35, -.24, v) }; };
  const a = cyc * 2 * Math.PI; return { legL: f(0), legR: f(.5), bob: -Math.abs(Math.sin(a + .4)) * 14 + 6, swing: Math.sin(a), sway: Math.sin(a * 2) * 5, lean: dir * .05 };
}
module.exports = { CAST, BODY, EXP, UNIT, blend, blink, figure, place, xform, local, toScreen, walkFront, walkSide, hand, limbPath, cap, head, ik, HANDS };
