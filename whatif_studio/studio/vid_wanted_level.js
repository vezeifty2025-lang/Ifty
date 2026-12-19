// What if sneaking home late gave you a wanted level?
export const meta = {
  question: 'Who covered for <em>YOU</em><br>as a kid? 🤫',
  send: 'Send this to your dad 😎',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:250px;left:80px;text-align:left"><div style="font:400 150px 'Anton';line-height:.95;color:#fff;letter-spacing:3px;transform:skewX(-10deg) rotate(-3deg);-webkit-text-stroke:6px #0a0a14;text-shadow:10px 10px 0 #0a0a14,0 0 50px rgba(0,180,255,.8)">WANTED<br><span style="color:#ffe14a">AT 2 A.M.</span></div><div style="margin-top:14px;font:900 66px 'DejaVu Sans';color:#ffe14a;letter-spacing:10px;text-shadow:0 0 24px #ffb000,4px 4px 0 #0a0a14">★★★★★</div></div>`,
};
const H = 280;
const SKY = '#140c48';
// GTA style wanted stars, top right
const stars = (n, p = 1, flash = false, grey = false) => `<div style="position:absolute;right:70px;top:70px;opacity:${p};font:900 92px 'DejaVu Sans';letter-spacing:6px;-webkit-text-stroke:4px #0a0a14;filter:drop-shadow(0 0 18px ${grey ? '#000' : '#ffb000'})">${[0, 1, 2, 3, 4].map(i => `<span style="color:${i < n ? (flash && i === n - 1 ? '#fff6a0;text-shadow:0 0 30px #fff' : '#ffe14a') : '#3a3550'}">★</span>`).join('')}</div>`;
const pol = (t, a = 0.35) => { const b = Math.sin(t * 10) > 0; return `<div style="position:absolute;inset:0;box-shadow:inset ${b ? 320 : -320}px 0 260px -60px ${b ? `rgba(255,30,60,${a})` : `rgba(30,90,255,${a})`}"></div>`; };
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const clock = (W, txt = '🕑 2:07 AM') => W.chip(txt, { left: 70, top: 70, col: '#00f0ff' });
const tip = (ch, t, sp = 5) => { const s = Math.sin(t * sp), a = Math.max(0, s), b = Math.max(0, -s); ch.legs[0].hip.rotation.x = -a * 1.0; ch.legs[0].knee.rotation.x = a * 1.1; ch.legs[1].hip.rotation.x = -b * 1.0; ch.legs[1].knee.rotation.x = b * 1.1; ch.body.rotation.x = 0.14; ch.armL.sh.rotation.set(-0.5, 0, -0.9); ch.armR.sh.rotation.set(-0.5, 0, 0.9); ch.armL.el.rotation.set(0, 0, -0.9); ch.armR.el.rotation.set(0, 0, 0.9); };
const home = (W, k = 0.55, open = 0) => { W.only('HOME'); W.homeState({ open, sky: SKY }); W.XMAS.visible = true; W.night(k); };
const passed = (W, p) => `<div style="position:absolute;left:0;right:0;top:${W.lerp(-60, 20, p)}px;text-align:center;opacity:${Math.min(1, p * 2)}"><span style="font:400 140px 'Anton';letter-spacing:6px;color:#ffe14a;-webkit-text-stroke:5px #2a1400;text-shadow:0 9px 0 #8a3a00,0 0 60px rgba(255,200,40,.8)">MISSION PASSED</span><div style="font:900 60px 'Fira Sans';color:#fff;letter-spacing:8px;text-shadow:0 4px 0 #2a1400">RESPECT +</div></div>`;
export const lines = [
  (S, W) => { // hook: sneaking, one star already on, police light vignette
    home(W, 0.5); const { C, place, lerp, shot } = W;
    place(C.hero, H + lerp(-1.2, 0.2, S.k), -1.6, 0.9); tip(C.hero, S.t, 6);
    S.mood = { hero: 'nervous' }; S.look = { hero: [Math.sin(S.t * 3) * 0.4, 0] };
    shot([H + lerp(-0.5, 0.4, S.k), 2.3, lerp(3.4, 2.9, S.k)], [H + lerp(-0.8, 0.2, S.k), 2.2, -1.6]);
    S.h += pol(S.t, 0.3) + stars(1, 1, true) + clock(W);
  },
  (S, W) => { // door, creaky stair, one star
    home(W, 0.5, W.lerp(0.9, 0.5, S.k)); const { C, place, lerp, shot, seg } = W;
    place(C.hero, H - 2.3 + lerp(0, 1.2, S.k), lerp(-4.6, -3.2, S.k), 0.6); tip(C.hero, S.t, 5);
    const c = seg(S.lt, S.span * 0.45, S.span * 0.55);
    if (c > 0 && c < 1) C.hero.root.position.x += Math.sin(S.t * 60) * 0.03;
    S.mood = { hero: c > 0 ? 'panic' : 'nervous' };
    shot([H - 1.3, 2.5, lerp(1.4, 0.8, S.k)], [H - 1.7, 1.9, -4.0]);
    S.h += vig('rgba(40,0,160,.35)') + stars(c > 0 ? 1 : 0, 1, c > 0) + clock(W) + (c > 0 ? W.floater(C.hero, 'CREAK!', seg(S.lt, S.span * 0.45, S.span), '#ff5a3d', -0.6, 160) : '');
  },
  (S, W) => { // hero: nobody is awake
    home(W, 0.5); const { C, place, lerp, shot, idle } = W;
    place(C.hero, H - 0.4, -2.2, 0.25); idle(C.hero, S.t);
    C.hero.armR.sh.rotation.set(-2.2, 0, 0.55); C.hero.armR.el.rotation.set(-1.9, 0, 0); C.hero.armL.sh.rotation.set(-0.3, 0, -0.6);
    S.mood = { hero: 'smug' }; S.look = { hero: [Math.sin(S.t * 2.5) * 0.35, 0] };
    shot([H - 0.1, 2.35, lerp(1.5, 1.1, S.k)], [H - 0.4, 2.25, -2.2]);
    S.h += pol(S.t, 0.18) + stars(1) + clock(W, '🕑 2:08 AM') + W.chip('🤫 STEALTH: 99%', { left: 70, top: 200, col: '#3dff9a' });
  },
  (S, W) => { // kitchen light turns on: three stars
    const { C, place, lerp, shot, seg, night, only } = W; only('KIT'); W.KITT.visible = true;
    const on = seg(S.lt, 0.15, 0.3); night(lerp(0.25, 1.0, on));
    place(C.hero, 40 - 1.6, 0.2, 0.5); C.hero.legs[0].hip.rotation.x = -0.9; C.hero.legs[0].knee.rotation.x = 1.0; C.hero.armL.sh.rotation.set(0, 0, -1.3); C.hero.armR.sh.rotation.set(0, 0, 1.3); C.hero.body.rotation.x = 0.1;
    S.mood = { hero: on > 0.5 ? 'panic' : 'nervous' };
    shot([40 - 0.6, 2.5, lerp(5.6, 4.6, W.ease(Math.min(1, S.lt * 2)))], [40 - 1.1, 2.1, -0.4]);
    const n = on < 0.5 ? 1 : 3;
    S.h += (on < 0.5 ? vig('rgba(0,0,40,.75)') : pol(S.t, 0.32)) + stars(n, 1, on > 0.5) + W.chip('💡 KITCHEN LIGHT: ON', { left: 70, top: 70, col: '#ffe14a' }).replace('padding', `opacity:${on};padding`);
  },
  (S, W) => { // mom's door: five stars
    home(W, 0.6); const { C, place, lerp, shot, seg, cross, idle } = W;
    place(C.mom, H + 2.0, -3.3, -0.6); idle(C.mom, S.t, 1); cross(C.mom);
    place(C.hero, H - 0.7, -1.6, 0.6); C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.body.rotation.z = Math.sin(S.t * 40) * 0.02;
    S.mood = { mom: 'angry', hero: 'panic' }; S.look = { hero: [0.4, 0.05] };
    shot([H + 0.6, 2.35, lerp(4.4, 3.6, S.k)], [H + 0.7, 2.3, -2.4]);
    const n = Math.min(5, 3 + Math.floor(seg(S.lt, 0.2, 1.0) * 2.99));
    S.h += pol(S.t, 0.5) + stars(n, 1, true) + W.banner('🚨 BUSTED?', seg(S.lt, 1.0, 1.3), '#ff2f4f').replace('style="', 'style="top:770px;');
  },
  (S, W) => { // dad: relax, he was with me
    home(W, 0.65); const { C, place, lerp, shot, seg, cross, idle } = W;
    place(C.mom, H + 2.0, -3.3, -0.6); idle(C.mom, S.t, 1); cross(C.mom);
    place(C.dad, H - 0.2, -1.9, 0.5); idle(C.dad, S.t); place(C.hero, H - 1.45, -1.75, 0.6); idle(C.hero, S.t, 2);
    C.dad.armR.sh.rotation.set(0, 0, 2.55); C.dad.armR.el.rotation.set(0, 0, 1.2); C.dad.armL.sh.rotation.set(-0.4, 0, -0.5);
    C.hero.armL.sh.rotation.set(0, 0, -0.25); C.hero.armR.sh.rotation.set(0, 0, 0.25);
    S.mood = { dad: 'smug', mom: 'shocked', hero: 'shocked' }; S.look = { dad: [0.4, 0], hero: [0.4, 0] };
    shot([H + 0.1, 2.35, lerp(3.2, 2.7, S.k)], [H - 0.1, 2.3, -2.2]);
    const n = Math.max(0, 5 - Math.floor(seg(S.lt, 0.6, 1.6) * 5.99));
    S.h += (S.lt < 0.25 ? W.glitch() : '') + (n > 2 ? pol(S.t, 0.2) : vig('rgba(40,255,160,.2)')) + stars(n, 1, false, n === 0) + W.chip('😎 DAD JOINED THE MISSION', { left: 70, top: 70, col: '#3dff9a' });
  },
  (S, W) => { // twist: dad was buying mom's gift
    home(W, 0.7); const { C, place, lerp, shot, seg, idle } = W;
    place(C.dad, H - 0.2, -1.9, -0.9); idle(C.dad, S.t); const g = seg(S.lt, 0.5, 1.2);
    if (g > 0.5) W.carry(C.dad, W.GIFT.dad); else { C.dad.armL.sh.rotation.set(0.6, 0, -0.2); C.dad.armR.sh.rotation.set(0.6, 0, 0.2); }
    place(C.hero, H - 1.6, -1.6, 0.9); idle(C.hero, S.t, 2); C.hero.armR.sh.rotation.set(-1.2, 0, 0.4);
    S.mood = { dad: 'happy', hero: 'happy' }; S.look = { hero: [0.35, -0.15], dad: [-0.3, 0] };
    shot([H - 0.9, 2.45, lerp(3.0, 2.6, S.k)], [H - 0.8, 2.05, -1.8]);
    S.h += vig('rgba(255,60,200,.22)') + stars(0, 1, false, true) + W.chip('🎁 DAD SIDE QUEST: MOM\'S GIFT', { left: 70, top: 70, col: '#ff5ad0' }) + W.chip('🌙 OUT LATE: 2 PLAYERS', { right: 70, top: 200, col: '#00f0ff' });
  },
  (S, W) => { // mission passed: co-op
    home(W, 0.8); const { C, place, lerp, shot, seg, idle } = W;
    place(C.dad, H + 0.35, -2.0, -0.6); place(C.hero, H - 0.95, -2.0, 0.6); idle(C.dad, S.t); idle(C.hero, S.t, 1); W.carry(C.dad, W.GIFT.dad);
    const u = Math.abs(Math.sin(S.t * 7)) * 0.08; C.hero.root.position.y = u;
    C.hero.armR.sh.rotation.set(-0.3, 0, 2.6); C.hero.armR.el.rotation.set(0, 0, 0.5); C.hero.armL.sh.rotation.set(0, 0, -0.4);
    S.mood = { dad: 'happy', hero: 'happy' };
    shot([H - 0.3, 2.6, lerp(4.0, 4.5, S.k)], [H - 0.3, 2.55, -2.0]);
    S.h += vig('rgba(255,210,60,.2)') + passed(W, seg(S.lt, 0.1, 0.4)) + W.chip('🤝 CO-OP UNLOCKED', { left: 70, top: 800, col: '#3dff9a' }).replace('top:800px', 'top:640px');
  },
];
export function endScene(S, W) {
  home(W, 0.8); const { C, place, idle, shot } = W;
  place(C.dad, H + 0.35, -2.0, -0.6); place(C.hero, H - 0.95, -2.0, 0.6); idle(C.dad, S.t); idle(C.hero, S.t, 1); W.carry(C.dad, W.GIFT.dad);
  C.hero.armR.sh.rotation.set(-0.3, 0, 2.6); C.hero.armR.el.rotation.set(0, 0, 0.5);
  for (const k of ['dad', 'hero']) W.pose(C[k], S.t, { mood: 'happy' }); shot([H - 0.3, 2.4, 4.3], [H - 0.3, 2.2, -2.0], 1.0, 0.02);
}
