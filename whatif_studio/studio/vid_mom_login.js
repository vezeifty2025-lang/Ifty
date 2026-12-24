// What if Mom had daily login rewards? She saved every reward for him.
import { mesh, glow } from './engine.js';
import { THREE, scene } from './world.js';
export const meta = {
  question: 'When did <em>YOU</em> last<br>call your mom? 💗',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:60px;right:auto;width:820px;text-align:left"><div style="padding:22px 44px 30px;border-radius:30px;background:linear-gradient(140deg,rgba(255,60,150,.95),rgba(120,30,255,.95));border:7px solid #ffe24a;box-shadow:0 0 90px rgba(255,90,200,.75),10px 10px 0 #2a0048"><div style="font:800 italic 56px 'Open Sans';color:#ffe24a">what if Mom had</div><div style="font:800 128px 'Open Sans';line-height:.92;color:#fff;letter-spacing:-2px;text-shadow:0 0 30px #ff7ae0,6px 6px 0 #2a0048">LOGIN<br>REWARDS?</div></div></div>`,
};
const H = 280, O = 200;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// login calendar: days array of [label, icon, state] state: ok | miss | gold | now
const cal = (S, days, { top = 96, left = 70, title = "💗 MOM'S DAILY LOGIN", p = 1 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;padding:20px 26px 24px;border-radius:30px;background:linear-gradient(160deg,rgba(40,8,80,.95),rgba(12,4,40,.95));border:6px solid #ff7ae0;box-shadow:0 0 70px #ff7ae099;opacity:${Math.min(1, p * 3)};transform:translateY(${(1 - Math.min(1, p * 3)) * 30}px)"><div style="font:900 36px 'Fira Sans';letter-spacing:4px;color:#ff9ae8;margin-bottom:12px">${title}</div><div style="display:flex;gap:14px">${days.map(([l, ic, st]) => `<div style="width:118px;height:150px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:${st === 'ok' ? '#1f9d5a' : st === 'miss' ? '#5a0b22' : st === 'gold' ? 'linear-gradient(160deg,#ffe24a,#ff8a1f)' : '#2a1a60'};border:4px solid ${st === 'ok' ? '#5dffa8' : st === 'miss' ? '#ff2b4a' : st === 'gold' ? '#fff' : '#7a6aff'};${st === 'gold' ? `box-shadow:0 0 ${30 + 20 * Math.sin(S.t * 6)}px #ffe24a;transform:scale(${1 + 0.05 * Math.sin(S.t * 6)})` : ''}"><div style="font:900 26px 'Fira Sans';color:${st === 'gold' ? '#3a0a00' : '#fff'}">${l}</div><div style="font:58px Noto Color Emoji">${st === 'miss' ? '❌' : ic}</div></div>`).join('')}</div></div>`;
const card = (txt, ic, p, { right = 90, top = 360, col = '#ffe24a' } = {}) => p <= 0 ? '' : `<div style="position:absolute;right:${right}px;top:${top}px;width:520px;padding:26px 30px;border-radius:30px;text-align:center;background:linear-gradient(160deg,rgba(255,80,170,.95),rgba(110,30,230,.95));border:6px solid ${col};box-shadow:0 0 80px ${col}aa;opacity:${Math.min(1, p * 3)};transform:perspective(900px) rotateY(${(1 - W_ease(p)) * 90}deg)"><div style="font:900 32px 'Fira Sans';letter-spacing:4px;color:${col}">REWARD CLAIMED</div><div style="font:120px Noto Color Emoji;line-height:1.2">${ic}</div><div style="font:900 50px 'Fira Sans';color:#fff">${txt}</div></div>`;
const W_ease = p => { p = Math.min(1, Math.max(0, p)); return 1 - Math.pow(1 - p, 3); };
const D7 = [['DAY 1', '🍪', 'ok'], ['DAY 2', '🍲', 'ok'], ['DAY 3', '🧣', 'ok'], ['DAY 4', '❤️', 'ok'], ['DAY 5', '🎁', 'ok'], ['DAY 365', '👑', 'gold']];
const apt = (S, W, k = 0.6) => { const { C, place, idle, only, night } = W; only('BED'); W.bloom.strength = 0.15; night(k); place(C.hero, 0.4, -1.0, 0.25); idle(C.hero, S.t); };
const call = C => { C.hero.armR.sh.rotation.set(-0.5, 0, 2.3); C.hero.armR.el.rotation.set(-1.6, 0, 0); C.hero.head.rotation.z = -0.1; };
const momHome = (S, W, k = 0.6) => { const { C, only, homeState, night } = W; only('HOME'); homeState({ open: 0, sky: '#2a2a7a' }); night(k); W.XMAS.visible = true; };
const hug = (S, W, x) => {
  const { C, place, idle } = W; place(C.mom, x + 0.67, -0.8, -0.8); place(C.hero, x - 0.67, -0.8, 0.8); idle(C.mom, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
};
const snow = (S, a = 1) => [...Array(14)].map((_, i) => { const q = (S.t * 0.25 + i / 14) % 1; return `<div style="position:absolute;left:${(i * 137) % 1900}px;top:${q * 1080 - 40}px;font:${30 + i % 3 * 14}px Noto Color Emoji;opacity:${0.7 * a}">❄️</div>`; }).join('');
export const lines = [
  (S, W) => { // hook: login calendar already on screen, day 365 glowing
    apt(S, W, 0.55); const { C, lerp, shot } = W; call(C); S.mood = { hero: 'nervous' };
    shot([lerp(-0.9, -1.1, S.k), 2.7, lerp(5.6, 5.2, S.k)], [-0.6, 2.25, -1.0]);
    S.h += vig('rgba(255,90,200,.32)') + cal(S, D7) + W.chip(`📞 LOG IN TO MOM? ${['▶', '▷'][Math.floor(S.t * 3) % 2]}`, { left: 70, top: 345, col: '#5dffa8' });
  },
  (S, W) => { // day one: calls mom, cookie
    apt(S, W, 0.85); const { C, lerp, shot, seg } = W; call(C); S.mood = { hero: 'happy' };
    shot([lerp(0.2, 0.5, S.k), 2.6, lerp(5.0, 4.6, S.k)], [0.6, 2.1, -1.0]);
    S.h += W.chip('📞 CALLING MOM… DAY 1', { left: 70, top: 96, col: '#5dffa8' }) + card('A COOKIE', '🍪', seg(S.lt, 0.6, 1.2));
  },
  (S, W) => { // hi mom, gotta go
    apt(S, W, 0.85); const { C, lerp, shot, seg } = W; call(C); C.hero.armL.sh.rotation.set(0, 0, -2.3 + 0.3 * Math.sin(S.t * 10)); S.mood = { hero: 'happy' };
    S.look = { hero: [0.3, 0] };
    shot([lerp(-0.4, -0.1, S.k), 2.55, lerp(4.4, 4.0, S.k)], [0.4, 2.15, -1.0]);
    S.h += W.chip(`⏱ CALL: 00:0${Math.min(9, Math.floor(seg(S.lt, 0, S.span) * 9))}`, { left: 70, top: 96, col: '#ff7ae0' }) + W.chip('✅ LOGIN COMPLETE', { right: 70, top: 96, col: '#5dffa8' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // day ten: scarf in the mail
    apt(S, W, 0.85); const { C, lerp, shot, seg, carry } = W; carry(C.hero, W.GIFT.hero); S.mood = { hero: 'love' };
    shot([lerp(0.9, 0.6, S.k), 2.6, lerp(5.0, 4.6, S.k)], [0.4, 2.0, -1.0]);
    S.h += vig('rgba(255,210,60,.25)') + W.chip('📦 DELIVERY FROM MOM', { left: 70, top: 96, col: '#ffe24a' }) + card('DAY 10: A SCARF', '🧣', seg(S.lt, 0.5, 1.1), { col: '#5dffa8' });
  },
  (S, W) => { // got busy: login missed
    const { C, place, idle, only, night, lerp, shot, seg } = W; only('OFF'); night(0.5);
    place(C.hero, O + 0.9, 0.7, -0.3); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-1.1, 0, 0.2); C.hero.armR.sh.rotation.set(-1.1, 0, -0.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6;
    C.hero.armL.el.rotation.z = Math.sin(S.t * 30) * 0.1; C.hero.armR.el.rotation.z = Math.cos(S.t * 30) * 0.1; S.mood = { hero: 'nervous' };
    shot([O + lerp(0.6, 0.9, S.k), 2.7, lerp(5.6, 5.2, S.k)], [O + 0.9, 2.3, 0.7]);
    const n = Math.floor(seg(S.lt, 0.2, S.span) * 6);
    const d = D7.slice(0, 5).map((x, i) => i < n ? [`DAY ${11 + i}`, '', 'miss'] : [`DAY ${11 + i}`, '⏳', 'now']);
    S.h += vig(`rgba(255,20,60,${0.25 + 0.1 * Math.sin(S.t * 10)})`) + cal(S, d, { title: '⚠️ LOGIN MISSED' });
  },
  (S, W) => { // wait, how long has it been?
    const { C, place, idle, only, night, lerp, shot, seg } = W; only('OFF'); night(0.45);
    place(C.hero, O + 0.9, 0.7, 0.2); idle(C.hero, S.t); call(C); C.hero.armR.sh.rotation.set(-1.1, 0, 0.6); C.hero.armR.el.rotation.set(-1.2, 0, 0); C.hero.head.rotation.x = 0.15;
    S.mood = { hero: 'shocked' };
    shot([O + lerp(0.4, 0.6, S.k), 2.6, lerp(4.8, 4.4, S.k)], [O + 0.9, 2.2, 0.7]);
    S.h += vig('rgba(120,60,255,.3)') + W.banner('LAST LOGIN: ??? DAYS AGO', seg(S.lt, 0.3, 0.6), '#ff2b4a').replace('style="', 'style="top:96px;');
  },
  (S, W) => { // 300 days, her box never closed
    momHome(S, W, 0.6); const { C, place, idle, lerp, shot, seg } = W;
    place(C.mom, H + 2.05, -2.95, 0, { seated: true }); idle(C.mom, S.t); C.mom.head.rotation.x = 0.25;
    C.mom.armL.sh.rotation.set(-0.5, 0, 0.2); C.mom.armR.sh.rotation.set(-0.5, 0, -0.2); S.mood = { mom: 'sad' };
    shot([H + lerp(0.6, 0.9, S.k), 2.6, lerp(2.2, 1.8, S.k)], [H + 2.2, 2.0, -2.95]);
    const d = Math.floor(lerp(12, 300, seg(S.lt, 0, S.span * 0.7)));
    S.h += vig('rgba(80,120,255,.32)') + snow(S, 0.6) + W.chip(`📅 DAYS OFFLINE: ${d}`, { left: 70, top: 96, col: '#ff2b4a' }) + W.chip('🎁 REWARD BOX: STILL OPEN', { left: 70, top: 640, col: '#ffe24a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
  (S, W) => { // twist: she saved every reward
    momHome(S, W, 0.85); const { C, place, idle, lerp, shot, seg } = W; W.PILE.visible = true;
    place(C.mom, H + 0.2, -0.9, 0.1); idle(C.mom, S.t); C.mom.armL.sh.rotation.set(0, 0, -1.6); C.mom.armR.sh.rotation.set(0, 0, 1.6); S.mood = { mom: 'love' };
    shot([H + lerp(0.6, 0.2, S.k), 2.8, lerp(5.5, 5.1, S.k)], [H + 0.2, 2.0, -1.2]);
    const n = Math.floor(lerp(1, 300, seg(S.lt, 0.2, S.span * 0.8)));
    S.h += vig('rgba(255,200,60,.32)') + W.chip(`🎁 SAVED FOR HIM: ${n}`, { left: 70, top: 96, col: '#ffe24a' }) + W.chip('💾 NEVER EXPIRES 💗', { right: 70, top: 640, col: '#ff7ae0' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // merry christmas mom, I'm home
    momHome(S, W, 0.9); const { lerp, shot, seg, homeState } = W; homeState({ open: 1, sky: '#2a2a7a' }); hug(S, W, H - 0.6); W.PILE.visible = true;
    S.mood = { mom: 'love', hero: 'love' };
    shot([H + lerp(-0.4, -0.6, S.k), 2.6, lerp(3.8, 4.4, S.k)], [H - 0.6, 2.15, -0.8]);
    S.h += vig('rgba(255,210,80,.3)') + snow(S, 0.5) + cal(S, [['DAY 365', '🤗', 'gold']], { title: '👑 LEGENDARY', p: seg(S.lt, 0.4, 0.8), left: 70, top: 96 });
  },
];
export function endScene(S, W) { momHome(S, W, 0.9); W.homeState({ open: 1, sky: '#2a2a7a' }); hug(S, W, 280 - 0.6); W.PILE.visible = true; W.pose(W.C.mom, S.t, { mood: 'love' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([280 - 0.4, 2.6, 4.8], [280 - 0.6, 2.0, -0.8], 1.0, 0.02); }
