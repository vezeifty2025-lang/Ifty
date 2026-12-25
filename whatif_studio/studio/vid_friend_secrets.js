// What if best friends had a secrets counter? 999 kept, all his best friend's; his own: zero. Then he tells one.
export const meta = {
  question: 'How many of <em>YOUR</em> secrets<br>does your best friend keep? 🤫',
  send: 'Send this to your best friend 🤝',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:0;right:0;text-align:center"><div style="display:inline-block;padding:18px 54px 26px;border-radius:999px;background:linear-gradient(90deg,rgba(0,200,255,.96),rgba(140,60,255,.96));border:7px solid #ffe600;box-shadow:0 0 90px rgba(0,200,255,.7),0 14px 0 #1a0048"><div style="font:bold 128px 'Inter Display';line-height:1;color:#fff;letter-spacing:-3px;text-shadow:0 6px 0 #1a0048">🔒 SECRETS KEPT</div><div style="font:bold 58px 'Inter Display';color:#ffe600">what if best friends had a counter?</div></div></div>`,
};
const P = 120, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// vault counter panel
const vault = (S, who, n, { side = 'right', col = '#00e0ff', top = 300, p = 1, click = 0, sub = '' } = {}) => p <= 0 ? '' : `<div style="position:absolute;${side}:70px;top:${top}px;width:440px;padding:16px 22px 18px;border-radius:26px;text-align:center;background:linear-gradient(160deg,rgba(10,20,70,.94),rgba(40,10,80,.94));border:6px solid ${col};box-shadow:0 0 ${50 + 30 * click}px ${col};opacity:${Math.min(1, p * 3)};transform:scale(${1 + 0.12 * click})"><div style="font:900 32px 'Fira Sans';letter-spacing:4px;color:${col}">${who}</div><div style="font:900 34px 'Fira Sans';color:#fff">🔒 SECRETS KEPT</div><div style="font:900 130px 'Fira Sans';line-height:1.05;color:#fff;text-shadow:0 0 30px ${col}">${n}</div>${sub ? `<div style="font:800 32px 'Fira Sans';color:#ffe600">${sub}</div>` : ''}</div>`;
const park = (S, W) => { const { only, parkMode } = W; only('PARK'); parkMode(true); };
const bench = (W, k, x, ry = 0) => { W.place(W.C[k], P + x, -1.02, ry, { seated: true }); W.C[k].root.position.y = 0.1; };
const duo = (S, W) => { bench(W, 'hero', -0.7, 0.3); bench(W, 'friend', 0.7, -0.3); W.idle(W.C.hero, S.t); W.idle(W.C.friend, S.t, 1); };
const files = (S, p) => p <= 0 ? '' : `<div style="position:absolute;left:70px;top:90px;width:780px;white-space:nowrap;padding:18px 24px;border-radius:24px;background:rgba(10,14,50,.93);border:5px solid #ffe600;box-shadow:0 0 50px #ffe60077;opacity:${Math.min(1, p * 3)}"><div style="font:900 34px 'Fira Sans';letter-spacing:4px;color:#ffe600;margin-bottom:6px">📁 VAULT: OWNER</div>${[['🎬', 'cried at the movie'], ['🏺', "broke Mom's vase"], ['📉', 'failed the math test'], ['🧸', 'still has the teddy']].map(([ic, tx], i) => { const q = Math.min(1, Math.max(0, p * 4 - i * 0.6)); return `<div style="display:flex;align-items:center;gap:14px;font:800 38px 'Fira Sans';color:#fff;margin:8px 0;opacity:${q}"><span style="font-family:Noto Color Emoji">${ic}</span>${tx}<b style="margin-left:auto;font-size:28px;padding:2px 12px;border-radius:10px;background:#00e0ff;color:#06102a">HIS BEST FRIEND</b></div>`; }).join('')}</div>`;
const snow = (S, a = 1) => [...Array(12)].map((_, i) => { const q = (S.t * 0.22 + i / 12) % 1; return `<div style="position:absolute;left:${(i * 163) % 1900}px;top:${q * 1080 - 40}px;font:${28 + (i % 3) * 12}px Noto Color Emoji;opacity:${0.65 * a}">❄️</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: both counters on screen
    park(S, W); duo(S, W); const { C, lerp, shot } = W; S.mood = { hero: 'nervous', friend: 'smug' }; S.look = { hero: [0.3, 0], friend: [-0.3, 0] };
    shot([P + lerp(0.2, 0.0, S.k), 2.7, lerp(5.6, 5.2, S.k)], [P, 2.3, -1.0]);
    S.h += snow(S) + vault(S, 'BEST FRIEND', 998, { side: 'right', top: 330 }) + vault(S, 'YOU', '?', { side: 'left', top: 330, col: '#ff7ae0' });
  },
  (S, W) => { // hero confesses he cried
    park(S, W); duo(S, W); const { C, lerp, shot } = W; C.hero.head.rotation.x = 0.25; C.hero.armL.sh.rotation.set(-1.6, 0, 0.5); C.hero.armL.el.rotation.x = -1.9;
    S.mood = { hero: 'nervous', friend: 'neutral' }; S.look = { hero: [0.35, 0], friend: [-0.35, 0] };
    shot([P + lerp(-0.4, -0.6, S.k), 2.6, lerp(4.5, 4.1, S.k)], [P - 0.5, 2.3, -1.0]);
    S.h += snow(S) + W.bubble('🎬 *cried at the movie*', 1140, 250, 1);
  },
  (S, W) => { // locked: 999
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W; C.friend.armR.sh.rotation.set(0, 0, 2.2); C.friend.armR.el.rotation.x = -0.4;
    S.mood = { friend: 'smug', hero: 'happy' }; S.look = { friend: [-0.3, 0] };
    const c = seg(S.lt, 0.5, 0.9);
    shot([P + lerp(0.5, 0.7, S.k), 2.6, lerp(4.5, 4.1, S.k)], [P + 0.6, 2.3, -1.0]);
    S.h += snow(S) + vault(S, 'BEST FRIEND', c > 0 ? 999 : 998, { side: 'right', top: 300, click: c > 0 ? Math.max(0, 1 - c * 2) : 0, sub: c > 0 ? '✅ LOCKED' : '' });
  },
  (S, W) => { // every one was his best friend's
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W; S.mood = { hero: 'shocked', friend: 'neutral' };
    shot([P + lerp(0.6, 0.9, S.k), 2.8, lerp(5.0, 4.6, S.k)], [P + 0.7, 2.35, -1.0]);
    S.h += snow(S) + files(S, seg(S.lt, 0.1, 1.4)) + vault(S, 'BEST FRIEND', 999, { side: 'right', top: 300 });
  },
  (S, W) => { // how many of yours do I have
    park(S, W); duo(S, W); const { C, lerp, shot } = W; C.hero.root.rotation.y = 0.6; C.hero.armR.sh.rotation.set(0, 0, 2.3); C.hero.armR.el.rotation.x = -0.4;
    S.mood = { hero: 'shocked', friend: 'neutral' }; S.look = { hero: [0.4, 0] };
    shot([P + lerp(-0.6, -0.8, S.k), 2.6, lerp(4.5, 4.1, S.k)], [P - 0.6, 2.3, -1.0]);
    S.h += snow(S) + vault(S, 'YOU', '?', { side: 'left', top: 300, col: '#ff7ae0', click: 0.5 + 0.5 * Math.sin(S.t * 8) });
  },
  (S, W) => { // zero: he never tells his own
    park(S, W); duo(S, W); const { C, lerp, shot } = W; C.friend.head.rotation.x = 0.35; S.mood = { friend: 'sad', hero: 'sad' };
    shot([P + lerp(0.4, 0.6, S.k), 2.5, lerp(4.6, 4.1, S.k)], [P + 0.7, 2.25, -1.0]);
    S.h += vig('rgba(90,60,255,.35)') + snow(S) + vault(S, 'YOU', 0, { side: 'left', top: 300, col: '#ff4a5a', sub: 'his secrets you hold' });
  },
  (S, W) => { // tell me one, I'll keep it
    park(S, W); duo(S, W); const { C, lerp, shot } = W; C.hero.root.rotation.y = 0.7; C.hero.armR.sh.rotation.set(-1.5, 0, 0.6); C.hero.armR.el.rotation.x = -0.1;
    S.mood = { hero: 'love', friend: 'nervous' }; S.look = { hero: [0.4, 0], friend: [-0.3, 0] };
    shot([P + lerp(0.1, -0.1, S.k), 2.7, lerp(4.4, 4.0, S.k)], [P, 2.3, -1.0]);
    S.h += snow(S) + vault(S, 'YOU', 0, { side: 'left', top: 300, col: '#ff7ae0', sub: 'slot open…' }) + W.chip('🔓 TRUST SLOT UNLOCKED', { left: 70, top: 90, col: '#3dff9a' });
  },
  (S, W) => { // the friend's secret
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W; C.friend.head.rotation.x = 0.3; C.hero.root.rotation.y = 0.7;
    S.mood = { friend: 'sad', hero: 'sad' }; S.look = { friend: [-0.2, 0.1] };
    const c = seg(S.lt, 1.2, 1.6);
    shot([P + lerp(0.7, 0.5, S.k), 2.4, lerp(4.3, 3.9, S.k)], [P + 0.7, 2.25, -1.0]);
    S.h += vig('rgba(90,60,255,.3)') + snow(S) + vault(S, 'YOU', c > 0 ? 1 : 0, { side: 'left', top: 300, col: c > 0 ? '#3dff9a' : '#ff7ae0', click: c > 0 ? Math.max(0, 1 - c * 2) : 0, sub: c > 0 ? '✅ LOCKED. FOREVER.' : '' });
  },
  (S, W) => { // christmas with us: home, door open, tree
    const { C, place, idle, only, homeState, lerp, shot, seg } = W; only('HOME'); homeState({ open: 1, sky: '#ffd0f0' }); W.XMAS.visible = true;
    const q = seg(S.lt, 0, 1.4);
    place(C.hero, H - 2.0 + q * 1.2, lerp(-4.6, -2.0, q), 0.3); place(C.friend, H - 0.8 + q * 1.3, lerp(-4.9, -2.3, q), -0.2);
    if (q < 1) { W.walk(C.hero, S.t, 1); W.walk(C.friend, S.t, 2); } else { idle(C.hero, S.t); idle(C.friend, S.t, 1); C.friend.armL.sh.rotation.set(0, 0, -2.5); C.friend.armR.sh.rotation.set(0, 0, 2.5); }
    S.mood = { hero: 'happy', friend: 'love' }; S.look = { hero: [0.35, 0] };
    shot([H + lerp(-0.6, -0.2, S.k), 2.9, lerp(5.4, 5.0, S.k)], [H - 0.6, 2.2, -2.6]);
    S.h += vig('rgba(255,200,0,.3)') + W.pop('🎄 +1 PLAYER JOINED CHRISTMAS', seg(S.lt, 0.5, 0.9), 'linear-gradient(90deg,#ff2bd6,#00a0ff)', 110);
  },
];
export function endScene(S, W) { const { C, place, idle, only, homeState } = W; only('HOME'); homeState({ open: 1, sky: '#ffd0f0' }); W.XMAS.visible = true; place(C.hero, 280 - 0.8, -2.0, 0.3); place(C.friend, 280 + 0.5, -2.3, -0.2); idle(C.hero, S.t); idle(C.friend, S.t, 1); W.pose(C.hero, S.t, { mood: 'happy' }); W.pose(C.friend, S.t, { mood: 'happy' }); W.shot([280 - 0.2, 2.8, 5.0], [280 - 0.2, 2.2, -2.6], 1.0, 0.02); }
