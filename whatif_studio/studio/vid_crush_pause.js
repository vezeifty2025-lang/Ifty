// What if life had a pause menu? (crush texts first)
export const meta = {
  question: 'What would <em>YOU</em><br>reply? 💘',
  send: 'Send this to the friend who overthinks 💘',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:auto;right:40px;width:680px;text-align:center"><div style="padding:16px 50px 30px;border-radius:50px;background:rgba(20,0,50,.88);border:8px solid #ff3dd6;box-shadow:0 0 90px rgba(255,61,214,.75),inset 0 0 40px rgba(255,61,214,.4)"><div style="font:700 44px 'DejaVu Serif Condensed';color:#9ff;letter-spacing:4px;white-space:nowrap">WHAT IF LIFE HAD A</div><div style="font:700 140px 'DejaVu Serif Condensed';line-height:.95;white-space:nowrap;color:#fff;text-shadow:0 0 40px #ff3dd6,6px 6px 0 #4a0050">PAUSE</div><div style="font:700 74px 'DejaVu Serif Condensed';color:#ffd23f">button?</div></div></div>`,
};
const H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
const dim = (a = 0.45) => `<div style="position:absolute;inset:0;background:rgba(60,0,110,${a * 0.45})"></div>`;
const paused = (S, txt = '⏸ PAUSED', top = 96, col = '#ff3dd6') => `<div style="position:absolute;left:50%;top:${top}px;transform:translateX(-50%);padding:10px 50px;border-radius:24px;background:rgba(20,0,50,.9);border:6px solid ${col};font:900 92px 'Fira Sans',Noto Color Emoji;color:#fff;letter-spacing:8px;white-space:nowrap;text-shadow:0 0 30px ${col};box-shadow:0 0 60px ${col}99;opacity:${0.75 + 0.25 * Math.sin(S.t * 5)}">${txt}</div>`;
// phone panel with her message
const phone = (S, p, { typing = false, reply = '', left = 70, top = 230 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;width:520px;padding:22px 24px 28px;border-radius:44px;background:#14082e;border:8px solid #2a1860;box-shadow:0 0 60px rgba(120,80,255,.6);opacity:${Math.min(1, p * 3)};transform:translateY(${(1 - Math.min(1, p * 3)) * 40}px)"><div style="font:800 30px 'Fira Sans',Noto Color Emoji;color:#ff9ad8;margin-bottom:14px">💘 HER</div><div style="display:inline-block;padding:18px 26px;border-radius:30px 30px 30px 8px;background:#ff3d9a;color:#fff;font:800 42px 'Poppins',Noto Color Emoji;line-height:1.2">are you free on New Year's Eve? 👀</div>${typing ? `<div style="margin-top:18px;display:inline-block;padding:14px 26px;border-radius:30px;background:#3a2a70;color:#fff;font:900 44px 'Fira Sans'">${'•'.repeat(1 + Math.floor(S.t * 4) % 3)}</div>` : ''}${reply ? `<div style="margin-top:18px;text-align:right"><span style="display:inline-block;padding:18px 30px;border-radius:30px 30px 8px 30px;background:#2fb8ff;color:#fff;font:800 48px 'Poppins',Noto Color Emoji">${reply}</span></div>` : ''}</div>`;
const pmenu = (S, opts, sel, p, title = 'PAUSE MENU', top = 250) => p <= 0 ? '' : `<div style="position:absolute;right:90px;top:${top}px;width:760px;padding:26px 34px;border-radius:30px;background:linear-gradient(160deg,rgba(40,0,80,.95),rgba(10,0,40,.95));border:6px solid #3dfff0;box-shadow:0 0 70px #3dfff099;opacity:${Math.min(1, p * 3)};transform:scale(${0.85 + Math.min(1, p * 3) * 0.15});transform-origin:right top"><div style="font:900 40px 'Fira Sans';letter-spacing:6px;color:#3dfff0;margin-bottom:12px">${title}</div>${opts.map((o, i) => `<div style="margin:10px 0;padding:14px 26px;border-radius:18px;font:800 50px 'Fira Sans',Noto Color Emoji;${i === sel ? 'background:#ffd23f;color:#2a0030;box-shadow:0 0 30px #ffd23f' : 'background:rgba(255,255,255,.08);color:#fff'}">${i === sel ? '▶ ' : ''}${o}</div>`).join('')}</div>`;
const bed = (S, W, k = 0.6) => { const { C, place, only, idle } = W; only('BED'); W.bloom.strength = 0.15; W.night(Math.min(1, k + 0.25)); place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); C.hero.body.rotation.x = 0.1; };
const holdPhone = C => { C.hero.armL.sh.rotation.set(-1.0, 0, 0.3); C.hero.armR.sh.rotation.set(-1.0, 0, -0.3); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.3; C.hero.head.rotation.x = 0.2; };
const bedShot = (W, S, a = 0.3, b = 0.7) => W.shot([W.lerp(a, b, S.k), 2.6, W.lerp(1.2, 0.8, S.k)], [3.3, 1.9, -3.7], undefined, 0.004);
const hearts = (S, a = 1) => [...Array(8)].map((_, i) => { const q = (S.t * 0.5 + i / 8) % 1; return `<div style="position:absolute;left:${700 + i * 90 + Math.sin(q * 6 + i) * 30}px;top:${760 - q * 500}px;font:${50 + i % 3 * 18}px Noto Color Emoji;opacity:${(1 - q) * a}">💘</div>`; }).join('');
const drafts = (S, n) => [...Array(6)].map((_, i) => { const q = (S.t * 0.35 + i / 6) % 1; return `<div style="position:absolute;left:${640 + (i % 3) * 300}px;top:${250 + Math.floor(i / 3) * 120 + q * 40}px;padding:10px 22px;border-radius:20px;background:#fff;color:#2a1060;font:800 34px 'Poppins';opacity:${0.25 + 0.5 * Math.sin(q * 3.14)};text-decoration:line-through">${['hey', 'sure!!', 'maybe?', 'lol yes', 'who is this', 'yes 😳'][i]}</div>`; }).join('') + `<div style="position:absolute;left:70px;top:640px;padding:12px 30px;border-radius:20px;background:rgba(20,0,50,.9);border:5px solid #ff3d6a;font:900 52px 'Fira Sans',Noto Color Emoji;color:#fff">📝 DRAFTS: ${n}</div>`;
export const lines = [
  (S, W) => { // hook: game paused, her text on screen
    bed(S, W, 0.55); const { C } = W; holdPhone(C); S.mood = { hero: 'shocked' };
    bedShot(W, S, 0.9, 1.1);
    S.h += dim(0.32) + vig('rgba(255,61,214,.35)') + phone(S, 1, { top: 96 }) + paused(S).replace('left:50%', 'left:76%');
  },
  (S, W) => { // she texted
    bed(S, W, 0.65); const { C, seg } = W; holdPhone(C); S.mood = { hero: 'love' };
    bedShot(W, S, 0.6, 0.9);
    S.h += vig('rgba(255,61,154,.3)') + hearts(S, 0.8) + phone(S, seg(S.lt, 0.1, 0.4), { top: 240 }) + W.chip('📳 NEW MESSAGE', { right: 70, top: 96, col: '#ff3d9a' });
  },
  (S, W) => { // pause the game!
    bed(S, W, 0.6); const { C, seg } = W; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.head.rotation.x = -0.05;
    S.mood = { hero: 'panic' };
    W.shot([W.lerp(0.2, 0.4, S.k), 2.6, W.lerp(1.6, 1.3, S.k)], [3.3, 2.0, -3.7], undefined, 0.004);
    const p = seg(S.lt, 0.5, 0.7);
    S.h += (p > 0 ? dim(0.4 * p) + paused(S) + W.chip('⏱ TIME: FROZEN', { left: 70, top: 640, col: '#3dfff0' }) : vig('rgba(255,61,154,.3)'));
  },
  (S, W) => { // options menu
    bed(S, W, 0.6); const { C, seg } = W; holdPhone(C); C.hero.head.rotation.y = -0.3; S.mood = { hero: 'nervous' };
    bedShot(W, S, 1.4, 1.6);
    const sel = Math.min(2, Math.floor(seg(S.lt, 0.2, S.span * 0.9) * 3));
    S.h += dim(0.4) + pmenu(S, ['😎 ACT COOL', '🤪 SEND 40 EMOJIS', '🏃 RUN'], sel, seg(S.lt, 0, 0.3)) + paused(S, '⏸ PAUSED', 96).replace('left:50%', 'left:30%');
  },
  (S, W) => { // option four
    bed(S, W, 0.6); const { C, seg } = W; C.hero.armL.sh.rotation.set(-1.2, 0, 0.2); C.hero.armL.el.rotation.x = -2.0; C.hero.head.rotation.z = 0.2; S.mood = { hero: 'smug' };
    bedShot(W, S, 1.4, 1.2);
    S.h += dim(0.4) + pmenu(S, ['😎 ACT COOL', '🤪 SEND 40 EMOJIS', '🏃 RUN', '😴 PRETEND I\'M ASLEEP'], 3, 1, 'SECRET OPTION') + paused(S, '⏸ PAUSED', 96).replace('left:50%', 'left:30%');
  },
  (S, W) => { // 200 replies later
    bed(S, W, 0.5); const { C, seg } = W; holdPhone(C); C.hero.hips.position.y += Math.sin(S.t * 30) * 0.01; S.mood = { hero: 'panic' };
    bedShot(W, S, 0.8, 0.5);
    S.h += dim(0.42) + vig(`rgba(255,0,60,${0.25 + 0.12 * Math.sin(S.t * 12)})`) + drafts(S, 12 + Math.floor(seg(S.lt, 0, S.span) * 188)) + paused(S, '⏸ PAUSED: 3 HOURS', 96, '#ff3d6a');
  },
  (S, W) => { // twist: her side, she paused too
    const { C, place, only, idle, homeState, lerp, shot, seg } = W; only('HOME'); homeState({ open: 0, sky: '#3a2a8a' }); W.night(0.85);
    place(C.girl, H + 2.05, -2.95, 0, { seated: true }); idle(C.girl, S.t);
    C.girl.armL.sh.rotation.set(-1.0, 0, 0.3); C.girl.armR.sh.rotation.set(-1.0, 0, -0.3); C.girl.armL.el.rotation.x = C.girl.armR.el.rotation.x = -1.3; C.girl.head.rotation.x = 0.2;
    S.mood = { girl: 'nervous' };
    shot([H + lerp(0.6, 0.9, S.k), 2.6, lerp(1.9, 1.5, S.k)], [H + 2.3, 2.05, -2.95]);
    const p = seg(S.lt, 0.3, 0.6);
    S.h += dim(0.3) + vig('rgba(61,255,240,.3)') + paused(S, '⏸ HER GAME: PAUSED', 96, '#3dfff0') + W.chip(`✍️ TYPING… ${Math.floor(seg(S.lt, 0.6, S.span) * 60)} MIN`, { left: 70, top: 640, col: '#ff3d9a' }).replace('padding', `opacity:${p};padding`) + pmenu(S, ['💬 SAY YES', '😳 WAIT FOR HIM'], 1, seg(S.lt, 1.2, 1.5), 'HER PAUSE MENU', 440);
  },
  (S, W) => { // friend: bro just say yes
    bed(S, W, 0.7); const { C, place, idle, lerp, shot, seg } = W; holdPhone(C); S.mood = { hero: 'love', friend: 'angry' };
    place(C.friend, 1.5, -2.2, -0.9); idle(C.friend, S.t, 1); C.friend.armR.sh.rotation.set(-1.5, 0, 0.6); C.friend.armR.el.rotation.x = -0.1; C.friend.armL.sh.rotation.set(0, 0, -2.4);
    S.look = { friend: [0.3, 0] };
    shot([lerp(-0.2, 0.2, S.k), 2.6, lerp(3.4, 3.0, S.k)], [2.4, 2.0, -3.0]);
    const p = seg(S.lt, 0.7, 1.0);
    S.h += vig('rgba(255,200,0,.3)') + (p > 0 ? hearts(S, p) + phone(S, 1, { reply: 'YES 💘', top: 200 }) + paused(S, '▶ RESUMED', 96, '#3dff9a').replace('left:50%', 'left:62%') : paused(S, '⏸ PAUSED', 96).replace('left:50%', 'left:62%'));
  },
];
export function endScene(S, W) { bed(S, W, 0.7); holdPhone(W.C); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([0.6, 2.6, 1.0], [3.3, 1.9, -3.7], 1.0, 0.02); }
