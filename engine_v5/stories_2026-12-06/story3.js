const BADGES = [
  { t0: .1, t1: 4.5, text: '3 SLEEPING PRISONERS?', color: '#ffd23f' },
  { t0: 4.7, t1: 6.2, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.4, t1: 11.1, text: 'ALCATRAZ 1962', sub: 'fake heads: soap, paper, real hair', color: '#5ab8ff' },
  { t0: 11.2, t1: 14.9, text: 'THROUGH THE VENTS', color: '#ff9f43' },
  { t0: 15.0, t1: 16.9, text: '50+ RAINCOATS', sub: 'for a raft', color: '#7CFC8A' },
  { t0: 17.0, t1: 21.3, text: 'NEVER PROVED', sub: 'where they ended up', color: '#ff5a4f' }
];
function bars(g, x, z, w, h) { for (let i = 0; i <= w / .28; i++) box(g, .06, h, .06, 0x1f2937, x - w / 2 + i * .28, h / 2, z); box(g, w, .08, .08, 0x1f2937, x, h, z); box(g, w, .08, .08, 0x1f2937, x, .5, z); }
function bunk(g, x, z, head) { box(g, 2.0, .3, .9, 0x6b7280, x, .45, z); box(g, 1.9, .14, .85, T.stripes('#9ca3af', '#6b7280', [5, 1]), x, .65, z); sph(g, .24, 0xf1c9a5, x - .7, .92, z); sph(g, .26, 0x3b2314, x - .7, .98, z - .03); if (head) box(g, 1.2, .16, .6, 0x4b5563, x + .2, .8, z); }
const gc = mkScene('cells', 0, { bg: 0x4b5563, key: 1.0, keyColor: 0xdbeafe, amb: .75 });
floorP(gc, TEX.tiles('#6b7280', '#4b5563', [8, 8]), 28, 28); wallP(gc, T.bricks('#6b7280', [6, 3]), 24, 7, 0, 3.5, -3.6, 0);
bunk(gc, -4.2, -1.5, 1); bunk(gc, -1.4, -1.5, 1); bunk(gc, 1.4, -1.5, 1); bars(gc, 0, -.5, 12, 3.2); sign(gc, 'CELL BLOCK', '#111827', '#e5e7eb', 4.4, 4.6, -3.5, 3.4, .8); bigScreen(gc, 4.4, 2.7, -3.5, 1.8, 1.0, 'ALCATRAZ', '#fbbf24'); clock(gc, 6.4, 3.6, -3.5); poster(gc, ['COUNT', '3'], '#e5e7eb', '#111827', -2.8, 3.4, -3.5, 1.2, 1.5, 0); plant(gc, 6.5, -1.0, 1.0); shaft(gc, -1, 3.6, -1, .3);
const gv = mkScene('vents', 200, { bg: 0x374151, key: .95, keyColor: 0xfde68a, amb: .7 });
floorP(gv, TEX.tiles('#4b5563', '#374151', [8, 8]), 28, 28); wallP(gv, T.panel('#475569', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 5; i++) cyl(gv, .18, .18, 7, 0x9ca3af, -5 + i * 2.6, 3.5, -3.3); cyl(gv, .35, .35, 24, 0x94a3b8, 0, 5.2, -3.2, { rz: Math.PI / 2 }); box(gv, 1.6, 1.1, .1, T.stripes('#1f2937', '#6b7280', [10, 1]), -3.2, 1.4, -3.4); box(gv, 1.6, 1.1, .1, T.stripes('#1f2937', '#6b7280', [10, 1]), 3.4, 1.4, -3.4);
sign(gv, 'UTILITY', '#78350f', '#fef3c7', 0, 4.4, -3.4, 3.0, .8); poster(gv, ['NO', 'EXIT'], '#fee2e2', '#b91c1c', 0, 2.2, -3.45, 1.2, 1.5, 0); crates(gv, 5.2, -2.6, 'TOOLS', 3); clock(gv, -5.6, 3.6, -3.4); shaft(gv, 0, 3.6, -1, .3);
const gs = mkScene('shore', 400, { bg: 0x16213a, key: .9, keyColor: 0xbfdbfe, amb: .7 });
floorP(gs, T.water('#1e3a8a', '#60a5fa', [6, 6]), 50, 50); box(gs, 12, .5, 3.4, T.ground('#6b7280', '#4b5563', [4, 1]), 0, .25, 1.6); wallP(gs, TEX.sky('#0b1020', '#1e3a8a'), 60, 22, 0, 10, -16, 0); stars(gs, 140, 30, 4); sunMoon(gs, 5, 8, -14, 1.4, 0xfef9c3);
box(gs, 1.5, .12, .9, 0xfacc15, 1.0, .56, 2.2); box(gs, 1.2, .1, .7, 0xeab308, 1.0, .66, 2.2); sign(gs, 'FOG...', '#0b1020', '#93c5fd', -3.0, 3.2, -3.0, 3.0, .8); shipMesh(gs, -4.5, .2, -8, 1.0, 0x334155, .2); shaft(gs, 0, 4, 0, .3);
const guard = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'GUARD', hatType: 'cap', hatColor: 0x1e3a8a }, 'cells', [-.6, 1.2], .3);
const p1 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'FRANK', hairColor: 0x3b2314 }, 'vents', [-1.0, 1.5], .3);
const p2 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'JOHN', hairColor: 0x7c2d12 }, 'vents', [1.0, 1.3], 0);
const p3 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'CLARENCE', hairColor: 0x111827 }, 'vents', [3.0, 1.5], -.3);
const g2 = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'GUARD', hatType: 'cap', hatColor: 0x1e3a8a }, 'cells', [2.6, 1.2], -.3);
const q1 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'FRANK', hairColor: 0x3b2314 }, 'cells', [-3.2, 1.2], .4);
const s1 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'JOHN', hairColor: 0x7c2d12 }, 'shore', [-.8, 2.2], .3);
const s2 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'CLARENCE', hairColor: 0x111827 }, 'shore', [2.8, 2.2], -.3);
const CAST = { guard, p1, p2, p3, g2, q1, s1, s2 };
place(q1.rightHand, new THREE.SphereGeometry(.2, 14, 12), M(0xf1c9a5), 0, -.05, .16); place(q1.rightHand, new THREE.SphereGeometry(.21, 14, 12), M(0x3b2314), 0, 0, .12);
act(guard, 0, 'point', 'shocked'); act(guard, 2.4, 'panic', 'shocked'); act(guard, 4.7, 'think', 'worried'); act(g2, 0, 'idle', 'neutral'); act(g2, 2.6, 'facepalm', 'worried');
act(q1, 6.4, 'hold_front', 'smirk'); act(q1, 8.7, 'point', 'happy'); act(q1, 10.4, 'cheer', 'smirk'); act(g2, 7.0, 'shrug', 'worried');
act(p1, 11.2, 'dig', 'neutral'); act(p2, 11.2, 'point_up', 'smirk'); act(p3, 11.2, 'idle', 'worried'); act(p1, 13.0, 'point_up', 'happy'); act(p3, 13.4, 'cheer', 'happy');
act(s1, 15.0, 'hold_both', 'happy'); act(s2, 15.0, 'point', 'happy'); act(s1, 16.4, 'cheer', 'happy'); act(s1, 17.0, 'think', 'worried'); act(s2, 17.8, 'shrug', 'neutral'); act(s1, 19.4, 'idle', 'neutral'); act(s2, 19.8, 'shrug', 'worried');
const SHOTS = [
  shot(0, 4.7, 'cells', 'wide', -.2, { fov: 60 }),
  shot(4.7, 6.4, 'cells', 'wide', .2, { fov: 56 }),
  shot(6.4, 11.2, 'cells', 'med', -3.0, { fov: 60, roll0: .03 }),
  shot(11.2, 15.0, 'vents', 'wide', 1.0, { fov: 60 }),
  shot(15.0, 17.0, 'shore', 'wide', 1.0, { fov: 60 }),
  shot(17.0, 19.4, 'shore', 'wide', 1.0, { fov: 58 }),
  shot(19.4, 21.55, 'shore', 'far', 1.0, { fov: 60 })
];
function updateWorld(t, sh) { }
