// What if dads unlocked achievements?
export const meta = {
  question: 'What’s <em>YOUR</em> dad’s<br>hidden achievement? 💙',
  send: 'Send this to your dad 💙',
  thumb: p => `<div class="thumb" style="opacity:${p}"><div style="font:400 116px 'Archivo Black';color:#ffe08a;text-shadow:0 8px 0 #1f3f7a,0 0 40px rgba(0,0,0,.5)">🏆 DAD <span style="color:#fff">ACHIEVEMENTS</span></div></div>`,
};
const B = 0, K = 40, OF = 200;
export const lines = [
  (S, W) => { // hook: dad with trophy popping
    const { C, place, only, idle, trophy, seg, lerp, shot } = W; only('KIT');
    place(C.dad, K, -0.8, 0.2); idle(C.dad, S.t); C.dad.armL.sh.rotation.set(0, 0, -0.9); C.dad.armR.sh.rotation.set(0, 0, 0.9); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -1.6;
    S.mood = { dad: 'smug' };
    shot([K + lerp(-0.6, 0.4, S.k), 2.6, 3.8], [K, 2.1, -0.8]);
    S.h += trophy('Became a Dad', 'Bronze · the hardest level', seg(S.lt, 0.1, 0.4));
  },
  (S, W) => { // fixed with tape
    const { C, place, only, idle, trophy, seg, lerp, shot } = W; only('KIT');
    place(C.dad, K - 0.6, -3.6, 0.0); idle(C.dad, S.t); C.dad.armL.sh.rotation.set(-1.4, 0, -0.3); C.dad.armR.sh.rotation.set(-1.4 + Math.sin(S.t * 12) * 0.15, 0, 0.3);
    S.mood = { dad: 'smug' };
    shot([K + 0.6, 2.5, lerp(-0.4, -0.9, S.k)], [K - 0.6, 2.0, -3.8], undefined, 0.004);
    S.h += trophy('MacGyver', 'Fixed everything with tape', seg(S.lt, 0.6, 1.0));
  },
  (S, W) => { // thermostat
    const { C, place, only, idle, trophy, seg, lerp, shot } = W; only('BED');
    place(C.dad, -0.4, -1.4, 0.3); idle(C.dad, S.t); C.dad.armR.sh.rotation.set(-1.5, 0, 0.3); C.dad.armR.el.rotation.x = -0.2;
    S.mood = { dad: 'angry' };
    shot([lerp(0.6, 0.3, S.k), 2.5, 1.6], [-0.4, 2.3, -1.4], undefined, 0.004);
    S.h += trophy('Thermostat Guardian', 'Nobody touches it. Ever.', seg(S.lt, 1.0, 1.4));
  },
  (S, W) => { // dad joke lvl 10
    const { C, place, only, idle, trophy, seg, lerp, shot } = W; only('KIT');
    place(C.dad, K - 0.8, -0.6, 0.5); idle(C.dad, S.t); C.dad.body.rotation.x = -0.12 * Math.abs(Math.sin(S.t * 9));
    place(C.hero, K + 0.9, -0.4, -0.6); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(-2.4, 0, 0.3); C.hero.armR.el.rotation.x = -1.9;
    S.mood = { dad: 'happy', hero: 'sad' };
    shot([K, 2.5, lerp(3.4, 3.0, S.k)], [K, 2.1, -0.5]);
    S.h += trophy('Dad Joke Lv.10', '100% groan rate', seg(S.lt, 0.6, 1.0));
  },
  (S, W) => { // hero: you never buy anything (dad's old shoes)
    const { C, place, only, idle, lerp, shot, toast, seg } = W; only('KIT');
    place(C.hero, 40 - 0.8, -1.8, 0.5); idle(C.hero, S.t);
    place(C.dad, 40 + 0.9, -2.0, -0.5); idle(C.dad, S.t, 1);
    S.mood = { hero: 'sad', dad: 'neutral' };
    shot([40 - lerp(0.3, 0.5, S.k), 2.45, 1.6], [40 - 0.8, 2.25, -1.8], undefined, 0.004);
    S.h += toast('👟', 'DAD’S SHOES: 7 YEARS OLD', seg(S.lt, 0.5, 0.8), '#9aa4c8');
  },
  (S, W) => { // dad: I'm good son
    const { C, place, only, idle, lerp, shot } = W; only('KIT');
    place(C.dad, 40 + 0.9, -2.0, -0.5); idle(C.dad, S.t, 1); C.dad.armR.sh.rotation.set(-0.9, 0, 0.6); C.dad.armR.el.rotation.x = -0.6;
    S.mood = { dad: 'happy' };
    shot([40 + lerp(0.1, 0.3, S.k), 2.45, 1.4], [40 + 0.9, 2.3, -2.0], undefined, 0.004);
  },
  (S, W) => { // hidden achievement unlocked (glitch reveal)
    const { C, place, only, idle, trophy, glitch, seg, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.76;
    place(C.dad, 40 + 0.9, -2.0, -0.5); idle(C.dad, S.t, 1); S.mood = { dad: 'happy' };
    shot([40 + 0.5, 2.5, lerp(2.6, 3.4, S.k)], [40 + 0.6, 2.2, -2.0]);
    S.h += (S.lt < 0.3 ? glitch() : '') + trophy('???  HIDDEN ACHIEVEMENT', 'Unlocking...', seg(S.lt, 0.2, 0.5), true);
  },
  (S, W) => { // gave everything asked for nothing
    const { C, place, only, idle, trophy, seg, lerp, shot } = W; only('KIT'); W.bloom.strength = 0.55;
    place(C.dad, 40 + 0.6, -2.0, -0.3); place(C.hero, 40 - 0.4, -1.7, 0.4); idle(C.dad, S.t, 1); idle(C.hero, S.t);
    for (const c of [C.dad, C.hero]) { c.armL.sh.rotation.set(-1.3, 0, -0.2); c.armR.sh.rotation.set(-1.3, 0, 0.2); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { dad: 'love', hero: 'love' };
    shot([40 + 0.1, lerp(2.5, 2.9, S.k), lerp(3.2, 4.6, S.k)], [40 + 0.1, 2.0, -1.9]);
    S.h += trophy('GAVE EVERYTHING, ASKED FOR NOTHING', '🥇 Platinum · rarest in the game', seg(S.lt, 0.1, 0.5), true);
  },
];
export function endScene(S, W) {
  const { C, place, only, shot } = W; only('KIT');
  place(C.dad, 40.6, -2.0, -0.3); place(C.hero, 39.6, -1.7, 0.4);
  W.pose(C.dad, S.t, { mood: 'love' }); W.pose(C.hero, S.t, { mood: 'love' });
  shot([40.1, 2.9, 4.6], [40.1, 2.0, -1.9], 1.0, 0.02);
}
