// What if dad's wallet had a health bar?
export const meta = {
  question: 'What drains <em>YOUR</em> dad’s<br>wallet the most? 💸',
  send: 'Send this to your dad 💙',
  thumb: p => `<div class="thumb" style="opacity:${p};top:185px;left:auto;right:50px;text-align:right"><div style="font:400 104px 'Archivo Black';line-height:1.05;text-align:center;color:#fff;background:linear-gradient(90deg,#00a854,#00e08a);border:8px solid #fff04a;border-radius:26px;padding:12px 40px 18px;text-shadow:0 7px 0 #005a30;box-shadow:0 0 60px rgba(0,255,140,.6)">DAD’S WALLET<br><span style="color:#fff04a">1 HP</span></div></div>`,
};
const H = 280, SH = 360;
const bar = (W, v, o = {}) => W.meter('💰 WALLET HP', v, v > 55 ? '#3dff9a' : v > 22 ? '#ffb02b' : '#ff2f4f', { left: 960, top: 100, w: 980, ...o });
const hit = (S, W, a, b, t0, txt) => { const h = W.seg(S.lt, t0, t0 + 0.5); return `<div style="transform:translateX(${h > 0 && h < 1 ? Math.sin(S.t * 60) * 14 : 0}px)">${bar(W, W.lerp(a, b, h), { flash: h > 0 && h < 1 })}</div>` + (S.lt > t0 ? `<div class="dmg" style="left:1480px;top:${60 - W.seg(S.lt, t0, t0 + 1.2) * 30}px;color:#ffe600;font-size:96px">${txt}</div>` : ''); };
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px ${c}"></div>`;
const fly = (S, t0, n = 9) => S.lt < t0 ? '' : Array.from({ length: n }, (_, i) => { const q = (S.lt - t0) * (0.7 + (i % 3) * 0.15); return q > 1 ? '' : `<div style="position:absolute;left:${960 + (i - n / 2) * 60 + (i - n / 2) * 190 * q}px;top:${640 - Math.sin(q * 2.6) * (380 + (i % 4) * 60)}px;font:${80 + (i % 3) * 20}px Noto Color Emoji;transform:rotate(${q * 300 * (i % 2 ? 1 : -1)}deg);opacity:${1 - q * q}">💸</div>`; }).join('');
const xhome = (W, sky = '#8fdcff') => { W.only('HOME'); W.homeState({ sky }); W.XMAS.visible = true; };
export const lines = [
  (S, W) => { // hook
    const { C, place, idle, wallet, lerp, shot } = W; xhome(W, '#3a2a7a');
    place(C.dad, H - 0.35, -1.7, 0.35); idle(C.dad, S.t); C.dad.armL.sh.rotation.set(-2.0, 0, -0.65); C.dad.armR.sh.rotation.set(-2.0, 0, 0.65); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -1.5; C.dad.body.rotation.z += Math.sin(S.t * 34) * 0.012;
    wallet(H + 1.45, -0.9, -0.25, S.t, { mood: 'panic', bills: 1, s: 1.5 }); S.mood = { dad: 'panic' }; S.look = { dad: [0.15, 0.08] };
    shot([H + lerp(0.9, 0.7, S.k), 2.2, lerp(5.4, 4.7, S.k)], [H + 0.65, 1.62, -1.3]);
    S.h += vig(`rgba(255,20,60,${0.28 + 0.2 * Math.sin(S.t * 13)})`) + `<div style="transform:translateX(${Math.sin(S.t * 45) * 6}px)">${bar(W, 1, { flash: Math.sin(S.t * 14) > 0 })}</div>`;
  },
  (S, W) => { // console
    const { C, place, idle, wallet, carry, CONSOLE, lerp, shot, chip } = W; xhome(W);
    place(C.hero, H - 0.75, -1.4, 0.45); idle(C.hero, S.t); C.hero.root.position.y = Math.abs(Math.sin(S.t * 8)) * 0.12; carry(C.hero, CONSOLE);
    place(C.dad, H + 1.25, -1.9, -0.45); idle(C.dad, S.t, 1); C.dad.armL.sh.rotation.set(0, 0, -0.5); C.dad.armR.sh.rotation.set(0, 0, 0.5); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -1.4; wallet(H + 2.5, -1.2, -0.4, S.t, { mood: 'panic', s: 1.0 });
    S.mood = { hero: 'happy', dad: 'shocked' };
    shot([H + lerp(0.5, 0.8, S.k), 2.4, lerp(4.2, 3.7, S.k)], [H + 0.75, 2.2, -1.6]);
    S.h += bar(W, 100) + chip('🎮 NEW CONSOLE: $499', { left: 70, top: 190, col: '#ff2bd6' });
  },
  (S, W) => { // critical hit
    const { wallet, lerp, shot, seg, banner } = W; xhome(W, '#3a2a7a'); const t0 = 0.35, h = S.lt > t0 ? Math.max(0, 1 - (S.lt - t0) / 0.9) : 0;
    wallet(H + 0.8, -1.3, 0.05, S.t, { mood: 'panic', bills: S.lt > t0 ? 3 : 5, s: 2.0, hit: h });
    shot([H + 0.6, 1.7, lerp(4.1, 3.6, S.k)], [H + 0.8, 1.2, -1.3]);
    S.h += (h > 0.6 ? vig('rgba(255,255,255,.8)') : '') + vig('rgba(255,40,60,.35)') + hit(S, W, 100, 60, t0, '-40') + fly(S, t0) + banner('💥 CRITICAL HIT', seg(S.lt, t0, t0 + 0.2), '#ffe14a').replace('style="', 'style="top:190px;');
  },
  (S, W) => { // lights
    const { C, place, idle, wallet, night, lerp, shot, chip } = W; xhome(W, '#1c1466'); night(0.6);
    place(C.dad, H + 0.9, -1.6, 0.0); idle(C.dad, S.t); C.dad.armL.sh.rotation.set(-0.2, 0, -1.35); C.dad.armR.sh.rotation.set(-0.2, 0, 1.35); C.dad.armL.el.rotation.set(0, 0, -1.0); C.dad.armR.el.rotation.set(0, 0, 1.0); C.dad.body.rotation.z += Math.sin(S.t * 12) * 0.03;
    wallet(H + 2.55, -1.3, -0.3, S.t, { mood: 'sad', bills: 3, s: 1.0 }); S.mood = { dad: 'angry' }; S.look = { dad: [Math.sin(S.t * 4) * 0.35, -0.05] };
    shot([H + lerp(0.4, 0.6, S.k), 2.3, lerp(3.1, 2.6, S.k)], [H + 0.6, 2.2, -1.6]);
    S.h += bar(W, lerp(60, 50, S.k)) + chip('💡 POISON DAMAGE', { left: 70, top: 190, col: '#9dff3a' }) + [0, 1, 2, 3, 4, 5].map(i => { const on = Math.sin(S.t * 9 + i * 2) > 0; return `<div style="position:absolute;left:${[120, 330, 160, 1600, 1740, 1480][i]}px;top:${[420, 560, 730, 400, 590, 720][i]}px;font:92px Noto Color Emoji;opacity:${on ? 1 : 0.35};filter:drop-shadow(0 0 ${on ? 34 : 0}px #ffe14a)">💡</div>`; }).join('');
  },
  (S, W) => { // on sale
    const { C, place, idle, wallet, BAGS, lerp, shot, chip } = W; xhome(W);
    place(C.mom, H - 0.55, -1.4, 0.3); idle(C.mom, S.t); BAGS.visible = true; C.mom.armL.sh.rotation.set(0, 0, -0.5); C.mom.armR.sh.rotation.set(0, 0, 0.5);
    place(C.dad, H + 1.7, -2.1, -0.5); idle(C.dad, S.t, 1); C.dad.armR.sh.rotation.set(-2.1, 0, 0.1); C.dad.armR.el.rotation.x = -1.7; const t0 = S.span * 0.5, h = S.lt > t0 ? Math.max(0, 1 - (S.lt - t0) / 0.8) : 0; wallet(H + 2.75, -1.2, -0.4, S.t, { mood: 'panic', bills: S.lt > t0 ? 1 : 2, s: 1.15, hit: h });
    S.mood = { mom: 'happy', dad: h > 0 ? 'panic' : 'nervous' };
    shot([H + lerp(0.7, 0.9, S.k), 2.5, lerp(4.5, 4.1, S.k)], [H + 0.95, 2.1, -1.6]);
    S.h += hit(S, W, 50, 20, t0, '-30') + fly(S, t0, 6) + chip('🏷️ “YOU SAVED MONEY!”', { left: 70, top: 190, col: '#ff5ad0' });
  },
  (S, W) => { // boots
    const { C, place, only, idle, walk, boots, lerp, shot, seg, chip } = W; only('SHOP'); const back = seg(S.lt, S.span * 0.6, S.span * 0.78);
    place(C.dad, SH - 0.65, -1.7, 0.6); idle(C.dad, S.t); C.dad.head.rotation.x = 0.14; const u = lerp(-1.15, -0.35, back); C.dad.armL.sh.rotation.set(u, 0, 0.15); C.dad.armR.sh.rotation.set(u, 0, -0.05); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = lerp(-0.5, -0.1, back);
    const hx = lerp(SH - 0.05, SH + 1.1, back), hy = lerp(0.95, 1.03, back) + Math.sin(back * Math.PI) * 0.3, hz = lerp(-0.8, -1.8, back); boots(hx, hy, hz, lerp(0.3, 0.1, back), 1.15);
    S.mood = { dad: back > 0.4 ? 'sad' : 'love' };
    shot([SH + lerp(0.6, 0.4, S.k), 2.5, lerp(3.0, 2.6, S.k)], [SH + 0.4, 2.05, -1.7], undefined, 0.002);
    S.h += bar(W, 20) + chip(back > 0.5 ? '↩️ PUT BACK' : '👢 NEW BOOTS: $89', { right: 70, top: 190, col: back > 0.5 ? '#5cc8ff' : '#ffe14a' });
  },
  (S, W) => { // open this one first
    const { C, place, idle, carry, GIFT, wallet, night, lerp, shot, chip } = W; xhome(W, '#ff9ad5'); night(0.85);
    place(C.hero, H - 0.45, -1.4, 0.6); idle(C.hero, S.t); carry(C.hero, GIFT.hero); place(C.dad, H + 1.45, -1.7, -0.6); idle(C.dad, S.t, 1); C.dad.armL.sh.rotation.set(-0.6, 0, 0); C.dad.armR.sh.rotation.set(-0.6, 0, 0); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -0.9; wallet(H + 2.7, -1.3, -0.5, S.t, { mood: 'sad', bills: 1, s: 1.0 });
    S.mood = { hero: 'happy', dad: 'shocked' };
    shot([H + lerp(0.5, 0.8, S.k), 2.4, lerp(4.0, 3.5, S.k)], [H + 0.85, 2.05, -1.6]);
    S.h += bar(W, 20) + chip('🎁 TO: DAD', { left: 70, top: 190, col: '#b98aff' });
  },
  (S, W) => { // hug
    fam(S, W); const { lerp, shot, seg } = W; S.mood = { hero: 'love', dad: 'love' };
    shot([H + lerp(0.6, 0.8, S.k), 2.4, lerp(3.2, 4.2, S.k)], [H + 0.75, 1.95, -1.6]);
    const h = seg(S.lt, S.span * 0.25, S.span * 0.75); S.h += bar(W, lerp(20, 100, h), { flash: true }) + W.chip('🫂 FINAL HIT: HUG +80', { right: 70, top: 190, col: '#ff3d8a' }) + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${480 + i * 170}px;top:${820 - q * 420}px;font:${46 + (i % 3) * 18}px Noto Color Emoji;opacity:${h * (1 - q)}">${['💙', '💚', '🥹'][i % 3]}</div>`; }).join('');
  },
];
function fam(S, W) {
  const { C, place, idle, wallet, boots, night } = W; xhome(W, '#ff9ad5'); night(0.9);
  place(C.hero, H - 0.14, -1.5, 0.8); idle(C.hero, S.t); place(C.dad, H + 1.2, -1.7, -0.8); idle(C.dad, S.t, 1);
  C.hero.armL.sh.rotation.set(-1.2, 0, 0.35); C.hero.armR.sh.rotation.set(-1.2, 0, 0.1); C.hero.armL.el.rotation.set(-0.3, 0, 0.3); C.hero.armR.el.rotation.set(-0.3, 0, -0.3); C.dad.armL.sh.rotation.set(-1.35, 0, -0.1); C.dad.armR.sh.rotation.set(-1.35, 0, -0.35); C.dad.armL.el.rotation.set(-0.3, 0, 0.3); C.dad.armR.el.rotation.set(-0.3, 0, -0.3); C.hero.body.rotation.x = C.dad.body.rotation.x = 0.1; C.hero.head.rotation.z = 0.12; C.dad.head.rotation.z = -0.12;
  wallet(H + 2.5, -1.2, -0.35, S.t, { mood: 'happy', bills: 5, s: 1.1 }); boots(H - 1.15, 0, -1.0, 0.4, 1.3);
}
export function endScene(S, W) { fam(S, W); W.pose(W.C.hero, S.t, { mood: 'love' }); W.pose(W.C.dad, S.t, { mood: 'love' }); W.shot([H + 0.8, 2.4, 4.2], [H + 0.75, 1.95, -1.6], 1.0, 0.02); }
