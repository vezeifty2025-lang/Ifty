// What if best friends had a daily streak?
export const meta = {
  question: 'How long is <em>YOUR</em><br>friendship streak? 🔥',
  send: 'Send this to your best friend 🔥',
  thumb: p => `<div class="thumb" style="opacity:${p};top:250px;left:auto;right:30px;width:560px;text-align:center"><div style="padding:16px 30px 30px;border-radius:34px;background:linear-gradient(180deg,rgba(255,90,0,.95),rgba(150,0,60,.95));border:8px solid #ffe14a;box-shadow:0 0 80px rgba(255,120,0,.8)"><div style="font:700 italic 80px 'Carlito';color:#ffe14a;letter-spacing:2px">BEST FRIEND</div><div style="font:700 italic 132px 'Carlito';line-height:.9;color:#fff;text-shadow:6px 6px 0 #4a0010">STREAK</div><div style="font:700 70px 'Carlito',Noto Color Emoji;color:#fff;margin-top:6px">🔥 DAY 99</div></div></div>`,
};
const P = 120;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// streak HUD, top centre
function hud(S, days, { timer = null, dead = false, gold = false, top = 96 } = {}) {
  const fl = dead ? 'grayscale(1) brightness(.7)' : `drop-shadow(0 0 ${24 + 10 * Math.sin(S.t * 14)}px #ff7a00)`;
  const col = gold ? '#ffd23f' : dead ? '#9a96c0' : '#ff7a00';
  const tm = timer === null ? '' : `<div style="margin-left:26px;padding:6px 26px;border-radius:16px;background:${timer <= 10 ? '#ff1f3d' : '#3a1060'};font:900 62px 'DejaVu Sans Mono';color:#fff;opacity:${timer <= 10 && Math.sin(S.t * 16) < 0 ? 0.55 : 1}">⏱ 00:${String(Math.max(0, Math.ceil(timer))).padStart(2, '0')}</div>`;
  return `<div style="position:absolute;left:50%;top:${top}px;transform:translateX(-50%);display:flex;align-items:center;padding:12px 34px;border-radius:30px;background:rgba(20,8,40,.9);border:6px solid ${col};box-shadow:0 0 60px ${col}99"><span style="font:96px Noto Color Emoji;filter:${fl}">🔥</span><span style="margin-left:16px;font:900 90px 'Fira Sans';color:${col}">${days}</span><span style="margin-left:14px;font:900 38px 'Fira Sans';color:#fff;letter-spacing:3px;line-height:1">DAY<br>STREAK</span>${tm}</div>`;
}
const bed = (S, W, mood = 'sad') => {
  const { C, place, only, idle } = W; only('BED'); W.bloom.strength = 0.15; W.night(0.65);
  place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.body.rotation.x = 0.22; C.hero.head.rotation.x = 0.3; S.mood = { hero: mood };
};
const bedShot = (W, S) => W.shot([W.lerp(0.6, 1.0, S.k), 2.6, 0.6], [3.3, 1.85, -3.7], undefined, 0.004);
const park = (S, W) => { const { C, place, only, idle, parkMode, FPHONE } = W; only('PARK'); parkMode(false); W.bloom.strength = 0.6; place(C.friend, P, 0.4, 0.15); idle(C.friend, S.t); FPHONE.visible = true; C.friend.armR.sh.rotation.set(-1.3, 0, 0.3); C.friend.armR.el.rotation.x = -1.1; };
const duo = (S, W) => {
  const { C, place, only, idle } = W; only('BED'); W.bloom.strength = 0.15; W.night(0.5);
  place(C.friend, 0.67, -1.6, -0.8); place(C.hero, -0.67, -1.6, 0.8); idle(C.friend, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.friend, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
};
const confetti = (S, a = 1) => [...Array(14)].map((_, i) => { const q = (S.t * 0.45 + i / 14) % 1; return `<div style="position:absolute;left:${120 + i * 125}px;top:${-40 + q * 1000}px;font:${44 + (i % 3) * 16}px Noto Color Emoji;opacity:${a};transform:rotate(${q * 400}deg)">${['🔥', '🎉', '⭐', '🍕'][i % 4]}</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: streak about to die, he is ignoring the phone
    bed(S, W); const { C } = W; C.hero.armL.sh.rotation.set(-0.6, 0, 0.3); C.hero.armR.sh.rotation.set(-0.6, 0, -0.3); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.6;
    W.shot([W.lerp(1.6, 1.9, S.k), 2.6, W.lerp(1.0, 0.4, S.k)], [2.7, 1.85, -3.7], undefined, 0.004);
    S.h += vig(`rgba(255,60,0,${0.25 + 0.12 * Math.sin(S.t * 10)})`) + hud(S, 99, { timer: 59 - S.t * 0.5 }) + W.chip('📳 BRO CALLING…', { left: 70, top: 640, col: '#12d67a' }).replace('padding', `transform:translateX(${Math.sin(S.t * 50) * 5}px);padding`);
  },
  (S, W) => { // friend: day 100 tonight!
    park(S, W); const { C, lerp, shot } = W; C.friend.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14; C.friend.armL.sh.rotation.set(0, 0, -2.6);
    S.mood = { friend: 'happy' };
    shot([P + lerp(0.6, 0.3, S.k), 2.5, lerp(5.8, 5.3, S.k)], [P, 1.75, 0.4]);
    S.h += hud(S, 99) + W.chip('🎯 NEXT: DAY 100', { right: 70, top: 640, col: '#ffd23f' }) + confetti(S, 0.7);
  },
  (S, W) => { // worst week
    bed(S, W); bedShot(W, S); const { seg } = W;
    S.h += vig('rgba(30,30,140,.5)') + hud(S, 99, { timer: 40 }) + W.chip('📉 WORST WEEK EVER', { left: 70, top: 640, col: '#9a96c0' }).replace('padding', `opacity:${seg(S.lt, 0.2, 0.5)};padding`) + W.chip('🔕 DO NOT DISTURB', { right: 70, top: 640, col: '#ff3d6a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
  (S, W) => { // friend: bro? you there?
    park(S, W); const { C, lerp, shot, seg } = W; C.friend.head.rotation.x = 0.15;
    S.mood = { friend: 'nervous' }; S.look = { friend: [0, 0.12] };
    shot([P + 0.3, 2.45, lerp(4.6, 4.2, S.k)], [P, 1.9, 0.4]);
    S.h += vig('rgba(0,160,120,.25)') + hud(S, 99, { timer: 25 }) + W.chip(`💬 UNREAD: ${12 + Math.floor(seg(S.lt, 0.2, 1.5) * 11)}`, { right: 70, top: 640, col: '#12d67a' }) + W.chip('✓✓ SEEN? NO', { left: 70, top: 640, col: '#ff3d6a' });
  },
  (S, W) => { // countdown 10 seconds
    bed(S, W); const { C, lerp, shot } = W; C.hero.head.rotation.x = 0.4;
    shot([lerp(0.9, 1.3, S.k), 2.5, lerp(0.4, -0.1, S.k)], [3.3, 1.85, -3.7], undefined, 0.004);
    const tm = 10 - S.lt * (9 / S.span);
    S.h += vig(`rgba(255,0,40,${0.3 + 0.2 * Math.sin(S.t * 16)})`) + `<div style="transform:translateX(${Math.sin(S.t * 50) * 6}px)">${hud(S, 99, { timer: tm })}</div>` + `<div style="position:absolute;left:330px;top:300px;transform:translateX(-50%);font:900 260px 'DejaVu Sans Mono';color:#ff1f3d;text-shadow:0 0 60px #ff1f3d;opacity:.9">${Math.max(1, Math.ceil(tm))}</div>`;
  },
  (S, W) => { // knock knock, timer frozen at 1
    bed(S, W, 'shocked'); const { C, lerp, shot, seg } = W; C.hero.head.rotation.y = -0.5; C.hero.head.rotation.x = 0.05; C.hero.body.rotation.x = 0.05;
    shot([lerp(0.8, 1.1, S.k), 2.6, 0.5], [3.3, 1.85, -3.7], undefined, 0.004);
    S.h += vig('rgba(255,0,40,.25)') + hud(S, 99, { timer: 1 }) + `<div class="pop" style="left:70px;top:560px;transform:none;background:rgba(30,25,70,.92);font-size:72px;opacity:${seg(S.lt, 0.1, 0.3)}">🚪 KNOCK KNOCK</div>`;
  },
  (S, W) => { // friend with pizza: streak protected
    const { C, place, only, idle, lerp, shot, seg, PIZZA } = W; only('BED'); W.bloom.strength = 0.15; W.night(0.55);
    place(C.friend, -1.4, -1.2, 0.6); idle(C.friend, S.t, 1); PIZZA.visible = true;
    S.mood = { friend: 'love' };
    shot([lerp(-0.4, -0.1, S.k), 2.6, lerp(4.6, 4.2, S.k)], [-1.4, 2.45, -1.2]);
    const p = seg(S.lt, 0.9, 1.2);
    S.h += vig('rgba(0,220,140,.3)') + hud(S, 99, { timer: 1 }).replace('⏱ 00:01', p > 0 ? '🛡️ SAVED' : '⏱ 00:01') + W.banner('🛡️ STREAK PROTECTED', p, '#3dff9a').replace('style="', 'style="top:770px;');
  },
  (S, W) => { // day 100, hug
    duo(S, W); const { lerp, shot, seg } = W;
    S.mood = { friend: 'love', hero: 'love' };
    shot([lerp(0.0, 0.2, S.k), 2.5, lerp(2.4, 3.0, S.k)], [0, 2.2, -1.6]);
    const p = seg(S.lt, 0.2, 0.5);
    S.h += vig('rgba(255,180,0,.3)') + hud(S, p > 0 ? 100 : 99, { gold: p > 0 }) + confetti(S, p) + W.chip('🎁 REWARD: A REAL ONE', { left: 70, top: 640, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
];
export function endScene(S, W) { duo(S, W); W.pose(W.C.friend, S.t, { mood: 'love' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([0.3, 2.5, 3.6], [0, 2.0, -1.6], 1.0, 0.02); }
