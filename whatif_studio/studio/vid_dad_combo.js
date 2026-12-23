// What if Dad jokes had a combo meter?
export const meta = {
  question: 'What is <em>YOUR</em> dad\'s<br>best joke? 😂',
  send: 'Send this to your dad 😂',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:140px;left:50%;right:auto;width:760px;transform:translateX(-50%);text-align:center"><div style="display:inline-block;padding:18px 40px 28px;transform:skewX(-10deg);background:linear-gradient(90deg,rgba(255,200,0,.95),rgba(255,40,90,.95));border:8px solid #fff;box-shadow:0 0 80px rgba(255,120,0,.8),12px 12px 0 #3a0030"><div style="font:700 oblique 64px 'FreeSans';color:#2a0030">DAD JOKE</div><div style="font:900 oblique 170px 'FreeSans';line-height:.88;color:#fff;text-shadow:6px 6px 0 #3a0030">COMBO</div><div style="font:900 oblique 90px 'FreeSans';color:#2a0030">x10 HIT!</div></div></div>`,
};
const K = 40;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const P = { hero: [K - 1.75, -1.05, 0.75], dad: [K + 1.75, -1.05, -0.75], mom: [K - 0.65, -2.5, 0.25], sis: [K + 0.65, -2.5, -0.25] };
const table = (S, W, who = ['hero', 'dad', 'mom', 'sis']) => {
  const { C, place, idle, only } = W; only('KIT'); W.FEAST.visible = true; W.night(0.85);
  who.forEach((k, i) => { place(C[k], ...P[k]); idle(C[k], S.t, i); });
};
// fighting-game combo counter, right side
const combo = (S, n, { timer = 1, label = 'PUN COMBO', col = '#ffd23f', big = 1, top = 110, shake = 0 } = {}) => {
  const tc = timer < 0.3 ? '#ff2b4a' : col; const fl = timer < 0.3 && Math.sin(S.t * 18) < 0 ? 0.5 : 1;
  return `<div style="position:absolute;right:80px;top:${top}px;text-align:right;transform:skewX(-10deg) translateX(${Math.sin(S.t * 60) * shake}px) scale(${big});transform-origin:right top"><div style="font:900 oblique 170px 'FreeSans';line-height:.9;color:${col};text-shadow:0 0 40px ${col},7px 7px 0 #3a0030">x${n}</div><div style="font:900 oblique 54px 'FreeSans';color:#fff;letter-spacing:4px;text-shadow:4px 4px 0 #3a0030">${label}</div><div style="margin:12px 0 0 auto;width:420px;height:24px;border-radius:12px;background:rgba(20,10,40,.8);border:4px solid #fff;overflow:hidden;opacity:${fl}"><i style="display:block;height:100%;width:${Math.max(0, timer) * 100}%;margin-left:auto;background:${tc};box-shadow:0 0 20px ${tc}"></i></div></div>`;
};
const hit = (txt, p, x, y, col = '#ff2b4a', size = 110) => p <= 0 || p >= 1 ? '' : `<div class="dmg" style="left:${x}px;top:${y - p * 90}px;color:${col};font-size:${size}px;opacity:${p < 0.8 ? 1 : (1 - p) * 5}">${txt}</div>`;
const heroHP = (W, C, v, o = {}) => W.hpBar(C.hero, v, { label: '❤ SON', w: 360, ...o });
const point = C => { C.dad.armR.sh.rotation.set(0, 0, 2.6); C.dad.armR.el.rotation.x = -0.3; C.dad.armL.sh.rotation.set(-0.3, 0, -0.4); };
const groan = (C, k) => { C[k].head.rotation.x = 0.35; C[k].armL.sh.rotation.set(-1.6, 0, 0.5); C[k].armL.el.rotation.x = -1.9; };
const confetti = (S, a = 1) => [...Array(14)].map((_, i) => { const q = (S.t * 0.45 + i / 14) % 1; return `<div style="position:absolute;left:${120 + i * 125}px;top:${-40 + q * 1000}px;font:${44 + (i % 3) * 16}px Noto Color Emoji;opacity:${a};transform:rotate(${q * 400}deg)">${['😂', '⭐', '🎉', '💥'][i % 4]}</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: dad mid-pun, combo meter live, family HP dropping
    table(S, W); const { C, lerp, shot } = W; point(C); groan(C, 'mom');
    S.mood = { dad: 'smug', hero: 'nervous', mom: 'angry', sis: 'shocked' }; S.look = { hero: [0.35, 0], dad: [-0.3, 0] };
    shot([K + lerp(-0.4, 0.0, S.k), 3.0, lerp(5.6, 4.9, S.k)], [K - 0.2, 2.0, -1.6]);
    S.h += vig(`rgba(255,160,0,${0.25 + 0.1 * Math.sin(S.t * 10)})`) + combo(S, 1, { timer: 1 - (S.t % 1.5) / 3 }) + heroHP(W, C, 80);
  },
  (S, W) => { // glue joke
    table(S, W); const { C, lerp, shot } = W; point(C);
    S.mood = { dad: 'happy', hero: 'neutral', mom: 'smug' }; S.look = { dad: [-0.2, 0] };
    shot([K + 0.5, 2.7, lerp(4.4, 3.9, S.k)], [K + 1.2, 2.45, -1.3]);
    S.h += combo(S, 1, { timer: 1 - S.k * 0.4 }) + W.chip('📖 BOOK ON GLUE', { left: 70, top: 640, col: '#ff7ac0' });
  },
  (S, W) => { // combo x2: family takes damage
    table(S, W); const { C, lerp, shot, seg } = W; groan(C, 'hero'); groan(C, 'mom'); groan(C, 'sis');
    S.mood = { dad: 'smug', hero: 'angry', mom: 'angry', sis: 'angry' };
    const p = seg(S.lt, 0.1, 1.4);
    if (p > 0 && p < 0.5) for (const k of ['hero', 'mom', 'sis']) C[k].root.position.x += Math.sin(p * 90) * 0.05;
    shot([K + lerp(-0.3, 0.2, S.k), 2.9, lerp(5.2, 4.6, S.k)], [K, 2.0, -1.7]);
    S.h += vig('rgba(255,40,60,.3)') + combo(S, 2, { big: 1 + 0.15 * Math.max(0, 1 - S.lt * 3), shake: p < 0.4 ? 6 : 0 }) + hit('-25', p, 420, 380) + hit('-25', seg(S.lt, 0.25, 1.5), 860, 300) + hit('-25', seg(S.lt, 0.4, 1.6), 1080, 300) + heroHP(W, C, 55, { flash: true });
  },
  (S, W) => { // no Y joke, combo climbs
    table(S, W); const { C, lerp, shot, seg } = W; point(C); C.dad.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 6)) * 0.08;
    S.mood = { dad: 'smug', hero: 'shocked', mom: 'angry' }; S.look = { dad: [-0.3, 0] };
    shot([K + lerp(0.4, 0.6, S.k), 2.7, lerp(4.3, 3.8, S.k)], [K + 1.2, 2.45, -1.4]);
    const n = 3 + Math.floor(seg(S.lt, 0.8, S.span) * 3);
    S.h += combo(S, n, { big: 1 + 0.1 * Math.abs(Math.sin(S.lt * 6)) }) + W.chip('🔤 LETTERS: 25 (NO Y)', { left: 70, top: 640, col: '#3dfff0' });
  },
  (S, W) => { // hero: I'm at one HP
    table(S, W); const { C, lerp, shot } = W; C.hero.armL.sh.rotation.set(-1.4, 0, -0.5); C.hero.armR.sh.rotation.set(-1.4, 0, 0.5); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.3;
    S.mood = { hero: 'panic', dad: 'smug' }; S.look = { hero: [0.35, 0] };
    shot([K + lerp(0.2, 0.0, S.k), 2.6, lerp(3.4, 3.0, S.k)], [K - 1.4, 2.35, -1.2]);
    S.h += vig(`rgba(255,0,40,${0.35 + 0.2 * Math.sin(S.t * 16)})`) + combo(S, 6, { timer: 0.8 }) + heroHP(W, C, 1, { flash: true, col: '#ff2b4a' });
  },
  (S, W) => { // combo x10, then dad goes quiet
    table(S, W); const { C, lerp, shot, seg } = W; const q = seg(S.lt, 1.1, 1.5);
    if (q <= 0) { point(C); C.dad.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14; } else { C.dad.head.rotation.x = 0.35; }
    groan(C, 'hero'); groan(C, 'sis');
    S.mood = { dad: q > 0 ? 'sad' : 'happy', hero: 'angry', mom: 'smug' };
    shot([K + lerp(0.2, 0.6, S.k), 2.8, lerp(4.8, 4.2, S.k)], [K + 0.5, 2.05, -1.6]);
    S.h += (q > 0 ? vig('rgba(40,40,160,.45)') : vig('rgba(255,180,0,.4)') + confetti(S, 0.6)) + combo(S, 10, { label: q > 0 ? '…' : 'PUN MASTER!', big: 1.15, timer: 1 - q * 0.5, shake: q > 0 ? 0 : 4 });
  },
  (S, W) => { // combo about to drop
    table(S, W); const { C, lerp, shot } = W; C.dad.head.rotation.x = 0.4; C.dad.body.rotation.x = 0.1;
    S.mood = { dad: 'sad', hero: 'nervous' }; S.look = { hero: [0.35, 0] };
    shot([K + lerp(0.5, 0.4, S.k), 2.6, lerp(4.0, 3.6, S.k)], [K + 1.3, 2.4, -1.3]);
    S.h += vig('rgba(30,30,140,.5)') + combo(S, 10, { label: 'COMBO DROPPING', timer: 0.28 - S.k * 0.26, shake: 3 });
  },
  (S, W) => { // hero sets up the joke
    table(S, W); const { C, lerp, shot } = W; C.dad.head.rotation.x = 0.25; C.hero.armR.sh.rotation.set(-1.2, 0, 0.3); C.hero.armR.el.rotation.x = -0.4;
    S.mood = { hero: 'smug', dad: 'neutral' }; S.look = { hero: [0.35, 0], dad: [-0.3, 0] };
    shot([K + lerp(0.2, 0.0, S.k), 2.6, lerp(3.5, 3.1, S.k)], [K - 1.3, 2.35, -1.2]);
    S.h += vig('rgba(30,30,140,.35)') + combo(S, 10, { label: 'COMBO DROPPING', timer: 0.04 }) + W.chip('🎯 ASSIST: SON', { left: 70, top: 640, col: '#3dff9a' });
  },
  (S, W) => { // hi hungry, I'm Dad: combo saved
    table(S, W); const { C, lerp, shot, seg } = W; point(C); C.dad.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14;
    S.mood = { dad: 'happy', hero: 'happy', mom: 'happy', sis: 'happy' };
    shot([K + lerp(-0.2, 0.2, S.k), 3.0, lerp(5.0, 5.4, S.k)], [K, 2.0, -1.6]);
    const p = seg(S.lt, 0.5, 0.8);
    S.h += vig('rgba(255,200,0,.35)') + confetti(S, p) + combo(S, p > 0 ? 11 : 10, { label: p > 0 ? 'COMBO SAVED!' : 'COMBO DROPPING', col: p > 0 ? '#3dff9a' : '#ffd23f', timer: p > 0 ? 1 : 0.03, big: 1 + 0.2 * Math.max(0, 1 - (S.lt - 0.5) * 3) * (p > 0) });
  },
];
export function endScene(S, W) { table(S, W); for (const k of ['dad', 'hero', 'mom', 'sis']) W.pose(W.C[k], S.t, { mood: 'happy' }); W.shot([K + 0.1, 3.0, 5.6], [K, 2.0, -1.6], 1.0, 0.02); }
