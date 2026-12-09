const BADGES = [
  { t0: .1, t1: 2.2, text: 'EARTH SPINS', color: '#5ab8ff' },
  { t0: 2.3, t1: 4.1, text: '~1,000 MPH', sub: 'at the equator', color: '#ffd23f' },
  { t0: 4.2, t1: 5.4, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 5.6, t1: 8.7, text: 'ALL MOVE TOGETHER', color: '#7CFC8A' },
  { t0: 8.9, t1: 10.4, text: 'JUMP = UP SPEED', color: '#5ab8ff' },
  { t0: 10.5, t1: 12.1, text: 'KEEP SIDE SPEED', color: '#fb923c' },
  { t0: 12.2, t1: 16.2, text: 'SAME SPOT', sub: 'give or take a hair', color: '#ffd23f' }
];
const pk = outdoor('park', 0);
const globe = earthMesh(pk, 3.2, 3.6, -1.0, 1.7); sign(pk, 'PLANET EARTH', '#0f172a', '#7dd3fc', 3.2, 5.7, -1.0, 3.2, .6);
box(pk, 2.0, .06, 2.0, 0xdc2626, 0, .04, 2.0); box(pk, 2.0, .06, .2, 0xffffff, 0, .06, 2.0, { ry: .78 }); box(pk, 2.0, .06, .2, 0xffffff, 0, .06, 2.0, { ry: -.78 });
const kai = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'KAI', hairColor: 0x1f2937 }, 'park', [-.9, 1.6], .15);
const lb = labRoom('lab', 200, 'SPIN LAB', ['EARTH', '#22d3ee'], ['SAME SPEED', '#4ade80']);
const globe2 = earthMesh(lb, 1.1, 3.4, -2.0, 1.1);
box(lb, 6.0, .2, 1.6, 0x334155, 1.1, .1, 1.2); sign(lb, 'YOU', '#1d4ed8', '#eff6ff', -.2, .9, 1.9, 1.1, .35); sign(lb, 'AIR', '#0e7490', '#ecfeff', 1.1, .9, 1.9, 1.1, .35); sign(lb, 'GROUND', '#166534', '#f0fdf4', 2.4, .9, 1.9, 1.3, .35);
const bx = [box(lb, 1.0, .6, 1.0, 0x3b82f6, -.2, .5, 1.2), box(lb, 1.0, .6, 1.0, 0x22d3ee, 1.1, .5, 1.2), box(lb, 1.0, .6, 1.0, 0x22c55e, 2.4, .5, 1.2)];
const ball = sph(lb, .22, 0xf97316, -.2, 1.1, 1.2);
const kai2 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'KAI', hairColor: 0x1f2937 }, 'lab', [-1.3, 2.7], .3);
const pk2 = outdoor('park2', 400, { top: '#38bdf8' });
box(pk2, 2.0, .06, 2.0, 0xdc2626, 0, .04, 2.0); box(pk2, 2.0, .06, .2, 0xffffff, 0, .06, 2.0, { ry: .78 }); box(pk2, 2.0, .06, .2, 0xffffff, 0, .06, 2.0, { ry: -.78 });
sign(pk2, 'SAME SPOT', '#14532d', '#f0fdf4', 2.8, 1.2, 1.0, 1.9, .5); const ball2 = sph(pk2, .26, 0xf97316, 0, .4, 2.0);
const kai3 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'KAI', hairColor: 0x1f2937 }, 'park2', [-1.4, 1.8], .2);
const CAST = { kai, kai2, kai3 };
act(kai, 0, 'talk', 'smirk'); act(kai, 1.8, 'point', 'happy'); act(kai, 2.4, 'point_up', 'shocked'); act(kai, 4.3, 'shrug', 'worried');
act(kai2, 0, 'idle', 'neutral'); act(kai2, 5.6, 'point', 'happy'); act(kai2, 8.9, 'talk', 'smirk'); act(kai2, 10.6, 'point', 'happy');
act(kai3, 0, 'idle', 'neutral'); act(kai3, 12.2, 'point', 'happy'); act(kai3, 14.2, 'cheer', 'happy');
ANIM.push(t => {
  globe.rotation.y = t * .9; globe2.rotation.y = t * 1.1;
  const sl = Math.sin(t * .8) * .3; bx.forEach((b, i) => b.position.x = [-.2, 1.1, 2.4][i] + sl); const q = ((t - 8.9) % 1.6) / 1.6; ball.position.set(-.2 + sl, 1.0 + (t > 8.9 ? Math.sin(Math.min(1, q) * Math.PI) * 1.1 : 0), 1.2);
  const h = Math.abs(Math.sin((t - 12.2) * 2.4)) * 1.2; ball2.position.y = .4 + (t > 12.2 ? h : 0);
});
const SHOTS = [
  sh(0, 4.2, 'park', [[-.2, 2.6, 9.0], [.9, 2.6, 1.0]], [[.2, 2.8, 8.4], [1.0, 2.8, .6]], 68, { shake: [2.6, .3, .03] }),
  sh(4.2, 5.5, 'park', [[.6, 2.2, 7.8], [-.4, 1.7, 1.6]], [[0, 2.0, 7.0], [-.7, 1.7, 1.6]], 58, { roll0: .04 }),
  sh(5.5, 8.8, 'lab', [[.1, 2.6, 9.0], [.1, 1.6, 1.8]], [[.3, 2.4, 8.2], [.3, 1.6, 1.8]], 70),
  sh(8.8, 12.1, 'lab', [[1.1, 2.6, 7.6], [1.1, 1.3, 1.2]], [[1.2, 2.8, 6.8], [1.2, 1.4, 1.2]], 64, { roll0: -.05 }),
  sh(12.1, 14.2, 'park2', [[-.5, 2.2, 8.4], [-.5, 1.4, 1.9]], [[-.2, 2.2, 7.4], [-.4, 1.4, 1.9]], 60, { roll0: .05 }),
  sh(14.2, 16.4, 'park2', [[.6, 2.4, 8.8], [-.2, 1.6, 1.9]], [[.2, 2.2, 7.8], [-.2, 1.7, 1.9]], 60)
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
