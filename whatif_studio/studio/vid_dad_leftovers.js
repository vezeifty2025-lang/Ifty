// What if leftovers had durability? Everything breaks by day six, Dad's turkey stays at 100 %: Mom makes him a new one every night.
import { clay, mesh, rbox, glow, sph, cyl, cap } from './engine.js';
import { scene, THREE } from './world.js';
export const meta = {
  question: 'Which leftover breaks first<br>in <em>YOUR</em> house? 🍗',
  send: 'Send this to your dad 🍗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:60px;left:auto;right:50px;width:1080px;text-align:right"><div style="display:inline-block;transform:rotate(2deg);padding:14px 50px 22px;background:linear-gradient(180deg,#3dff9a,#00b4ff);border:8px solid #1a0640;border-radius:22px;box-shadow:0 0 90px rgba(61,255,154,.75),14px 14px 0 #ff2bd6"><div style="font:bold 64px 'TeX Gyre Heros Cn';color:#1a0640;letter-spacing:4px">WHAT IF LEFTOVERS HAD</div><div style="font:bold 140px 'TeX Gyre Heros Cn';line-height:.92;color:#fff;letter-spacing:2px;text-shadow:6px 6px 0 #1a0640">DURABILITY?</div></div></div>`,
};
const K = 40;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
// ---- own props: glossy fridge (open door + items), turkey on the table, new turkey in mom's hands
const FR = new THREE.Group(); FR.position.set(K - 5.0, 0, -4.4); FR.rotation.y = 0.55; scene.add(FR); FR.visible = false;
{ const fm = clay('#eafcff', 0.18, { clearcoat: 1 }); mesh(rbox(1.7, 3.7, 0.12, 0.05), fm, [0, 1.85, -0.56], FR); for (const x of [-0.8, 0.8]) mesh(rbox(0.12, 3.7, 1.2, 0.05), fm, [x, 1.85, 0], FR); for (const y of [0.06, 3.64]) mesh(rbox(1.7, 0.12, 1.2, 0.05), fm, [0, y, 0], FR); }
mesh(rbox(1.45, 3.4, 0.03, 0.02), glow('#8fe8ff', 0.5), [0, 1.85, -0.49], FR);
for (const y of [0.9, 1.75, 2.6]) mesh(rbox(1.45, 0.04, 0.9, 0.01), clay('#ffffff', 0.2, { transparent: true, opacity: 0.85 }), [0, y, 0.15], FR);
const fl = new THREE.PointLight('#c8f6ff', 6, 4, 1.6); fl.position.set(0, 2.2, 0.9); FR.add(fl);
for (const [y, c] of [[0.2, '#ff2bd6'], [3.65, '#00f0ff']]) { const m = mesh(cap(0.04, 1.5), glow(c, 5), [0, y, 0.62], FR); m.rotation.z = Math.PI / 2; }
const DOOR = new THREE.Group(); DOOR.position.set(0.85, 0, 0.6); FR.add(DOOR);
mesh(rbox(1.7, 3.6, 0.14, 0.08), clay('#7df0ff', 0.15, { clearcoat: 1 }), [-0.85, 1.85, 0.07], DOOR);
mesh(rbox(0.08, 1.2, 0.1, 0.04), clay('#ffd23f', 0.2, { metalness: 0.6 }), [-1.5, 2.1, 0.2], DOOR);
const ITEMS = new THREE.Group(); FR.add(ITEMS);
const FOOD = [['#ffb347', 0.95, -0.4], ['#ff4f9a', 0.95, 0.35], ['#9d7bff', 1.8, -0.3], ['#4be38a', 1.8, 0.4], ['#ffd23f', 2.65, 0], ['#ff6b3d', 2.65, -0.5]];
FOOD.forEach(([c, y, x]) => mesh(rbox(0.5, 0.36, 0.5, 0.12), clay(c, 0.3, { clearcoat: 0.8 }), [x, y + 0.2, 0.2], ITEMS));
const turkey = (g, p, s = 1) => { const o = new THREE.Group(); o.position.set(...p); o.scale.setScalar(s); g.add(o);
  mesh(cyl(0.5, 0.42, 0.06, 36), clay('#ffffff', 0.25), [0, 0, 0], o);
  mesh(sph(0.34, 32, 24), clay('#c8641e', 0.28, { clearcoat: 1 }), [0, 0.24, 0], o, [1.25, 0.8, 1]);
  for (const s2 of [-1, 1]) { mesh(cap(0.09, 0.22), clay('#b2551a', 0.3, { clearcoat: 1 }), [s2 * 0.3, 0.3, 0.2], o, [1, 1, 1], [0.9, 0, s2 * 0.6]); mesh(sph(0.07), clay('#fff6e8', 0.6), [s2 * 0.42, 0.42, 0.33], o); }
  mesh(sph(0.03), glow('#ffe14a', 3), [0, 0.5, 0], o); return o; };
const TURK = turkey(scene, [K + 0.55, 1.24, -1.0]); TURK.visible = false;
const AURA = mesh(new THREE.TorusGeometry(0.62, 0.035, 12, 64), glow('#ffd400', 5), [K + 0.55, 1.26, -1.0], scene, [1, 1, 1], [-Math.PI / 2, 0, 0]); AURA.visible = false;
const PIE = new THREE.Group(); PIE.position.set(K - 0.6, 1.24, -1.0); scene.add(PIE); PIE.visible = false;
mesh(cyl(0.32, 0.27, 0.12, 32), clay('#e9a24a', 0.4), [0, 0.06, 0], PIE); mesh(cyl(0.29, 0.29, 0.03, 32), clay('#ff4f9a', 0.3, { clearcoat: 0.8 }), [0, 0.13, 0], PIE);
const hideProps = () => { FR.visible = TURK.visible = AURA.visible = PIE.visible = false; };
// ---- durability panel
const col = v => v > 60 ? '#3dff9a' : v > 25 ? '#ffd400' : '#ff3d5a';
const dur = (S, rows, { top = 70, left = 70, p = 1 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;width:640px;padding:16px 24px 18px;border-radius:22px;white-space:nowrap;background:linear-gradient(160deg,rgba(10,16,60,.94),rgba(40,8,70,.94));border:5px solid #00e0ff;box-shadow:0 0 50px #00e0ff88;opacity:${Math.min(1, p * 3)}"><div style="font:bold 34px 'TeX Gyre Heros Cn';letter-spacing:4px;color:#00e0ff;margin-bottom:6px">🧊 FRIDGE: DURABILITY</div>${rows.map(([ic, nm, v, o = {}]) => { const c = o.gold ? '#ffd400' : col(v); const fl = !o.gold && v <= 25 && v > 0 ? 0.6 + 0.4 * Math.sin(S.t * 14) : 1; return `<div style="display:flex;align-items:center;gap:14px;margin:9px 0;font:bold 38px 'TeX Gyre Heros Cn';color:${v <= 0 ? '#8a86a8' : '#fff'}"><span style="font-family:Noto Color Emoji;width:52px">${ic}</span><span style="width:190px">${nm}</span><span style="flex:1;height:26px;border-radius:13px;background:#241a50;overflow:hidden;border:3px solid ${o.gold ? '#ffd400' : '#3a2f78'};box-shadow:${o.gold ? '0 0 24px #ffd400' : 'none'}"><span style="display:block;height:100%;width:${Math.max(0, v)}%;background:${c};opacity:${fl};box-shadow:0 0 14px ${c}"></span></span><b style="width:118px;text-align:right;color:${v <= 0 ? '#ff3d5a' : c}">${v <= 0 ? 'BROKEN' : Math.round(v) + '%'}</b>${o.lock ? '<span style="font-family:Noto Color Emoji">🔒</span>' : ''}</div>`; }).join('')}</div>`;
const R = (pie, pasta, salad, tk = 100, o = {}) => [['🥧', "Mom's pie", pie], ['🍝', 'Pasta', pasta], ['🥗', 'Salad', salad], ['🍗', "Dad's turkey", tk, { gold: true, ...o }]];
const day = (S, n, c = '#ff2bd6') => `<div style="position:absolute;right:70px;top:70px;padding:10px 34px;border-radius:999px;background:${c};font:bold 66px 'TeX Gyre Heros Cn';color:#fff;letter-spacing:4px;box-shadow:0 0 50px ${c};text-shadow:3px 3px 0 #1a0640">📅 DAY ${n}</div>`;
const sparks = (S, a = 1, set = ['✨', '⭐', '💛']) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${880 + (i * 97) % 980}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${set[i % set.length]}</div>`; }).join('');
const kit = (S, W) => { W.only('KIT'); W.bloom.strength = 0.2; hideProps(); };
const seat = (W, k, x, z, ry) => { W.place(W.C[k], K + x, z, ry, { seated: true }); };
const table = (S, W, { pie = true, tk = true } = {}) => { seat(W, 'hero', -1.75, -1.05, 0.75); seat(W, 'dad', 1.75, -1.05, -0.75); W.idle(W.C.hero, S.t, 1); W.idle(W.C.dad, S.t); TURK.visible = tk; AURA.visible = tk; AURA.scale.setScalar(1 + 0.08 * Math.sin(S.t * 6)); PIE.visible = pie; };
const fridge = (open, items = true) => { FR.visible = true; DOOR.rotation.y = open * 1.9; ITEMS.visible = items; };
export const lines = [
  (S, W) => { // hook: durability panel on screen, pie flashing, turkey glowing gold
    kit(S, W); table(S, W); const { C, lerp, shot } = W;
    C.dad.armR.sh.rotation.set(-1.0, 0, 0.3); C.dad.armR.el.rotation.x = -0.6;
    S.mood = { hero: 'shocked', dad: 'smug' }; S.look = { hero: [0.35, 0], dad: [-0.35, 0] };
    shot([K + lerp(0.1, 0.3, S.k), 3.3, lerp(5.7, 5.4, S.k)], [K + 0.2, 2.65, -1.2]);
    S.h += vig('rgba(0,224,255,.25)') + dur(S, R(22, 40, 55), { left: 70, top: 70 });
  },
  (S, W) => { // day one: fridge full, all bars full
    kit(S, W); fridge(Math.min(1, S.lt / 0.8)); const { lerp, shot, seg } = W;
    shot([K + lerp(-1.8, -2.1, S.k), 2.6, lerp(1.6, 1.2, S.k)], [K - 4.9, 1.9, -4.4]);
    S.h += dur(S, R(100, 100, 100), { left: 'auto', p: seg(S.lt, 0.1, 0.5) }).replace('left:autopx', 'right:70px') + day(S, 1, '#00b4ff').replace('right:70px', 'left:70px;right:auto');
  },
  (S, W) => { // hero: mom's pie is already at ten percent
    kit(S, W); table(S, W); const { C, lerp, shot, seg } = W;
    C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.armR.el.rotation.x = -0.3; C.hero.armL.sh.rotation.set(0, 0, -2.5);
    S.mood = { hero: 'shocked', dad: 'neutral' }; S.look = { hero: [0.2, -0.1] };
    shot([K + lerp(-0.4, -0.6, S.k), 2.8, lerp(4.5, 4.1, S.k)], [K - 1.3, 2.2, -1.1]);
    const v = lerp(60, 10, seg(S.lt, 0.2, 1.4));
    S.h += vig(`rgba(255,40,80,${0.2 + 0.1 * Math.sin(S.t * 10)})`) + dur(S, R(v, 70, 85)) + W.chip('🔥 REHEATED x6', { right: 70, top: 760, col: '#ff3d5a' }).replace('padding', `opacity:${seg(S.lt, 0.4, 0.7)};padding`);
  },
  (S, W) => { // dad: nobody touch my turkey
    kit(S, W); table(S, W); const { C, lerp, shot, seg } = W; W.cross(C.dad);
    S.mood = { dad: 'smug', hero: 'nervous' }; S.look = { dad: [-0.3, 0] };
    shot([K + lerp(1.3, 1.5, S.k), 2.7, lerp(3.8, 3.4, S.k)], [K + 1.4, 2.2, -1.1]);
    S.h += dur(S, R(10, 60, 80, 100, { lock: true })) + W.chip('🔒 OWNER: DAD', { right: 70, top: 760, col: '#ffd400' }).replace('padding', `opacity:${seg(S.lt, 0.3, 0.6)};padding`);
  },
  (S, W) => { // day six: fridge empty, everything broken
    kit(S, W); fridge(1, false); const { C, place, idle, lerp, shot } = W; place(C.hero, K - 3.3, -3.2, 0.35); idle(C.hero, S.t, 1);
    C.hero.head.rotation.x = 0.2; C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armR.sh.rotation.set(0, 0, 0.5); S.mood = { hero: 'sad' }; S.look = { hero: [-0.3, 0] };
    shot([K + lerp(-1.2, -1.5, S.k), 2.7, lerp(2.4, 2.0, S.k)], [K - 4.0, 2.0, -3.9]);
    S.h += vig('rgba(120,60,255,.3)') + dur(S, R(0, 0, 0), { left: 'auto' }).replace('left:autopx', 'right:70px') + day(S, 6, '#7d3cff').replace('right:70px', 'left:70px;right:auto');
  },
  (S, W) => { // but the turkey: still 100
    kit(S, W); table(S, W, { pie: false }); const { C, lerp, shot } = W;
    C.hero.armL.sh.rotation.set(0, 0, -2.4); C.hero.armR.sh.rotation.set(0, 0, 2.4);
    S.mood = { hero: 'shocked', dad: 'smug' }; S.look = { hero: [0.3, -0.15] };
    AURA.scale.setScalar(1.15 + 0.15 * Math.sin(S.t * 8));
    shot([K + lerp(0.6, 0.55, S.k), lerp(3.0, 2.6, S.k), lerp(4.6, 3.6, S.k)], [K + 0.5, 1.7, -1.0]);
    S.h += vig('rgba(255,212,0,.3)') + dur(S, R(0, 0, 0, 100)) + sparks(S, 0.8) + day(S, 6, '#7d3cff');
  },
  (S, W) => { // twist: 2 AM, mom swaps in a new turkey
    kit(S, W); W.night(0.45); const { C, place, idle, lerp, shot, seg } = W; const q = seg(S.lt, 0.2, 1.6);
    TURK.visible = true; AURA.visible = true;
    place(C.mom, K + lerp(-0.6, 0.4, q), -2.05, 0.15); idle(C.mom, S.t, 2);
    C.mom.armL.sh.rotation.set(-1.25, 0, 0.1); C.mom.armR.sh.rotation.set(-1.25, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.5;
    S.mood = { mom: 'smug' }; S.look = { mom: [0.15, 0] };
    shot([K + lerp(-0.4, 0.1, S.k), 2.7, lerp(3.9, 3.5, S.k)], [K + 0.2, 2.0, -1.6]);
    S.h += vig('rgba(255,90,200,.3)') + W.chip('🌙 2:00 AM', { left: 70, top: 70, col: '#7d3cff' }) + W.pop('🛠 TURKEY REPAIRED +100', seg(S.lt, 1.0, 1.4), 'linear-gradient(90deg,#ff2bd6,#ffb000)', 150) + (seg(S.lt, 0.9, 1.3) > 0 && seg(S.lt, 0.9, 1.3) < 1 ? W.glitch() : '');
  },
  (S, W) => { // dad: so that's why it never breaks
    kit(S, W); table(S, W, { pie: false }); const { C, lerp, shot } = W;
    C.dad.armL.sh.rotation.set(0, 0, -2.6); C.dad.armR.sh.rotation.set(0, 0, 2.6); C.dad.armL.el.rotation.x = C.dad.armR.el.rotation.x = -0.3;
    S.mood = { dad: 'shocked', hero: 'happy' }; S.look = { dad: [-0.2, 0] };
    shot([K + lerp(1.3, 1.1, S.k), 2.7, lerp(3.6, 3.3, S.k)], [K + 1.5, 2.25, -1.1]);
    S.h += dur(S, R(0, 0, 0, 100)) + W.chip("💗 SECRET REPAIR: MOM", { right: 70, top: 760, col: '#ff2bd6' });
  },
  (S, W) => { // hero: mom is the real legendary item (hug)
    kit(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.mom, K, -2.2, 0); place(C.hero, K - 1.25, -1.9, 0.55); place(C.dad, K + 1.25, -1.9, -0.55); [C.mom, C.hero, C.dad].forEach((c, i) => idle(c, S.t, i));
    C.hero.armR.sh.rotation.set(-1.3, 0, 0.6); C.hero.armR.el.rotation.x = -0.5; C.dad.armL.sh.rotation.set(-1.3, 0, -0.6); C.dad.armL.el.rotation.x = -0.5;
    C.mom.armL.sh.rotation.set(0, 0, -2.3); C.mom.armR.sh.rotation.set(0, 0, 2.3);
    S.mood = { hero: 'love', dad: 'happy', mom: 'love' }; S.look = { hero: [0.3, 0], dad: [-0.3, 0] };
    shot([K + lerp(-0.2, 0.2, S.k), 2.9, lerp(5.4, 5.8, S.k)], [K, 2.3, -2.0]);
    const c = seg(S.lt, 0.3, 0.8);
    S.h += vig('rgba(255,212,0,.3)') + sparks(S, 1, ['💛', '⭐', '✨']) + (c > 0 ? `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%) scale(${0.7 + 0.3 * c});opacity:${c};padding:14px 44px;border-radius:24px;background:linear-gradient(135deg,#ffb000,#ff2bd6);border:6px solid #fff3a8;box-shadow:0 0 80px #ffb000;text-align:center;white-space:nowrap"><div style="font:bold 34px 'TeX Gyre Heros Cn';letter-spacing:6px;color:#fff3a8">★ LEGENDARY ITEM ★</div><div style="font:bold 76px 'TeX Gyre Heros Cn';color:#fff;text-shadow:3px 3px 0 #5a0030">💗 MOM · DURABILITY ∞</div></div>` : '');
  },
];
export function endScene(S, W) { kit(S, W); TURK.visible = AURA.visible = true; W.place(W.C.mom, K + 0.4, -2.2, -0.1); W.idle(W.C.mom, S.t, 2); W.pose(W.C.mom, S.t, { mood: 'love' }); W.shot([K + 0.3, 2.8, 5.2], [K + 0.3, 2.0, -1.8], 1.0, 0.02); }
