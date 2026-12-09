const BADGES = [
  { t0: .1, t1: 2.5, text: 'SEASHELL = OCEAN?', color: '#5ab8ff' },
  { t0: 2.6, t1: 4.0, text: 'NOT THE OCEAN', color: '#ff7a8a' },
  { t0: 4.1, t1: 5.0, text: 'SO HOW?', color: '#ff5a4f' },
  { t0: 5.1, t1: 8.0, text: 'AMPLIFIES NOISE', sub: 'around you', color: '#7CFC8A' },
  { t0: 8.1, t1: 10.2, text: 'HOLLOW SHAPE', color: '#ffd23f' },
  { t0: 10.3, t1: 11.8, text: 'A CUP WORKS TOO', color: '#fb923c' },
  { t0: 11.9, t1: 15.3, text: 'SOUNDPROOF = SILENCE', color: '#ff7a8a' }
];
function shell(g, x, y, z, s) { const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s || 1); g.add(b); place(b, new THREE.ConeGeometry(.5, 1.2, 14), M(0xf9a8d4), 0, .1, 0, { rz: Math.PI / 2 }); place(b, new THREE.SphereGeometry(.5, 16, 12), M(0xfbcfe8), .55, .1, 0, { edges: false }); place(b, new THREE.TorusGeometry(.28, .06, 8, 16), M(0xec4899), .35, .1, .32, { edges: false }); place(b, new THREE.TorusGeometry(.2, .05, 8, 16), M(0xec4899), .1, .1, .28, { edges: false }); return b; }
const bc = outdoor('beach', 0, { g1: '#f3d9a0', g2: '#d9b36a', top: '#38bdf8', noShaft: false });
box(bc, 40, .12, 9, T.water('#0ea5e9', '#e0f2fe', [10, 2]), 0, .06, -8, { edges: false }); palm(bc, -4.4, -2.0, 1.3); palm(bc, 4.6, -3.0, 1.1); cyl(bc, .7, .9, .5, 0x78716c, 1.6, .25, .4); shell(bc, 1.6, .8, .4, .9); box(bc, 1.6, .06, 1.0, T.stripes('#ef4444', '#fef2f2', [3, 1]), -3.6, .04, 1.2);
const sue = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'SUE', hairColor: 0x1f2937 }, 'beach', [-.8, 2.6], .2);
const lb = labRoom('lab', 200, 'SOUND LAB', ['NOISE IN', '#4ade80'], ['BOOST', '#facc15']);
box(lb, 1.2, 1.1, 1.2, 0x64748b, .2, .55, 1.0); const sh1 = shell(lb, .2, 1.5, 1.0, .9); box(lb, 1.2, 1.1, 1.2, 0x64748b, 2.3, .55, 1.0); cyl(lb, .42, .34, .6, 0xe0f2fe, 2.3, 1.4, 1.0);
sign(lb, 'SHELL', '#0f172a', '#facc15', .2, 2.5, 1.0, 1.3, .4); sign(lb, 'CUP', '#0f172a', '#7dd3fc', 2.3, 2.5, 1.0, 1.0, .4);
const rings = []; for (let i = 0; i < 3; i++) rings.push(place(lb, new THREE.TorusGeometry(.5, .035, 6, 28), M(0x4ade80), .2, 1.5, 1.0, { edges: false }));
const rings2 = []; for (let i = 0; i < 3; i++) rings2.push(place(lb, new THREE.TorusGeometry(.5, .035, 6, 28), M(0x4ade80), 2.3, 1.4, 1.0, { edges: false }));
const sue2 = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'SUE', hairColor: 0x1f2937 }, 'lab', [-1.4, 2.8], .3);
const sl = mkScene('silent', 400, { bg: 0x111827, key: .9, amb: .5, fogNear: 25, fogFar: 70 });
room(sl, TEX.tiles('#334155', '#1e293b', [8, 8]), T.panel('#111827', [6, 2]));
for (let i = 0; i < 6; i++) box(sl, 1.3, 1.3, .3, T.checker('#1f2937', '#374151', [2, 2]), -3.6 + i * 1.45, 2.6, -3.3); sign(sl, 'SOUNDPROOF ROOM', '#0f172a', '#f87171', 0, 5.0, -3.5, 4.6, .8); sign(sl, '0 dB', '#0f172a', '#4ade80', 2.4, 3.6, -3.4, 1.4, .5);
box(sl, 1.2, 1.1, 1.2, 0x64748b, .6, .55, 1.0); shell(sl, .6, 1.5, 1.0, .9); sign(sl, 'SILENCE', '#7f1d1d', '#fef2f2', .6, 2.5, 1.0, 1.7, .4); shaft(sl, 0, 5.6, -1, .4);
const sue3 = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'SUE', hairColor: 0x1f2937 }, 'silent', [-1.0, 2.8], .3);
const CAST = { sue, sue2, sue3 };
act(sue, 0, 'hold_front', 'happy'); act(sue, 2.6, 'shrug', 'smirk'); act(sue, 4.1, 'think', 'worried');
act(sue2, 0, 'idle', 'neutral'); act(sue2, 5.1, 'point', 'happy'); act(sue2, 8.2, 'talk', 'happy'); act(sue2, 10.4, 'point', 'smirk');
act(sue3, 0, 'idle', 'neutral'); act(sue3, 11.9, 'point', 'shocked'); act(sue3, 13.6, 'shrug', 'happy');
ANIM.push(t => {
  rings.forEach((r, i) => { const q = ((t * .9 + i / 3) % 1); r.scale.setScalar(.3 + q * 1.6); r.visible = t > 4.3 && t < 11.9; });
  rings2.forEach((r, i) => { const q = ((t * .9 + i / 3) % 1); r.scale.setScalar(.3 + q * 1.4); r.visible = t > 9.8 && t < 11.9; });
});
const SHOTS = [
  sh(0, 2.6, 'beach', [[-.1, 2.4, 9.0], [.2, 1.5, 1.4]], [[.1, 2.4, 8.2], [.2, 1.5, 1.4]], 68, { shake: [2.6, .3, .03] }),
  sh(2.6, 4.1, 'beach', [[-.2, 2.0, 7.6], [-.6, 1.6, 2.2]], [[-.5, 2.0, 6.8], [-.7, 1.7, 2.2]], 64, { roll0: .05 }),
  sh(4.1, 8.1, 'lab', [[.2, 2.6, 9.2], [.0, 1.5, 1.6]], [[.4, 2.4, 8.4], [.2, 1.5, 1.6]], 68),
  sh(8.1, 11.9, 'lab', [[1.2, 2.5, 7.6], [1.2, 1.4, 1.0]], [[1.3, 2.3, 6.8], [1.3, 1.4, 1.0]], 64, { roll0: -.05 }),
  sh(11.9, 13.7, 'silent', [[-.3, 2.6, 9.0], [-.2, 1.6, 1.6]], [[-.1, 2.5, 8.2], [-.1, 1.6, 1.6]], 68),
  sh(13.7, 15.4, 'silent', [[.2, 2.3, 8.2], [-.2, 1.6, 1.8]], [[-.1, 2.2, 7.4], [-.3, 1.6, 1.8]], 66, { roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
