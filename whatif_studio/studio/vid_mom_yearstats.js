// What if your year had a stats screen? Gym visits: 2. Missed calls from Mom: 30 ("busy"). Hidden stat: nights Mom checked he got home safe: every single one. He calls back, all of them.
export const meta = {
  question: 'How many of <em>YOUR</em> mom\'s<br>calls did you miss? 📞',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:60px;right:auto;width:1100px;text-align:left"><div style="display:inline-block;white-space:nowrap;padding:14px 46px 22px;border-radius:40px 0 40px 0;background:linear-gradient(135deg,rgba(255,226,74,.97),rgba(255,120,60,.97));border:7px solid #fff;box-shadow:0 0 90px rgba(255,200,60,.8),12px 12px 0 #2a0a50"><div style="display:block;font:italic 62px Utopia;color:#2a0a50">what if your year had a</div><div style="display:block;font:bold 134px Utopia;line-height:.95;color:#fff;text-shadow:5px 5px 0 #2a0a50,0 0 30px #ff2bd6">STATS SCREEN?</div></div></div>`,
};
const H = 280, B = 0, P = 120;
const F = 'Utopia';
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const ease3 = q => 1 - Math.pow(1 - q, 3);
// year stats panel: rows [icon, label, value, colour]; hidden row locked / unlocked
const stats = (S, rows, { side = 'right', top = 70, load = -1, hidden = 'lock', p = 1, w = 700 } = {}) => p <= 0 ? '' : `<div style="position:absolute;zoom:1.2;${side}:60px;top:${top - 10}px;width:${w}px;padding:16px 26px 20px;border-radius:24px;white-space:nowrap;background:linear-gradient(160deg,rgba(255,200,40,.96),rgba(255,90,170,.96));border:6px solid #fff;box-shadow:0 0 ${60 + 20 * Math.sin(S.t * 6)}px #ffc828;opacity:${Math.min(1, p * 3)}"><div style="font:bold 38px ${F};letter-spacing:4px;color:#2a0a50">🏆 YEAR 2026 COMPLETE</div>${load >= 0 ? `<div style="margin:12px 0 4px;height:26px;border-radius:13px;background:rgba(40,10,80,.35);overflow:hidden"><div style="height:100%;width:${load * 100}%;background:linear-gradient(90deg,#fff,#3dff9a);box-shadow:0 0 20px #fff"></div></div>` : ''}${rows.map(([ic, tx, v, c]) => `<div style="display:flex;align-items:center;gap:16px;margin:10px 0;padding:8px 16px;border-radius:14px;background:rgba(40,10,80,.28)"><span style="font:42px Noto Color Emoji">${ic}</span><span style="font:bold 40px ${F};color:#fff">${tx}</span><b style="margin-left:auto;font:bold 54px ${F};color:${c || '#fff'};text-shadow:2px 2px 0 #2a0a50">${v}</b></div>`).join('')}${hidden === 'lock' ? `<div style="display:flex;align-items:center;gap:16px;margin:10px 0;padding:8px 16px;border-radius:14px;border:4px dashed #fff;opacity:${0.65 + 0.3 * Math.sin(S.t * 5)}"><span style="font:42px Noto Color Emoji">🔒</span><span style="font:bold 40px ${F};color:#fff">HIDDEN STAT</span><b style="margin-left:auto;font:bold 54px ${F};color:#fff">???</b></div>` : ''}</div>`;
const big = (S, { kick, val, sub = '', bg, top = 70, side = 'left' }) => `<div style="position:absolute;${side}:70px;top:${top}px;padding:12px 40px 18px;border-radius:28px;background:${bg};border:6px solid #fff;box-shadow:0 0 60px rgba(255,255,255,.5);white-space:nowrap"><div style="font:bold 34px ${F};letter-spacing:4px;color:#fff">${kick}</div><div style="font:bold 150px ${F};line-height:1;color:#fff;text-shadow:5px 5px 0 #2a0a50">${val}</div>${sub ? `<div style="font:italic 38px ${F};color:#fff">${sub}</div>` : ''}</div>`;
const sparks = (S, a = 1, set = ['✨', '💗', '⭐']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${120 + (i * 151) % 1700}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
const home = (S, W, open = 0, sky = '#ffc46b') => { W.only('HOME'); W.homeState({ open, sky }); };
const bed = (S, W, k = 1) => { W.only('BED'); W.bloom.strength = 0.15; if (k < 1) W.night(k); };
const phoneArm = c => { c.armR.sh.rotation.set(-0.3, 0, 2.75); c.armR.el.rotation.x = -2.1; };
const ROWS = [['🏋', 'Gym visits', 2, '#2a0a50'], ['📞', 'Missed calls: Mom', 30, '#c4002e']];
export const lines = [
  (S, W) => { // hook: bright golden year-end stats screen, hidden stat locked
    home(S, W); const { C, place, idle, lerp, shot } = W; place(C.hero, H - 0.2, -2.4, 0.3); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.3;
    S.mood = { hero: 'happy' }; S.look = { hero: [0.3, 0.05] };
    shot([H + lerp(0.2, 0.0, S.k), 2.9, lerp(5.0, 4.7, S.k)], [H + 0.7, 2.35, -2.4]);
    S.h += vig(`rgba(255,200,60,${0.25 + 0.08 * Math.sin(S.t * 6)})`) + sparks(S, 0.7, ['✨', '⭐', '🎉']) + stats(S, [['🏋', 'Gym visits', '?'], ['📞', 'Missed calls: Mom', '?']]);
  },
  (S, W) => { // loading his stats
    home(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H - 0.2, -2.4, 0.3); idle(C.hero, S.t, 1);
    C.hero.armR.sh.rotation.set(-1.3, 0, -0.4); C.hero.armR.el.rotation.x = -0.3;
    S.mood = { hero: 'smug' }; S.look = { hero: [0.35, 0] };
    shot([H + lerp(0.4, 0.2, S.k), 2.8, lerp(4.8, 4.5, S.k)], [H + 0.8, 2.35, -2.4]);
    S.h += stats(S, [], { load: seg(S.lt, 0.1, 1.6) });
  },
  (S, W) => { // hero: gym visits: two. wow, great year
    home(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H - 0.2, -2.4, 0.2); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(-1.3, 0, 0.2); C.hero.armL.el.rotation.x = -1.6; C.hero.armR.sh.rotation.set(-1.4, 0, -0.5);
    S.mood = { hero: 'smug' }; S.look = { hero: [0.1, 0] };
    shot([H + lerp(-0.4, -0.2, S.k), 2.7, lerp(4.0, 3.7, S.k)], [H - 0.2, 2.3, -2.4]);
    const v = Math.round(2 * ease3(seg(S.lt, 0.1, 0.8)));
    S.h += big(S, { kick: '🏋 GYM VISITS', val: v, sub: 'goal was 300 😅', bg: 'linear-gradient(135deg,#00b4ff,#7d3cff)', side: 'right' }) + W.chip('💪 "NEW YEAR, NEW ME"', { left: 70, top: 70, col: '#3dff9a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.2)};padding`);
  },
  (S, W) => { // missed calls from mom: thirty (counter races up, hero in bed on his phone ignoring it)
    bed(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, B + 0.6, -1.6, 0.15); idle(C.hero, S.t, 1); phoneArm(C.hero);
    S.mood = { hero: 'neutral' }; S.look = { hero: [0.3, 0] };
    shot([B + lerp(0.0, -0.3, S.k), 2.7, lerp(4.8, 4.4, S.k)], [B + 0.4, 2.3, -1.6]);
    const v = Math.round(30 * ease3(seg(S.lt, 0.1, 1.6)));
    S.h += vig(`rgba(255,60,90,${0.18 + 0.08 * Math.sin(S.t * 10)})`) + big(S, { kick: '📞 MISSED CALLS: MOM', val: v, bg: 'linear-gradient(135deg,#ff3d5a,#ff2bd6)', side: 'right' }) + W.chip('📲 MOM calling…  ❌ declined', { left: 70, top: 70, col: '#ff3d5a' }).replace('padding', `opacity:${0.6 + 0.4 * Math.sin(S.t * 9)};padding`);
  },
  (S, W) => { // hero: i kept telling her i was busy
    bed(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, B + 0.6, -1.6, 0.15); idle(C.hero, S.t, 1);
    C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armR.sh.rotation.set(0, 0, 0.5); C.hero.head.rotation.x = 0.15;
    S.mood = { hero: 'sad' }; S.look = { hero: [0, -0.2] };
    shot([B + lerp(0.5, 0.6, S.k), 2.6, lerp(4.0, 3.6, S.k)], [B + 0.6, 2.25, -1.6]);
    const msgs = ['busy, call later 🙏', 'in a meeting', 'busy rn', 'will call tonight ✌'];
    S.h += vig('rgba(120,80,255,.25)') + msgs.map((m, i) => W.bubble(m, 1080 + (i % 2) * 120, 90 + i * 130, seg(S.lt, 0.1 + i * 0.35, 0.4 + i * 0.35))).join('');
  },
  (S, W) => { // twist: hidden stat unlocks (night)
    bed(S, W, 0.55); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, B - 0.6, -1.8, -0.3); idle(C.hero, S.t, 1);
    S.mood = { hero: 'shocked' }; S.look = { hero: [0.3, 0.1] };
    shot([B + lerp(-0.3, -0.5, S.k), 2.7, lerp(4.8, 4.5, S.k)], [B + 0.3, 2.3, -1.9]);
    const u = seg(S.lt, 0.3, 1.0);
    S.h += vig('rgba(255,60,180,.32)') + stats(S, ROWS, { hidden: u < 0.5 ? 'lock' : 'none' }) + (u > 0 && u < 1 ? W.glitch() : '') + (u >= 0.5 ? W.pop('🔓 HIDDEN STAT UNLOCKED', seg(S.lt, 0.7, 1.1), 'linear-gradient(90deg,#ff2bd6,#ffb000)', 770) : '');
  },
  (S, W) => { // nights mom checked he got home safe: every single one (mom at the open door, night)
    home(S, W, 1, '#3a2a8a'); W.night(0.55); const { C, place, idle, lerp, shot, seg } = W; place(C.mom, H - 1.4, -3.3, 0.35); idle(C.mom, S.t, 2);
    C.mom.armL.sh.rotation.set(-1.2, 0, 0.3); C.mom.armR.sh.rotation.set(-1.2, 0, -0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.2;
    S.mood = { mom: 'love' }; S.look = { mom: [0.2, 0] };
    shot([H + lerp(-0.3, -0.6, S.k), 2.8, lerp(4.4, 4.0, S.k)], [H - 1.2, 2.4, -3.3]);
    const mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const grid = mon.map((m, i) => `<div style="padding:6px 0;border-radius:12px;text-align:center;font:bold 32px ${F};color:#2a0a50;background:${seg(S.lt, 0.2 + i * 0.12, 0.3 + i * 0.12) > 0 ? '#fff' : 'rgba(255,255,255,.25)'}">${m} ${seg(S.lt, 0.2 + i * 0.12, 0.3 + i * 0.12) > 0 ? '✓' : ''}</div>`).join('');
    const all = seg(S.lt, 1.8, 2.3);
    S.h += vig('rgba(255,120,220,.32)') + `<div style="position:absolute;zoom:1.2;right:60px;top:55px;width:700px;padding:16px 26px 20px;border-radius:24px;white-space:nowrap;background:linear-gradient(160deg,rgba(255,90,170,.96),rgba(125,60,255,.96));border:6px solid #fff;box-shadow:0 0 70px #ff7ae0"><div style="font:bold 30px ${F};letter-spacing:2px;color:#fff">💗 NIGHTS MOM WAITED UP FOR HIM</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px">${grid}</div><div style="margin-top:14px;font:bold 64px ${F};color:#ffe24a;opacity:${all};text-shadow:0 0 30px #ffe24a">EVERY SINGLE ONE</div></div>` + sparks(S, all);
  },
  (S, W) => { // hero: hello mom, i'm calling back. all of them
    home(S, W, 0); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H + 0.3, -2.0, 0.1); idle(C.hero, S.t, 1); phoneArm(C.hero);
    C.hero.armL.sh.rotation.set(0, 0, -2.3);
    S.mood = { hero: 'love' }; S.look = { hero: [0.2, 0] };
    shot([H + lerp(-0.2, 0.2, S.k), 2.8, lerp(4.6, 5.0, S.k)], [H + 0.3, 2.35, -2.0]);
    const v = Math.round(30 * ease3(seg(S.lt, 0.6, 2.2)));
    S.h += vig('rgba(255,210,0,.3)') + sparks(S) + big(S, { kick: '📞 CALLS RETURNED', val: `${v}/30`, bg: 'linear-gradient(135deg,#00c27a,#00b4ff)', side: 'right' }) + W.chip('📲 CALLING MOM ❤️', { left: 70, top: 70, col: '#3dff9a' });
  },
];
export function endScene(S, W) { home(S, W); W.place(W.C.mom, H - 0.2, -2.4, 0.2); W.idle(W.C.mom, S.t, 2); W.pose(W.C.mom, S.t, { mood: 'love' }); W.shot([H + 0.2, 2.9, 4.8], [H - 0.1, 2.3, -2.4], 1.0, 0.02); }
