const BADGES = [
  { t0: .1, t1: 3.0, text: '$18 MILLION', sub: 'of maple syrup', color: '#ffd23f' },
  { t0: 5.3, t1: 7.9, text: 'STRATEGIC RESERVE', sub: 'Quebec', color: '#7CFC8A' },
  { t0: 9.2, t1: 12.4, text: '~2,700 TONNES', sub: 'siphoned out', color: '#ff5a4f' },
  { t0: 12.5, t1: 14.6, text: 'FILLED WITH WATER', color: '#5ab8ff' },
  { t0: 15.6, t1: 19.9, text: 'BARRELS TOO LIGHT', color: '#ff5a4f' },
  { t0: 20.7, t1: 23.0, text: 'NEARLY 8 YEARS', sub: 'for the mastermind', color: '#ffd23f' }
];
function barrel(g, x, y, z, txt) { return cyl(g, .42, .42, .9, TEX.label(txt || 'MAPLE', '#92400e', '#fde68a'), x, y, z); }
function barrelWall(g, x0, z, rows, cols) { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) barrel(g, x0 + c * .88 + (r % 2) * .44, .45 + r * .9, z); }
const gr = mkScene('reserve', 0, { bg: 0xd8c9a8, key: 1.1 });
floorP(gr, T.ground('#8b8478', '#5c564b', [8, 8]), 28, 28); wallP(gr, T.panel('#a8a29e', [6, 2]), 20, 7, 0, 3.5, -4.2, 0); wallP(gr, T.panel('#9c968f', [4, 2]), 12, 7, -5.5, 3.5, 2, Math.PI / 2);
barrelWall(gr, -5.6, -3.4, 4, 12); barrelWall(gr, -5.4, -2.5, 2, 4); barrelWall(gr, 3.4, -2.4, 3, 3);
sign(gr, 'MAPLE RESERVE', '#7c2d12', '#fde68a', 0, 4.4, -4.0, 4.0, .9); poster(gr, ['SYRUP', 'IS GOLD'], '#fef3c7', '#7c2d12', -3.0, 3.4, -3.9, 1.5, 1.7, 0); box(gr, 1.5, 1.0, .8, 0x374151, 5.2, .5, -.2); bigScreen(gr, 5.2, 1.6, -.2, .9, .6, 'STOCK', '#4ade80'); shaft(gr, 0, 3, -1, .4); plant(gr, -4.6, -.5, 1.0);
const gn = mkScene('night', 200, { bg: 0x0b1226, key: .7, keyColor: 0x9db4e8, amb: .55, fogNear: 12, fogFar: 36 });
floorP(gn, T.ground('#1f2937', '#0f172a', [8, 8]), 30, 30); wallP(gn, TEX.sky('#050b1a', '#1e3a8a'), 50, 16, 0, 7, -18, 0); stars(gn, 90, 14, 3);
sunMoon(gn, 5, 9, -17, 1.5, 0xe5e7eb); wallP(gn, T.panel('#1f2937', [6, 2]), 18, 6, 0, 3, -4.2, 0); barrelWall(gn, -4.8, -3.4, 3, 9); barrelWall(gn, -4.6, -2.5, 2, 3);
box(gn, 3.4, 1.8, 1.6, 0x7c2d12, 4.0, .9, -1.0); box(gn, 1.5, 1.4, 1.6, 0x1e293b, 6.4, .7, -1.0); cyl(gn, .36, .36, .1, 0x111827, 3.4, .36, -.15, { rx: Math.PI / 2 }); cyl(gn, .36, .36, .1, 0x111827, 6.4, .36, -.15, { rx: Math.PI / 2 });
for (let i = 0; i < 6; i++) cyl(gn, .03, .03, .5 + i * .1, 0x16a34a, -1.8 + i * .12, .3, .1, { rz: 1.2 }); neon(gn, 'NIGHT SHIFT', 0, 3.0, -3.9, 3.0, .7, '#fb923c'); glow(gn, .3, .3, .3, 0xfef08a, -4.2, 3.2, -3.0, 0xfef08a, 1); shaft(gn, -4.2, 3, -1, .1, 1.2);
const gi = mkScene('inspect', 400, { bg: 0xcdd9e6, key: 1.15 });
floorP(gi, T.ground('#8b8478', '#5c564b', [8, 8]), 28, 28); wallP(gi, T.panel('#b6c2d1', [6, 2]), 20, 7, 0, 3.5, -4.2, 0);
for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) barrel(gi, 1.2 + c * .88 + (r % 2) * .44, .45 + r * .9, -2.4);
barrel(gi, 2.8, 4.05, -2.4, 'EMPTY'); barrel(gi, -4.0, .45, -2.5, 'WATER'); barrel(gi, -4.0, 1.35, -2.5, 'WATER'); barrel(gi, -3.1, .45, -2.5, 'WATER');
sign(gi, 'AUDIT DAY', '#1e3a8a', '#ffffff', -1.5, 3.8, -4.0, 3.0, .8); box(gi, .2, 4.2, .1, 0x9ca3af, 5.4, 2.1, -1.2); box(gi, .1, .1, 1.0, 0x9ca3af, 5.4, 4.2, -1.2); box(gi, .8, 1.2, .5, 0x92400e, -3.6, 2.4, -2.5); shaft(gi, 2, 3, -1, .4); plant(gi, -5.0, -.8, 1.0);
const gc = mkScene('cell', 600, { bg: 0x2c3340, key: .9, amb: .7 });
floorP(gc, TEX.tiles('#4b5563', '#374151', [8, 8]), 26, 26); wallP(gc, T.panel('#59606c', [6, 2]), 18, 6, 0, 3, -3, 0); wallP(gc, T.panel('#505764', [4, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
for (const x of [-3.5, -2.8, -2.1, 2.1, 2.8, 3.5]) box(gc, .12, 4.5, .12, 0x1f2937, x, 2.25, 2.4); box(gc, 8, .15, .2, 0x1f2937, 0, 4.5, 2.4);
box(gc, 2.0, .4, .9, 0x6b7280, 3.2, .3, -2.2); box(gc, 1.9, .15, .8, 0xf8fafc, 3.2, .55, -2.2); poster(gc, ['8', 'YEARS'], '#fef9c3', '#7f1d1d', -2.4, 2.8, -2.9, 1.5, 1.9, 0); windowSky(gc, 0.8, 3.4, -2.93, 1.0, .8, '#334155', '#94a3b8'); sph(gc, .25, 0xea580c, -3.6, .25, -1.6); shaft(gc, .5, 3, -1, .3);
const th1 = mkc({ shirtColor: '#111827', accent: '#9ca3af', tag: 'THIEF', hatType: 'beanie', hatColor: 0x111827 }, 'night', [-1.4, 1.4], .35);
const th2 = mkc({ shirtColor: '#7f1d1d', accent: '#fecaca', tag: 'THIEF', hatType: 'beanie', hatColor: 0x1f2937, glasses: true }, 'night', [1.2, .4], -.3);
const guard = mkc({ shirtColor: '#0f766e', accent: '#ecfeff', tag: 'KEEPER', hatType: 'cap', hatColor: 0x0f766e }, 'reserve', [-.6, 1.4], .3);
const insp = mkc({ shirtColor: '#f59e0b', accent: '#1f2937', tag: 'INSPECTOR', hatType: 'helmet', hatColor: 0xfacc15, glasses: true }, 'inspect', [-.8, 1.4], .3);
const mind = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'PRISONER', hairColor: 0x3b2314 }, 'cell', [.2, 1.2], 0);
const CAST = { th1, th2, guard, insp, mind };
const jug = new THREE.Group(); cyl(jug, .14, .14, .3, 0xb45309, 0, 0, .08); th1.rightHand.add(jug); const clip = new THREE.Group(); box(clip, .3, .02, .22, 0xffffff, 0, -.02, .1); insp.rightHand.add(clip);
act(guard, 0, 'cheer', 'happy'); act(guard, 3.1, 'idle', 'neutral'); act(guard, 5.3, 'point', 'happy'); act(guard, 7.5, 'talk', 'happy');
act(th1, 0, 'idle', 'smirk'); act(th1, 8.0, 'hold_front', 'smirk'); act(th1, 9.3, 'dig', 'smirk'); act(th1, 12.6, 'hold_both', 'smirk'); act(th2, 0, 'idle', 'smirk'); act(th2, 8.5, 'talk', 'smirk'); act(th2, 10.5, 'carry', 'smirk'); act(th2, 13.0, 'cheer', 'smirk');
act(insp, 0, 'idle', 'neutral'); act(insp, 14.8, 'point_up', 'worried'); act(insp, 16.5, 'think', 'shocked'); act(insp, 18.2, 'panic', 'shocked');
act(mind, 0, 'idle', 'neutral'); act(mind, 20.7, 'facepalm', 'sad'); act(mind, 22.0, 'shrug', 'sad');
const SHOTS = [
  shot(0, 3.03, 'reserve', 'wide', .5, { roll0: .03 }),
  shot(3.03, 5.28, 'reserve', 'med', -.6),
  shot(5.28, 7.99, 'reserve', 'low', -.6, { fov: 60 }),
  shot(7.99, 11.0, 'night', 'wide', .1),
  shot(11.0, 14.74, 'night', 'close', -1.0, { roll0: -.04 }),
  shot(14.74, 17.5, 'inspect', 'med', -.8, { fov: 60 }),
  shot(17.5, 20.59, 'inspect', 'high', 0, { roll0: .05, shake: [.2, .6, .04] }),
  shot(20.59, 23.0, 'cell', 'med', .2, { fov: 58 })
];
function updateWorld(t, sh) { }
