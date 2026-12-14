// What if your friends had levels?
const lv = (W, ch, val, col = '#8f86ff', o = {}) => W.hpBar(ch, Math.min(100, val), { label: 'LV ' + (val >= 100 ? 'MAX' : Math.round(val)), col, w: 380, ...o });
export const meta = {
  question: 'Who’s the level-MAX friend<br>in <em>YOUR</em> life? 👇',
  send: 'Send this to your real one 🫂',
  thumb: p => `<div class="thumb" style="opacity:${p}"><div style="font:900 112px 'Fira Sans';font-style:italic;color:#fff;text-shadow:0 8px 0 #3a2a8a,0 0 40px rgba(0,0,0,.5)">FRIENDS HAVE <span style="background:#8f86ff;padding:0 22px;border-radius:14px">LEVELS</span></div></div>`,
};
const B = 0, P = 120;
export const lines = [
  (S, W) => { // hook: park, two friends with levels
    const { C, place, only, idle, parkMode, lerp, shot } = W; only('PARK'); parkMode(true);
    place(C.friend, P - 1.2, 0.4, 0.4); idle(C.friend, S.t); C.friend.armR.sh.rotation.set(0, 0, 2.6);
    place(C.quiet, P + 1.3, 0.2, -0.3); idle(C.quiet, S.t, 1);
    place(C.hero, P, -0.6, 0); idle(C.hero, S.t, 2);
    S.mood = { friend: 'happy', quiet: 'neutral', hero: 'happy' };
    shot([P + lerp(-1, 1, S.k), 2.6, 6.2], [P, 1.9, 0]);
    S.h += lv(W, C.friend, 99, '#ffd36b') + lv(W, C.quiet, 3, '#9aa4c8');
  },
  (S, W) => { // loud friend bragging
    const { C, place, only, idle, parkMode, lerp, shot } = W; only('PARK'); parkMode(true);
    place(C.friend, P - 0.3, 0.4, 0.2); idle(C.friend, S.t); C.friend.armL.sh.rotation.set(0, 0, -2.5); C.friend.armR.sh.rotation.set(0, 0, 2.5);
    C.friend.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 6)) * 0.12;
    S.mood = { friend: 'happy' };
    shot([P + lerp(0.6, 0.3, S.k), 2.5, 3.4], [P - 0.3, 2.2, 0.4]);
    S.h += lv(W, C.friend, 99, '#ffd36b');
  },
  (S, W) => { // parties
    const { C, place, only, idle, parkMode, toast, seg, lerp, shot } = W; only('PARK'); parkMode(false); W.bloom.strength = 1.00;
    place(C.friend, P - 0.8, 0.2, 0.4); place(C.hero, P + 0.8, 0.2, -0.4);
    for (const [c, ph] of [[C.friend, 0], [C.hero, 1.5]]) { idle(c, S.t, ph); c.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 7 + ph)) * 0.1; c.armL.sh.rotation.z = -2 - Math.sin(S.t * 7 + ph) * 0.5; c.armR.sh.rotation.z = 2 + Math.sin(S.t * 7 + ph) * 0.5; }
    S.mood = { friend: 'happy', hero: 'happy' };
    shot([P + lerp(-0.6, 0.6, S.k), 2.4, 4.4], [P, 2.0, 0.2]);
    S.h += toast('🎉', 'PARTY QUEST +50 XP', seg(S.lt, 0.3, 0.6), '#ffd36b');
  },
  (S, W) => { // hero sick
    const { C, place, only, idle, hpBar, lerp, shot } = W; only('BED'); W.bloom.strength = 0.44;
    place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.body.rotation.x = 0.2; C.hero.head.rotation.x = 0.25;
    S.mood = { hero: 'sad' };
    shot([lerp(1.2, 1.6, S.k), 2.4, -0.6], [3.3, 1.9, -3.7], undefined, 0.004);
    S.h += hpBar(C.hero, 14, { w: 360, flash: Math.sin(S.t * 10) > 0.5 }) + `<div class="pop" style="top:140px;background:rgba(90,160,200,.85);font-size:56px">🤒 STATUS: SICK</div>`;
  },
  (S, W) => { // friend: busy -> level crashes
    const { C, place, only, idle, parkMode, seg, lerp, shot, glitch } = W; only('PARK'); parkMode(false); W.bloom.strength = 0.84;
    place(C.friend, P, 0.4, 0); idle(C.friend, S.t); C.friend.armR.sh.rotation.set(-0.5, 0, 1.0); C.friend.armR.el.rotation.set(-2.2, 0, 0);
    S.mood = { friend: 'smug' };
    shot([P + 0.3, 2.4, lerp(2.9, 2.5, S.k)], [P, 2.25, 0.4], undefined, 0.004);
    const d = seg(S.lt, 1.0, 1.6);
    S.h += lv(W, C.friend, lerp(99, 1, d), d > 0.5 ? '#ff4a5a' : '#ffd36b') + (S.lt > 1.0 && S.lt < 1.3 ? glitch() : '');
  },
  (S, W) => { // knock at the door
    const { C, place, only, idle, lerp, shot, seg } = W; only('BED');
    place(C.hero, 3.4, -3.8, -0.9, { seated: true }); idle(C.hero, S.t); C.hero.head.rotation.y = -0.5;
    S.mood = { hero: 'nervous' };
    shot([lerp(3.0, 2.6, S.k), 2.5, 1.5], [-3.5, 2.0, -1.0]);
    S.h += `<div class="pop" style="top:160px;background:rgba(30,25,70,.85);font-size:64px;opacity:${seg(S.lt, 0.2, 0.4)}">🚪 KNOCK KNOCK</div>`;
  },
  (S, W) => { // quiet: I brought soup
    const { C, place, only, idle, lerp, shot } = W; only('BED');
    place(C.quiet, -1.4, -1.2, 0.6); idle(C.quiet, S.t, 1);
    C.quiet.armL.sh.rotation.set(-1.2, 0, -0.1); C.quiet.armR.sh.rotation.set(-1.2, 0, 0.1); C.quiet.armL.el.rotation.x = C.quiet.armR.el.rotation.x = -0.6;
    S.mood = { quiet: 'happy' };
    shot([lerp(0.2, 0.0, S.k), 2.45, 1.8], [-1.4, 2.2, -1.2], undefined, 0.004);
    S.h += lv(W, C.quiet, 3, '#9aa4c8');
  },
  (S, W) => { // real level max
    const { C, place, only, idle, seg, lerp, shot, pop } = W; only('BED'); W.bloom.strength = 0.92;
    place(C.quiet, 2.0, -2.8, 0.4); idle(C.quiet, S.t, 1); place(C.hero, 3.4, -3.8, -0.9, { seated: true }); idle(C.hero, S.t);
    S.mood = { quiet: 'happy', hero: 'love' };
    shot([lerp(0.3, -0.4, S.k), 2.6, lerp(1.2, 2.2, S.k)], [2.6, 2.0, -3.2]);
    S.h += lv(W, C.quiet, lerp(3, 100, seg(S.lt, 0.2, 1.4)), '#ffd36b') + pop('⭐ TRUE FRIEND: LEVEL MAX', seg(S.lt, 1.3, 1.6), 'rgba(235,170,40,.92)', 140);
  },
];
export function endScene(S, W) {
  const { C, place, only, shot } = W; only('BED');
  place(C.quiet, 2.0, -2.8, 0.4); place(C.hero, 3.4, -3.8, -0.9, { seated: true });
  W.pose(C.quiet, S.t, { mood: 'happy' }); W.pose(C.hero, S.t, { mood: 'love' });
  shot([-0.4, 2.6, 2.2], [2.6, 2.0, -3.2], 1.0, 0.02);
}
