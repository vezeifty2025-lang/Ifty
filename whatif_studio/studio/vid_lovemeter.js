// What if your crush had a love meter?
export const meta = {
  question: 'What would YOUR meter say<br>about your crush? <em>💘</em>',
  thumb: p => `<div class="thumb" style="opacity:${p}"><div style="font:400 104px 'Archivo Black';color:#fff;text-shadow:0 8px 0 #b0245a,0 0 40px rgba(0,0,0,.45)">WHAT IF YOUR CRUSH<br><span style="color:#ff8ab4">HAD A LOVE METER?</span></div></div>`,
};
const HL = 160, K = 40, P = 120, CL = 80;
const meter = (W, S, ch, v) => W.heartMeter(ch, v);
export const lines = [
  (S, W) => { // hook: hallway, meter above girl
    const { C, place, only, idle, lerp, shot } = W; only('HALL');
    place(C.girl, HL + 1.2, -2.3, -0.2); idle(C.girl, S.t, 1); C.girl.armL.sh.rotation.set(-0.9, 0, -0.3); C.girl.armL.el.rotation.x = -1.2;
    place(C.hero, HL - 2.6, -2.5, 0.7); idle(C.hero, S.t);
    S.mood = { girl: 'happy', hero: 'love' }; S.look = { hero: [0.4, 0] };
    shot([HL + lerp(-1.6, 0.2, S.k), 2.5, 4.2], [HL + lerp(-0.6, 0.6, S.k), 2.1, -2.3]);
    S.h += meter(W, S, C.girl, 12);
  },
  (S, W) => { // nervous behind locker
    const { C, place, only, idle, lerp, shot } = W; only('HALL');
    place(C.hero, HL - 2.2, -2.5, 0.9); idle(C.hero, S.t); C.hero.body.rotation.z = -0.15;
    place(C.girl, HL + 1.6, -2.3, -0.4); idle(C.girl, S.t, 1);
    S.mood = { hero: 'nervous', girl: 'neutral' };
    shot([HL - lerp(0.6, 0.9, S.k), 2.45, 0.9], [HL - 1.6, 2.15, -2.4], undefined, 0.004);
    S.h += meter(W, S, C.girl, 12);
  },
  (S, W) => { // "nice hair bun" leaning slip
    const { C, place, only, idle, seg, lerp, shot, pop } = W; only('HALL');
    const slip = seg(S.lt, 0.9, 1.2);
    place(C.hero, HL - 0.2, -2.45, 0.5); idle(C.hero, S.t); C.hero.body.rotation.z = -0.2 - slip * 0.35; C.hero.armL.sh.rotation.z = -1.4; C.hero.armL.el.rotation.x = -0.3;
    place(C.girl, HL + 1.1, -2.2, -0.6); idle(C.girl, S.t, 1);
    S.mood = { hero: slip > 0 ? 'shocked' : 'smug', girl: 'neutral' };
    shot([HL + 0.5, 2.4, lerp(2.2, 1.9, S.k)], [HL + 0.45, 2.1, -2.3]);
    S.h += meter(W, S, C.girl, lerp(12, 14, seg(S.lt, 0.6, 0.9))) + pop('+2%', seg(S.lt, 0.6, 0.9), 'rgba(235,70,130,.92)', 120);
  },
  (S, W) => { // girl: thanks?
    const { C, place, only, idle, lerp, shot } = W; only('HALL');
    place(C.girl, HL + 1.1, -2.2, -0.6); idle(C.girl, S.t, 1); C.girl.head.rotation.z = 0.15;
    S.mood = { girl: 'nervous' };
    shot([HL + 0.4, 2.4, lerp(0.5, 0.2, S.k)], [HL + 1.1, 2.25, -2.2], undefined, 0.004);
    S.h += meter(W, S, C.girl, 14 + Math.sin(S.t * 20) * 1.5);
  },
  (S, W) => { // poem in cafeteria (kitchen)
    const { C, place, only, idle, seg, lerp, shot, pop, floater } = W; only('KIT');
    place(C.hero, K - 0.9, -0.2, 0.6); idle(C.hero, S.t); C.hero.armR.sh.rotation.set(-1.4, 0, 0.2); C.hero.armR.el.rotation.x = -0.4;
    place(C.girl, K + 0.9, -0.3, -0.6); idle(C.girl, S.t, 1);
    const c = seg(S.lt, 0.9, 1.2); S.mood = { hero: 'smug', girl: c > 0 ? 'angry' : 'neutral' };
    shot([K, 2.4, lerp(3.2, 2.9, S.k)], [K, 2.1, -0.3]);
    S.h += meter(W, S, C.girl, lerp(14, 9, c)) + (c > 0 ? floater(C.girl, '-5%', seg(S.lt, 0.9, 2.2), '#ff4a5a') + pop('CRINGE 😬', c, 'rgba(205,50,62,.92)', 120) : '');
  },
  (S, W) => { // it's dropping! skip unavailable
    const { C, place, only, idle, seg, lerp, shot, banner } = W; only('KIT');
    place(C.hero, K - 0.9, -0.2, 0.6); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.8, 0, -1.0); C.hero.armR.sh.rotation.set(-0.8, 0, 1.0); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.4;
    place(C.girl, K + 0.9, -0.3, -0.6); idle(C.girl, S.t, 1);
    S.mood = { hero: 'panic', girl: 'angry' };
    shot([K - 0.1, 2.4, lerp(2.4, 2.0, S.k)], [K - 0.9, 2.2, -0.2], undefined, 0.004);
    S.h += meter(W, S, C.girl, lerp(9, 3, S.k)) + banner('⛔ SKIP DIALOGUE: UNAVAILABLE', seg(S.lt, 0.5, 0.8));
  },
  (S, W) => { // laughs at her joke
    const { C, place, only, idle, seg, lerp, shot, toast } = W; only('KIT');
    place(C.hero, K - 0.9, -0.2, 0.6); idle(C.hero, S.t); C.hero.body.rotation.x = -0.12 * Math.abs(Math.sin(S.t * 9)) * seg(S.lt, 1.2, 1.5);
    place(C.girl, K + 0.9, -0.3, -0.6); idle(C.girl, S.t, 1); C.girl.armR.sh.rotation.set(-0.8, 0, 0.6); C.girl.armR.el.rotation.x = -1.0;
    S.mood = { hero: S.lt > 1.2 ? 'happy' : 'neutral', girl: 'happy' };
    shot([K + lerp(-0.4, 0.4, S.k), 2.5, 3.6], [K, 2.1, -0.3]);
    S.h += meter(W, S, C.girl, 3) + toast('🎮', 'TRY-HARD MODE: OFF', seg(S.lt, 0.4, 0.7), '#ffc43d');
  },
  (S, W) => { // girl: you think I'm funny? meter rockets
    const { C, place, only, idle, seg, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.76;
    place(C.girl, K + 0.9, -0.3, -0.6); idle(C.girl, S.t, 1); C.girl.head.rotation.z = -0.12;
    S.mood = { girl: 'love' };
    shot([K + 0.1, 2.4, lerp(2.3, 1.9, S.k)], [K + 0.9, 2.25, -0.3], undefined, 0.004);
    S.h += meter(W, S, C.girl, lerp(3, 100, seg(S.lt, 0.3, 1.3)));
  },
  (S, W) => { // a hundred?! how?
    const { C, place, only, idle, shot, lerp, pop, seg } = W; only('KIT');
    place(C.hero, K - 0.9, -0.2, 0.6); idle(C.hero, S.t);
    S.mood = { hero: 'shocked' };
    shot([K - 0.3, 2.4, lerp(2.3, 1.9, S.k)], [K - 0.9, 2.25, -0.2], undefined, 0.004);
    S.h += pop('♥ 100% ♥', seg(S.lt, 0.1, 0.4), 'rgba(235,70,130,.92)', 120);
  },
  (S, W) => { // twist: she sees his meter
    const { C, place, only, idle, seg, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.68;
    place(C.hero, K - 0.9, -0.2, 0.6); idle(C.hero, S.t);
    place(C.girl, K + 0.9, -0.3, -0.6); idle(C.girl, S.t, 1); C.girl.body.rotation.z = 0.2 * seg(S.lt, 0.2, 0.6);
    S.mood = { girl: 'smug', hero: S.lt > 1.5 ? 'love' : 'shocked' };
    shot([K + lerp(0.2, 0, S.k), lerp(2.4, 2.8, seg(S.lt, 1.6, 2.6)), lerp(2.0, 3.0, seg(S.lt, 1.6, 2.6))], [K - 0.1, 2.3, -0.25]);
    S.h += (S.lt > 1.6 ? meter(W, S, C.hero, 100) : '') + meter(W, S, C.girl, 100);
  },
];
export function endScene(S, W) {
  const { C, place, only, idle, shot } = W; only('KIT');
  place(C.hero, K - 0.9, -0.2, 0.6); place(C.girl, K + 0.9, -0.3, -0.6); idle(C.hero, S.t); idle(C.girl, S.t, 1);
  W.pose(C.hero, S.t, { mood: 'love' }); W.pose(C.girl, S.t, { mood: 'love' });
  shot([K, 2.6, 4.5], [K, 2.1, -0.3], 1.0, 0.02);
}
