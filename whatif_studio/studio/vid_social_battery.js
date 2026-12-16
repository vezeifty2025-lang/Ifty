// What if introverts had a social battery?
export const meta = {
  question: 'What drains <em>YOUR</em><br>social battery fastest? 🔋',
  send: 'Send this to the friend who gets it 💙',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:230px;text-align:center"><div style="font:900 122px 'Inter';letter-spacing:-5px;line-height:1;color:#fff;-webkit-text-stroke:0;background:rgba(10,8,50,.82);border-radius:34px;border:7px solid #00e5ff;padding:14px 50px 22px;box-shadow:0 0 70px rgba(0,229,255,.75)">SOCIAL BATTERY <span style="color:#ff3d5a">1%</span></div></div>`,
};
const H = 280, K = 40;
const batt = (val, { left = 960, top = 60, s = 1, flash = 1, bolt = false } = {}) => { const c = val > 50 ? '#3dff9a' : val > 20 ? '#ffc43d' : '#ff2f4f'; return `<div style="position:absolute;left:${left}px;top:${top}px;transform:translateX(-50%) scale(${s});transform-origin:50% 0;display:flex;align-items:center;gap:22px"><div style="position:relative;width:330px;height:120px;border:9px solid #fff;border-radius:28px;background:rgba(14,10,50,.85);padding:9px;box-sizing:border-box;box-shadow:0 0 50px ${c}"><div style="height:100%;width:${Math.max(4, val)}%;border-radius:14px;background:${c};opacity:${flash}"></div><div style="position:absolute;right:-28px;top:32px;width:17px;height:38px;border-radius:0 10px 10px 0;background:#fff"></div>${bolt ? '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:70px Noto Color Emoji">⚡</div>' : ''}</div><div style="margin-left:18px;font:900 96px 'Inter';letter-spacing:-3px;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.4),0 0 30px ${c}">${Math.round(val)}%</div></div>`; };
const tag = `<div style="position:absolute;left:50%;top:22px;transform:translateX(-50%);font:900 32px 'Inter';letter-spacing:5px;color:#fff;background:rgba(14,10,50,.85);padding:3px 22px;border-radius:14px">SOCIAL BATTERY</div>`;
const B = (v, o = {}) => tag + batt(v, { top: 72, ...o });
const crowd = (S, W, list) => { for (const [n, x, z, r, p] of list) { W.place(W.C[n], H + x, z, r); W.dance(W.C[n], S.t, p); if (x > 0.7 && z < -2.5) W.C[n].root.position.y += 0.72; } };
const base = W => { W.only('HOME'); W.homeState({ sky: '#2a1070' }); };
export const lines = [
  (S, W) => { // hook
    const { C, place, idle, party, lerp, shot } = W; base(W); party(S.t); crowd(S, W, [['friend', -0.85, -2.1, 0.3, 0], ['bully', 2.3, -2.2, -0.3, 1.5], ['sis', -2.5, -3.0, 0.4, 3], ['date', 3.9, -3.0, -0.4, 4.2]]);
    place(C.hero, H + 0.75, -1.1, 0); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.75, 0, 0.1); C.hero.armR.sh.rotation.set(-0.75, 0, -0.1); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.5; C.hero.body.rotation.z += Math.sin(S.t * 30) * 0.012;
    S.mood = { hero: 'panic', friend: 'happy', bully: 'happy', sis: 'happy', date: 'happy' };
    shot([H + 0.75, 2.35, lerp(4.4, 3.5, S.k)], [H + 0.75, 2.1, -1.5]);
    S.h += B(S.t < 2.6 ? 1 : 1, { flash: 0.6 + 0.4 * Math.sin(S.t * 14), s: 1.1 });
  },
  (S, W) => { // you came
    const { C, place, idle, party, lerp, shot } = W; base(W); party(S.t); crowd(S, W, [['bully', 3.2, -3.4, -0.3, 1.5], ['sis', 1.75, -3.9, 0, 3], ['date', 4.4, -3.6, -0.4, 4.2]]);
    place(C.friend, H - 0.5, -1.7, 0.55); idle(C.friend, S.t); C.friend.armL.sh.rotation.set(0, 0, -2.2 + Math.sin(S.t * 10) * 0.2); C.friend.armR.sh.rotation.set(-1.3, 0, 1.1);
    place(C.hero, H + 1.3, -1.5, -0.45); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(0, 0, 0.5); C.hero.armR.el.rotation.set(0, 0, 2.0);
    S.mood = { friend: 'happy', hero: 'nervous', bully: 'happy', sis: 'happy', date: 'happy' };
    shot([H + lerp(0.4, 0.7, S.k), 2.4, 2.5], [H + 0.6, 2.1, -1.8]);
    S.h += B(100) + W.chip('👥 NEW PEOPLE: ' + Math.round(lerp(0, 40, W.seg(S.lt, S.span * 0.35, S.span * 0.9))), { left: 60, top: 70, col: '#ff5ad0' });
  },
  (S, W) => { // small talk
    const { C, place, idle, party, lerp, shot, seg, bubble } = W; base(W); party(S.t); crowd(S, W, [['sis', -1.6, -3.9, 0.2, 3]]);
    place(C.bully, H + 2.35, -2.0, -0.75); idle(C.bully, S.t); C.bully.armR.sh.rotation.set(-1.0, 0, 0.4); C.bully.armR.el.rotation.x = -0.7; place(C.date, H - 0.95, -2.0, 0.75); idle(C.date, S.t, 2); C.date.armL.sh.rotation.set(-1.0, 0, -0.4); C.date.armL.el.rotation.x = -0.7;
    place(C.hero, H + 0.7, -1.7, 0); idle(C.hero, S.t, 1); C.hero.armL.sh.rotation.set(-0.6, 0, 0.1); C.hero.armR.sh.rotation.set(-0.6, 0, -0.1); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.2;
    S.mood = { hero: 'nervous', bully: 'happy', date: 'happy' }; S.look = { hero: [Math.sin(S.t * 5) * 0.5, 0] };
    shot([H + 0.7, 2.4, lerp(3.1, 2.7, S.k)], [H + 0.7, 2.3, -1.9]);
    S.h += B(lerp(100, 80, seg(S.lt, 0.9, 1.3))) + bubble('So... how’s work?', 60, 215, seg(S.lt, 0.05, 0.3)) + bubble('Crazy weather, huh?', 1350, 215, seg(S.lt, 0.5, 0.75));
  },
  (S, W) => { // dancing
    const { C, place, party, lerp, shot, seg } = W; base(W); party(S.t); crowd(S, W, [['friend', -0.9, -2.2, 0.2, 0], ['bully', 2.4, -2.2, -0.2, 1.5], ['sis', -2.5, -2.9, 0.3, 3], ['date', 4.0, -2.9, -0.3, 4.2]]);
    place(C.hero, H + 0.75, -1.5, 0); const s = Math.sin(S.t * 8) > 0 ? 1 : -1; C.hero.armL.sh.rotation.set(0, 0, -0.35 - 0.1 * s); C.hero.armR.sh.rotation.set(0, 0, 0.35 - 0.1 * s); C.hero.body.rotation.z = s * 0.04; 
    S.mood = { hero: 'sad', friend: 'happy', bully: 'happy', sis: 'happy', date: 'happy' };
    shot([H + lerp(-0.1, 1.5, S.k), 2.5, 3.7], [H + 0.75, 1.95, -1.9]);
    S.h += B(lerp(80, 30, seg(S.lt, 1.0, 1.5))) + (S.lt > 1.0 ? `<div class="dmg" style="left:1330px;top:${110 - seg(S.lt, 1.0, 2.2) * 40}px;color:#ffe600">-50</div>` : '');
  },
  (S, W) => { // one percent
    const { C, place, party, lerp, shot } = W; base(W); party(S.t); crowd(S, W, [['friend', -1.3, -3.4, 0.2, 0], ['bully', 2.9, -3.4, -0.2, 1.5]]);
    place(C.hero, H + 0.75, -1.3, 0); C.hero.armL.sh.rotation.set(-2.0, 0, -0.65); C.hero.armR.sh.rotation.set(-2.0, 0, 0.65); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.5; C.hero.body.rotation.z = Math.sin(S.t * 34) * 0.015;
    S.mood = { hero: 'panic', friend: 'happy', bully: 'happy' }; S.look = { hero: [Math.sin(S.t * 6) * 0.5, 0] };
    shot([H + 0.75, 2.35, lerp(2.0, 1.2, S.k)], [H + 0.75, 2.25, -1.4], undefined, 0.003);
    const a = 0.35 + 0.3 * Math.sin(S.t * 14); S.h += `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px rgba(255,20,60,${a})"></div>` + B(1, { flash: 0.6 + 0.4 * Math.sin(S.t * 14) }) + W.chip('🚪 EXIT: 4 m', { left: 60, top: 70, col: '#3dff9a' });
  },
  (S, W) => { // kitchen
    const { C, place, only, walk, idle, night, CUP, lerp, shot, seg, floorSit } = W; only('KIT'); night(0.6); CUP.quiet.visible = true;
    place(C.quiet, K + 1.1, -3.55, -0.15); floorSit(C.quiet); idle(C.quiet, S.t); C.quiet.armR.sh.rotation.set(-0.8, 0, -0.1); C.quiet.armR.el.rotation.x = -1.2;
    const k = seg(S.lt, 0, S.span * 0.5); place(C.hero, K + lerp(-3.6, -1.5, k), -2.7, k < 1 ? 1.2 : 0.75); if (k < 1) walk(C.hero, S.t, 9); else idle(C.hero, S.t); C.hero.body.rotation.x = 0.1;
    S.mood = { hero: k < 1 ? 'sad' : 'shocked', quiet: 'neutral' }; S.look = { quiet: [-0.35 * k, -0.1 * k] };
    W.KITT.visible = false; shot([K + lerp(-0.1, 0.1, S.k), 2.2, 2.2], [K - 0.2, 1.8, -3.2]);
    S.h += B(1, { flash: 0.6 + 0.4 * Math.sin(S.t * 10) });
  },
  (S, W) => { // hey
    const { C, lerp, shot } = W; duo(S, W, false); S.mood = { hero: 'sad', quiet: 'happy' }; S.look = { quiet: [-0.2, -0.02], hero: [0.3, 0] };
    shot([K + lerp(0.4, 0.3, S.k), 1.95, lerp(0.4, 0.0, S.k)], [K + 0.2, 1.75, -3.5], undefined, 0.002);
    S.h += B(3) + W.chip('🤝 QUIET MODE: ON', { left: 60, top: 70, col: '#3dff9a' });
  },
  (S, W) => { // charged
    const { C, lerp, shot, seg } = W; duo(S, W, true); S.mood = { hero: 'love', quiet: 'happy' }; const h = seg(S.lt, 0.1, 1.2);
    shot([K + 0.1, lerp(1.8, 2.0, S.k), lerp(0.0, 0.9, S.k)], [K + 0.1, 1.75, -3.5], undefined, 0.002);
    S.h += B(lerp(3, 100, h), { bolt: true, s: 1.15 }) + [0, 1, 2, 3, 4, 5, 6].map(i => { const q = (S.t * 0.6 + i / 7) % 1; return `<div style="position:absolute;left:${560 + i * 120}px;top:${800 - q * 450}px;font-size:${46 + (i % 3) * 16}px;font-family:Noto Color Emoji;opacity:${h * (1 - q)}">${['⚡', '💙', '💚'][i % 3]}</div>`; }).join('');
  },
];
function duo(S, W, near) {
  const { C, place, only, idle, night, CUP, floorSit } = W; only('KIT'); night(0.7); CUP.quiet.visible = true; W.KITT.visible = false;
  place(C.quiet, K + 0.95, -3.55, -0.25); floorSit(C.quiet); idle(C.quiet, S.t); C.quiet.armR.sh.rotation.set(-0.8, 0, -0.1); C.quiet.armR.el.rotation.x = -1.2; C.quiet.armL.sh.rotation.set(-0.5, 0, -0.2);
  place(C.hero, K - 0.75, -3.55, 0.25); floorSit(C.hero); idle(C.hero, S.t, 1); C.hero.armL.sh.rotation.set(-0.7, 0, 0.05); C.hero.armR.sh.rotation.set(-0.7, 0, -0.05); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6; if (near) { C.hero.head.rotation.z = -0.1; C.quiet.head.rotation.z = 0.1; }
}
export function endScene(S, W) {
  duo(S, W, true); W.pose(W.C.hero, S.t, { mood: 'love' }); W.pose(W.C.quiet, S.t, { mood: 'happy' }); W.shot([40.1, 2.0, 0.5], [40.1, 1.55, -3.5], 1.0, 0.02);
}
