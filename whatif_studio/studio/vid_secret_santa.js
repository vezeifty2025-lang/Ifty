// What if Secret Santa was a loot drop?
import { clay, mesh, rbox, glow } from './engine.js';
import { THREE, C as CAST } from './world.js';
export const meta = {
  question: 'Did <em>YOUR</em> Secret Santa<br>pick you on purpose? 💘',
  send: 'Send this to your best friend 🎁',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:0;right:0;text-align:center"><div style="font:700 92px 'Cardo';color:#ffe14a;letter-spacing:10px;text-shadow:0 0 30px #ff9a00,4px 4px 0 #5a2000">SECRET SANTA</div><br><div style="margin-top:6px;font:700 150px 'Cardo';color:#fff;background:linear-gradient(180deg,#ffb300,#ff5a00);border-radius:30px;padding:0 54px 16px;border:8px solid #fff3b0;box-shadow:0 0 0 8px #ff2bd6,0 0 110px rgba(255,180,0,.9);text-shadow:5px 5px 0 #7a2a00">LOOT DROP</div></div>`,
};
const H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// scarf on hero (own prop)
const SCARF = new THREE.Group(); CAST.hero.body.add(SCARF); SCARF.visible = false;
{ const a = clay('#ff2b6a', 0.45, { clearcoat: 0.6 }), b = clay('#fff3b0', 0.45);
  mesh(new THREE.TorusGeometry(0.3, 0.11, 14, 40), a, [0, 1.84, 0.02], SCARF, [1, 1, 0.85], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) mesh(rbox(0.22, 0.17, 0.08, 0.04), i % 2 ? b : a, [0.16, 1.66 - i * 0.17, 0.36], SCARF, [1, 1, 1], [0.1, 0, 0.08]);
  mesh(rbox(0.24, 0.05, 0.09, 0.02), glow('#ffe14a', 1.5), [0.16, 1.0, 0.37], SCARF); }
// glowing loot gift on the floor
const LOOT = new THREE.Group(); CAST.hero.root.parent.add(LOOT); LOOT.visible = false; const lootMat = glow('#ffb300', 0.6);
{ mesh(rbox(0.8, 0.7, 0.8, 0.06), clay('#ffd23f', 0.25, { clearcoat: 1, metalness: 0.3 }), [0, 0.35, 0], LOOT); mesh(rbox(0.84, 0.72, 0.18, 0.02), clay('#ff2bd6', 0.3), [0, 0.35, 0], LOOT); mesh(rbox(0.18, 0.72, 0.84, 0.02), clay('#ff2bd6', 0.3), [0, 0.35, 0], LOOT);
  mesh(new THREE.CylinderGeometry(0.28, 0.42, 6, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#ffcf3a', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }), [0, 3, 0], LOOT); }
const loot = (x, z, t, on = true) => { LOOT.visible = on; LOOT.position.set(x, 0, z); LOOT.rotation.y = t * 0.6; };
const reset = () => { SCARF.visible = false; LOOT.visible = false; };
// rarity card, right side
const RAR = { common: ['#a8a8c0', 'COMMON'], rare: ['#2b9dff', 'RARE'], legendary: ['#ffb300', 'LEGENDARY'], unknown: ['#ff2bd6', '???'] };
function card(S, r, icon, name, p = 1, { right = 70, top = 150 } = {}) {
  if (p <= 0) return ''; const [col, lab] = RAR[r]; const e = 1 - (1 - Math.min(1, p)) ** 3; const gl = r === 'legendary' ? 60 + 30 * Math.sin(S.t * 8) : 40;
  return `<div style="position:absolute;right:${right}px;top:${top}px;width:440px;padding:22px 24px 26px;border-radius:30px;text-align:center;opacity:${Math.min(1, p * 2)};transform:scale(${0.6 + 0.4 * e}) rotateY(${(1 - e) * 90}deg);background:linear-gradient(170deg,${col}55,rgba(14,8,40,.94) 55%);border:7px solid ${col};box-shadow:0 0 ${gl}px ${col}">
  <div style="font:900 40px 'Fira Sans';letter-spacing:6px;color:${col}">${'★'.repeat(r === 'common' ? 1 : r === 'rare' ? 3 : 5)}</div>
  <div style="font:150px Noto Color Emoji;line-height:1.25;filter:drop-shadow(0 0 24px ${col})">${icon}</div>
  <div style="font:900 50px 'Fira Sans';color:${col};letter-spacing:4px">${lab}</div><div style="font:800 40px 'Fira Sans';color:#fff;margin-top:6px">${name}</div></div>`;
}
const home = (W, k = 0.7) => { W.only('HOME'); W.homeState({ open: 0, sky: '#1a1060' }); W.XMAS.visible = true; W.night(k); reset(); };
const duo = (S, W) => { const { C, place, idle } = W; place(C.hero, H - 0.2, -1.6, 0.35); idle(C.hero, S.t); place(C.friend, H + 1.5, -1.9, -0.35); idle(C.friend, S.t, 2); };
export const lines = [
  (S, W) => { // hook: legendary drop already beaming, both staring
    home(W, 0.6); duo(S, W); const { C, lerp, shot } = W; loot(H + 0.5, -1.3, S.t);
    S.mood = { hero: 'shocked', friend: 'shocked' }; S.look = { hero: [0.1, -0.3], friend: [-0.2, -0.3] };
    shot([H + lerp(0.4, 0.6, S.k), 2.6, lerp(5.6, 5.0, S.k)], [H + 0.6, 1.9, -1.4]);
    S.h += vig(`rgba(255,170,0,${0.25 + 0.1 * Math.sin(S.t * 8)})`) + card(S, 'unknown', '🎁', 'DROP 3 / 3', 1, { right: 60, top: 140 });
  },
  (S, W) => { // common socks again
    home(W); duo(S, W); const { C, lerp, shot, seg, SOCKS } = W; SOCKS.visible = true;
    C.hero.armL.sh.rotation.set(-1.2, 0, -0.1); C.hero.armR.sh.rotation.set(-1.2, 0, 0.1); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.7;
    S.mood = { hero: 'sad', friend: 'happy' }; S.look = { friend: [-0.3, 0] };
    shot([H + lerp(-0.4, -0.2, S.k), 2.5, lerp(4.2, 3.8, S.k)], [H - 0.1, 2.0, -1.6]);
    S.h += card(S, 'common', '🧦', 'Socks (again)', seg(S.lt, 0.05, 0.5)) + W.chip('🧦 OWNED: 37', { left: 70, top: 660, col: '#a8a8c0' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
  (S, W) => { // friend: rare mug
    home(W); duo(S, W); const { C, lerp, shot, seg } = W;
    C.friend.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14; C.friend.armL.sh.rotation.set(0, 0, -2.6); C.friend.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { friend: 'happy', hero: 'sad' }; S.look = { hero: [0.4, 0] };
    shot([H + lerp(1.7, 1.9, S.k), 2.5, lerp(4.6, 4.2, S.k)], [H + 2.0, 2.0, -1.9]);
    S.h += card(S, 'rare', '☕', 'Neon Mug', seg(S.lt, 0.05, 0.5), { right: 60, top: 150 });
  },
  (S, W) => { // one gift left, no name
    home(W, 0.55); const { C, place, idle, lerp, shot, seg, carry, GIFT } = W; place(C.hero, H + 0.3, -1.6, 0.1); idle(C.hero, S.t); carry(C.hero, GIFT.hero);
    S.mood = { hero: 'nervous' }; S.look = { hero: [0, -0.2] };
    shot([H + lerp(0.6, 0.4, S.k), 2.4, lerp(4.0, 3.6, S.k)], [H + 0.3, 1.9, -1.6]);
    S.h += vig('rgba(255,43,214,.25)') + card(S, 'unknown', '❓', 'From: ???', seg(S.lt, 0.1, 0.5)) + W.chip('🏷️ NAME TAG: EMPTY', { left: 70, top: 660, col: '#ff2bd6' });
  },
  (S, W) => { // legendary reveal: scarf
    home(W, 0.55); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H + 0.3, -1.6, 0.1); idle(C.hero, S.t);
    const p = seg(S.lt, 0.3, 0.9); SCARF.visible = p > 0.3; loot(H + 0.3, -0.5, S.t, p < 0.3);
    C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5);
    S.mood = { hero: 'shocked' };
    shot([H + lerp(0.5, 0.4, S.k), 2.5, lerp(4.4, 3.8, S.k)], [H + 0.3, 2.1, -1.6]);
    const rays = `<div style="position:absolute;left:${960 - 700}px;top:${540 - 700}px;width:1400px;height:1400px;border-radius:50%;opacity:${0.5 * p};background:repeating-conic-gradient(from ${S.t * 30}deg,rgba(255,200,0,.35) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 65%)"></div>`;
    S.h += rays + card(S, 'legendary', '🧣', 'Hand-knitted scarf', p);
  },
  (S, W) => { // who knits a scarf for Secret Santa?
    home(W, 0.6); duo(S, W); SCARF.visible = true; const { C, lerp, shot } = W;
    C.hero.armL.sh.rotation.set(-0.3, 0, -1.3); C.hero.armR.sh.rotation.set(-0.3, 0, 1.3); C.hero.armL.el.rotation.z = -0.5; C.hero.armR.el.rotation.z = 0.5;
    S.mood = { hero: 'shocked', friend: 'smug' }; S.look = { hero: [0.3, 0], friend: [-0.4, 0] };
    shot([H + lerp(0.3, 0.5, S.k), 2.45, lerp(4.4, 4.0, S.k)], [H + 0.6, 2.05, -1.7]);
    S.h += card(S, 'legendary', '🧣', 'Hand-knitted scarf', 1, { right: 60, top: 120 });
  },
  (S, W) => { // twist: she did, on purpose
    home(W, 0.65); const { C, place, idle, lerp, shot, seg, heartMeter } = W;
    place(C.girl, H - 1.6, -2.6, 0.45); idle(C.girl, S.t, 3); C.girl.armL.sh.rotation.set(-0.9, 0, 0.35); C.girl.armR.sh.rotation.set(-0.9, 0, -0.35); C.girl.armL.el.rotation.x = C.girl.armR.el.rotation.x = -1.2;
    S.mood = { girl: 'love' }; S.look = { girl: [0.3, -0.05] };
    shot([H + lerp(-0.7, -1.0, S.k), 2.4, lerp(2.2, 1.8, S.k)], [H - 1.6, 2.0, -2.6]);
    const a = seg(S.lt, 0.6, 1.0), b = seg(S.lt, 1.6, 2.0), c = seg(S.lt, 2.6, 3.0);
    S.h += vig('rgba(255,60,160,.3)') + W.chip('🧶 CRAFT TIME: 3 WEEKS', { left: 70, top: 120, col: '#ff4fa0' }).replace('padding', `opacity:${a};padding`) +
      W.chip('🎲 RANDOM? ✖', { right: 70, top: 120, col: '#a8a8c0' }).replace('padding', `opacity:${b};padding`) + W.chip('💘 ON PURPOSE ✔', { right: 70, top: 220, col: '#ff2b6a' }).replace('padding', `opacity:${c};padding`);
  },
  (S, W) => { // friend: that was never random
    home(W, 0.65); duo(S, W); SCARF.visible = true; const { C, lerp, shot, seg } = W;
    C.friend.armR.sh.rotation.set(-0.4, 0, 1.2); C.friend.armR.el.rotation.z = 0.8;
    S.mood = { friend: 'smug', hero: 'love' }; S.look = { hero: [0.3, 0], friend: [-0.4, 0] };
    shot([H + lerp(0.9, 0.7, S.k), 2.45, lerp(3.8, 3.4, S.k)], [H + 0.7, 2.1, -1.75]);
    S.h += W.banner('💘 QUEST UNLOCKED', seg(S.lt, 0.6, 0.9), '#ff2b6a').replace('style="', 'style="top:96px;');
  },
];
export function endScene(S, W) {
  home(W, 0.75); SCARF.visible = true; const { C, place, idle } = W;
  place(C.hero, H - 0.5, -2.0, 0.6); place(C.girl, H + 0.75, -2.1, -0.6); idle(C.hero, S.t); idle(C.girl, S.t, 1);
  W.pose(C.hero, S.t, { mood: 'love' }); W.pose(C.girl, S.t, { mood: 'love' }); W.shot([H + 0.1, 2.5, 3.2], [H + 0.1, 2.0, -2.0], 1.0, 0.02);
}
