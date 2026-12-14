// What if everyone had a health bar?
export const meta = {
  question: 'Whose health bar keeps<br><em>YOURS</em> full? 👇',
  thumb: p => `<div class="thumb" style="opacity:${p}"><div style="font:400 112px 'Anton';color:#fff;text-shadow:0 8px 0 #1a6b3a,0 0 40px rgba(0,0,0,.5);letter-spacing:2px">WHAT IF EVERYONE HAD<br><span style="color:#5dff8a">A HEALTH BAR?</span></div></div>`,
};
const K = 40, B = 0, CL = 80, P = 120, HL = 160;
export const lines = [
  (S, W) => { // hook: street day, everyone has HP
    const { C, place, only, idle, walk, hpBar, parkMode, lerp, shot } = W; only('PARK'); parkMode(true);
    place(C.hero, P - 0.5 + S.t * 0.35, 0.6, 1.2); walk(C.hero, S.t);
    place(C.girl, P + 2.2 - S.t * 0.3, 1.4, -1.4); walk(C.girl, S.t + 1);
    place(C.friend, P - 2.8, -0.4, 0.4); idle(C.friend, S.t);
    place(C.teach, P + 1.2, -0.9, -0.3); idle(C.teach, S.t, 1);
    S.mood = { hero: 'happy', girl: 'happy', friend: 'smug', teach: 'neutral' };
    shot([P + lerp(-2.5, 1.5, S.k), 2.6, 6.4], [P + lerp(-0.8, 0.6, S.k), 1.9, 0], 6.5);
    S.h += hpBar(C.hero, 99) + hpBar(C.girl, 86) + hpBar(C.friend, 64) + hpBar(C.teach, 100);
  },
  (S, W) => { // hero flex in bedroom
    const { C, place, only, idle, hpBar, pop, seg, shot, lerp } = W; only('BED');
    place(C.hero, -0.3, -1.4, -0.25); idle(C.hero, S.t);
    const f = seg(S.lt, 0.1, 0.5); C.hero.armL.sh.rotation.z = -f * 2.2; C.hero.armR.sh.rotation.z = f * 2.2; C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -f * 1.9;
    S.mood = { hero: 'smug' };
    shot([lerp(1.6, 1.3, S.k), 2.5, lerp(2.6, 2.1, S.k)], [-0.3, 2.15, -1.4]);
    S.h += hpBar(C.hero, 99, { w: 300 }) + pop('+10 CONFIDENCE', seg(S.lt, 0.6, 0.9), 'rgba(40,160,90,.92)', 130);
  },
  (S, W) => { // math test -40
    const { C, place, only, idle, hpBar, floater, seg, shot, lerp } = W; only('CLS');
    place(C.hero, CL, 2.55, Math.PI, { seated: true }); idle(C.hero, S.t);
    C.hero.armL.sh.rotation.set(-1.0, 0, -0.2); C.hero.armR.sh.rotation.set(-1.0, 0, 0.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6;
    const hit = seg(S.lt, 0.7, 0.9); S.mood = { hero: hit > 0 ? 'shocked' : 'nervous' };
    C.hero.head.rotation.z = Math.sin(S.t * 40) * 0.05 * (hit - seg(S.lt, 1.0, 1.3));
    shot([CL + 0.9, 2.4, lerp(-0.8, -0.5, S.k)], [CL, 1.95, 2.5]);
    S.h += hpBar(C.hero, lerp(99, 59, hit), { w: 300 }) + (hit > 0 ? floater(C.hero, '-40', seg(S.lt, 0.7, 2.0), '#ff4a5a') : '');
  },
  (S, W) => { // teacher sarcastic, 100%
    const { C, place, only, idle, hpBar, shot, lerp } = W; only('CLS');
    place(C.teach, CL - 1.2, -3.8, 0.2); idle(C.teach, S.t);
    C.teach.armR.sh.rotation.set(-0.9, 0, 0.5); C.teach.armR.el.rotation.x = -1.3;
    S.mood = { teach: 'smug' };
    shot([CL + lerp(0.4, 0.1, S.k), 2.6, lerp(0.4, -0.2, S.k)], [CL - 1.2, 2.2, -3.8]);
    S.h += hpBar(C.teach, 100, { w: 300 });
  },
  (S, W) => { // low health in hallway
    const { C, place, only, idle, hpBar, banner, seg, shot, lerp } = W; only('HALL');
    place(C.hero, 160, -2.4, 0.15); idle(C.hero, S.t);
    C.hero.body.rotation.x = 0.25; C.hero.head.rotation.x = 0.2; C.hero.armL.sh.rotation.z = -0.05; C.hero.armR.sh.rotation.z = 0.05;
    S.mood = { hero: 'panic' };
    shot([160 + lerp(1.4, 1.0, S.k), 2.3, lerp(2.2, 1.6, S.k)], [160, 2.0, -2.4]);
    const fl = Math.sin(S.t * 14) > 0;
    S.h += hpBar(C.hero, 10, { w: 320, flash: fl }) + banner('⚠ LOW HEALTH', fl ? 1 : 0.55);
  },
  (S, W) => { // night walk home empty
    const { C, place, only, walk, hpBar, parkMode, shot, lerp } = W; only('PARK'); parkMode(false); W.bloom.strength = 0.76;
    place(C.hero, P - 2 + S.lt * 0.45, 0.8, 1.35); walk(C.hero, S.t, 4); C.hero.body.rotation.x = 0.18; C.hero.head.rotation.x = 0.25;
    S.mood = { hero: 'sad' };
    shot([P + 2.5, 2.2, 3.6], [P - 1.5 + S.lt * 0.45, 1.8, 0.8]);
    S.h += hpBar(C.hero, 2, { w: 280 });
  },
  (S, W) => { // morning refill
    const { C, place, only, idle, hpBar, toast, seg, shot, lerp } = W; only('BED');
    place(C.hero, 0.5, -2.2, -0.3); idle(C.hero, S.t);
    const st = seg(S.lt, 0.2, 0.9); C.hero.armL.sh.rotation.z = -st * 2.8; C.hero.armR.sh.rotation.z = st * 2.8;
    S.mood = { hero: st > 0.5 ? 'happy' : 'sad' };
    shot([lerp(2.6, 2.2, S.k), 2.6, 3.4], [0.4, 2.0, -2.2]);
    S.h += hpBar(C.hero, lerp(2, 100, seg(S.lt, 0.3, 1.6)), { w: 300 }) + toast('➕', 'HP RESTORED', seg(S.lt, 1.4, 1.7), '#55e07a');
  },
  (S, W) => { // who refills me? kitchen
    const { C, place, only, idle, hpBar, thought, seg, shot, lerp } = W; only('KIT');
    place(C.hero, K + 0.9, 0.3, -0.6); idle(C.hero, S.t);
    place(C.mom, K - 1.6, -3.4, 0.5); idle(C.mom, S.t, 2);
    C.hero.armR.sh.rotation.set(-1.2, 0, 0.3); C.hero.armR.el.rotation.x = -1.6; C.hero.head.rotation.z = 0.15;
    S.mood = { hero: 'nervous', mom: 'happy' };
    shot([K + lerp(-0.6, -0.3, S.k), 2.5, 3.6], [K + 0.5, 2.1, -0.4]);
    S.h += hpBar(C.hero, 100, { w: 280 }) + thought(C.hero, '?', seg(S.lt, 0.3, 0.6));
  },
  (S, W) => { // mom: eat up sweetie
    const { C, place, only, idle, shot, lerp, seg } = W; only('KIT');
    place(C.mom, K - 0.3, -0.1, 0.35); idle(C.mom, S.t, 2);
    place(C.hero, K + 1.3, 0.9, -1.2); idle(C.hero, S.t);
    const g = seg(S.lt, 0.1, 0.6); C.mom.armR.sh.rotation.set(-1.0 * g, 0, 0.2); C.mom.armL.sh.rotation.set(-1.0 * g, 0, -0.2); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.5 * g;
    S.mood = { mom: 'happy', hero: 'happy' };
    shot([K + lerp(1.0, 0.8, S.k), 2.5, 3.9], [K + 0.1, 2.2, -0.1]);
  },
  (S, W) => { // reveal: her bar 2%
    const { C, place, only, idle, hpBar, banner, glitch, seg, shot, lerp } = W; only('KIT'); W.bloom.strength = 0.52;
    place(C.mom, K - 0.3, -0.1, 0.35); idle(C.mom, S.t, 2);
    S.mood = { mom: 'happy' };
    shot([K - 0.1, 2.5, lerp(3.2, 2.5, S.k)], [K - 0.3, 2.35, -0.1], undefined, 0.004);
    const fl = Math.sin(S.t * 18) > -0.2;
    S.h += hpBar(C.mom, 2, { w: 330, dy: 0.9, flash: fl }) + (S.lt > 1.0 ? banner('SAVE HER?', seg(S.lt, 1.0, 1.4), '#ffd36b') : '') + (S.lt > 0.6 && S.lt < 0.85 ? glitch() : '');
  },
];
export function endScene(S, W) {
  const { C, place, only, idle, shot } = W; only('KIT');
  place(C.mom, K - 0.3, -0.1, 0.35); place(C.hero, K + 0.6, 0.1, -0.5); idle(C.mom, S.t, 2); idle(C.hero, S.t);
  W.pose(C.mom, S.t, { mood: 'love' }); W.pose(C.hero, S.t, { mood: 'sad' });
  shot([K + 0.1, 2.5, 4.5], [K, 2.1, 0], 1.0, 0.02);
}
