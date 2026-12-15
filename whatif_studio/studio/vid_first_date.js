// What if first dates had dialogue options?
export const meta = {
  question: 'A, B, C or D?<br>What would <em>YOU</em> pick? 💬',
  send: 'Send this to your nervous friend 💘',
  thumb: p => `<div class="thumb" style="opacity:${p};top:46px"><div style="font:400 100px 'Archivo Black';line-height:1.05;color:#fff;background:linear-gradient(90deg,rgba(255,30,120,.94),rgba(255,130,40,.94));border-radius:30px;border:6px solid #fff;padding:14px 46px;text-shadow:0 6px 0 rgba(120,0,60,.6)">FIRST DATE: <span style="color:#fff04a">PICK A LINE</span></div></div>`,
};
const F = 320;
const O = [['Cheesy pick-up line', '', ''], ['Brag about money', '', ''], ['Run away', '', '']];
const bar = (W, v, o = {}) => W.heartMeter(W.C.date, v, 0.9).replace('♥', '♥ INTEREST').replace('width:340px', 'width:480px');
const table = (S, W) => { const { C, place, only, idle } = W; only('CAFE'); place(C.hero, F - 1.7, -1.1, 0.85, { seated: true }); idle(C.hero, S.t); place(C.date, F + 1.7, -1.1, -0.85, { seated: true }); idle(C.date, S.t, 1); for (const c of [C.hero, C.date]) { c.armL.sh.rotation.set(-0.55, 0, -0.1); c.armR.sh.rotation.set(-0.55, 0, 0.1); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; } };
export const lines = [
  (S, W) => { // hook
    const { lerp, shot, options } = W; table(S, W); S.mood = { hero: 'panic', date: 'happy' };
    shot([F + lerp(-0.2, 0.2, S.k), 2.4, lerp(4.6, 4.0, S.k)], [F, 1.75, -1.1]);
    const sel = Math.floor(S.t * 2.4) % 3; S.h += bar(W, 50).replace(/top:[\d.]+px/, 'top:300px') + options(O, sel, 1, { side: 'left', top: 400, w: 600 }).replace('left:80px', 'left:660px');
  },
  (S, W) => { // magnet
    const { C, lerp, shot } = W; table(S, W); C.hero.armR.sh.rotation.set(-1.2, 0, 0.3); C.hero.armR.el.rotation.x = -0.9; C.hero.head.rotation.z = 0.12;
    S.mood = { hero: 'smug', date: 'neutral' };
    shot([F + lerp(0.6, 0.3, S.k), 2.25, 1.6], [F - 1.35, 1.95, -1.1], undefined, 0.0025);
    S.h += W.options([O[0]], 0, 1, { side: 'right', top: 70, w: 640 });
  },
  (S, W) => { // critical fail
    const { C, lerp, shot, seg, floater, banner } = W; table(S, W); C.date.body.rotation.x = -0.14; const h = seg(S.lt, 0.5, 1.6); S.mood = { hero: 'nervous', date: 'angry' };
    shot([F + lerp(0.3, 0.5, S.k), 2.25, 1.7], [F + 1.3, 2.0, -1.1], undefined, 0.0025);
    S.h += bar(W, lerp(50, 10, h)).replace(/top:[\d.]+px/, 'top:270px') + banner('💔 CRITICAL FAIL', seg(S.lt, 0.15, 0.4)).replace('style="', 'style="left:26%;top:60px;') + (h > 0 ? floater(C.date, '-40', seg(S.lt, 0.6, 2.2), '#ffe600', 0.1, -1150) : '');
  },
  (S, W) => { // islands
    const { C, lerp, shot } = W; table(S, W); C.hero.armL.sh.rotation.set(-0.4, 0, -1.3); C.hero.armR.sh.rotation.set(-0.4, 0, 1.3); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.6; C.hero.body.rotation.x = -0.1;
    S.mood = { hero: 'smug', date: 'angry' };
    shot([F + lerp(0.1, 0.4, S.k), 2.3, 2.3], [F - 0.9, 1.95, -1.1], undefined, 0.002);
    S.h += W.options([O[1]], 0, 1, { side: 'right', top: 70, w: 640 }).replace('>A<', '>B<');
  },
  (S, W) => { // lie detected
    const { C, lerp, shot, seg, banner, glitch, counter } = W; table(S, W); C.hero.armL.sh.rotation.set(-1.0, 0, -0.5); C.hero.armR.sh.rotation.set(-1.0, 0, 0.5); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.9; S.mood = { hero: 'panic', date: 'angry' };
    shot([F - 0.2, 2.3, lerp(1.7, 1.2, S.k)], [F - 1.35, 2.0, -1.1], undefined, 0.0025);
    S.h += (S.lt < 0.35 ? glitch() : '') + banner('🚨 LIE DETECTED', 0.75 + 0.25 * Math.sin(S.t * 16)).replace('style="', 'style="left:74%;top:60px;') + (S.lt > S.span * 0.5 ? `<div class="attempt" style="left:auto;right:90px;top:420px;border-color:#ff4a5a">CHANCES LEFT <b>1</b></div>` : '');
  },
  (S, W) => { // hidden option
    const { C, lerp, shot, seg, options } = W; table(S, W); S.mood = { hero: 'shocked', date: 'neutral' }; S.look = { hero: [-0.5, -0.05] };
    shot([F - 0.1, 2.25, lerp(2.2, 1.9, S.k)], [F - 0.75, 1.95, -1.1], undefined, 0.0025);
    const q = S.lt > S.span * 0.5; S.h += options([...O, [q ? '✨ Be yourself' : '🔒 ? ? ?', q ? 'NEW' : '', '#fff04a']], q ? 3 : -1, seg(S.lt, 0, 0.3), { side: 'right', top: 250, w: 640 });
  },
  (S, W) => { // really nervous
    const { C, lerp, shot } = W; table(S, W); C.hero.head.rotation.x = 0.1; C.hero.armL.sh.rotation.set(-0.8, 0, 0.15); C.hero.armR.sh.rotation.set(-0.8, 0, -0.15); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.0;
    S.mood = { hero: 'nervous', date: 'neutral' };
    shot([F + 0.1, 2.2, lerp(1.5, 1.0, S.k)], [F - 1.4, 2.0, -1.1], undefined, 0.003);
    S.h += W.options([['✨ Be yourself', '', '']], 0, 1, { side: 'right', top: 70, w: 560 }).replace('>A<', '>D<');
  },
  (S, W) => { // me too
    const { C, lerp, shot, seg, pop } = W; table(S, W); W.bloom.strength = 0.5; const h = seg(S.lt, 0.5, 2.0); C.hero.armR.sh.rotation.set(-0.95, 0, -0.1); C.date.armL.sh.rotation.set(-0.95, 0, 0.1); C.hero.armR.el.rotation.x = C.date.armL.el.rotation.x = -0.35;
    S.mood = { hero: 'love', date: 'love' };
    shot([F, lerp(2.2, 2.5, S.k), lerp(3.0, 4.2, S.k)], [F, 1.85, -1.1]);
    S.h += bar(W, lerp(10, 100, h)).replace(/top:[\d.]+px/, 'top:290px') + pop('💖 BEST ENDING UNLOCKED', seg(S.lt, S.span * 0.5, S.span * 0.5 + 0.3), 'rgba(255,50,130,.95)', 46) + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${700 + i * 95}px;top:${760 - q * 380}px;font-size:${44 + (i % 3) * 18}px;opacity:${h * (1 - q)}">${i % 2 ? '💖' : '💗'}</div>`; }).join('');
  },
];
export function endScene(S, W) {
  const { C, shot } = W; table(S, W); W.pose(C.hero, S.t, { mood: 'love' }); W.pose(C.date, S.t, { mood: 'love' });
  shot([320, 2.5, 4.2], [320, 1.85, -1.1], 1.0, 0.02);
}
