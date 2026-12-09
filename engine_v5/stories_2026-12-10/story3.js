const BADGES = [
  { t0: .1, t1: 3.4, text: 'WRINKLY FINGERS', sub: 'not soaked skin', color: '#5ab8ff' },
  { t0: 3.5, t1: 3.9, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.0, t1: 10.6, text: 'NERVES TIGHTEN VESSELS', sub: 'skin gets pulled in', color: '#ff7a8a' },
  { t0: 10.7, t1: 13.3, text: 'DAMAGED NERVES = NO WRINKLES', color: '#ffd23f' },
  { t0: 13.4, t1: 15.4, text: 'MAY HELP GRIP', color: '#7CFC8A' },
  { t0: 15.5, t1: 17.8, text: 'STUDIES DISAGREE', color: '#fb923c' }
];
const bt = mkScene('bath', 0, { bg: 0xcfe8f5, key: 1.05, amb: .65, fogNear: 25, fogFar: 70 });
room(bt, TEX.tiles('#f1f5f9', '#bae6fd', [8, 8]), T.panel('#38bdf8', [6, 2]));
box(bt, 3.6, 1.0, 1.7, 0xf8fafc, .6, .5, .5); box(bt, 3.2, .06, 1.3, T.water('#38bdf8', '#e0f2fe', [3, 2]), .6, 1.02, .5, { edges: false });
for (let i = 0; i < 9; i++) sph(bt, .16 + (i % 3) * .05, 0xffffff, -.5 + i * .3, 1.12 + (i % 2) * .08, .4 + (i % 3) * .15);
sph(bt, .24, 0xfacc15, 1.7, 1.18, .6); sph(bt, .12, 0xf97316, 1.88, 1.2, .62);
windowSky(bt, -3.2, 3.2, -3.5, 2.2, 1.7, '#7dd3fc', '#e0f2fe'); poster(bt, ['BATH', 'TIME'], '#ecfeff', '#0e7490', 3.6, 3.2, -3.5, 1.3, 1.7, 0); plant(bt, -4.6, -2.4, 1.2); shelf(bt, 0, 2.6, -3.4, 5, 2.0); shaft(bt, 2, 5.4, -2, .4);
const zoe = mkc({ shirtColor: '#a855f7', accent: '#faf5ff', tag: 'ZOE', hairColor: 0x7c2d12 }, 'bath', [-1.5, 2.4], .25);
const lb = labRoom('lab', 200, 'SKIN LAB', ['NERVES', '#f472b6'], ['VESSELS', '#f87171']);
const skin = 0xf4b69a; box(lb, 1.8, .4, 1.5, 0x475569, 1.2, .2, 1.2);
const palmM = box(lb, 1.7, .5, 1.3, skin, 1.2, .65, 1.2); const fingers = []; for (let i = 0; i < 4; i++) fingers.push(box(lb, .32, .3, 1.5, skin, .6 + i * .4, .65, 2.3)); const thumb = box(lb, .5, .3, .35, skin, 2.15, .65, 1.9, { ry: .6 });
const vess = []; for (let i = 0; i < 4; i++) vess.push(glow(lb, .12, .12, 1.4, 0xef4444, .6 + i * .4, .93, 2.3, 0xef4444, .8));
sign(lb, 'FINGER', '#0f172a', '#facc15', 1.2, 2.5, 1.2, 1.6, .4);
const zoe2 = mkc({ shirtColor: '#a855f7', accent: '#faf5ff', tag: 'ZOE', hairColor: 0x7c2d12 }, 'lab', [-1.3, 2.8], .3);
const gp = mkScene('grip', 400, { bg: 0xfde8c8, key: 1.05, amb: .62, fogNear: 25, fogFar: 70 });
room(gp, TEX.wood('#c68a4e', '#a9703a', [5, 5]), TEX.wall('#fcd9a8', [4, 2]));
box(gp, 3.4, .8, 1.6, 0x92400e, .6, .4, 1.0); cyl(gp, .6, .45, .4, 0xe0f2fe, .6, .95, 1.0); for (let i = 0; i < 7; i++) sph(gp, .13, [0xef4444, 0x3b82f6, 0x22c55e, 0xfacc15][i % 4], .35 + (i % 4) * .15, 1.22 + (i >> 2) * .1, .9 + (i % 3) * .1);
sign(gp, 'MAY HELP', '#14532d', '#f0fdf4', -.8, 2.6, -1.0, 1.9, .5); sign(gp, 'STUDIES DISAGREE', '#7c2d12', '#ffedd5', 1.9, 2.6, -1.0, 2.7, .5);
poster(gp, ['WET', 'GRIP'], '#0f172a', '#facc15', -4.5, 3.0, -3.5, 1.3, 1.7, 0); plant(gp, 5.0, -1.8, 1.2); shaft(gp, 0, 5.4, -1, .4);
const zoe3 = mkc({ shirtColor: '#a855f7', accent: '#faf5ff', tag: 'ZOE', hairColor: 0x7c2d12 }, 'grip', [-1.1, 2.6], .25);
const CAST = { zoe, zoe2, zoe3 };
act(zoe, 0, 'hold_front', 'shocked'); act(zoe, 2.0, 'point', 'worried'); act(zoe, 3.5, 'think', 'worried');
act(zoe2, 0, 'idle', 'neutral'); act(zoe2, 4.1, 'point', 'happy'); act(zoe2, 7.8, 'talk', 'happy'); act(zoe2, 10.8, 'point', 'shocked');
act(zoe3, 0, 'idle', 'neutral'); act(zoe3, 13.5, 'point', 'happy'); act(zoe3, 15.6, 'shrug', 'worried');
ANIM.push(t => {
  const sq = ez((t - 4.3) / 1.2) * (t < 10.6 ? 1 : 1 - ez((t - 10.6) / .8)); fingers.forEach((f, i) => { f.scale.x = 1 - sq * .35; f.scale.y = 1 + sq * .1 + Math.sin(t * 5 + i) * .03 * sq; }); vess.forEach(v => { v.scale.x = 1 - sq * .6; v.scale.y = 1 - sq * .6; });
});
const SHOTS = [
  sh(0, 3.9, 'bath', [[-.1, 2.8, 9.4], [-.2, 1.9, 1.4]], [[.1, 2.8, 8.4], [-.2, 1.9, 1.4]], 68, { shake: [2.6, .3, .03] }),
  sh(3.9, 7.5, 'lab', [[.1, 2.6, 9.0], [.0, 1.4, 1.8]], [[.3, 2.4, 8.2], [.1, 1.4, 1.8]], 68),
  sh(7.5, 10.6, 'lab', [[1.8, 2.8, 6.2], [1.3, .8, 1.9]], [[1.4, 3.2, 5.0], [1.3, .8, 1.9]], 64, { roll0: -.05 }),
  sh(10.6, 13.4, 'lab', [[.3, 2.6, 8.8], [.2, 1.5, 1.8]], [[-.1, 2.4, 7.8], [.0, 1.5, 1.8]], 66),
  sh(13.4, 15.5, 'grip', [[-.4, 2.6, 9.0], [-.4, 1.6, 1.4]], [[-.2, 2.4, 8.2], [-.3, 1.6, 1.4]], 68, { roll0: .04 }),
  sh(15.5, 18.0, 'grip', [[.2, 2.4, 8.4], [.0, 1.6, 1.4]], [[-.2, 2.2, 7.6], [-.2, 1.6, 1.4]], 68)
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
