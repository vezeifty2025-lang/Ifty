// What if brothers had a nonchalant bar?
export const meta = {
  question: 'How nonchalant is <em>YOUR</em><br>brother? 1 to 100 😎',
  send: 'Send this to your brother 💙',
  thumb: p => `<div class="thumb" style="opacity:${p};top:300px;left:70px;right:auto;text-align:left"><div style="font:italic 900 150px 'Montserrat';line-height:.95;letter-spacing:-5px;color:#fff;padding:0;text-shadow:0 8px 0 #0050c8,0 0 50px rgba(0,60,200,.8)">MR.<br>NON<span style="color:#00f0ff">CHA</span><br>LANT</div></div>`,
};
const H = 280;
const bar = (W, v, o = {}) => { const c = v > 60 ? '#00e5ff' : v > 20 ? '#ffb02b' : '#ff2f5f'; return W.meter('😎 NONCHALANT', v, c, { left: 960, top: 100, w: 980, ...o }); };
const hit = (S, W, a, b, t0, txt) => { const h = W.seg(S.lt, t0, t0 + 0.5); return `<div style="transform:translateX(${h > 0 && h < 1 ? Math.sin(S.t * 60) * 14 : 0}px)">${bar(W, W.lerp(a, b, h), { flash: h > 0 && h < 1 })}</div>` + (S.lt > t0 ? `<div class="dmg" style="left:1480px;top:${60 - W.seg(S.lt, t0, t0 + 1.2) * 30}px;color:#ffe600;font-size:96px">${txt}</div>` : ''); };
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px ${c}"></div>`;
export const lines = [
  (S, W) => { // hook: the cool brother is about to crack
    const { C, place, only, idle, homeState, cross, shades, tear, lerp, shot } = W; only('HOME'); homeState({ sky: '#ff9ad5' });
    place(C.hero, H + 0.75, -1.4, -0.08); idle(C.hero, S.t); cross(C.hero); C.hero.body.rotation.z += Math.sin(S.t * 38) * 0.014; shades(0.5 + Math.sin(S.t * 9) * 0.06, 0.1);
    S.mood = { hero: 'panic' };
    shot([H + lerp(0.2, 0.35, S.k), 2.35, lerp(2.6, 2.0, S.k)], [H + 0.15, 2.3, -1.4]);
    S.h += vig(`rgba(255,20,80,${0.3 + 0.2 * Math.sin(S.t * 13)})`) + `<div style="transform:translateX(${Math.sin(S.t * 45) * 6}px)">${bar(W, 2, { flash: Math.sin(S.t * 14) > 0 })}</div>` + tear(C.hero, (S.t * 0.8) % 1, 1.9);
  },
  (S, W) => { // whatever
    const { C, place, only, idle, homeState, cross, shades, lerp, shot, chip } = W; only('HOME'); homeState({ sky: '#8fdcff' });
    place(C.hero, H + 1.0, -1.5, -0.2); idle(C.hero, S.t * 0.6); cross(C.hero); shades(0, 0); C.hero.body.rotation.x = -0.08; C.hero.head.rotation.x = -0.06;
    place(C.sis, H - 0.85, -1.7, 0.6); idle(C.sis, S.t, 1); C.sis.armL.sh.rotation.set(0, 0, -2.3 + Math.sin(S.t * 12) * 0.35); C.sis.armR.sh.rotation.set(0, 0, 2.3 + Math.sin(S.t * 12) * 0.35); C.sis.root.position.y = Math.abs(Math.sin(S.t * 8)) * 0.14;
    S.mood = { hero: 'smug', sis: 'happy' };
    shot([H + lerp(-0.1, 0.4, S.k), 2.2, 2.6], [H + 0.2, 2.25, -1.6]);
    S.h += bar(W, 100) + chip('🧊 STATUS: ICE COLD', { right: 70, top: 190, col: '#00e5ff' });
  },
  (S, W) => { // pizza
    const { C, place, only, idle, homeState, cross, shades, PIZZA, lerp, shot, chip, seg } = W; only('HOME'); homeState({ sky: '#8fdcff' });
    place(C.hero, H + 1.15, -1.6, -0.15); idle(C.hero, S.t * 0.5); cross(C.hero); shades(0, 0);
    place(C.friend, H - 0.6, -1.2, 0.75); idle(C.friend, S.t, 1); PIZZA.visible = true; C.friend.armL.sh.rotation.set(-0.8, 0, -0.12); C.friend.armR.sh.rotation.set(-0.8, 0, 0.12); C.friend.armL.el.rotation.x = C.friend.armR.el.rotation.x = -0.6;
    S.mood = { hero: 'neutral', friend: 'happy' };
    shot([H + lerp(0.8, 0.5, S.k), 2.75, lerp(3.7, 3.2, S.k)], [H + 0.3, 1.8, -1.5]);
    S.h += hit(S, W, 100, 99, S.span * 0.5, '-1') + (S.lt > S.span * 0.45 ? chip('👃 SNIFFING SECRETLY', { right: 70, top: 190, col: '#ffb02b' }) : '');
  },
  (S, W) => { // the old dance video
    const { C, place, only, party, dance, TUTU, lerp, shot, HATS } = W; only('HOME'); W.homeState({ sky: '#2a1070' }); party(S.t); for (const k of ['friend', 'bully', 'sis', 'date']) HATS[k].visible = false; TUTU.visible = true;
    const c = C.hero; place(c, H + 0.6 + Math.sin(S.t * 4) * 0.25, -1.3, Math.sin(S.t * 4) * 0.5); c.root.scale.setScalar(0.72); dance(c, S.t * 1.25); c.legs[0].hip.rotation.z = -0.15; c.legs[1].hip.rotation.x = Math.sin(S.t * 10) * 0.5;
    S.mood = { hero: 'happy' };
    shot([H + 0.5, 1.7, lerp(3.6, 3.0, S.k)], [H + 0.6, 1.25, -1.3]);
    S.after = () => c.root.scale.setScalar(0.72);
    S.h += `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 3px,transparent 3px 8px)"></div><div style="position:absolute;left:0;right:0;top:${(S.t * 420) % 1200 - 100}px;height:70px;background:rgba(255,255,255,.12)"></div><div style="position:absolute;left:70px;top:190px;font:700 60px 'DejaVu Sans Mono';color:#fff;text-shadow:4px 0 0 #ff2bd6,-4px 0 0 #00f0ff">▶ PLAY<br>AGE 7</div><div style="position:absolute;inset:24px;border:8px solid rgba(255,255,255,.5);border-radius:50px"></div>` + hit(S, W, 99, 45, S.span * 0.5, '-54');
  },
  (S, W) => { // turn it off
    const { C, place, only, idle, homeState, shades, lerp, shot, night } = W; only('HOME'); homeState({ sky: '#2a1070' }); night(0.75);
    place(C.mom, H + 2.05, -2.95, 0, { seated: true }); place(C.sis, H + 3.6, -2.95, -0.1, { seated: true }); for (const [c, q] of [[C.mom, 0], [C.sis, 2]]) { idle(c, S.t, q); c.root.position.y = 0.2; c.body.rotation.x = Math.sin(S.t * 14 + q) * 0.07; c.armL.sh.rotation.set(-0.8, 0, 0.1); c.armR.sh.rotation.set(-0.8, 0, -0.1); c.armL.el.rotation.x = c.armR.el.rotation.x = -1.1; }
    place(C.hero, H + 0.5, -0.9, 0.05); idle(C.hero, S.t); shades(0.6, -0.22); const f = Math.sin(S.t * 20) * 0.4; C.hero.armL.sh.rotation.set(-0.4, 0, -1.9 + f); C.hero.armR.sh.rotation.set(-0.4, 0, 1.9 + f); C.hero.armL.el.rotation.set(0, 0, -0.4); C.hero.armR.el.rotation.set(0, 0, 0.4); C.hero.root.position.y = Math.abs(Math.sin(S.t * 12)) * 0.1;
    S.mood = { hero: 'panic', mom: 'happy', sis: 'happy' };
    shot([H + lerp(1.2, 1.5, S.k), 2.5, lerp(3.4, 2.9, S.k)], [H + 1.5, 2.15, -1.8], undefined, 0.0015);
    S.h += vig('rgba(255,43,214,.3)') + hit(S, W, 45, 15, 0.5, '-30') + W.chip('😂 FAMILY DAMAGE ×3', { right: 70, top: 190, col: '#ff2bd6' });
  },
  (S, W) => { // packed bags
    const { C, place, only, idle, homeState, shades, suitcase, night, cross, lerp, shot, seg, chip } = W; only('HOME'); homeState({ open: seg(S.lt, 0.2, 1.2), sky: '#3a2a9a' }); night(0.6);
    place(C.sis, H - 1.5, -3.6, 0.5); idle(C.sis, S.t); suitcase(H - 2.35, -3.3, 0.3); C.sis.armL.sh.rotation.set(-0.35, 0, -0.55); C.sis.armR.sh.rotation.set(0, 0, 2.3 + Math.sin(S.t * 6) * 0.25);
    place(C.hero, H + 1.15, -1.6, -2.2); idle(C.hero, S.t, 1); shades(0, 0); cross(C.hero);
    S.mood = { sis: 'sad', hero: 'sad' };
    shot([H + lerp(0.9, 0.5, S.k), 2.5, lerp(2.6, 1.9, S.k)], [H - 0.75, 2.05, -3.0], undefined, 0.0015);
    S.h += vig('rgba(40,40,180,.4)') + bar(W, 15) + chip('🧳 SISTER: MOVING OUT', { left: 70, top: 190, col: '#b98aff' });
  },
  (S, W) => { // cool, have fun
    const { C, place, only, idle, homeState, shades, night, cross, tear, lerp, shot } = W; only('HOME'); homeState({ sky: '#3a2a9a' }); night(0.75);
    place(C.hero, H + 1.1, -1.6, -0.1); idle(C.hero, S.t); cross(C.hero); shades(0.1 + 0.25 * S.k, 0.06); C.hero.body.rotation.z += Math.sin(S.t * 40) * 0.012 * (0.4 + S.k);
    S.mood = { hero: 'sad' };
    shot([H + 0.95, 2.35, lerp(1.6, 0.85, S.k)], [H + 1.08, 2.35, -1.6], undefined, 0.002);
    const v = lerp(15, 1, S.k); S.h += vig(`rgba(255,20,80,${0.2 + 0.25 * S.k})`) + `<div style="transform:translateX(${Math.sin(S.t * 45) * 8 * S.k}px)">${bar(W, v, { flash: true })}</div>` + tear(C.hero, (S.lt * 0.75) % 1, 1.7) + (S.lt > 0.9 ? tear(C.hero, (S.lt * 0.75 + 0.5) % 1, -1.9) : '');
  },
  (S, W) => { // zero percent
    hug(S, W); const { lerp, shot, seg } = W; S.mood = { hero: 'sad', sis: 'love' };
    shot([H + lerp(0.1, 0.3, S.k), 2.35, lerp(2.4, 3.4, S.k)], [H + 0.3, 2.15, -1.8]);
    const z = S.lt < S.span * 0.42; S.h += z ? `<div style="transform:translateX(${Math.sin(S.t * 50) * 10}px)">${bar(W, 0, { flash: true })}</div>` : W.meter('❤️ LOVE', lerp(0, 100, seg(S.lt, S.span * 0.42, S.span * 0.8)), '#ff3d8a', { left: 960, top: 100, w: 980, flash: true });
    S.h += [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${540 + i * 155}px;top:${820 - q * 460}px;font:${46 + (i % 3) * 18}px Noto Color Emoji;opacity:${seg(S.lt, S.span * 0.42, S.span * 0.6) * (1 - q)}">${['💙', '💜', '🥹'][i % 3]}</div>`; }).join('');
  },
];
function hug(S, W) {
  const { C, place, only, idle, homeState, suitcase, night, HATS } = W; only('HOME'); homeState({ open: 1, sky: '#ff9ad5' }); night(0.85);
  place(C.hero, H - 0.38, -1.7, 0.8); idle(C.hero, S.t); place(C.sis, H + 0.96, -1.85, -0.8); idle(C.sis, S.t, 1); suitcase(H + 2.2, -2.2, -0.3);
  C.hero.armL.sh.rotation.set(-1.35, 0, 0.35); C.hero.armR.sh.rotation.set(-1.35, 0, 0.1); C.hero.armL.el.rotation.set(-0.3, 0, 0.3); C.hero.armR.el.rotation.set(-0.3, 0, -0.3); C.sis.armL.sh.rotation.set(-1.2, 0, -0.1); C.sis.armR.sh.rotation.set(-1.2, 0, -0.35); C.sis.armL.el.rotation.set(-0.3, 0, 0.3); C.sis.armR.el.rotation.set(-0.3, 0, -0.3); C.hero.body.rotation.x = C.sis.body.rotation.x = 0.1; C.hero.head.rotation.z = 0.12; C.sis.head.rotation.z = -0.12;
}
export function endScene(S, W) { hug(S, W); W.pose(W.C.hero, S.t, { mood: 'love' }); W.pose(W.C.sis, S.t, { mood: 'love' }); W.shot([H + 0.3, 2.35, 2.6], [H + 0.3, 2.15, -1.8], 1.0, 0.02); }
