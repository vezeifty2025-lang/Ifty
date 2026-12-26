// What if going home loaded your old save file? Age 15 again: sleep, fridge, couch. Twist: Mom's save file kept his room the same, every day.
export const meta = {
  question: 'What does <em>YOUR</em> mom<br>still keep the same? 💗',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:130px;left:50px;right:auto;width:1500px;text-align:left"><div style="display:inline-block;white-space:nowrap;padding:16px 44px 24px;border-radius:0 40px 0 40px;background:linear-gradient(135deg,rgba(255,236,120,.97),rgba(255,140,190,.97));border:7px solid #fff;box-shadow:0 0 90px rgba(255,200,80,.8),-12px 12px 0 #3a0a6a"><div style="display:block;font:bold italic 60px 'TeX Gyre Schola';color:#3a0a6a">what if going home loaded your</div><div style="display:block;font:bold 120px 'TeX Gyre Schola';line-height:.95;color:#fff;text-shadow:5px 5px 0 #3a0a6a,0 0 30px #ff2bd6">OLD SAVE FILE?</div></div></div>`,
};
const H = 280, K = 40, B = 0;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const F = "'TeX Gyre Schola'";
// save-select panel: two slots; mom slot locked until u > 0
const slots = (S, { load = -1, u = 0, p = 1, side = 'right', top = 70 } = {}) => p <= 0 ? '' : `<div style="position:absolute;${side}:70px;top:${top}px;width:620px;padding:16px 22px 18px;border-radius:22px;white-space:nowrap;background:linear-gradient(160deg,rgba(14,10,60,.94),rgba(60,10,80,.94));border:5px solid #ffd23f;box-shadow:0 0 50px #ffd23f88;opacity:${Math.min(1, p * 3)}"><div style="font:bold 34px ${F};letter-spacing:4px;color:#ffd23f;margin-bottom:8px">💾 SELECT SAVE FILE</div>
<div style="display:flex;align-items:center;gap:16px;padding:12px 16px;border-radius:14px;margin:8px 0;background:${u > 0 ? 'rgba(255,255,255,.06)' : 'rgba(0,224,255,.22)'};border:4px solid ${u > 0 ? '#4a3a8a' : '#00e0ff'};box-shadow:${u > 0 ? 'none' : '0 0 30px #00e0ff'}"><span style="font:46px Noto Color Emoji">🧢</span><div><div style="font:bold 40px ${F};color:#fff">SLOT 1: YOU, AGE 15</div>${load >= 0 ? `<div style="width:420px;height:18px;border-radius:9px;background:#241a50;margin-top:6px;overflow:hidden"><div style="height:100%;width:${load * 100}%;background:linear-gradient(90deg,#00e0ff,#3dff9a)"></div></div>` : '<div style="font:30px ' + F + ';color:#9db8ff">last played: high school</div>'}</div></div>
<div style="display:flex;align-items:center;gap:16px;padding:12px 16px;border-radius:14px;margin:8px 0;background:${u > 0 ? 'rgba(255,60,180,.25)' : 'rgba(255,255,255,.05)'};border:4px ${u > 0 ? 'solid #ff7ae0' : 'dashed #6a5aa8'};box-shadow:${u > 0 ? `0 0 ${30 + 20 * Math.sin(S.t * 8)}px #ff7ae0` : 'none'};opacity:${u > 0 ? 1 : 0.6 + 0.3 * Math.sin(S.t * 5)}"><span style="font:46px Noto Color Emoji">${u > 0 ? '💗' : '🔒'}</span><div><div style="font:bold 40px ${F};color:#fff">SLOT 2: MOM.SAV</div><div style="font:30px ${F};color:#ffb8e8">${u > 0 ? 'last saved: today' : 'locked'}</div></div></div></div>`;
// mom's save data rows
const momSav = (S, q, days) => q <= 0 ? '' : `<div style="position:absolute;left:70px;top:70px;width:700px;padding:16px 24px 18px;border-radius:22px;white-space:nowrap;background:linear-gradient(160deg,rgba(60,8,70,.94),rgba(20,8,60,.94));border:5px solid #ff7ae0;box-shadow:0 0 60px #ff7ae099;opacity:${Math.min(1, q * 3)}"><div style="font:bold 34px ${F};letter-spacing:4px;color:#ff7ae0;margin-bottom:6px">💗 MOM.SAV</div>${[['🛏', 'His room: untouched'], ['💡', 'His light: on every night'], ['🧸', 'His teddy: still on the shelf']].map(([ic, tx], i) => { const o = Math.min(1, Math.max(0, q * 4 - i * 0.7)); return `<div style="display:flex;align-items:center;gap:14px;font:bold 38px ${F};color:#fff;margin:8px 0;opacity:${o}"><span style="font-family:Noto Color Emoji">${ic}</span>${tx}<b style="margin-left:auto;color:#3dff9a">✓</b></div>`; }).join('')}<div style="margin-top:10px;font:bold 44px ${F};color:#ffe24a">Days kept: ${Math.round(days).toLocaleString('en-US')}</div></div>`;
const sparks = (S, a = 1, set = ['✨', '💗', '⭐']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${120 + (i * 151) % 1700}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
const home = (S, W, open = 1) => { W.only('HOME'); W.homeState({ open, sky: '#ffc46b' }); };
const bed = (S, W, k = 1) => { W.only('BED'); W.bloom.strength = 0.15; if (k < 1) W.night(k); };
const kit = (S, W) => { W.only('KIT'); W.bloom.strength = 0.2; };
export const lines = [
  (S, W) => { // hook: arriving home with a suitcase, save-select already on screen
    home(S, W); const { C, place, idle, lerp, shot } = W; place(C.hero, H - 1.4, -3.4, 0.25); idle(C.hero, S.t, 1); W.suitcase(H - 0.6, -3.2, 0.3);
    C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armL.el.rotation.x = -0.3;
    S.mood = { hero: 'happy' };
    shot([H + lerp(-0.4, -0.7, S.k), 2.9, lerp(4.2, 3.8, S.k)], [H - 1.2, 2.5, -3.6]);
    S.h += vig(`rgba(255,200,80,${0.25 + 0.08 * Math.sin(S.t * 6)})`) + slots(S);
  },
  (S, W) => { // loaded: age counter drops 30 → 15
    home(S, W, 0); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H + 0.2, -1.6, 0.1); idle(C.hero, S.t, 1);
    const q = seg(S.lt, 0.1, 1.5); C.hero.root.rotation.y = 0.1 + q * Math.PI * 2;
    S.mood = { hero: q < 1 ? 'shocked' : 'smug' };
    shot([H + lerp(0.1, 0.3, S.k), 2.7, lerp(5.0, 4.6, S.k)], [H + 0.2, 2.3, -1.6]);
    const age = Math.round(30 - 15 * q);
    S.h += slots(S, { load: q }) + `<div style="position:absolute;left:70px;top:70px;padding:10px 34px 16px;border-radius:26px;background:linear-gradient(135deg,#00b4ff,#7d3cff);border:6px solid #fff;box-shadow:0 0 60px #00b4ff;text-align:center"><div style="font:bold 34px ${F};letter-spacing:5px;color:#fff">AGE</div><div style="font:bold 150px ${F};line-height:1;color:#fff;text-shadow:4px 4px 0 #1a0640">${age}</div></div>` + (q >= 1 ? W.pop('✅ SAVE LOADED', seg(S.lt, 1.5, 1.9), 'linear-gradient(90deg,#00c27a,#00a0ff)', 770) : '');
  },
  (S, W) => { // hero: hey mom, what's for dinner
    kit(S, W); const { C, place, idle, lerp, shot } = W; place(C.mom, K + 0.9, -3.9, 0); idle(C.mom, S.t, 2); W.POT.visible = true;
    C.mom.armL.sh.rotation.set(-1.25, 0, 0.1); C.mom.armR.sh.rotation.set(-1.25, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.6;
    place(C.hero, K - 1.3, -2.5, 0.55); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(0, 0, 2.4); C.hero.armR.el.rotation.x = -0.3;
    S.mood = { hero: 'happy', mom: 'love' }; S.look = { hero: [0.4, 0], mom: [-0.3, 0] };
    shot([K + lerp(-0.3, -0.1, S.k), 2.8, lerp(3.9, 3.5, S.k)], [K - 0.2, 2.35, -3.0]);
    S.h += W.chip('🎮 CLASSIC QUEST UNLOCKED', { left: 70, top: 70, col: '#3dff9a' });
  },
  (S, W) => { // sleep till two, fridge, couch, repeat (three quick cuts)
    const { C, place, idle, lerp, shot } = W; const a = S.k;
    if (a < 0.3) { bed(S, W); place(C.hero, B + 0.6, -1.6, 0.1); idle(C.hero, S.t, 1); C.hero.armL.sh.rotation.set(0, 0, -2.9); C.hero.armR.sh.rotation.set(0, 0, 2.9); S.mood = { hero: 'neutral' }; S.after = () => { W.C.hero.eyes?.forEach?.(e => e.scale.y = 0.15); };
      shot([B + 0.6, 2.7, 4.6], [B + 0.6, 2.3, -1.6]); S.h += W.chip('😴 WOKE UP: 2:00 PM', { left: 70, top: 70, col: '#7d3cff' }); }
    else if (a < 0.62) { kit(S, W); place(C.hero, K - 0.6, -3.5, 2.9); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(-1.5, 0, 0.2); C.hero.armR.el.rotation.x = -0.3; S.mood = { hero: 'happy' };
      shot([K - 0.6, 2.8, -0.8], [K - 0.6, 2.2, -3.8]); S.h += W.chip('🧊 FRIDGE RAID +1', { left: 70, top: 70, col: '#00e0ff' }); }
    else { home(S, W, 0); place(C.hero, H + 2.05, -2.95, 0, { seated: true }); idle(C.hero, S.t, 1); S.mood = { hero: 'smug' };
      shot([H + lerp(1.4, 1.7, S.k), 2.6, lerp(4.4, 4.0, S.k)], [H + 2.0, 2.1, -2.9]); S.h += W.chip('🛋 COUCH MODE', { left: 70, top: 70, col: '#ff2bd6' }); }
    S.h += `<div style="position:absolute;right:70px;top:70px;padding:10px 30px;border-radius:999px;background:#ffd23f;font:bold 56px ${F};color:#3a0a6a;box-shadow:0 0 40px #ffd23f">🔁 LOOP x${a < 0.3 ? 1 : a < 0.62 ? 2 : 3}</div>`;
  },
  (S, W) => { // hero: why does this feel so good
    home(S, W, 0); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H + 2.05, -2.95, 0, { seated: true }); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(0, 0, -2.4); C.hero.armR.sh.rotation.set(0, 0, 2.4); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.6;
    S.mood = { hero: 'love' };
    shot([H + lerp(1.6, 1.8, S.k), 2.5, lerp(3.9, 3.5, S.k)], [H + 2.0, 2.05, -2.9]);
    S.h += vig('rgba(255,180,80,.3)') + `<div style="position:absolute;left:70px;top:70px;padding:12px 34px;border-radius:999px;background:linear-gradient(90deg,#00c27a,#3dff9a);font:bold 64px ${F};color:#063a20;box-shadow:0 0 50px #3dff9a">😌 COMFORT ${Math.round(lerp(60, 100, seg(S.lt, 0.1, 1.2)))}%</div>`;
  },
  (S, W) => { // twist: mom's slot unlocks
    bed(S, W, 0.6); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, B - 1.0, -1.8, -0.35); idle(C.hero, S.t, 1);
    S.mood = { hero: 'shocked' }; S.look = { hero: [-0.2, 0.1] };
    shot([B + lerp(-0.4, -0.7, S.k), 2.7, lerp(4.4, 4.0, S.k)], [B - 1.0, 2.3, -2.0]);
    const u = seg(S.lt, 0.4, 1.0);
    S.h += vig('rgba(255,60,180,.3)') + slots(S, { u }) + (u > 0 && u < 1 ? W.glitch() : '');
  },
  (S, W) => { // mom kept his room the same: mom.sav rows + days counter
    bed(S, W, 0.55); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, B + 1.6, -2.2, -0.35); idle(C.mom, S.t, 2); place(C.hero, B - 0.4, -1.6, 0.4); idle(C.hero, S.t, 1);
    C.mom.armL.sh.rotation.set(-1.2, 0, 0.3); C.mom.armR.sh.rotation.set(-1.2, 0, -0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.0;
    S.mood = { mom: 'love', hero: 'sad' }; S.look = { hero: [0.35, 0], mom: [-0.3, 0] };
    shot([B + lerp(0.8, 0.5, S.k), 2.8, lerp(5.0, 4.6, S.k)], [B + 0.6, 2.4, -1.9]);
    const q = seg(S.lt, 0.1, 1.4);
    S.h += vig('rgba(255,120,220,.3)') + momSav(S, q, 2190 * (1 - Math.pow(1 - seg(S.lt, 0.8, 2.4), 3))) + W.tear(C.hero, (S.t * 0.8) % 1);
  },
  (S, W) => { // hero: okay, I'm staying one more week (hug)
    bed(S, W, 0.7); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, B + 1.07, -1.7, -0.8); place(C.hero, B - 0.27, -1.7, 0.8); idle(C.mom, S.t, 2); idle(C.hero, S.t, 1);
    for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { hero: 'love', mom: 'love' };
    shot([B + lerp(0.2, 0.5, S.k), 2.8, lerp(5.0, 5.4, S.k)], [B + 0.4, 2.4, -1.7]);
    S.h += vig('rgba(255,210,0,.3)') + sparks(S) + W.pop('💾 SAVED: VISIT +7 DAYS', seg(S.lt, 0.5, 0.9), 'linear-gradient(90deg,#ff2bd6,#ffb000)', 100);
  },
];
export function endScene(S, W) { home(S, W); W.place(W.C.hero, H - 1.4, -3.4, 0.25); W.idle(W.C.hero, S.t, 1); W.suitcase(H - 0.6, -3.2, 0.3); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.shot([H - 0.9, 2.9, 4.2], [H - 1.2, 2.4, -3.6], 1.0, 0.02); }
