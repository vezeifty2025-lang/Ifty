// What if Dad had a stamina bar on New Year's Eve? He swears he'll stay up; 9 PM 60 %, 10 PM hero begs, 11:50 2 % "Dad has fainted". Mom: "Who turned the heater up?" -> stamina refills to 100 %. Dad: "Don't touch my heater!"
export const meta = {
  question: 'Does <em>YOUR</em> dad make it<br>to midnight? 😴',
  send: 'Send this to your dad 😂',
  thumb: p => `<div class="thumb" style="opacity:${p};top:44px;left:60px;right:auto;width:1000px;text-align:left"><div style="display:block"><div style="display:inline-block;padding:8px 30px 12px;background:#14002e;border:5px solid #3dff9a;border-radius:999px;font:bold italic 46px 'TeX Gyre Pagella';color:#3dff9a;box-shadow:0 0 40px #3dff9a">what if Dad had a</div></div><div style="display:block;margin-top:10px;transform:rotate(-2deg)"><div style="display:inline-block;padding:2px 40px 14px;background:linear-gradient(100deg,#ffe14a,#ff7a1f 55%,#ff2b5e);border:8px solid #14002e;border-radius:22px;box-shadow:0 0 80px rgba(255,160,40,.8),12px 12px 0 #3dff9a"><div style="font:bold 118px 'TeX Gyre Pagella';line-height:1.05;color:#14002e">STAMINA BAR?</div></div></div></div>`,
};
const H = 280;
const F = "'TeX Gyre Pagella'";
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const colOf = v => v > 55 ? '#3dff9a' : v > 20 ? '#ffd23f' : '#ff3d5a';
// stamina panel (right side). val 0-100, clock text, sub text
const stamina = (S, { val = 100, clock = '8:00 PM', sub = 'midnight in 4 hours', side = 'right', top = 64, max = false } = {}) => {
  const c = max ? '#3dff9a' : colOf(val); const fl = val < 15 ? 0.5 + 0.5 * Math.sin(S.t * 14) : 1;
  return `<div style="position:absolute;${side}:64px;top:${top}px;width:620px;padding:16px 26px 18px;border-radius:26px;white-space:nowrap;background:linear-gradient(160deg,rgba(16,6,52,.94),rgba(52,8,84,.94));border:6px solid ${c};box-shadow:0 0 ${44 + 18 * Math.sin(S.t * 6)}px ${c}">`
    + `<div style="display:flex;justify-content:space-between;font:bold 36px ${F};color:${c};letter-spacing:3px"><span>⚡ DAD STAMINA</span><span style="color:#fff">${Math.round(val)}%</span></div>`
    + `<div style="margin:12px 0 10px;height:52px;border-radius:26px;background:rgba(255,255,255,.12);border:3px solid rgba(255,255,255,.5);overflow:hidden"><div style="height:100%;width:${Math.max(1.5, val)}%;border-radius:26px;background:linear-gradient(90deg,${c},#fff8);opacity:${fl};box-shadow:0 0 30px ${c}"></div></div>`
    + `<div style="display:flex;justify-content:space-between;font:bold 34px ${F};color:#c9b8ff"><span>🕰 ${clock}</span><span>${sub}</span></div>${max ? `<div style="margin-top:8px;font:bold 56px ${F};color:#3dff9a;text-shadow:0 0 26px #3dff9a">MAX! FULL POWER</div>` : ''}</div>`;
};
const fireworks = (S, a = 1) => [...Array(7)].map((_, i) => { const q = (S.t * 0.55 + i / 7) % 1; const c = ['#ff3d9a', '#00e0ff', '#ffe14a', '#3dff9a', '#b46bff'][i % 5]; return `<div style="position:absolute;left:${180 + (i * 263) % 1560}px;top:${90 + (i * 97) % 300}px;width:${40 + q * 220}px;height:${40 + q * 220}px;margin:-${20 + q * 110}px 0 0 -${20 + q * 110}px;border-radius:50%;border:6px dotted ${c};box-shadow:0 0 40px ${c};opacity:${a * (1 - q)}"></div>`; }).join('');
const zzz = (S, x, y, a = 1) => [0, 1, 2].map(i => { const q = (S.t * 0.6 + i / 3) % 1; return `<div style="position:absolute;left:${x + q * 90 + i * 10}px;top:${y - q * 140}px;font:bold ${50 + i * 16}px ${F};color:#9fd8ff;text-shadow:0 0 20px #00b4ff;opacity:${a * (1 - q)}">Z</div>`; }).join('');
const home = (S, W, k = 0.7, open = 0) => { W.only('HOME'); W.homeState({ open, sky: '#2a1a6a' }); W.night(k); W.XMAS.visible = true; };
const couch = (S, W) => { W.place(W.C.dad, H + 1.55, -2.95, 0.1, { seated: true }); W.place(W.C.hero, H + 2.6, -2.95, -0.1, { seated: true }); W.idle(W.C.dad, S.t); W.idle(W.C.hero, S.t, 1); };
const sleepy = (W, C, k, S, lid = 1) => { S.after = () => { C.dad.body.rotation.z = 0.28 * k; C.dad.head.rotation.z = 0.35 * k; C.dad.head.rotation.x = 0.2 * k; if (lid < 1) C.dad.eyes.forEach(e => e.scale.set(1, lid, 1)); }; };
export const lines = [
  (S, W) => { // hook: stamina bar already on screen, 8 PM, dad proud on the couch
    home(S, W, 0.75); couch(S, W); const { C, lerp, shot } = W;
    C.dad.armL.sh.rotation.set(0, 0, -2.5); C.dad.armL.el.rotation.x = -0.9; W.cross(C.hero);
    S.mood = { dad: 'smug', hero: 'nervous' }; S.look = { dad: [0.25, 0], hero: [-0.3, 0] };
    shot([H + lerp(2.6, 2.8, S.k), 2.95, lerp(5.6, 5.2, S.k)], [H + 2.95, 2.9, -2.9]);
    S.h += vig('rgba(61,255,154,.2)') + stamina(S, { val: 100 - 2 * Math.sin(S.t * 3) - 1 });
  },
  (S, W) => { // dad: this year I'm staying up. easy!
    home(S, W, 0.75); const { C, place, idle, lerp, shot, seg } = W; place(C.dad, H + 1.3, -2.0, 0.25); idle(C.dad, S.t);
    const f = Math.sin(S.t * 6) * 0.15; C.dad.armL.sh.rotation.set(0, 0, -2.4 + f); C.dad.armR.sh.rotation.set(0, 0, 2.4 - f); C.dad.armL.el.rotation.set(0, 0, -1.4); C.dad.armR.el.rotation.set(0, 0, 1.4);
    S.mood = { dad: 'smug' }; S.look = { dad: [0.1, 0] };
    shot([H + lerp(0.5, 0.7, S.k), 2.7, lerp(3.9, 3.6, S.k)], [H + 0.45, 2.25, -2.0]);
    S.h += stamina(S, { val: 100, clock: '8:00 PM', sub: 'mode: PARTY 🎉' }) + W.chip('🧔 CONFIDENCE: 999%', { left: 70, top: 70, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.4, 0.8)};padding`);
  },
  (S, W) => { // 9 PM. stamina at sixty percent (yawn)
    home(S, W, 0.65); couch(S, W); const { C, lerp, shot, seg } = W;
    const y = seg(S.lt, 0.2, 1.0); C.dad.armR.sh.rotation.set(-2.2 * y, 0, -0.3); C.dad.armR.el.rotation.x = -1.2 * y; sleepy(W, C, 0.3, S, 0.6);
    S.mood = { dad: 'nervous', hero: 'neutral' }; S.look = { hero: [-0.3, 0] };
    shot([H + lerp(1.9, 2.1, S.k), 2.8, lerp(4.4, 4.0, S.k)], [H + 2.5, 2.5, -2.9]);
    const v = lerp(100, 60, seg(S.lt, 0.1, 1.6));
    S.h += stamina(S, { val: v, clock: '9:00 PM', sub: 'yawns: 14' }) + W.floater(C.dad, '-40 ⚡', seg(S.lt, 0.3, 1.6), '#ffd23f', 0.4, -260);
  },
  (S, W) => { // hero: hey dad, it's only ten. stay up!
    home(S, W, 0.6); couch(S, W); const { C, lerp, shot, seg } = W; sleepy(W, C, 0.6, S, 0.35);
    const sh = Math.sin(S.t * 16) * 0.25; C.hero.armL.sh.rotation.set(-1.3, 0, -0.5 + sh); C.hero.armL.el.rotation.x = -0.4; C.hero.armR.sh.rotation.set(0, 0, 2.5);
    S.mood = { hero: 'panic', dad: 'nervous' }; S.look = { hero: [-0.4, 0] };
    shot([H + lerp(2.9, 3.1, S.k), 2.7, lerp(4.0, 3.7, S.k)], [H + 3.0, 2.3, -2.9]);
    S.h += stamina(S, { val: lerp(38, 30, S.k), clock: '10:00 PM', sub: 'midnight in 2:00:00' }).replace('right:64px', 'left:64px') + zzz(S, 560, 420, 0.7);
  },
  (S, W) => { // 11:50. two percent left. dad has fainted
    home(S, W, 0.55); couch(S, W); const { C, lerp, shot, seg } = W; sleepy(W, C, 1, S, 0.08); C.dad.armL.sh.rotation.set(0, 0, -0.3); C.dad.armR.sh.rotation.set(0, 0, 0.6);
    C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { hero: 'shocked', dad: 'neutral' }; S.look = { hero: [-0.4, 0] };
    shot([H + lerp(2.0, 2.2, S.k), 2.9, lerp(5.0, 4.6, S.k)], [H + 2.9, 2.75, -2.9]);
    const q = seg(S.lt, 0.9, 1.3);
    S.h += vig(`rgba(255,40,80,${0.25 + 0.12 * Math.sin(S.t * 12)})`) + stamina(S, { val: 2, clock: '11:50 PM', sub: 'midnight in 10:00' }) + zzz(S, 640, 470) + W.pop('💤 DAD HAS FAINTED', q, 'linear-gradient(90deg,#ff3d5a,#7d3cff)', 770) + (q > 0 && q < 1 ? W.glitch() : '');
  },
  (S, W) => { // hero: no way. ten minutes to go!
    home(S, W, 0.55); const { C, place, idle, lerp, shot } = W; couch(S, W); sleepy(W, C, 1, S, 0.08); place(C.hero, H + 3.3, -1.6, -0.5); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(-2.6, 0, 0.3); C.hero.armR.sh.rotation.set(-2.6, 0, -0.3); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5 - 0.3 * Math.sin(S.t * 12);
    S.mood = { hero: 'panic' }; S.look = { hero: [-0.3, 0] };
    shot([H + lerp(2.2, 2.0, S.k), 2.8, lerp(4.8, 4.4, S.k)], [H + 1.6, 2.45, -2.4]);
    const s = Math.max(0, 600 - Math.floor(S.lt * 9)); const mm = Math.floor(s / 60), ss = String(s % 60).padStart(2, '0');
    S.h += zzz(S, 640, 460) + `<div style="position:absolute;left:64px;top:64px;padding:10px 40px 18px;border-radius:26px;background:rgba(20,6,50,.92);border:6px solid #ff2bd6;box-shadow:0 0 ${50 + 20 * Math.sin(S.t * 9)}px #ff2bd6;text-align:center;white-space:nowrap"><div style="font:bold 32px ${F};letter-spacing:5px;color:#ff9ad5">⏳ MIDNIGHT IN</div><div style="font:bold 140px ${F};line-height:1;color:#fff;text-shadow:0 0 30px #ff2bd6">${mm}:${ss}</div></div>` + stamina(S, { val: 2, clock: '11:50 PM', sub: 'Dad: offline' });
  },
  (S, W) => { // then mom says one sentence (walks in)
    const op = Math.min(1, S.lt / 0.8); home(S, W, 0.6, op * 0.9); couch(S, W); const { C, place, idle, lerp, shot, seg } = W; sleepy(W, C, 1, S, 0.08);
    place(C.mom, H - 1.6, lerp(-5.0, -3.4, seg(S.lt, 0.2, 1.4)), 0.5); idle(C.mom, S.t, 2); W.cross(C.mom);
    S.mood = { mom: 'smug', hero: 'shocked' }; S.look = { hero: [-0.5, 0] };
    shot([H + lerp(0.6, 0.8, S.k), 3.0, lerp(5.6, 5.2, S.k)], [H + 0.6, 2.4, -3.2]);
    const q = seg(S.lt, 0.3, 0.7);
    S.h += vig('rgba(255,43,214,.3)') + W.pop('⚠ MOM HAS JOINED THE GAME', q, 'linear-gradient(90deg,#ff2bd6,#7d3cff)', 80) + (q > 0 && q < 1 ? W.glitch() : '');
  },
  (S, W) => { // "who turned the heater up?" -> stamina refills fast
    home(S, W, 0.7, 0.9); const { C, place, idle, lerp, shot, seg } = W; couch(S, W); place(C.mom, H - 0.3, -2.3, 0.6); idle(C.mom, S.t, 2);
    C.mom.armR.sh.rotation.set(-1.4, 0, -0.3); C.mom.armR.el.rotation.x = -0.2; C.mom.armL.sh.rotation.set(0, 0, -2.2); C.mom.armL.el.rotation.set(0, 0, -1.6);
    const r = seg(S.lt, 0.7, 1.9); sleepy(W, C, 1 - r, S, r < 0.3 ? 0.08 : 1);
    S.mood = { mom: 'angry', dad: r > 0.3 ? 'shocked' : 'neutral', hero: 'shocked' }; S.look = { dad: [-0.4, 0], hero: [-0.4, 0] };
    if (r < 0.3)
    shot([H + lerp(1.0, 1.2, S.k), 3.0, lerp(5.4, 5.0, S.k)], [H + 1.2, 2.55, -2.6]);
    const v = 2 + 98 * (1 - Math.pow(1 - r, 3));
    S.h += `<div style="position:absolute;left:64px;top:64px;padding:14px 34px;border-radius:24px;background:linear-gradient(135deg,#ff3d5a,#ff9a1f);border:6px solid #fff;box-shadow:0 0 60px #ff5a3d;white-space:nowrap;transform:rotate(-2deg)"><div style="font:bold 30px ${F};letter-spacing:4px;color:#fff">🌡 HEATER</div><div style="font:bold 120px ${F};line-height:1;color:#fff;text-shadow:4px 4px 0 #6a0020">${Math.round(lerp(22, 30, seg(S.lt, 0, 0.6)))}°</div></div>` + stamina(S, { val: v, clock: '11:55 PM', sub: r > 0 ? '+98 ⚡ REVIVED' : 'Dad: offline' }) + (r > 0 && r < 0.3 ? W.glitch() : '');
  },
  (S, W) => { // dad: stamina full! don't touch my heater! (midnight fireworks)
    home(S, W, 0.85, 0.9); const { C, place, idle, lerp, shot, seg } = W; place(C.dad, H + 1.0, -2.0, 0.3); place(C.hero, H + 2.7, -2.4, -0.4); idle(C.dad, S.t); idle(C.hero, S.t, 1);
    const f = Math.sin(S.t * 8) * 0.2; C.dad.armL.sh.rotation.set(0, 0, -2.7 + f); C.dad.armR.sh.rotation.set(0, 0, 2.7 - f); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -0.2;
    W.dance(C.hero, S.t, 1);
    S.mood = { dad: 'angry', hero: 'happy' }; S.look = { dad: [0.15, 0], hero: [-0.3, 0] };
    shot([H + lerp(1.3, 1.5, S.k), 2.85, lerp(5.2, 5.6, S.k)], [H + 2.35, 2.6, -2.2]);
    const q = seg(S.lt, 1.2, 1.6);
    S.h += fireworks(S, 0.9) + stamina(S, { val: 100, clock: '12:00 AM', sub: 'HAPPY 2027 🎆', max: true }) + W.pop('🎆 HAPPY NEW YEAR', q, 'linear-gradient(90deg,#ff2bd6,#ffb000)', 770);
  },
];
export function endScene(S, W) { home(S, W, 0.85); couch(S, W); W.pose(W.C.dad, S.t, { mood: 'happy' }); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.shot([H + 2.05, 2.9, 5.0], [H + 2.05, 2.1, -2.9], 1.0, 0.02); }
