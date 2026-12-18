// What if meeting her dad was a boss fight?
export const meta = {
  question: 'What would beat <em>YOUR</em><br>dad in one move? 👊',
  send: 'Send this to your girlfriend 😅',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:230px"><div style="font:900 118px 'Bitter';letter-spacing:2px;color:#ffe14a;background:linear-gradient(180deg,#3a0010,#8a0020);border:8px solid #ffe14a;border-radius:10px;padding:10px 54px 18px;text-shadow:0 6px 0 #3a0010,0 0 34px rgba(255,80,60,.9);box-shadow:0 0 80px rgba(255,40,60,.75)"><span style="font:900 44px 'Fira Sans';letter-spacing:12px;color:#fff">☠ FINAL BOSS ☠</span><br>HER DAD</div></div>`,
};
const H = 280, DX = H - 1.5, HX = H + 0.75;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px ${c}"></div>`;
const boss = (W, v, o = {}) => `<div style="position:absolute;left:50%;top:92px;transform:translateX(-50%);width:1300px;text-align:center"><div style="font:900 44px 'Bitter';letter-spacing:6px;color:#ffe14a;text-shadow:0 0 20px #ff2f4f">☠ HER DAD · LV 99</div>${W.meter('BOSS HP', v, v > 50 ? 'linear-gradient(90deg,#ff2f4f,#ff7a1f)' : v > 15 ? '#ffb02b' : '#55ffa0', { left: 650, top: 0, w: 1300, ...o }).replace('class="hp" style="', 'class="hp" style="position:relative;transform:translateX(-50%);')}</div>`;
const dmg = (txt, col, p, x = 1300, y = 330) => p <= 0 ? '' : `<div class="dmg" style="left:${x}px;top:${y - p * 80}px;color:${col};font-size:110px;opacity:${p < 0.8 ? 1 : (1 - p) * 5}">${txt}</div>`;
const set = (S, W, { dad = true, girl = true, open = 0.8 } = {}) => {
  const { C, place, idle, homeState } = W; W.only('HOME'); homeState({ open, sky: '#2a1a6a' }); W.night(0.7);
  if (dad) { place(C.dad, DX, -3.0, 0.95); idle(C.dad, S.t * 0.6); }
  place(C.hero, HX, -2.7, -0.95); idle(C.hero, S.t, 1);
  if (girl) { place(C.date, H + 2.35, -3.6, -0.7); idle(C.date, S.t, 2); C.date.armL.sh.rotation.set(0, 0, -0.3); C.date.armR.sh.rotation.set(0, 0, 0.3); }
};
const cam = (W, S, z0 = 2.9, z1 = 2.4) => W.shot([H - 0.1, 2.35, W.lerp(z0, z1, S.k) + 1.7], [H - 0.1, 2.3, -2.9]);
export const lines = [
  (S, W) => { // hook: boss in doorway
    set(S, W); const { C, cross, hpBar } = W; cross(C.dad); C.dad.root.scale.setScalar(1.12);
    C.hero.armL.sh.rotation.set(0, 0, -0.25); C.hero.armR.sh.rotation.set(0, 0, 0.25); C.hero.body.rotation.z = Math.sin(S.t * 40) * 0.02;
    S.mood = { dad: 'angry', hero: 'nervous', date: 'nervous' };
    cam(W, S, 3.4, 2.7);
    S.h += vig(`rgba(255,20,50,${0.3 + 0.12 * Math.sin(S.t * 8)})`) + (S.t > 2.4 ? boss(W, 100) : '') + W.chip('💔 COURAGE: 12%', { left: 70, top: 300, col: '#ff4a5a' });
  },
  (S, W) => { // hero greets
    set(S, W); const { C, cross, options } = W; cross(C.dad);
    C.hero.armR.sh.rotation.set(-0.4, 0, 2.5 + Math.sin(S.t * 12) * 0.25); C.hero.armR.el.rotation.z = 0.5; C.hero.armL.sh.rotation.set(0, 0, -0.25);
    S.mood = { dad: 'angry', hero: 'happy', date: 'nervous' };
    cam(W, S);
    S.h += boss(W, 100) + options([['“Good evening, sir.”', 'POLITE', '#55ffa0'], ['“Yo, wassup!”', 'RISKY', '#ff4a5a']], S.lt < 0.4 ? -1 : 0, Math.min(1, S.lt / 0.3), { side: 'right', top: 330, w: 700 });
  },
  (S, W) => { // handshake: zero damage
    set(S, W); const { C, seg } = W;
    for (const [c, s] of [[C.dad, 1], [C.hero, -1]]) { c.armR.sh.rotation.set(-1.35, 0, 0.35 * s * -1 + Math.sin(S.t * 18) * 0.04); c.armR.el.rotation.x = -0.15; c.armL.sh.rotation.set(0, 0, -0.25); }
    S.mood = { dad: 'smug', hero: 'nervous', date: 'nervous' };
    W.shot([H - 0.3, 2.3, W.lerp(4.0, 3.6, S.k)], [H - 0.3, 2.3, -2.9]);
    const p = seg(S.lt, 0.5, 1.8);
    S.h += boss(W, 100, { flash: p > 0 && p < 0.3 }) + dmg('0 · MISS', '#cfd3e6', p, 1100, 480);
  },
  (S, W) => { // dad attack: interrogation
    set(S, W, { girl: false }); const { C, chip, lerp } = W; W.cross(C.dad); C.dad.root.scale.setScalar(1.12); C.dad.body.rotation.x = 0.08;
    S.mood = { dad: 'angry', hero: 'panic' };
    W.shot([DX + lerp(1.6, 1.4, S.k), 2.4, lerp(1.6, 1.2, S.k)], [DX + 0.3, 2.35, -3.0]);
    S.h += vig('rgba(255,30,60,.4)') + boss(W, 100) + chip('⚔️ BOSS ATTACK: INTERROGATION', { left: 70, top: 300, col: '#ff2f4f' });
  },
  (S, W) => { // hero: between jobs
    set(S, W); const { C, options, glitch } = W; W.cross(C.dad);
    C.hero.armR.sh.rotation.set(-1.9, 0, 0.3); C.hero.armR.el.rotation.x = -1.3; C.hero.armL.sh.rotation.set(0, 0, -0.3); C.hero.head.rotation.z = 0.15;
    S.mood = { dad: 'angry', hero: 'nervous', date: 'shocked' };
    W.shot([HX - 1.1, 2.3, W.lerp(0.9, 0.5, S.k)], [HX - 0.1, 2.0, -2.7]);
    S.h += boss(W, 100) + options([['“I’m a CEO.”', 'LIE', '#ff4a5a'], ['“Between jobs?”', 'TRUE', '#ffb02b']], S.lt < 0.3 ? -1 : 1, Math.min(1, S.lt / 0.3), { side: 'left', top: 330, w: 640 }) + (S.lt > 1.4 && S.lt < 1.6 ? glitch() : '');
  },
  (S, W) => { // boss heals to full
    set(S, W); const { C, seg, lerp } = W; C.dad.armL.sh.rotation.set(0, 0, -2.4); C.dad.armR.sh.rotation.set(0, 0, 2.4); C.dad.root.scale.setScalar(lerp(1.0, 1.25, seg(S.lt, 0.2, 1.0)));
    C.hero.armL.sh.rotation.set(0, 0, -0.15); C.hero.armR.sh.rotation.set(0, 0, 0.15); C.hero.body.rotation.x = 0.15;
    S.mood = { dad: 'smug', hero: 'sad', date: 'nervous' };
    cam(W, S, 3.6, 3.1);
    const p = seg(S.lt, 0.2, 1.0);
    S.h += vig('rgba(60,255,140,.25)') + boss(W, lerp(70, 100, p), { flash: p > 0 && p < 1 }) + dmg('+HEAL', '#55ffa0', seg(S.lt, 0.2, 1.8), 900, 420) + W.chip('💔 COURAGE: 1%', { left: 70, top: 300, col: '#ff4a5a' });
  },
  (S, W) => { // twist: dog runs in
    set(S, W); const { C, dog, lerp, seg, chip } = W; W.cross(C.dad);
    const k = seg(S.lt, 0, S.span * 0.7); dog(lerp(H - 2.6, HX - 0.15, k), lerp(-5.0, -1.9, k), k < 1 ? 0.9 : -0.6, S.t, { mode: k < 1 ? 'run' : 'bark', mood: 'happy' });
    C.hero.armL.sh.rotation.set(-0.8, 0, -0.3); C.hero.armR.sh.rotation.set(-0.8, 0, 0.3);
    S.mood = { dad: 'shocked', hero: 'shocked', date: 'happy' }; S.look = { hero: [0.2, -0.3], dad: [0.3, -0.3] };
    W.shot([H - 0.1, 2.3, lerp(4.6, 4.2, S.k)], [H - 0.2, 2.2, -2.8]);
    S.h += boss(W, 100) + chip('🐶 NEW PLAYER JOINED', { left: 70, top: 300, col: '#ffb02b' }).replace('top:300px;', `top:300px;opacity:${seg(S.lt, 0.2, 0.5)};`);
  },
  (S, W) => { // boss defeated
    win(S, W); const { seg, lerp, banner } = W; S.mood = { dad: 'happy', hero: 'love', date: 'love' };
    W.shot([H - 0.1, 2.35, lerp(4.4, 5.0, S.k)], [H - 0.1, 2.3, -2.9]);
    const p = seg(S.lt, 0.1, 1.0);
    S.h += boss(W, lerp(100, 0, p), { flash: p > 0 && p < 1 }) + dmg('−9999', '#ffe600', seg(S.lt, 0.1, 1.6), 1150, 420) + banner('🏆 BOSS DEFEATED', seg(S.lt, 1.0, 1.3), '#55ffa0').replace('style="', 'style="left:72%;top:420px;') + `<div style="position:absolute;right:70px;top:480px;padding:12px 28px;border-radius:18px;background:rgba(20,10,60,.88);border:4px solid #ffb02b;color:#fff;font:900 42px 'Fira Sans';opacity:${seg(S.lt, 1.6, 1.9)}">🐶 DECIDING VOTE</div>`;
  },
];
function win(S, W) {
  set(S, W); const { C, dog } = W;
  dog(HX - 0.3, -1.75, -0.5, S.t, { mode: 'sit', mood: 'happy', tilt: Math.sin(S.t * 2) * 0.15 });
  C.hero.armL.sh.rotation.set(-0.7, 0, -0.1); C.hero.armL.el.rotation.x = -0.4; C.hero.armR.sh.rotation.set(0, 0, 0.3);
  C.dad.armR.sh.rotation.set(-0.3, 0, 2.3); C.dad.armR.el.rotation.z = 0.6; C.dad.armL.sh.rotation.set(0, 0, -0.3);
  C.date.armL.sh.rotation.set(-1.5, 0, 0.6); C.date.armR.sh.rotation.set(-1.5, 0, -0.6); C.date.armL.el.rotation.x = C.date.armR.el.rotation.x = -1.2;
}
export function endScene(S, W) { win(S, W); for (const [k, m] of [['dad', 'happy'], ['hero', 'love'], ['date', 'love']]) W.pose(W.C[k], S.t, { mood: m }); W.shot([H - 0.1, 2.35, 5.0], [H - 0.1, 2.3, -2.9], 1.0, 0.02); }
