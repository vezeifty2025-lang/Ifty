// What if relatives' questions did real damage?
export const meta = {
  question: 'What question does <em>YOUR</em><br>uncle always ask? 😩',
  send: 'Send this to your dad 🛡️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:70px;bottom:auto;left:70px;text-align:left"><div style="display:inline-block;font:700 120px 'Gelasio';line-height:1.02;color:#fff;background:linear-gradient(135deg,#ff2b6a,#8a1cff);padding:18px 46px 30px;border-radius:30px 30px 30px 6px;border:7px solid #ffe14a;transform:rotate(-2deg);box-shadow:0 0 80px rgba(255,43,140,.8);text-shadow:5px 5px 0 #3a0030">RELATIVES<br>DEAL DAMAGE</div><div style="margin-top:22px;font:700 60px/1.3 'Gelasio';white-space:nowrap;color:#ffe14a;letter-spacing:2px;text-shadow:0 0 28px #ff2b6a,4px 4px 0 #2a0020">STILL SINGLE? -99 HP</div></div>`,
};
const K = 40;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const P = { hero: [K - 1.75, -1.05, 0.75], dad: [K + 1.75, -1.05, -0.75], mom: [K - 0.65, -2.5, 0.25], boss: [K + 0.65, -2.5, -0.25] };
const table = (S, W, who = ['hero', 'dad', 'mom', 'boss']) => {
  const { C, place, idle, only, HATS } = W; only('KIT'); W.FEAST.visible = true; W.night(0.85); HATS.dad.visible = true;
  who.forEach((k, i) => { place(C[k], ...P[k]); idle(C[k], S.t, i); });
};
// big damage number
const dmg = (txt, col, p, x, y, size = 120) => p <= 0 ? '' : `<div class="dmg" style="left:${x}px;top:${y - p * 90}px;color:${col};font-size:${size}px;opacity:${p < 0.8 ? 1 : (1 - p) * 5}">${txt}</div>`;
// question projectile flying from uncle to hero
const shotQ = (W, txt, p, col = '#ff2b6a') => p <= 0 || p >= 1 ? '' : `<div style="position:absolute;left:${W.lerp(1250, 420, p)}px;top:${W.lerp(330, 430, p) - Math.sin(p * 3.14) * 120}px;padding:10px 26px;border-radius:30px;background:${col};color:#fff;font:900 44px 'Fira Sans';white-space:nowrap;transform:rotate(${-8 + p * 16}deg);box-shadow:0 0 40px ${col}">${txt}</div>`;
const heroHP = (W, C, v, o = {}) => W.hpBar(C.hero, v, { label: '❤ YOU', w: 380, ...o });
const uncle = (W) => W.chip('😈 UNCLE · LV 60', { right: 70, top: 70, col: '#ff2b6a' });
const hit = (C, p) => { if (p > 0 && p < 0.6) { C.hero.root.position.x += Math.sin(p * 80) * 0.06; C.hero.body.rotation.x = -0.15; } };
export const lines = [
  (S, W) => { // hook: dinner, uncle aims a question, hero HP live
    table(S, W); const { C, lerp, shot, seg } = W;
    C.boss.armR.sh.rotation.set(-1.4, 0, -0.3); C.boss.armR.el.rotation.x = -0.2;
    S.mood = { hero: 'nervous', dad: 'neutral', mom: 'happy', boss: 'smug' }; S.look = { hero: [0.3, 0], boss: [-0.4, 0] };
    shot([K + lerp(-0.3, 0.2, S.k), 3.0, lerp(5.4, 4.6, S.k)], [K, 2.0, -1.6]);
    const b = 0.6 + 0.4 * Math.sin(S.t * 10);
    S.h += vig(`rgba(255,30,90,${0.18 + 0.1 * Math.sin(S.t * 6)})`) + heroHP(W, C, 100) + uncle(W) + W.chip('⚠️ INCOMING QUESTION', { left: 70, top: 640, col: '#ffe14a' }).replace('padding', `opacity:${b};padding`);
  },
  (S, W) => { // still single? -30
    table(S, W); const { C, lerp, shot, seg } = W;
    C.boss.armR.sh.rotation.set(-1.3, 0, -0.4); C.boss.body.rotation.x = 0.1;
    const p = seg(S.lt, 0.5, 1.1), h = seg(S.lt, 1.1, 2.0); hit(C, h);
    S.mood = { boss: 'smug', hero: h > 0 ? 'shocked' : 'nervous', mom: 'neutral', dad: 'neutral' }; S.look = { hero: [0.3, 0] };
    shot([K - 0.1, 2.7, lerp(4.0, 3.5, S.k)], [K - 0.4, 2.1, -1.7]);
    S.h += uncle(W) + shotQ(W, '“STILL SINGLE?” 💔', p) + heroHP(W, C, lerp(100, 70, h), { flash: h > 0 && h < 1 }) + dmg('−30', '#ff4a5a', h, 520, 360) + (h > 0 && h < 0.3 ? vig('rgba(255,0,40,.4)') : '');
  },
  (S, W) => { // marks: critical
    table(S, W); const { C, lerp, shot, seg } = W;
    C.boss.armL.sh.rotation.set(-1.3, 0, 0.4); C.boss.armR.sh.rotation.set(-1.3, 0, -0.4);
    const p = seg(S.lt, 0.4, 1.0), h = seg(S.lt, 1.0, 2.0); hit(C, h);
    S.mood = { boss: 'smug', hero: h > 0 ? 'panic' : 'shocked', mom: 'shocked', dad: 'neutral' }; S.look = { hero: [0.3, 0] };
    shot([K + 0.9, 2.6, lerp(3.0, 2.5, S.k)], [K + 0.6, 2.25, -2.5]);
    S.h += uncle(W) + shotQ(W, '“YOUR GRADES?” 📉', p, '#ff8a1f') + heroHP(W, C, lerp(70, 10, h), { flash: h > 0 }) + dmg('−60', '#ff4a5a', h, 520, 360) + (h > 0 && h < 0.35 ? W.glitch() + vig('rgba(255,0,40,.5)') : '');
  },
  (S, W) => { // critical hit, 10 HP
    table(S, W); const { C, lerp, shot, seg } = W;
    C.hero.body.rotation.x = 0.28; C.hero.head.rotation.x = 0.25; C.hero.armL.sh.rotation.set(0, 0, -0.1); C.hero.armR.sh.rotation.set(0, 0, 0.1);
    S.mood = { hero: 'sad', boss: 'smug', mom: 'shocked', dad: 'shocked' };
    shot([K + lerp(0.7, 0.5, S.k), 2.5, lerp(1.9, 1.6, S.k)], [K - 1.6, 2.1, -1.05]);
    const h = seg(S.lt, 0.0, 0.6);
    S.h += vig(`rgba(255,0,40,${0.35 + 0.15 * Math.sin(S.t * 12)})`) + heroHP(W, C, 10, { flash: true }) + dmg('CRITICAL!', '#ffe600', seg(S.lt, 0, 1.6), 980, 330, 110) + W.chip('🩸 10 HP LEFT', { left: 70, top: 640, col: '#ff4a5a' });
  },
  (S, W) => { // final question incoming: real job
    table(S, W); const { C, lerp, shot, seg } = W;
    C.boss.root.scale.setScalar(lerp(1.0, 1.15, seg(S.lt, 0, 0.8))); C.boss.armR.sh.rotation.set(-1.5, 0, -0.2); C.boss.armL.sh.rotation.set(0, 0, -2.4);
    C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.body.rotation.z = Math.sin(S.t * 40) * 0.02;
    S.mood = { boss: 'angry', hero: 'panic', mom: 'nervous', dad: 'neutral' }; S.look = { hero: [0.35, 0], dad: [-0.3, 0] };
    shot([K + 0.2, 2.8, lerp(4.8, 4.0, S.k)], [K, 2.15, -1.7]);
    S.h += vig(`rgba(255,0,40,${0.3 + 0.12 * Math.sin(S.t * 10)})`) + heroHP(W, C, 10, { flash: true }) + W.banner('☠ FINAL QUESTION', seg(S.lt, 0.2, 0.5), '#ff2b6a').replace('style="', 'style="top:770px;');
  },
  (S, W) => { // dad blocks
    table(S, W); const { C, lerp, shot, seg } = W;
    const r = seg(S.lt, 0, 0.5); C.dad.root.position.x = lerp(K + 1.75, K + 0.2, r); C.dad.root.position.z = lerp(-1.05, -1.0, r); C.dad.root.rotation.y = lerp(-0.75, 0.35, r);
    C.dad.armL.sh.rotation.set(-0.2, 0, -1.5); C.dad.armR.sh.rotation.set(-0.2, 0, 1.5);
    S.mood = { dad: 'angry', boss: 'shocked', hero: 'shocked', mom: 'love' }; S.look = { hero: [0.3, 0], dad: [0.3, 0] };
    shot([K - 0.1, 2.6, lerp(3.6, 3.1, S.k)], [K - 0.3, 2.2, -1.3]);
    const sh = seg(S.lt, 0.4, 0.8);
    S.h += `<div style="position:absolute;left:50%;top:46%;width:${lerp(0, 760, sh)}px;height:${lerp(0, 760, sh)}px;transform:translate(-50%,-50%);border-radius:50%;border:10px solid rgba(80,200,255,.85);box-shadow:0 0 90px #3ab0ff,inset 0 0 90px rgba(60,180,255,.5);opacity:${sh * 0.8}"></div>` + uncle(W) + W.chip('🛡️ DAD JOINED THE FIGHT', { left: 70, top: 640, col: '#3ab0ff' });
  },
  (S, W) => { // full HP
    table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.root.position.x = K + 0.2; C.dad.root.rotation.y = -0.6; C.dad.armR.sh.rotation.set(-0.3, 0, 2.4); C.dad.armR.el.rotation.z = 0.8;
    C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.root.position.y = Math.abs(Math.sin(S.t * 7)) * 0.1;
    S.mood = { dad: 'happy', hero: 'love', mom: 'love', boss: 'nervous' }; S.look = { hero: [0.3, 0] };
    shot([K - 0.6, 2.6, lerp(3.2, 3.6, S.k)], [K - 0.8, 2.1, -1.1]);
    const h = seg(S.lt, 0.1, 0.9);
    S.h += vig('rgba(60,255,160,.28)') + heroHP(W, C, lerp(10, 100, h)) + dmg('+90 HP', '#55ffa0', seg(S.lt, 0.1, 1.6), 560, 380) + W.trophy('DAD SHIELD', 'Blocked: “real job?”', seg(S.lt, 0.6, 1.0));
  },
  (S, W) => { // uncle hits dad: belly
    table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.root.position.x = K + 0.2; C.dad.root.rotation.y = 0.2;
    C.boss.armR.sh.rotation.set(-1.4, 0, -0.5); C.boss.body.rotation.x = 0.1;
    const h = seg(S.lt, 1.0, 1.9); if (h > 0 && h < 0.6) C.dad.root.position.x += Math.sin(h * 80) * 0.06;
    C.dad.armL.sh.rotation.set(-0.6, 0, -0.5); C.dad.armR.sh.rotation.set(-0.6, 0, 0.5); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -1.0;
    S.mood = { boss: 'smug', dad: h > 0 ? 'shocked' : 'happy', hero: 'shocked', mom: 'shocked' }; S.look = { dad: [0.3, -0.1] };
    shot([K + 0.5, 2.6, lerp(3.2, 2.8, S.k)], [K + 0.4, 2.15, -1.5]);
    S.h += uncle(W) + shotQ(W, '“AND THAT BELLY?” 🍩', seg(S.lt, 0.4, 1.0), '#ff2bd6') + W.hpBar(C.dad, lerp(100, 3, h), { label: '🛡 DAD', w: 380, flash: h > 0 && h < 1 }) + dmg('−97', '#ff4a5a', h, 1100, 360);
  },
  (S, W) => { // son's turn
    table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.root.position.x = K + 0.75; C.dad.root.rotation.y = -0.5; C.dad.body.rotation.x = 0.15; C.dad.armL.sh.rotation.set(0, 0, -0.1); C.dad.armR.sh.rotation.set(0, 0, 0.1);
    const r = seg(S.lt, 0.2, 0.8); C.hero.root.position.x = lerp(K - 1.75, K - 0.6, r); C.hero.root.position.z = lerp(-1.05, -0.45, r); C.hero.root.rotation.y = lerp(0.75, 0.35, r);
    C.hero.armL.sh.rotation.set(-0.2, 0, -1.5); C.hero.armR.sh.rotation.set(-0.2, 0, 1.5);
    S.mood = { hero: 'angry', dad: 'love', mom: 'love', boss: 'shocked' }; S.look = { dad: [-0.3, 0], hero: [0.3, 0] };
    shot([K + 0.1, 2.6, lerp(3.8, 3.3, S.k)], [K + 0.1, 2.15, -1.2]);
    const hp = seg(S.lt, 1.0, 2.0);
    S.h += vig('rgba(80,200,255,.25)') + W.hpBar(C.dad, lerp(3, 100, hp), { label: '🛡 DAD', w: 380 }) + W.banner('🛡️ SON SHIELD UNLOCKED', seg(S.lt, 0.9, 1.2), '#3ab0ff').replace('style="', 'style="top:770px;');
  },
];
export function endScene(S, W) {
  table(S, W); const { C, shot } = W;
  C.dad.root.position.x = K + 0.75; C.dad.root.rotation.y = -0.5; C.hero.root.position.x = K - 0.6; C.hero.root.position.z = -0.45; C.hero.root.rotation.y = 0.45;
  C.dad.armR.sh.rotation.set(-0.3, 0, 2.4); C.hero.armL.sh.rotation.set(-0.3, 0, -2.4);
  for (const [k, m] of [['dad', 'happy'], ['hero', 'happy'], ['mom', 'love'], ['boss', 'nervous']]) W.pose(C[k], S.t, { mood: m });
  shot([K + 0.1, 2.5, 4.4], [K + 0.1, 2.1, -1.4], 1.0, 0.02);
}
