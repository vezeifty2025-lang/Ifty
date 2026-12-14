// What if moms had a patience bar?
export const meta = {
  question: 'What empties <em>YOUR</em> mom’s<br>patience bar? 😅',
  send: 'Send this to your mom 💛',
  thumb: p => `<div class="thumb" style="opacity:${p}"><div style="font:400 120px 'Anton';color:#fff;text-shadow:0 8px 0 #a3243a,0 0 40px rgba(0,0,0,.5)">MOM’S <span style="color:#ff5a6a">PATIENCE</span> BAR</div></div>`,
};
const B = 0, K = 40, HL = 160;
const bar = (W, v, o = {}) => W.hpBar(W.C.mom, v, { label: 'PATIENCE', w: 420, ...o });
export const lines = [
  (S, W) => { // hook: kitchen, bar already flashing
    const { C, place, only, idle, lerp, shot } = W; only('KIT');
    place(C.mom, K - 0.2, -0.8, 0.25); idle(C.mom, S.t, 2); C.mom.armL.sh.rotation.set(0, 0, -0.9); C.mom.armR.sh.rotation.set(0, 0, 0.9); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.6;
    S.mood = { mom: 'angry' };
    shot([K + lerp(0.6, 0.3, S.k), 2.5, lerp(3.4, 2.8, S.k)], [K - 0.2, 2.2, -0.8]);
    S.h += bar(W, lerp(100, 82, S.k), { flash: Math.sin(S.t * 10) > 0.6 });
  },
  (S, W) => { // where's my sock
    const { C, place, only, idle, floater, seg, lerp, shot } = W; only('BED');
    place(C.hero, -0.6, -1.6, 0.35); idle(C.hero, S.t); C.hero.armR.sh.rotation.set(-0.6, 0, 1.2); C.hero.armR.el.rotation.x = -0.5;
    place(C.mom, 1.4, -2.4, -0.6); idle(C.mom, S.t, 2);
    S.mood = { hero: 'nervous', mom: 'neutral' };
    shot([lerp(0.2, 0.5, S.k), 2.5, 3.2], [0.3, 2.0, -2.0]);
    const h = seg(S.lt, 0.9, 1.1);
    S.h += bar(W, lerp(82, 72, h)) + (h > 0 ? floater(C.mom, '-10', seg(S.lt, 0.9, 2.0), '#ff4a5a') : '');
  },
  (S, W) => { // muddy shoes -20
    const { C, place, only, idle, floater, seg, lerp, shot } = W; only('HALL');
    place(C.hero, HL - 1.0, -1.0, 0.5); W.walk(C.hero, S.t, 6); C.hero.root.position.x = HL - 2 + S.lt * 0.6;
    place(C.mom, HL + 2.0, -1.6, -0.7); idle(C.mom, S.t, 2);
    S.mood = { hero: 'happy', mom: 'shocked' };
    shot([HL + lerp(-0.5, 0.3, S.k), 2.6, 4.2], [HL + 0.3, 1.8, -1.2]);
    const h = seg(S.lt, 1.2, 1.4);
    S.h += bar(W, lerp(72, 52, h)) + (h > 0 ? floater(C.mom, '-20', seg(S.lt, 1.2, 2.4), '#ff4a5a') : '') + `<div class="pop" style="top:620px;background:rgba(120,80,40,.85);font-size:54px;opacity:${seg(S.lt, 0.4, 0.7)}">👟 MUD DETECTED</div>`;
  },
  (S, W) => { // five more minutes
    const { C, place, only, idle, floater, seg, lerp, shot } = W; only('BED');
    place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.body.rotation.x = 0.15; C.hero.head.rotation.z = 0.2;
    place(C.mom, 1.6, -2.2, 0.9); idle(C.mom, S.t, 2); C.mom.armR.sh.rotation.set(-1.2, 0, 0.4);
    S.mood = { hero: 'sad', mom: 'angry' };
    shot([lerp(0.6, 0.9, S.k), 2.6, 0.8], [2.6, 1.9, -3.2]);
    const h = seg(S.lt, 1.0, 1.2);
    S.h += bar(W, lerp(52, 30, h)) + (h > 0 ? floater(C.mom, '-22', seg(S.lt, 1.0, 2.2), '#ff4a5a') : '');
  },
  (S, W) => { // 3% low patience
    const { C, place, only, idle, banner, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.68;
    place(C.mom, K - 0.2, -0.8, 0.2); idle(C.mom, S.t, 2); C.mom.body.rotation.x = 0.12; C.mom.head.rotation.x = 0.15;
    S.mood = { mom: 'sad' };
    shot([K - 0.1, 2.45, lerp(2.6, 2.1, S.k)], [K - 0.2, 2.3, -0.8], undefined, 0.004);
    const fl = Math.sin(S.t * 14) > 0;
    S.h += bar(W, 3, { flash: fl }) + banner('⚠ LOW PATIENCE', fl ? 1 : 0.6);
  },
  (S, W) => { // her own phone buzzed - work
    const { C, place, only, idle, toast, floater, seg, lerp, shot } = W; only('KIT');
    place(C.mom, K - 0.2, -0.8, 0.3); idle(C.mom, S.t, 2); C.mom.armR.sh.rotation.set(-0.5, 0, 1.0); C.mom.armR.el.rotation.set(-2.2, 0, 0);
    S.mood = { mom: 'nervous' }; C.mom.body.position.y += Math.sin(S.t * 50) * 0.004 * (1 - seg(S.lt, 0.8, 1.0));
    shot([K + 0.9, 2.4, lerp(2.4, 2.0, S.k)], [K - 0.2, 2.25, -0.8], undefined, 0.004);
    const h = seg(S.lt, 1.2, 1.4);
    S.h += bar(W, lerp(3, 0, h), { flash: true }) + toast('📱', 'BOSS: “Need this by tonight.”', seg(S.lt, 0.3, 0.6), '#ff5a6a') + (h > 0 ? floater(C.mom, '-3', seg(S.lt, 1.2, 2.2), '#ff4a5a') : '');
  },
  (S, W) => { // mom are you okay
    const { C, place, only, idle, walk, lerp, shot, seg } = W; only('KIT');
    place(C.mom, K - 0.2, -0.8, 0.3); idle(C.mom, S.t, 2); C.mom.body.rotation.x = 0.1;
    place(C.hero, K + lerp(2.4, 1.0, seg(S.lt, 0, 1.2)), -0.4, -1.2); if (S.lt < 1.2) walk(C.hero, S.t, 5); else idle(C.hero, S.t);
    S.mood = { mom: 'sad', hero: 'sad' };
    shot([K + 0.6, 2.4, 3.6], [K + 0.3, 2.1, -0.6]);
    S.h += bar(W, 0, { flash: Math.sin(S.t * 12) > 0 });
  },
  (S, W) => { // hug restores
    const { C, place, only, idle, pop, seg, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.84;
    place(C.mom, K - 0.15, -0.8, 0.6); idle(C.mom, S.t, 2); place(C.hero, K + 0.45, -0.55, -1.0); idle(C.hero, S.t);
    for (const c of [C.mom, C.hero]) { c.armL.sh.rotation.set(-1.3, 0, -0.2); c.armR.sh.rotation.set(-1.3, 0, 0.2); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { mom: 'love', hero: 'love' };
    shot([K + 0.2, lerp(2.5, 2.8, S.k), lerp(3.2, 4.2, S.k)], [K + 0.1, 2.0, -0.7]);
    S.h += bar(W, lerp(0, 100, seg(S.lt, 0.4, 1.4))) + pop('💛 PATIENCE FULLY RESTORED', seg(S.lt, 1.2, 1.5), 'rgba(40,160,90,.92)', 140);
  },
];
export function endScene(S, W) {
  const { C, place, only, shot } = W; only('KIT');
  place(C.mom, 40 - 0.15, -0.8, 0.6); place(C.hero, 40 + 0.45, -0.55, -1.0);
  W.pose(C.mom, S.t, { mood: 'love' }); W.pose(C.hero, S.t, { mood: 'love' });
  shot([40.2, 2.8, 4.2], [40.1, 2.0, -0.7], 1.0, 0.02);
}
