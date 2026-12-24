// What if chores had a battle pass? Dad claimed the reward himself.
import { mesh, glow, clay, rbox } from './engine.js';
import { THREE, scene, C as CAST } from './world.js';
export const meta = {
  question: 'Does <em>YOUR</em> dad<br>do this too? 🎮',
  send: 'Send this to your dad 🎮',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:140px;left:60px;right:auto;width:900px;text-align:left"><div style="display:inline-block;padding:16px 44px 26px;border-radius:14px;background:linear-gradient(90deg,rgba(0,40,120,.95),rgba(0,170,255,.95));border-left:22px solid #ffd400;box-shadow:0 0 80px rgba(0,190,255,.8),-12px 12px 0 #001640"><div style="font:900 60px 'Roboto';color:#ffd400;letter-spacing:6px">WHAT IF CHORES HAD A</div><div style="font:900 150px 'Roboto';line-height:.9;color:#fff;letter-spacing:-3px;text-shadow:0 0 30px #00e0ff,6px 6px 0 #001640">BATTLE PASS?</div></div></div>`,
};
const H = 280, K = 40, P = 120;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// game controller in dad's hands
const PAD = new THREE.Group(); CAST.dad.body.add(PAD); PAD.position.set(0, 1.05, 0.75); PAD.visible = false;
mesh(rbox(0.62, 0.16, 0.32, 0.07), clay('#1a1440', 0.3), [0, 0, 0], PAD); for (const x of [-0.26, 0.26]) mesh(rbox(0.2, 0.16, 0.36, 0.08), clay('#1a1440', 0.3), [x, -0.02, 0.06], PAD);
mesh(rbox(0.5, 0.02, 0.04, 0.01), glow('#00f0ff', 2.5), [0, 0.09, -0.12], PAD); [['#ff2b5e', 0.16, 0.03], ['#ffe14a', 0.22, -0.03], ['#3dff9a', 0.1, -0.03]].forEach(([c, x, z]) => mesh(new THREE.SphereGeometry(0.03, 10, 8), glow(c, 2), [x, 0.09, z], PAD));
// open console box on the floor + TV glow on the wall
const BOX = new THREE.Group(); scene.add(BOX); BOX.visible = false;
{ const c1 = clay('#00a2ff', 0.4), c2 = clay('#ffd400', 0.35);
  mesh(rbox(0.9, 0.05, 0.7, 0.02), c1, [0, 0.03, 0], BOX); for (const [x, z, w, d] of [[0, 0.35, 0.9, 0.05], [0, -0.35, 0.9, 0.05], [0.45, 0, 0.05, 0.7], [-0.45, 0, 0.05, 0.7]]) mesh(rbox(w, 0.55, d, 0.02), c1, [x, 0.3, z], BOX);
  for (const s of [-1, 1]) mesh(rbox(0.9, 0.04, 0.35, 0.02), c2, [0, 0.62, s * 0.52], BOX, [1, 1, 1], [s * 0.9, 0, 0]);
  mesh(rbox(0.6, 0.02, 0.4, 0.01), glow('#00f0ff', 1.6), [0, 0.5, 0], BOX); }
const TV = new THREE.Group(); scene.add(TV); TV.visible = false;
mesh(rbox(3.2, 1.9, 0.1, 0.05), clay('#0b0b1a', 0.3), [0, 0, 0], TV); const tvs = mesh(rbox(3.0, 1.7, 0.02, 0.02), glow('#ff2bd6', 1.6), [0, 0, 0.06], TV);
const tvL = new THREE.PointLight('#ff4fd8', 10, 8, 1.6); tvL.position.set(0, 0, 1.2); TV.add(tvL);
const hideOwn = () => { PAD.visible = BOX.visible = TV.visible = false; };
// battle pass track: tier 0-100 with rewards
const pass = (S, tier, { top = 60, premiumOpen = false, claimed = false, p = 1 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:60px;right:60px;top:${top}px;padding:10px 24px 12px;border-radius:24px;background:linear-gradient(160deg,rgba(0,20,70,.94),rgba(30,0,70,.94));border:6px solid #00d0ff;box-shadow:0 0 60px #00d0ff88;opacity:${Math.min(1, p * 3)}"><div style="display:flex;justify-content:space-between;font:900 38px 'Fira Sans',Noto Color Emoji;color:#fff"><span style="color:#00e0ff;letter-spacing:4px">🏠 CHORE BATTLE PASS</span><span>TIER <b style="color:#ffd400;font-size:52px">${Math.round(tier)}</b> / 100</span></div><div style="position:relative;height:30px;margin-top:8px;border-radius:20px;background:rgba(255,255,255,.12);overflow:hidden"><i style="position:absolute;left:0;top:0;bottom:0;width:${tier}%;background:linear-gradient(90deg,#00e0ff,#ffd400);box-shadow:0 0 30px #ffd400"></i></div><div style="display:flex;justify-content:space-between;margin-top:6px;font:900 26px 'Fira Sans',Noto Color Emoji;color:#fff">${[[0, '🧦', 'FREE'], [30, '🍕', ''], [60, '🧢', ''], [100, claimed ? '📦' : premiumOpen ? '🎮' : '🔒🎮', 'PREMIUM']].map(([t, ic, lb]) => `<span style="text-align:center;${t === 100 ? `padding:4px 16px;border-radius:16px;background:${claimed ? '#5a0b22' : '#ffd400'};color:#2a0030;box-shadow:0 0 ${20 + 14 * Math.sin(S.t * 6)}px #ffd400` : ''}"><span style="font-size:40px">${ic}</span><br>${lb || 'TIER ' + t}</span>`).join('')}</div></div>`;
const xp = (S, txt, n = 5) => [...Array(n)].map((_, i) => { const q = (S.t * 0.7 + i / n) % 1; return `<div style="position:absolute;left:${560 + i * 170}px;top:${760 - q * 330}px;font:900 50px 'Fira Sans';color:#ffd400;text-shadow:0 0 20px #ff8a00;opacity:${1 - q}">${txt}</div>`; }).join('');
const home = (S, W, k = 0.9) => { hideOwn(); const { only, homeState, night } = W; only('HOME'); homeState({ open: 0, sky: '#ffb36b' }); night(k); };
const sofaDad = (S, W) => { const { C, place, idle } = W; place(C.dad, H + 2.05, -2.95, 0, { seated: true }); idle(C.dad, S.t, 2); PAD.visible = true; C.dad.armL.sh.rotation.set(-1.0, 0, 0.25); C.dad.armR.sh.rotation.set(-1.0, 0, -0.25); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -0.85 + Math.sin(S.t * 22) * 0.06; TV.visible = true; TV.position.set(H + 2.3, 2.2, 3.6); TV.rotation.y = Math.PI; tvs.material.emissive.set(['#ff2bd6', '#00e0ff', '#ffd400'][Math.floor(S.t * 3) % 3]); };
export const lines = [
  (S, W) => { // hook: pass already on screen, premium console glowing
    home(S, W); const { C, place, idle, lerp, shot } = W;
    place(C.hero, H + 0.4, -2.0, 0.1); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 6)) * 0.1;
    S.mood = { hero: 'happy' };
    shot([H + lerp(-0.6, -0.8, S.k), 2.9, lerp(5.6, 5.2, S.k)], [H - 0.7, 2.6, -2.0]);
    S.h += vig('rgba(0,200,255,.3)') + pass(S, 2);
  },
  (S, W) => { // dad: free tier socks, premium console
    home(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.dad, H + 0.9, -2.0, -0.35); idle(C.dad, S.t, 1); C.dad.armR.sh.rotation.set(0, 0, 2.2 + 0.2 * Math.sin(S.t * 6)); C.dad.armL.sh.rotation.set(-0.4, 0, -0.5);
    place(C.hero, H - 0.9, -1.9, 0.45); idle(C.hero, S.t); S.mood = { dad: 'smug', hero: 'shocked' }; S.look = { hero: [0.35, 0] };
    shot([H + lerp(0.2, 0.0, S.k), 2.9, lerp(5.6, 5.2, S.k)], [H + 0.0, 2.5, -2.0]);
    S.h += pass(S, 2, { premiumOpen: true }) + W.chip('🧦 FREE: SOCKS', { left: 70, top: 640, col: '#8f9dff' }).replace('padding', `opacity:${seg(S.lt, 0.2, 0.5)};padding`) + W.chip('🎮 PREMIUM: CONSOLE', { right: 70, top: 640, col: '#ffd400' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // dishes done, tier ten
    hideOwn(); const { C, place, idle, only, lerp, shot, seg } = W; only('KIT'); W.bloom.strength = 0.2;
    place(C.hero, K - 0.3, -1.6, 0.2); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14;
    S.mood = { hero: 'happy' };
    shot([K + lerp(0.1, -0.2, S.k), 2.9, lerp(5.2, 4.9, S.k)], [K - 0.3, 2.55, -1.6]);
    S.h += pass(S, lerp(2, 10, seg(S.lt, 0.3, 1.2))) + xp(S, '+XP') + W.chip('🍽️ DISHES ✔', { left: 70, top: 640, col: '#3dff9a' });
  },
  (S, W) => { // trash 30, laundry 60
    home(S, W, 0.85); const { C, place, walk, lerp, shot, seg } = W; const k = seg(S.lt, 0, S.span);
    place(C.hero, H + lerp(-2.4, 2.4, k), -1.6, Math.PI / 2); walk(C.hero, S.t, 12); C.hero.armL.sh.rotation.set(-0.6, 0, -0.2); C.hero.armR.sh.rotation.set(-0.6, 0, 0.2);
    S.mood = { hero: 'happy' };
    shot([H + lerp(-1.6, 1.6, k), 2.9, 5.4], [H + lerp(-2.0, 2.0, k), 2.55, -1.6]);
    S.h += pass(S, k < 0.5 ? lerp(10, 30, k * 2) : lerp(30, 60, k * 2 - 1)) + xp(S, '+XP', 4) + W.chip('🗑️ TRASH ✔', { left: 70, top: 640, col: '#3dff9a' }) + W.chip('🧺 LAUNDRY ✔', { right: 70, top: 640, col: '#3dff9a' }).replace('padding', `opacity:${seg(k, 0.5, 0.6)};padding`);
  },
  (S, W) => { // washed the car, tier 100
    hideOwn(); const { C, place, idle, only, parkMode, lerp, shot, seg } = W; only('PARK'); parkMode(true); W.bloom.strength = 0.5;
    place(C.hero, P, 0.4, 0.1); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 9)) * 0.16;
    S.mood = { hero: 'happy' };
    shot([P + lerp(0.6, 0.2, S.k), 3.0, lerp(6.8, 6.3, S.k)], [P, 2.6, 0.4]);
    const p = seg(S.lt, 0.3, 1.3);
    S.h += pass(S, lerp(60, 100, p)) + xp(S, '+XP', 6) + W.chip('🚗 CAR WASHED ✔', { left: 70, top: 640, col: '#3dff9a' }) + (p >= 1 ? W.banner('🏆 TIER 100 REACHED!', seg(S.lt, 1.3, 1.6), '#ffd400').replace('style="', 'style="top:280px;') : '');
  },
  (S, W) => { // reward unlocked, box is open
    home(S, W, 0.85); const { C, place, idle, lerp, shot, seg } = W; BOX.visible = true; BOX.position.set(H + 0.9, 0, -2.3);
    place(C.hero, H - 0.6, -1.6, 0.5); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.3, 0, -1.2); C.hero.armR.sh.rotation.set(-0.3, 0, 1.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5;
    S.mood = { hero: 'shocked' }; S.look = { hero: [0.4, -0.25] };
    shot([H + lerp(0.4, 0.1, S.k), 2.9, lerp(5.4, 5.0, S.k)], [H + 0.1, 2.3, -1.5]);
    S.h += vig(`rgba(255,40,80,${0.2 + 0.1 * Math.sin(S.t * 10)})`) + pass(S, 100, { claimed: seg(S.lt, 0.9, 1.0) >= 1, premiumOpen: true }) + W.chip('📦 BOX: EMPTY', { left: 70, top: 640, col: '#ff2b4a' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // twist: dad playing all week
    home(S, W, 0.55); sofaDad(S, W); const { lerp, shot, seg } = W; S.mood = { dad: 'smug' };
    shot([H + lerp(0.8, 1.1, S.k), 2.6, lerp(2.2, 1.8, S.k)], [H + 2.2, 2.0, -2.95]);
    const h = Math.floor(lerp(1, 41, seg(S.lt, 0.2, S.span)));
    S.h += vig('rgba(255,43,214,.32)') + W.chip(`🎮 DAD PLAYTIME: ${h} HOURS`, { left: 70, top: 96, col: '#ff2bd6' }) + W.chip('🏆 LEVEL 99', { right: 70, top: 96, col: '#ffd400' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
  (S, W) => { // son, you are carrying this family
    home(S, W, 0.6); sofaDad(S, W); const { C, place, idle, lerp, shot, seg, cross } = W;
    C.dad.armR.sh.rotation.set(0, 0, 2.0); C.dad.armR.el.rotation.x = -0.3;
    place(C.hero, H + 0.4, -1.6, 0.6); idle(C.hero, S.t); cross(C.hero); S.mood = { dad: 'happy', hero: 'angry' }; S.look = { hero: [0.4, 0] };
    shot([H + lerp(0.6, 0.9, S.k), 2.6, lerp(3.6, 3.2, S.k)], [H + 1.3, 2.0, -2.3]);
    S.h += vig('rgba(0,200,255,.28)') + W.chip('🏅 MVP: SON', { left: 70, top: 96, col: '#ffd400' }).replace('padding', `opacity:${seg(S.lt, 0.4, 0.7)};padding`) + W.chip('💤 DAD: AFK FROM CHORES', { right: 70, top: 96, col: '#ff2b4a' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
];
export function endScene(S, W) { home(S, W, 0.6); sofaDad(S, W); const { C, place, idle, cross } = W; place(C.hero, 280 + 0.4, -1.6, 0.6); idle(C.hero, S.t); cross(C.hero); W.pose(C.dad, S.t, { mood: 'happy' }); W.pose(C.hero, S.t, { mood: 'angry' }); W.shot([280 + 0.9, 2.6, 4.0], [280 + 1.3, 2.0, -2.3], 1.0, 0.02); }
