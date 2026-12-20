// What if Christmas at home was a game lobby?
export const meta = {
  question: 'Who is <em>YOUR</em><br>Player Five? 🎄',
  send: 'Send this to your dad ❤️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:200px;left:auto;right:80px;text-align:right"><div style="display:inline-block;font:700 64px 'Caladea';letter-spacing:8px;color:#00f0ff;background:rgba(10,4,40,.88);padding:6px 30px;border-radius:16px;text-shadow:0 0 20px #00f0ff">🎄 CHRISTMAS LOBBY</div><div style="display:inline-block;margin-top:10px;font:700 170px 'Caladea';line-height:1;color:#fff;background:linear-gradient(180deg,#0f7a3a,#06381c);padding:10px 50px 24px;border-radius:22px;border:8px solid #ff2b4f;box-shadow:0 0 0 8px #ffe14a,0 0 90px rgba(255,40,80,.8);text-shadow:6px 6px 0 #02160b">4 / 5</div><div style="margin-top:16px;font:700 60px 'Caladea';color:#ffe14a;background:rgba(10,4,40,.85);display:inline-block;padding:4px 26px;border-radius:14px;text-shadow:3px 3px 0 #2a0010,0 0 24px #ff2b4f">WAITING FOR PLAYER 5…</div></div>`,
};
const H = 280, O = 200;
const SKY = '#1a1060';
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// lobby panel, left side. st: per slot 'ready' | 'wait' | 'empty' | 'away' | 'kick' | 'joined'
const ROWS = [['P1', '👩 MOM'], ['P2', '👧 SISTER'], ['P3', '🐶 DOG'], ['P4', '👨 DAD'], ['P5', '🧑 HIM']];
function lobby(S, st, { p = 1, title = '🎄 CHRISTMAS LOBBY', top = 96 } = {}) {
  const n = st.filter(x => x === 'ready' || x === 'joined').length;
  const b = Math.sin(S.t * 9) > 0 ? 1 : 0.35;
  const row = (r, s) => {
    const col = s === 'ready' || s === 'joined' ? '#3dff9a' : s === 'kick' ? '#ff2b4f' : s === 'away' ? '#8a86b0' : '#ffe14a';
    const tag = s === 'ready' ? 'READY ✔' : s === 'joined' ? 'JOINED ✔' : s === 'kick' ? 'KICK?' : s === 'away' ? 'AWAY · 1,200 KM' : s === 'empty' ? 'EMPTY' : '…';
    const on = s === 'empty' || s === 'kick' || s === 'away' ? b : 1;
    return `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:8px 22px;border-radius:14px;background:${s === 'joined' ? 'rgba(61,255,154,.25)' : 'rgba(255,255,255,.07)'};border:3px solid ${col}"><span style="font:900 38px 'Fira Sans';color:#fff"><b style="color:${col}">${r[0]}</b> ${r[1]}</span><span style="font:900 32px 'Fira Sans';color:${col};opacity:${on}">${tag}</span></div>`;
  };
  return `<div style="position:absolute;left:70px;top:${top}px;width:640px;padding:18px 24px 22px;border-radius:26px;opacity:${p};background:linear-gradient(160deg,rgba(14,60,36,.93),rgba(40,8,60,.93));border:5px solid #ff2b4f;box-shadow:0 0 50px rgba(255,43,79,.6)">
  <div style="display:flex;justify-content:space-between;font:900 40px 'Fira Sans';color:#ffe14a;letter-spacing:2px"><span>${title}</span><span style="color:${n === 5 ? '#3dff9a' : '#fff'}">${n}/5</span></div>${ROWS.map((r, i) => row(r, st[i])).join('')}</div>`;
}
const home = (W, k = 0.75, open = 0) => { W.only('HOME'); W.homeState({ open, sky: SKY }); W.XMAS.visible = true; W.night(k); };
const fam = (S, W) => { // mom, sis on sofa; dad standing; dog in front
  const { C, place, idle, dog } = W;
  place(C.mom, H + 2.0, -3.25, 0.15, { seated: true }); idle(C.mom, S.t, 1);
  place(C.sis, H + 3.6, -3.25, -0.15, { seated: true }); idle(C.sis, S.t, 2);
  place(C.dad, H + 5.0, -2.5, -0.55); idle(C.dad, S.t);
  dog(H + 2.8, -1.6, -0.25, S.t, { mode: 'sit', mood: 'happy', tilt: Math.sin(S.t * 2) * 0.15 });
};
const famShot = (W, S, z0 = 5.6, z1 = 5.0) => W.shot([H + W.lerp(2.4, 2.8, S.k), 2.5, W.lerp(z0, z1, S.k)], [H + 3.0, 1.9, -2.6]);
const office = (S, W) => { const { C, place, idle, only, night } = W; only('OFF'); night(0.35); place(C.hero, O + 0.9, -1.4, -0.35); idle(C.hero, S.t); };
export const lines = [
  (S, W) => { // hook: lobby 4/5, P5 empty blinking
    home(W); fam(S, W); const { C } = W;
    C.dad.armR.sh.rotation.set(-0.3, 0, 2.2); C.dad.armR.el.rotation.z = 0.7;
    S.mood = { mom: 'happy', sis: 'happy', dad: 'neutral' }; S.look = { dad: [-0.3, 0.1] };
    famShot(W, S, 6.2, 5.4);
    S.h += vig('rgba(255,40,80,.2)') + lobby(S, ['ready', 'ready', 'ready', 'ready', 'empty']);
  },
  (S, W) => { // mom ready, sis ready, dog very ready
    home(W); fam(S, W); const { C, seg } = W;
    const a = seg(S.lt, 0.1, 0.3), b = seg(S.lt, 0.8, 1.0), c = seg(S.lt, 1.5, 1.7);
    if (a > 0) { C.mom.armR.sh.rotation.set(-0.3, 0, 2.5); C.mom.armR.el.rotation.z = 0.5; }
    if (b > 0) { C.sis.armL.sh.rotation.set(-0.3, 0, -2.5); C.sis.armL.el.rotation.z = -0.5; }
    if (c > 0) W.dog(H + 2.8, -1.6, -0.25, S.t, { mode: 'bark', mood: 'happy' });
    S.mood = { mom: 'happy', sis: 'smug', dad: 'happy' };
    W.shot([H + 2.8, 2.2, W.lerp(4.2, 3.7, S.k)], [H + 2.8, 1.6, -2.6]);
    S.h += lobby(S, [a > 0 ? 'ready' : 'wait', b > 0 ? 'ready' : 'wait', c > 0 ? 'ready' : 'wait', 'ready', 'empty']) + (c > 0 ? W.floater(C.mom, '🐶 VERY READY', seg(S.lt, 1.5, 2.6), '#ffe14a', -0.9, 380) : '');
  },
  (S, W) => { // cut: he's still at work, far away
    office(S, W); const { C, lerp, shot } = W;
    C.hero.armL.sh.rotation.set(-0.9, 0, -0.2); C.hero.armR.sh.rotation.set(-0.9, 0, 0.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.9; C.hero.body.rotation.x = 0.1;
    S.mood = { hero: 'sad' }; S.look = { hero: [0, 0.12] };
    shot([O + 0.2, 2.45, lerp(3.4, 3.0, S.k)], [O + 0.9, 2.0, -1.4]);
    S.h += vig('rgba(20,20,90,.45)') + lobby(S, ['ready', 'ready', 'ready', 'ready', 'away'], { title: '📡 HOME LOBBY' }) + W.chip('🕙 10:48 PM · STILL AT WORK', { right: 70, top: 96, col: '#00f0ff' });
  },
  (S, W) => { // hero: start without me
    office(S, W); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(-0.6, 0, 2.6); C.hero.armR.el.rotation.set(0, 0, 2.2); C.hero.armL.sh.rotation.set(0, 0, -0.25); C.hero.head.rotation.z = 0.12;
    S.mood = { hero: 'sad' }; S.look = { hero: [-0.2, 0.08] };
    shot([O + 0.4, 2.45, lerp(2.6, 2.3, S.k)], [O + 0.9, 2.25, -1.4]);
    S.h += vig('rgba(20,20,90,.45)') + W.chip('📞 CALLING: DAD', { right: 70, top: 96, col: '#3dff9a' }) + W.chip('💬 “NEXT YEAR…”', { left: 70, top: 640, col: '#8a86b0' });
  },
  (S, W) => { // system: kick player?
    home(W, 0.7); fam(S, W); const { C, seg } = W;
    C.dad.armR.sh.rotation.set(-1.3, 0, 0.2);
    S.mood = { mom: 'sad', sis: 'sad', dad: 'neutral' };
    famShot(W, S, 5.0, 4.6);
    const p = seg(S.lt, 0.05, 0.3);
    S.h += vig(`rgba(255,0,40,${0.25 + 0.1 * Math.sin(S.t * 10)})`) + lobby(S, ['ready', 'ready', 'ready', 'ready', 'kick']) + `<div style="position:absolute;left:62%;top:38%;transform:translate(-50%,-50%) scale(${0.8 + 0.2 * p});opacity:${p};padding:26px 44px;border-radius:24px;background:rgba(30,6,20,.95);border:6px solid #ff2b4f;box-shadow:0 0 70px #ff2b4f;text-align:center"><div style="font:900 56px 'Fira Sans';color:#fff">⚠ KICK PLAYER 5?</div><div style="margin-top:18px;display:flex;gap:30px;justify-content:center;font:900 46px 'Fira Sans'"><span style="padding:8px 40px;border-radius:14px;background:#ff2b4f;color:#fff">YES</span><span style="padding:8px 40px;border-radius:14px;border:4px solid #3dff9a;color:#3dff9a">NO</span></div></div>`;
  },
  (S, W) => { // dad: no, we wait
    home(W, 0.75); fam(S, W); const { C, lerp, shot, seg } = W;
    W.cross(C.dad);
    S.mood = { dad: 'angry', mom: 'love', sis: 'shocked' }; S.look = { dad: [0, 0.05] };
    shot([H + 4.6, 2.45, lerp(3.0, 2.6, S.k)], [H + 5.0, 2.3, -2.5]);
    const p = seg(S.lt, 0.9, 1.2);
    S.h += (S.lt < 0.2 ? W.glitch() : '') + vig('rgba(60,200,255,.22)') + W.pop('✔ NO · LOBBY HELD BY DAD', p, 'rgba(20,140,90,.95)', 770);
  },
  (S, W) => { // twist: door opens, player 5 joined
    home(W, 0.85, W.seg(S.lt, 0.1, 0.8) * 0.9); fam(S, W); const { C, place, idle, lerp, shot, seg, suitcase } = W;
    const k = seg(S.lt, 0.5, 1.6); place(C.hero, H - 2.3 + k * 0.8, lerp(-5.0, -3.6, k), 0.5); idle(C.hero, S.t, 3); suitcase(H - 3.2 + k * 0.6, lerp(-4.9, -3.7, k), 0.4);
    C.hero.armR.sh.rotation.set(-0.3, 0, 2.5); C.hero.armR.el.rotation.z = 0.5;
    S.mood = { hero: 'happy', mom: 'shocked', sis: 'shocked', dad: 'shocked' }; S.look = { dad: [-0.4, 0], mom: [-0.4, 0], sis: [-0.4, 0] };
    shot([H + lerp(0.6, 0.2, S.k), 2.6, lerp(3.4, 3.0, S.k)], [H - 1.2, 2.1, -3.8]);
    S.h += vig('rgba(255,210,60,.25)') + W.banner('🎮 PLAYER 5 HAS JOINED!', seg(S.lt, 0.9, 1.2), '#3dff9a').replace('style="', 'style="top:770px;') + lobby(S, ['ready', 'ready', 'ready', 'ready', seg(S.lt, 0.9, 1.0) > 0 ? 'joined' : 'kick']).replace('opacity:1;', `opacity:${1 - seg(S.lt, 1.6, 2.0)};`);
  },
  (S, W) => { // hero: surprise!
    home(W, 0.9, 0.9); fam(S, W); const { C, place, lerp, shot, suitcase } = W;
    place(C.hero, H - 1.5, -3.6, 0.4); suitcase(H - 2.6, -3.7, 0.4);
    C.hero.root.position.y = Math.abs(Math.sin(S.t * 7)) * 0.1; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { hero: 'happy', mom: 'love', sis: 'happy', dad: 'love' }; S.look = { dad: [-0.4, 0] };
    shot([H - 0.6, 2.5, lerp(2.4, 2.0, S.k)], [H - 1.4, 2.3, -3.6]);
    S.h += vig('rgba(255,90,200,.22)') + W.chip('✈️ LAST FLIGHT · 1,200 KM', { right: 70, top: 96, col: '#ffe14a' });
  },
  (S, W) => { // match start: dad hug
    home(W, 0.95, 0.9); fam(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.dad, H - 0.15, -2.8, -0.8); place(C.hero, H - 1.49, -2.8, 0.8); idle(C.dad, S.t); idle(C.hero, S.t, 1);
    for (const [c, s] of [[C.dad, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { dad: 'love', hero: 'love', mom: 'love', sis: 'happy' };
    shot([H - 0.6, 2.55, lerp(3.4, 3.9, S.k)], [H - 0.6, 2.2, -2.8]);
    S.h += vig('rgba(255,210,60,.22)') + W.banner('🎄 MATCH START · 5/5', seg(S.lt, 0.1, 0.4), '#3dff9a').replace('style="', 'style="top:770px;') + W.chip('🪑 SEAT SAVED: 365 DAYS', { right: 70, top: 96, col: '#3dff9a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
];
export function endScene(S, W) {
  home(W, 0.95, 0.9); fam(S, W); const { C, place } = W;
  place(C.dad, H - 0.15, -2.8, -0.8); place(C.hero, H - 1.49, -2.8, 0.8);
  for (const [c, s] of [[C.dad, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
  for (const [k, m] of [['dad', 'love'], ['hero', 'love'], ['mom', 'love'], ['sis', 'happy']]) W.pose(C[k], S.t, { mood: m });
  W.shot([H + 0.6, 2.5, 5.4], [H + 0.8, 2.0, -2.8], 1.0, 0.02);
}
