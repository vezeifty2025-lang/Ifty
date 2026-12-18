// What if your family were NPCs?
export const meta = {
  question: 'What’s <em>YOUR</em> mom’s<br>NPC line? 💬',
  send: 'Send this to your mom 💗',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:250px"><div style="font:700 92px 'DejaVu Sans Mono';color:#fff;background:linear-gradient(180deg,#0b1a4a,#1d0b5a);border:8px solid #00f0ff;border-radius:22px;padding:22px 48px 26px;text-align:left;box-shadow:0 0 70px rgba(0,240,255,.65),inset 0 0 30px rgba(0,240,255,.25)"><span style="font-size:46px;color:#00f0ff;letter-spacing:6px">▶ NPC MODE</span><br>MY FAMILY = <span style="color:#ffe600">NPCs</span><span style="color:#ff2bd6">▼</span></div></div>`,
};
const K = 40, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 260px 60px ${c}"></div>`;
// RPG dialogue box at the top, typewriter text
const dlg = (W, who, txt, p, col = '#00f0ff', extra = '') => { const n = Math.floor(txt.length * Math.min(1, p * 1.6)); return `<div style="position:absolute;left:50%;top:96px;transform:translateX(-50%) scale(${0.9 + W.ease(Math.min(1, p * 3)) * 0.1});opacity:${Math.min(1, p * 4)};min-width:980px;padding:20px 40px 24px;border-radius:22px;background:linear-gradient(180deg,rgba(10,20,70,.94),rgba(40,10,90,.94));border:6px solid ${col};box-shadow:0 0 50px ${col}aa;color:#fff;font:700 58px 'DejaVu Sans Mono';white-space:nowrap"><div style="font:900 34px 'Fira Sans';letter-spacing:5px;color:${col};margin-bottom:6px">💬 ${who}</div>“${txt.slice(0, n)}”<span style="color:#ffe600;opacity:${Math.sin(p * 40) > 0 ? 1 : 0.2}">▼</span>${extra}</div>`; };
// NPC tag over a head
const tag = (W, ch, label, col, dy = 1.05) => { const [x, y, z] = W.screenOf(ch, dy); if (z > 1) return ''; return `<div style="position:absolute;left:${x}px;top:${y - 40}px;transform:translateX(-50%);padding:6px 20px;border-radius:14px;background:rgba(15,8,45,.9);border:4px solid ${col};color:#fff;font:900 34px 'Fira Sans';letter-spacing:3px;white-space:nowrap;box-shadow:0 0 26px ${col}">${label}</div><div style="position:absolute;left:${x}px;top:${y - 118 + Math.sin(Date.now() / 200) * 0}px;transform:translateX(-50%);font:900 64px 'Fira Sans';color:${col};text-shadow:0 0 20px ${col}">!</div>`; };
const kit = (W, table = true) => { W.only('KIT'); W.KITT.visible = table; };
const point = (ch, s = 1) => { ch.armR.sh.rotation.set(-1.45, 0, 0.25 * s); ch.armR.el.rotation.x = -0.1; };
export const lines = [
  (S, W) => { // hook: family frozen as NPCs
    const { C, place, idle, lerp, shot, chip, glitch } = W; kit(W, false);
    place(C.hero, K - 2.5, -0.5, 0.75); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -0.9 - Math.sin(S.t * 10) * 0.1); C.hero.armR.sh.rotation.set(0, 0, 0.9 + Math.sin(S.t * 10) * 0.1);
    const fam = [[C.dad, K - 0.4], [C.sis, K + 1.15], [C.mom, K + 2.7]]; fam.forEach(([c, x], i) => { place(c, x, -2.1, -0.25); idle(c, S.t * 0.4, i); c.armL.sh.rotation.set(0, 0, -0.12); c.armR.sh.rotation.set(0, 0, 0.12); });
    S.mood = { hero: 'shocked', dad: 'neutral', sis: 'neutral', mom: 'neutral' }; S.look = { hero: [0.4, 0.05] };
    shot([K + lerp(0.6, 0.3, S.k), 2.45, lerp(6.0, 5.3, S.k)], [K + 0.3, 1.85, -1.4]);
    S.h += vig(`rgba(0,240,255,${0.22 + 0.1 * Math.sin(S.t * 9)})`) + (Math.sin(S.t * 3) > 0.92 ? glitch() : '') + tag(W, C.dad, 'NPC · DAD', '#2f7dff') + tag(W, C.sis, 'NPC · SIS', '#b03dff') + tag(W, C.mom, 'NPC · MOM', '#ff4f9a') + chip('🎮 FAMILY: NPC MODE', { left: 70, top: 96, col: '#00f0ff' });
  },
  (S, W) => { // dad: close the door
    const { C, place, idle, homeState, lerp, shot, chip } = W; W.only('HOME'); homeState({ open: 0.9, sky: '#bfe9ff' }); W.night(0.85);
    place(C.hero, H - 2.0, -4.2, 0.3); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -0.4); C.hero.armR.sh.rotation.set(0, 0, 0.4);
    place(C.dad, H + 0.3, -2.6, -0.55); idle(C.dad, S.t, 1); point(C.dad, -1); C.dad.armR.sh.rotation.x = -1.45 + Math.sin(S.t * 14) * 0.12; C.dad.armL.sh.rotation.set(0, 0, -0.5); C.dad.armL.el.rotation.x = -1.4;
    S.mood = { dad: 'angry', hero: 'nervous' }; S.look = { dad: [-0.3, 0] };
    shot([H + lerp(0.2, -0.2, S.k), 2.5, lerp(2.6, 2.0, S.k)], [H - 0.6, 2.05, -3.2]);
    S.h += vig('rgba(80,180,255,.35)') + dlg(W, 'DAD (NPC)', 'Close the door!', S.lt / 1.2, '#2f7dff') + chip(`🔁 SAID ${(4812 + Math.floor(S.k * 3)).toLocaleString('en')}×`, { left: 70, top: 320, col: '#2f7dff' });
  },
  (S, W) => { // sister: it wasn't me
    const { C, place, idle, lerp, shot, chip, cross, PROPS } = W; kit(W, false);
    place(C.sis, K + 0.9, -1.9, -0.35); idle(C.sis, S.t); cross(C.sis); C.sis.head.rotation.z = Math.sin(S.t * 3) * 0.08;
    place(C.hero, K - 1.2, -1.2, 0.55); idle(C.hero, S.t, 1); point(C.hero); PROPS.cookie.visible = false;
    S.mood = { sis: 'smug', hero: 'angry' }; S.look = { sis: [-0.35, 0.1] };
    shot([K + lerp(-0.1, 0.2, S.k), 2.4, lerp(4.0, 3.4, S.k)], [K + 0.1, 2.0, -1.6]);
    S.h += dlg(W, 'SIS (NPC)', 'It wasn’t me.', S.lt / 1.0, '#b03dff') + chip('🍪 COOKIE JAR: EMPTY', { right: 70, top: 330, col: '#ffb02b' });
  },
  (S, W) => { // mom: have you eaten?
    const { C, place, idle, POT, lerp, shot, counter } = W; kit(W, true);
    place(C.mom, K + 0.6, -2.4, -0.3); idle(C.mom, S.t); POT.visible = true; C.mom.armL.sh.rotation.set(-1.1, 0, 0.2); C.mom.armR.sh.rotation.set(-1.1, 0, -0.2); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.4;
    S.mood = { mom: 'happy' }; S.look = { mom: [-0.2, 0] };
    shot([K + lerp(0.9, 0.6, S.k), 2.5, lerp(3.4, 2.8, S.k)], [K + 0.5, 2.15, -2.3]);
    S.h += dlg(W, 'MOM (NPC)', 'Have you eaten?', S.lt / 1.0, '#ff4f9a') + W.chip(`🔁 ASKED TODAY: ${S.k < 0.5 ? 11 : 12}×`, { left: 70, top: 330, col: '#ff4f9a' });
  },
  (S, W) => { // hero: yes I ate three times
    const { C, place, idle, POT, lerp, shot, options } = W; kit(W, true);
    place(C.mom, K + 0.35, -2.4, -0.45); idle(C.mom, S.t); POT.visible = true; C.mom.armL.sh.rotation.set(-1.1, 0, 0.2); C.mom.armR.sh.rotation.set(-1.1, 0, -0.2); C.mom.armL.el.rotation.x = C.mom.armR.el.rotation.x = -0.4;
    place(C.hero, K - 1.6, -1.9, 0.5); idle(C.hero, S.t, 1); C.hero.root.position.y = Math.abs(Math.sin(S.t * 7)) * 0.08; C.hero.armL.sh.rotation.set(-0.3, 0, -2.4); C.hero.armR.sh.rotation.set(-0.3, 0, 2.4); C.hero.armL.el.rotation.z = -0.4; C.hero.armR.el.rotation.z = 0.4;
    S.mood = { hero: 'shocked', mom: 'happy' };
    shot([K + lerp(-0.3, 0.0, S.k), 2.45, lerp(5.0, 4.5, S.k)], [K + 0.1, 1.9, -2.1]);
    S.h += options([['Yes, I ate. 3 times.', 'TRUE', '#55ffa0'], ['I’m full, mom!', 'TRUE', '#55ffa0'], ['…', '', '']], S.lt < 0.4 ? -1 : 0, Math.min(1, S.lt / 0.3), { side: 'right', top: 250, w: 640 });
  },
  (S, W) => { // full plate anyway
    const { C, place, idle, FEAST, lerp, shot, chip, seg, pop } = W; kit(W, true); FEAST.visible = true;
    place(C.hero, K - 0.2, -2.25, 0.05); idle(C.hero, S.t); C.hero.armL.sh.rotation.set(0, 0, -0.5); C.hero.armR.sh.rotation.set(0, 0, 0.5); C.hero.root.scale.setScalar(1);
    place(C.mom, K + 1.65, -2.0, -0.55); idle(C.mom, S.t, 1); C.mom.armL.sh.rotation.set(0, 0, -2.2); C.mom.armR.sh.rotation.set(-1.2, 0, 0.1); C.mom.armR.el.rotation.x = -0.3;
    S.mood = { hero: 'shocked', mom: 'love' }; S.look = { hero: [0, -0.35] };
    shot([K + lerp(0.6, 0.3, S.k), 2.7, lerp(4.9, 4.4, S.k)], [K + 0.5, 2.25, -1.8]);
    S.h += pop('🍗 +1 FULL PLATE', seg(S.lt, 0.2, 0.6), 'linear-gradient(90deg,#ff8a1f,#ff2b8a)', 100) + chip('❌ YOUR CHOICE: IGNORED', { left: 70, top: 300, col: '#ff4a5a' });
  },
  (S, W) => { // twist: packing for college
    const { C, place, idle, homeState, suitcase, PACK, lerp, shot, night, banner, seg, tear } = W; W.only('HOME'); homeState({ open: 0.6, sky: '#ff9a5c' }); night(0.6);
    place(C.hero, H - 1.6, -3.4, 0.45); idle(C.hero, S.t); PACK.visible = true; C.hero.armL.sh.rotation.set(0, 0, -0.2); C.hero.armR.sh.rotation.set(-0.3, 0, 0.15); suitcase(H - 0.9, -3.0, 0.3);
    place(C.mom, H + 0.9, -2.6, -0.5); idle(C.mom, S.t, 1); C.mom.armL.sh.rotation.set(-0.9, 0, 0.35); C.mom.armR.sh.rotation.set(-0.9, 0, -0.35); C.mom.armL.el.rotation.set(-0.9, 0, 0.4); C.mom.armR.el.rotation.set(-0.9, 0, -0.4);
    S.mood = { hero: 'nervous', mom: 'sad' }; S.look = { mom: [-0.35, -0.05], hero: [0.3, 0] };
    shot([H + lerp(0.4, 0.0, S.k), 2.4, lerp(3.4, 2.9, S.k)], [H - 0.3, 1.95, -2.9]);
    S.h += vig('rgba(120,40,200,.35)') + banner('🎓 NEW CHAPTER: COLLEGE', seg(S.lt, 0.2, 0.5), '#ffb02b').replace('style="', 'style="top:110px;') + (S.lt > 1.2 ? tear(C.mom, ((S.lt - 1.2) / 1.4) % 1, 1) : '');
  },
  (S, W) => { // payoff: new dialogue line
    hug(S, W); const { lerp, shot, seg, toast } = W; S.mood = { hero: 'love', mom: 'sad' };
    shot([H + lerp(0.2, 0.5, S.k), 2.35, lerp(2.9, 3.8, S.k)], [H + 0.15, 2.0, -2.8]);
    const p = seg(S.lt, 1.6, 2.0);
    S.h += (S.lt < 1.6 ? toast('✨', 'NEW DIALOGUE UNLOCKED', seg(S.lt, 0.1, 0.4), '#ffe600') : dlg(W, 'MOM · NEW LINE ✨', 'Text me when you get there.', (S.lt - 1.6) / 1.6, '#ffe600')) + [0, 1, 2, 3, 4, 5].map(i => { const q = (S.t * 0.5 + i / 6) % 1; return `<div style="position:absolute;left:${520 + i * 160}px;top:${860 - q * 420}px;font:${46 + (i % 3) * 18}px Noto Color Emoji;opacity:${p * (1 - q)}">${['💗', '📱', '🥹'][i % 3]}</div>`; }).join('');
  },
];
function hug(S, W) {
  const { C, place, idle, homeState, suitcase, PACK, night } = W; W.only('HOME'); homeState({ open: 0.6, sky: '#ff9a5c' }); night(0.75);
  place(C.hero, H - 0.62, -2.8, 0.8); idle(C.hero, S.t); PACK.visible = true; place(C.mom, H + 0.82, -3.0, -0.8); idle(C.mom, S.t, 1); suitcase(H - 1.7, -3.2, 0.4);
  C.hero.armL.sh.rotation.set(-1.2, 0, 0.35); C.hero.armR.sh.rotation.set(-1.2, 0, 0.1); C.hero.armL.el.rotation.set(-0.3, 0, 0.3); C.hero.armR.el.rotation.set(-0.3, 0, -0.3); C.mom.armL.sh.rotation.set(-1.35, 0, -0.1); C.mom.armR.sh.rotation.set(-1.35, 0, -0.35); C.mom.armL.el.rotation.set(-0.3, 0, 0.3); C.mom.armR.el.rotation.set(-0.3, 0, -0.3); C.hero.body.rotation.x = C.mom.body.rotation.x = 0.1; C.hero.head.rotation.z = 0.12; C.mom.head.rotation.z = -0.12;
}
export function endScene(S, W) { hug(S, W); W.pose(W.C.hero, S.t, { mood: 'love' }); W.pose(W.C.mom, S.t, { mood: 'love' }); W.shot([H + 0.5, 2.4, 3.9], [H + 0.15, 1.95, -2.8], 1.0, 0.02); }
