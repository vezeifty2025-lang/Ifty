// What if leaving Mom's house had a weight limit?
import { clay, mesh, rbox, glow } from './engine.js';
import { scene, THREE, C as CAST } from './world.js';
export const meta = {
  question: 'How many boxes does<br><em>YOUR</em> mom pack? 📦',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:auto;right:50px;width:760px;text-align:right"><div style="font:italic 700 84px 'Bitstream Charter';color:#2a0a00;background:#ffd23f;border-radius:18px 18px 0 0;padding:8px 34px">MOM'S HOUSE</div><br><div style="font:italic 700 130px 'Bitstream Charter';color:#fff;background:linear-gradient(135deg,#ff2b6a,#9d1cff);border-radius:0 26px 26px 26px;padding:8px 40px 22px;border:7px solid #ffd23f;text-shadow:5px 5px 0 #3a0030;box-shadow:0 0 90px rgba(255,43,106,.7)">WEIGHT LIMIT</div></div>`,
};
const K = 40, B = 0;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
const TUBC = [['#ff2b5e', '#ffe14a'], ['#00c2ff', '#ffffff'], ['#9d3cff', '#4bffb0'], ['#14c96b', '#ff4f9a'], ['#ff8a1f', '#7df0ff'], ['#ffe14a', '#ff2bd6'], ['#ff4fd8', '#00f0ff']];
const tub = (g, p, i, s = 1) => { const o = new THREE.Group(); o.position.set(...p); o.scale.setScalar(s); g.add(o); const [a, b] = TUBC[i % TUBC.length];
  mesh(rbox(0.78, 0.42, 0.62, 0.08), clay(a, 0.35, { clearcoat: 0.9 }), [0, 0.21, 0], o); mesh(rbox(0.84, 0.1, 0.68, 0.04), clay(b, 0.3, { clearcoat: 0.9 }), [0, 0.46, 0], o); mesh(rbox(0.3, 0.06, 0.1, 0.03), glow(b, 0.8), [0, 0.53, 0], o); return o; };
// stack on hero's back (visible over his head), n tubs
const STACK = new THREE.Group(); CAST.hero.body.add(STACK); STACK.position.set(0, 1.05, -0.72); STACK.visible = false;
const ST = [...Array(7)].map((_, i) => tub(STACK, [((i % 2) - 0.5) * 0.12, i * 0.5, 0], i, 1));
const stack = (n, t = 0, wob = 0) => { STACK.visible = n > 0; ST.forEach((b, i) => { b.visible = i < n; b.rotation.y = (i % 3 - 1) * 0.15; b.position.x = ((i % 2) - 0.5) * 0.12 + Math.sin(t * 7 + i * 0.6) * wob * i * 0.05; }); STACK.rotation.z = Math.sin(t * 5) * wob * 0.08; };
// floor pile in kitchen
const PILEG = new THREE.Group(); scene.add(PILEG); PILEG.visible = false;
const PL = [[-2.4, 0, -1.6], [-1.5, 0, -1.9], [-2.0, 0.5, -1.7], [-3.2, 0, -1.2], [-2.8, 0.5, -1.4], [-1.7, 0.5, -1.8], [-2.3, 1.0, -1.65], [-3.0, 1.0, -1.3], [-1.9, 1.5, -1.7], [-2.6, 1.5, -1.5], [-3.6, 0, -0.5], [-2.2, 2.0, -1.6]].map(([x, y, z], i) => tub(PILEG, [K + x, y, z], i + 2));
const pile = n => { PILEG.visible = n > 0; PL.forEach((b, i) => b.visible = i < n); };
const reset = () => { stack(0); pile(0); };
// inventory panel, right side
const FOOD = ['🍛', '🍲', '🥘', '🍪', '🥭', '🍚', '🍜', '🥟', '🍰', '🥧', '🧁', '🍯', '🫙', '🍗', '🥮', '🍩'];
function inv(S, n, { w = null, flash = false, empty = false, title = '🎒 INVENTORY', top = 96 } = {}) {
  const wt = w === null ? n / 16 * 100 : w; const col = wt >= 100 ? '#ff2b4f' : wt >= 80 ? '#ff8a1f' : '#3dff9a';
  const cells = [...Array(16)].map((_, i) => `<div style="width:92px;height:92px;border-radius:16px;display:flex;align-items:center;justify-content:center;font:58px Noto Color Emoji;background:${i < n ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.05)'};border:3px solid ${i < n ? col : 'rgba(255,255,255,.15)'};${empty && i < 3 ? 'opacity:.4' : ''}">${i < n ? FOOD[i] : empty && i < 3 ? '🫙' : ''}</div>`).join('');
  const fl = flash && Math.sin(S.t * 16) > 0;
  return `<div style="position:absolute;right:60px;top:${top}px;width:470px;padding:18px 22px 22px;border-radius:26px;background:linear-gradient(160deg,rgba(40,10,70,.93),rgba(10,20,60,.93));border:5px solid ${fl ? '#ff2b4f' : col};box-shadow:0 0 ${fl ? 90 : 50}px ${col}aa">
  <div style="display:flex;justify-content:space-between;font:900 36px 'Fira Sans';color:#ffe14a"><span>${title}</span><span style="color:#fff">${n}/16</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,92px);gap:12px;margin-top:12px">${cells}</div>
  <div style="margin-top:16px;font:900 32px 'Fira Sans';color:#fff;display:flex;justify-content:space-between"><span>⚖️ WEIGHT</span><span style="color:${col}">${Math.round(wt)}%</span></div>
  <div style="margin-top:8px;height:26px;border-radius:13px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:${Math.min(100, wt)}%;background:${col};box-shadow:0 0 20px ${col}"></i></div></div>`;
}
const kit = (S, W) => { const { only } = W; only('KIT'); reset(); };
export const lines = [
  (S, W) => { // hook: towering stack already on his back, weight 98% flashing
    kit(S, W); const { C, place, idle, lerp, shot, cross } = W; stack(6, S.t, 0.8); pile(4);
    place(C.hero, K - 0.4, -0.6, 0.3); idle(C.hero, S.t); C.hero.body.rotation.x = 0.1; C.hero.armL.sh.rotation.set(-0.3, 0, -0.5); C.hero.armR.sh.rotation.set(-0.3, 0, 0.5);
    place(C.mom, K + 1.3, -1.2, -0.45); idle(C.mom, S.t, 2); cross(C.mom);
    S.mood = { hero: 'panic', mom: 'smug' }; S.look = { mom: [-0.3, 0] };
    shot([K + lerp(1.0, 0.9, S.k), 2.8, lerp(5.5, 5.1, S.k)], [K + 0.9, 2.45, -0.9]);
    S.h += vig(`rgba(255,40,80,${0.2 + 0.12 * Math.sin(S.t * 10)})`) + inv(S, 15, { w: 98, flash: true });
  },
  (S, W) => { // just one bag
    kit(S, W); const { C, place, idle, lerp, shot, PACK } = W; PACK.visible = true;
    place(C.hero, K - 0.4, -0.6, 0.35); idle(C.hero, S.t); C.hero.armR.sh.rotation.set(-0.3, 0, 2.4); C.hero.armR.el.rotation.z = 0.5;
    place(C.mom, K + 1.3, -1.2, -0.45); idle(C.mom, S.t, 2);
    S.mood = { hero: 'happy', mom: 'neutral' }; S.look = { hero: [0.3, 0], mom: [-0.3, 0] };
    shot([K + lerp(0.9, 0.8, S.k), 2.45, lerp(4.8, 4.4, S.k)], [K + 0.9, 2.1, -0.9]);
    S.h += inv(S, 1, { w: 8 });
  },
  (S, W) => { // plus twelve boxes, slots fill
    kit(S, W); const { C, place, idle, lerp, shot, seg, floater } = W; const n = Math.round(lerp(1, 13, seg(S.lt, 0.1, S.span - 0.3))); pile(Math.min(12, n - 1));
    place(C.hero, K - 0.4, -0.6, 0.35); idle(C.hero, S.t); W.PACK.visible = true;
    place(C.mom, K + 1.3, -1.2, -0.5); idle(C.mom, S.t, 2); C.mom.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.08;
    S.mood = { hero: 'shocked', mom: 'love' }; S.look = { hero: [-0.4, -0.1] };
    shot([K + lerp(-0.6, -0.9, S.k), 2.6, lerp(5.6, 5.2, S.k)], [K - 0.8, 1.6, -1.0]);
    S.h += inv(S, n, { w: n / 13 * 90 }) + floater(C.mom, `+${n - 1} 🍲`, (S.lt * 1.2) % 1, '#ffd23f', 0.3);
  },
  (S, W) => { // over-encumbered, walking speed: grandpa
    kit(S, W); const { C, place, walk, lerp, shot, seg } = W; stack(6, S.t, 0.5);
    place(C.hero, K - 1.6 + S.lt * 0.25, -0.4, 1.3); walk(C.hero, S.t * 0.25, 1); C.hero.body.rotation.x = 0.18; C.hero.head.rotation.x = -0.1;
    S.mood = { hero: 'panic' };
    shot([K + lerp(-0.2, 0.2, S.k), 2.7, 5.4], [K - 1.0, 2.4, -0.4]);
    S.h += vig('rgba(255,30,30,.3)') + inv(S, 15, { w: 99, flash: true }) + W.banner('⚠️ OVER-ENCUMBERED', seg(S.lt, 0.1, 0.4), '#ff2b4f').replace('style="', 'style="left:36%;top:96px;') + W.chip('🐢 SPEED: GRANDPA', { left: 70, top: 660, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // I can't even move
    kit(S, W); const { C, place, idle, lerp, shot } = W; stack(6, S.t, 1.2);
    place(C.hero, K - 0.6, -0.5, 0.35); idle(C.hero, S.t); C.hero.body.rotation.x = 0.16; C.hero.root.position.x += Math.sin(S.t * 30) * 0.02;
    C.hero.armL.sh.rotation.set(-0.3, 0, -1.6 + Math.sin(S.t * 12) * 0.3); C.hero.armR.sh.rotation.set(-0.3, 0, 1.6 - Math.sin(S.t * 12) * 0.3);
    S.mood = { hero: 'panic' };
    shot([K + lerp(-0.2, -0.4, S.k), 2.6, lerp(5.0, 4.6, S.k)], [K - 0.5, 2.5, -0.6]);
    S.h += vig('rgba(255,30,30,.3)') + inv(S, 15, { w: 99, flash: true });
  },
  (S, W) => { // she adds one more box: FULL
    kit(S, W); const { C, place, idle, lerp, shot, seg } = W; const p = seg(S.lt, 0.5, 1.0); stack(p > 0.5 ? 7 : 6, S.t, 0.9);
    place(C.hero, K - 0.6, -0.5, 0.45); idle(C.hero, S.t); C.hero.body.rotation.x = 0.2;
    place(C.mom, K + 0.6, -1.4, -0.7); idle(C.mom, S.t, 2); C.mom.armL.sh.rotation.set(0, 0, -2.6 + p * 0.3); C.mom.armR.sh.rotation.set(0, 0, 2.6 - p * 0.3);
    S.mood = { hero: 'shocked', mom: 'smug' }; S.look = { mom: [-0.4, 0.15] };
    shot([K + lerp(0.8, 0.7, S.k), 2.9, lerp(5.5, 5.1, S.k)], [K + 0.7, 2.6, -1.0]);
    S.h += inv(S, 16, { w: 100, flash: p >= 1 }) + W.banner('🔒 INVENTORY FULL', seg(S.lt, 1.0, 1.3), '#ff2b4f').replace('style="', 'style="left:36%;top:96px;');
  },
  (S, W) => { // one week later, empty
    const { C, place, only, idle, lerp, shot, seg } = W; only('BED'); reset(); W.bloom.strength = 0.15; W.night(0.5);
    place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.body.rotation.x = 0.15; C.hero.head.rotation.x = 0.2;
    S.mood = { hero: 'sad' };
    shot([lerp(0.7, 1.0, S.k), 2.6, lerp(0.9, 0.5, S.k)], [3.3, 1.85, -3.7], undefined, 0.004);
    S.h += vig('rgba(30,30,150,.5)') + inv(S, 0, { w: 0, empty: true }) + W.chip('📅 1 WEEK LATER', { left: 70, top: 96, col: '#9a96c0' }).replace('padding', `opacity:${seg(S.lt, 0.05, 0.3)};padding`);
  },
  (S, W) => { // Mom? can you send more? (loop)
    const { C, place, only, idle, lerp, shot, seg } = W; only('BED'); reset(); W.bloom.strength = 0.15; W.night(0.6);
    place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.armR.sh.rotation.set(-0.3, 0, 2.9); C.hero.armR.el.rotation.z = 2.0;
    S.mood = { hero: 'smug' };
    shot([lerp(1.0, 1.2, S.k), 2.5, lerp(0.6, 0.3, S.k)], [3.3, 1.9, -3.7], undefined, 0.004);
    S.h += inv(S, 0, { w: 0, empty: true }) + W.chip('📞 CALLING MOM…', { left: 70, top: 96, col: '#ff4fa0' }) + `<div class="pop" style="top:620px;left:22%;background:linear-gradient(90deg,#ff2b6a,#9d1cff);font-size:64px;opacity:${seg(S.lt, 0.8, 1.1)}">🔁 REFILL REQUEST</div>`;
  },
];
export function endScene(S, W) {
  const { C, place, only, idle } = W; only('KIT'); reset(); pile(8); stack(3, S.t, 0.3);
  place(C.hero, K - 0.67, -1.0, 0.8); place(C.mom, K + 0.67, -1.0, -0.8); idle(C.hero, S.t); idle(C.mom, S.t, 1);
  for (const [c, s] of [[C.mom, 1], [C.hero, -1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
  W.pose(C.hero, S.t, { mood: 'love' }); W.pose(C.mom, S.t, { mood: 'love' }); W.shot([K + 0.3, 2.6, 3.8], [K, 2.1, -1.0], 1.0, 0.02);
}
