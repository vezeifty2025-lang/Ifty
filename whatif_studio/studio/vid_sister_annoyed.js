// What if your sister had an annoyed bar?
export const meta = {
  question: 'How full is <em>YOUR</em> sister’s<br>annoyed bar right now? 😤',
  send: 'Send this to your brother or sister 💜',
  thumb: p => `<div class="thumb" style="opacity:${p};top:24px;text-align:left;left:60px"><div style="font:700 128px 'Poppins';line-height:1.2;color:#fff;letter-spacing:-3px;text-shadow:0 8px 0 #5a0fa8,0 0 40px rgba(0,0,0,.5)">SISTER’S<br><span style="background:linear-gradient(90deg,#ffd23f,#ff3d5a);padding:0 24px;display:inline-block;line-height:1.06;border-radius:20px;color:#2a0a50;text-shadow:none">ANNOYED</span> BAR</div></div>`,
};
const H = 280, P = 120, K = 40, HL = 160;
const bar = (W, v, o = {}) => W.hpBar(W.C.sis, v, { label: '😤 ANNOYED', col: v > 75 ? '#ff2f4f' : v > 35 ? '#ff9a2b' : '#4be38a', w: 560, ...o });
const couch = (S, W, x = 2.2) => { const { C, place, idle, PROPS } = W; place(C.sis, H + x, -3.15, 0.05, { seated: true }); idle(C.sis, S.t, 2); PROPS.sisPhone.visible = true; C.sis.armR.sh.rotation.set(-0.85, 0, -0.12); C.sis.armR.el.rotation.x = -1.35; C.sis.armL.sh.rotation.set(-0.5, 0, 0.1); C.sis.armL.el.rotation.x = -1.2; };
export const lines = [
  (S, W) => { // hook: bar about to blow
    const { C, place, only, idle, homeState, lerp, shot, seg } = W; only('HOME'); homeState(); couch(S, W, 2.0);
    place(C.hero, H + 3.55, -2.9, -0.6); idle(C.hero, S.t); const pk = Math.abs(Math.sin(S.t * 6)); C.hero.armL.sh.rotation.set(-0.9 - pk * 0.35, 0, -0.5); C.hero.armL.el.rotation.x = -0.35; C.sis.body.rotation.z += pk * 0.05;
    S.mood = { sis: 'angry', hero: 'happy' };
    shot([H + lerp(2.0, 2.3, S.k), 2.5, lerp(2.2, 1.0, S.k)], [H + lerp(2.3, 2.6, S.k), 2.25, -3.0]);
    const sh = Math.sin(S.t * 45) * 5;
    S.h += `<div style="transform:translateX(${sh}px)">` + bar(W, 99, { flash: Math.sin(S.t * 14) > 0, w: 680 }).replace(/left:[\d.]+px;top:[\d.]+px/, 'left:1420px;top:120px').replace('width:680px', 'width:760px') + '</div>';
  },
  (S, W) => { // are you busy
    const { C, place, only, idle, homeState, floater, lerp, shot, seg } = W; only('HOME'); homeState(); couch(S, W, 2.0);
    const s2 = S.lt > S.span * 0.5 ? 1 : 0; place(C.hero, H + (s2 ? 0.55 : 3.45), -2.75, s2 ? 0.75 : -0.75); idle(C.hero, S.t); C.hero.body.rotation.x = 0.12; C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 7)) * 0.06;
    S.mood = { sis: 'neutral', hero: 'happy' };
    shot([H + lerp(2.1, 1.9, S.k), 2.4, 1.5], [H + 2.0, 2.15, -3.0]);
    const h = seg(S.lt, 1.0, 1.4); S.h += bar(W, lerp(0, 25, h)) + (h > 0 ? floater(C.sis, '+25', seg(S.lt, 1.0, 2.2), '#ffe600', 0.1, 250) : '');
  },
  (S, W) => { // stole hoodie
    const { C, place, only, idle, floater, seg, lerp, shot, toast } = W; only('BED'); W.bloom.strength = 0.15;
    place(C.heroP, -0.9, -1.2, 0.25 + Math.sin(S.t * 2.5) * 0.35); idle(C.heroP, S.t); C.heroP.armL.sh.rotation.set(0, 0, -0.95); C.heroP.armR.sh.rotation.set(0, 0, 0.95); C.heroP.armL.el.rotation.set(0, 0, 1.6); C.heroP.armR.el.rotation.set(0, 0, -1.6);
    place(C.sis, 1.3, -2.2, -0.6); idle(C.sis, S.t, 2); C.sis.armR.sh.rotation.set(-1.4, 0, -0.35);
    S.mood = { heroP: 'smug', sis: 'shocked' };
    shot([lerp(0.0, 0.3, S.k), 2.45, 3.2], [0.15, 2.05, -1.8]);
    const h = seg(S.lt, 1.5, 1.8); S.h += bar(W, lerp(25, 55, h)) + (h > 0 ? floater(C.sis, '+30', seg(S.lt, 1.5, 2.7), '#ffe600', 0.1, 250) : '') ;
  },
  (S, W) => { // last cookie
    const { C, place, only, idle, floater, seg, lerp, shot, PROPS } = W; only('KIT');
    place(C.hero, K - 1.0, 0.1, 0.25); idle(C.hero, S.t); PROPS.cookie.visible = S.lt < 1.3; const br = seg(S.lt, 0.2, 0.9); C.hero.armR.sh.rotation.set(-1.2 - 0.45 * br, 0, -0.1 - 0.35 * br); C.hero.armR.el.rotation.x = -0.9 - 0.1 * br; const kg = W.KITX.plate.parent.children; kg[kg.indexOf(W.KITX.plate) + 1].visible = false;
    place(C.sis, K + 1.1, -0.1, -0.45); idle(C.sis, S.t, 2); C.sis.armL.sh.rotation.set(0, 0, -0.9); C.sis.armR.sh.rotation.set(0, 0, 0.9); C.sis.armL.el.rotation.set(0, 0, 1.7); C.sis.armR.el.rotation.set(0, 0, -1.7);
    S.mood = { hero: S.lt < 1.3 ? 'love' : 'nervous', sis: 'angry' };
    if (S.lt > 0.9 && S.lt < 2.2) C.hero.head.position.y = 2.42 + Math.sin(S.t * 26) * 0.012; else C.hero.head.position.y = 2.42;
    shot([K + lerp(-0.3, 0.2, S.k), 2.5, 4.0], [K + 0.05, 2.1, 0]);
    const h = seg(S.lt, 1.4, 1.7); S.h += bar(W, lerp(55, 95, h), { flash: h > 0.9 && Math.sin(S.t * 12) > 0 }) + (h > 0 ? floater(C.sis, '+40', seg(S.lt, 1.4, 2.6), '#ffe600', 0.1, 250) : '');
  },
  (S, W) => { // broke your phone
    const { C, place, only, idle, homeState, lerp, shot, PROPS } = W; only('HOME'); homeState();
    place(C.hero, H - 0.4, -1.0, 0.25); idle(C.hero, S.t); PROPS.brokenPhone.visible = true; C.hero.armR.sh.rotation.set(-0.75, 0, 0.35); C.hero.armR.el.rotation.x = -1.55; C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armL.el.rotation.x = -1.9;
    place(C.sis, H + 1.35, -1.9, -0.5); idle(C.sis, S.t, 2); S.mood = { hero: 'nervous', sis: 'shocked' };
    shot([H + 0.2, 2.45, lerp(2.5, 2.1, S.k)], [H + 0.4, 2.15, -1.3], undefined, 0.002);
    S.h += bar(W, 99, { flash: Math.sin(S.t * 18) > 0, w: 520 }) + W.toast('📱', 'PHONE HP: 0', W.seg(S.lt, 0.5, 0.8), '#ff4a5a').replace('right:70px', 'left:70px').replace('style="', 'style="right:auto;left:70px;');
  },
  (S, W) => { // 100% RUN
    const { C, place, only, walk, parkMode, banner, lerp, shot, seg } = W; only('PARK'); parkMode(true);
    const x = P + lerp(-2.2, 1.6, S.k);
    place(C.hero, x + 1.4, 1.5, 1.25); walk(C.hero, S.t, 15); C.hero.armL.sh.rotation.set(-2.6 + Math.sin(S.t * 20) * 0.3, 0, -0.5); C.hero.armR.sh.rotation.set(-2.6 - Math.sin(S.t * 20) * 0.3, 0, 0.5); C.hero.body.rotation.x = 0.1;
    place(C.sis, x - 0.9, 1.2, 1.2); walk(C.sis, S.t, 14); C.sis.armL.sh.rotation.set(-1.5, 0, -0.1); C.sis.armR.sh.rotation.set(-1.5, 0, 0.1); C.sis.body.rotation.x = 0.16;
    S.mood = { hero: 'panic', sis: 'angry' }; S.look = { hero: [-0.8, 0], sis: [-0.35, 0] };
    shot([x + 0.9, 2.3, 7.0], [x + 0.3, 1.9, 1.3]);
    S.h += bar(W, 100, { flash: Math.sin(S.t * 20) > 0 }) + banner('🏃 RUN!', seg(S.lt, S.span * 0.45, S.span * 0.55)).replace('style="', 'style="left:80%;top:50px;');
  },
  (S, W) => { // bully laughs at brother
    const { C, place, only, idle, lerp, shot, glitch, hpBar, seg } = W; only('HALL');
    place(C.bully, HL - 1.3, -0.9, 0.75); idle(C.bully, S.t); C.bully.body.rotation.x = -0.1 * Math.abs(Math.sin(S.t * 9)); C.bully.armR.sh.rotation.set(-1.35, 0, -0.1);
    place(C.hero, HL + 0.45, -0.8, -0.35); idle(C.hero, S.t, 1); C.hero.head.rotation.x = 0.28; C.hero.body.rotation.x = 0.08;
    place(C.sis, HL + 3.0, -2.2, -0.7); idle(C.sis, S.t, 2);
    S.mood = { bully: 'happy', hero: 'sad', sis: 'angry' };
    shot([HL + lerp(0.2, 0.9, S.k), 2.5, 4.2], [HL + lerp(0.3, 0.9, S.k), 2.0, -1.2]);
    const f = S.lt > S.span * 0.6; S.h += hpBar(C.sis, 100, { label: f ? '🛡️ PROTECT' : '😤 ANNOYED', col: f ? '#ffd23f' : '#ff2f4f', w: 520, flash: f }) + (f && S.lt < S.span * 0.6 + 0.3 ? glitch() : '');
  },
  (S, W) => { // sister mode
    const { C, place, only, idle, lerp, shot, seg, pop, hpBar, floater } = W; only('HALL'); const b = seg(S.lt, 0.5, 1.6), e = S.lt > S.span * 0.66;
    place(C.bully, HL - 1.7 - b * 0.9, -1.0, 0.8); idle(C.bully, S.t); C.bully.armL.sh.rotation.set(-1.2, 0, -0.5); C.bully.armR.sh.rotation.set(-1.2, 0, 0.5); C.bully.armL.el.rotation.x = C.bully.armR.el.rotation.x = -1.2;
    place(C.sis, HL + 0.05, -0.7, e ? 0.5 : -0.55); idle(C.sis, S.t, 2); C.sis.armL.sh.rotation.set(0, 0, -0.9); C.sis.armL.el.rotation.set(0, 0, 1.7); if (e) { C.sis.armR.sh.rotation.set(-1.5 + Math.sin(S.t * 14) * 0.12, 0, 0.5); C.sis.armR.el.rotation.x = -0.7; } else { C.sis.armR.sh.rotation.set(0, 0, 0.9); C.sis.armR.el.rotation.set(0, 0, -1.7); }
    place(C.hero, HL + 1.4, -1.0, -0.5); idle(C.hero, S.t, 1); if (e) C.hero.head.rotation.z = 0.12;
    S.mood = { bully: 'panic', sis: e ? 'happy' : 'angry', hero: e ? 'happy' : 'love' };
    shot([HL + 0.1, lerp(2.4, 2.6, S.k), lerp(3.6, 4.4, S.k)], [HL - 0.05, 2.05, -0.9]);
    S.h += pop('💜 SISTER MODE: ON', seg(S.lt, 0.4, 0.7), 'rgba(150,50,240,.94)', 34);
  },
];
export function endScene(S, W) {
  const { C, place, only, shot, homeState } = W; only('HOME'); homeState();
  place(C.sis, 280 + 2.1, -3.15, 0.2, { seated: true }); place(C.hero, 280 + 3.5, -3.15, -0.2, { seated: true });
  W.pose(C.sis, S.t, { mood: 'happy' }); W.pose(C.hero, S.t, { mood: 'happy' });
  shot([282.8, 2.5, 1.4], [282.8, 2.0, -3.1], 1.0, 0.02);
}
