// ===== CARTOON TRADING ENGINE v2 — "AARAV KI KAHANI" brand look =====
// Canvas 2D, 1080x1920. Brand: midnight navy + amber gold, green = profit, red = loss.
const W = 1080, H = 1920;
const FH = '"Anton","Impact",sans-serif';
const FB = '"Poppins","Montserrat",sans-serif';
const B = { amber: '#ffb83d', amber2: '#ff8a1f', green: '#2fe07a', red: '#ff4a5a', ink: '#17111d', cream: '#fff6e8', night: '#0b1626', teal: '#14c8c0' };
const clamp01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = k => 1 - Math.pow(1 - clamp01(k), 3);
const eio = k => { k = clamp01(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const back = k => { k = clamp01(k); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function lg(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(s[0], s[1])); return g; }
function rg(c, x, y, r0, r1, stops) { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; }
function glow(c, x, y, r, col, a) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = rg(c, x, y, 0, r, [[0, col], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
const CACHE = {};
function cached(key, fn, w = W, h = H) { if (!CACHE[key]) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); CACHE[key] = cv; } return CACHE[key]; }

// ---------- BACKGROUNDS ----------
function skyline(c, x0, x1, yb, seed, col, winA) {
  let x = x0, i = 0;
  while (x < x1) { const w = 50 + rnd(seed + i) * 70, h = 80 + rnd(seed + i * 3.1) * 260; c.fillStyle = col; c.fillRect(x, yb - h, w, h);
    if (winA) for (let wy = yb - h + 14; wy < yb - 10; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 16) if (rnd(wx * 1.3 + wy * .7 + seed) > .62) { c.fillStyle = `rgba(255,${190 + rnd(wx + wy) * 50 | 0},110,${winA})`; c.fillRect(wx, wy, 7, 10); }
    x += w + 4; i++; }
}
function bedroomStatic(c) {
  // wall
  c.fillStyle = lg(c, 0, 0, 0, 1400, [[0, '#22325a'], [1, '#18213d']]); c.fillRect(0, 0, W, 1400);
  c.globalAlpha = .05; c.fillStyle = '#fff'; for (let x = 0; x < W; x += 54) c.fillRect(x, 0, 2, 1400); c.globalAlpha = 1;
  // window
  const wx = 110, wy = 250, ww = 430, wh = 600;
  c.fillStyle = lg(c, 0, wy, 0, wy + wh, [[0, '#0a1433'], [.7, '#24386e'], [1, '#3b4c86']]); c.fillRect(wx, wy, ww, wh);
  c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.3 + rnd(i) * .6})`; c.fillRect(wx + rnd(i * 2) * ww, wy + rnd(i * 3) * wh * .5, 2.5, 2.5); }
  c.fillStyle = rg(c, wx + 320, wy + 120, 0, 150, [[0, 'rgba(255,240,200,.5)'], [1, 'rgba(255,240,200,0)']]); c.fillRect(wx, wy, ww, wh);
  c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(wx + 320, wy + 120, 44, 0, 7); c.fill();
  c.fillStyle = '#22325a'; c.beginPath(); c.arc(wx + 338, wy + 108, 40, 0, 7); c.fill();
  skyline(c, wx - 20, wx + ww + 20, wy + wh, 3, '#1b2650', .55); skyline(c, wx - 40, wx + ww + 40, wy + wh + 10, 9, '#111a3a', .8);
  c.restore();
  c.strokeStyle = '#6a4a35'; c.lineWidth = 26; c.strokeRect(wx, wy, ww, wh); c.lineWidth = 14; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * .45); c.lineTo(wx + ww, wy + wh * .45); c.stroke();
  c.fillStyle = '#7a5640'; c.fillRect(wx - 40, wy + wh + 8, ww + 80, 26);
  // curtains
  [[wx - 70, 1], [wx + ww - 40, -1]].forEach(([cx, d]) => { c.fillStyle = lg(c, cx, 0, cx + 110, 0, [[0, '#5d1d3a'], [.5, '#8a2f55'], [1, '#4a1630']]); c.beginPath(); c.moveTo(cx, 200); c.lineTo(cx + 110, 200); c.quadraticCurveTo(cx + 110 - d * 30, 600, cx + 120, 1000); c.lineTo(cx - 10, 1000); c.quadraticCurveTo(cx + d * 20, 600, cx, 200); c.fill(); });
  c.fillStyle = '#a07a55'; c.fillRect(wx - 100, 190, ww + 200, 16);
  // poster
  c.save(); c.translate(820, 430); c.rotate(.04); c.fillStyle = '#0f0f1a'; c.fillRect(-120, -160, 240, 320); c.strokeStyle = '#e9e2d0'; c.lineWidth = 8; c.strokeRect(-120, -160, 240, 320);
  c.fillStyle = B.amber; c.font = `64px ${FH}`; c.textAlign = 'center'; c.fillText('DREAM', 0, -70); c.fillText('BIG', 0, 0);
  c.fillStyle = '#ff6a3d'; c.beginPath(); c.moveTo(-80, 100); c.quadraticCurveTo(-40, 40, 30, 50); c.lineTo(80, 70); c.lineTo(85, 100); c.closePath(); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.arc(-45, 104, 16, 0, 7); c.arc(50, 104, 16, 0, 7); c.fill(); c.restore();
  // shelf
  c.fillStyle = '#7a5640'; c.fillRect(640, 760, 380, 18); const bc = ['#e85d4a', '#3fa7d6', '#f2c14e', '#5fb36b', '#9b6bd6', '#e98bb5'];
  for (let i = 0; i < 9; i++) { const h = 70 + rnd(i + 4) * 40; c.fillStyle = bc[i % 6]; c.fillRect(660 + i * 30, 760 - h, 26, h); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(660 + i * 30 + 18, 760 - h, 8, h); }
  c.fillStyle = '#c26b3d'; c.fillRect(950, 715, 50, 45); c.fillStyle = '#3f9a52'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(975 + (i - 2) * 12, 700 - Math.abs(i - 2) * -6, 12, 34, (i - 2) * .4, 0, 7); c.fill(); }
  // wall clock
  c.fillStyle = '#efe6d2'; c.beginPath(); c.arc(640, 300, 62, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#3a2a24'; c.stroke();
  // floor
  c.fillStyle = lg(c, 0, 1380, 0, H, [[0, '#4a3328'], [1, '#2a1c18']]); c.fillRect(0, 1380, W, H - 1380);
  c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 3; for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 40, 1380); c.lineTo(540 + i * 230, H); c.stroke(); }
  for (let y = 1420, k = 0; y < H; y += 40 + k * 14, k++) { c.globalAlpha = .25; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = '#3a2a24'; c.fillRect(0, 1372, W, 16);
  // rug
  c.fillStyle = '#7d2f3f'; c.beginPath(); c.ellipse(560, 1700, 420, 120, 0, 0, 7); c.fill(); c.strokeStyle = '#c9a24a'; c.lineWidth = 6; c.beginPath(); c.ellipse(560, 1700, 380, 100, 0, 0, 7); c.stroke();
  // bed (right)
  c.fillStyle = '#4a3328'; c.fillRect(700, 1080, 30, 330); c.fillStyle = '#5b3f30'; rr(c, 690, 1060, 420, 60, 18); c.fill();
  c.fillStyle = '#e9e4f0'; rr(c, 720, 1250, 400, 120, 30); c.fill();
  c.fillStyle = '#fafafa'; rr(c, 760, 1180, 220, 100, 40); c.fill(); c.fillStyle = 'rgba(0,0,0,.08)'; rr(c, 760, 1250, 220, 30, 15); c.fill();
  c.fillStyle = lg(c, 0, 1270, 0, 1420, [[0, '#3d6fd1'], [1, '#2a4e9e']]); c.beginPath(); c.moveTo(860, 1270); c.quadraticCurveTo(980, 1250, 1100, 1280); c.lineTo(1100, 1420); c.lineTo(760, 1420); c.quadraticCurveTo(780, 1320, 860, 1270); c.fill();
  // desk (left)
  c.fillStyle = '#6e4b37'; c.fillRect(-20, 1170, 500, 34); c.fillStyle = '#563a2b'; c.fillRect(-20, 1204, 500, 20); c.fillRect(20, 1224, 26, 220); c.fillRect(420, 1224, 26, 220);
  // lamp
  c.fillStyle = '#2c2c38'; c.fillRect(60, 1150, 60, 20); c.strokeStyle = '#2c2c38'; c.lineWidth = 10; c.beginPath(); c.moveTo(90, 1150); c.lineTo(120, 1010); c.lineTo(70, 960); c.stroke();
  c.fillStyle = '#e0a630'; c.beginPath(); c.moveTo(30, 990); c.lineTo(110, 930); c.lineTo(135, 975); c.lineTo(60, 1030); c.fill();
}
function laptopScreenFrame(c, x, y, w, h) { c.fillStyle = '#20232c'; rr(c, x - 14, y - 14, w + 28, h + 28, 14); c.fill(); c.fillStyle = '#2c303b'; c.beginPath(); c.moveTo(x - 50, y + h + 14); c.lineTo(x + w + 50, y + h + 14); c.lineTo(x + w + 80, y + h + 40); c.lineTo(x - 80, y + h + 40); c.fill(); }
function bedroom(c, t, o = {}) {
  c.drawImage(cached('bed', bedroomStatic), 0, 0);
  // clock hands
  const ch = o.clock || [11, 45]; c.save(); c.translate(640, 300); c.strokeStyle = '#1a1220'; c.lineCap = 'round';
  c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); const ha = (ch[0] % 12 + ch[1] / 60) / 12 * 6.283; c.lineTo(Math.sin(ha) * 30, -Math.cos(ha) * 30); c.stroke();
  c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); const ma = ch[1] / 60 * 6.283; c.lineTo(Math.sin(ma) * 46, -Math.cos(ma) * 46); c.stroke();
  c.strokeStyle = B.red; c.lineWidth = 2; const sa = t * 6.283 / 60 * 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(sa) * 50, -Math.cos(sa) * 50); c.stroke(); c.restore();
  // fairy lights
  for (let i = 0; i < 22; i++) { const x = 40 + i * 48, y = 150 + Math.sin(i / 21 * Math.PI) * 60; const tw = .55 + .45 * Math.sin(t * 3 + i * 1.7); const col = ['#ffcf6b', '#ff8fb1', '#8fe3ff'][i % 3];
    glow(c, x, y + 10, 46, col, .35 * tw); c.fillStyle = col; c.beginPath(); c.arc(x, y + 10, 7, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(30,30,30,.7)'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 22; i++) { const x = 40 + i * 48, y = 150 + Math.sin(i / 21 * Math.PI) * 60; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  // rain on window
  if (o.rain) { c.save(); c.beginPath(); c.rect(110, 250, 430, 600); c.clip(); c.strokeStyle = 'rgba(190,210,255,.45)'; c.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = 110 + rnd(i) * 430, y = 250 + ((rnd(i * 7) * 600 + t * 900) % 640) - 20; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 34); c.stroke(); } c.restore(); }
  // laptop on desk
  if (o.laptop !== false) { const lx = 150, ly = 1030, lw = 250, lh = 150; laptopScreenFrame(c, lx, ly - 10, lw, lh - 10);
    c.fillStyle = '#0b1220'; c.fillRect(lx, ly - 10, lw, lh - 10); if (o.screen) { c.save(); c.beginPath(); c.rect(lx, ly - 10, lw, lh - 10); c.clip(); o.screen(c, lx, ly - 10, lw, lh - 10, t); c.restore(); }
    glow(c, lx + lw / 2, ly + 60, 380, o.screenGlow || '#4fa3ff', .22); }
  // lamp light
  glow(c, 80, 1080, 420, '#ffb55a', o.lampA ?? .35);
}
function town(c, t) {
  c.drawImage(cached('town', c2 => {
    c2.fillStyle = lg(c2, 0, 0, 0, 1300, [[0, '#4fa7e8'], [.6, '#9fd3f2'], [1, '#ffe2b8']]); c2.fillRect(0, 0, W, 1300);
    c2.fillStyle = rg(c2, 820, 520, 0, 380, [[0, 'rgba(255,236,170,.95)'], [.25, 'rgba(255,220,140,.5)'], [1, 'rgba(255,220,140,0)']]); c2.fillRect(0, 0, W, 1300);
    c2.fillStyle = '#fff8e0'; c2.beginPath(); c2.arc(820, 520, 70, 0, 7); c2.fill();
    for (let i = 0; i < 5; i++) { c2.fillStyle = 'rgba(255,255,255,.85)'; const x = rnd(i) * W, y = 160 + rnd(i + 9) * 260; c2.beginPath(); c2.ellipse(x, y, 110, 34, 0, 0, 7); c2.ellipse(x + 60, y - 22, 70, 36, 0, 0, 7); c2.fill(); }
    skyline(c2, -20, W + 20, 1050, 21, '#a9b9d6', 0); skyline(c2, -40, W + 40, 1130, 33, '#7f93b8', 0);
    // houses row
    const hc = ['#f2c48d', '#e88d67', '#9fc7a4', '#f4e3b1', '#d89cc0', '#8fb8de'];
    for (let i = 0; i < 6; i++) { const x = -30 + i * 190, w = 180, h = 260 + rnd(i + 40) * 160; c2.fillStyle = hc[i]; c2.fillRect(x, 1300 - h, w, h); c2.fillStyle = 'rgba(0,0,0,.1)'; c2.fillRect(x + w - 30, 1300 - h, 30, h);
      c2.fillStyle = '#5b4a3f'; c2.fillRect(x - 6, 1300 - h - 12, w + 12, 16);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const yy = 1300 - h + 40 + r * 80; if (yy > 1220) continue; c2.fillStyle = '#3b5878'; c2.fillRect(x + 30 + k * 80, yy, 44, 54); c2.fillStyle = '#fff'; c2.fillRect(x + 30 + k * 80, yy + 50, 44, 6); } }
    // chai stall
    c2.fillStyle = '#6b4a2f'; c2.fillRect(80, 1140, 300, 170); [0, 1, 2, 3, 4, 5].forEach(k => { c2.fillStyle = k % 2 ? '#fff' : '#e8483f'; c2.beginPath(); c2.moveTo(60 + k * 57, 1100); c2.lineTo(117 + k * 57, 1100); c2.lineTo(117 + k * 57, 1150); c2.quadraticCurveTo(88 + k * 57, 1172, 60 + k * 57, 1150); c2.fill(); });
    c2.fillStyle = B.amber; c2.font = `44px ${FH}`; c2.textAlign = 'center'; c2.fillText('CHAI', 230, 1230);
    // poles + wires
    c2.strokeStyle = '#3a3a44'; c2.lineWidth = 12; [480, 1010].forEach(x => { c2.beginPath(); c2.moveTo(x, 1320); c2.lineTo(x, 700); c2.stroke(); c2.fillRect?.call; c2.fillStyle = '#3a3a44'; c2.fillRect(x - 50, 720, 100, 10); });
    c2.lineWidth = 2.5; for (let k = 0; k < 3; k++) { c2.beginPath(); c2.moveTo(-10, 760 + k * 14); c2.quadraticCurveTo(245, 830 + k * 14, 480, 730 + k * 4); c2.quadraticCurveTo(745, 800 + k * 14, 1010, 730 + k * 4); c2.quadraticCurveTo(1060, 760, 1100, 750 + k * 10); c2.stroke(); }
    // road
    c2.fillStyle = '#c9b79a'; c2.fillRect(0, 1300, W, 110); c2.fillStyle = '#8a7f74'; c2.fillRect(0, 1400, W, H - 1400);
    c2.fillStyle = '#5f5750'; c2.fillRect(0, 1400, W, 14); c2.fillStyle = '#f1e6c8'; for (let x = 0; x < W; x += 180) c2.fillRect(x + 20, 1690, 110, 16);
  }), 0, 0);
  for (let i = 0; i < 4; i++) { const x = ((t * 60 + i * 260) % 1300) - 100, y = 320 + i * 40 + Math.sin(t * 3 + i) * 8; c.strokeStyle = '#2a2a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 16, y - 6 + Math.sin(t * 12 + i) * 6); c.quadraticCurveTo(x - 6, y - 4, x, y); c.quadraticCurveTo(x + 6, y - 4, x + 16, y - 6 + Math.sin(t * 12 + i) * 6); c.stroke(); }
}
function kitchen(c, t) {
  c.drawImage(cached('kit', c2 => {
    c2.fillStyle = lg(c2, 0, 0, 0, 1380, [[0, '#5a3a2c'], [1, '#7b5038']]); c2.fillRect(0, 0, W, 1380);
    for (let y = 860; y < 1150; y += 48) for (let x = 0; x < W; x += 48) { c2.fillStyle = ((x + y) / 48) % 2 ? '#d9cbb0' : '#cbbb9c'; c2.fillRect(x + 1, y + 1, 46, 46); }
    c2.fillStyle = '#4a2f22'; c2.fillRect(0, 1150, W, 40); c2.fillStyle = '#6a4532'; c2.fillRect(0, 1190, W, 190);
    for (let i = 0; i < 4; i++) { c2.strokeStyle = 'rgba(0,0,0,.3)'; c2.lineWidth = 3; c2.strokeRect(20 + i * 265, 1210, 240, 150); c2.fillStyle = '#c9a24a'; c2.fillRect(130 + i * 265, 1270, 26, 8); }
    // shelves with steel pots/jars
    c2.fillStyle = '#3c271d'; c2.fillRect(80, 640, 520, 18); c2.fillRect(80, 470, 520, 18);
    for (let i = 0; i < 6; i++) { c2.fillStyle = lg(c2, 100 + i * 80, 0, 160 + i * 80, 0, [[0, '#9aa3ad'], [.5, '#eef2f5'], [1, '#7d8690']]); rr(c2, 100 + i * 82, 560, 62, 80, 10); c2.fill(); }
    for (let i = 0; i < 5; i++) { c2.fillStyle = ['#e2a33b', '#c0392b', '#e8d16f', '#8a5a2b', '#d35400'][i]; rr(c2, 110 + i * 98, 400, 64, 70, 12); c2.fill(); c2.fillStyle = 'rgba(255,255,255,.35)'; c2.fillRect(118 + i * 98, 410, 10, 50); }
    // calendar
    c2.fillStyle = '#fafafa'; c2.fillRect(760, 300, 220, 260); c2.fillStyle = B.red; c2.fillRect(760, 300, 220, 70); c2.fillStyle = '#fff'; c2.font = `40px ${FH}`; c2.textAlign = 'center'; c2.fillText('DECEMBER', 870, 350);
    c2.fillStyle = '#1a1220'; c2.font = `150px ${FH}`; c2.fillText('1', 870, 520); c2.strokeStyle = B.red; c2.lineWidth = 8; c2.beginPath(); c2.ellipse(870, 465, 70, 80, 0, 0, 7); c2.stroke();
    // stove
    c2.fillStyle = '#2b2b33'; rr(c2, 640, 1080, 360, 70, 12); c2.fill(); c2.fillStyle = '#4a4a55'; [730, 900].forEach(x => { c2.beginPath(); c2.ellipse(x, 1085, 60, 14, 0, 0, 7); c2.fill(); });
    c2.fillStyle = lg(c2, 840, 0, 960, 0, [[0, '#7d8690'], [.5, '#dfe5ea'], [1, '#6b737c']]); rr(c2, 840, 990, 120, 92, 14); c2.fill();
    // floor
    c2.fillStyle = lg(c2, 0, 1380, 0, H, [[0, '#6b5a4d'], [1, '#3e332c']]); c2.fillRect(0, 1380, W, H - 1380);
    c2.strokeStyle = 'rgba(0,0,0,.25)'; c2.lineWidth = 3; for (let i = -10; i <= 10; i++) { c2.beginPath(); c2.moveTo(540 + i * 70, 1380); c2.lineTo(540 + i * 260, H); c2.stroke(); }
  }), 0, 0);
  // hanging bulb
  c.strokeStyle = '#222'; c.lineWidth = 4; c.beginPath(); c.moveTo(540, 0); c.lineTo(540, 180 + Math.sin(t * 1.3) * 3); c.stroke();
  glow(c, 540, 210, 700, '#ffc76b', .45); c.fillStyle = '#fff1c4'; c.beginPath(); c.arc(540, 210, 30, 0, 7); c.fill();
  // steam
  for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; c.globalAlpha = (1 - p) * .35; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.moveTo(900, 980 - p * 200); c.quadraticCurveTo(900 + Math.sin(t * 2 + i) * 30, 940 - p * 200, 900, 900 - p * 200); c.stroke(); } c.globalAlpha = 1;
}
function studio(c, t, acc = B.amber) {
  c.fillStyle = rg(c, 540, 820, 50, 1300, [[0, '#173a52'], [.55, '#0c1d2e'], [1, '#060c15']]); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(120,200,255,.06)'; c.lineWidth = 2; for (let x = 0; x <= W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (let i = 0; i < 18; i++) { const x = rnd(i) * W, y = (rnd(i + 3) * H - t * 20 * (1 + rnd(i))) % H; glow(c, x, (y + H) % H, 40 + rnd(i * 2) * 60, acc, .12); }
}
function dreamBg(c, t) {
  c.fillStyle = rg(c, 540, 800, 20, 1300, [[0, '#ffe7a6'], [.4, '#ffb347'], [1, '#7a2e10']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(540, 800); c.rotate(t * .15); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -1800); c.lineTo(90, -1800); c.fill(); } c.restore();
  for (let i = 0; i < 30; i++) { const x = rnd(i) * W, y = rnd(i + 5) * H, s = (Math.sin(t * 4 + i) + 1) / 2; star(c, x, y, 6 + s * 14, '#fff', .3 + s * .6); }
}
function star(c, x, y, r, col, a) { c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const rr2 = i % 2 ? r * .28 : r, an = i * Math.PI / 4; c.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); } c.fill(); c.restore(); }
function laptopClose(c, t, screenFn, glowCol = '#4fa3ff') {
  c.fillStyle = '#0a0d14'; c.fillRect(0, 0, W, H);
  glow(c, 540, 900, 900, glowCol, .25);
  const x = 70, y = 260, w = 940, h = 1080;
  c.fillStyle = '#1b1e27'; rr(c, x - 30, y - 30, w + 60, h + 60, 34); c.fill(); c.fillStyle = '#05070c'; c.fillRect(x, y, w, h);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); screenFn(c, x, y, w, h, t); c.fillStyle = lg(c, x, y, x + w, y + h, [[0, 'rgba(255,255,255,.07)'], [.4, 'rgba(255,255,255,0)']]); c.fillRect(x, y, w, h); c.restore();
  c.fillStyle = '#2a2e3a'; c.beginPath(); c.moveTo(x - 60, y + h + 30); c.lineTo(x + w + 60, y + h + 30); c.lineTo(x + w + 160, H); c.lineTo(x - 160, H); c.fill();
  c.fillStyle = '#1c1f29'; for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) { rr(c, x - 40 + k * 94 - r * 18 + (r * 9), y + h + 70 + r * 100, 80, 80, 10); c.fill(); }
}

// ---------- TRADING UI ----------
function genCandles(n, mode, seed) { let p = 100; const out = []; for (let i = 0; i < n; i++) { const f = i / n; let drift = mode === 'up' ? .9 : mode === 'crash' ? (f < .35 ? .7 : -2.4) : 0; const o = p; p += drift + (rnd(seed + i) - .5) * 2.4; out.push({ o, c: p, h: Math.max(o, p) + rnd(seed + i * 2) * 1.6, l: Math.min(o, p) - rnd(seed + i * 3) * 1.6 }); } return out; }
const CAND = { up: genCandles(34, 'up', 5), crash: genCandles(40, 'crash', 11) };
function chartPanel(c, x, y, w, h, prog, mode, t, o = {}) {
  c.fillStyle = '#0d1420'; c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x, y + h * i / 6); c.lineTo(x + w, y + h * i / 6); c.stroke(); c.beginPath(); c.moveTo(x + w * i / 6, y); c.lineTo(x + w * i / 6, y + h); c.stroke(); }
  const cs = CAND[mode], n = Math.max(1, Math.floor(cs.length * prog)); const vis = cs.slice(0, n);
  let lo = Infinity, hi = -Infinity; cs.forEach(k => { lo = Math.min(lo, k.l); hi = Math.max(hi, k.h); }); const pad = (hi - lo) * .15; lo -= pad; hi += pad;
  const Y = v => y + h * .12 + (1 - (v - lo) / (hi - lo)) * h * .8, cw = (w - 120) / cs.length;
  vis.forEach((k, i) => { const up = k.c >= k.o, col = up ? B.green : B.red, cx = x + 30 + i * cw + cw / 2; c.strokeStyle = col; c.lineWidth = Math.max(1.5, cw * .12); c.beginPath(); c.moveTo(cx, Y(k.h)); c.lineTo(cx, Y(k.l)); c.stroke();
    c.fillStyle = col; const yy = Math.min(Y(k.o), Y(k.c)); c.fillRect(cx - cw * .34, yy, cw * .68, Math.max(2, Math.abs(Y(k.o) - Y(k.c)))); });
  const last = vis[vis.length - 1], ly = Y(last.c), lc = last.c >= vis[0].o ? B.green : B.red;
  c.setLineDash([8, 8]); c.strokeStyle = lc; c.lineWidth = 2; c.beginPath(); c.moveTo(x, ly); c.lineTo(x + w, ly); c.stroke(); c.setLineDash([]);
  c.fillStyle = lc; rr(c, x + w - 100, ly - 20, 96, 40, 8); c.fill(); c.fillStyle = '#06110a'; c.font = `700 ${Math.max(16, w * .024)}px ${FB}`; c.textAlign = 'center'; c.fillText((2650 + (last.c - 100) * 3).toFixed(1), x + w - 52, ly + 8);
  if (o.entry) { const ey = Y(cs[0].o + (mode === 'crash' ? 3 : 0)); c.strokeStyle = B.amber; c.lineWidth = 3; c.beginPath(); c.moveTo(x, ey); c.lineTo(x + w - 110, ey); c.stroke(); c.fillStyle = B.amber; c.font = `700 ${Math.max(14, w * .022)}px ${FB}`; c.textAlign = 'left'; c.fillText('ENTRY', x + 16, ey - 10); }
  c.fillStyle = 'rgba(255,255,255,.75)'; c.font = `700 ${Math.max(16, w * .03)}px ${FB}`; c.textAlign = 'left'; c.fillText('GOLD · 5m', x + 18, y + Math.max(26, h * .06));
}
function pnlCard(c, cx, cy, v, lt, sc = 1) {
  const pos = v >= 0, col = pos ? B.green : B.red; const k = back(lt / .35);
  c.save(); c.translate(cx, cy); c.scale(sc * k, sc * k);
  c.shadowColor = col; c.shadowBlur = 40; c.fillStyle = 'rgba(8,12,20,.92)'; rr(c, -330, -130, 660, 260, 34); c.fill(); c.shadowBlur = 0;
  c.strokeStyle = col; c.lineWidth = 5; rr(c, -330, -130, 660, 260, 34); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.65)'; c.font = `700 36px ${FB}`; c.textAlign = 'center'; c.fillText('AAJ KA P&L', 0, -62);
  c.fillStyle = col; c.font = `120px ${FH}`; c.fillText((pos ? '+' : '−') + '₹' + Math.abs(Math.round(v)).toLocaleString('en-IN'), 0, 80);
  c.restore();
}
function phoneUI(c, x, y, w, h, kind, lt, t, o = {}) {
  // phone body (screen area x,y,w,h)
  c.save(); c.fillStyle = '#111318'; rr(c, x - 22, y - 22, w + 44, h + 44, 60); c.fill(); c.strokeStyle = '#3a3f4b'; c.lineWidth = 4; rr(c, x - 22, y - 22, w + 44, h + 44, 60); c.stroke();
  c.beginPath(); rr(c, x, y, w, h, 44); c.clip();
  if (kind === 'chat') {
    c.fillStyle = '#0e1621'; c.fillRect(x, y, w, h);
    c.fillStyle = '#17212b'; c.fillRect(x, y, w, 150); c.fillStyle = '#2b5278'; c.beginPath(); c.arc(x + 110, y + 90, 40, 0, 7); c.fill();
    c.fillStyle = B.amber; c.font = `40px ${FH}`; c.textAlign = 'center'; c.fillText('G', x + 110, y + 104);
    c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = `700 34px ${FB}`; c.fillText('GOLD SIGNALS VIP ✅', x + 170, y + 82); c.fillStyle = '#7f91a4'; c.font = `500 26px ${FB}`; c.fillText('48,210 members', x + 170, y + 118);
    c.fillStyle = '#121c27'; c.fillRect(x, y + 150, w, 70); c.fillStyle = '#5eb5f7'; c.font = `600 24px ${FB}`; c.fillText('📌 Pinned: 100% ACCURATE CALLS 🔥', x + 30, y + 195);
    let yy = y + 270; (o.msgs || []).forEach((m, i) => { const a = clamp01((lt - m.at) / .25); if (a <= 0) return; const s = back((lt - m.at) / .3);
      c.save(); c.translate(x + 40, yy); c.scale(1, s); c.globalAlpha = a; c.fillStyle = '#182533'; rr(c, 0, 0, w - 80, m.h || 170, 30); c.fill();
      c.fillStyle = '#e8eef5'; c.font = `800 ${m.size || 50}px ${FB}`; c.fillText(m.text, 30, 80); c.fillStyle = '#6d8397'; c.font = `500 22px ${FB}`; c.fillText(m.sub, 30, (m.h || 170) - 28); c.restore(); yy += (m.h || 170) + 30; });
  } else if (kind === 'sms') {
    c.fillStyle = '#f4f6fa'; c.fillRect(x, y, w, h); c.fillStyle = '#1e5bd8'; c.fillRect(x, y, w, 150); c.fillStyle = '#fff'; c.font = `700 36px ${FB}`; c.textAlign = 'left'; c.fillText('BANK ALERT', x + 40, y + 100);
    const a = back(lt / .4); c.save(); c.translate(x + w / 2, y + 420); c.scale(a, a); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.15)'; c.shadowBlur = 30; rr(c, -w / 2 + 30, -190, w - 60, 380, 30); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#5a6475'; c.font = `600 30px ${FB}`; c.textAlign = 'center'; c.fillText('Salary credited', 0, -110); c.fillStyle = '#12a150'; c.font = `110px ${FH}`; c.fillText('₹25,000', 0, 30); c.fillStyle = '#8a93a3'; c.font = `500 24px ${FB}`; c.fillText('A/c XX4417 · 01 Dec', 0, 110); c.restore();
  } else if (kind === 'zero') {
    c.fillStyle = '#0b0f17'; c.fillRect(x, y, w, h); c.fillStyle = '#8a93a3'; c.font = `600 34px ${FB}`; c.textAlign = 'center'; c.fillText('Available balance', x + w / 2, y + h * .42);
    c.fillStyle = B.red; c.font = `150px ${FH}`; c.fillText('₹0.00', x + w / 2, y + h * .42 + 170);
  }
  c.restore();
}
// ---------- TEXT / STICKERS ----------
function hero(c, txt, x, y, o = {}) {
  const lt = o.lt ?? 1; if (lt < 0) return; const size = o.size || 160; const k = o.slam === false ? eo(lt / .3) : (lt < .22 ? lerp(1.7, .94, eo(lt / .22)) : lerp(.94, 1, eo((lt - .22) / .15)));
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(k, k); c.globalAlpha = clamp01(lt / .12) * (o.alpha ?? 1);
  c.font = `${size}px ${FH}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.lineWidth = size * .14; c.strokeStyle = '#0a0710'; c.strokeText(txt, 0, 0);
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = 50; }
  c.fillStyle = o.grad ? lg(c, 0, -size / 2, 0, size / 2, o.grad) : (o.color || '#fff'); c.fillText(txt, 0, 0); c.shadowBlur = 0;
  if (o.strike) { const w = c.measureText(txt).width, p = eo((lt - .3) / .25); c.strokeStyle = B.red; c.lineWidth = size * .12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w / 2 - 10, size * .05); c.lineTo(-w / 2 - 10 + (w + 20) * p, -size * .05); c.stroke(); }
  c.restore();
}
const GOLD = [[0, '#fff2c4'], [.5, '#ffc24d'], [1, '#ff8a1f']], REDG = [[0, '#ffb0b6'], [.5, '#ff4a5a'], [1, '#c4112a']], GREENG = [[0, '#c9ffdf'], [.5, '#2fe07a'], [1, '#0c9e4f']];
function tag(c, txt, x, y, o = {}) {
  const lt = o.lt ?? 1; if (lt < 0) return; const s = back(lt / .3) * (o.scale || 1); const th = { gold: [B.amber, '#1a1220'], red: [B.red, '#fff'], green: [B.green, '#062012'], white: ['#fff6e8', '#1a1220'], dark: ['rgba(12,16,26,.9)', '#fff'] }[o.theme || 'gold'];
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.font = `800 ${o.size || 44}px ${FB}`; const w = c.measureText(txt).width + 56, h = (o.size || 44) * 1.6;
  c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 8, w, h, h / 2); c.fill(); c.fillStyle = th[0]; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = '#0a0710'; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, h / 2); c.stroke();
  c.fillStyle = th[1]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 3); c.restore();
}
function stamp(c, txt, x, y, lt, rot = -.12) { if (lt < 0) return; const k = lt < .18 ? lerp(2.2, 1, eo(lt / .18)) : 1; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha = clamp01(lt / .08);
  c.font = `96px ${FH}`; const w = c.measureText(txt).width + 70; c.strokeStyle = B.red; c.lineWidth = 12; rr(c, -w / 2, -72, w, 144, 18); c.stroke(); c.fillStyle = 'rgba(255,74,90,.14)'; rr(c, -w / 2, -72, w, 144, 18); c.fill();
  c.fillStyle = B.red; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 6); c.restore(); }
function thought(c, x, y, r, lt, inner) { const s = back(lt / .4); if (lt < 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#fff'; c.strokeStyle = '#0a0710'; c.lineWidth = 8; [[-r * .9, r * 1.25, r * .12], [-r * .7, r * .95, r * .2]].forEach(([a, b, q]) => { c.beginPath(); c.arc(a, b, q, 0, 7); c.fill(); c.stroke(); });
  c.beginPath(); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; c.moveTo(0, 0); } c.ellipse(0, 0, r * 1.15, r * .8, 0, 0, 7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.ellipse(0, 0, r * 1.1, r * .76, 0, 0, 7); c.clip(); inner && inner(c, r); c.restore(); c.restore(); }
function card(c, x, y, w, h, border = B.amber) { c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = 'rgba(10,16,28,.88)'; rr(c, x, y, w, h, 34); c.fill(); c.shadowBlur = 0; c.strokeStyle = border; c.lineWidth = 5; rr(c, x, y, w, h, 34); c.stroke(); c.restore(); }
function checkRow(c, x, y, txt, state, lt) { if (lt < 0) return; const s = back(lt / .3); c.save(); c.translate(x, y); c.globalAlpha = clamp01(lt / .15);
  c.save(); c.scale(s, s); c.fillStyle = state === 'x' ? B.red : B.green; rr(c, -34, -34, 68, 68, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
  if (state === 'x') { c.moveTo(-14, -14); c.lineTo(14, 14); c.moveTo(14, -14); c.lineTo(-14, 14); } else { c.moveTo(-16, 0); c.lineTo(-4, 13); c.lineTo(17, -13); } c.stroke(); c.restore();
  c.fillStyle = '#fff'; c.font = `800 46px ${FB}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(txt, 64, 2); c.restore(); }
function note(c, x, y, v, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#5fbf6a'; rr(c, -60, -30, 120, 60, 8); c.fill(); c.strokeStyle = '#2f7a3a'; c.lineWidth = 4; rr(c, -60, -30, 120, 60, 8); c.stroke(); c.fillStyle = '#e9ffe9'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); c.fillStyle = '#2f7a3a'; c.font = `800 24px ${FB}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₹', 0, 1); c.restore(); }
function moneyRain(c, t, n = 26, a = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = ((rnd(i + 2) * H + t * (220 + rnd(i) * 200)) % (H + 200)) - 100; note(c, x + Math.sin(t * 2 + i) * 40, y, 0, Math.sin(t * 3 + i) * .8); } c.restore(); }
function heartRings(c, x, y, t) { const bt = (t * 1.6) % 1; for (let k = 0; k < 2; k++) { const p = (bt + k * .5) % 1; c.strokeStyle = `rgba(255,74,90,${(1 - p) * .7})`; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 60 + p * 300, 0, 7); c.stroke(); } }
function bike(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#1a1220'; c.lineWidth = 10; c.fillStyle = '#e8483f';
  c.beginPath(); c.arc(-70, 30, 38, 0, 7); c.stroke(); c.beginPath(); c.arc(80, 30, 38, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-70, 30); c.lineTo(-10, -20); c.lineTo(60, -20); c.lineTo(80, 30); c.stroke();
  c.beginPath(); c.ellipse(10, -32, 50, 20, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(60, -20); c.lineTo(70, -55); c.lineTo(95, -55); c.stroke(); c.restore(); }
function giftPhone(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8f5cf0'; rr(c, -55, -40, 110, 90, 10); c.fill(); c.strokeStyle = '#1a1220'; c.lineWidth = 6; rr(c, -55, -40, 110, 90, 10); c.stroke();
  c.fillStyle = B.amber; c.fillRect(-10, -40, 20, 90); c.fillRect(-55, -5, 110, 18); c.beginPath(); c.ellipse(-18, -50, 22, 14, -.5, 0, 7); c.ellipse(18, -50, 22, 14, .5, 0, 7); c.fill(); c.stroke(); c.restore(); }

// ---------- CHARACTERS ----------
const CAST = {
  aarav: { skin: '#e2a06a', skinD: '#c27f4c', hair: '#1f1720', hairH: '#4a3848', top: '#1f8a8a', topD: '#146464', pants: '#24304d', shoe: '#f2f2f2', kind: 'boy' },
  maa: { skin: '#d6965f', skinD: '#b47645', hair: '#2a2024', hairH: '#8a8288', top: '#9c2a46', topD: '#701b32', border: '#e8b33c', pants: '#9c2a46', shoe: '#5a3a2a', kind: 'maa' },
};
const POSES = { // [L shoulder, L elbow, R shoulder, R elbow] degrees, from down, + = outward
  idle: [10, -6, 10, -6], talk: [10, -6, 32, -75], wave: [10, -6, 150, 25], cheer: [155, 10, 155, 10], shrug: [55, -105, 55, -105],
  phone: [12, -8, 22, -150], phone2: [28, -130, 22, -150], headhold: [150, -125, 150, -125], pray: [22, -128, 22, -128], point: [10, -6, 92, -4],
  think: [26, -100, 22, -160], hold: [12, -8, 26, -95], fist: [12, -8, 30, -150], hips: [40, -110, 40, -110], sad: [6, -2, 6, -2], hug: [38, -118, 38, -118], type: [24, -95, 24, -95],
};
function poseAngles(o, t) { const a = POSES[o.pose || 'idle'].slice(); if (o.poseFrom) { const b = POSES[o.poseFrom], w = eio(o.poseW ?? 1); for (let i = 0; i < 4; i++) a[i] = lerp(b[i], a[i], w); }
  if (o.pose === 'talk') { a[3] += Math.sin(t * 6) * 14; a[2] += Math.sin(t * 3) * 8; } if (o.pose === 'wave') a[3] += Math.sin(t * 10) * 25; if (o.pose === 'pray') { a[0] += Math.sin(t * 9) * 3; a[2] += Math.sin(t * 9) * 3; }
  if (o.pose === 'type') { a[1] += Math.sin(t * 22) * 6; a[3] += Math.cos(t * 19) * 6; } return a; }
function limb(c, x0, y0, x1, y1, w, col, ink) { c.lineCap = 'round'; c.strokeStyle = ink; c.lineWidth = w + 9; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
function arm(c, sx, sy, side, a1, a2, P, s, hand) {
  const d = side, r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180, L1 = 108 * s, L2 = 100 * s;
  const ex = sx + d * Math.sin(r1) * L1, ey = sy + Math.cos(r1) * L1, hx = ex + d * Math.sin(r2) * L2, hy = ey + Math.cos(r2) * L2;
  limb(c, sx, sy, ex, ey, 40 * s, P.top, '#120c16'); limb(c, ex, ey, hx, hy, 34 * s, P.kind === 'maa' ? P.skin : P.top, '#120c16');
  c.fillStyle = P.skin; c.strokeStyle = '#120c16'; c.lineWidth = 5; c.beginPath(); c.arc(hx, hy, 21 * s, 0, 7); c.fill(); c.stroke();
  return [hx, hy];
}
function person(c, x, y, s, o, t) {
  const P = CAST[o.who || 'aarav'], ink = '#120c16'; const br = Math.sin(t * 2.2 + (o.seed || 0)) * .012;
  const sit = o.sit, hipY = sit === 'chair' ? y - 250 * s : sit === 'floor' ? y - 70 * s : y - 250 * s, shY = hipY - 215 * s * (1 + br), hx = x + (o.lean || 0) * s;
  c.save();
  // shadow
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + 6, 150 * s, 26 * s, 0, 0, 7); c.fill();
  const A = poseAngles(o, t);
  if (sit === 'chair') { c.fillStyle = '#2b2f3d'; c.strokeStyle = ink; c.lineWidth = 6; rr(c, hx - 135 * s, shY - 60 * s, 270 * s, 300 * s, 40 * s); c.fill(); c.stroke();
    c.fillStyle = '#3a3f52'; c.fillRect(x - 12 * s, hipY + 20 * s, 24 * s, y - hipY - 50 * s); c.strokeStyle = '#2b2f3d'; c.lineWidth = 14 * s; c.beginPath(); c.moveTo(x - 120 * s, y - 20 * s); c.lineTo(x, y - 50 * s); c.lineTo(x + 120 * s, y - 20 * s); c.stroke();
    c.fillStyle = '#111'; [-120, 120].forEach(d => { c.beginPath(); c.arc(x + d * s, y - 14 * s, 14 * s, 0, 7); c.fill(); });
    c.fillStyle = '#353a4c'; c.beginPath(); c.ellipse(x, hipY + 20 * s, 150 * s, 34 * s, 0, 0, 7); c.fill(); c.strokeStyle = ink; c.lineWidth = 6; c.stroke(); }
  // legs
  if (!o.noLegs) {
    if (sit === 'floor') { [[-1, 0], [1, .3]].forEach(([d]) => { const kx = x + d * 55 * s, ky = hipY - 150 * s; limb(c, x + d * 40 * s, hipY, kx, ky, 54 * s, P.pants, ink); limb(c, kx, ky, x + d * 95 * s, y, 48 * s, P.pants, ink); c.fillStyle = P.shoe; c.beginPath(); c.ellipse(x + d * 105 * s, y - 4, 44 * s, 22 * s, 0, 0, 7); c.fill(); c.strokeStyle = ink; c.lineWidth = 5; c.stroke(); }); }
    else if (P.kind === 'maa') { c.fillStyle = lg(c, x - 140 * s, 0, x + 140 * s, 0, [[0, P.topD], [.45, P.top], [1, P.topD]]); c.beginPath(); c.moveTo(x - 95 * s, hipY - 20 * s); c.lineTo(x + 95 * s, hipY - 20 * s); c.lineTo(x + 140 * s, y); c.lineTo(x - 140 * s, y); c.closePath(); c.fill(); c.strokeStyle = ink; c.lineWidth = 6; c.stroke(); c.fillStyle = P.border; c.fillRect(x - 140 * s, y - 26 * s, 280 * s, 20 * s); }
    else { const kneeF = sit === 'chair' ? 1 : 0; [-1, 1].forEach(d => { const sw = sit ? 0 : Math.sin(t * 1.7 + d) * 2 * s; const kx = x + d * (42 + kneeF * 18) * s, ky = sit === 'chair' ? hipY + 70 * s : hipY + 125 * s;
        limb(c, x + d * 38 * s, hipY, kx + sw, ky, 58 * s, P.pants, ink); limb(c, kx + sw, ky, x + d * 48 * s, y - 20 * s, 52 * s, P.pants, ink);
        c.fillStyle = P.shoe; c.beginPath(); c.ellipse(x + d * 60 * s, y - 14 * s, 50 * s, 24 * s, 0, 0, 7); c.fill(); c.strokeStyle = ink; c.lineWidth = 5; c.stroke(); c.fillStyle = '#c9c9d4'; c.fillRect(x + d * 60 * s - 48 * s, y - 8 * s, 96 * s, 8 * s); }); }
  }
  // back arm (L)
  const shL = [hx - 92 * s, shY + 22 * s], shR = [hx + 92 * s, shY + 22 * s];
  const handL = arm(c, shL[0], shL[1], -1, A[0], A[1], P, s);
  // torso
  c.fillStyle = lg(c, hx - 120 * s, 0, hx + 120 * s, 0, [[0, P.topD], [.35, P.top], [1, P.topD]]);
  c.beginPath(); c.moveTo(hx - 105 * s, shY); c.quadraticCurveTo(hx, shY - 26 * s, hx + 105 * s, shY); c.quadraticCurveTo(hx + 122 * s, hipY - 80 * s, hx + 96 * s, hipY + 10 * s); c.lineTo(hx - 96 * s, hipY + 10 * s); c.quadraticCurveTo(hx - 122 * s, hipY - 80 * s, hx - 105 * s, shY); c.closePath(); c.fill(); c.strokeStyle = ink; c.lineWidth = 7; c.stroke();
  if (P.kind === 'boy') { // hoodie details
    c.fillStyle = P.topD; c.beginPath(); c.ellipse(hx, shY + 4 * s, 70 * s, 26 * s, 0, 0, 7); c.fill(); c.strokeStyle = '#f0e6d8'; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(hx - 22 * s, shY + 20 * s); c.lineTo(hx - 26 * s, shY + 90 * s); c.moveTo(hx + 22 * s, shY + 20 * s); c.lineTo(hx + 26 * s, shY + 90 * s); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 5; c.beginPath(); c.moveTo(hx - 70 * s, hipY - 60 * s); c.quadraticCurveTo(hx, hipY - 85 * s, hx + 70 * s, hipY - 60 * s); c.stroke();
    c.fillStyle = B.amber; c.beginPath(); c.arc(hx + 50 * s, shY + 70 * s, 12 * s, 0, 7); c.fill(); // brand pin
  } else { c.fillStyle = P.border; c.beginPath(); c.moveTo(hx - 105 * s, shY + 6 * s); c.lineTo(hx - 70 * s, shY - 6 * s); c.lineTo(hx + 105 * s, hipY - 10 * s); c.lineTo(hx + 80 * s, hipY + 10 * s); c.closePath(); c.fill(); }
  if (o.rim) { c.save(); c.globalAlpha = .65; c.strokeStyle = o.rim; c.lineWidth = 7 * s; c.beginPath(); c.moveTo(hx + 104 * s, shY + 10 * s); c.quadraticCurveTo(hx + 120 * s, hipY - 80 * s, hx + 94 * s, hipY); c.stroke(); c.restore(); }
  // head
  const hy = shY - 118 * s + (o.headDown || 0) * s, hxx = hx + (o.headX || 0) * s;
  head(c, hxx, hy, s, P, o, t);
  // front arm (R)
  const handR = arm(c, shR[0], shR[1], 1, A[2], A[3], P, s);
  if (o.prop === 'phone') { c.save(); c.translate(handR[0] - 8 * s, handR[1] - 30 * s); c.rotate(-.15); c.fillStyle = '#111318'; rr(c, -30 * s, -55 * s, 60 * s, 110 * s, 12 * s); c.fill(); c.fillStyle = o.phoneCol || '#5eb5f7'; rr(c, -24 * s, -48 * s, 48 * s, 92 * s, 8 * s); c.fill(); c.restore(); glow(c, handR[0], handR[1] - 30 * s, 160 * s, o.phoneCol || '#5eb5f7', .35); }
  if (o.prop === 'medicine') { c.save(); c.translate(handR[0], handR[1] - 20 * s); c.rotate(-.3); c.fillStyle = '#d8dde6'; rr(c, -50 * s, -26 * s, 100 * s, 52 * s, 8 * s); c.fill(); c.strokeStyle = ink; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 4; i++) { c.fillStyle = i < 1 ? '#fff' : '#e85d4a'; c.beginPath(); c.arc((-33 + i * 22) * s, 0, 8 * s, 0, 7); c.fill(); } c.restore(); }
  c.restore();
  return { handL, handR, head: [hxx, hy] };
}
function head(c, x, y, s, P, o, t) {
  const ink = '#120c16', mood = o.mood || 'neutral';
  c.save(); c.translate(x, y); c.rotate(o.tilt || 0);
  if (o.back) { c.fillStyle = P.skin; c.beginPath(); c.ellipse(-92 * s, 10 * s, 18 * s, 26 * s, 0, 0, 7); c.ellipse(92 * s, 10 * s, 18 * s, 26 * s, 0, 0, 7); c.fill(); c.fillStyle = P.hair; c.beginPath(); c.ellipse(0, -6 * s, 98 * s, 112 * s, 0, 0, 7); c.fill(); c.strokeStyle = ink; c.lineWidth = 7; c.stroke(); c.fillStyle = P.hairH; c.beginPath(); c.ellipse(-30 * s, -60 * s, 30 * s, 14 * s, -.5, 0, 7); c.fill(); c.restore(); return; }
  // neck
  c.fillStyle = P.skinD; c.fillRect(-28 * s, 70 * s, 56 * s, 60 * s);
  if (P.kind === 'maa') { c.fillStyle = P.hair; c.beginPath(); c.arc(0, -60 * s, 70 * s, 0, 7); c.fill(); c.beginPath(); c.arc(70 * s, -70 * s, 46 * s, 0, 7); c.fill(); c.strokeStyle = ink; c.lineWidth = 6; c.stroke(); }
  // ears
  c.fillStyle = P.skin; c.strokeStyle = ink; c.lineWidth = 6; [-1, 1].forEach(d => { c.beginPath(); c.ellipse(d * 92 * s, 12 * s, 20 * s, 28 * s, 0, 0, 7); c.fill(); c.stroke(); });
  // face
  c.fillStyle = rg(c, -30 * s, -40 * s, 10 * s, 150 * s, [[0, '#f3bf8c'], [.6, P.skin], [1, P.skinD]]);
  c.beginPath(); c.moveTo(-90 * s, -20 * s); c.bezierCurveTo(-92 * s, -120 * s, 92 * s, -120 * s, 90 * s, -20 * s); c.bezierCurveTo(88 * s, 60 * s, 40 * s, 108 * s, 0, 110 * s); c.bezierCurveTo(-40 * s, 108 * s, -88 * s, 60 * s, -90 * s, -20 * s); c.fill(); c.strokeStyle = ink; c.lineWidth = 7; c.stroke();
  if (o.rim) { c.save(); c.globalAlpha = .6; c.strokeStyle = o.rim; c.lineWidth = 7 * s; c.beginPath(); c.arc(0, 0, 92 * s, -1.2, .6); c.stroke(); c.restore(); }
  // blush
  c.fillStyle = 'rgba(255,110,110,.22)'; c.beginPath(); c.ellipse(-52 * s, 38 * s, 22 * s, 12 * s, 0, 0, 7); c.ellipse(52 * s, 38 * s, 22 * s, 12 * s, 0, 0, 7); c.fill();
  // hair (boy)
  if (P.kind === 'boy') { c.fillStyle = P.hair; c.beginPath(); c.moveTo(-96 * s, -10 * s); c.bezierCurveTo(-110 * s, -140 * s, 60 * s, -170 * s, 98 * s, -40 * s); c.lineTo(96 * s, 0); c.quadraticCurveTo(84 * s, -50 * s, 60 * s, -62 * s); c.quadraticCurveTo(20 * s, -30 * s, -10 * s, -66 * s); c.quadraticCurveTo(-50 * s, -40 * s, -70 * s, -50 * s); c.quadraticCurveTo(-84 * s, -30 * s, -96 * s, -10 * s); c.fill(); c.strokeStyle = ink; c.lineWidth = 7; c.stroke();
    c.strokeStyle = P.hairH; c.lineWidth = 9 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40 * s, -112 * s); c.quadraticCurveTo(0, -128 * s, 40 * s, -110 * s); c.stroke(); }
  else { c.fillStyle = P.hair; c.beginPath(); c.moveTo(-92 * s, -10 * s); c.bezierCurveTo(-100 * s, -130 * s, 100 * s, -130 * s, 92 * s, -10 * s); c.quadraticCurveTo(60 * s, -80 * s, 0, -84 * s); c.quadraticCurveTo(-60 * s, -80 * s, -92 * s, -10 * s); c.fill(); c.strokeStyle = ink; c.lineWidth = 6; c.stroke(); c.strokeStyle = P.hairH; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(0, -84 * s); c.lineTo(0, -112 * s); c.stroke(); }
  // eyes
  const big = mood === 'shocked' || mood === 'panic' ? 1.18 : 1; const look = o.look || 0, lookY = o.lookY || 0;
  const blinkT = ((t + (o.seed || 0)) % 3.4); let lid = { neutral: .2, happy: .05, shocked: 0, panic: 0, sad: .45, worried: .25, determined: .38, angry: .4, dreamy: .4, tired: .55 }[mood] ?? .2; if (blinkT < .12) lid = 1;
  if (mood === 'happy' && o.squint) lid = 1.1;
  [-1, 1].forEach(d => { const ex = d * 38 * s, ey = 0, rx = 23 * s * big, ry = 27 * s * big;
    c.save(); c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.clip();
    c.fillStyle = '#3b2416'; c.beginPath(); c.arc(ex + look * 8 * s, ey + 4 * s + lookY * 8 * s, 15 * s, 0, 7); c.fill(); c.fillStyle = '#0a0606'; c.beginPath(); c.arc(ex + look * 8 * s, ey + 4 * s + lookY * 8 * s, 8 * s, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + look * 8 * s + 5 * s, ey - 2 * s + lookY * 8 * s, 5 * s, 0, 7); c.fill();
    if (lid > 0) { c.fillStyle = P.skin; c.fillRect(ex - rx - 2, ey - ry - 2, rx * 2 + 4, ry * 2 * Math.min(1, lid) + 2); }
    c.restore(); c.strokeStyle = ink; c.lineWidth = 5; c.beginPath(); if (lid >= 1) { c.moveTo(ex - rx, ey + (mood === 'happy' ? -2 : 4) * s); c.quadraticCurveTo(ex, ey + (mood === 'happy' ? -18 : 10) * s, ex + rx, ey + (mood === 'happy' ? -2 : 4) * s); } else { const ly = ey - ry + ry * 2 * lid; c.moveTo(ex - rx, ly + (lid > .1 ? 0 : ry * .4)); c.quadraticCurveTo(ex, ly - (lid > .1 ? 3 : 4) * s, ex + rx, ly + (lid > .1 ? 0 : ry * .4)); } c.stroke();
    if (o.tear) { const p = (t * .6 + (d > 0 ? .5 : 0)) % 1; c.fillStyle = 'rgba(140,200,255,.85)'; c.beginPath(); c.moveTo(ex + rx * .3, ey + ry * .7); c.quadraticCurveTo(ex + rx * .45, ey + ry * .7 + 60 * s * p, ex + rx * .3, ey + ry * .7 + 70 * s * p); c.lineTo(ex + rx * .15, ey + ry * .7); c.fill(); c.beginPath(); c.arc(ex + rx * .3, ey + ry * .7 + 70 * s * p, 8 * s, 0, 7); c.fill(); }
  });
  // brows
  const bA = { neutral: [0, 0], happy: [-.15, -8], shocked: [-.1, -22], panic: [.35, -14], sad: [.4, 0], worried: [.32, -4], determined: [-.32, 6], angry: [-.45, 8], dreamy: [-.1, -6], tired: [.2, 2] }[mood] || [0, 0];
  c.strokeStyle = P.kind === 'maa' ? '#2a2024' : '#1a1014'; c.lineWidth = 12 * s; c.lineCap = 'round'; [-1, 1].forEach(d => { const bx = d * 40 * s, by = -42 * s + bA[1] * s; c.save(); c.translate(bx, by); c.rotate(d * bA[0]); c.beginPath(); c.moveTo(-20 * s, 0); c.quadraticCurveTo(0, -7 * s, 20 * s, 0); c.stroke(); c.restore(); });
  // nose
  c.strokeStyle = P.skinD; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(-4 * s, 22 * s); c.quadraticCurveTo(8 * s, 36 * s, -6 * s, 42 * s); c.stroke();
  // mouth
  const talk = o.talk ? Math.abs(Math.sin(t * 15)) * .8 + .2 * Math.abs(Math.sin(t * 7)) : 0; c.lineWidth = 6; c.strokeStyle = ink; const my = 68 * s;
  c.beginPath();
  if (mood === 'shocked' || mood === 'panic' || talk > .25) { const ow = (mood === 'panic' ? 26 : 18) * s, oh = (mood === 'shocked' || mood === 'panic' ? 22 : 8 + talk * 16) * s; c.ellipse(0, my, ow, oh, 0, 0, 7); c.fillStyle = '#5a1a22'; c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle = '#e86a7a'; c.beginPath(); c.ellipse(0, my + oh * .7, ow * .7, oh * .5, 0, 0, 7); c.fill(); c.restore(); }
  else if (mood === 'happy' || mood === 'dreamy') { c.moveTo(-30 * s, my - 8 * s); c.quadraticCurveTo(0, my + 26 * s, 30 * s, my - 8 * s); c.closePath(); c.fillStyle = '#5a1a22'; c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(-20 * s, my - 6 * s, 40 * s, 7 * s); }
  else if (mood === 'sad' || mood === 'tired') { c.moveTo(-22 * s, my + 10 * s); c.quadraticCurveTo(0, my - 8 * s, 22 * s, my + 10 * s); c.stroke(); }
  else if (mood === 'worried') { c.moveTo(-22 * s, my + 4 * s); c.bezierCurveTo(-8 * s, my - 6 * s, 8 * s, my + 10 * s, 22 * s, my); c.stroke(); }
  else if (mood === 'determined' || mood === 'angry') { c.moveTo(-24 * s, my + 2 * s); c.lineTo(24 * s, my - 2 * s); c.stroke(); }
  else { c.moveTo(-18 * s, my); c.quadraticCurveTo(0, my + 8 * s, 18 * s, my); c.stroke(); }
  // sweat
  if (o.sweat) { const p = (t * .8) % 1; c.fillStyle = 'rgba(150,215,255,.95)'; c.strokeStyle = '#2a6aa8'; c.lineWidth = 3; const sx = 82 * s, sy = -60 * s + p * 60 * s; c.beginPath(); c.moveTo(sx, sy - 22 * s); c.quadraticCurveTo(sx + 16 * s, sy, sx, sy + 12 * s); c.quadraticCurveTo(sx - 16 * s, sy, sx, sy - 22 * s); c.fill(); c.stroke(); }
  if (o.shockLines) { c.strokeStyle = '#fff'; c.lineWidth = 7 * s; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .32, r0 = 150 * s + Math.sin(t * 20 + i) * 6 * s; c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 - 30 * s); c.lineTo(Math.cos(an) * (r0 + 45 * s), Math.sin(an) * (r0 + 45 * s) - 30 * s); c.stroke(); } }
  c.restore();
}

// ---------- BRAND OVERLAY / CAPTIONS ----------
function brandOverlay(c, t, S) {
  // vignette
  c.fillStyle = rg(c, 540, 900, 500, 1300, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.55)']]); c.fillRect(0, 0, W, H);
  // progress bar (signature)
  c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(0, 0, W, 10); c.fillStyle = lg(c, 0, 0, W, 0, [[0, B.amber], [1, B.amber2]]); c.fillRect(0, 0, W * t / S.duration, 10);
  // episode badge
  c.save(); c.font = `40px ${FH}`; const t1 = S.ep, t2 = S.epTitle; c.font = `800 30px ${FB}`; const w2 = c.measureText(t2).width;
  c.fillStyle = 'rgba(8,12,20,.78)'; rr(c, 36, 50, 150 + w2, 70, 35); c.fill(); c.fillStyle = B.amber; rr(c, 36, 50, 110, 70, 35); c.fill();
  c.fillStyle = '#1a1220'; c.font = `40px ${FH}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t1, 91, 87); c.fillStyle = '#fff'; c.font = `800 30px ${FB}`; c.textAlign = 'left'; c.fillText(t2, 162, 87);
  // series bug
  c.textAlign = 'right'; c.font = `34px ${FH}`; c.fillStyle = 'rgba(255,255,255,.92)'; c.fillText('AARAV KI KAHANI', W - 40, 80); c.fillStyle = B.amber; c.beginPath(); c.arc(W - 40 - c.measureText('AARAV KI KAHANI').width - 18, 79, 8, 0, 7); c.fill();
  c.restore();
}
function captions(c, t, words) {
  // group words into chunks of up to 3 by section & punctuation
  if (!captions.chunks) { const ch = []; let cur = []; words.forEach((w, i) => { cur.push(w); const nx = words[i + 1]; const brk = /[.,!?…:]$/.test(w.w) || cur.length >= 3 || !nx || nx.sec !== w.sec || (nx.s - w.e > .35); if (brk) { ch.push(cur); cur = []; } }); captions.chunks = ch; }
  const ch = captions.chunks.find(g => t >= g[0].s - .05 && t <= g[g.length - 1].e + .25); if (!ch) return;
  const y = 1515; c.save(); c.font = `900 74px ${FB}`; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const parts = ch.map(w => ({ w, tw: c.measureText(w.w).width * 1.06 })); const gap = 34, tot = parts.reduce((a, p) => a + p.tw, 0) + gap * (parts.length - 1); let x = 540 - tot / 2;
  const pin = back((t - ch[0].s + .05) / .18);
  parts.forEach(p => { const active = t >= p.w.s - .03; const isNow = t >= p.w.s - .03 && t <= p.w.e + .05; const sc = (isNow ? 1.12 : 1) * pin;
    c.save(); c.translate(x + p.tw / 2, y); c.scale(sc, sc); c.textAlign = 'center';
    c.strokeStyle = '#05030a'; c.lineWidth = 16; c.strokeText(p.w.w, 0, 0);
    const col = p.w.k === 'r' ? B.red : p.w.k === 1 ? B.amber : '#ffffff'; c.fillStyle = active ? col : 'rgba(255,255,255,.55)';
    if (isNow && p.w.k) { c.shadowColor = col; c.shadowBlur = 24; } c.fillText(p.w.w, 0, 0); c.restore(); x += p.tw + gap; });
  c.restore();
}

// ---------- RUNTIME ----------
function runStory(S) {
  const cv = document.getElementById('c'), c = cv.getContext('2d');
  function frame(t) {
    const shot = S.shots.find(z => t >= z.s && t < z.e) || S.shots[S.shots.length - 1]; const lt = t - shot.s, dur = shot.e - shot.s, k = eio(lt / dur);
    const cam = shot.cam || [540, 960, 1, 540, 960, 1.07]; let cx = lerp(cam[0], cam[3], k), cy = lerp(cam[1], cam[4], k), z = lerp(cam[2], cam[5], k);
    if (shot.punch !== false && lt < .25) z *= 1 + .06 * (1 - eo(lt / .25));
    z = Math.max(1, z); cx = Math.max(540 / z, Math.min(W - 540 / z, cx)); cy = Math.max(960 / z, Math.min(H - 960 / z, cy));
    let sx = 0, sy = 0; const sh = (typeof shot.shake === 'function' ? shot.shake(lt) : shot.shake) || 0; if (sh) { sx = (rnd(Math.floor(t * 30)) - .5) * 26 * sh; sy = (rnd(Math.floor(t * 30) + 7) - .5) * 26 * sh; }
    c.save(); c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    c.translate(540 + sx, 960 + sy); if (shot.dutch) c.rotate(shot.dutch * Math.sin(lt * 1.3)); c.scale(z, z); c.translate(-cx, -cy);
    shot.draw(c, lt, t, dur); c.restore();
    if (shot.fx) shot.fx(c, lt, t, dur);
    // grade
    if (shot.grade) { c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = shot.grade; c.fillRect(0, 0, W, H); c.restore(); }
    brandOverlay(c, t, S); captions(c, t, S.words);
    // transitions
    if (shot.tr === 'flash' && lt < .2) { c.fillStyle = `rgba(255,255,255,${1 - lt / .2})`; c.fillRect(0, 0, W, H); }
    if (shot.tr === 'dip' && lt < .2) { c.fillStyle = `rgba(0,0,0,${1 - lt / .2})`; c.fillRect(0, 0, W, H); }
    if (shot.tr === 'redflash' && lt < .25) { c.fillStyle = `rgba(255,40,60,${.7 * (1 - lt / .25)})`; c.fillRect(0, 0, W, H); }
    if (t > S.duration - .5) { c.fillStyle = `rgba(0,0,0,${clamp01((t - (S.duration - .5)) / .5)})`; c.fillRect(0, 0, W, H); }
  }
  window.__seek = frame; window.__ready = true;
  if (!window.__offline) { const t0 = performance.now(); (function loop() { if (window.__offline) return; frame(((performance.now() - t0) / 1000) % S.duration); requestAnimationFrame(loop); })(); }
}
