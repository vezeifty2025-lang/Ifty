// What if life had GTA popups? "Mom will remember that."
export const meta = {
  question: 'What will <em>YOUR</em> mom<br>never forget? 💗',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:96px;left:60px;right:auto;width:1020px;text-align:left"><div style="padding:22px 44px 34px;border-radius:30px;background:linear-gradient(160deg,rgba(60,6,44,.93),rgba(24,4,40,.93));border:6px solid #ff3d9a;box-shadow:0 0 70px rgba(255,61,154,.7)"><div style="font:700 italic 56px 'Crimson Text';color:#ffb3d9">a GTA popup for real life:</div><div style="font:700 150px 'Crimson Text';line-height:.95;color:#fff;text-shadow:0 0 30px #ff3d9a,5px 6px 0 #5a0030">Mom will<br><span style="color:#ff7ac0">remember</span> that.</div></div></div>`,
};
const K = 40, HL = 160, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// GTA-style notification, top right
const gta = (S, p, txt = 'Mom will remember that.', col = '#ff3d9a', icon = '💗', top = 96) => p <= 0 ? '' : `<div style="position:absolute;right:70px;top:${top}px;width:720px;display:flex;align-items:center;gap:22px;padding:20px 30px;border-radius:14px;background:rgba(12,6,22,.9);border-left:16px solid ${col};box-shadow:0 0 50px ${col}88;opacity:${Math.min(1, p * 3)};transform:translateX(${(1 - Math.min(1, p * 3)) * 120}px)"><div style="font:86px Noto Color Emoji;filter:drop-shadow(0 0 18px ${col})">${icon}</div><div style="font:800 52px 'Fira Sans';color:#fff;line-height:1.1">${txt}</div></div>`;
const home = (W, sky = '#aee6ff', open = 0, k = 0) => { W.only('HOME'); W.homeState({ open, sky }); if (k) W.night(k); };
const hug = (S, W, x = H - 0.6) => {
  const { C, place, idle } = W; place(C.mom, x + 0.67, -2.6, -0.8); place(C.hero, x - 0.67, -2.6, 0.8); idle(C.mom, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
};
export const lines = [
  (S, W) => { // hook: mud on the floor, mom staring, popup already live
    const { C, place, only, idle, lerp, shot, cross } = W; only('KIT');
    place(C.mom, K + 0.9, -1.1, -0.45); idle(C.mom, S.t, 2); cross(C.mom);
    place(C.hero, K - 0.9, -0.8, 0.45); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -0.4); C.hero.armR.sh.rotation.set(-0.4, 0, 1.6); C.hero.armR.el.rotation.z = 1.2;
    S.mood = { mom: 'angry', hero: 'nervous' }; S.look = { mom: [-0.3, 0], hero: [0.3, 0] };
    shot([K + lerp(0.3, 0.0, S.k), 2.5, lerp(4.6, 4.0, S.k)], [K, 2.05, -1.0]);
    S.h += vig(`rgba(255,40,140,${0.22 + 0.12 * Math.sin(S.t * 10)})`) + gta(S, 1, 'Mom will remember that.', '#ff3d9a', '💀', 96) + W.chip('🧠 MOM MEMORY: 100%', { left: 70, top: 660, col: '#ff3d9a' });
  },
  (S, W) => { // dishes: +1 heart
    const { C, place, only, idle, lerp, shot, seg, floater } = W; only('KIT');
    place(C.hero, K - 0.3, -0.9, 0.2); idle(C.hero, S.t); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 7)) * 0.1; C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5);
    place(C.mom, K + 1.4, -1.6, -0.5); idle(C.mom, S.t, 2);
    S.mood = { hero: 'happy', mom: 'love' };
    shot([K + lerp(0.2, 0.5, S.k), 2.4, lerp(4.0, 3.5, S.k)], [K + 0.5, 2.05, -1.2]);
    const p = seg(S.lt, 0.6, 0.9);
    S.h += gta(S, p, 'Mom will remember that.', '#ff3d9a', '💗') + (p > 0 ? floater(C.mom, '+1 💗', seg(S.lt, 0.7, 2.0), '#ff7ac0', 0.2) : '') + W.chip('🍽️ DISHES: DONE', { left: 70, top: 96, col: '#3dff9a' });
  },
  (S, W) => { // mud on the floor
    const { C, place, only, idle, walk, lerp, shot, seg } = W; only('HALL');
    place(C.hero, HL - 1.0, -1.0, 0.5); walk(C.hero, S.t, 6); C.hero.root.position.x = HL - 2 + S.lt * 0.6;
    place(C.mom, HL + 2.0, -1.6, -0.7); idle(C.mom, S.t, 2); C.mom.armL.sh.rotation.set(-0.3, 0, -1.3); C.mom.armR.sh.rotation.set(-0.3, 0, 1.3);
    S.mood = { hero: 'happy', mom: 'shocked' };
    shot([HL + lerp(-0.5, 0.3, S.k), 2.6, 4.2], [HL + 0.3, 1.9, -1.2]);
    const p = seg(S.lt, 1.0, 1.3);
    S.h += `<div class="pop" style="top:640px;background:rgba(120,70,30,.9);font-size:58px;opacity:${seg(S.lt, 0.2, 0.5)}">👟 MUD DETECTED</div>` + gta(S, p, 'Mom will remember that.', '#ff2b2b', '💀') + (p > 0 ? vig('rgba(255,30,30,.3)') : '');
  },
  (S, W) => { // I'll call you later, leaving with a suitcase
    home(W, '#ffb36b', 0.9); const { C, place, idle, lerp, shot, seg, suitcase } = W;
    place(C.hero, H - 2.0, -4.2, -0.3); idle(C.hero, S.t); suitcase(H - 1.2, -4.1, -0.3); C.hero.armL.sh.rotation.set(-0.3, 0, -2.4); C.hero.armL.el.rotation.z = -0.6;
    place(C.mom, H + 0.2, -2.6, -0.5); idle(C.mom, S.t, 2); C.mom.armR.sh.rotation.set(-0.3, 0, 2.3); C.mom.armR.el.rotation.z = 0.6;
    S.mood = { hero: 'happy', mom: 'sad' }; S.look = { mom: [-0.3, 0.05] };
    shot([H + lerp(0.9, 0.6, S.k), 2.5, lerp(3.4, 3.0, S.k)], [H - 0.9, 2.1, -3.4]);
    S.h += gta(S, seg(S.lt, 1.0, 1.3), 'Mom will remember that.', '#9a96c0', '📵') + W.chip('📞 “LATER, MOM”', { left: 70, top: 96, col: '#9a96c0' });
  },
  (S, W) => { // years later: door opens, she's at the door
    const o = W.seg(S.lt, 0.1, 0.8) * 0.9; home(W, '#2a1a6a', o, 0.8); const { C, place, idle, lerp, shot, seg, suitcase } = W;
    const k = seg(S.lt, 0.4, 1.6); place(C.hero, H - 2.3 + k * 0.6, lerp(-5.0, -3.8, k), 0.5); idle(C.hero, S.t, 3); suitcase(H - 3.1 + k * 0.5, lerp(-4.9, -3.9, k), 0.4); C.hero.body.rotation.x = 0.08;
    place(C.mom, H + 0.3, -2.4, -0.7); idle(C.mom, S.t); C.mom.armL.sh.rotation.set(-0.8, 0, -0.2); C.mom.armR.sh.rotation.set(-0.8, 0, 0.2); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.4;
    S.mood = { hero: 'nervous', mom: 'shocked' }; S.look = { mom: [-0.4, 0] };
    shot([H + lerp(1.3, 0.9, S.k), 2.5, lerp(3.6, 3.2, S.k)], [H - 0.9, 2.0, -3.4]);
    S.h += vig('rgba(40,30,140,.4)') + W.banner('⏳ 7 YEARS LATER', seg(S.lt, 0.05, 0.35), '#00f0ff').replace('style="', 'style="top:96px;');
  },
  (S, W) => { // twist: favourite food from age 7
    const { C, place, only, idle, lerp, shot, seg, POT } = W; only('KIT'); W.FEAST.visible = true; W.night(0.6);
    place(C.mom, K + 0.7, -2.5, -0.3); idle(C.mom, S.t); POT.visible = true; C.mom.armL.sh.rotation.set(-1.25, 0, 0.1); C.mom.armR.sh.rotation.set(-1.25, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.6;
    place(C.hero, K - 1.75, -1.05, 0.75); idle(C.hero, S.t, 1);
    S.mood = { mom: 'love', hero: 'shocked' }; S.look = { hero: [0.4, 0.05] };
    shot([K + lerp(-0.6, -0.2, S.k), 2.9, lerp(4.4, 3.8, S.k)], [K - 0.3, 1.9, -1.7]);
    const p = seg(S.lt, 0.5, 0.8);
    S.h += vig('rgba(255,200,60,.25)') + gta(S, p, 'Mom remembered <b style="color:#ffd23f">everything.</b>', '#ffd23f', '⭐') + W.chip('🍗 FAVOURITE FOOD · AGE 7', { left: 70, top: 96, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.1, 0.4)};padding`);
  },
  (S, W) => { // hero: you remembered all of it?
    const { C, place, only, idle, lerp, shot, tear } = W; only('KIT'); W.FEAST.visible = true; W.night(0.6);
    place(C.hero, K - 1.75, -1.05, 0.75); idle(C.hero, S.t, 1); C.hero.armL.sh.rotation.set(-0.9, 0, -0.1); C.hero.armR.sh.rotation.set(-0.9, 0, 0.1); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.9;
    place(C.mom, K + 0.7, -2.5, -0.3); idle(C.mom, S.t);
    S.mood = { hero: 'sad', mom: 'love' }; S.look = { hero: [0.4, 0.05] };
    shot([K - lerp(1.1, 1.3, S.k), 2.45, lerp(2.6, 2.2, S.k)], [K - 1.7, 2.15, -1.05]);
    S.h += vig('rgba(255,120,200,.25)') + tear(C.hero, (S.lt * 0.7) % 1, 1.8);
  },
  (S, W) => { // payoff: hug + he calls daily
    home(W, '#ff9ad5', 0, 0.85); hug(S, W); const { lerp, shot, seg } = W;
    S.mood = { mom: 'love', hero: 'love' };
    shot([H - 0.6, 2.55, lerp(3.4, 4.0, S.k)], [H - 0.6, 2.2, -2.6]);
    S.h += vig('rgba(255,90,170,.25)') + gta(S, seg(S.lt, 0.9, 1.2), 'Mom will remember that.', '#ff3d9a', '💗') + W.chip('📞 CALLS MOM: EVERY DAY', { left: 70, top: 96, col: '#3dff9a' }).replace('padding', `opacity:${seg(S.lt, 0.2, 0.5)};padding`);
  },
];
export function endScene(S, W) { home(W, '#ff9ad5', 0, 0.85); hug(S, W); W.pose(W.C.mom, S.t, { mood: 'love' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([H - 0.2, 2.5, 4.8], [H - 0.4, 2.0, -2.6], 1.0, 0.02); }
