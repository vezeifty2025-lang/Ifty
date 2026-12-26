// What if best friends got a Wrapped? 400 "on my way" texts from bed, 90 hours late. Top stat: showed up when it mattered, every single time.
export const meta = {
  question: 'What would <em>YOUR</em> friendship<br>Wrapped say? 🤝',
  send: 'Send this to your late best friend 😂',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:60px;right:auto;width:900px;text-align:left"><div style="display:inline-block;padding:10px 34px;border-radius:999px;background:#c6ff1a;font:bold 54px 'TeX Gyre Adventor';color:#2a0060;transform:rotate(-2deg);box-shadow:0 0 50px #c6ff1a">what if best friends got a</div><br><div style="display:inline-block;margin-top:14px;padding:6px 46px 22px;border-radius:36px;background:linear-gradient(120deg,#ff2bd6,#7d3cff 60%,#00d0ff);border:7px solid #c6ff1a;box-shadow:0 0 90px rgba(255,43,214,.7),12px 12px 0 #2a0060"><div style="font:bold 168px 'TeX Gyre Adventor';line-height:1;color:#fff;letter-spacing:-4px;text-shadow:5px 5px 0 #2a0060">WRAPPED?</div></div></div>`,
};
const P = 120, B = 0;
const F = "'TeX Gyre Adventor'";
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// wrapped story card (right side)
const card = (S, { kick = 'FRIENDSHIP WRAPPED 2026', big = '', sub = '', bg = 'linear-gradient(160deg,#7d3cff,#ff2bd6)', p = 1, lock = false, load = -1, top = 70, extra = '' } = {}) => p <= 0 ? '' : `<div style="position:absolute;right:70px;top:${top}px;width:600px;padding:22px 30px 26px;border-radius:32px;background:${bg};border:6px solid #c6ff1a;box-shadow:0 0 70px rgba(198,255,26,.55);opacity:${Math.min(1, p * 3)};transform:translateY(${(1 - Math.min(1, p * 3)) * 40}px) rotate(1.5deg);white-space:nowrap"><div style="font:bold 30px ${F};letter-spacing:3px;color:#c6ff1a">${kick}</div>${big ? `<div style="font:bold 150px ${F};line-height:1.05;color:#fff;letter-spacing:-4px;text-shadow:5px 5px 0 #2a0060">${big}</div>` : ''}${sub ? `<div style="font:bold 42px ${F};color:#fff">${sub}</div>` : ''}${lock ? `<div style="margin-top:14px;padding:12px 18px;border-radius:18px;background:rgba(20,0,50,.55);font:bold 44px ${F};color:#fff;opacity:${0.7 + 0.3 * Math.sin(S.t * 6)}">🔒 #1 TOP STAT: ???</div>` : ''}${load >= 0 ? `<div style="margin-top:16px;height:26px;border-radius:13px;background:rgba(20,0,50,.6);overflow:hidden"><div style="height:100%;width:${load * 100}%;background:#c6ff1a;box-shadow:0 0 20px #c6ff1a"></div></div>` : ''}${extra}</div>`;
const bubbles = (S, n) => [...Array(n)].map((_, i) => `<div style="position:absolute;left:${90 + (i % 2) * 60}px;top:${640 - i * 96}px;padding:12px 28px;border-radius:30px 30px 30px 6px;background:#fff;font:bold 40px ${F};color:#2a0060;box-shadow:0 6px 0 #7d3cff">on my way <span style="font-family:Noto Color Emoji">🏃</span></div>`).join('');
const park = (S, W, day = true) => { W.only('PARK'); W.parkMode(day); };
const bench = (W, k, x, ry = 0) => { W.place(W.C[k], P + x, -1.02, ry, { seated: true }); W.C[k].root.position.y = 0.1; };
const duo = (S, W) => { bench(W, 'hero', -0.7, 0.3); bench(W, 'friend', 0.7, -0.3); W.idle(W.C.hero, S.t); W.idle(W.C.friend, S.t, 1); };
const inBed = (S, W) => { W.only('BED'); W.bloom.strength = 0.15; W.BLANKET.sit.visible = true; const c = W.C.hero; W.place(c, B + 3.8, -4.75, 0); W.floorSit(c); c.root.position.y = 0.72; };
const sparks = (S, a = 1, set = ['✨', '💚', '⭐']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${120 + (i * 151) % 1700}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
const ease3 = q => 1 - Math.pow(1 - q, 3);
export const lines = [
  (S, W) => { // hook: wrapped card already on screen, top stat locked
    park(S, W); duo(S, W); const { C, lerp, shot } = W; W.FPHONE.visible = true;
    S.mood = { hero: 'nervous', friend: 'smug' }; S.look = { hero: [0.3, 0], friend: [-0.3, 0] };
    shot([P + lerp(-0.6, -0.8, S.k), 2.7, lerp(5.6, 5.2, S.k)], [P - 0.3, 2.3, -1.0]);
    S.h += card(S, { big: '2026', sub: 'you + your best friend', lock: true });
  },
  (S, W) => { // on my way texts: 400 (sent from bed)
    inBed(S, W); const { C, lerp, shot, seg } = W; C.hero.armR.sh.rotation.set(-1.3, 0, -0.2); C.hero.armR.el.rotation.x = -1.2; C.hero.armL.sh.rotation.set(-1.3, 0, 0.2); C.hero.armL.el.rotation.x = -1.2;
    S.mood = { hero: 'smug' }; S.look = { hero: [0, -0.2] };
    shot([B + lerp(2.6, 2.9, S.k), 2.9, lerp(0.0, -0.4, S.k)], [B + 3.8, 2.2, -4.4]);
    const q = seg(S.lt, 0.1, 1.5);
    S.h += bubbles(S, 1 + Math.floor(q * 5)) + card(S, { kick: '💬 "ON MY WAY" TEXTS', big: Math.round(400 * ease3(q)), sub: 'sent to your best friend', bg: 'linear-gradient(160deg,#00b4ff,#7d3cff)' });
  },
  (S, W) => { // friend: you were still in bed every time
    park(S, W); const { C, place, idle, lerp, shot } = W; place(C.friend, P + 0.3, -1.4, -0.15); idle(C.friend, S.t, 1);
    C.friend.armL.sh.rotation.set(0, 0, -2.3); C.friend.armR.sh.rotation.set(0, 0, 2.3); C.friend.armL.el.rotation.x = C.friend.armR.el.rotation.x = -0.4;
    S.mood = { friend: 'angry' }; S.look = { friend: [-0.1, 0] };
    shot([P + lerp(-0.4, -0.6, S.k), 2.6, lerp(4.9, 4.5, S.k)], [P - 0.1, 2.2, -1.4]);
    S.h += card(S, { kick: '📍 YOUR REAL LOCATION', big: 'BED', sub: '400 / 400 times', bg: 'linear-gradient(160deg,#ff3d5a,#ff2bd6)' });
  },
  (S, W) => { // hours late, total: ninety
    park(S, W); const { C, place, idle, lerp, shot, seg } = W; bench(W, 'friend', 0.0, 0); idle(C.friend, S.t, 1); W.cross(C.friend);
    S.mood = { friend: 'angry' };
    shot([P + lerp(0.6, 0.9, S.k), 2.5, lerp(4.4, 4.0, S.k)], [P + 0.6, 2.1, -1.0]);
    const q = seg(S.lt, 0.1, 1.5);
    S.h += vig(`rgba(255,60,80,${0.2 + 0.1 * Math.sin(S.t * 10)})`) + card(S, { kick: '⏰ HOURS LATE, TOTAL', big: Math.round(90 * ease3(q)), sub: 'top excuse: "traffic"', bg: 'linear-gradient(160deg,#ffb000,#ff3d5a)' });
  },
  (S, W) => { // hero: okay, that one is fair
    park(S, W); duo(S, W); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(-0.4, 0, 2.6); C.hero.armR.el.rotation.x = -1.8; C.hero.head.rotation.z = 0.12;
    S.mood = { hero: 'nervous', friend: 'smug' }; S.look = { hero: [0.25, 0], friend: [-0.3, 0] };
    shot([P + lerp(-0.7, -0.9, S.k), 2.6, lerp(4.4, 4.0, S.k)], [P - 0.6, 2.3, -1.0]);
    S.h += card(S, { kick: '😅 GUILTY', big: '100%', sub: 'no appeal', bg: 'linear-gradient(160deg,#7d3cff,#00b4ff)' });
  },
  (S, W) => { // twist: the top stat loads (evening)
    park(S, W, false); duo(S, W); const { C, lerp, shot, seg } = W; W.FPHONE.visible = true;
    S.mood = { hero: 'shocked', friend: 'shocked' }; S.look = { hero: [0.1, 0.1], friend: [-0.1, 0.1] };
    shot([P + lerp(0.0, 0.0, S.k), 2.7, lerp(5.2, 4.6, S.k)], [P, 2.3, -1.0]);
    const l = seg(S.lt, 0.2, 1.4);
    S.h += vig('rgba(198,255,26,.22)') + card(S, { kick: '#1 TOP STAT', sub: 'loading…', load: l, bg: 'linear-gradient(160deg,#2a0060,#7d3cff)' }) + (l > 0.85 ? W.glitch() : '');
  },
  (S, W) => { // showed up when it mattered: every single one
    park(S, W, false); duo(S, W); const { C, lerp, shot, seg } = W;
    C.hero.armR.sh.rotation.set(-1.2, 0, -0.9); C.hero.armR.el.rotation.x = -0.4; S.mood = { hero: 'love', friend: 'love' }; S.look = { hero: [0.35, 0], friend: [-0.35, 0] };
    shot([P + lerp(0.2, 0.0, S.k), 2.6, lerp(4.8, 4.3, S.k)], [P, 2.25, -1.0]);
    const rows = [['🏥', 'hospital night'], ['💔', 'the breakup'], ['🎓', 'graduation'], ['📦', 'moving day']];
    const ex = rows.map(([ic, tx], i) => { const o = seg(S.lt, 0.3 + i * 0.4, 0.6 + i * 0.4); return `<div style="display:flex;align-items:center;gap:14px;font:bold 38px ${F};color:#fff;margin:8px 0;opacity:${o}"><span style="font-family:Noto Color Emoji">${ic}</span>${tx}<b style="margin-left:auto;color:#c6ff1a">ON TIME ✓</b></div>`; }).join('');
    const all = seg(S.lt, 2.0, 2.4);
    S.h += vig('rgba(198,255,26,.25)') + card(S, { kick: '#1 TOP STAT: SHOWED UP WHEN IT MATTERED', extra: ex + `<div style="margin-top:10px;font:bold 60px ${F};color:#c6ff1a;opacity:${all};text-shadow:0 0 30px #c6ff1a">EVERY SINGLE ONE</div>`, bg: 'linear-gradient(160deg,#00b46a,#7d3cff)' }).replace('width:600px', 'width:760px') + sparks(S, all);
  },
  (S, W) => { // friend: late but always there, same again next year? (fist bump)
    park(S, W, false); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, P - 0.75, -1.4, 0.75); place(C.friend, P + 0.75, -1.4, -0.75); idle(C.hero, S.t); idle(C.friend, S.t, 1);
    const q = seg(S.lt, 0.4, 1.0);
    C.hero.armR.sh.rotation.set(-1.5 * q, 0, 0.3); C.friend.armL.sh.rotation.set(-1.5 * q, 0, -0.3);
    S.mood = { hero: 'happy', friend: 'happy' }; S.look = { hero: [0.35, 0], friend: [-0.35, 0] };
    shot([P + lerp(-0.2, 0.2, S.k), 2.8, lerp(5.0, 5.4, S.k)], [P, 2.3, -1.4]);
    const y = seg(S.lt, 1.6, 2.0);
    S.h += sparks(S, 1, ['🤝', '💚', '⭐']) + card(S, { kick: '🤝 RENEW FRIENDSHIP 2027?', extra: `<div style="display:flex;gap:20px;margin-top:16px"><div style="flex:1;text-align:center;padding:14px;border-radius:20px;background:#c6ff1a;font:bold 56px ${F};color:#2a0060;transform:scale(${1 - 0.1 * Math.sin(y * Math.PI)});box-shadow:0 0 ${20 + 40 * y}px #c6ff1a">YES ${y > 0.5 ? '✓' : ''}</div><div style="flex:1;text-align:center;padding:14px;border-radius:20px;background:rgba(20,0,50,.5);font:bold 56px ${F};color:#8a7ab8;text-decoration:line-through">NO</div></div>`, bg: 'linear-gradient(160deg,#ff2bd6,#7d3cff)' });
  },
];
export function endScene(S, W) { park(S, W); duo(S, W); W.pose(W.C.friend, S.t, { mood: 'happy' }); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.shot([P, 2.8, 5.0], [P, 2.2, -1.0], 1.0, 0.02); }
