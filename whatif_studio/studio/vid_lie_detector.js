// What if Christmas dinner had a lie detector?
export const meta = {
  question: 'What lie does <em>YOUR</em><br>mom always tell? 💗',
  send: 'Send this to your mom ❤️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:220px;left:auto;right:70px;text-align:right"><div style="display:inline-block;font:700 128px 'Comic Relief';line-height:1;color:#fff;background:#e0102f;padding:20px 50px 28px;border-radius:40px;border:8px solid #fff;transform:rotate(3deg);box-shadow:0 0 0 10px #12b76a,0 0 90px rgba(255,40,80,.8);text-shadow:5px 5px 0 #6a0012">LIE DETECTOR</div><div style="margin-top:26px;font:700 74px 'Comic Relief';color:#ffe14a;text-shadow:4px 4px 0 #0a3a20,0 0 30px #12b76a">🎄 CHRISTMAS DINNER 🎄</div></div>`,
};
const K = 40;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// polygraph panel, top centre. v: 'idle'|'lie'|'love'
function det(S, W, v = 'idle', pct = 0, p = 1) {
  const col = v === 'lie' ? '#ff2f4f' : v === 'love' ? '#ff5ad0' : '#3dff9a';
  const amp = v === 'lie' ? 34 : v === 'love' ? 18 : 6;
  let pts = ''; for (let i = 0; i <= 60; i++) { const x = i * 9, ph = S.t * 9 + i * 0.55; const y = 48 + Math.sin(ph) * amp * (0.5 + 0.5 * Math.sin(i * 1.7 + S.t * 3)) * (v === 'love' ? Math.abs(Math.sin(i * 0.26)) : 1); pts += `${x},${y.toFixed(1)} `; }
  const stamp = v === 'lie' ? 'LIE' : v === 'love' ? '❤ LOVE' : 'TRUTH?';
  return `<div style="position:absolute;left:50%;top:60px;transform:translateX(-50%);opacity:${p};display:flex;align-items:center;gap:26px;padding:14px 30px;border-radius:26px;background:linear-gradient(160deg,rgba(10,30,22,.93),rgba(40,10,40,.92));border:5px solid ${col};box-shadow:0 0 50px ${col}aa">
  <div style="font:900 34px 'Fira Sans';color:#fff;letter-spacing:3px;line-height:1.1">🎄 LIE<br>DETECTOR</div>
  <svg width="540" height="96" style="background:#06140e;border-radius:12px"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="5" style="filter:drop-shadow(0 0 6px ${col})"/></svg>
  <div style="min-width:250px;text-align:center"><div style="font:700 62px 'Comic Relief';color:${col};text-shadow:0 0 24px ${col}">${stamp}</div><div style="font:900 34px 'Fira Sans';color:#fff">${v === 'idle' ? 'SCANNING' : Math.round(pct) + '%'}</div></div></div>`;
}
const table = (S, W, who = ['hero', 'dad', 'mom', 'sis']) => {
  const { C, place, idle, only, HATS } = W; only('KIT'); W.FEAST.visible = true; W.night(0.85); HATS.dad.visible = true;
  const P = { hero: [K - 1.75, -1.05, 1.3], dad: [K + 1.75, -1.05, -1.3], mom: [K - 0.65, -2.5, 0.25], sis: [K + 0.65, -2.5, -0.25] };
  who.forEach((k, i) => { place(C[k], ...P[k]); idle(C[k], S.t, i); });
};
export const lines = [
  (S, W) => { // hook: family at table, detector already live
    table(S, W); const { C, lerp, shot } = W;
    S.mood = { hero: 'smug', dad: 'happy', mom: 'happy', sis: 'nervous' }; S.look = { hero: [0.3, 0], dad: [-0.3, 0] };
    shot([K + lerp(-0.4, 0.3, S.k), 3.1, lerp(5.2, 4.5, S.k)], [K, 2.0, -1.6]);
    S.h += vig('rgba(255,30,60,.22)') + det(S, W, Math.sin(S.t * 2) > 0 ? 'lie' : 'idle', 97);
  },
  (S, W) => { // hero: socks again? love them
    table(S, W); const { C, lerp, shot, seg } = W; W.SOCKS.visible = true;
    C.hero.armL.sh.rotation.set(-1.0, 0, -0.25); C.hero.armR.sh.rotation.set(-1.0, 0, 0.25); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6;
    S.mood = { hero: 'happy', dad: 'happy', mom: 'love', sis: 'smug' }; S.look = { hero: [0.25, 0] };
    shot([K - 0.7, 2.5, lerp(3.4, 3.0, S.k)], [K - 1.3, 2.1, -1.05]);
    const l = seg(S.lt, 0.9, 1.3);
    S.h += det(S, W, l > 0 ? 'lie' : 'idle', lerp(0, 99, l)) + (l > 0 ? vig('rgba(255,30,60,.35)') : '') + W.chip('🧦 SOCKS: 3RD YEAR', { left: 70, top: 640, col: '#ffe14a' });
  },
  (S, W) => { // dad: resting my eyes
    table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.head.rotation.set(0.25, 0, -0.25 + Math.sin(S.t * 1.5) * 0.05); C.dad.body.rotation.z = -0.06; C.dad.armR.sh.rotation.set(0, 0, 0.15); C.dad.armL.sh.rotation.set(0, 0, -0.15);
    S.mood = { dad: 'neutral', hero: 'smug', sis: 'smug', mom: 'neutral' }; S.look = { hero: [-0.3, 0] };
    S.after = () => C.dad.eyes.forEach(e => e.scale.set(1, 0.08, 1));
    shot([K + 0.8, 2.5, lerp(3.2, 2.8, S.k)], [K + 1.4, 2.2, -1.05]);
    const l = seg(S.lt, 1.2, 1.5);
    S.h += det(S, W, l > 0 ? 'lie' : 'idle', lerp(0, 100, l)) + (l > 0 ? vig('rgba(255,30,60,.35)') : '') + `<div style="position:absolute;left:${1300 + Math.sin(S.t * 2) * 14}px;top:${330 - (S.lt % 2) * 30}px;font:700 84px 'Comic Relief';color:#fff;text-shadow:0 5px 0 #5a2fff">Z z z</div>`;
  },
  (S, W) => { // sister: zero cookies, crumbs everywhere
    table(S, W); const { C, lerp, shot, seg, screenOf } = W;
    C.sis.armL.sh.rotation.set(0.5, 0, -0.2); C.sis.armR.sh.rotation.set(0.5, 0, 0.2);
    S.mood = { sis: 'smug', mom: 'shocked', hero: 'smug', dad: 'neutral' }; S.look = { sis: [0, 0.05] };
    shot([K + 0.5, 2.6, lerp(1.9, 1.5, S.k)], [K + 0.55, 2.2, -2.5]);
    const [x, y] = screenOf(C.sis, -0.55); let cr = ''; for (let i = 0; i < 7; i++) cr += `<span style="position:absolute;left:${x - 120 + i * 38}px;top:${y + (i % 3) * 26}px;font-size:${34 + (i % 2) * 14}px">🍪</span>`;
    const l = seg(S.lt, 1.4, 1.8);
    S.h += cr + det(S, W, l > 0 ? 'lie' : 'idle', lerp(0, 100, l)) + (l > 0 ? vig('rgba(255,30,60,.35)') : '') + W.chip('🍪 CRUMBS: EVERYWHERE', { left: 70, top: 640, col: '#ff8a1f' });
  },
  (S, W) => { // mom gives him the last plate
    table(S, W, ['hero', 'mom', 'dad']); const { C, lerp, shot, seg } = W;
    C.mom.armL.sh.rotation.set(-1.25, 0, -0.1); C.mom.armR.sh.rotation.set(-1.25, 0, 0.1); C.mom.body.rotation.x = 0.12;
    C.hero.armL.sh.rotation.set(0, 0, -0.4); C.hero.armR.sh.rotation.set(0, 0, 0.4);
    S.mood = { mom: 'love', hero: 'shocked', dad: 'happy' }; S.look = { mom: [-0.35, -0.15], hero: [0.3, 0] };
    shot([K - 0.2, 2.6, lerp(2.9, 2.5, S.k)], [K - 0.6, 1.95, -1.7]);
    S.h += det(S, W, 'idle', 0) + W.chip('🍽️ LAST PLATE', { left: 70, top: 640, col: '#3dff9a' }) + W.floater(C.mom, '🍗 → YOU', seg(S.lt, 0.3, 2.0), '#ffe14a', -0.4, -260);
  },
  (S, W) => { // mom: I'm not hungry
    table(S, W, ['mom']); const { C, lerp, shot, seg } = W;
    C.mom.armL.sh.rotation.set(-0.6, 0, -0.3); C.mom.armR.sh.rotation.set(-0.6, 0, 0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.9;
    S.mood = { mom: 'happy' }; S.look = { mom: [0, 0.05] };
    shot([K - 0.5, 2.6, lerp(1.7, 1.3, S.k)], [K - 0.6, 2.25, -2.5]);
    const l = seg(S.lt, 0.9, 1.2);
    S.h += W.bubble('“I’m not hungry.” 🙂', 1180, 380, seg(S.lt, 0.1, 0.4)) + det(S, W, l > 0 ? 'lie' : 'idle', lerp(0, 100, l)) + (l > 0 ? vig(`rgba(255,30,60,${0.3 + 0.15 * Math.sin(S.t * 14)})`) : '');
  },
  (S, W) => { // twist: LIE changes to LOVE
    table(S, W, ['mom', 'hero']); const { C, lerp, shot, seg } = W;
    C.mom.armL.sh.rotation.set(-0.6, 0, -0.3); C.mom.armR.sh.rotation.set(-0.6, 0, 0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.9;
    const c = seg(S.lt, S.span * 0.45, S.span * 0.55);
    S.mood = { mom: c > 0.5 ? 'love' : 'happy', hero: c > 0.5 ? 'love' : 'shocked' }; S.look = { hero: [0.35, 0.05] };
    shot([K - 0.5, 2.55, lerp(2.4, 2.0, S.k)], [K - 0.8, 2.2, -2.3]);
    S.h += (c > 0 && c < 1 ? W.glitch() : '') + det(S, W, c > 0.5 ? 'love' : 'lie', 100) + vig(c > 0.5 ? 'rgba(255,90,210,.35)' : 'rgba(255,30,60,.35)') + (c > 0.5 ? W.pop('💗 LIE → LOVE', seg(S.lt, S.span * 0.55, S.span * 0.7), 'rgba(255,60,170,.95)', 770) : '');
  },
  (S, W) => { // hug
    const { C, place, idle, only, lerp, shot, seg } = W; only('KIT'); W.FEAST.visible = true; W.night(0.9); W.HATS.dad.visible = true;
    place(C.mom, K - 0.15, -2.6, 0.8); place(C.hero, K + 1.19, -2.6, -0.8); idle(C.mom, S.t); idle(C.hero, S.t, 1);
    for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, 0.5 * s > 0 ? 0.3 : -0.3); c.armR.sh.rotation.set(-1.3, 0, s > 0 ? 0.3 : -0.3); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.6; }
    place(C.dad, K + 2.3, -1.2, -0.5); idle(C.dad, S.t, 2); place(C.sis, K - 1.4, -1.3, 0.5); idle(C.sis, S.t, 3);
    S.mood = { mom: 'love', hero: 'love', dad: 'happy', sis: 'happy' };
    shot([K + 0.5, 2.5, lerp(3.0, 3.6, S.k)], [K + 0.5, 2.2, -2.3]);
    S.h += vig('rgba(255,90,210,.28)') + det(S, W, 'love', 100) + W.chip('🎁 BEST GIFT: MOM', { left: 70, top: 640, col: '#ff5ad0' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
];
export function endScene(S, W) {
  const { C, place, idle, only, shot } = W; only('KIT'); W.FEAST.visible = true; W.night(0.9); W.HATS.dad.visible = true;
  place(C.mom, K - 0.15, -2.6, 0.8); place(C.hero, K + 1.19, -2.6, -0.8); idle(C.mom, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, s > 0 ? 0.3 : -0.3); c.armR.sh.rotation.set(-1.3, 0, s > 0 ? 0.3 : -0.3); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.6; }
  place(C.dad, K + 2.3, -1.2, -0.5); idle(C.dad, S.t, 2); place(C.sis, K - 1.4, -1.3, 0.5); idle(C.sis, S.t, 3);
  for (const [k, m] of [['mom', 'love'], ['hero', 'love'], ['dad', 'happy'], ['sis', 'happy']]) W.pose(C[k], S.t, { mood: m });
  shot([K + 0.5, 2.5, 3.8], [K + 0.5, 2.2, -2.3], 1.0, 0.02);
}
