// What if talking to your crush was a quick-time event?
export const meta = {
  question: 'Who would press ✕ first:<br><em>YOU</em> or your crush? 💘',
  send: 'Send this to your best friend 😂',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:210px;left:0;right:0;text-align:center"><div style="display:inline-flex;align-items:center;gap:34px;padding:16px 56px 20px;border-radius:120px;background:#120428;border:7px solid #00f0ff;box-shadow:0 0 70px rgba(0,240,255,.8),inset 0 0 40px rgba(255,43,214,.4)"><span style="display:inline-block;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#8ad8ff,#1f6bff 70%);border:8px solid #fff;font:700 120px/140px 'Liberation Sans';color:#fff;text-shadow:0 5px 0 #0a2a80">✕</span><span style="font:italic 700 132px 'Liberation Sans Narrow';color:#fff;letter-spacing:2px;text-shadow:0 0 30px #ff2bd6,6px 6px 0 #ff2bd6">TO SAY HI</span></div><div style="margin-top:18px;font:italic 700 66px 'Liberation Sans Narrow';letter-spacing:10px;color:#ffe14a;text-shadow:0 0 24px #ff8a1f">💘 CRUSH QTE · 3 SECONDS</div></div>`,
};
const HL = 160;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// QTE prompt: button + shrinking ring. k = 0..1 time used
const qte = (k, { label = 'SAY HI', btn = '✕', col = '#1f6bff', x = 1380, y = 300, p = 1, fail = false } = {}) => {
  const r = 120 * (1 - k) + 112; const rc = k > 0.7 ? '#ff2b4f' : '#00f0ff';
  return `<div style="position:absolute;left:${x}px;top:${y}px;opacity:${p};transform:translate(-50%,-50%)">
  <div style="position:absolute;left:50%;top:50%;width:${r * 2}px;height:${r * 2}px;transform:translate(-50%,-50%);border-radius:50%;border:10px solid ${fail ? '#ff2b4f' : rc};box-shadow:0 0 40px ${fail ? '#ff2b4f' : rc}"></div>
  <div style="width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#9fe0ff,${fail ? '#a0102a' : col} 70%);border:9px solid #fff;font:700 150px/186px 'Liberation Sans';color:#fff;text-align:center;text-shadow:0 6px 0 rgba(0,0,0,.35);box-shadow:0 0 60px ${col}">${btn}</div>
  <div style="position:absolute;right:-40px;top:${r + 120}px;white-space:nowrap;font:italic 700 58px 'Liberation Sans Narrow';color:#fff;letter-spacing:4px;text-shadow:0 0 20px ${col},4px 4px 0 #120428">PRESS ${btn} · ${label}</div></div>`;
};
const hall = (S, W, { hx = HL - 2.6, gx = HL + 1.4, friend = false } = {}) => {
  const { C, place, idle, only } = W; only('HALL');
  place(C.girl, gx, -2.4, -0.35); idle(C.girl, S.t, 1); C.girl.armL.sh.rotation.set(-0.9, 0, -0.3); C.girl.armL.el.rotation.x = -1.2;
  place(C.hero, hx, -2.2, 0.6); idle(C.hero, S.t);
  if (friend) { place(C.friend, hx - 1.3, -2.6, 0.6); idle(C.friend, S.t, 2); }
};
export const lines = [
  (S, W) => { // hook: QTE already live
    hall(S, W); const { C, lerp, shot } = W;
    C.hero.body.rotation.z = Math.sin(S.t * 40) * 0.02; C.hero.armL.sh.rotation.set(0, 0, -0.3); C.hero.armR.sh.rotation.set(0, 0, 0.3);
    S.mood = { hero: 'nervous', girl: 'happy' }; S.look = { hero: [0.4, 0] };
    shot([HL + lerp(-1.6, -1.0, S.k), 2.5, lerp(4.6, 4.0, S.k)], [HL - 0.8, 2.1, -2.3]);
    S.h += vig(`rgba(255,43,214,${0.2 + 0.08 * Math.sin(S.t * 8)})`) + (S.t > 2.4 ? qte((S.t * 0.35) % 1, { x: 1700, y: 330 }) : '') + W.heartMeter(C.girl, 50);
  },
  (S, W) => { // 3 seconds countdown
    hall(S, W); const { C, lerp, shot, seg } = W;
    C.hero.armL.sh.rotation.set(0, 0, -0.3); C.hero.armR.sh.rotation.set(0, 0, 0.3);
    S.mood = { hero: 'panic', girl: 'neutral' }; S.look = { hero: [0.4, 0] };
    shot([HL - 2.0, 2.4, lerp(2.4, 2.0, S.k)], [HL - 2.6, 2.2, -2.2]);
    const k = Math.min(1, S.lt / S.span); const n = 3 - Math.min(2, Math.floor(k * 3));
    S.h += qte(k, { x: 1700, y: 330 }) + `<div style="position:absolute;left:300px;top:200px;font:italic 700 260px 'Liberation Sans Narrow';color:#ffe14a;text-shadow:0 0 50px #ff8a1f,8px 8px 0 #120428;transform:scale(${1.3 - (k * 3 % 1) * 0.3})">${n}</div>`;
  },
  (S, W) => { // panic mashing: wrong buttons
    hall(S, W, { hx: HL - 1.2 }); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(-0.3, 0, 2.3 + Math.sin(S.t * 18) * 0.4); C.hero.armR.el.rotation.z = 0.5; C.hero.armL.sh.rotation.set(-0.6, 0, -0.4);
    S.mood = { hero: 'happy', girl: 'shocked' }; S.look = { hero: [0.35, 0], girl: [-0.3, 0] };
    shot([HL + 0.1, 2.45, lerp(3.4, 3.0, S.k)], [HL + 0.1, 2.15, -2.3]);
    const B = [['□', '#ff2bd6'], ['△', '#3dff9a'], ['○', '#ff2b4f'], ['□', '#ff2bd6'], ['△', '#3dff9a']];
    const i = Math.floor(S.lt * 3.5) % B.length;
    S.h += qte(Math.min(1, 0.4 + S.k * 0.6), { btn: B[i][0], col: B[i][1], label: 'WRONG BUTTON', x: 1700, y: 330 }) + W.chip('🗣️ HI! HELLO! NICE SHOES?', { left: 70, top: 640, col: '#ffe14a' });
  },
  (S, W) => { // failed
    hall(S, W, { hx: HL - 1.2 }); const { C, lerp, shot, seg } = W;
    C.hero.armR.sh.rotation.set(-2.3, 0, 0.4); C.hero.armR.el.rotation.x = -1.9; C.hero.body.rotation.x = 0.15; C.hero.armL.sh.rotation.set(0, 0, -0.2);
    S.mood = { hero: 'sad', girl: 'neutral' };
    shot([HL - 0.6, 2.4, lerp(2.4, 2.1, S.k)], [HL - 1.2, 2.15, -2.2]);
    S.h += (S.lt < 0.25 ? W.glitch() : '') + vig('rgba(255,0,40,.4)') + `<div style="position:absolute;left:0;right:0;top:120px;text-align:center;font:italic 700 170px 'Liberation Sans Narrow';color:#ff2b4f;letter-spacing:6px;text-shadow:0 0 50px #ff2b4f,8px 8px 0 #120428;transform:scale(${1.2 - seg(S.lt, 0, 0.3) * 0.2})">QTE FAILED</div>` + W.chip('↻ RETRY?', { right: 70, top: 640, col: '#00f0ff' });
  },
  (S, W) => { // friend: bro, just press it
    hall(S, W, { friend: true }); const { C, lerp, shot, seg } = W;
    const pu = seg(S.lt, 0.6, 0.9); C.friend.armR.sh.rotation.set(-1.4, 0, -0.2); C.friend.armR.el.rotation.x = -0.2 * pu; C.friend.body.rotation.x = 0.1;
    C.hero.root.position.x += pu * 0.25; C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armR.sh.rotation.set(0, 0, 0.5);
    S.mood = { friend: 'angry', hero: 'shocked', girl: 'neutral' }; S.look = { friend: [0.4, 0], hero: [-0.3, 0] };
    shot([HL - 2.6, 2.45, lerp(2.9, 2.5, S.k)], [HL - 3.3, 2.2, -2.4]);
    S.h += W.chip('🤝 FRIEND ASSIST', { left: 70, top: 96, col: '#3dff9a' }) + W.floater(C.friend, 'PUSH!', seg(S.lt, 0.6, 1.8), '#3dff9a', -0.2, 200);
  },
  (S, W) => { // okay, here I go
    const { C, lerp, shot, seg } = W; const k = seg(S.lt, 0.4, S.span);
    hall(S, W, { hx: lerp(HL - 2.2, HL - 0.6, k), friend: true }); C.friend.root.position.x = HL - 3.4;
    C.friend.armL.sh.rotation.set(-0.3, 0, -2.4); C.friend.armR.sh.rotation.set(-0.3, 0, 2.4);
    C.hero.armL.sh.rotation.set(0, 0, -0.3); C.hero.armR.sh.rotation.set(0, 0, 0.3); C.hero.body.rotation.x = Math.sin(S.t * 3) * 0.04;
    S.mood = { hero: 'nervous', friend: 'happy', girl: 'neutral' }; S.look = { hero: [0.4, 0] };
    shot([HL + lerp(-1.4, -0.8, S.k), 2.5, lerp(4.2, 3.8, S.k)], [HL - 0.6, 2.15, -2.3]);
    S.h += qte(Math.min(1, S.k * 0.8), { x: 1700, y: 330 }) + W.chip('😮‍💨 COURAGE: LOADING…', { left: 70, top: 640, col: '#ffe14a' });
  },
  (S, W) => { // twist: she pressed X first
    hall(S, W, { hx: HL - 0.6 }); const { C, lerp, shot, seg } = W;
    const t = seg(S.lt, 0.3, 0.6); C.girl.armR.sh.rotation.set(-1.4, 0, lerp(0.2, -0.3, t)); C.girl.armR.el.rotation.x = -0.2;
    C.hero.armL.sh.rotation.set(-0.8, 0, -0.3); C.hero.armR.sh.rotation.set(-0.8, 0, 0.3);
    S.mood = { girl: 'love', hero: 'shocked' }; S.look = { hero: [0.35, 0], girl: [-0.35, 0] };
    shot([HL + 0.4, 2.45, lerp(3.2, 2.8, S.k)], [HL + 0.4, 2.2, -2.35]);
    S.h += (S.lt > 0.55 && S.lt < 0.75 ? W.glitch() : '') + vig('rgba(255,43,214,.3)') + qte(0.2, { col: '#ff2bd6', label: 'SHE SAID HI', x: 1700, y: 330, p: seg(S.lt, 0.4, 0.7) }) + W.banner('💘 SHE PRESSED ✕ FIRST', seg(S.lt, 0.9, 1.2), '#ff2bd6').replace('style="', 'style="top:770px;');
  },
  (S, W) => { // combo complete: coffee
    hall(S, W, { hx: HL - 0.4, friend: true }); const { C, lerp, shot, seg } = W; C.friend.root.position.x = HL - 3.0;
    C.friend.root.position.y = Math.abs(Math.sin(S.t * 7)) * 0.12; C.friend.armL.sh.rotation.set(0, 0, -2.6); C.friend.armR.sh.rotation.set(0, 0, 2.6);
    C.hero.armR.sh.rotation.set(-0.3, 0, 2.4); C.hero.armR.el.rotation.z = 0.6;
    S.mood = { girl: 'love', hero: 'love', friend: 'happy' }; S.look = { hero: [0.35, 0], girl: [-0.35, 0] };
    shot([HL - 0.6, 2.5, lerp(4.4, 4.9, S.k)], [HL - 0.6, 2.15, -2.3]);
    S.h += vig('rgba(255,210,60,.22)') + W.bubble('☕ Coffee after class?', 1180, 300, seg(S.lt, 0.1, 0.4)) + W.heartMeter(C.girl, lerp(50, 100, seg(S.lt, 0.3, 1.2))) + `<div style="position:absolute;left:70px;top:96px;font:italic 700 120px 'Liberation Sans Narrow';color:#ffe14a;text-shadow:0 0 40px #ff8a1f,6px 6px 0 #120428;opacity:${seg(S.lt, 1.0, 1.3)};transform:rotate(-4deg)">LEVEL COMPLETE!</div>`;
  },
];
export function endScene(S, W) {
  hall(S, W, { hx: HL - 0.4, friend: true }); const { C } = W; C.friend.root.position.x = HL - 3.0;
  C.hero.armR.sh.rotation.set(-0.3, 0, 2.4); C.friend.armL.sh.rotation.set(0, 0, -2.6); C.friend.armR.sh.rotation.set(0, 0, 2.6);
  for (const [k, m] of [['girl', 'love'], ['hero', 'love'], ['friend', 'happy']]) W.pose(C[k], S.t, { mood: m });
  W.shot([HL - 0.6, 2.4, 4.8], [HL - 0.6, 2.1, -2.3], 1.0, 0.02);
}
