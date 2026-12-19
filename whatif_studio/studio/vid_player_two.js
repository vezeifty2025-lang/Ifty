// What if life had a Player Two button?
export const meta = {
  question: 'Who is <em>YOUR</em><br>Player 2? 🎮',
  send: 'Send this to your Player 2 💘',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:210px;left:0;right:0;text-align:center"><div style="display:inline-block;font:900 150px 'DM Sans';line-height:1;letter-spacing:-2px;color:#0a0420;background:linear-gradient(90deg,#00f0ff,#ff2bd6);padding:14px 60px 26px;border-radius:24px;border:7px solid #fff;box-shadow:0 0 70px rgba(255,43,214,.85),0 0 0 14px rgba(0,240,255,.35)">PLAYER 2?</div><div style="margin-top:18px;font:900 56px 'DM Sans';letter-spacing:16px;color:#fff;text-shadow:0 0 26px #00f0ff">▶ PRESS START</div></div>`,
};
const V = 240, F = 320, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// two player slots, bottom-left / bottom-right above captions
const slot = (n, name, col, on, p = 1, side = 'left', blink = 1) => `<div style="position:absolute;${side}:80px;top:120px;width:480px;padding:16px 26px;border-radius:22px;opacity:${p};background:${on ? `linear-gradient(135deg,${col}ee,rgba(30,8,70,.92))` : 'rgba(20,10,50,.85)'};border:5px solid ${on ? '#fff' : col};box-shadow:0 0 44px ${col}99;color:#fff"><div style="font:900 36px 'DM Sans';letter-spacing:6px;color:${on ? '#fff' : col}">PLAYER ${n}</div><div style="font:900 50px 'DM Sans';opacity:${on ? 1 : blink}">${name}</div></div>`;
const coop = (W, v, label = '🤝 CO-OP XP') => W.meter(label, v, 'linear-gradient(90deg,#00f0ff,#ff2bd6)', { left: 960, top: 640, w: 900 });
export const lines = [
  (S, W) => { // hook: lobby, P2 empty
    const { C, place, idle, only, lerp, shot } = W; only('VOID');
    place(C.hero, V - 0.9, 0, 0.35); idle(C.hero, S.t); place(C.date, V + 1.3, -0.6, -0.4); idle(C.date, S.t, 1);
    C.hero.armR.sh.rotation.set(-0.3, 0, 2.4); C.hero.armR.el.rotation.z = 0.5;
    S.mood = { hero: 'nervous', date: 'neutral' }; S.look = { hero: [0.4, 0] };
    shot([V + lerp(-0.2, 0.2, S.k), 2.4, lerp(5.0, 4.4, S.k)], [V + 0.2, 2.1, -0.3]);
    const b = Math.sin(S.t * 8) > 0 ? 1 : 0.25;
    S.h += vig('rgba(140,60,255,.3)') + slot(1, '🙋 HIM', '#00f0ff', true) + slot(2, 'PRESS START', '#ff2bd6', false, 1, 'right', b);
  },
  (S, W) => { // hero: press start, please
    const { C, place, idle, only, lerp, shot } = W; only('VOID');
    place(C.hero, V - 0.5, 0.2, 0.25); idle(C.hero, S.t);
    C.hero.armL.sh.rotation.set(-1.5, 0, 0.55); C.hero.armR.sh.rotation.set(-1.5, 0, -0.55); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6; C.hero.body.rotation.x = 0.08 + Math.sin(S.t * 6) * 0.03;
    S.mood = { hero: 'nervous' }; S.look = { hero: [0.25, 0.08] };
    shot([V - 0.1, 2.45, lerp(3.8, 3.3, S.k)], [V - 0.4, 2.2, 0.2]);
    const b = Math.sin(S.t * 10) > 0 ? 1 : 0.2;
    S.h += vig('rgba(140,60,255,.3)') + slot(2, 'PRESS START', '#ff2bd6', false, 1, 'right', b) + W.chip('⏳ WAITING… 3 DAYS', { left: 70, top: 120, col: '#ffe14a' });
  },
  (S, W) => { // player two joined
    const { C, place, idle, only, lerp, shot, seg } = W; only('VOID');
    place(C.hero, V - 0.9, 0, 0.35); idle(C.hero, S.t); place(C.date, V + 1.1, -0.3, -0.45); idle(C.date, S.t, 1);
    const j = seg(S.lt, 0.1, 0.4); C.date.armR.sh.rotation.set(-0.3, 0, lerp(0.2, 2.7, j)); C.date.armR.el.rotation.z = 0.4;
    const u = Math.abs(Math.sin(S.t * 7)) * 0.12; C.hero.root.position.y = u; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { hero: 'love', date: 'happy' }; S.look = { hero: [0.35, 0], date: [-0.3, 0] };
    shot([V + 0.1, 2.4, lerp(4.3, 4.8, S.k)], [V + 0.1, 2.2, -0.2]);
    S.h += vig('rgba(255,43,214,.32)') + slot(1, '🙋 HIM', '#00f0ff', true) + slot(2, '💖 HER', '#ff2bd6', true, 1, 'right') + W.banner('🎮 PLAYER 2 HAS JOINED!', seg(S.lt, 0.3, 0.6), '#ff2bd6').replace('style="', 'style="top:770px;');
  },
  (S, W) => { // co-op at the cafe
    const { C, place, idle, only, lerp, shot, seg } = W; only('CAFE');
    place(C.hero, F - 1.7, -1.1, 0.85, { seated: true }); idle(C.hero, S.t); place(C.date, F + 1.7, -1.1, -0.85, { seated: true }); idle(C.date, S.t, 1);
    for (const c of [C.hero, C.date]) { c.armL.sh.rotation.set(-0.55, 0, -0.1); c.armR.sh.rotation.set(-0.55, 0, 0.1); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { hero: 'happy', date: 'happy' }; S.look = { hero: [0.2, 0], date: [-0.2, 0] };
    shot([F, 2.6, lerp(3.4, 2.9, S.k)], [F, 1.9, -1.2]);
    const a = seg(S.lt, 0.5, 0.8), b = seg(S.lt, 1.5, 1.8);
    S.h += W.chip('🍟 SHARED FRIES', { left: 70, top: 120, col: '#ffe14a' }).replace('padding', `opacity:${a};padding`) + W.chip('🎧 SHARED PLAYLIST', { right: 70, top: 120, col: '#00f0ff' }).replace('padding', `opacity:${b};padding`) + coop(W, lerp(20, 80, S.k));
  },
  (S, W) => { // level 10: meet her parents
    const { C, place, idle, only, lerp, shot, homeState } = W; only('HOME'); homeState({ open: 0, sky: '#ffb36b' });
    place(C.dad, H + 1.4, -3.0, -0.4); place(C.mom, H + 2.6, -3.2, -0.5); idle(C.dad, S.t); idle(C.mom, S.t, 1); W.cross(C.dad);
    place(C.hero, H - 1.2, -1.7, 0.6); place(C.date, H - 0.1, -1.9, 0.4); idle(C.hero, S.t, 2); idle(C.date, S.t, 3);
    C.hero.body.rotation.z = Math.sin(S.t * 40) * 0.015; C.hero.armL.sh.rotation.set(0, 0, -0.2); C.hero.armR.sh.rotation.set(0, 0, 0.2);
    S.mood = { hero: 'nervous', date: 'happy', dad: 'neutral', mom: 'happy' }; S.look = { hero: [0.4, 0.05] };
    shot([H + 0.6, 2.4, lerp(4.8, 4.2, S.k)], [H + 0.6, 2.2, -2.4]);
    S.h += W.banner('⬆ LEVEL 10: MEET THE PARENTS', 1, '#ffe14a').replace('style="', 'style="top:70px;') + coop(W, 85);
  },
  (S, W) => { // hero: any tips for co-op mode?
    const { C, place, idle, only, lerp, shot, homeState } = W; only('HOME'); homeState({ open: 0, sky: '#ffb36b' });
    place(C.dad, H + 1.2, -3.0, -0.4); idle(C.dad, S.t); W.cross(C.dad); place(C.hero, H - 1.0, -1.6, 1.0); idle(C.hero, S.t, 2);
    C.hero.armR.sh.rotation.set(-1.2, 0, 0.4); C.hero.armR.el.rotation.x = -0.8; C.hero.armL.sh.rotation.set(0, 0, -0.25);
    S.mood = { hero: 'nervous', dad: 'smug' }; S.look = { hero: [0.3, 0.05], dad: [-0.3, 0] };
    shot([H + 0.3, 2.45, lerp(1.9, 1.5, S.k)], [H + 0.3, 2.2, -2.5]);
    S.h += W.options([['“Any tips, sir?”', 'BRAVE', '#3dff9a'], ['“Nice weather…”', 'SAFE', '#ffb02b']], S.lt < 0.4 ? -1 : 0, Math.min(1, S.lt / 0.3), { side: 'right', top: 120, w: 640 });
  },
  (S, W) => { // dad: never quit the game
    const { C, place, idle, only, lerp, shot, homeState } = W; only('HOME'); homeState({ open: 0, sky: '#ffb36b' });
    place(C.dad, H + 1.4, -3.0, -0.1); place(C.mom, H + 2.55, -3.1, -0.5); idle(C.dad, S.t); idle(C.mom, S.t, 1);
    C.dad.armL.sh.rotation.set(0, 0, -2.5); C.dad.armL.el.rotation.z = -1.1; C.dad.armR.sh.rotation.set(-0.4, 0, 0.5);
    S.mood = { dad: 'happy', mom: 'love' }; S.look = { dad: [-0.15, 0.05] };
    shot([H + 1.6, 2.5, lerp(1.6, 1.2, S.k)], [H + 1.85, 2.2, -3.0]);
    S.h += (S.lt < 0.2 ? W.glitch() : '') + vig('rgba(255,180,60,.22)') + W.chip('💡 PRO TIP UNLOCKED', { left: 70, top: 120, col: '#ffe14a' });
  },
  (S, W) => { // save file since 1998
    const { C, place, idle, only, lerp, shot, seg, homeState } = W; only('HOME'); homeState({ open: 0, sky: '#ff9a5a' });
    place(C.dad, H + 1.2, -3.0, 0.35); place(C.mom, H + 2.45, -3.0, -0.35); idle(C.dad, S.t); idle(C.mom, S.t, 1);
    C.dad.armR.sh.rotation.set(-0.4, 0, 1.6); C.dad.armR.el.rotation.z = 1.0; C.mom.armL.sh.rotation.set(-0.4, 0, -1.6); C.mom.armL.el.rotation.z = -1.0;
    place(C.hero, H - 1.3, -1.6, 0.7); place(C.date, H - 0.2, -1.4, 0.5); idle(C.hero, S.t, 2); idle(C.date, S.t, 3);
    S.mood = { dad: 'love', mom: 'love', hero: 'love', date: 'love' }; S.look = { hero: [0.4, 0], date: [0.4, 0] };
    shot([H + 0.5, 2.45, lerp(4.4, 5.0, S.k)], [H + 0.6, 2.25, -2.3]);
    const p = seg(S.lt, 0.2, 0.6);
    S.h += vig('rgba(255,43,214,.25)') + `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%) scale(${0.8 + 0.2 * p});opacity:${p};padding:18px 44px;border-radius:26px;background:linear-gradient(135deg,rgba(0,40,60,.94),rgba(80,10,90,.94));border:5px solid #00f0ff;box-shadow:0 0 60px #ff2bd6aa;color:#fff;text-align:center;white-space:nowrap"><div style="font:900 40px 'DM Sans';letter-spacing:8px;color:#00f0ff">💾 SAVE FILE · DAD</div><div style="font:900 64px 'DM Sans'">PLAYER 2 · <span style="color:#ff5ad0">MOM</span></div><div style="font:900 46px 'DM Sans';color:#ffe14a">SINCE 1998 ❤</div></div>`;
  },
];
export function endScene(S, W) {
  const { C, place, idle, only, shot, homeState } = W; only('HOME'); homeState({ open: 0, sky: '#ff9a5a' });
  place(C.dad, H + 1.2, -3.0, 0.35); place(C.mom, H + 2.45, -3.0, -0.35); idle(C.dad, S.t); idle(C.mom, S.t, 1);
  C.dad.armR.sh.rotation.set(-0.4, 0, 1.6); C.dad.armR.el.rotation.z = 1.0; C.mom.armL.sh.rotation.set(-0.4, 0, -1.6); C.mom.armL.el.rotation.z = -1.0;
  place(C.hero, H - 1.3, -1.6, 0.7); place(C.date, H - 0.2, -1.4, 0.5); idle(C.hero, S.t, 2); idle(C.date, S.t, 3);
  for (const k of ['dad', 'mom', 'hero', 'date']) W.pose(C[k], S.t, { mood: 'love' });
  shot([H + 0.5, 2.45, 5.2], [H + 0.6, 2.25, -2.3], 1.0, 0.02);
}
