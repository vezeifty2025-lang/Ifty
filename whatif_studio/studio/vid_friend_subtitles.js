// What if friends had real subtitles?
export const meta = {
  question: 'What is <em>YOUR</em> friend’s<br>most famous lie? 😂',
  send: 'Send this to the “5 minutes away” friend',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:215px"><div style="font:400 128px 'Anton';letter-spacing:3px;line-height:1.05;color:#12082e;background:#ffe600;padding:6px 44px 12px;transform:rotate(-1.5deg);box-shadow:14px 14px 0 #ff2b8a,0 0 60px rgba(255,230,0,.5)">FRIENDS WITH SUBTITLES</div></div>`,
};
const P = 120, H = 280, K = 40, F = 320;
// the "real subtitle" box: the game UI of this video
const sub = (W, txt, p = 1, col = '#ffe600', top = 48) => `<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center;opacity:${Math.min(1, p * 2)};transform:scale(${0.75 + W.ease(p) * 0.25})"><div style="display:inline-block;font:800 34px 'Poppins';letter-spacing:5px;color:#12082e;background:${col};padding:2px 26px;border-radius:12px 12px 0 0">REAL SUBTITLE: ON</div><br><div style="display:inline-block;font:900 78px 'Fira Sans';color:${col};background:rgba(8,4,26,.92);padding:10px 44px 14px;border-radius:20px;border:5px solid ${col};box-shadow:0 0 50px ${col}88;white-space:nowrap">[ ${txt} ]</div></div>`;
const bench = (c, x, ry = 0) => W => { W.place(c, P + x, -1.02, ry, { seated: true }); c.root.position.y = 0.1; };
export const lines = [
  (S, W) => { // hook
    const { C, place, only, idle, parkMode, lerp, shot, bubble, cross } = W; only('PARK'); parkMode(true);
    place(C.friend, P - 0.75, 0.5, 0.25); idle(C.friend, S.t); C.friend.armL.sh.rotation.set(-0.3, 0, -0.9); C.friend.armR.sh.rotation.set(-0.3, 0, 0.9); C.friend.armL.el.rotation.set(-0.5, 0, -0.9); C.friend.armR.el.rotation.set(-0.5, 0, 0.9);
    place(C.hero, P + 1.2, 0.35, -0.5); idle(C.hero, S.t, 1); cross(C.hero);
    S.mood = { friend: 'panic', hero: 'angry' }; S.look = { hero: [-0.15, 0] };
    shot([P + lerp(0.3, 0.05, S.k), 2.4, lerp(5.4, 4.8, S.k)], [P + 0.05, 2.3, 0.4]);
    S.h += sub(W, 'READ IT 3 TIMES', 1) + bubble('I never got your text!', 70, 235, 1);
  },
  (S, W) => { // still in bed
    const { C, place, only, idle, floorSit, BLANKET, lerp, shot, seg, chip } = W; only('BED'); W.bloom.strength = 0.15; BLANKET.sit.visible = true;
    place(C.friend, 3.8, -4.75, 0); floorSit(C.friend); C.friend.root.position.y = 0.55; idle(C.friend, S.t); W.FPHONE.visible = true; C.friend.armL.sh.rotation.set(-0.9, 0, -0.25); C.friend.armR.sh.rotation.set(-0.95, 0, -0.1); C.friend.armR.el.rotation.x = -0.9; C.friend.armL.el.rotation.x = -0.4;
    S.mood = { friend: 'smug' };
    shot([lerp(3.2, 3.6, S.k), 3.0, lerp(0.2, -0.5, S.k)], [3.7, 2.55, -4.6], undefined, 0.002);
    S.h += sub(W, 'STILL IN BED', seg(S.lt, S.span * 0.35, S.span * 0.45)) + chip('📍 0.0 km MOVED', { left: 70, top: 330, col: '#ff2b8a' });
  },
  (S, W) => { // pay you back
    const { C, place, only, idle, lerp, shot, seg, chip } = W; only('KIT'); W.KITT.visible = false;
    place(C.friend, K - 0.7, -1.6, 0.35); idle(C.friend, S.t); C.friend.armR.sh.rotation.set(-0.95, 0, 0); C.friend.armR.el.rotation.set(-0.5, 0, -1.2); C.friend.armL.sh.rotation.set(0, 0, -2.5); C.friend.armL.el.rotation.set(0, 0, 0.2);
    place(C.hero, K + 1.2, -1.8, -0.6); idle(C.hero, S.t, 1); C.hero.armR.sh.rotation.set(-1.1, 0, 0); C.hero.armR.el.rotation.x = -0.3;
    S.mood = { friend: 'happy', hero: 'smug' }; S.look = { friend: [-0.1, 0] };
    shot([K + lerp(0.5, 0.2, S.k), 2.5, 3.3], [K + 0.2, 2.4, -1.7]);
    S.h += sub(W, 'NEVER. NOT EVER.', seg(S.lt, S.span * 0.4, S.span * 0.5)) + chip('💸 OWES $20 SINCE 2019', { right: 70, top: 235, col: '#14d67a' });
  },
  (S, W) => { // over her
    const { C, place, only, idle, lerp, shot, seg } = W; only('CAFE'); 
    place(C.friend, F - 1.7, -1.1, 0.7, { seated: true }); idle(C.friend, S.t); W.FPHONE.visible = true; C.friend.armL.sh.rotation.set(-0.9, 0, -0.1); C.friend.armR.sh.rotation.set(-0.95, 0, -0.1); C.friend.armL.el.rotation.x = -0.5; C.friend.armR.el.rotation.x = -0.9;
    S.mood = { friend: S.k > 0.55 ? 'sad' : 'nervous' }; S.look = { friend: [Math.sin(S.t * 5) * 0.3, 0] };
    shot([F + lerp(0.3, 0, S.k), 2.5, 2.3], [F - 0.95, 2.3, -1.1], undefined, 0.002);
    const n = Math.round(lerp(1, 41, seg(S.lt, 0.2, S.span * 0.6)));
    S.h += sub(W, 'CHECKED HER PROFILE 41 TIMES', seg(S.lt, S.span * 0.4, S.span * 0.5), '#ff5ad0') + `<div style="position:absolute;right:110px;top:300px;width:430px;padding:30px;border-radius:44px;background:linear-gradient(160deg,#fff,#ffe0f2);border:8px solid #2a1060;box-shadow:0 20px 60px rgba(0,0,0,.45);text-align:center;font-family:Poppins;color:#2a1060"><div style="width:170px;height:170px;margin:0 auto;border-radius:50%;background:linear-gradient(135deg,#ff2b8a,#ffb300);display:flex;align-items:center;justify-content:center;font:100px Noto Color Emoji">👩</div><div style="font-weight:900;font-size:46px;margin-top:12px">THE EX</div><div style="font-weight:800;font-size:38px;color:#ff2b8a">👀 visits today</div><div style="font-weight:900;font-size:120px;line-height:1.05">${n}</div></div>`;
  },
  (S, W) => { // socks
    const { C, place, only, idle, homeState, XMAS, lerp, shot, seg, chip, SOCKS } = W; only('HOME'); homeState({ sky: '#8fdcff' }); XMAS.visible = true; SOCKS.visible = true;
    place(C.hero, H + 0.95, -1.5, -0.05); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-1.15, 0, 0.1); C.hero.armR.sh.rotation.set(-1.15, 0, -0.1); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6;
    place(C.friend, H - 0.8, -1.9, 0.55); idle(C.friend, S.t, 1); C.friend.armL.sh.rotation.set(0, 0, -2.3 + Math.sin(S.t * 9) * 0.2); C.friend.armR.sh.rotation.set(0, 0, 2.3 - Math.sin(S.t * 9) * 0.2);
    S.mood = { hero: 'nervous', friend: 'happy' }; 
    shot([H + lerp(0.7, 0.4, S.k), 2.4, lerp(3.7, 3.2, S.k)], [H + 0.3, 2.2, -1.6]);
    S.h += sub(W, 'PAIR NUMBER NINE', seg(S.lt, S.span * 0.35, S.span * 0.45)) + chip('🧦 SOCKS OWNED: 9', { right: 60, top: 215, col: '#ff2b5e' });
  },
  (S, W) => { // asks the quiet one
    const { C, place, only, idle, walk, parkMode, lerp, shot, seg, chip } = W; only('PARK'); parkMode(false);
    bench(C.quiet, 0.6, -0.1)(W); idle(C.quiet, S.t); C.quiet.head.rotation.x = 0.22; C.quiet.armL.sh.rotation.set(-0.5, 0, 0.1); C.quiet.armR.sh.rotation.set(-0.5, 0, -0.1); C.quiet.armL.el.rotation.x = C.quiet.armR.el.rotation.x = -0.7;
    const k = seg(S.lt, 0, S.span * 0.5); place(C.hero, P + lerp(-3.2, -1.15, k), 0.1, k < 1 ? 1.4 : 0.95); if (k < 1) walk(C.hero, S.t, 8); else idle(C.hero, S.t);
    S.mood = { quiet: 'sad', hero: 'nervous' };
    shot([P + lerp(-0.3, 0, S.k), 2.2, lerp(4.8, 4.0, S.k)], [P - 0.1, 2.0, -0.8]);
    S.h += chip('💬 REAL SUBTITLE: LOADING' + '.'.repeat(1 + Math.floor(S.t * 3) % 3), { left: 560, top: 70, col: '#5cc8ff' });
  },
  (S, W) => { // I'm fine
    const { C, only, idle, parkMode, lerp, shot, seg } = W; only('PARK'); parkMode(false);
    bench(C.quiet, 0.6, -0.15)(W); idle(C.quiet, S.t); C.quiet.head.rotation.x = 0.1; C.quiet.armL.sh.rotation.set(-0.5, 0, 0.1); C.quiet.armR.sh.rotation.set(-0.5, 0, -0.1); C.quiet.armL.el.rotation.x = C.quiet.armR.el.rotation.x = -0.7;
    S.mood = { quiet: 'sad' };
    shot([P + 0.45, 2.1, lerp(2.5, 1.5, S.k)], [P + 0.58, 2.33, -1.0], undefined, 0.002);
    S.h += `<div style="position:absolute;inset:0;box-shadow:inset 0 0 300px 80px rgba(20,60,200,.5)"></div>` + sub(W, 'PLEASE DON’T LEAVE', seg(S.lt, S.span * 0.36, S.span * 0.5), '#7ad8ff', 44);
  },
  (S, W) => { // he stayed
    stay(S, W); const { lerp, shot, seg } = W; S.mood = { quiet: 'happy', hero: 'love' };
    shot([P + lerp(-0.2, 0.1, S.k), lerp(2.1, 2.3, S.k), lerp(2.4, 3.4, S.k)], [P, 2.1, -1.0]);
    S.h += sub(W, 'THANK YOU', seg(S.lt, S.span * 0.35, S.span * 0.48), '#3dff9a') + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${560 + i * 150}px;top:${800 - q * 440}px;font:${44 + (i % 3) * 16}px Noto Color Emoji;opacity:${seg(S.lt, 0.8, 1.4) * (1 - q)}">${['💙', '💚', '🫂'][i % 3]}</div>`; }).join('');
  },
];
function stay(S, W) {
  const { C, only, idle, parkMode } = W; only('PARK'); parkMode(false);
  bench(C.quiet, 0.68, -0.2)(W); idle(C.quiet, S.t, 1); C.quiet.armL.sh.rotation.set(-0.5, 0, 0.1); C.quiet.armR.sh.rotation.set(-0.5, 0, -0.1); C.quiet.armL.el.rotation.x = C.quiet.armR.el.rotation.x = -0.7; C.quiet.head.rotation.z = 0.1;
  bench(C.hero, -0.68, 0.2)(W); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.5, 0, 0.1); C.hero.armL.el.rotation.x = -0.7; C.hero.armR.sh.rotation.set(-0.35, 0, 1.25); C.hero.armR.el.rotation.set(0, 0, 0.1); C.hero.head.rotation.z = -0.1;
}
export function endScene(S, W) { stay(S, W); W.pose(W.C.hero, S.t, { mood: 'love' }); W.pose(W.C.quiet, S.t, { mood: 'happy' }); W.shot([P + 0.1, 2.3, 3.4], [P, 2.1, -1.0], 1.0, 0.02); }
