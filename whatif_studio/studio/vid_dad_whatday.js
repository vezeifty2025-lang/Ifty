// What if life showed what day it is after Christmas? Dad: "Saturday" (wrong), counter unknown, pie for breakfast x4, "every day is the weekend". Mom walks in: Sunday, work tomorrow. Dad: hide the calendar!
import { clay, mesh, cyl } from './engine.js';
import { scene, THREE } from './world.js';
export const meta = {
  question: 'What day do <em>YOU</em> think<br>it is right now? 📅',
  send: 'Send this to your dad 😂',
  thumb: p => `<div class="thumb" style="opacity:${p};top:40px;left:60px;right:auto;width:900px;text-align:left"><div style="display:block;transform:rotate(-2deg)"><div style="display:inline-block;padding:10px 36px 14px;background:#ffe14a;border:6px solid #1a0640;border-radius:14px;font:bold italic 44px 'TeX Gyre Bonum';color:#1a0640;box-shadow:8px 8px 0 #ff2bd6">what if life told you</div></div><div style="display:block;margin-top:12px;transform:rotate(1deg)"><div style="display:inline-block;padding:4px 44px 18px;background:linear-gradient(160deg,#00e0ff,#7d3cff);border:8px solid #fff;border-radius:26px;box-shadow:0 0 90px rgba(0,224,255,.8),12px 12px 0 #1a0640"><div style="font:bold 104px 'TeX Gyre Bonum';line-height:1;color:#fff;text-shadow:5px 5px 0 #1a0640">WHAT DAY</div><div style="font:bold 70px 'TeX Gyre Bonum';line-height:1;color:#ffe14a;text-shadow:4px 4px 0 #1a0640">IT IS?</div></div></div></div>`,
};
const K = 40, H = 280;
const F = "'TeX Gyre Bonum'";
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// own prop: pie on the kitchen table
const PIE = new THREE.Group(); PIE.position.set(K, 1.24, -1.0); scene.add(PIE); PIE.visible = false;
mesh(cyl(0.38, 0.32, 0.14, 32), clay('#e9a24a', 0.4), [0, 0.07, 0], PIE); mesh(cyl(0.35, 0.35, 0.04, 32), clay('#ff4f9a', 0.3, { clearcoat: 0.9 }), [0, 0.15, 0], PIE);
const hideProps = () => { PIE.visible = false; };
const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
// big day counter panel (right). mode: spin | unknown | lock
const counter = (S, { mode = 'spin', side = 'right', top = 70, sub = '', p = 1 } = {}) => {
  if (p <= 0) return '';
  const spin = DAYS[Math.floor(S.t * 9) % 7];
  const big = mode === 'spin' ? spin + '?' : mode === 'unknown' ? '???' : 'SUNDAY';
  const col = mode === 'lock' ? '#3dff9a' : mode === 'unknown' ? '#ff3d5a' : '#00e0ff';
  const shake = mode === 'unknown' ? `translate(${Math.sin(S.t * 60) * 5}px,0)` : '';
  return `<div style="position:absolute;${side}:70px;top:${top}px;width:640px;padding:16px 26px 20px;border-radius:26px;white-space:nowrap;background:linear-gradient(160deg,rgba(14,10,60,.94),rgba(60,10,90,.94));border:6px solid ${col};box-shadow:0 0 ${50 + 20 * Math.sin(S.t * 7)}px ${col};opacity:${Math.min(1, p * 3)};transform:${shake}"><div style="font:bold 34px ${F};letter-spacing:4px;color:${col}">📅 TODAY IS…</div><div style="font:bold ${mode === 'unknown' ? 150 : 104}px ${F};line-height:1.1;color:#fff;text-shadow:4px 4px 0 #1a0640,0 0 30px ${col}">${big}</div><div style="font:bold 34px ${F};color:#c9b8ff">${sub || (mode === 'spin' ? 'Dec 27? 29? Who knows.' : mode === 'unknown' ? 'ERROR: day not found' : 'confirmed by: MOM ✓')}</div></div>`;
};
const stamp = (txt, p, col = '#ff3d5a', top = 330, left = 1260) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;padding:6px 30px;border:8px solid ${col};border-radius:16px;font:bold 110px ${F};color:${col};transform:rotate(-12deg) scale(${2 - Math.min(1, p * 3)});opacity:${Math.min(1, p * 3)};text-shadow:0 0 30px ${col}">${txt}</div>`;
const sparks = (S, a = 1, set = ['✨', '⭐', '💛']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${120 + (i * 151) % 1700}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
const kit = (S, W) => { W.only('KIT'); W.bloom.strength = 0.2; hideProps(); };
const home = (S, W, open = 0) => { W.only('HOME'); W.homeState({ open, sky: '#ffc46b' }); hideProps(); };
const seat = (W, k, x, z, ry) => { W.place(W.C[k], K + x, z, ry, { seated: true }); };
const table = (S, W) => { seat(W, 'hero', -1.75, -1.05, 0.75); seat(W, 'dad', 1.75, -1.05, -0.75); W.idle(W.C.hero, S.t, 1); W.idle(W.C.dad, S.t); PIE.visible = true; };
const couch = (S, W) => { W.place(W.C.dad, H + 1.55, -2.95, 0.1, { seated: true }); W.place(W.C.hero, H + 2.6, -2.95, -0.1, { seated: true }); W.idle(W.C.dad, S.t); W.idle(W.C.hero, S.t, 1); };
export const lines = [
  (S, W) => { // hook: day counter spinning on screen, dad confident, hero confused
    kit(S, W); table(S, W); const { C, lerp, shot } = W;
    C.dad.armR.sh.rotation.set(-1.0, 0, 0.3); C.dad.armR.el.rotation.x = -0.6; C.hero.armR.sh.rotation.set(-0.4, 0, 2.6); C.hero.armR.el.rotation.x = -1.8;
    S.mood = { hero: 'nervous', dad: 'smug' }; S.look = { hero: [0.35, 0], dad: [-0.35, 0] };
    shot([K + lerp(-0.1, 0.1, S.k), 3.4, lerp(5.7, 5.4, S.k)], [K, 2.9, -1.2]);
    S.h += vig('rgba(0,224,255,.25)') + counter(S, { mode: 'spin' });
  },
  (S, W) => { // dad: easy, today is saturday
    kit(S, W); table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.armL.sh.rotation.set(0, 0, -2.5); C.dad.armL.el.rotation.x = -0.3; W.cross(C.hero);
    S.mood = { dad: 'smug', hero: 'neutral' }; S.look = { dad: [-0.3, 0] };
    shot([K + lerp(1.3, 1.5, S.k), 2.7, lerp(3.8, 3.4, S.k)], [K + 1.4, 2.2, -1.1]);
    S.h += W.chip("🧔 DAD'S GUESS: SATURDAY", { left: 70, top: 70, col: '#ffd23f' }) + W.chip('😎 CONFIDENCE 100%', { left: 70, top: 170, col: '#3dff9a' }).replace('padding', `opacity:${seg(S.lt, 0.5, 0.9)};padding`);
  },
  (S, W) => { // wrong. day counter: unknown
    kit(S, W); table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.armL.sh.rotation.set(0, 0, -2.6); C.dad.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { dad: 'shocked', hero: 'shocked' }; S.look = { hero: [0.35, 0], dad: [-0.35, 0] };
    shot([K + lerp(0.1, 0.3, S.k), 3.0, lerp(5.2, 4.8, S.k)], [K, 2.4, -1.2]);
    const q = seg(S.lt, 0.1, 0.4);
    S.h += vig(`rgba(255,40,80,${0.25 + 0.1 * Math.sin(S.t * 12)})`) + counter(S, { mode: 'unknown' }).replace('right:70px', 'left:70px') + stamp('WRONG', q, '#ff3d5a', 110, 1150) + (q > 0 && q < 1 ? W.glitch() : '');
  },
  (S, W) => { // hero: friday... or tuesday?
    kit(S, W); table(S, W); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(-0.4, 0, 2.6); C.hero.armR.el.rotation.x = -1.8; C.hero.head.rotation.z = 0.15 * Math.sin(S.t * 3);
    S.mood = { hero: 'nervous', dad: 'neutral' }; S.look = { hero: [0.1, 0.1] };
    shot([K + lerp(-1.3, -1.5, S.k), 2.7, lerp(3.8, 3.4, S.k)], [K - 1.4, 2.2, -1.1]);
    const fl = Math.floor(S.t * 4) % 3;
    S.h += W.options([['FRIDAY?', '', '#00e0ff'], ['TUESDAY?', '', '#ff2bd6'], ['¯\\_(ツ)_/¯', '', '#ffd23f']], fl, 1, { side: 'right', top: 110, w: 620 });
  },
  (S, W) => { // pie for breakfast four days straight
    kit(S, W); table(S, W); const { C, lerp, shot, seg } = W;
    C.dad.armR.sh.rotation.set(-1.3, 0, 0.2); C.dad.armR.el.rotation.x = -1.0 - 0.3 * Math.sin(S.t * 8);
    S.mood = { dad: 'happy', hero: 'neutral' }; S.look = { dad: [-0.4, -0.2] };
    shot([K + lerp(0.6, 0.9, S.k), lerp(3.0, 2.8, S.k), lerp(4.4, 3.9, S.k)], [K + 0.8, 1.9, -1.0]);
    const n = 1 + Math.min(3, Math.floor(seg(S.lt, 0.1, 1.8) * 4));
    S.h += `<div style="position:absolute;left:70px;top:70px;padding:12px 36px 18px;border-radius:26px;background:linear-gradient(135deg,#ff4f9a,#ffb000);border:6px solid #fff;box-shadow:0 0 60px #ff4f9a;white-space:nowrap"><div style="font:bold 34px ${F};letter-spacing:4px;color:#fff">🥧 PIE FOR BREAKFAST</div><div style="font:bold 140px ${F};line-height:1;color:#fff;text-shadow:4px 4px 0 #5a0030">x${n}</div></div>` + W.chip('🔥 COMBO: 4 DAYS', { right: 70, top: 760, col: '#ff4f9a' }).replace('padding', `opacity:${seg(S.lt, 1.4, 1.8)};padding`);
  },
  (S, W) => { // dad: who cares, every day is the weekend
    home(S, W); couch(S, W); const { C, lerp, shot, seg } = W;
    C.dad.armL.sh.rotation.set(0, 0, -2.8); C.dad.armR.sh.rotation.set(0, 0, 2.8); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -0.2 - 0.2 * Math.sin(S.t * 6);
    S.mood = { dad: 'happy', hero: 'happy' }; S.look = { dad: [0.2, 0], hero: [-0.3, 0] };
    shot([H + lerp(1.9, 2.1, S.k), 2.7, lerp(4.4, 4.0, S.k)], [H + 2.05, 2.15, -2.9]);
    S.h += vig('rgba(61,255,154,.22)') + sparks(S, 0.8, ['🎉', '⭐', '✨']) + `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%) rotate(-2deg);padding:12px 44px;border-radius:999px;background:linear-gradient(90deg,#00c27a,#3dff9a);font:bold 76px ${F};color:#063a20;white-space:nowrap;box-shadow:0 0 60px #3dff9a">🛋 WEEKEND MODE: ∞</div>`;
  },
  (S, W) => { // then mom walks in
    home(S, W, Math.min(1, S.lt / 0.8)); couch(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.mom, H - 1.4, lerp(-4.2, -3.4, seg(S.lt, 0.2, 1.4)), 0.4); idle(C.mom, S.t, 2); W.cross(C.mom);
    S.mood = { mom: 'smug', dad: 'shocked', hero: 'shocked' }; S.look = { dad: [-0.4, 0], hero: [-0.4, 0] };
    shot([H + lerp(0.4, 0.6, S.k), 2.9, lerp(4.8, 4.5, S.k)], [H + 0.5, 2.3, -3.2]);
    const q = seg(S.lt, 0.3, 0.7);
    S.h += vig('rgba(255,43,214,.3)') + W.pop('⚠ MOM HAS JOINED THE GAME', q, 'linear-gradient(90deg,#ff2bd6,#7d3cff)', 80) + (q > 0 && q < 1 ? W.glitch() : '');
  },
  (S, W) => { // it's sunday. and you both work tomorrow
    home(S, W, 1); const { C, place, idle, lerp, shot, seg } = W; couch(S, W); place(C.mom, H + 0.2, -2.0, 0.6); idle(C.mom, S.t, 2);
    C.mom.armR.sh.rotation.set(-1.4, 0, -0.3); C.mom.armR.el.rotation.x = -0.2;
    C.dad.armL.sh.rotation.set(0, 0, -2.6); C.dad.armR.sh.rotation.set(0, 0, 2.6); C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6);
    S.mood = { mom: 'smug', dad: 'panic', hero: 'panic' }; S.look = { mom: [0.4, 0], dad: [-0.3, 0], hero: [-0.35, 0] };
    shot([H + lerp(1.1, 1.3, S.k), 3.0, lerp(5.3, 5.0, S.k)], [H + 1.3, 2.45, -2.6]);
    const w = seg(S.lt, 1.4, 1.8);
    S.h += counter(S, { mode: 'lock', side: 'left', top: 60 }).replace('width:640px', 'width:560px') + stamp('💼 WORK: TOMORROW', w, '#ff3d5a', 110, 1100).replace('font:bold 110px', 'font:bold 64px') + (w > 0 ? vig(`rgba(255,40,80,${0.2 + 0.1 * Math.sin(S.t * 12)})`) : '');
  },
  (S, W) => { // dad: hey son, quick, hide the calendar!
    home(S, W, 1); const { C, place, idle, lerp, shot, seg } = W;
    place(C.dad, H + 0.9, -2.2, 0.45); place(C.hero, H + 2.3, -2.2, -0.45); idle(C.dad, S.t); idle(C.hero, S.t, 1);
    C.dad.armR.sh.rotation.set(-1.5, 0, -0.6); C.dad.armR.el.rotation.x = -0.3; C.dad.armL.sh.rotation.set(0, 0, -2.6);
    C.hero.armL.sh.rotation.set(-2.6, 0, 0.2); C.hero.armR.sh.rotation.set(-2.6, 0, -0.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.4;
    S.mood = { dad: 'panic', hero: 'panic' }; S.look = { dad: [0.35, 0], hero: [-0.35, 0] };
    shot([H + lerp(1.5, 1.7, S.k), 2.9, lerp(5.0, 5.4, S.k)], [H + 1.6, 2.35, -2.2]);
    const q = seg(S.lt, 0.3, 0.8);
    S.h += `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%) scale(${0.7 + 0.3 * q});opacity:${q};padding:12px 40px;border-radius:24px;background:rgba(20,10,60,.92);border:6px solid #ffd23f;box-shadow:0 0 60px #ffd23f;white-space:nowrap;text-align:center"><div style="font:bold 32px ${F};letter-spacing:6px;color:#ffd23f">NEW QUEST</div><div style="font:bold 70px ${F};color:#fff">🗓 HIDE THE CALENDAR</div></div>`;
  },
];
export function endScene(S, W) { home(S, W); couch(S, W); W.pose(W.C.dad, S.t, { mood: 'happy' }); W.pose(W.C.hero, S.t, { mood: 'happy' }); W.shot([H + 2.05, 2.9, 5.0], [H + 2.05, 2.1, -2.9], 1.0, 0.02); }
