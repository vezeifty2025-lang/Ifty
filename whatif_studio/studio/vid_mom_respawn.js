// What if life had respawn points? Mom set his.
import { mesh, glow } from './engine.js';
import { THREE, scene } from './world.js';
export const meta = {
  question: 'Where is <em>YOUR</em><br>spawn point? 🏠',
  send: 'Send this to your mom 🏠',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:auto;right:50px;width:780px;text-align:left"><div style="padding:20px 46px 34px;border-radius:26px;background:linear-gradient(135deg,rgba(0,60,90,.94),rgba(40,0,80,.94));border:7px solid #3dfff0;box-shadow:0 0 80px rgba(61,255,240,.65)"><div style="font:700 italic 58px 'Lora';color:#9ffcff">what if life had a</div><div style="font:700 124px 'Lora';line-height:.95;color:#fff;text-shadow:0 0 34px #3dfff0,6px 6px 0 #001a40">RESPAWN<br><span style="color:#ffd23f">POINT?</span></div></div></div>`,
};
const K = 40, H = 280, O = 200;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// glowing spawn beam in Mom's kitchen
const BEAM = new THREE.Group(); scene.add(BEAM); BEAM.visible = false;
{ const add = (geo, mat, pos, rot) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (rot) m.rotation.set(...rot); BEAM.add(m); return m; };
  add(new THREE.TorusGeometry(0.75, 0.06, 12, 48), glow('#3dfff0', 2.5), [0, 0.05, 0], [-Math.PI / 2, 0, 0]);
  add(new THREE.TorusGeometry(0.5, 0.04, 12, 48), glow('#ffd23f', 2.2), [0, 0.06, 0], [-Math.PI / 2, 0, 0]);
  add(new THREE.CylinderGeometry(0.72, 0.72, 4.2, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#3dfff0', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }), [0, 2.1, 0]); }
const beam = (x, z, t, a = 1) => { BEAM.visible = true; BEAM.position.set(x, 0, z); BEAM.rotation.y = t * 1.5; BEAM.children[2].material.opacity = 0.025 + 0.02 * a + 0.01 * Math.sin(t * 9); };
const gameOver = (S, p, sub = 'RESPAWNING…', ring = 0) => p <= 0 ? '' : `<div style="position:absolute;left:50%;top:120px;transform:translateX(-50%) scale(${0.8 + Math.min(1, p * 3) * 0.2});opacity:${Math.min(1, p * 3)};text-align:center"><div style="font:900 150px 'Fira Sans';color:#ff2b4a;letter-spacing:6px;text-shadow:0 0 50px #ff2b4a,6px 6px 0 #3a0010">GAME OVER</div><div style="display:inline-flex;align-items:center;gap:20px;margin-top:6px;padding:10px 34px;border-radius:40px;background:rgba(10,10,40,.88);border:5px solid #3dfff0;font:800 52px 'Fira Sans';color:#3dfff0"><span style="display:inline-block;width:54px;height:54px;border-radius:50%;background:conic-gradient(#3dfff0 ${ring * 360}deg,rgba(255,255,255,.15) 0)"></span>${sub}</div></div>`;
const lives = (txt = '❤️ x 3', col = '#ff3d6a') => `<div style="position:absolute;right:70px;top:96px;padding:12px 30px;border-radius:22px;background:rgba(16,8,40,.9);border:5px solid ${col};font:900 54px 'Fira Sans',Noto Color Emoji;color:#fff;box-shadow:0 0 40px ${col}88">${txt}</div>`;
const spawnChip = (W, txt = '📍 SPAWN: ???', col = '#3dfff0', top = 640) => W.chip(txt, { left: 70, top, col });
const kitchen = (S, W) => { BEAM.visible = false; const { C, place, idle, only } = W; only('KIT'); W.bloom.strength = 0.2; W.FEAST.visible = true; place(C.mom, K + 1.2, -1.9, -0.5); idle(C.mom, S.t, 2); W.POT.visible = true; };
const apt = (S, W, k = 0.5) => { BEAM.visible = false; const { C, place, idle, only, night, suitcase } = W; only('BED'); W.bloom.strength = 0.15; night(k); place(C.hero, 0.4, -1.0, 0.25); idle(C.hero, S.t); suitcase(-1.1, -1.3, 0.4); };
const slump = C => { C.hero.head.rotation.x = 0.45; C.hero.body.rotation.x = 0.18; C.hero.armL.sh.rotation.set(0.1, 0, 0.15); C.hero.armR.sh.rotation.set(0.1, 0, -0.15); };
const smoke = (S) => [...Array(7)].map((_, i) => { const q = (S.t * 0.6 + i / 7) % 1; return `<div style="position:absolute;left:${300 + i * 60 + Math.sin(q * 6 + i) * 30}px;top:${700 - q * 420}px;font:${60 + i % 3 * 20}px Noto Color Emoji;opacity:${1 - q}">${i % 2 ? '💨' : '🔥'}</div>`; }).join('');
const hug = (S, W) => {
  const { C, place, idle } = W; const x = K - 0.2; place(C.mom, x + 0.67, -0.8, -0.8); place(C.hero, x - 0.67, -0.8, 0.8); idle(C.mom, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
};
export const lines = [
  (S, W) => { // hook: game over in his new flat, spawn point unknown
    apt(S, W, 0.45); const { C, lerp, shot } = W; slump(C); S.mood = { hero: 'sad' };
    shot([lerp(1.2, 0.9, S.k), 2.9, lerp(5.8, 5.3, S.k)], [0.6, 2.55, -1.0]);
    S.h += vig(`rgba(255,20,60,${0.35 + 0.12 * Math.sin(S.t * 8)})`) + `<div style="position:absolute;inset:0;background:rgba(40,0,30,.18)"></div>` + gameOver(S, 1, 'RESPAWNING…', (S.t * 0.4) % 1) + lives('❤️ x 0', '#ff2b4a');
  },
  (S, W) => { // moving out, mom at the door
    const { C, place, idle, only, lerp, shot, homeState, suitcase } = W; only('HOME'); homeState({ open: 1, sky: '#aee6ff' });
    place(C.hero, H - 0.2, -1.0, 0.3); idle(C.hero, S.t); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 7)) * 0.14; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6);
    place(C.mom, H + 1.5, -1.8, -0.5); idle(C.mom, S.t, 2); C.mom.armR.sh.rotation.set(0, 0, 2.3 + 0.3 * Math.sin(S.t * 8));
    suitcase(H + 0.6, -0.6, -0.3);
    S.mood = { hero: 'happy', mom: 'sad' }; S.look = { mom: [-0.3, 0] };
    shot([H + lerp(0.2, 0.6, S.k), 2.6, lerp(5.2, 4.7, S.k)], [H + 0.6, 2.0, -1.3]);
    S.h += lives('❤️ x 3') + W.chip('🏙️ NEW CITY UNLOCKED', { left: 70, top: 96, col: '#ffd23f' }) + spawnChip(W, '📍 SPAWN: NEW FLAT');
  },
  (S, W) => { // burnt dinner: game over
    apt(S, W, 0.6); const { C, lerp, shot, seg } = W; C.hero.armL.sh.rotation.set(0, 0, -2.2); C.hero.armR.sh.rotation.set(0, 0, 2.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6;
    S.mood = { hero: 'panic' };
    shot([lerp(0.2, 0.5, S.k), 2.6, lerp(4.4, 4.0, S.k)], [0.4, 2.05, -1.0]);
    const p = seg(S.lt, 1.1, 1.4);
    S.h += vig(`rgba(255,80,0,${0.3 + 0.15 * Math.sin(S.t * 14)})`) + smoke(S) + W.chip('🍳 DINNER: BURNT', { left: 70, top: 96, col: '#ff7a00' }) + lives(p > 0 ? '❤️ x 0' : '❤️ x 1', '#ff2b4a') + gameOver(S, p, 'RESPAWNING…', seg(S.lt, 1.3, S.span));
  },
  (S, W) => { // respawn at mom's kitchen
    kitchen(S, W); const { C, place, idle, lerp, shot, seg, ease } = W;
    const a = seg(S.lt, 0, 0.6); place(C.hero, K - 0.9, -0.7, 0.45); idle(C.hero, S.t); C.hero.root.scale.setScalar(0.2 + 0.8 * ease(a)); beam(K - 0.9, -0.7, S.t, 1.5 - a);
    S.mood = { hero: 'shocked', mom: 'love' }; S.look = { mom: [-0.4, 0] };
    shot([K + lerp(-0.1, 0.2, S.k), 2.6, lerp(5.0, 4.5, S.k)], [K + 0.1, 2.0, -1.2]);
    S.h += vig('rgba(61,255,240,.28)') + W.banner('📍 RESPAWN: MOM\'S KITCHEN', seg(S.lt, 0.3, 0.6), '#3dfff0').replace('style="', 'style="top:96px;') + W.chip('🍲 HOT FOOD: READY', { right: 70, top: 640, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`) + lives('❤️ x 3');
  },
  (S, W) => { // how am I back here again?
    kitchen(S, W); const { C, place, idle, lerp, shot } = W; place(C.hero, K - 0.9, -0.7, 0.45); idle(C.hero, S.t); beam(K - 0.9, -0.7, S.t, 0.4);
    C.hero.armL.sh.rotation.set(-0.3, 0, -1.2); C.hero.armR.sh.rotation.set(-0.3, 0, 1.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5;
    S.mood = { hero: 'shocked', mom: 'smug' }; S.look = { hero: [0.25, 0], mom: [-0.4, 0] };
    shot([K - lerp(0.2, 0.5, S.k), 2.55, lerp(3.9, 3.5, S.k)], [K - 0.5, 2.15, -1.0]);
    S.h += W.chip('🔁 RESPAWNS: 1', { left: 70, top: 96, col: '#3dfff0' }) + lives('❤️ x 3');
  },
  (S, W) => { // lost job: game over, respawn mom's kitchen again
    const { C, place, idle, only, night, lerp, shot, seg } = W; only('OFF'); night(0.55);
    place(C.hero, O + 0.9, 0.7, -0.3); idle(C.hero, S.t); slump(C);
    S.mood = { hero: 'sad' };
    shot([O + lerp(0.5, 0.8, S.k), 2.6, lerp(5.6, 5.2, S.k)], [O + 0.9, 2.0, 0.7]);
    const p = seg(S.lt, 0.8, 1.1);
    S.h += vig('rgba(255,20,60,.35)') + W.chip('📦 JOB: LOST', { left: 70, top: 640, col: '#ff2b4a' }) + gameOver(S, p, 'RESPAWN: MOM\'S KITCHEN', seg(S.lt, 1.0, S.span)) + lives('❤️ x 0', '#ff2b4a');
  },
  (S, W) => { // twist: she set his spawn point the day he was born
    kitchen(S, W); const { C, lerp, shot, seg } = W; beam(K + 0.4, -1.3, S.t, 0.3);
    C.mom.root.position.set(K + 0.4, 0, -1.3); C.mom.root.rotation.y = -0.4; C.mom.armL.sh.rotation.set(-1.2, 0, -0.2); C.mom.armR.sh.rotation.set(-1.2, 0, 0.2); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.8; W.POT.visible = false;
    S.mood = { mom: 'love' }; S.look = { mom: [-0.3, -0.1] };
    shot([K + lerp(0.6, 0.9, S.k), 2.5, lerp(4.0, 3.6, S.k)], [K + 0.2, 2.15, -1.2]);
    const p = seg(S.lt, 0.4, 0.8);
    S.h += vig('rgba(255,120,200,.32)') + `<div style="position:absolute;left:70px;top:200px;width:640px;padding:26px 34px;border-radius:26px;background:linear-gradient(160deg,rgba(30,10,60,.94),rgba(80,10,70,.94));border:6px solid #ff7ac0;box-shadow:0 0 70px #ff7ac0aa;opacity:${p};transform:translateY(${(1 - p) * 40}px);font:800 40px 'Fira Sans',Noto Color Emoji;color:#fff;line-height:1.45"><div style="font:900 30px 'Fira Sans';letter-spacing:4px;color:#ff7ac0">💾 SPAWN POINT FILE</div>SET BY: <b style="color:#ffd23f">MOM</b><br>DATE: <b style="color:#ffd23f">DAY ONE</b><br>LOCATION: <b style="color:#3dfff0">HER KITCHEN</b><br>STATUS: <b style="color:#3dff9a">PERMANENT 💗</b></div>`;
  },
  (S, W) => { // thanks mom, I'm home
    kitchen(S, W); hug(S, W); const { lerp, shot, seg } = W; W.POT.visible = false; beam(K - 0.2, -0.8, S.t, 1);
    S.mood = { mom: 'love', hero: 'love' };
    shot([K + lerp(-0.1, 0.1, S.k), 2.6, lerp(3.6, 4.2, S.k)], [K - 0.2, 2.15, -0.8]);
    S.h += vig('rgba(255,200,80,.3)') + lives('❤️ x ∞', '#ffd23f').replace('right:70px', `right:70px;opacity:${seg(S.lt, 0.3, 0.6)}`) + spawnChip(W, '🏠 SPAWN: HOME', '#ffd23f', 96);
  },
];
export function endScene(S, W) { kitchen(S, W); hug(S, W); W.POT.visible = false; beam(W.C.hero.root.position.x + 0.67, -0.8, S.t, 1); W.pose(W.C.mom, S.t, { mood: 'love' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([K + 0.1, 2.6, 4.6], [K - 0.2, 2.0, -0.8], 1.0, 0.02); }
