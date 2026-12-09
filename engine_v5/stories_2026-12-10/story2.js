const BADGES = [
  { t0: .1, t1: 2.8, text: 'LIGHTNING HITS CAR', color: '#ffd23f' },
  { t0: 2.9, t1: 4.1, text: 'NOT THE TIRES', color: '#ff7a8a' },
  { t0: 4.2, t1: 4.8, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.9, t1: 9.1, text: 'METAL SHELL', sub: 'current flows around you', color: '#5ab8ff' },
  { t0: 9.2, t1: 12.3, text: 'HARD TOP + WINDOWS UP', color: '#7CFC8A' },
  { t0: 12.4, t1: 14.5, text: "DON'T TOUCH METAL", color: '#fb923c' },
  { t0: 14.6, t1: 16.4, text: 'CONVERTIBLES: NOT SAFE', color: '#ff5a4f' }
];
const st = outdoor('storm', 0, { bg: 0x64748b, top: '#1e293b', bot: '#64748b', amb: .45, g1: '#4b5563', g2: '#374151', noShaft: true });
const car1 = carMesh(st, .6, 1.0, 0xdc2626, false, .85); sign(st, 'STORM', '#0f172a', '#facc15', 3.0, 1.0, 0.2, 1.3, .4);
const bolt = [glow(st, .16, 2.4, .16, 0xfde047, .9, 6.2, .9, 0xfde047, 1.6), glow(st, .16, 2.2, .16, 0xfde047, .5, 4.1, .9, 0xfde047, 1.6), glow(st, .16, 2.0, .16, 0xfde047, .8, 2.3, .9, 0xfde047, 1.6)];
bolt[0].rotation.z = .25; bolt[1].rotation.z = -.3; bolt[2].rotation.z = .2;
const max1 = mkc({ shirtColor: '#f59e0b', accent: '#fffbeb', tag: 'MAX', hairColor: 0x7c2d12 }, 'storm', [-2.1, 2.6], .25);
const lb = labRoom('lab', 200, 'LIGHTNING LAB', ['SHELL', '#facc15'], ['CURRENT', '#22d3ee']);
box(lb, 3.8, .8, 2.0, 0x475569, .8, .4, 1.2); const car2 = carMesh(lb, .8, 1.2, 0x2563eb, false, .85); car2.position.y = .8;
sign(lb, 'METAL SHELL', '#0f172a', '#facc15', .8, 2.9, 1.2, 2.4, .5); sign(lb, 'NOT RUBBER', '#7f1d1d', '#fef2f2', 3.0, 1.2, 1.9, 1.7, .4);
const arcs = []; for (const [x, y, z, w, h] of [[.8, 2.25, 1.2, 2.2, .1], [-.6, 1.75, 1.2, .1, 1.0], [2.2, 1.75, 1.2, .1, 1.0]]) arcs.push(glow(lb, w, h, .1, 0xfde047, x, y, z + .95, 0xfde047, 1.2));
const max2 = mkc({ shirtColor: '#f59e0b', accent: '#fffbeb', tag: 'MAX', hairColor: 0x7c2d12 }, 'lab', [-1.9, 2.8], .3);
const cp = outdoor('cmp', 400, { top: '#38bdf8' });
carMesh(cp, -1.2, 2.2, 0x16a34a, false, .6); carMesh(cp, 1.2, 2.2, 0xdc2626, true, .6);
sign(cp, 'HARD TOP: OK', '#14532d', '#f0fdf4', -1.2, 1.5, 2.6, 1.9, .45); sign(cp, 'OPEN TOP: NO', '#7f1d1d', '#fef2f2', 1.2, 1.5, 2.6, 1.9, .45);
const max3 = mkc({ shirtColor: '#f59e0b', accent: '#fffbeb', tag: 'MAX', hairColor: 0x7c2d12 }, 'cmp', [0, -.2], .1);
const CAST = { max1, max2, max3 };
act(max1, 0, 'talk', 'shocked'); act(max1, 2.9, 'shrug', 'worried'); act(max1, 4.2, 'think', 'worried');
act(max2, 0, 'idle', 'neutral'); act(max2, 4.9, 'point', 'happy'); act(max2, 9.3, 'talk', 'happy'); act(max2, 12.4, 'point', 'worried');
act(max3, 0, 'idle', 'neutral'); act(max3, 12.4, 'point', 'happy'); act(max3, 14.6, 'panic', 'worried');
ANIM.push(t => {
  const f = (a, b) => t > a && t < b; const on = f(.3, .5) || f(.7, .85) || f(1.2, 1.4) || f(5.0, 5.15) || f(6.2, 6.35);
  bolt.forEach((b, i) => b.visible = f(.3, .5) || f(.7, .85) || f(1.2, 1.4));
  const pulse = .8 + Math.sin(t * 8) * .25; arcs.forEach(a => { a.visible = t > 4.9 && t < 12.4; a.scale.setScalar(pulse); });
});
const SHOTS = [
  sh(0, 2.9, 'storm', [[-.2, 2.6, 9.4], [-.2, 2.2, 1.0]], [[0, 2.8, 8.4], [-.2, 2.2, 1.0]], 68, { shake: [2.6, .5, .05] }),
  sh(2.9, 4.6, 'storm', [[-.8, 2.2, 9.0], [-.7, 1.4, 1.4]], [[-.5, 2.0, 8.2], [-.5, 1.4, 1.4]], 68, { roll0: .05 }),
  sh(4.6, 9.2, 'lab', [[.4, 2.8, 9.4], [.2, 1.5, 1.6]], [[.6, 2.6, 8.4], [.4, 1.5, 1.6]], 68),
  sh(9.2, 12.4, 'lab', [[1.4, 2.4, 7.4], [.9, 1.5, 1.2]], [[.9, 2.4, 6.4], [.8, 1.6, 1.2]], 62, { roll0: -.05 }),
  sh(12.4, 14.6, 'cmp', [[0, 2.6, 9.0], [0, 1.5, 1.0]], [[.2, 2.4, 8.0], [0, 1.5, 1.0]], 68),
  sh(14.6, 16.7, 'cmp', [[.8, 2.0, 8.2], [.5, 1.2, 1.6]], [[.4, 1.9, 7.4], [.5, 1.2, 1.6]], 64, { roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
