// What if going home had loading-screen tips?
import { clay, mesh, rbox, glow } from './engine.js';
import { scene, THREE } from './world.js';
export const meta = {
  question: 'Who waits at <em>YOUR</em><br>door? 🏠',
  send: 'Send this to your dad ❤️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:300px;left:auto;right:60px;width:900px;text-align:right"><div style="font:700 70px 'Anonymous Pro';color:#0b0b2a;background:#3dff9a;border-radius:12px;padding:6px 26px;letter-spacing:4px">LOADING HOME…</div><br><div style="margin-top:14px;font:700 150px 'Anonymous Pro';color:#fff;background:rgba(10,6,40,.92);border:8px solid #3dff9a;border-radius:22px;padding:10px 40px 20px;text-shadow:0 0 30px #3dff9a;box-shadow:0 0 90px rgba(61,255,154,.6)">TIP #3</div></div>`,
};
const O = 200, H = 280, B = 0;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// storage boxes (own props, hidden unless boxes() is called this frame)
const BOX = []; { const cols = ['#c98a4a', '#e0a060', '#b8783a']; [[3.0, 0, -3.9], [3.9, 0, -3.7], [3.4, 0.78, -3.8], [2.4, 0, -3.3], [4.3, 0.78, -3.5], [3.7, 1.52, -3.75], [2.6, 0.78, -3.4]].forEach(([x, y, z], i) => {
  const g = new THREE.Group(); g.position.set(x, y + 0.38, z); g.rotation.y = (i % 3 - 1) * 0.2; scene.add(g);
  mesh(rbox(0.85, 0.76, 0.75, 0.05), clay(cols[i % 3], 0.75), [0, 0, 0], g); mesh(rbox(0.87, 0.06, 0.2, 0.02), clay('#ffe14a', 0.4), [0, 0.37, 0], g);
  mesh(rbox(0.3, 0.12, 0.02, 0.01), glow(['#ff2bd6', '#00f0ff', '#3dff9a'][i % 3], 1.2), [0, 0.05, 0.38], g); g.visible = false; BOX.push(g); }); }
const boxes = on => BOX.forEach(b => b.visible = on);
// loading panel, top centre
function load(S, pct, { tip = '', n = '', red = false, done = false, top = 92 } = {}) {
  const col = done ? '#3dff9a' : red ? '#ff2b4f' : '#00f0ff';
  const dots = '.'.repeat(1 + Math.floor(S.t * 3) % 3);
  return `<div style="position:absolute;left:50%;top:${top}px;transform:translateX(-50%);width:1180px;padding:16px 30px 20px;border-radius:24px;background:rgba(10,6,36,.9);border:5px solid ${col};box-shadow:0 0 60px ${col}88">
  <div style="display:flex;justify-content:space-between;font:900 44px 'Fira Sans';color:#fff;letter-spacing:2px"><span>🏠 ${done ? 'HOME LOADED' : 'LOADING HOME' + dots}</span><span style="color:${col}">${Math.floor(pct)}%</span></div>
  <div style="margin-top:10px;height:30px;border-radius:15px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:${pct}%;border-radius:15px;background:linear-gradient(90deg,${col},#ff2bd6);box-shadow:0 0 20px ${col}"></i></div>
  ${tip ? `<div style="margin-top:14px;font:800 42px 'Fira Sans';color:#ffe14a"><b style="color:${col}">${n}</b> ${tip}</div>` : ''}</div>`;
}
const office = (S, W, k = 0.4) => { const { C, place, idle, only, night, suitcase } = W; only('OFF'); night(k); boxes(false); place(C.hero, O + 0.9, 0.7, -0.3); idle(C.hero, S.t); suitcase(O + 1.75, 0.6, -0.4); };
export const lines = [
  (S, W) => { // hook: loading bar already on screen, he is waiting with suitcase
    office(S, W); const { C, lerp, shot } = W; C.hero.armR.sh.rotation.set(-0.2, 0, 0.35);
    S.mood = { hero: 'happy' }; S.look = { hero: [0.2, 0.05] };
    shot([O + lerp(0.1, 0.4, S.k), 2.4, lerp(5.7, 5.3, S.k)], [O + 1.0, 2.2, 0.7]);
    S.h += vig('rgba(0,200,255,.22)') + load(S, lerp(8, 34, S.k), { tip: 'Wait for the last tip…', n: 'TIP' }) + W.chip('✈️ GOING HOME', { left: 70, top: 660, col: '#00f0ff' });
  },
  (S, W) => { // tip 1: mom will ask if you're eating
    office(S, W, 0.45); const { C, lerp, shot, seg, PROPS } = W; PROPS.cookie.visible = true;
    C.hero.armR.sh.rotation.set(-1.2, 0, 0.25); C.hero.armR.el.rotation.x = -1.2;
    S.mood = { hero: 'neutral' };
    shot([O + lerp(0.6, 0.4, S.k), 2.45, lerp(5.4, 5.1, S.k)], [O + 0.9, 2.2, 0.7]);
    S.h += load(S, lerp(34, 52, S.k), { tip: 'Mom will ask if you are eating.', n: 'TIP 1:' }) + W.chip('🍪 FOOD: IN HAND', { right: 70, top: 660, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.6, 0.9)};padding`);
  },
  (S, W) => { // I'm literally eating right now
    office(S, W, 0.45); const { C, lerp, shot, PROPS } = W; PROPS.cookie.visible = true;
    C.hero.armR.sh.rotation.set(-1.5 + Math.sin(S.t * 9) * 0.15, 0, 0.25); C.hero.armR.el.rotation.x = -1.0; C.hero.armL.sh.rotation.set(0, 0, -0.9);
    S.mood = { hero: 'angry' }; S.look = { hero: [0, 0.05] };
    shot([O + lerp(0.5, 0.7, S.k), 2.4, lerp(4.9, 4.6, S.k)], [O + 0.9, 2.3, 0.7]);
    S.h += vig('rgba(255,120,0,.25)') + load(S, 52, { tip: 'Mom will ask if you are eating.', n: 'TIP 1:' });
  },
  (S, W) => { // tip 2: old room is now storage
    const { only, lerp, shot, seg } = W; only('BED'); W.bloom.strength = 0.15; boxes(true);
    shot([lerp(0.4, 1.0, S.k), 2.8, lerp(2.0, 1.4, S.k)], [3.3, 1.2, -3.7], undefined, 0.004);
    const p = seg(S.lt, 0.5, 0.8);
    S.h += load(S, lerp(52, 71, S.k), { tip: 'Your old room is now storage.', n: 'TIP 2:' }) + `<div class="pop" style="top:640px;background:linear-gradient(90deg,#b8783a,#e0a060);font-size:68px;opacity:${p}">📦 ROOM → STORAGE</div>`;
  },
  (S, W) => { // where is my bed?
    const { C, place, only, idle, lerp, shot } = W; only('BED'); W.bloom.strength = 0.15; boxes(true);
    place(C.hero, 1.2, -1.6, 0.5); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.3, 0, -1.4); C.hero.armR.sh.rotation.set(-0.3, 0, 1.4); C.hero.armL.el.rotation.z = -0.5; C.hero.armR.el.rotation.z = 0.5;
    S.mood = { hero: 'shocked' }; S.look = { hero: [0.1, 0.05] };
    shot([lerp(0.3, 0.6, S.k), 2.5, lerp(3.4, 3.0, S.k)], [2.0, 2.0, -2.4]);
    S.h += vig('rgba(255,40,80,.25)') + load(S, 71, { tip: 'Your old room is now storage.', n: 'TIP 2:' }) + W.chip('🛏️ BED: NOT FOUND', { right: 70, top: 660, col: '#ff3d6a' });
  },
  (S, W) => { // stuck at 99, flight delayed
    office(S, W, 0.3); const { C, lerp, shot, seg } = W; C.hero.head.rotation.x = 0.25; C.hero.body.rotation.x = 0.06;
    S.mood = { hero: 'sad' };
    shot([O + lerp(0.2, 0.5, S.k), 2.45, lerp(5.5, 5.2, S.k)], [O + 1.0, 2.1, 0.7]);
    const p = seg(S.lt, 0.7, 1.0);
    S.h += vig('rgba(30,30,160,.5)') + `<div style="transform:translateX(${Math.sin(S.t * 40) * 4 * p}px)">${load(S, 99, { red: true, tip: p > 0 ? 'Connection lost…' : '', n: '⚠️' })}</div>` + W.chip('✈️ FLIGHT DELAYED +6H', { left: 70, top: 660, col: '#ff2b4f' }).replace('padding', `opacity:${p};padding`);
  },
  (S, W) => { // last tip: dad at the door since 6 AM
    const { C, place, only, idle, lerp, shot, seg } = W; only('HOME'); W.homeState({ open: 0, sky: '#14093a' }); W.night(0.55); boxes(false);
    place(C.dad, H - 1.6, -4.0, 0.25); idle(C.dad, S.t); C.dad.head.rotation.x = 0.05;
    S.mood = { dad: 'sad' }; S.look = { dad: [-0.15, 0.05] };
    shot([H + lerp(0.6, 0.2, S.k), 2.5, lerp(1.4, 0.6, S.k)], [H - 1.7, 2.2, -4.0]);
    const hr = Math.floor(lerp(6, 23.6, seg(S.lt, 0.3, S.span - 0.2)));
    const clock = `${hr > 12 ? hr - 12 : hr}:${hr >= 23 ? '40' : '00'} ${hr >= 12 ? 'PM' : 'AM'}`;
    S.h += vig('rgba(255,170,60,.25)') + load(S, 99, { tip: 'Dad has been at the door since 6 AM.', n: 'LAST TIP:' }) + W.chip(`🕕 WAITING… ${clock}`, { left: 70, top: 660, col: '#ffb13d' });
  },
  (S, W) => { // door opens: there he is
    const o = W.seg(S.lt, 0.0, 0.6); const { C, place, only, idle, lerp, shot, seg, suitcase } = W; only('HOME'); W.homeState({ open: o, sky: '#14093a' }); W.night(0.7); boxes(false);
    place(C.dad, H + 0.3, -2.5, -0.7); idle(C.dad, S.t); C.dad.armL.sh.rotation.set(-0.4, 0, -1.2); C.dad.armR.sh.rotation.set(-0.4, 0, 1.2);
    const k = seg(S.lt, 0.2, 1.4); place(C.hero, H - 2.6 + k * 0.9, lerp(-5.2, -3.4, k), 0.6); idle(C.hero, S.t, 2); suitcase(H - 3.3 + k * 0.8, lerp(-5.1, -3.5, k), 0.4);
    S.mood = { dad: 'love', hero: 'love' }; S.look = { dad: [-0.4, 0], hero: [0.3, 0] };
    shot([H + lerp(-0.4, -0.6, S.k), 2.5, lerp(3.0, 2.6, S.k)], [H - 0.7, 2.1, -3.0]);
    const p = seg(S.lt, 0.4, 0.8);
    S.h += vig('rgba(61,255,154,.22)') + load(S, lerp(99, 100, p), { done: p >= 1, tip: p >= 1 ? 'Your room is ready.' : '', n: '✔' });
  },
];
export function endScene(S, W) {
  const { C, place, only, idle, suitcase } = W; only('HOME'); W.homeState({ open: 1, sky: '#14093a' }); W.night(0.75); boxes(false);
  place(C.hero, H - 1.38, -2.9, 0.8); place(C.dad, H + 0.0, -3.0, -0.8); idle(C.hero, S.t); idle(C.dad, S.t, 1); suitcase(H - 2.6, -3.6, 0.4);
  for (const [c, s] of [[C.dad, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
  W.pose(C.hero, S.t, { mood: 'love' }); W.pose(C.dad, S.t, { mood: 'love' }); W.shot([H - 0.6, 2.5, 1.2], [H - 0.7, 2.0, -3.0], 1.0, 0.02);
}
