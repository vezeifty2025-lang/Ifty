// What if gift shopping was a speedrun?
export const meta = {
  question: 'How long does <em>YOUR</em> dad<br>take to buy a gift? ⏱️',
  send: 'Send this to your dad 🎁',
  thumb: p => `<div class="thumb" style="opacity:${p};top:150px;left:70px;right:auto;text-align:left"><div style="font:900 italic 112px 'Inter Display';line-height:0.98;color:#fff;transform:skewX(-6deg);padding:0"><span style="display:inline-block;background:#ff1f4b;padding:6px 30px 14px;border-radius:14px;box-shadow:0 0 50px rgba(255,31,75,.75)">GIFT SHOPPING</span><br><span style="display:inline-block;margin-top:14px;background:#ffe600;color:#1a0a3a;padding:6px 30px 14px;border-radius:14px;box-shadow:0 0 50px rgba(255,230,0,.7)">SPEEDRUN ⏱️</span></div></div>`,
};
const SH = 360, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px ${c}"></div>`;
const fmt = s => { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return `${String(m).padStart(2, '0')}:${r.toFixed(2).padStart(5, '0')}`; };
const timer = (sec, col = '#ffffff', { flash = false, label = 'GIFT RUN · ANY%' } = {}) => `<div style="position:absolute;right:70px;top:96px;padding:14px 34px 18px;border-radius:22px;background:rgba(12,6,40,.92);border:6px solid ${flash ? '#ff2f4f' : '#ffe600'};box-shadow:0 0 ${flash ? 70 : 40}px ${flash ? '#ff2f4f' : 'rgba(255,230,0,.6)'};text-align:right"><div style="font:900 30px 'Fira Sans';letter-spacing:5px;color:#ffe600">${label}</div><div style="font:700 96px 'DejaVu Sans Mono';color:${col};line-height:1">${fmt(sec)}</div></div>`;
const splits = (rows, p = 1) => `<div style="position:absolute;left:70px;top:300px;width:560px;padding:18px 24px;border-radius:22px;background:rgba(12,6,40,.9);border:4px solid #00f0ff;box-shadow:0 0 34px rgba(0,240,255,.45);opacity:${p}"><div style="font:900 32px 'Fira Sans';letter-spacing:5px;color:#00f0ff;margin-bottom:8px">SPLITS</div>${rows.map(([ic, tx, st, col]) => `<div style="display:flex;gap:14px;align-items:center;font:800 40px 'Fira Sans';color:#fff;padding:8px 6px"><span>${ic}</span><span>${tx}</span><span style="margin-left:auto;font:700 36px 'DejaVu Sans Mono';color:${col || '#fff'}">${st}</span></div>`).join('')}</div>`;
const shop = W => W.only('SHOP');
const run = (ch, t, f = 14) => { const s = Math.sin(t * f); ch.legs[0].hip.rotation.x = s * 0.9; ch.legs[1].hip.rotation.x = -s * 0.9; ch.legs[0].knee.rotation.x = Math.max(0, -s) * 1.1; ch.legs[1].knee.rotation.x = Math.max(0, s) * 1.1; ch.armL.sh.rotation.set(-s * 0.9, 0, -0.15); ch.armR.sh.rotation.set(s * 0.9, 0, 0.15); ch.armL.el.rotation.x = ch.armR.el.rotation.x = -1.2; ch.body.rotation.x = 0.18; ch.root.position.y = Math.abs(s) * 0.12; };
export const lines = [
  (S, W) => { // hook: 9:59 left, panic
    const { C, place, idle, lerp, shot, chip } = W; shop(W);
    place(C.hero, SH - 0.9, -1.6, 0.3); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.3, 0, -2.6); C.hero.armR.sh.rotation.set(-0.3, 0, 2.6); C.hero.armL.el.rotation.z = -0.6; C.hero.armR.el.rotation.z = 0.6; C.hero.body.rotation.z = Math.sin(S.t * 30) * 0.02;
    S.mood = { hero: 'panic' };
    shot([SH + lerp(-0.4, -0.7, S.k), 2.4, lerp(5.6, 5.0, S.k)], [SH - 0.8, 2.3, -1.6]);
    S.h += vig(`rgba(255,30,70,${0.25 + 0.15 * Math.sin(S.t * 12)})`) + timer(599.99 - S.lt * 7, '#ff5a6e', { flash: Math.sin(S.t * 12) > 0 }) + (S.t > 2.4 ? splits([['🎁', 'Mom', '—'], ['🎁', 'Sister', '—'], ['🏆', 'World record', '???', '#ffe600']], Math.min(1, (S.t - 2.4) / 0.3)) : '') + chip('🏬 STORE CLOSES SOON', { left: 70, top: 96, col: '#ff2f4f' }).replace('left:70px;top:96px', 'left:70px;top:96px;opacity:' + (S.t > 2.4 ? 1 : 0));
  },
  (S, W) => { // let's go! run starts
    const { C, place, lerp, shot, seg, banner } = W; shop(W);
    place(C.hero, SH + lerp(-3.2, -0.6, S.k), -2.4, 0.75); run(C.hero, S.t);
    S.mood = { hero: 'smug' };
    shot([SH + lerp(-1.6, 0.4, S.k), 2.3, 4.0], [SH + lerp(-2.4, -0.4, S.k), 1.9, -2.4]);
    S.h += timer(599.99 - S.lt * 9) + banner('▶ RUN STARTED', seg(S.lt, 0.05, 0.3), '#55ffa0').replace('style="', 'style="left:30%;top:110px;');
  },
  (S, W) => { // mom gift out of stock
    const { C, place, idle, lerp, shot, seg, pop, glitch } = W; shop(W);
    place(C.hero, SH - 1.0, -3.7, 0.15); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.3, 0, -2.5); C.hero.armR.sh.rotation.set(-0.3, 0, 2.5); C.hero.armL.el.rotation.z = -0.6; C.hero.armR.el.rotation.z = 0.6;
    S.mood = { hero: 'shocked' };
    shot([SH - 0.7, 2.4, lerp(1.4, 0.9, S.k)], [SH - 1.0, 2.3, -3.8]);
    const p = seg(S.lt, 0.5, 0.8);
    S.h += timer(420.5 - S.lt * 9) + splits([['❌', 'Mom', '+0:42', '#ff4a5a'], ['🎁', 'Sister', '—'], ['🏆', 'World record', '???', '#ffe600']]) + pop('❌ OUT OF STOCK', p, 'linear-gradient(90deg,#ff1f4b,#ff7a1f)', 700) + (p > 0 && p < 1 ? glitch() : '');
  },
  (S, W) => { // sister gift: wrong size (tutu)
    const { C, place, idle, TUTU, lerp, shot, chip } = W; shop(W);
    place(C.hero, SH - 0.6, -1.4, 0.25); idle(C.hero, S.t); TUTU.visible = true; C.hero.armL.sh.rotation.set(0, 0, -1.1); C.hero.armR.sh.rotation.set(0, 0, 1.1); C.hero.armL.el.rotation.z = -1.0; C.hero.armR.el.rotation.z = 1.0; C.hero.body.rotation.y = Math.sin(S.t * 5) * 0.25;
    S.mood = { hero: 'nervous' };
    shot([SH + lerp(-0.2, -0.4, S.k), 2.1, lerp(4.0, 3.5, S.k)], [SH - 0.6, 1.75, -1.4]);
    S.h += timer(300.2 - S.lt * 9) + splits([['❌', 'Mom', '+0:42', '#ff4a5a'], ['❌', 'Sister', '+1:15', '#ff4a5a'], ['🏆', 'World record', '???', '#ffe600']]) + chip('📏 SIZE: “KIDS 4”', { right: 70, top: 330, col: '#ff2bd6' });
  },
  (S, W) => { // 3 seconds left: socks for everyone
    const { C, place, idle, SOCKS, lerp, shot, pop, seg } = W; shop(W);
    place(C.hero, SH - 0.4, -1.3, 0.15); idle(C.hero, S.t); SOCKS.visible = true; C.hero.armL.sh.rotation.set(-1.6, 0, -0.2); C.hero.armR.sh.rotation.set(-1.6, 0, 0.2); C.hero.root.position.y = Math.abs(Math.sin(S.t * 9)) * 0.14;
    S.mood = { hero: 'panic' };
    shot([SH + lerp(-0.2, -0.4, S.k), 2.4, lerp(4.6, 4.0, S.k)], [SH - 0.4, 2.3, -1.3]);
    S.h += vig(`rgba(255,20,60,${0.3 + 0.2 * Math.sin(S.t * 16)})`) + timer(Math.max(0.01, 3 - S.lt * 0.9), '#ff2f4f', { flash: Math.sin(S.t * 16) > 0 }) + pop('🧦 SOCKS × 5', seg(S.lt, 1.0, 1.3), 'linear-gradient(90deg,#14d67a,#00c2ff)', 820 - 200);
  },
  (S, W) => { // twist: dad walks in
    const { C, place, idle, walk, lerp, shot, seg, banner, SOCKS } = W; shop(W); W.bloom.strength = 0.5;
    const w = seg(S.lt, 0, S.span * 0.85); place(C.dad, SH + lerp(4.2, 1.9, w), -2.7, -1.35); walk(C.dad, S.t * 0.7); C.dad.body.rotation.z = Math.sin(S.t * 4) * 0.03;
    place(C.hero, SH - 1.3, -1.6, 0.9); idle(C.hero, S.t); SOCKS.visible = true; C.hero.armL.sh.rotation.set(-1.4, 0, -0.2); C.hero.armR.sh.rotation.set(-1.4, 0, 0.2);
    S.mood = { dad: 'smug', hero: 'shocked' }; S.look = { hero: [0.45, 0] };
    shot([SH + lerp(0.6, 0.9, S.k), 2.3, lerp(4.6, 4.0, S.k)], [SH + 0.5, 1.9, -2.2]);
    S.h += vig('rgba(255,210,0,.3)') + banner('⚠️ LEGEND HAS ENTERED', seg(S.lt, 0.15, 0.45), '#ffe600').replace('style="', 'style="top:110px;');
  },
  (S, W) => { // same perfume, 4 seconds, world record
    const { C, place, idle, carry, GIFT, lerp, shot, seg, trophy } = W; shop(W);
    place(C.dad, SH + 1.0, -2.6, -0.2); idle(C.dad, S.t); carry(C.dad, GIFT.dad);
    place(C.hero, SH - 1.0, -2.1, 0.6); idle(C.hero, S.t, 1); C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armR.sh.rotation.set(0, 0, 0.5);
    S.mood = { dad: 'smug', hero: 'shocked' }; S.look = { hero: [0.4, 0] };
    shot([SH + lerp(0.4, 0.1, S.k), 2.5, lerp(4.2, 3.7, S.k)], [SH + 0.1, 2.0, -2.4]);
    const st = Math.min(4, S.lt * 2.6);
    S.h += timer(st, st >= 4 ? '#55ffa0' : '#ffffff', { label: st >= 4 ? '🏆 WORLD RECORD' : 'DAD · SAME PERFUME%' }) + trophy('Same Perfume Any%', '17 years in a row', seg(S.lt, 1.7, 2.1), true);
  },
  (S, W) => { // mom loves it every time
    home(S, W); const { lerp, shot, chip, seg } = W; S.mood = { mom: 'love', dad: 'smug', hero: 'shocked' };
    shot([H + lerp(0.1, 0.3, S.k), 2.4, lerp(4.2, 5.0, S.k)], [H + 0.2, 1.95, -2.4]);
    const p = seg(S.lt, 0.3, 0.6);
    S.h += chip('😍 MOM: SURPRISED (AGAIN)', { left: 70, top: 110, col: '#ff4f9a' }).replace('top:110px;', `top:110px;opacity:${p};`) + chip('📅 YEAR 17', { right: 70, top: 110, col: '#ffe600' }).replace('top:110px;', `top:110px;opacity:${p};`) + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${520 + i * 160}px;top:${860 - q * 420}px;font:${46 + (i % 3) * 18}px Noto Color Emoji;opacity:${p * (1 - q)}">${['💗', '🎁', '✨'][i % 3]}</div>`; }).join('');
  },
];
function home(S, W) {
  const { C, place, idle, carry, GIFT, SOCKS, homeState } = W; W.only('HOME'); homeState({ sky: '#2a1a6a' }); W.XMAS.visible = true; W.night(0.8);
  place(C.mom, H + 0.15, -2.5, 0.05); idle(C.mom, S.t); carry(C.mom, GIFT.mom); C.mom.root.position.y = Math.abs(Math.sin(S.t * 6)) * 0.08;
  place(C.dad, H + 1.65, -2.8, -0.45); idle(C.dad, S.t, 1); W.cross(C.dad);
  place(C.hero, H - 1.45, -2.3, 0.5); idle(C.hero, S.t, 2); SOCKS.visible = true; C.hero.armL.sh.rotation.set(-1.4, 0, -0.2); C.hero.armR.sh.rotation.set(-1.4, 0, 0.2);
}
export function endScene(S, W) { home(S, W); W.pose(W.C.mom, S.t, { mood: 'love' }); W.pose(W.C.dad, S.t, { mood: 'smug' }); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.shot([H + 0.3, 2.4, 5.0], [H + 0.2, 1.95, -2.4], 1.0, 0.02); }
