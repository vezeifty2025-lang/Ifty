// What if dads got patch notes? The hidden fix: "forgot to say I'm proud of you".
export const meta = {
  question: 'What would <em>YOUR</em> dad\'s<br>patch notes say? 😂',
  send: 'Send this to your dad 💙',
  thumb: p => `<div class="thumb" style="opacity:${p};top:70px;left:60px;right:auto;width:900px;text-align:left"><div style="padding:20px 40px 30px;border-radius:14px;background:rgba(6,14,40,.94);border:6px solid #3dff9a;box-shadow:0 0 90px rgba(61,255,154,.6),12px 12px 0 #00163a;font-family:'Source Sans 3'"><div style="font:900 44px 'Source Sans 3';color:#3dff9a;letter-spacing:6px">&gt; DAD.EXE UPDATE</div><div style="font:900 150px 'Source Sans 3';line-height:.9;color:#fff;text-shadow:0 0 30px #00e0ff,6px 6px 0 #ff2bd6">PATCH<br>NOTES</div><div style="font:900 52px 'Source Sans 3';color:#ffd400">v12.25 - read the last line</div></div></div>`,
};
const H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const TAG = { BUFF: '#3dff9a', NERF: '#ff4a5a', BUG: '#ffd400', FIXED: '#00e0ff', NEW: '#ff7ae0' };
// patch-notes window: items [[tag, text, p]]
const notes = (S, items, { p = 1, hidden = 0, glitch = 0 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:60px;top:70px;width:800px;padding:20px 28px 22px;border-radius:16px;background:rgba(6,14,40,.93);border:5px solid #00e0ff;box-shadow:0 0 60px #00e0ff88;opacity:${Math.min(1, p * 3)};transform:translateX(${Math.sin(S.t * 70) * glitch * 8}px)"><div style="display:flex;justify-content:space-between;font:900 38px 'Source Sans 3';color:#00e0ff;letter-spacing:3px;border-bottom:3px solid #00e0ff55;padding-bottom:10px;margin-bottom:8px"><span>📋 DAD v12.25 PATCH NOTES</span><span style="color:#ffd400">${S.t % 1 < 0.5 ? '●' : '○'} LIVE</span></div>${items.map(([tg, tx, q = 1]) => q <= 0 ? '' : `<div style="display:flex;align-items:center;gap:16px;font:800 40px 'Source Sans 3';color:#fff;margin:10px 0;opacity:${Math.min(1, q * 3)};transform:translateX(${(1 - Math.min(1, q * 3)) * -40}px)"><b style="min-width:132px;text-align:center;padding:2px 10px;border-radius:10px;font:900 30px 'Source Sans 3';background:${TAG[tg]};color:#06102a">${tg}</b><span style="white-space:nowrap">${tx}</span></div>`).join('')}${hidden > 0 ? `<div style="margin-top:14px;padding:12px 16px;border-radius:12px;border:4px dashed #ff7ae0;background:rgba(255,60,180,${0.15 + 0.1 * Math.sin(S.t * 8)});font:900 40px 'Source Sans 3';white-space:nowrap;color:#fff;opacity:${Math.min(1, hidden * 2)};box-shadow:0 0 ${30 + 20 * Math.sin(S.t * 8)}px #ff7ae0"><b style="color:#ff7ae0">HIDDEN FIX:</b> ${hidden > 0.5 ? 'said "I\'m proud of you"' : '█████████████'}</div>` : ''}</div>`;
const N = [['NERF', 'Thermostat: still admin only'], ['BUFF', 'Dad jokes: +200% (again)'], ['BUG', 'Sleeps during every movie'], ['BUG', 'Status: not fixing it']];
const list = (S, n, q = 1) => N.slice(0, n).map((x, i) => [...x, i === n - 1 ? q : 1]);
const home = (S, W, k = 1) => { const { only, homeState, night } = W; only('HOME'); homeState({ open: 0, sky: '#ffb36b' }); night(k); W.XMAS.visible = true; };
const sofaDad = (S, W, { remote = true } = {}) => { const { C, place, idle } = W; place(C.dad, H + 2.05, -2.95, 0, { seated: true }); idle(C.dad, S.t, 2); if (remote) { C.dad.armR.sh.rotation.set(-1.0, 0, -0.2); C.dad.armR.el.rotation.x = -0.9; } };
const hero = (S, W, ry = 0.15) => { const { C, place, idle } = W; place(C.hero, H + 0.2, -1.5, ry); idle(C.hero, S.t, 1); };
const sparks = (S, a = 1, set = ['✨', '💙', '⭐']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${900 + (i * 97) % 960}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: patch notes already on screen, hidden line blinking
    home(S, W); sofaDad(S, W); hero(S, W); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.armR.el.rotation.x = -0.3; S.mood = { hero: 'shocked', dad: 'smug' }; S.look = { hero: [0.4, 0] };
    shot([H + lerp(0.9, 1.1, S.k), 2.9, lerp(5.6, 5.2, S.k)], [H + 0.5, 2.35, -2.2]);
    S.h += vig('rgba(0,224,255,.25)') + notes(S, list(S, 2), { hidden: 0.3 });
  },
  (S, W) => { // update is live: loading bar
    home(S, W); sofaDad(S, W); const { C, lerp, shot, seg } = W; S.mood = { dad: 'smug' };
    shot([H + lerp(1.0, 1.3, S.k), 2.6, lerp(4.4, 4.0, S.k)], [H + 1.6, 2.1, -2.9]);
    const q = seg(S.lt, 0.1, 1.4);
    S.h += W.chip(`⬇ INSTALLING DAD v12.25 … ${Math.round(q * 100)}%`, { left: 70, top: 70, col: '#00e0ff' }) + W.chip('🎄 CHRISTMAS UPDATE', { right: 70, top: 70, col: '#ff2bd6' }) + (q >= 1 ? W.pop('✅ UPDATE LIVE', seg(S.lt, 1.4, 1.8), 'linear-gradient(90deg,#00c27a,#00a0ff)', 770) : '');
  },
  (S, W) => { // thermostat: still admin only
    home(S, W); sofaDad(S, W, { remote: false }); const { C, lerp, shot, seg } = W;
    C.dad.armR.sh.rotation.set(-0.3, 0, 2.2); C.dad.armR.el.rotation.x = -0.4; S.mood = { dad: 'smug' }; S.look = { dad: [-0.2, 0] };
    shot([H + lerp(1.4, 1.6, S.k), 2.5, lerp(3.9, 3.5, S.k)], [H + 1.9, 2.0, -2.9]);
    S.h += notes(S, list(S, 1, seg(S.lt, 0.1, 0.5))) + W.chip('🌡 THERMOSTAT 🔒 ADMIN: DAD', { right: 70, top: 760, col: '#ff4a5a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
  (S, W) => { // dad jokes buffed: family groans
    home(S, W); sofaDad(S, W, { remote: false }); hero(S, W); const { C, lerp, shot, seg } = W;
    C.dad.armR.sh.rotation.set(0, 0, 2.6); C.dad.armL.sh.rotation.set(0, 0, -2.6); C.hero.head.rotation.x = 0.35; C.hero.armL.sh.rotation.set(-1.6, 0, 0.5); C.hero.armL.el.rotation.x = -1.9;
    S.mood = { dad: 'happy', hero: 'angry' };
    shot([H + lerp(0.9, 1.2, S.k), 2.8, lerp(5.2, 4.8, S.k)], [H + 0.9, 2.3, -2.2]);
    const q = seg(S.lt, 0.1, 0.5);
    S.h += vig('rgba(61,255,154,.25)') + notes(S, list(S, 2, q)) + W.chip('😂 PUN DAMAGE x2', { right: 70, top: 760, col: '#3dff9a' }).replace('padding', `opacity:${seg(S.lt, 0.6, 0.9)};padding`);
  },
  (S, W) => { // hero: you fell asleep again
    home(S, W); sofaDad(S, W, { remote: false }); hero(S, W, 0.2); const { C, lerp, shot } = W;
    C.dad.head.rotation.x = 0.45; C.dad.head.rotation.z = 0.2; C.dad.body.rotation.x = 0.1;
    C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.armR.el.rotation.x = -0.3; C.hero.armL.sh.rotation.set(0, 0, -2.5);
    S.mood = { hero: 'shocked', dad: 'neutral' }; S.look = { hero: [0.45, 0] };
    S.after = () => { W.C.dad.eyes?.forEach?.(e => e.scale.y = 0.1); };
    shot([H + lerp(0.6, 0.8, S.k), 2.7, lerp(4.6, 4.2, S.k)], [H + 1.1, 2.15, -2.3]);
    S.h += notes(S, list(S, 3, 1)) + `<div style="position:absolute;left:1380px;top:${330 - (S.t * 40) % 60}px;font:900 90px 'Source Sans 3';color:#9db8ff;text-shadow:0 0 20px #00e0ff">Z z z</div>`;
  },
  (S, W) => { // known bug, not fixing it
    home(S, W); sofaDad(S, W, { remote: false }); const { C, lerp, shot, seg } = W;
    C.dad.armL.sh.rotation.set(0, 0, -0.4); C.dad.armR.sh.rotation.set(0, 0, 0.4); W.cross?.(C.dad);
    S.mood = { dad: 'smug' }; S.look = { dad: [-0.25, 0] };
    shot([H + lerp(1.5, 1.7, S.k), 2.5, lerp(3.8, 3.4, S.k)], [H + 1.95, 2.05, -2.9]);
    S.h += notes(S, list(S, 4, seg(S.lt, 0.1, 0.5))) + W.chip('🛠 WONTFIX', { right: 70, top: 760, col: '#ffd400' }).replace('padding', `opacity:${seg(S.lt, 0.7, 1.0)};padding`);
  },
  (S, W) => { // twist: hidden line at the bottom glitches in
    home(S, W, 0.8); sofaDad(S, W, { remote: false }); hero(S, W); const { C, lerp, shot, seg } = W;
    C.dad.head.rotation.x = 0.25; S.mood = { hero: 'shocked', dad: 'nervous' }; S.look = { hero: [0.4, 0] };
    shot([H + lerp(1.0, 0.8, S.k), 2.8, lerp(5.0, 4.6, S.k)], [H + 0.9, 2.3, -2.2]);
    const g = seg(S.lt, 0.3, 1.2);
    S.h += vig('rgba(255,60,180,.3)') + notes(S, list(S, 4), { hidden: Math.min(0.45, g), glitch: g > 0 && g < 1 ? 1 : 0 }) + (g > 0 && g < 0.7 ? W.glitch() : '');
  },
  (S, W) => { // dad says it
    home(S, W, 0.9); sofaDad(S, W, { remote: false }); const { C, lerp, shot, seg } = W;
    C.dad.head.rotation.x = 0.1; C.dad.armR.sh.rotation.set(-0.9, 0, -0.5); C.dad.armR.el.rotation.x = -0.6;
    S.mood = { dad: 'love' }; S.look = { dad: [-0.3, 0.05] };
    shot([H + lerp(1.4, 1.6, S.k), 2.4, lerp(3.6, 3.2, S.k)], [H + 1.95, 2.05, -2.9]);
    S.h += vig('rgba(255,120,220,.3)') + notes(S, list(S, 4), { hidden: 0.6 + seg(S.lt, 0, 1) }) + sparks(S, seg(S.lt, 0.6, 1.2));
  },
  (S, W) => { // best update ever: hug on the sofa
    home(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.dad, H + 1.3, -1.6, -0.8); place(C.hero, H - 0.04, -1.6, 0.8); idle(C.dad, S.t); idle(C.hero, S.t, 1);
    for (const [c, s] of [[C.dad, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
    S.mood = { hero: 'love', dad: 'happy' };
    shot([H + lerp(0.4, 0.7, S.k), 2.8, lerp(5.0, 5.4, S.k)], [H + 0.65, 2.3, -1.6]);
    S.h += vig('rgba(255,210,0,.3)') + sparks(S, 1, ['🎉', '💙', '⭐']) + W.pop('⭐ 5/5 BEST UPDATE EVER', seg(S.lt, 0.4, 0.8), 'linear-gradient(90deg,#ff2bd6,#ffb000)', 110);
  },
];
export function endScene(S, W) { home(S, W); sofaDad(S, W, { remote: false }); W.pose(W.C.dad, S.t, { mood: 'happy' }); W.shot([H + 1.6, 2.6, 4.6], [H + 1.9, 2.0, -2.9], 1.0, 0.02); }
