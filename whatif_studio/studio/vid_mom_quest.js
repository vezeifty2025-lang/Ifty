// What if Mom had a New Year quest log? Main quest: house ready. Clean, cook for ten, three more guests. Dad: relax, just a few people. She finishes every quest alone. One quest stays open: wait for her son to come home. Hero: Hello Mom, surprise! Quest complete.
export const meta = {
  question: 'What quest is <em>YOUR</em> mom<br>doing right now? 💛',
  send: 'Send this to your mom ❤️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:40px;left:auto;right:60px;width:900px;text-align:right"><div style="display:block"><div style="display:inline-block;padding:8px 30px;background:#fff6d6;border:5px solid #7a2cff;border-radius:12px;font:bold 50px 'TeX Gyre Termes';color:#7a2cff;transform:rotate(2deg);box-shadow:-8px 8px 0 #ff2bd6">what if Mom had a</div></div><div style="display:block;margin-top:12px"><div style="display:inline-block;padding:6px 44px 16px;border-radius:18px;background:linear-gradient(135deg,#7a2cff,#ff2bd6);border:7px solid #ffd23f;box-shadow:0 0 90px rgba(255,210,63,.75),-12px 12px 0 #2a0060"><div style="font:bold 120px 'TeX Gyre Termes';line-height:1;color:#ffd23f;text-shadow:5px 5px 0 #2a0060">QUEST LOG?</div></div></div></div>`,
};
const K = 40, H = 280;
const F = "'TeX Gyre Termes'";
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const ROWS = [['🧹', 'Clean the house'], ['🍗', 'Cook for 10'], ['🛒', 'Buy the snacks'], ['👥', '+3 more guests'], ['🔒', '??? final quest']];
// quest panel; st: array of '' | 'on' | 'done' | 'new' per row; n rows shown
const quest = (S, { st = [], n = 5, side = 'left', top = 64, prog = -1, last = null, p = 1 } = {}) => p <= 0 ? '' : `<div style="position:absolute;${side}:64px;top:${top}px;zoom:1.2;width:600px;padding:18px 26px 20px;border-radius:26px;white-space:nowrap;background:linear-gradient(160deg,rgba(26,10,74,.95),rgba(90,16,110,.93));border:6px solid #ffd23f;box-shadow:0 0 ${44 + 16 * Math.sin(S.t * 6)}px rgba(255,210,63,.7);opacity:${Math.min(1, p * 3)}">`
  + `<div style="font:bold 30px ${F};letter-spacing:4px;color:#ffd23f">📜 MAIN QUEST</div><div style="font:bold 50px ${F};color:#fff;margin-bottom:8px">New Year Guests</div>`
  + ROWS.slice(0, n).map(([ic, tx], i) => { const s = st[i] || ''; const L = i === 4 && last ? last : [ic, tx]; const done = s === 'done'; const on = s === 'on';
    return `<div style="display:flex;align-items:center;gap:14px;font:bold 38px ${F};padding:8px 16px;margin:6px 0;border-radius:14px;color:${done ? '#9dffc8' : '#fff'};background:${on ? 'rgba(255,210,63,.28)' : 'rgba(255,255,255,.08)'};${on ? `box-shadow:0 0 0 3px #ffd23f,0 0 ${20 + 14 * Math.sin(S.t * 8)}px #ffd23f` : ''}"><span style="font-family:Noto Color Emoji">${L[0]}</span><span style="${done ? 'text-decoration:line-through' : ''}">${L[1]}</span><span style="margin-left:auto;width:40px;height:40px;border-radius:10px;border:4px solid ${done ? '#3dff9a' : '#ffd23f'};background:${done ? '#3dff9a' : 'transparent'};color:#14002e;text-align:center;line-height:34px;font-size:32px">${done ? '✓' : ''}</span></div>`; }).join('')
  + (prog >= 0 ? `<div style="margin-top:12px;height:24px;border-radius:12px;background:rgba(255,255,255,.14);overflow:hidden"><div style="height:100%;width:${prog * 100}%;background:linear-gradient(90deg,#3dff9a,#ffd23f);box-shadow:0 0 20px #3dff9a"></div></div><div style="font:bold 30px ${F};color:#ffd23f;margin-top:6px">PROGRESS ${Math.round(prog * 100)}%</div>` : '') + `</div>`;
const fireworks = (S, a = 1) => [...Array(7)].map((_, i) => { const q = (S.t * 0.55 + i / 7) % 1; const c = ['#ff3d9a', '#00e0ff', '#ffe14a', '#3dff9a', '#b46bff'][i % 5]; return `<div style="position:absolute;left:${180 + (i * 263) % 1560}px;top:${90 + (i * 97) % 300}px;width:${40 + q * 220}px;height:${40 + q * 220}px;margin:-${20 + q * 110}px 0 0 -${20 + q * 110}px;border-radius:50%;border:6px dotted ${c};box-shadow:0 0 40px ${c};opacity:${a * (1 - q)}"></div>`; }).join('');
const kit = (S, W) => { W.only('KIT'); W.bloom.strength = 0.2; };
const home = (S, W, k = 1, open = 0) => { W.only('HOME'); W.homeState({ open, sky: k < 0.8 ? '#2a1a6a' : '#ffc46b' }); W.night(k); W.XMAS.visible = true; };
const momCook = (S, W, x = 0.9) => { const { C, place, idle } = W; place(C.mom, K + x, -3.9, 0); idle(C.mom, S.t, 2); W.POT.visible = true; C.mom.armL.sh.rotation.set(-1.25, 0, 0.1); C.mom.armR.sh.rotation.set(-1.25, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.35 - 0.15 * Math.sin(S.t * 7); };
export const lines = [
  (S, W) => { // hook: quest log already open, final quest locked; mom busy cooking
    kit(S, W); momCook(S, W, 1.4); const { C, lerp, shot } = W;
    S.mood = { mom: 'nervous' }; S.look = { mom: [0, 0] };
    shot([K + lerp(0.7, 0.9, S.k), 3.0, lerp(3.9, 3.5, S.k)], [K + 0.7, 2.95, -3.9]);
    S.h += vig('rgba(255,210,63,.2)') + quest(S, { st: ['on'], n: 5 });
  },
  (S, W) => { // main quest: get the house ready
    home(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, H + 1.6, -2.3, -0.2); idle(C.mom, S.t, 2);
    C.mom.armL.sh.rotation.set(0, 0, -2.3); C.mom.armR.sh.rotation.set(0, 0, 2.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.4;
    S.mood = { mom: 'shocked' }; S.look = { mom: [0, 0] };
    shot([H + lerp(0.8, 1.0, S.k), 2.85, lerp(5.0, 4.6, S.k)], [H + 0.7, 2.45, -2.3]);
    const q = seg(S.lt, 0.1, 0.5);
    S.h += W.pop('📜 NEW MAIN QUEST', q, 'linear-gradient(90deg,#7a2cff,#ff2bd6)', 70) + `<div style="position:absolute;left:50%;top:190px;transform:translateX(-50%);opacity:${seg(S.lt, 0.4, 0.8)};font:bold 64px ${F};color:#ffd23f;text-shadow:0 0 30px #ffd23f,4px 4px 0 #2a0060;white-space:nowrap">Get the house ready</div>`;
  },
  (S, W) => { // clean the house, cook for ten, three more guests (objectives stacking)
    kit(S, W); W.FEAST.visible = true; momCook(S, W, 1.4); const { C, lerp, shot, seg } = W;
    S.mood = { mom: 'panic' }; S.look = { mom: [0, 0.05] };
    shot([K + lerp(0.8, 0.6, S.k), 3.0, lerp(3.8, 3.4, S.k)], [K + 0.7, 2.85, -3.9]);
    const n = 2 + Math.min(2, Math.floor(seg(S.lt, 0.3, 2.4) * 3)); const g = seg(S.lt, 1.8, 2.2);
    S.h += quest(S, { st: ['on', 'on', 'on', n >= 4 ? 'on' : ''], n: Math.max(n, 2) + 1 }) + (n >= 4 ? W.chip('🚨 GUESTS: 7 → 10', { right: 70, top: 70, col: '#ff3d5a' }).replace('padding', `opacity:${g};padding`) : '') + (g > 0 ? vig(`rgba(255,40,80,${0.15 + 0.1 * Math.sin(S.t * 12)})`) : '');
  },
  (S, W) => { // dad: relax, it's just a few people (on the couch)
    home(S, W); const { C, place, idle, lerp, shot, seg, walk } = W; place(C.dad, H + 1.55, -2.95, 0.1, { seated: true }); idle(C.dad, S.t);
    C.dad.armL.sh.rotation.set(0, 0, -2.5); C.dad.armL.el.rotation.x = -0.9; C.dad.armR.sh.rotation.set(0, 0, 2.5); C.dad.armR.el.rotation.x = -0.9;
    const x = lerp(5.0, 3.2, S.k); place(C.mom, H + x, -1.6, -1.4); walk(C.mom, S.t, 13); W.carry(C.mom, W.GIFT.mom);
    S.mood = { dad: 'smug', mom: 'angry' }; S.look = { dad: [0.3, 0] };
    shot([H + lerp(2.2, 2.4, S.k), 2.8, lerp(5.0, 4.6, S.k)], [H + 2.4, 2.4, -2.4]);
    S.h += W.chip('🛋 DAD HELPED: 0%', { left: 70, top: 70, col: '#00e0ff' }) + W.chip('😤 MOM CARRIED: EVERYTHING', { left: 70, top: 170, col: '#ff2bd6' }).replace('padding', `opacity:${seg(S.lt, 0.6, 1.0)};padding`);
  },
  (S, W) => { // she finishes every single quest. alone.
    kit(S, W); W.FEAST.visible = true; const { C, place, idle, lerp, shot, seg } = W; place(C.mom, K + 1.4, -2.7, -0.3); idle(C.mom, S.t, 2);
    C.mom.armR.sh.rotation.set(-1.0, 0, -0.2); C.mom.armR.el.rotation.x = -0.9; C.mom.head.rotation.z = 0.08;
    S.mood = { mom: 'neutral' }; S.look = { mom: [-0.1, 0] };
    shot([K + lerp(0.3, 0.5, S.k), 2.8, lerp(4.4, 4.0, S.k)], [K + 0.5, 2.4, -2.5]);
    const d = seg(S.lt, 0.1, 1.8); const k = Math.floor(d * 4.01);
    S.h += quest(S, { st: [0, 1, 2, 3].map(i => i < k ? 'done' : i === k ? 'on' : ''), n: 5, prog: Math.min(0.99, d * 0.99) });
  },
  (S, W) => { // but one quest stays open (night, mom alone on the couch)
    home(S, W, 0.55); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, H + 2.0, -2.95, -0.2, { seated: true }); idle(C.mom, S.t, 2); C.mom.head.rotation.y = 0.4;
    S.mood = { mom: 'neutral' }; S.look = { mom: [-0.4, 0] };
    shot([H + lerp(0.6, 0.8, S.k), 2.95, lerp(5.4, 5.0, S.k)], [H + 0.9, 2.55, -3.0]);
    const g = seg(S.lt, 0.2, 0.5);
    S.h += vig('rgba(125,60,255,.3)') + quest(S, { st: ['done', 'done', 'done', 'done', 'on'], n: 5, prog: 0.99 }) + (g > 0 && g < 1 ? W.glitch() : '');
  },
  (S, W) => { // wait for her son to come home (close on mom, looking at the door, tear)
    home(S, W, 0.5); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, H + 2.0, -2.95, -0.05, { seated: true }); idle(C.mom, S.t, 2);
    C.mom.armL.sh.rotation.set(-1.0, 0, 0.3); C.mom.armL.el.rotation.x = -1.2;
    S.mood = { mom: 'sad' }; S.look = { mom: [-0.45, 0.05] };
    shot([H + lerp(2.6, 2.8, S.k), 2.8, lerp(2.9, 2.6, S.k)], [H + 2.9, 2.35, -2.95]);
    const q = seg(S.lt, 0.2, 0.7);
    S.h += vig('rgba(125,60,255,.3)') + quest(S, { st: ['done', 'done', 'done', 'done', 'on'], n: 5, last: ['🏠', 'Wait for her son'], side: 'right' }).replace('Wait for her son', `<span style="opacity:${0.6 + 0.4 * q};color:#ffd23f">Wait for her son</span>`) + W.chip('🕰 11:40 PM', { left: 70, top: 70, col: '#b46bff' }) + W.tear(C.mom, seg(S.lt, 1.2, 2.2), 1);
  },
  (S, W) => { // hero: hello mom, surprise! I'm home (door opens, suitcase)
    home(S, W, 0.75, W.seg(S.lt, 0.0, 0.6) * 0.9); const { C, place, idle, lerp, shot, seg, suitcase } = W;
    const k = seg(S.lt, 0.2, 1.3); place(C.hero, H - 2.4 + k * 0.9, lerp(-5.2, -3.4, k), 0.4); idle(C.hero, S.t, 3); suitcase(H - 3.3 + k * 0.7, lerp(-5.0, -3.5, k), 0.4);
    C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.4;
    place(C.mom, H + 0.6, -2.4, -0.7); idle(C.mom, S.t, 2); C.mom.armL.sh.rotation.set(-2.2, 0, 0.3); C.mom.armR.sh.rotation.set(-2.2, 0, -0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.6;
    S.mood = { hero: 'happy', mom: 'shocked' }; S.look = { hero: [0.3, 0], mom: [-0.4, 0] };
    shot([H + lerp(-0.4, -0.6, S.k), 3.0, lerp(4.6, 4.2, S.k)], [H - 0.8, 2.5, -3.2]);
    const q = seg(S.lt, 0.4, 0.8);
    S.h += W.pop('🎉 SURPRISE GUEST HAS ARRIVED', q, 'linear-gradient(90deg,#ff2bd6,#ffb000)', 70);
  },
  (S, W) => { // quest complete. best guest ever (hug, fireworks)
    home(S, W, 0.85, 0.9); const { C, place, idle, lerp, shot, seg, suitcase } = W;
    place(C.hero, H - 1.3, -2.8, 0.8); place(C.mom, H + 0.04, -2.8, -0.8); idle(C.hero, S.t); idle(C.mom, S.t, 2); suitcase(H - 2.6, -3.4, 0.4);
    C.hero.armR.sh.rotation.set(-1.4, 0, -0.5); C.hero.armR.el.rotation.x = -0.5; C.mom.armL.sh.rotation.set(-1.4, 0, 0.5); C.mom.armL.el.rotation.x = -0.5;
    S.mood = { hero: 'love', mom: 'love' }; S.look = { hero: [0.35, 0], mom: [-0.35, 0] };
    shot([H + lerp(-0.7, -0.5, S.k), 2.85, lerp(2.4, 2.8, S.k)], [H - 0.63, 2.55, -2.8]);
    const q = seg(S.lt, 0.2, 0.7);
    S.h += fireworks(S, 0.8) + W.pop('🏆 QUEST COMPLETE', q, 'linear-gradient(90deg,#ffb000,#ff2bd6)', 70) + W.chip('🎁 REWARD: BEST GUEST EVER', { left: 70, top: 200, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.7, 1.1)};padding`);
  },
];
export function endScene(S, W) { home(S, W, 0.85, 0.9); W.place(W.C.hero, H - 1.3, -2.8, 0.8); W.place(W.C.mom, H + 0.04, -2.8, -0.8); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.pose(W.C.mom, S.t, { mood: 'love' }); W.shot([H - 0.6, 2.9, 5.2], [H - 0.6, 2.2, -2.8], 1.0, 0.02); }
