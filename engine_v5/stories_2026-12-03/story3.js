const BADGES = [
  { t0: .1, t1: 2.9, text: '10% OF APPLE', color: '#ffd23f' },
  { t0: 3.0, t1: 5.1, text: 'SOLD: $800', color: '#ff5a4f' },
  { t0: 11.0, t1: 13.2, text: '12 DAYS', sub: 'then he walked away', color: '#ff5a4f' },
  { t0: 14.3, t1: 17.3, text: '+ $1,500', sub: 'to drop any claim', color: '#7CFC8A' },
  { t0: 17.6, t1: 20.5, text: 'HUNDREDS OF BILLIONS', color: '#ffd23f' }
];
function apple(g, x, y, z, s, parentIsHand) { const a = new THREE.Group(); a.position.set(x, y, z); a.scale.setScalar(s); g.add(a); sph(a, .5, 0xdc2626, 0, 0, 0); sph(a, .35, 0xdc2626, .25, .05, 0); sph(a, .2, 0x16a34a, .1, .6, 0); cyl(a, .03, .03, .25, 0x4b2e17, 0, .55, 0); return a; }
const gg = mkScene('garage', 0, { bg: 0xcbb99a, key: 1.15 });
floorP(gg, T.ground('#8b8478', '#4a453c', [8, 8]), 30, 30); wallP(gg, TEX.wood('#a77b4b', '#8d6637', [8, 3]), 24, 6.5, 0, 3.2, -3, 0); wallP(gg, TEX.wood('#9a7040', '#80592e', [4, 3]), 14, 6.5, -6, 3.2, 3, Math.PI / 2);
box(gg, 4.6, .12, 1.3, TEX.wood('#6b3f1c', '#5a3416', [3, 1]), 0, 1.1, -2.1); for (const x of [-2.1, 2.1]) box(gg, .2, 1.1, 1.1, 0x4a2a12, x, .55, -2.1);
for (let i = 0; i < 4; i++) box(gg, .7, .06, .5, 0x15803d, -1.5 + i * .85, 1.2, -2.0, { ry: i * .2 }); box(gg, .9, .8, .7, TEX.screen('APPLE I', '#4ade80'), 1.7, 1.55, -2.3);
box(gg, 2.6, 2.0, .06, T.checker('#9a7040', '#6b4a28', [10, 7]), 3.9, 3.2, -2.93); for (let i = 0; i < 5; i++) box(gg, .08, .6 + i * .1, .08, 0x9ca3af, 3.0 + i * .4, 3.2, -2.85);
poster(gg, ['GARAGE', '1976'], '#1f2937', '#fde68a', -3.6, 3.3, -2.9, 1.5, 1.9, 0); apple(gg, -3.6, 1.2, -2.2, .9);
windowSky(gg, 0, 3.8, -2.93, 2.2, 1.3, '#7dd3fc', '#fef3c7'); for (let i = 0; i < 3; i++) cyl(gg, .3, .3, .5, [0xdc2626, 0x2563eb, 0xf59e0b][i], -5 + i * .75, .25, -1.4);
cyl(gg, .05, .05, 3, 0x9ca3af, 5.2, 1.5, -1.0); cyl(gg, .05, .05, 3, 0x9ca3af, 5.9, 1.5, -1.0); for (let i = 0; i < 5; i++) box(gg, .75, .05, .05, 0x9ca3af, 5.55, .5 + i * .6, -1.0); shaft(gg, -1, 3, -1, .5);
const gf = mkScene('lawyer', 200, { bg: 0xe7e0d2 });
floorP(gf, TEX.tiles('#d6d3d1', '#a8a29e', [8, 8]), 30, 30); wallP(gf, TEX.wall('#e7e5e4', [6, 2]), 24, 6.5, 0, 3.2, -3, 0); wallP(gf, TEX.wall('#d6d3d1', [3, 2]), 14, 6.5, -6, 3.2, 3, Math.PI / 2);
box(gf, 3.6, .12, 1.4, TEX.wood('#7c4a1e', '#6b3f1c', [2, 1]), 1.8, 1.0, -1.5); for (const x of [.2, 3.4]) box(gf, .25, 1, 1.2, 0x4a2a12, x, .5, -1.5); for (let i = 0; i < 3; i++) box(gf, .55, .04, .7, 0xfafaf9, 1.0 + i * .8, 1.08, -1.4, { ry: i * .25 });
box(gf, 1.9, 1.5, .08, T.poster(['DEC', '12 DAYS'], '#fef9c3', '#7f1d1d', ''), -3.4, 2.8, -2.9); clock(gf, 0.2, 4.3, -2.9); shelf(gf, 3.6, 2.5, -2.8, 8, 2.4); shelf(gf, 3.6, 3.3, -2.8, 8, 2.4); box(gf, 1.4, 2.8, .5, 0x78350f, -5, 1.4, -2.3);
plant(gf, -2.2, -2.2, 1.3); windowSky(gf, 0.2, 2.6, -2.93, 2.0, 1.4, '#93c5fd', '#f0f9ff'); sign(gf, 'LEGAL', '#334155', '#fde68a', 1.8, 1.4, -.7, 1.2, .35); shaft(gf, 0, 2.6, -1, .5);
const gu = mkScene('future', 400, { bg: 0x0f172a, key: 1.0, keyColor: 0xdbeafe, amb: .75 });
floorP(gu, TEX.tiles('#f1f5f9', '#e2e8f0', [8, 8]), 30, 30); wallP(gu, T.panel('#0b1220', [8, 2]), 26, 8, 0, 4, -4, 0);
sph(gu, 1.6, M(0xf1f5f9, null, 0xffffff, .9), 0, 4.2, -3.6); sph(gu, .5, M(0x0b1220), 1.4, 4.8, -3.55); box(gu, .3, 1.0, .1, 0x22c55e, 0, 5.8, -3.55, { rz: .5 });
box(gu, 4.4, .7, 1.0, 0xe2e8f0, -3.6, .35, -2.0); box(gu, 4.4, .7, 1.0, 0xe2e8f0, 3.6, .35, -2.0); for (let i = 0; i < 4; i++) { box(gu, .8, .03, .5, 0x1e293b, -4.8 + i * 1.0, .72, -2.0); box(gu, .8, .03, .5, 0x1e293b, 2.4 + i * 1.0, .72, -2.0); }
for (let i = 0; i < 7; i++) box(gu, 1.0, .35, .6, 0x16a34a, 0, .18 + i * .36, -1.4); sign(gu, '$$$', '#14532d', '#bbf7d0', 0, 3.0, -1.4, 1.7, .7);
box(gu, 1.6, 3, .1, 0x1e3a8a, -6, 1.5, -3.2); box(gu, 1.6, 3, .1, 0x1e3a8a, 6, 1.5, -3.2); plant(gu, -7.6, -2, 1.4); plant(gu, 7.6, -2, 1.4); shaft(gu, 0, 3, -1, .3);
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
const RON = { shirtColor: '#92400e', accent: '#fde68a', tag: 'RON', hairColor: 0xb8b8b8 };
const ron1 = mkc(RON, 'garage', [-.6, 1.6], .3), geekA = mkc({ shirtColor: '#111827', accent: '#e5e7eb', tag: 'GEEK', hairColor: 0x3b2314 }, 'garage', [-2.6, .3], .5), geekB = mkc({ shirtColor: '#0f766e', accent: '#ecfeff', tag: 'GEEK', hairColor: 0x7c4a1e, glasses: true }, 'garage', [2.0, .4], -.5);
const ron2 = mkc(RON, 'lawyer', [-.4, 1.5], .35), law = mkc({ shirtColor: '#334155', accent: '#fde68a', tag: 'LAWYER', hatType: null, glasses: true }, 'lawyer', [2.4, .1], -.45);
const ron3 = mkc(RON, 'future', [.2, 1.6], 0);
const CAST = { ron1, geekA, geekB, ron2, law, ron3 };
const apHand = new THREE.Group(); sph(apHand, .16, 0xdc2626, 0, 0, .05); sph(apHand, .07, 0x16a34a, 0, .15, .05); ron1.rightHand.add(apHand);
const paper = new THREE.Group(); addToonMesh(paper, new THREE.BoxGeometry(.3, .02, .22), createToonMat(0xffffff, TEX.label('$1,500', '#fafaf9', '#14532d')), 1.06); paper.position.set(0, -.05, .1); law.rightHand.add(paper);
act(ron1, 0, 'hold_front', 'happy'); act(ron1, 2.9, 'shrug', 'worried'); act(ron1, 5.2, 'think', 'worried'); act(ron1, 7.2, 'point', 'neutral'); act(ron1, 9.0, 'idle', 'neutral');
act(geekA, 0, 'talk', 'happy'); act(geekA, 3, 'cheer', 'happy'); act(geekA, 6, 'talk', 'happy'); act(geekA, 8, 'idle', 'happy');
act(geekB, 0, 'idle', 'happy'); act(geekB, 2.5, 'wave', 'happy'); act(geekB, 5, 'point', 'happy'); act(geekB, 8, 'cheer', 'happy');
act(ron2, 9.2, 'panic', 'worried'); act(ron2, 10.6, 'shrug', 'worried'); act(ron2, 11.6, 'think', 'sad'); act(ron2, 13.4, 'idle', 'neutral'); act(ron2, 14.6, 'cheer', 'happy'); act(ron2, 16.6, 'idle', 'happy');
act(law, 0, 'idle', 'neutral'); act(law, 13.1, 'hold_front', 'smirk'); act(law, 14.6, 'talk', 'smirk'); act(law, 16.4, 'point', 'smirk');
act(ron3, 0, 'idle', 'neutral'); act(ron3, 17.5, 'facepalm', 'shocked'); act(ron3, 18.9, 'panic', 'shocked'); act(ron3, 20.0, 'shrug', 'sad');
const SHOTS = [
  shot(0, 2.9, 'garage', 'med', -.3, { fov: 62 }),
  shot(2.9, 5.2, 'garage', 'close', -.6),
  shot(5.2, 9.0, 'garage', 'wide', 0, { roll0: .03 }),
  shot(9.0, 13.2, 'lawyer', 'wide', .9),
  shot(13.2, 17.4, 'lawyer', 'wide', .8, { roll0: -.03 }),
  shot(17.4, 19.2, 'future', 'low', .2, { fov: 62 }),
  shot(19.2, 20.7, 'future', 'high', .2)
];
function updateWorld(t, sh) { }
