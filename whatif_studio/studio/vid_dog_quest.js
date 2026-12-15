// What if your dog had a quest log?
export const meta = {
  question: 'What is <em>YOUR</em> pet’s<br>main quest? 🐾',
  send: 'Send this to someone who loves their dog 🧡',
  thumb: p => `<div class="thumb" style="opacity:${p};top:40px"><div style="font:400 136px 'Anton';letter-spacing:3px;color:#fff;transform:rotate(-2deg);text-shadow:0 8px 0 #0a6a8a,0 0 40px rgba(0,0,0,.5)">YOUR DOG’S <span style="color:#1fffc3;text-shadow:0 8px 0 #05604a">SECRET QUEST</span></div></div>`,
};
const H = 280;
const toastQ = (W, ic, tx, p, col) => W.toast(ic, tx, p, col);
export const lines = [
  (S, W) => { // hook
    const { only, homeState, dog, questLog, lerp, shot } = W; only('HOME'); homeState();
    dog(H + 1.1, -0.6, -0.2, S.t, { mode: 'sit', tilt: Math.sin(S.t * 1.6) * 0.2 });
    shot([H + lerp(0.1, 0.3, S.k), 1.5, lerp(3.4, 2.7, S.k)], [H + 0.3, 1.22, -0.6]);
    S.h += questLog([['📬', 'Defend the house', 'on'], ['🧦', 'Steal one sock', ''], ['❓', '??? (final quest)', '']], 1, { title: 'DOG QUESTS', top: 330 });
  },
  (S, W) => { // mailman
    const { C, place, only, idle, homeState, dog, hpBar, seg, lerp, shot, floater } = W; only('HOME'); homeState({ open: 1, sky: '#8fdcff' });
    const b = seg(S.lt, 1.0, 1.8); place(C.mail, H - 2.2, -4.5 - b * 0.35, 0.25); idle(C.mail, S.t); C.mail.armL.sh.rotation.set(-1.2, 0, -0.5); C.mail.armR.sh.rotation.set(-1.2, 0, 0.5); C.mail.armL.el.rotation.x = C.mail.armR.el.rotation.x = -1.3;
    dog(H - 1.3, -2.5, Math.PI + 0.75, S.t, { mode: 'bark', mood: 'angry' });
    S.mood = { mail: 'panic' };
    shot([H + lerp(0.9, 0.5, S.k), 2.1, 1.1], [H - 1.75, 1.75, -3.8], undefined, 0.0015);
    S.h += hpBar(C.mail, lerp(100, 12, seg(S.lt, 0.7, 2.2)), { label: '☠ BOSS: MAILMAN', w: 640 }).replace(/left:[\d.]+px;top:[\d.]+px/, 'left:1330px;top:110px') + [0.5, 1.2, 1.9].map((a, i) => S.lt > a && S.lt < a + 0.7 ? `<div class="dmg" style="left:${980 + i * 130}px;top:${520 - (S.lt - a) * 90}px;color:${['#ffe600', '#1fffc3', '#ff5ad0'][i]};transform:rotate(${-8 + i * 8}deg)">WOOF!</div>` : '').join('');
  },
  (S, W) => { // sock
    const { only, dog, seg, lerp, shot, trophy } = W; only('BED'); W.bloom.strength = 0.15; const k = S.k;
    dog(lerp(1.9, -0.5, k), lerp(-2.6, -0.4, k), -0.75, S.t, { mode: 'run', sock: true });
    shot([lerp(0.2, -1.0, k), 1.35, lerp(2.6, 3.2, k)], [lerp(1.2, -0.45, k), 0.95, -0.9], undefined, 0.0015);
    S.h += trophy('1 Sock', 'Smells amazing', seg(S.lt, 1.3, 1.6), true).replace('ACHIEVEMENT UNLOCKED', 'LEGENDARY LOOT').replace('🏆', '🧦').replace('style="', 'style="bottom:auto;left:76%;top:110px;');
  },
  (S, W) => { // last pair
    const { C, place, only, idle, dog, lerp, shot } = W; only('BED'); W.bloom.strength = 0.15;
    place(C.hero, 0.7, -1.9, -0.25); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -2.2); C.hero.armR.sh.rotation.set(0, 0, 2.2); C.hero.armL.el.rotation.set(0, 0, -1.5); C.hero.armR.el.rotation.set(0, 0, 1.5);
    dog(-0.95, -0.6, 0.2, S.t, { mode: 'sit', sock: true, tilt: 0.15 });
    S.mood = { hero: 'shocked' };
    shot([lerp(-0.2, 0.1, S.k), 2.1, 3.6], [-0.05, 1.65, -1.4], undefined, 0.0015);
    S.h += W.toast('🧦', 'SOCKS LEFT: 0', 1, '#ff5ad0');
  },
  (S, W) => { // every morning the same quest
    const { C, place, only, idle, homeState, dog, PACK, questLog, seg, lerp, shot } = W; only('HOME'); homeState({ open: 1, sky: '#ffd9a0' }); PACK.visible = true;
    place(C.hero, H - 2.3, -4.6, 0.35); idle(C.hero, S.t); C.hero.armR.sh.rotation.set(0, 0, 2.5 + Math.sin(S.t * 8) * 0.25);
    dog(H - 1.2, -2.6, Math.PI + 0.55, S.t, { mode: 'sit', mood: 'sad' });
    S.mood = { hero: 'happy' };
    shot([H + lerp(0.6, 0.4, S.k), 2.2, 1.6], [H - 0.9, 1.75, -3.8], undefined, 0.0015);
    S.h += questLog([['📬', 'Defend the house', 'done'], ['🧦', 'Steal one sock', 'done'], ['🚪', 'Wait for him', 'on']], seg(S.lt, 0.5, 0.9), { title: 'DAILY QUEST', side: 'right', top: 330 });
  },
  (S, W) => { // eight hours
    const { only, homeState, dog, seg, lerp, shot } = W; only('HOME'); W.bloom.strength = 0.36; const k = seg(S.lt, 0.2, S.span - 0.2);
    const cols = ['#ffd9a0', '#8fdcff', '#ff9a5a', '#3a2a7a']; const ci = Math.min(2, Math.floor(k * 3)), f = k * 3 - ci; const c = new W.THREE.Color(cols[ci]).lerp(new W.THREE.Color(cols[ci + 1]), f);
    homeState({ open: 0, sky: '#' + c.getHexString() });
    dog(H - 2.2, -3.9, 0.45, S.t, { mode: 'lie', mood: 'sad', tilt: 0.12 });
    shot([H - lerp(0.9, 1.3, S.k), 1.25, lerp(-0.3, -1.1, S.k)], [H - 2.1, 0.95, -4.0], undefined, 0.003);
    const hr = 9 + k * 8, hh = Math.floor(hr), mm = Math.floor((hr - hh) * 6) * 10; 
    S.h += `<div style="position:absolute;left:50%;top:60px;transform:translateX(-50%);padding:14px 50px;border-radius:24px;background:rgba(20,10,60,.88);border:4px solid #1fffc3;box-shadow:0 0 50px rgba(31,255,195,.5);color:#fff;font:900 92px 'Fira Sans';white-space:nowrap">🕐 ${((hh - 1) % 12) + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}</div>`;
  },
  (S, W) => { // I'm home
    const { C, place, only, idle, homeState, dog, PACK, lerp, shot, seg } = W; only('HOME'); homeState({ open: 1, sky: '#ff9ad0' }); W.bloom.strength = 0.36; PACK.visible = true;
    place(C.hero, H - 2.3, -4.5, 0.25); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(-0.5, 0, -1.5); C.hero.armR.sh.rotation.set(-0.5, 0, 1.5); C.hero.body.rotation.x = 0.1;
    const k = seg(S.lt, 0.15, S.span); dog(H + lerp(1.6, -1.5, k), lerp(-1.0, -3.4, k), -Math.PI * 0.7, S.t, { mode: 'run' });
    S.mood = { hero: 'happy' };
    shot([H + lerp(0.5, 0.0, S.k), 2.1, 1.5], [H - 1.3, 1.65, -3.6], undefined, 0.0015);
    S.h += W.toast('❗', 'QUEST UPDATE: HE IS BACK', 1, '#1fffc3');
  },
  (S, W) => { // quest complete
    const { C, place, only, idle, homeState, dog, floorSit, lerp, shot, seg, pop } = W; only('HOME'); homeState({ sky: '#ff9ad0' }); W.bloom.strength = 0.36;
    place(C.hero, H + 0.15, -1.3, 0.3); floorSit(C.hero); W.idle(C.hero, S.t); C.hero.armR.sh.rotation.set(-1.0, 0, 0.75); C.hero.armR.el.rotation.x = -0.5; C.hero.armL.sh.rotation.set(-0.7, 0, -0.3); C.hero.armL.el.rotation.x = -0.6;
    dog(H + 1.15, -0.95, -0.25, S.t, { mode: 'sit', tilt: -0.25 }); C.hero.head.rotation.z = -0.12;
    S.mood = { hero: 'love' };
    shot([H + 0.75, lerp(1.9, 2.1, S.k), lerp(3.6, 4.1, S.k)], [H + 0.65, 1.42, -1.1]);
    S.h += pop('✅ QUEST COMPLETE', seg(S.lt, 0.1, 0.4), 'rgba(10,170,120,.95)', 50) + (S.lt > S.span * 0.5 ? `<div class="dmg" style="left:50%;transform:translateX(-50%);top:185px;color:#ffe600;font-size:64px;opacity:${seg(S.lt, S.span * 0.5, S.span * 0.5 + 0.3)}">REWARD: +1 BEST FRIEND 🧡</div>` : '');
  },
];
export function endScene(S, W) {
  const { C, place, only, shot, homeState, dog, floorSit } = W; only('HOME'); homeState({ sky: '#ff9ad0' });
  place(C.hero, 280.15, -1.3, 0.3); floorSit(C.hero); dog(281.15, -0.95, -0.25, S.t, { mode: 'sit' });
  W.pose(C.hero, S.t, { mood: 'love' });
  shot([280.75, 1.9, 3.2], [280.65, 1.15, -1.1], 1.0, 0.02);
}
