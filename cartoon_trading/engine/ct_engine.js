/* ===================================================================
   CARTOON TRADING ENGINE v1  (Canvas 2D, 1080x1920, deterministic draw(t))
   Flat cut-out puppet characters + glow typography + stickers + charts.
   Usage in a page:  <canvas id="c" width=1080 height=1920>  + STORY object.
   window.__seek(t) draws frame t (for offline MP4 rendering).
   =================================================================== */
const W = 1080, H = 1920;
const FONT = '"Montserrat","Poppins","Arial Black",sans-serif';
const C = {
  ink: '#16171d', navy: '#0c1a46', navyDark: '#050a1f', green: '#7ddc2f', greenGlow: '#39ff6a', red: '#ff4d3d',
  gold: '#f1c75b', white: '#ffffff', grey: '#6b6f7d', skin: '#e0a067', skinShade: '#c8854d'
};
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const easeOut = x => 1 - Math.pow(1 - x, 3);
const backOut = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
let _seed = 3; const srnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------------- BACKGROUNDS ---------------- */
function bgNavy(ctx, t, tone = 'navy') {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  if (tone === 'navy') { g.addColorStop(0, '#0b1a4a'); g.addColorStop(1, '#091238'); }
  else if (tone === 'dark') { g.addColorStop(0, '#060a1c'); g.addColorStop(1, '#03050f'); }
  else if (tone === 'plum') { g.addColorStop(0, '#1b1026'); g.addColorStop(1, '#0d0912'); }
  else if (tone === 'redDark') { g.addColorStop(0, '#2a0a0e'); g.addColorStop(1, '#0d0306'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.025)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);   // scanlines
}
function glowSpot(ctx, x, y, r, color, a = .55) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color.replace('A', a)); g.addColorStop(1, color.replace('A', 0));
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function bgGreenGlow(ctx, t) {
  ctx.fillStyle = '#020d06'; ctx.fillRect(0, 0, W, H);
  glowSpot(ctx, W / 2, H * .42, 700 + Math.sin(t * 2) * 30, 'rgba(40,160,60,A)', .5);
  glowSpot(ctx, W * .8, H * .95, 600, 'rgba(30,120,60,A)', .35);
}
function bgRoom(ctx, t, o = {}) {   // warm room: wall, floor, frame, clock, desk optional
  const dim = o.dim ?? 0;
  ctx.fillStyle = '#8c7a5c'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H * .72); g.addColorStop(0, '#9b8866'); g.addColorStop(1, '#7c6b50'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .72);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(0,0,0,.045)'; ctx.fillRect(i * 130 + 40, 0, 6, H * .72); }
  ctx.fillStyle = '#4a3b2a'; ctx.fillRect(0, H * .72, W, H * .28);
  ctx.fillStyle = '#5a4732'; for (let i = 0; i < 6; i++) ctx.fillRect(0, H * .72 + i * 90, W, 4);
  // picture frame + calendar + window
  ctx.lineWidth = 10; ctx.strokeStyle = '#5b3f22'; ctx.fillStyle = '#c9b48d'; ctx.fillRect(60, 160, 260, 200); ctx.strokeRect(60, 160, 260, 200);
  ctx.fillStyle = '#e8e2d2'; ctx.fillRect(W - 300, 120, 230, 280); ctx.strokeStyle = '#3a2c1c'; ctx.lineWidth = 8; ctx.strokeRect(W - 300, 120, 230, 280);
  ctx.fillStyle = '#c0392b'; ctx.fillRect(W - 300, 120, 230, 60);
  ctx.fillStyle = '#3a2c1c'; ctx.font = `800 30px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(o.calendar || '1', W - 185, 300);
  if (o.clock) { ctx.fillStyle = '#f4efe2'; ctx.beginPath(); ctx.arc(W / 2, 220, 90, 0, 7); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.fillStyle = C.ink; ctx.font = `800 44px ${FONT}`; ctx.fillText(o.clock, W / 2, 236); }
  if (dim > 0) { ctx.fillStyle = `rgba(8,10,30,${dim})`; ctx.fillRect(0, 0, W, H); }
}
function bgRoad(ctx, t) {   // dusk road with sun
  const g = ctx.createLinearGradient(0, 0, 0, H * .58); g.addColorStop(0, '#050b2a'); g.addColorStop(.75, '#1d1840'); g.addColorStop(1, '#5b3a4a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .58);
  ctx.fillStyle = '#f2c071'; ctx.beginPath(); ctx.arc(W / 2, H * .58, 210, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#1a150e'; ctx.fillRect(0, H * .58, W, H * .42);
  ctx.fillStyle = '#23253a'; ctx.beginPath(); ctx.moveTo(W / 2 - 60, H * .58); ctx.lineTo(W / 2 + 60, H * .58); ctx.lineTo(W / 2 + 260, H); ctx.lineTo(W / 2 - 260, H); ctx.fill();
  ctx.fillStyle = '#a99b7a'; for (let i = 0; i < 6; i++) { const y = H * .62 + i * 130 + (t * 120 % 130); ctx.fillRect(W / 2 - 6, y, 12, 50); }
}

/* ---------------- TYPOGRAPHY ---------------- */
function bigText(ctx, text, x, y, o = {}) {
  const lt = o.lt ?? 1, pop = o.pop === false ? 1 : backOut(clamp01(lt / .35));
  let size = o.size || 150; ctx.save(); ctx.font = `900 ${size}px ${FONT}`;
  while (ctx.measureText(text).width > W * .88 && size > 50) { size -= 6; ctx.font = `900 ${size}px ${FONT}`; }
  ctx.translate(x, y); ctx.scale(pop, pop); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 50; }
  ctx.fillStyle = o.color || C.white; ctx.globalAlpha = o.alpha ?? 1; ctx.fillText(text, 0, 0);
  ctx.shadowBlur = 0;
  if (o.underline) { const w = ctx.measureText(text).width; ctx.fillStyle = o.underline; ctx.fillRect(-w / 2, size * .55, w * clamp01((lt - .2) / .4), 12); }
  if (o.strike) { const w = ctx.measureText(text).width; ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-w / 2 - 10, 0); ctx.lineTo(-w / 2 - 10 + (w + 20) * clamp01((lt - .4) / .4), 0); ctx.stroke(); }
  ctx.restore();
}
function sticker(ctx, text, x, y, o = {}) {   // red / gold / green rounded labels that pop in
  const lt = o.lt ?? 1; if (lt < 0) return; const s = backOut(clamp01(lt / .3));
  const theme = { red: ['#2a1418', '#ff4d3d', '#ff6b5b'], gold: ['#2a1e0c', '#f1c75b', '#f5d27d'], green: ['#7ddc2f', '#173b0a', '#173b0a'], white: ['#f3efe4', '#16171d', '#16171d'] }[o.theme || 'red'];
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.font = `900 ${o.size || 44}px ${FONT}`; const w = ctx.measureText(text).width + 56, h = (o.size || 44) * 1.75;
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  rr(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = theme[0]; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 5; ctx.strokeStyle = theme[1]; ctx.stroke();
  ctx.fillStyle = theme[2]; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3);
  ctx.restore();
}
function epBadge(ctx, text) { ctx.save(); ctx.font = `900 40px ${FONT}`; const w = ctx.measureText(text).width + 48; rr(ctx, 40, 60, w, 72, 14); ctx.fillStyle = 'rgba(235,235,240,.92)'; ctx.fill(); ctx.fillStyle = C.ink; ctx.textBaseline = 'middle'; ctx.fillText(text, 64, 98); ctx.restore(); }
function checklist(ctx, title, items, x, y, lt, o = {}) {   // items: [{text, state:'check'|'x'|'empty', at}]
  const w = o.w || 860, h = 120 + items.length * 110; const s = easeOut(clamp01(lt / .4));
  ctx.save(); ctx.globalAlpha = s; ctx.translate(x, y + (1 - s) * 60);
  rr(ctx, -w / 2, 0, w, h, 34); ctx.fillStyle = 'rgba(8,24,12,.92)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = o.border || C.green; ctx.stroke();
  ctx.fillStyle = '#cfd3dc'; ctx.font = `800 40px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillText(title, -w / 2 + 50, 70);
  items.forEach((it, i) => { const iy = 160 + i * 110, on = lt >= (it.at ?? 0);
    ctx.lineWidth = 6; ctx.strokeStyle = it.state === 'x' && on ? C.red : C.green; ctx.strokeRect(-w / 2 + 50, iy - 30, 60, 60);
    if (on && it.state === 'check') { ctx.strokeStyle = C.green; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-w / 2 + 62, iy); ctx.lineTo(-w / 2 + 78, iy + 18); ctx.lineTo(-w / 2 + 106, iy - 24); ctx.stroke(); }
    if (on && it.state === 'x') { ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-w / 2 + 62, iy - 18); ctx.lineTo(-w / 2 + 98, iy + 18); ctx.moveTo(-w / 2 + 98, iy - 18); ctx.lineTo(-w / 2 + 62, iy + 18); ctx.stroke(); }
    ctx.fillStyle = C.white; ctx.font = `900 ${it.size || 52}px ${FONT}`; ctx.fillText(it.text, -w / 2 + 140, iy + 2); });
  ctx.restore();
}
function captions(ctx, groups, t, y = H * .70) {
  const g = groups.find(g => t >= g.s && t < g.e + .12); if (!g) return;
  const age = t - g.s, pop = age < .1 ? .85 + .15 * (age / .1) : 1;
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(pop, pop); ctx.font = `900 82px ${FONT}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const parts = g.words; const full = parts.map(p => p.w).join(' '); let size = 82;
  while (ctx.measureText(full).width > W * .9 && size > 50) { size -= 4; ctx.font = `900 ${size}px ${FONT}`; }
  let x = -ctx.measureText(full).width / 2;
  parts.forEach((p, i) => { const word = p.w + (i < parts.length - 1 ? ' ' : ''); const ww = ctx.measureText(word).width;
    ctx.textAlign = 'left'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(word, x, 0);
    ctx.fillStyle = p.k ? (p.k === 'r' ? C.red : C.green) : C.white; ctx.fillText(word, x, 0); x += ww; });
  ctx.restore();
}

/* ---------------- PROPS ---------------- */
function candleChart(ctx, x, y, w, h, prog, mode, t) {   // mode 'up' | 'crash'
  ctx.save(); ctx.translate(x, y);
  rr(ctx, 0, 0, w, h, 26); ctx.fillStyle = '#0a0f1e'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#2b3550'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(20, i * h / 6); ctx.lineTo(w - 20, i * h / 6); ctx.stroke(); }
  ctx.fillStyle = '#8a93a8'; ctx.font = `800 34px ${FONT}`; ctx.fillText('GOLD · 5 MIN', 30, 52);
  const n = 22, cw = (w - 80) / n; let price = h * .62;
  for (let i = 0; i < n; i++) {
    if (i / n > prog) break;
    let d; if (mode === 'up') d = -(8 + srnd(i) * 22) + (srnd(i + 9) < .3 ? 25 : 0);
    else d = i < 6 ? -(10 + srnd(i) * 18) : (srnd(i + 3) < .2 ? -12 : 24 + srnd(i) * 34);
    const o = price, c = Math.max(90, Math.min(h - 40, price + d)); price = c;
    const up = c < o, cx = 40 + i * cw + cw / 2;
    ctx.strokeStyle = up ? C.green : C.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, Math.min(o, c) - 14); ctx.lineTo(cx, Math.max(o, c) + 14); ctx.stroke();
    ctx.fillStyle = up ? C.green : C.red; ctx.fillRect(cx - cw * .32, Math.min(o, c), cw * .64, Math.max(6, Math.abs(c - o)));
  }
  ctx.restore();
}
function phoneChat(ctx, x, y, lt, msgs, o = {}) {   // generic chat app (no real logo)
  const s = easeOut(clamp01(lt / .4)); ctx.save(); ctx.translate(x, y + (1 - s) * 120); ctx.globalAlpha = s;
  rr(ctx, -260, 0, 520, 900, 60); ctx.fillStyle = '#11131a'; ctx.fill(); rr(ctx, -236, 24, 472, 852, 42); ctx.fillStyle = '#17212b'; ctx.fill();
  ctx.fillStyle = '#232e3c'; ctx.fillRect(-236, 24, 472, 110); ctx.fillStyle = '#5aa0e6'; ctx.beginPath(); ctx.arc(-170, 79, 34, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `800 30px ${FONT}`; ctx.fillText(o.group || 'GOLD SIGNALS VIP', -120, 72); ctx.fillStyle = '#8a9bb0'; ctx.font = `600 22px ${FONT}`; ctx.fillText(o.members || '48,210 members', -120, 104);
  msgs.forEach((m, i) => { if (lt < m.at) return; const ms = backOut(clamp01((lt - m.at) / .3)); const my = 180 + i * 170;
    ctx.save(); ctx.translate(-200, my); ctx.scale(ms, ms); ctx.font = `800 34px ${FONT}`; const tw = Math.min(400, ctx.measureText(m.text).width + 50);
    rr(ctx, 0, 0, tw, 120, 26); ctx.fillStyle = '#2b5278'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(m.text, 25, 52); ctx.fillStyle = '#9fb7d0'; ctx.font = `600 22px ${FONT}`; ctx.fillText(m.sub || '9:41 PM', 25, 96); ctx.restore(); });
  ctx.restore();
}
function pnlCard(ctx, x, y, value, lt) {
  const s = backOut(clamp01(lt / .3)), pos = value >= 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -300, -110, 600, 220, 30); ctx.fillStyle = 'rgba(10,14,28,.94)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = pos ? C.green : C.red; ctx.stroke();
  ctx.fillStyle = '#9aa3b8'; ctx.font = `800 32px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('LIVE P&L', 0, -50);
  ctx.fillStyle = pos ? C.green : C.red; ctx.font = `900 92px ${FONT}`; ctx.shadowColor = pos ? C.green : C.red; ctx.shadowBlur = 30;
  ctx.fillText((pos ? '+' : '-') + '₹' + Math.abs(Math.round(value)).toLocaleString('en-IN'), 0, 50); ctx.restore();
}
function newsBanner(ctx, y, lt, text) { const s = easeOut(clamp01(lt / .25)); ctx.save(); ctx.translate((1 - s) * -W, y); ctx.fillStyle = '#d11f2f'; ctx.fillRect(0, 0, W, 130); ctx.fillStyle = '#fff'; ctx.font = `900 60px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillText('BREAKING', 40, 65); ctx.fillStyle = '#111'; ctx.fillRect(400, 0, W - 400, 130); ctx.fillStyle = '#fff'; ctx.font = `800 42px ${FONT}`; ctx.fillText(text, 430, 66); ctx.restore(); }
function confetti(ctx, t, n = 90) { for (let i = 0; i < n; i++) { const x = srnd(i) * W, y = ((srnd(i + 50) * H + t * (300 + srnd(i + 7) * 300)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = ['#ff4d3d', '#f1c75b', '#7ddc2f', '#3fa9f5', '#fff'][i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }

/* ---------------- PUPPET CHARACTER (flat cut-out) ---------------- */
// pose angles in degrees: {la,le,ra,re} (shoulder, elbow) 0 = arm hanging down, + = forward/up outward
const POSES = {
  idle: t => ({ la: 8 + Math.sin(t * 1.6) * 3, le: 6, ra: 8 - Math.sin(t * 1.6) * 3, re: 6 }),
  talk: t => ({ la: 20 + Math.sin(t * 5) * 8, le: 50, ra: 35 + Math.sin(t * 5 + 1) * 12, re: 65 }),
  wave: t => ({ la: 8, le: 6, ra: 150, re: 20 + Math.sin(t * 9) * 25 }),
  cheer: t => ({ la: 160 + Math.sin(t * 8) * 6, le: 10, ra: 160 - Math.sin(t * 8) * 6, re: 10 }),
  shrug: t => ({ la: 55, le: 95, ra: 55, re: 95 }),
  think: t => ({ la: 25, le: 100, ra: 50, re: 140 }),
  phone: t => ({ la: 8, le: 6, ra: 40, re: 120 }),
  hold: t => ({ la: 45, le: 70, ra: 45, re: 70 }),
  sad: t => ({ la: 2, le: 2, ra: 2, re: 2 }),
  panic: t => ({ la: 150 + Math.sin(t * 14) * 15, le: 30, ra: 150 - Math.sin(t * 14) * 15, re: 30 }),
  headhold: t => ({ la: 145, le: 150, ra: 145, re: 150 }),
  point: t => ({ la: 8, le: 6, ra: 90, re: 0 })
};
function puppet(ctx, x, y, sc, o, t) {
  // o: {shirt, pants, hair:'boy'|'bun', skin, pose, poseFrom, poseW, mood, talk, sweat, bindi, saree, flip, sit}
  const P = POSES[o.pose || 'idle'](t), P0 = o.poseFrom ? POSES[o.poseFrom](t) : P, w = o.poseW ?? 1;
  const pa = {}; for (const k in P) pa[k] = lerp(P0[k], P[k], w);
  const bob = Math.sin(t * 2.4 + (o.seed || 0)) * 4;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(sc * (o.flip ? -1 : 1), sc); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const ink = C.ink, LW = 9;
  const skin = o.skin || C.skin;
  // legs
  if (!o.bust) {
    if (o.saree) { ctx.fillStyle = '#e8e2d2'; ctx.fillRect(-70, 160, 60, 200); ctx.fillRect(10, 160, 60, 200); ctx.lineWidth = LW; ctx.strokeStyle = ink; ctx.strokeRect(-70, 160, 60, 200); ctx.strokeRect(10, 160, 60, 200);
      ctx.fillStyle = '#6b4a2a'; rr(ctx, -80, 350, 75, 28, 10); ctx.fill(); rr(ctx, 5, 350, 75, 28, 10); ctx.fill(); }
    else if (o.sit) { ctx.fillStyle = o.pants || '#1c2433'; ctx.fillRect(-80, 150, 160, 70); ctx.fillRect(-80, 200, 60, 150); ctx.fillRect(20, 200, 60, 150); ctx.lineWidth = LW; ctx.strokeStyle = ink; ctx.strokeRect(-80, 200, 60, 150); ctx.strokeRect(20, 200, 60, 150); ctx.fillStyle = '#d8d8d8'; rr(ctx, -95, 340, 85, 30, 12); ctx.fill(); rr(ctx, 15, 340, 85, 30, 12); ctx.fill(); }
    else { ctx.fillStyle = o.pants || '#1c2433'; ctx.fillRect(-70, 150, 62, 220); ctx.fillRect(8, 150, 62, 220); ctx.lineWidth = LW; ctx.strokeStyle = ink; ctx.strokeRect(-70, 150, 62, 220); ctx.strokeRect(8, 150, 62, 220);
      ctx.fillStyle = '#d8d8d8'; rr(ctx, -82, 360, 84, 30, 12); ctx.fill(); ctx.stroke(); rr(ctx, 0, 360, 84, 30, 12); ctx.fill(); ctx.stroke(); }
  }
  // arms (behind torso edges): shoulder at (+-118, -60)
  const arm = (side, sa, ea) => { ctx.save(); ctx.translate(side * 112, -50); ctx.rotate(-side * sa * Math.PI / 180);
    ctx.fillStyle = skin; ctx.strokeStyle = ink; ctx.lineWidth = LW; rr(ctx, -20, 0, 40, 110, 18); ctx.fill(); ctx.stroke();
    ctx.translate(0, 105); ctx.rotate(-side * ea * Math.PI / 180); rr(ctx, -20, 0, 40, 105, 18); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 112, 30, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); };
  arm(-1, pa.la, pa.le); arm(1, pa.ra, pa.re);
  // torso
  ctx.fillStyle = o.shirt || '#6f7280'; ctx.strokeStyle = ink; ctx.lineWidth = LW;
  rr(ctx, -110, -90, 220, 250, 26); ctx.fill(); ctx.stroke();
  if (o.saree) { ctx.fillStyle = o.sareeAccent || '#e3a83c'; ctx.beginPath(); ctx.moveTo(40, -90); ctx.lineTo(110, -90); ctx.lineTo(110, 160); ctx.lineTo(70, 160); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(-80 + (i % 4) * 36, -40 + Math.floor(i / 4) * 60, 6, 0, 7); ctx.fill(); } }
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-40, 95); ctx.quadraticCurveTo(0, 115, 40, 95); ctx.stroke();
  // sleeves (square cut-out pads)
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 112, -50); ctx.rotate(-s * Math.min(pa[s < 0 ? 'la' : 'ra'], 60) * Math.PI / 180 * .5); ctx.fillStyle = o.shirt || '#6f7280'; ctx.strokeStyle = ink; ctx.lineWidth = LW; rr(ctx, -40, -40, 80, 95, 10); ctx.fill(); ctx.stroke(); ctx.restore(); }
  // neck + collar
  ctx.fillStyle = skin; ctx.fillRect(-30, -130, 60, 50); ctx.strokeStyle = ink; ctx.lineWidth = LW; ctx.strokeRect(-30, -130, 60, 50);
  ctx.fillStyle = '#e9e9ee'; ctx.beginPath(); ctx.moveTo(-36, -90); ctx.quadraticCurveTo(0, -60, 36, -90); ctx.fill();
  // head
  ctx.save(); ctx.translate(0, -240); ctx.rotate(Math.sin(t * 1.3 + (o.seed || 0)) * .03 + (o.tilt || 0));
  ctx.fillStyle = skin; ctx.strokeStyle = ink; ctx.lineWidth = LW;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 112, 10, 22, 34, 0, 0, 7); ctx.fill(); ctx.stroke(); if (o.hair === 'bun') { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(s * 112, 46, 9, 0, 7); ctx.fill(); ctx.fillStyle = skin; } }
  rr(ctx, -110, -110, 220, 240, 90); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(200,120,70,.25)'; ctx.beginPath(); ctx.ellipse(0, 105, 70, 18, 0, 0, 7); ctx.fill();
  // hair
  ctx.fillStyle = o.hairColor || '#111318';
  if (o.hair === 'bun') { ctx.beginPath(); ctx.moveTo(-112, 20); ctx.quadraticCurveTo(-120, -130, 0, -125); ctx.quadraticCurveTo(120, -130, 112, 20); ctx.quadraticCurveTo(80, -60, 0, -70); ctx.quadraticCurveTo(-80, -60, -112, 20); ctx.fill(); ctx.beginPath(); ctx.arc(0, -125, 45, 0, 7); ctx.fill();
    ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(0, -68); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-118, 10); ctx.quadraticCurveTo(-130, -150, 10, -135); ctx.quadraticCurveTo(130, -130, 116, 0); ctx.lineTo(98, -55); ctx.quadraticCurveTo(60, -40, 30, -78); ctx.quadraticCurveTo(-10, -45, -55, -70); ctx.quadraticCurveTo(-80, -40, -98, -40); ctx.closePath(); ctx.fill(); }
  // face
  const mood = o.mood || 'neutral', blink = ((t + (o.seed || 0)) % 3.3) > 3.18;
  for (const s of [-1, 1]) { const ex = s * 48, ey = 10;
    if (blink || mood === 'happy') { ctx.strokeStyle = ink; ctx.lineWidth = 8; ctx.beginPath(); if (mood === 'happy') ctx.arc(ex, ey + 8, 18, Math.PI * 1.15, Math.PI * 1.85); else { ctx.moveTo(ex - 22, ey); ctx.lineTo(ex + 22, ey); } ctx.stroke(); }
    else { const big = mood === 'shocked' || mood === 'panic'; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, big ? 30 : 27, big ? 26 : 18, 0, 0, 7); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 6; ctx.stroke();
      ctx.fillStyle = '#5a3218'; ctx.beginPath(); ctx.arc(ex + (o.look || 0) * 6, ey + 2, big ? 11 : 13, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(ex + (o.look || 0) * 6, ey + 2, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 4, ey - 4, 4, 0, 7); ctx.fill();
      if (mood === 'sad' || mood === 'tired') { ctx.fillStyle = skin; ctx.fillRect(ex - 32, ey - 30, 64, 22); ctx.strokeStyle = ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 28, ey - 8); ctx.lineTo(ex + 28, ey - 8); ctx.stroke(); } }
    // brows
    ctx.strokeStyle = ink; ctx.lineWidth = 11; ctx.beginPath();
    if (mood === 'angry' || mood === 'determined') { ctx.moveTo(ex - 28, ey - 40 - s * 0); ctx.lineTo(ex + 28, ey - 30 + (s > 0 ? -10 : 10) * -1); }
    else if (mood === 'sad' || mood === 'worried' || mood === 'panic') { ctx.moveTo(ex - 28 * s, ey - 30); ctx.lineTo(ex + 28 * s, ey - 46); }
    else if (mood === 'shocked') { ctx.moveTo(ex - 28, ey - 52); ctx.quadraticCurveTo(ex, ey - 66, ex + 28, ey - 52); }
    else { ctx.moveTo(ex - 28, ey - 38); ctx.quadraticCurveTo(ex, ey - 46, ex + 28, ey - 38); }
    ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,60,30,.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-4, 34); ctx.quadraticCurveTo(10, 56, -6, 62); ctx.stroke();
  if (o.bindi) { ctx.fillStyle = '#c0182f'; ctx.beginPath(); ctx.arc(0, -36, 8, 0, 7); ctx.fill(); }
  // mouth
  const open = o.talk ? Math.abs(Math.sin(t * 13)) : 0;
  ctx.strokeStyle = ink; ctx.lineWidth = 8;
  if (open > .15) { ctx.fillStyle = '#5a1f1a'; ctx.beginPath(); ctx.ellipse(0, 88, 26, 6 + open * 16, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (mood === 'happy') { ctx.beginPath(); ctx.moveTo(-34, 80); ctx.quadraticCurveTo(0, 112, 34, 80); ctx.stroke(); }
  else if (mood === 'shocked' || mood === 'panic') { ctx.fillStyle = '#5a1f1a'; ctx.beginPath(); ctx.ellipse(0, 92, 20, 26, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (mood === 'sad' || mood === 'worried') { ctx.beginPath(); ctx.moveTo(-28, 96); ctx.quadraticCurveTo(0, 78, 28, 96); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-24, 88); ctx.lineTo(24, 86); ctx.stroke(); }
  if (o.sweat) { ctx.fillStyle = '#7cc8ff'; ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(92, -60); ctx.quadraticCurveTo(116, -20, 96, -10); ctx.quadraticCurveTo(74, -20, 92, -60); ctx.fill(); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}
function phoneInHand(ctx, x, y, sc, glowCol) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rr(ctx, -55, -95, 110, 190, 18); ctx.fillStyle = '#111'; ctx.fill(); rr(ctx, -46, -84, 92, 168, 10); ctx.fillStyle = glowCol || '#2b5278'; ctx.fill(); ctx.restore(); }
function desk(ctx, y, o = {}) { ctx.fillStyle = '#5c3b1e'; ctx.fillRect(0, y, W, 40); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.strokeRect(-10, y, W + 20, 40); ctx.fillStyle = '#4a2f17'; ctx.fillRect(60, y + 40, 40, 400); ctx.fillRect(W - 100, y + 40, 40, 400);
  if (o.laptop) { ctx.fillStyle = '#2a2f3a'; rr(ctx, W - 520, y - 300, 440, 290, 16); ctx.fill(); ctx.lineWidth = 8; ctx.stroke(); rr(ctx, W - 500, y - 282, 400, 250, 8); ctx.fillStyle = o.screen || '#0b1530'; ctx.fill(); ctx.fillStyle = '#3a3f4c'; ctx.fillRect(W - 560, y - 12, 520, 14); } }

/* ---------------- RUNTIME ---------------- */
function makeCaptionGroups(words) { const G = []; let cur = []; for (const w of words) { cur.push(w); if (cur.length === 2 || /[.?!,…]$/.test(w.w)) { G.push({ s: cur[0].s, e: cur[cur.length - 1].e, words: cur }); cur = []; } } if (cur.length) G.push({ s: cur[0].s, e: cur[cur.length - 1].e, words: cur }); return G; }
function runStory(STORY) {
  const cv = document.getElementById('c'), ctx = cv.getContext('2d'), G = makeCaptionGroups(STORY.words);
  function draw(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    const i = STORY.scenes.findIndex(s => t >= s.s && t < s.e), sc = STORY.scenes[i < 0 ? STORY.scenes.length - 1 : i];
    const lt = t - sc.s, dur = sc.e - sc.s;
    // camera: slow push-in + optional shake
    const z = 1 + (sc.zoom ?? .06) * ease(clamp01(lt / dur)); let sx = 0, sy = 0;
    if (sc.shake && lt < sc.shake) { sx = Math.sin(lt * 80) * 14 * (1 - lt / sc.shake); sy = Math.cos(lt * 70) * 14 * (1 - lt / sc.shake); }
    ctx.save(); ctx.translate(W / 2 + sx, H / 2 + sy); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    sc.draw(ctx, lt, t, dur);
    ctx.restore();
    // quick dip-to-black between scenes
    const fin = clamp01(lt / .12), fout = clamp01((sc.e - t) / .1); const a = 1 - Math.min(fin, fout); if (a > 0 && !sc.noFade) { ctx.fillStyle = `rgba(0,0,0,${a * .85})`; ctx.fillRect(0, 0, W, H); }
    if (STORY.badge && t < STORY.badgeUntil) epBadge(ctx, STORY.badge);
    if (STORY.watermark) { ctx.globalAlpha = .55; ctx.fillStyle = '#fff'; ctx.font = `900 34px ${FONT}`; ctx.textAlign = 'right'; ctx.fillText(STORY.watermark, W - 40, 100); ctx.textAlign = 'left'; ctx.globalAlpha = 1; }
    if (!sc.noCaptions) captions(ctx, G, t, sc.capY ? H * sc.capY : H * .70);
  }
  window.__seek = t => draw(t); window.__ready = true;
  let t0 = performance.now(); (function loop() { if (window.__offline) return; draw(((performance.now() - t0) / 1000) % STORY.duration); requestAnimationFrame(loop); })();
}
