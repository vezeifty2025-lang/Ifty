// What if moms had a days-off counter? 20 years at zero; Christmas the family cooks and it finally moves to 1.
export const meta = {
  question: 'When did <em>YOUR</em> mom<br>last get a day off? 💗',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:70px;left:60px;right:auto;width:840px;text-align:left"><div style="display:inline-block;padding:16px 46px 26px;border-radius:60px 0 60px 0;background:linear-gradient(120deg,rgba(255,226,74,.97),rgba(255,120,60,.97));border:7px solid #fff;box-shadow:0 0 90px rgba(255,180,40,.8),-12px 12px 0 #5a0030"><div style="font:italic 60px 'GFS Baskerville';color:#5a0030">what if Mom had a</div><div style="font:bold 150px 'GFS Baskerville';line-height:.9;color:#fff;text-shadow:5px 5px 0 #5a0030,0 0 30px #ff2b8a">DAYS OFF</div><div style="font:bold 92px 'GFS Baskerville';color:#5a0030">counter?</div></div></div>`,
};
const K = 40;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// big fixed counter, top right
const days = (S, n, { worked = null, col = '#ff7ae0', flash = false, flip = 0, top = 70 } = {}) => `<div style="position:absolute;right:70px;top:${top}px;width:560px;padding:16px 26px 20px;border-radius:28px;text-align:center;background:linear-gradient(160deg,rgba(60,8,90,.94),rgba(20,4,50,.94));border:6px solid ${col};box-shadow:0 0 ${flash ? 50 + 30 * Math.sin(S.t * 12) : 50}px ${col}"><div style="font:900 36px 'Fira Sans';letter-spacing:5px;color:${col}">💗 MOM: DAYS OFF</div><div style="font:900 170px 'Fira Sans';line-height:1;color:#fff;text-shadow:0 0 40px ${col};transform:perspective(600px) rotateX(${flip * 360}deg) scale(${1 + 0.25 * Math.sin(Math.min(1, flip) * Math.PI)})">${n}</div>${worked !== null ? `<div style="font:800 36px 'Fira Sans';color:#ffe24a">days worked: ${worked.toLocaleString('en-US')}</div>` : ''}</div>`;
const W0 = 7300;
const kit = (S, W) => { const { only } = W; only('KIT'); W.bloom.strength = 0.2; };
const momCook = (S, W, x = 0.9) => { const { C, place, idle } = W; place(C.mom, K + x, -3.9, 0); idle(C.mom, S.t, 2); W.POT.visible = true; C.mom.armL.sh.rotation.set(-1.25, 0, 0.1); C.mom.armR.sh.rotation.set(-1.25, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.6; };
const seat = (W, k, x, z, ry) => { W.place(W.C[k], K + x, z, ry, { seated: true }); };
const tick = (S, items) => `<div style="position:absolute;left:70px;top:70px;width:720px;padding:20px 26px;border-radius:24px;white-space:nowrap;background:rgba(20,8,60,.9);border:5px solid #ffe24a;box-shadow:0 0 40px #ffe24a77">${items.map(([tx, q]) => `<div style="display:flex;align-items:center;gap:16px;font:800 44px 'Fira Sans';color:#fff;margin:8px 0;opacity:${q > 0 ? 1 : 0.35}"><span style="width:56px;height:56px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;background:${q > 0 ? '#3dff9a' : '#3a2a70'};font:900 40px 'Fira Sans';color:#062010;transform:scale(${q > 0 ? 1 + 0.3 * Math.max(0, 1 - q * 4) : 1})">${q > 0 ? '✓' : ''}</span>${tx}${q > 0 ? `<b style="margin-left:auto;font-size:32px;color:#ffe24a;opacity:${Math.max(0, 1 - q)}">+1 TASK</b>` : ''}</div>`).join('')}</div>`;
const confetti = (S, a = 1) => [...Array(14)].map((_, i) => { const q = (S.t * 0.45 + i / 14) % 1; return `<div style="position:absolute;left:${120 + i * 125}px;top:${-40 + q * 1000}px;font:${44 + (i % 3) * 16}px Noto Color Emoji;opacity:${a};transform:rotate(${q * 400}deg)">${['🎉', '💗', '⭐', '🎄'][i % 4]}</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: counter on screen, mom cooking, family waiting at the table
    kit(S, W); momCook(S, W); seat(W, 'hero', -1.75, -1.05, 0.75); seat(W, 'dad', 1.75, -1.05, -0.75); const { C, lerp, shot } = W;
    S.mood = { mom: 'happy', hero: 'neutral', dad: 'neutral' }; S.look = { mom: [0, 0.05] };
    shot([K + lerp(0.1, 0.3, S.k), 3.1, lerp(5.7, 5.3, S.k)], [K + 0.5, 2.3, -2.6]);
    S.h += vig(`rgba(255,120,220,${0.25 + 0.08 * Math.sin(S.t * 8)})`) + days(S, 0, { flash: true });
  },
  (S, W) => { // twenty years, zero days off: worked counter spins up
    kit(S, W); momCook(S, W, 0.0); const { C, lerp, shot, seg } = W; S.mood = { mom: 'neutral' };
    C.mom.root.rotation.y = Math.sin(S.t * 3) * 0.3;
    shot([K + lerp(-0.6, -0.3, S.k), 2.7, lerp(1.6, 1.2, S.k)], [K + 0.0, 2.2, -3.9]);
    const q = seg(S.lt, 0.1, 1.6);
    S.h += days(S, 0, { worked: Math.round(W0 * (1 - Math.pow(1 - q, 3))) }) + W.chip(`📅 YEAR ${Math.max(1, Math.round(q * 20))} / 20`, { left: 70, top: 70, col: '#00e0ff' });
  },
  (S, W) => { // hero: have you seen my charger
    kit(S, W); momCook(S, W); const { C, place, idle, lerp, shot } = W; place(C.hero, K - 1.4, -2.4, 0.6); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(0, 0, -0.9); C.hero.armR.sh.rotation.set(0, 0, 0.9); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5;
    S.mood = { hero: 'nervous', mom: 'neutral' }; S.look = { hero: [0.4, 0], mom: [-0.3, 0] };
    shot([K + lerp(-0.6, -0.3, S.k), 2.7, lerp(3.4, 3.0, S.k)], [K - 0.3, 2.3, -3.0]);
    S.h += days(S, 0, { worked: W0 }) + W.thought(C.hero, '🔌', 1);
  },
  (S, W) => { // found it, cooked, cleaned: tasks tick, counter still 0
    kit(S, W); momCook(S, W); const { C, lerp, shot, seg } = W; S.mood = { mom: 'neutral' };
    const a = seg(S.lt, 0.15, 0.9), b = seg(S.lt, 0.8, 1.5), c = seg(S.lt, 1.4, 2.1);
    if (c > 0) { W.POT.visible = false; C.mom.armR.sh.rotation.set(-1.1, 0, -0.3); C.mom.armR.el.rotation.set(-0.5, 0, Math.sin(S.t * 14) * 0.4); }
    shot([K + lerp(0.2, 0.5, S.k), 2.7, lerp(4.0, 3.6, S.k)], [K + 0.9, 2.3, -3.9]);
    S.h += tick(S, [['🔌 Found the charger', a], ['🍲 Cooked lunch', b], ['🧽 Cleaned up', c]]) + days(S, 0, { worked: W0 + (a > 0) + (b > 0) + (c > 0) });
  },
  (S, W) => { // dad: what's for Christmas lunch
    kit(S, W); momCook(S, W); seat(W, 'dad', 1.75, -1.05, -0.75); seat(W, 'hero', -1.75, -1.05, 0.75); const { C, lerp, shot } = W;
    C.dad.armR.sh.rotation.set(0, 0, 2.4); C.dad.armR.el.rotation.x = -0.3;
    S.mood = { dad: 'happy', mom: 'neutral', hero: 'neutral' }; S.look = { dad: [-0.3, 0] };
    shot([K + lerp(0.6, 0.8, S.k), 2.8, lerp(4.9, 4.5, S.k)], [K + 1.0, 2.3, -2.3]);
    S.h += days(S, 0, { worked: W0 + 3 }) + W.chip('🎄 DEC 25: ANOTHER WORK DAY', { left: 70, top: 70, col: '#ff4a5a' });
  },
  (S, W) => { // counter did not move: slow push on mom
    kit(S, W); momCook(S, W, 0.0); const { C, lerp, shot } = W; C.mom.head.rotation.x = 0.2; S.mood = { mom: 'sad' };
    shot([K + 0.0, 2.6, lerp(4.4, 3.2, S.k)], [K, 2.3, -3.9]);
    S.h += vig('rgba(120,60,255,.35)') + days(S, 0, { col: '#ff4a5a', flash: true });
  },
  (S, W) => { // twist: hero and dad take over
    kit(S, W); const { C, place, idle, lerp, shot, seg } = W; const q = seg(S.lt, 0.2, 1.4);
    place(C.mom, K + lerp(0.6, -0.2, q), lerp(-3.6, -2.6, q), 0.2); idle(C.mom, S.t, 2);
    place(C.hero, K - 1.0, -2.7, 0.7); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(-1.4, 0, 0.3); C.hero.armR.el.rotation.x = -0.2;
    place(C.dad, K + 1.6, -3.3, -0.5); idle(C.dad, S.t); W.cross(C.dad);
    S.mood = { hero: 'smug', dad: 'smug', mom: 'shocked' }; S.look = { hero: [0.4, 0] };
    shot([K + lerp(-0.2, 0.1, S.k), 2.9, lerp(5.4, 5.0, S.k)], [K + 0.1, 2.35, -2.8]);
    S.h += vig('rgba(255,200,0,.3)') + days(S, 0, { worked: W0 + 3 }) + W.pop('👨‍🍳 NEW PLAYERS IN THE KITCHEN', seg(S.lt, 0.3, 0.7), 'linear-gradient(90deg,#00c27a,#00a0ff)', 770);
  },
  (S, W) => { // counter flips to 1
    kit(S, W); W.FEAST.visible = true; const { C, lerp, shot, seg } = W; seat(W, 'mom', 0, -2.5, 0); momIdle(S, W);
    S.mood = { mom: 'love' };
    const f = seg(S.lt, 0.6, 1.4);
    shot([K + lerp(0.6, 0.3, S.k), 2.6, lerp(4.0, 3.5, S.k)], [K + 0.2, 2.0, -2.5]);
    S.h += vig('rgba(255,200,0,.35)') + days(S, f > 0.5 ? 1 : 0, { col: f > 0.5 ? '#ffe24a' : '#ff7ae0', flip: f, flash: f > 0.5 }) + confetti(S, f);
  },
  (S, W) => { // merry christmas mom: family serves her
    kit(S, W); W.FEAST.visible = true; W.XMAS.visible = false; const { C, place, idle, lerp, shot } = W; seat(W, 'mom', 0, -2.5, 0); momIdle(S, W);
    place(C.hero, K - 1.6, -1.6, 0.5); idle(C.hero, S.t, 1); place(C.dad, K + 1.6, -1.6, -0.5); idle(C.dad, S.t);
    C.hero.armL.sh.rotation.set(0, 0, -2.4); C.hero.armR.sh.rotation.set(0, 0, 2.4); C.dad.armR.sh.rotation.set(-1.1, 0, 0.2); C.dad.armR.el.rotation.x = -0.4;
    S.mood = { mom: 'love', hero: 'happy', dad: 'happy' }; S.look = { hero: [0.35, 0], dad: [-0.35, 0] };
    shot([K + lerp(-0.2, 0.2, S.k), 3.0, lerp(5.2, 5.6, S.k)], [K, 2.1, -2.0]);
    S.h += vig('rgba(255,180,220,.3)') + days(S, 1, { col: '#ffe24a' }) + confetti(S, 0.6) + W.chip('😌 STATUS: RESTING', { left: 70, top: 70, col: '#3dff9a' });
  },
];
function momIdle(S, W) { W.idle(W.C.mom, S.t, 2); }
export function endScene(S, W) { kit(S, W); W.FEAST.visible = true; seat(W, 'mom', 0, -2.5, 0); momIdle(S, W); W.pose(W.C.mom, S.t, { mood: 'love' }); W.shot([K, 2.8, 5.0], [K, 2.0, -2.2], 1.0, 0.02); }
