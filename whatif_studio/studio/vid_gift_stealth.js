// What if parents had a stealth mode (hiding gifts)?
export const meta = {
  question: 'How old were <em>YOU</em> when<br>you found the gifts? 🎁',
  send: 'Send this to your mom or dad 🤫',
  thumb: p => `<div class="thumb" style="opacity:${p};top:40px;text-align:left;left:56px"><div style="font:italic 900 124px 'Fira Sans';line-height:1;letter-spacing:2px;color:#0b1030;background:linear-gradient(90deg,#3dff9a,#b6ff3d);padding:12px 44px 16px;transform:skewX(-8deg) rotate(-2deg);border:6px solid #fff;box-shadow:0 0 60px rgba(61,255,154,.7)">PARENTS: STEALTH MODE</div></div>`,
};
const H = 280, B = 0;
const kid = W => { const c = W.C.hero; c.root.scale.setScalar(0.72); return c; };
const noise = (W, v, o = {}) => W.meter('🔊 NOISE', v, v > 75 ? '#ff2f4f' : v > 40 ? '#ffb02b' : '#3dff9a', { left: 960, top: 100, w: 760, ...o });
const status = (W, t, col = '#3dff9a', o = {}) => W.chip(t, { right: 60, top: 60, col, ...o });
const tip = (ch, t, sp = 5) => { // exaggerated tiptoe
  const s = Math.sin(t * sp), a = Math.max(0, s), b = Math.max(0, -s); ch.legs[0].hip.rotation.x = -a * 1.1; ch.legs[0].knee.rotation.x = a * 1.2; ch.legs[1].hip.rotation.x = -b * 1.1; ch.legs[1].knee.rotation.x = b * 1.2; ch.body.rotation.x = 0.14; ch.body.position.y = -0.92 + Math.abs(s) * 0.05; };
const inBed = (W, up) => { const { BLANKET, floorSit, place } = W; const c = kid(W); if (up) { BLANKET.sit.visible = true; place(c, 3.8, -4.75, 0); floorSit(c); c.root.position.y = 0.72; } else { BLANKET.lie.visible = true; place(c, 3.8, -3.4, 0); c.root.rotation.x = -1.3; c.root.position.y = 1.12; } return c; };
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 220px 40px ${c}"></div>`;
export const lines = [
  (S, W) => { // hook
    const { C, place, only, homeState, XMAS, GIFT, HATS, carry, night, lerp, shot } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = true; night(0.6); HATS.dad.visible = HATS.mom.visible = true; W.TILES.visible = true;
    const x = lerp(0, 0.5, S.k); place(C.dad, H + 1.0 + x, -1.5, 0.45); tip(C.dad, S.t, 5); carry(C.dad, GIFT.dad); place(C.mom, H - 0.75 + x, -1.9, 0.4); tip(C.mom, S.t + 0.5, 5); carry(C.mom, GIFT.mom);
    S.mood = { dad: 'nervous', mom: 'panic' }; const g = Math.sin(S.t * 3) * 0.35; S.look = { dad: [g, 0], mom: [-g, 0] };
    shot([H + lerp(0.3, 0.7, S.k), 2.3, lerp(4.9, 4.2, S.k)], [H + 0.6, 2.45, -1.7]);
    S.h += vig('rgba(20,255,140,.28)') + noise(W, 62 + Math.sin(S.t * 9) * 14, { top: 270, left: 480, w: 800 }) + status(W, '😴 KID: ASLEEP?', '#ffe14a', { top: 236 });
  },
  (S, W) => { // he's asleep, go go go
    const { C, place, only, idle, HATS, night, lerp, shot } = W; only('BED'); night(0.55); W.bloom.strength = 0.15; inBed(W, false); HATS.dad.visible = HATS.mom.visible = true;
    place(C.dad, 1.35, -1.9, 0.15); idle(C.dad, S.t); C.dad.body.rotation.x = 0.06; C.dad.armR.sh.rotation.set(-1.2 + Math.sin(S.t * 10) * 0.15, 0, 0.75); C.dad.armR.el.rotation.x = -0.4; C.dad.armL.sh.rotation.set(-0.9, 0, 0.1); C.dad.armL.el.rotation.x = -1.9;
    place(C.mom, -0.2, -2.6, 0.35); idle(C.mom, S.t, 1); W.carry(C.mom, W.GIFT.mom);
    S.mood = { dad: 'nervous', mom: 'nervous', hero: 'love' };
    C.hero.eyes.forEach(e => e.scale.y = 0.1);
    shot([lerp(1.2, 1.5, S.k), 2.75, 2.1], [1.75, 1.85, -3.0]); S.after = () => C.hero.eyes.forEach(e => e.scale.set(1, 0.08, 1));
    S.h += vig('rgba(20,255,140,.22)') + noise(W, 12 + Math.sin(S.t * 7) * 5, { left: 560, top: 100 }) + status(W, '😴 KID: ASLEEP') + `<div style="position:absolute;left:${1500 + Math.sin(S.t * 2) * 14}px;top:${330 - (S.lt % 2) * 30}px;font:900 84px 'Poppins';color:#fff;text-shadow:0 5px 0 #5a2fff">Z z z</div>`;
  },
  (S, W) => { // squeaky floor
    const { C, place, only, homeState, XMAS, GIFT, HATS, carry, night, lerp, shot, TILES } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = TILES.visible = true; night(0.5); HATS.dad.visible = HATS.mom.visible = true;
    const x = lerp(-0.6, 1.0, S.k); place(C.dad, H + x + 0.6, -0.9, 0.75); tip(C.dad, S.t, 6); carry(C.dad, GIFT.dad); place(C.mom, H + x - 1.3, -1.5, 0.7); tip(C.mom, S.t + 0.4, 6); carry(C.mom, GIFT.mom);
    S.mood = { dad: 'nervous', mom: 'nervous' }; S.look = { dad: [-0.25, 0.15], mom: [-0.2, 0.15] };
    shot([H + lerp(0.2, 0.6, S.k), 3.3, 4.6], [H + 0.45, 1.35, -1.2]);
    S.h += vig('rgba(20,255,140,.25)') + noise(W, 30 + Math.abs(Math.sin(S.t * 6)) * 22, { left: 1090, w: 620 }) + W.chip('🎯 STEP 1: AVOID RED TILES', { left: 60, top: 60, col: '#ff4a5a' });
  },
  (S, W) => { // freeze
    const { C, place, only, homeState, XMAS, GIFT, HATS, carry, night, lerp, shot, TILES, seg } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = TILES.visible = true; night(0.55); HATS.dad.visible = HATS.mom.visible = true;
    const j = S.lt < 0.5 ? Math.sin(S.t * 50) * 0.02 : 0; place(C.dad, H + 1.2 + j, -1.0, 0.1); place(C.mom, H - 0.7 + j, -1.4, 0.25); carry(C.mom, GIFT.mom);
    C.dad.legs[0].hip.rotation.x = -1.0; C.dad.legs[0].knee.rotation.x = 1.1; C.dad.armL.sh.rotation.set(0, 0, -1.35); C.dad.armR.sh.rotation.set(0, 0, 1.35); C.dad.armL.el.rotation.set(0, 0, -0.9); C.dad.armR.el.rotation.set(0, 0, 0.9); C.dad.body.rotation.z = 0.08;
    S.mood = { dad: 'panic', mom: 'panic' };
    shot([H + 0.3, 2.3, lerp(4.0, 3.2, W.ease(Math.min(1, S.lt * 2.5)))], [H + 0.3, 2.35, -1.2]);
    const v = lerp(40, 100, seg(S.lt, 0, 0.35)); S.h += vig(`rgba(255,20,60,${0.35 + 0.2 * Math.sin(S.t * 16)})`) + noise(W, v, { flash: true, left: 960, top: 90, w: 980 }) + W.pop('🥶 FREEZE!', seg(S.lt, S.span * 0.55, S.span * 0.62), 'rgba(0,150,255,.94)', 165);
  },
  (S, W) => { // lamp
    const { C, place, only, idle, homeState, XMAS, night, SHADE, lerp, shot, seg } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = true; night(0.45); SHADE.visible = true;
    place(C.dad, H + 1.0, -1.9, 0.1); C.dad.armL.sh.rotation.set(0, 0, -0.18); C.dad.armR.sh.rotation.set(0, 0, 0.18);
    const c = kid(W); place(c, H - 0.75, -1.2, 0.95); idle(c, S.t, 1); c.body.rotation.z = Math.sin(S.t * 2) * 0.06; c.armR.sh.rotation.set(-1.9, 0, 0.1); c.armR.el.rotation.x = -1.6;
    S.mood = { dad: 'nervous', hero: 'smug' }; S.look = { hero: [0, -0.18] };
    shot([H + lerp(0.1, 0.3, S.k), 2.3, lerp(2.6, 2.1, S.k)], [H + 0.3, 2.0, -1.7]);
    S.h += W.meter('💡 DISGUISE', lerp(70, 99, seg(S.lt, 0.2, 1.2)), '#ffd23f', { left: 1400, top: 110, w: 800 }) + W.chip('🧃 KID: GETTING WATER', { left: 60, top: 70, col: '#ff4a5a' });
  },
  (S, W) => { // mission passed
    const { C, place, only, idle, homeState, XMAS, PILE, night, HATS, lerp, shot, seg } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = true; night(0.75); HATS.dad.visible = HATS.mom.visible = true;
    const u = Math.abs(Math.sin(S.t * 7)) * 0.1; place(C.dad, H + 1.75, -2.3, -0.35); place(C.mom, H + 0.35, -2.3, 0.35); idle(C.dad, S.t); idle(C.mom, S.t, 1); C.dad.root.position.y = C.mom.root.position.y = u;
    C.dad.armL.sh.rotation.set(-0.5, 0, -2.35); C.mom.armR.sh.rotation.set(-0.5, 0, 2.35); C.dad.armR.sh.rotation.set(0, 0, 1.9); C.mom.armL.sh.rotation.set(0, 0, -1.9); C.dad.armR.el.rotation.set(0, 0, 0.8); C.mom.armL.el.rotation.set(0, 0, -0.8);
    S.mood = { dad: 'happy', mom: 'happy' };
    shot([H + 0.9, lerp(2.3, 2.5, S.k), lerp(2.2, 2.9, S.k)], [H + 1.05, 2.15, -2.3]);
    S.h += `<div style="position:absolute;left:0;right:0;top:${lerp(-40, 40, seg(S.lt, 0.1, 0.4))}px;text-align:center;opacity:${seg(S.lt, 0.1, 0.3)}"><span style="font:400 128px 'Anton';letter-spacing:6px;color:#ffe14a;text-shadow:0 8px 0 #8a3a00,0 0 50px rgba(255,200,40,.7)">MISSION PASSED</span></div>` + W.chip('🎁 GIFTS HIDDEN 12/12', { left: 60, top: 260, col: '#3dff9a' }) + status(W, '👀 WITNESSES: 0', '#3dff9a', { top: 260 });
  },
  (S, W) => { // the kid was awake
    const { C, place, only, homeState, XMAS, night, lerp, shot, seg } = W; only('HOME'); homeState({ sky: '#1c1466' }); XMAS.visible = true; night(0.6);
    const c = kid(W), up = seg(S.lt, 0.1, 0.5); place(c, H + 2.85, -4.75, 0); c.root.position.y = lerp(-0.9, 0.42, up); c.armL.sh.rotation.set(-1.5, 0, -0.1); c.armR.sh.rotation.set(-1.5, 0, 0.1); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.5;
    S.mood = { hero: 'smug' }; S.look = { hero: [Math.sin(S.t * 2.6) * 0.45, 0.05] };
    shot([H + 2.6, 2.3, lerp(0.4, -1.2, S.k)], [H + 2.65, 2.15, -4.5], undefined, 0.002);
    const n = Math.min(7, 1 + Math.floor(Math.max(0, S.lt - S.d * 0.45) / (S.d * 0.5) * 7)); S.h += vig('rgba(160,40,255,.4)') + (S.lt < 0.3 ? W.glitch() : '') + W.banner('🕵️ KID STEALTH: LV 99', seg(S.lt, 0.35, 0.6), '#ffe14a').replace('top:120px', '').replace('style="', 'style="top:50px;') + W.chip(`📅 YEARS HE KNEW: ${n}`, { left: 70, top: 260, col: '#ff5ad0' });
  },
  (S, W) => { // don't tell them
    const { C, only, night, lerp, shot, seg } = W; only('BED'); night(0.7); W.bloom.strength = 0.15; const c = inBed(W, true); W.idle(c, S.t); c.armR.sh.rotation.set(-1.35, 0, -0.25); c.armR.el.rotation.set(-1.75, 0, 0); c.armL.sh.rotation.set(-0.9, 0, -0.75); c.armL.el.rotation.x = -0.5;
    S.mood = { hero: 'happy' }; S.look = { hero: [0, 0.02] };
    shot([lerp(3.5, 3.65, S.k), 2.6, lerp(-1.0, -1.7, S.k)], [3.72, 2.15, -4.6], undefined, 0.002);
    S.h += W.pop('🤫 SECRET KEPT: 7 YEARS', seg(S.lt, 0.5, 0.8), 'rgba(140,40,240,.94)', 44);
  },
];
export function endScene(S, W) {
  const { C, only, night, shot } = W; only('BED'); night(0.7); W.bloom.strength = 0.15; const c = inBed(W, true); W.idle(c, S.t); c.armR.sh.rotation.set(-1.35, 0, -0.25); c.armR.el.rotation.set(-1.75, 0, 0); c.armL.sh.rotation.set(-0.9, 0, -0.75); c.armL.el.rotation.x = -0.5;
  W.pose(c, S.t, { mood: 'happy' }); shot([3.65, 2.6, -1.7], [3.72, 2.15, -4.6], 1.0, 0.02);
}
