const BADGES = [
  { t0: .1, t1: 1.9, text: 'ONE VIDEO', sub: 'broke YouTube', color: '#ffd23f' },
  { t0: 4.1, t1: 7.4, text: '32-BIT COUNTER', color: '#5ab8ff' },
  { t0: 7.5, t1: 10.4, text: 'MAX: 2,147,483,647', color: '#ff5a4f' },
  { t0: 10.5, t1: 13.8, text: 'DEC 2014', sub: 'limit reached', color: '#ffd23f' },
  { t0: 14.0, t1: 18.3, text: 'NEVER EXPECTED IT', color: '#ff5a4f' },
  { t0: 18.4, t1: 20.9, text: '64-BIT UPGRADE', color: '#7CFC8A' },
  { t0: 21.2, t1: 23.8, text: '9 QUINTILLION', sub: 'new limit', color: '#ffd23f' }
];
const gd = mkScene('dance', 0, { bg: 0x35245e, key: 1.0, keyColor: 0xffe4fa, amb: .8 });
floorP(gd, T.checker('#f472b6', '#7c3aed', [10, 10]), 28, 28); wallP(gd, T.panel('#2a1b52', [6, 2]), 20, 7, 0, 3.5, -3.6, 0);
neon(gd, 'DANCE', 0, 4.2, -3.4, 3.4, .9, '#22d3ee'); for (let i = 0; i < 6; i++) glow(gd, .5, .5, .1, 0xffffff, -4.5 + i * 1.8, 5.3, -3.4, [0xf472b6, 0x22d3ee, 0xfacc15][i % 3], 1);
box(gd, 8, .3, 2.4, T.stripes('#a855f7', '#6d28d9', [6, 1]), 0, .15, -2.1); for (const x of [-4.8, 4.8]) { box(gd, 1.2, 2.4, 1.0, 0x1f2937, x, 1.2, -2.0); cyl(gd, .35, .35, .1, 0x9ca3af, x, 1.5, -1.45, { rx: Math.PI / 2 }); cyl(gd, .25, .25, .1, 0x9ca3af, x, .8, -1.45, { rx: Math.PI / 2 }); }
sph(gd, .6, M(0xffffff, null, 0xffffff, .8), 0, 6.4, -2); bigScreen(gd, 0, 2.6, -3.4, 2.4, 1.2, 'VIDEO', '#f472b6'); shaft(gd, 0, 3, -1, .3); shaft(gd, -2, 3, -1, -.4);
const gv = mkScene('server', 200, { bg: 0x0d1b2a, key: .9, keyColor: 0xcfe6ff, amb: .75 });
floorP(gv, TEX.tiles('#1e293b', '#0f172a', [8, 8]), 28, 28); wallP(gv, T.panel('#16263a', [6, 2]), 20, 7, 0, 3.5, -3.4, 0);
for (let i = 0; i < 7; i++) { box(gv, 1.0, 3.4, .8, 0x1f2937, -4.5 + i * 1.5, 1.7, -2.8); for (let k = 0; k < 6; k++) glow(gv, .8, .14, .05, 0x111827, -4.5 + i * 1.5, .5 + k * .5, -2.38, [0x22c55e, 0x38bdf8, 0xfacc15][(i + k) % 3], .9); }
sign(gv, '32-BIT', '#7f1d1d', '#fecaca', -5.8, 3.6, -3.3, 2.2, .7); bigScreen(gv, 4.0, 2.6, -2.2, 1.6, 1.0, '2147483647', '#f87171'); box(gv, 1.6, .9, .8, 0x374151, -3.6, .45, -1.0); plant(gv, 5.2, -.4, 1.1); shaft(gv, 0, 3.4, -1, .3);
const gx = mkScene('dash', 400, { bg: 0x10243a, key: 1.0, keyColor: 0xdbeafe, amb: .8 });
floorP(gx, TEX.tiles('#e2e8f0', '#cbd5e1', [8, 8]), 28, 28); wallP(gx, T.panel('#0b1b2e', [8, 2]), 22, 8, 0, 4, -3.6, 0);
bigScreen(gx, 0, 3.0, -3.4, 6.0, 2.6, '9,223,372,036', '#4ade80'); sign(gx, '64-BIT', '#14532d', '#bbf7d0', -5.8, 4.6, -3.3, 2.2, .7); box(gx, 4.0, .9, .9, 0x1e293b, -3.6, .45, -2.2); box(gx, 4.0, .9, .9, 0x1e293b, 3.6, .45, -2.2);
for (let i = 0; i < 4; i++) { bigScreen(gx, -4.6 + i * 1.0, 1.25, -2.18, .7, .4, 'OK', '#4ade80'); bigScreen(gx, 2.6 + i * 1.0, 1.25, -2.18, .7, .4, 'OK', '#38bdf8'); } plant(gx, -6.2, -2.4, 1.3); plant(gx, 6.2, -2.4, 1.3); shaft(gx, 0, 3.4, -1, .3);
const dancer = mkc({ shirtColor: '#111827', accent: '#facc15', tag: 'DANCER', hairColor: 0x111827, glasses: true }, 'dance', [-.2, 1.3], .15);
const eng1 = mkc({ shirtColor: '#2563eb', accent: '#f8fafc', tag: 'ENGINEER', hairColor: 0x5c3317, glasses: true }, 'server', [-.6, 1.4], .3);
const eng2 = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'BOSS', hatType: 'cap', hatColor: 0x111827 }, 'server', [2.0, .6], -.4);
const eng3 = mkc({ shirtColor: '#2563eb', accent: '#f8fafc', tag: 'ENGINEER', hairColor: 0x5c3317, glasses: true }, 'dash', [-.8, 1.4], .3);
const eng4 = mkc({ shirtColor: '#0f766e', accent: '#ecfeff', tag: 'TEAM', hairColor: 0x3b2314 }, 'dash', [1.6, .6], -.3);
const CAST = { dancer, eng1, eng2, eng3, eng4 };
act(dancer, 0, 'cheer', 'happy'); act(dancer, 1.95, 'shrug', 'smirk'); act(dancer, 3.0, 'point_up', 'happy'); act(dancer, 4.2, 'cheer', 'happy');
act(eng1, 0, 'idle', 'neutral'); act(eng1, 4.1, 'point', 'neutral'); act(eng1, 7.5, 'think', 'worried'); act(eng1, 10.6, 'panic', 'shocked'); act(eng1, 12.6, 'facepalm', 'shocked'); act(eng2, 0, 'idle', 'neutral'); act(eng2, 10.6, 'shrug', 'worried'); act(eng2, 14.0, 'talk', 'worried'); act(eng2, 16.2, 'shrug', 'sad');
act(eng3, 0, 'idle', 'neutral'); act(eng3, 18.4, 'cheer', 'happy'); act(eng3, 21.2, 'point_up', 'happy'); act(eng4, 18.4, 'wave', 'happy'); act(eng4, 20.0, 'cheer', 'happy'); act(eng4, 22.0, 'talk', 'happy');
const SHOTS = [
  shot(0, 1.95, 'dance', 'med', -.2, { fov: 60 }),
  shot(1.95, 4.09, 'dance', 'high', -.2),
  shot(4.09, 7.5, 'server', 'med', -.2, { fov: 58 }),
  shot(7.5, 10.53, 'server', 'wide', .6, { roll0: .03 }),
  shot(10.53, 13.91, 'server', 'close', -.5, { roll0: -.05, shake: [.1, .6, .05] }),
  shot(13.91, 18.36, 'server', 'low', .3, { fov: 60 }),
  shot(18.36, 21.1, 'dash', 'wide', .4),
  shot(21.1, 23.6, 'dash', 'med', -.3, { fov: 60 })
];
function updateWorld(t, sh) { }
