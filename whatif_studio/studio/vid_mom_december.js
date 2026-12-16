// What if moms had a December stamina bar?
export const meta = {
  question: 'What is <em>YOUR</em> mom’s<br>stamina right now? 1 to 100 🔋',
  send: 'Send this to your mom ❤️',
  thumb: p => `<div class="thumb" style="opacity:${p};top:34px;text-align:right;right:60px;left:auto"><div style="font:900 112px 'Montserrat';line-height:1.04;color:#fff;letter-spacing:-2px;text-shadow:0 8px 0 #b3123a,0 0 40px rgba(0,0,0,.55);padding:0">MOM IN<br><span style="color:#7dffb0;text-shadow:0 8px 0 #0a6a3a,0 0 40px rgba(0,0,0,.5)">DECEMBER</span></div></div>`,
};
const H = 280, K = 40;
const bar = (W, v, o = {}) => W.hpBar(W.C.mom, v, { label: '⚡ STAMINA', col: v > 50 ? '#4be38a' : v > 20 ? '#ffb02b' : '#ff2f4f', w: 600, ...o });
const drop = (S, W, a, b, t0, txt, dx = 250) => { const { lerp, seg, floater, C } = W; const h = seg(S.lt, t0, t0 + 0.4); const v = lerp(a, b, h); return W.meter('⚡ STAMINA', v, v > 50 ? '#4be38a' : '#ffb02b', { left: 960, top: 215, w: 800, flash: h > 0 && h < 1 }) + (h > 0 ? floater(C.mom, txt, seg(S.lt, t0, t0 + 1.4), '#ffe600', 0.1, dx) : ''); };
export const lines = [
  (S, W) => { // hook
    const { C, place, only, idle, homeState, XMAS, PILE, GIFT, carry, lerp, shot } = W; only('HOME'); homeState({ sky: '#3a2a7a' }); XMAS.visible = PILE.visible = true;
    place(C.mom, H + 0.1, -1.5, 0.12); idle(C.mom, S.t * 2); carry(C.mom, GIFT.mom); C.mom.body.rotation.z += Math.sin(S.t * 6) * 0.05;
    S.mood = { mom: 'panic' };
    shot([H + lerp(0.5, 0.2, S.k), 2.35, lerp(3.4, 2.6, S.k)], [H + lerp(0.9, 0.6, S.k), 2.15, -1.5]);
    const sh = Math.sin(S.t * 45) * 5; S.h += W.chip('📅 DEC 24', { top: 60 }) + `<div style="transform:translateX(${sh}px)">` + W.meter('⚡ STAMINA', 4, '#ff2f4f', { left: 480, top: 220, w: 800, flash: Math.sin(S.t * 14) > 0 }) + '</div>';
  },
  (S, W) => { // wrapping
    const { C, place, only, idle, homeState, XMAS, PILE, floorSit, lerp, shot } = W; only('HOME'); homeState({ sky: '#8fdcff' }); XMAS.visible = PILE.visible = true;
    place(C.mom, H + 0.2, -1.3, 0.1); floorSit(C.mom); idle(C.mom, S.t); const w = Math.sin(S.t * 12) * 0.25; C.mom.armL.sh.rotation.set(-0.9 + w, 0, 0.05); C.mom.armR.sh.rotation.set(-0.9 - w, 0, -0.05); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.7;
    S.mood = { mom: 'nervous' };
    shot([H + lerp(-0.6, 0.4, S.k), 2.3, 3.7], [H + 0.25, 1.65, -1.3]);
    S.h += W.chip('📅 DEC 1') + W.chip('🎁 GIFTS LEFT: ' + Math.round(lerp(40, 27, S.k)), { right: 70, col: '#ff5ad0' }) + drop(S, W, 100, 70, 1.3, '-30');
  },
  (S, W) => { // costume
    const { C, place, only, idle, lerp, shot, seg } = W; only('KIT');
    place(C.hero, K - 1.2, -2.2, 0.65); idle(C.hero, S.t); const f = Math.sin(S.t * 13) * 0.2; C.hero.armL.sh.rotation.set(0, 0, -2.2 + f); C.hero.armR.sh.rotation.set(0, 0, 2.2 + f); C.hero.armL.el.rotation.set(0, 0, -0.5); C.hero.armR.el.rotation.set(0, 0, 0.5);
    place(C.mom, K + 1.2, -2.7, -0.45); idle(C.mom, S.t, 1); C.mom.armL.sh.rotation.set(0, 0, -0.5); C.mom.armR.sh.rotation.set(0, 0, 0.5); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -1.7; C.mom.head.rotation.x = -0.08;
    S.mood = { hero: 'panic', mom: 'shocked' };
    shot([K + lerp(-0.2, 0.2, S.k), 2.45, 2.8], [K + 0.05, 2.35, -2.4]);
    S.h += W.chip('📅 DEC 11') + drop(S, W, 70, 45, 1.2, '-25', 200) + W.chip('❗ SIDE QUEST: COSTUME · 8 AM', { right: 70, top: 60, col: '#ff4a5a' });
  },
  (S, W) => { // cooked for twelve
    const { C, place, only, idle, walk, lerp, shot } = W; only('KIT');
    [['dad', -1.1, 0.12], ['sis', 0, 0], ['hero', 1.1, -0.12]].forEach(([n, x, r], i) => { place(C[n], K + x, -2.45, r, { seated: true }); idle(C[n], S.t, i); C[n].armL.sh.rotation.set(-0.9, 0, 0); C[n].armR.sh.rotation.set(-0.9 - Math.max(0, Math.sin(S.t * 8 + i)) * 0.5, 0, -0.1); C[n].armL.el.rotation.x = -0.8; C[n].armR.el.rotation.x = -1.1; });
    const x = lerp(3.6, 1.95, S.k); place(C.mom, K + x, -0.7, -0.95); walk(C.mom, S.t, 13); C.mom.armL.sh.rotation.set(-1.0, 0, 0); C.mom.armR.sh.rotation.set(-1.0, 0, 0); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.7; W.POT.visible = true; W.FEAST.visible = true;
    S.mood = { dad: 'happy', sis: 'happy', hero: 'happy', mom: 'nervous' }; S.look = { mom: [0.35, 0] };
    shot([K + lerp(0.1, 0.6, S.k), 2.8, 4.0], [K + 0.6, 2.0, -1.5]);
    S.h += W.chip('📅 DEC 20') + W.chip('🪑 TIMES MOM SAT DOWN: 0', { right: 70, col: '#ff5ad0' }) + W.meter('⚡ STAMINA', lerp(45, 12, W.seg(S.lt, 0.8, S.span - 0.3)), '#ffb02b', { left: 960, top: 215, w: 760 });
  },
  (S, W) => { // one percent
    const { C, place, only, idle, homeState, XMAS, night, lerp, shot } = W; only('HOME'); homeState({ sky: '#3a2a7a' }); XMAS.visible = true; night(0.6);
    place(C.mom, H + 1.15, -2.6, -0.08); idle(C.mom, S.t * 0.6); C.mom.head.rotation.x = 0.1; C.mom.body.rotation.x = 0.08; C.mom.armL.sh.rotation.set(-0.75, 0, 0.3); C.mom.armR.sh.rotation.set(-0.75, 0, -0.3); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.9;
    S.mood = { mom: 'love' };
    shot([H + 0.95, 2.35, lerp(1.2, 0.6, S.k)], [H + 0.75, 2.2, -2.7], undefined, 0.002);
    S.h += W.chip('📅 DEC 23 · 11:58 PM') + bar(W, 1, { flash: Math.sin(S.t * 12) > 0 });
  },
  (S, W) => { // list
    const { C, place, only, idle, homeState, XMAS, night, lerp, shot, seg } = W; only('HOME'); homeState({ sky: '#3a2a7a' }); XMAS.visible = true; night(0.7); W.PAPER.visible = true;
    place(C.hero, H - 1.2, -2.2, 0.35); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.9, 0, 0.2); C.hero.armR.sh.rotation.set(-0.9, 0, -0.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.9; C.hero.head.rotation.x = 0.2 * (1 - seg(S.lt, S.span * 0.55, S.span * 0.7));
    S.mood = { hero: S.lt > S.span * 0.5 ? 'sad' : 'neutral' };
    shot([H + lerp(-0.3, -0.5, S.k), 2.3, 1.5], [H - 0.35, 1.95, -2.2], undefined, 0.002);
    const rows = [['👨', 'Dad', 1], ['👧', 'Sister', 1], ['👦', 'Me', 1], ['🐶', 'Dog', 1], ['👩', 'Mom', 0]]; const n = S.lt / S.span * 9;
    S.h += `<div style="position:absolute;right:110px;top:90px;width:660px;padding:30px 36px;border-radius:26px;background:linear-gradient(160deg,#fffdf2,#ffe9c7);box-shadow:0 20px 60px rgba(0,0,0,.45);transform:rotate(2deg);color:#3a1a50"><div style="font:900 50px 'Montserrat';color:#d8103f;margin-bottom:10px">MOM’S GIFT LIST</div>${rows.map(([a, b, ok], i) => { const on = n > i, last = !ok; return `<div style="display:flex;align-items:center;gap:20px;font:800 48px 'Poppins';padding:8px 18px;margin:6px 0;border-radius:14px;opacity:${on ? 1 : 0.15};background:${last && on ? '#ffd0d8' : 'transparent'};${last && on ? 'box-shadow:0 0 0 4px #ff2f4f' : ''}"><span>${a}</span>${b}<span style="margin-left:auto;color:${ok ? '#0fae5c' : '#ff2f4f'}">${ok ? '🎁 ✔' : 'nothing'}</span></div>`; }).join('')}</div>`;
  },
  (S, W) => { // sit down mom
    const { C, place, only, idle, homeState, XMAS, GIFT, carry, lerp, shot } = W; only('HOME'); homeState({ sky: '#ffb0d0' }); XMAS.visible = true;
    place(C.mom, H + 2.6, -3.15, -0.2, { seated: true }); idle(C.mom, S.t, 1); C.mom.armL.sh.rotation.set(-0.6, 0, 0.1); C.mom.armR.sh.rotation.set(-0.6, 0, -0.1); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.8;
    place(C.hero, H + 0.7, -1.9, 0.75); idle(C.hero, S.t); carry(C.hero, GIFT.hero); C.hero.body.rotation.x = 0.06;
    S.mood = { hero: 'happy', mom: 'shocked' };
    shot([H + lerp(1.6, 1.8, S.k), 2.4, 2.0], [H + 1.6, 1.95, -2.6]);
    S.h += W.chip('📅 DEC 24') + bar(W, 1, {});
  },
  (S, W) => { // restored
    const { C, place, only, homeState, XMAS, GIFT, carry, dog, seg, lerp, shot, pop } = W; only('HOME'); family(S, W); W.bloom.strength = 0.4; const h = seg(S.lt, 0.2, 1.5);
    shot([H + 2.3, lerp(2.5, 2.7, S.k), lerp(1.9, 2.9, S.k)], [H + 2.45, 2.05, -3.0]);
    S.h += W.meter('⚡ STAMINA', lerp(1, 100, h), '#3dff9a', { left: 960, top: 215, w: 900, flash: h > 0.95 }) + pop('❤️ FULLY RESTORED', seg(S.lt, 1.2, 1.5), 'rgba(230,20,80,.95)', 40) + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${620 + i * 130}px;top:${760 - q * 400}px;font-size:${44 + (i % 3) * 18}px;opacity:${h * (1 - q)}">${i % 2 ? '❤️' : '💛'}</div>`; }).join('');
  },
];
function family(S, W) {
  const { C, place, homeState, XMAS, GIFT, carry, idle, dog } = W; homeState({ sky: '#ffb0d0' }); XMAS.visible = true;
  place(C.mom, H + 2.55, -3.1, 0, { seated: true }); idle(C.mom, S.t); carry(C.mom, GIFT.mom); C.mom.head.rotation.z = Math.sin(S.t * 2) * 0.08;
  place(C.hero, H + 1.15, -2.85, 0.45); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(-0.7, 0, 0.8); C.hero.armR.el.rotation.x = -0.4;
  place(C.sis, H + 4.15, -2.95, -0.45); idle(C.sis, S.t, 2); C.sis.armL.sh.rotation.set(-0.7, 0, -0.8); C.sis.armL.el.rotation.x = -0.4;
  dog(H + 4.0, -1.7, -0.35, S.t, { mode: 'sit', tilt: 0.15 });
  S.mood = { mom: 'love', hero: 'happy', sis: 'happy' };
}
export function endScene(S, W) {
  W.only('HOME'); family(S, W); for (const n of ['mom', 'hero', 'sis']) W.pose(W.C[n], S.t, { mood: 'love' });
  W.shot([282.3, 2.7, 2.6], [282.35, 1.75, -3.0], 1.0, 0.02);
}
