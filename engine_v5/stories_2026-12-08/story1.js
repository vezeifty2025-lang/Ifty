
const BADGES = [
  { t0: .1, t1: 3.5, text: 'SMOOTH VS DIMPLED', color: '#ffd23f' },
  { t0: 3.7, t1: 4.6, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 4.8, t1: 8.4, text: 'OLD BALLS FLEW FARTHER', sub: 'scuffed beat brand new', color: '#5ab8ff' },
  { t0: 8.7, t1: 12.2, text: 'DIMPLES = LESS DRAG', sub: 'smaller wake behind the ball', color: '#7CFC8A' },
  { t0: 12.4, t1: 14.9, text: 'ABOUT 2X FARTHER', color: '#ff7a8a' }
];
const gr = mkScene('range', 0, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 25, fogFar: 70 });
floorP(gr, T.grass([14, 14]), 60, 80, -20); skyDome(gr, '#3b82f6', '#e0f2fe', -34);
box(gr, 3.6, .12, 1.8, 0x16a34a, 0, .06, 1.2); box(gr, 1.4, .02, 40, 0x4cc05a, -1.5, .02, -20); box(gr, 1.4, .02, 40, 0x4cc05a, 1.5, .02, -20);
sign(gr, 'SMOOTH', '#7f1d1d', '#fef2f2', -1.5, 2.3, -.4, 1.5, .5); sign(gr, 'DIMPLED', '#14532d', '#f0fdf4', 1.5, 2.3, -.4, 1.5, .5); cyl(gr, .04, .04, 2.3, 0x6b7280, -1.5, 1.1, -.4); cyl(gr, .04, .04, 2.3, 0x6b7280, 1.5, 1.1, -.4);
box(gr, 1.8, 1.2, .1, TEX.label('130 YD', '#7f1d1d', '#fff'), -1.5, .8, -9.5); box(gr, 1.8, 1.2, .1, TEX.label('250 YD', '#14532d', '#fff'), 1.5, .8, -21.5);
for (let i = 0; i < 6; i++) { const fx = -9 + i * 3.6; tree(gr, fx, -6 - (i % 3) * 3, 1.3); }
for (const fz of [-4, -14, -24]) { cyl(gr, .03, .03, 2, 0xf8fafc, -4.2, 1, fz); box(gr, .6, .35, .02, 0xef4444, -3.9, 1.8, fz); }
bench(gr, -3.6, 3.0); crates(gr, 4.3, 2.2, 'BALLS', 2);
const sm = golfBall(gr, -1.5, .14, .5, .13, false), dm = golfBall(gr, 1.5, .14, .5, .13, true); sm.scale.setScalar(2.3); dm.scale.setScalar(2.3);
const gus = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'GUS', hatType: 'cap', hatColor: 0xfef08a }, 'range', [-.2, 2.6], 0);
const gb1 = golfBall(gus.rightHand, 0, -.04, .08, .08, true);
const co = mkScene('clubhouse', 200, { bg: 0xe9d5b0, key: 1, amb: .6 });
floorP(co, TEX.wood('#8b5a2b', '#7a4a22', [5, 5]), 30, 30); wallP(co, T.bricks('#9a5b34', [8, 3]), 28, 7, 0, 3.5, -3.6, 0);
windowSky(co, -3.6, 3.0, -3.5, 2.2, 1.7, '#60a5fa', '#e0f2fe'); windowSky(co, 3.8, 3.0, -3.5, 2.2, 1.7, '#60a5fa', '#e0f2fe'); 
poster(co, ['GOLF', 'RULES'], '#fef3c7', '#7c2d12', .2, 2.9, -3.5, 1.3, 1.7, 0); shelf(co, -6, 2.4, -3.4, 7, 2.2); shelf(co, 6, 2.4, -3.4, 7, 2.2); box(co, 3.6, .1, 1.3, TEX.wood('#6b4423', '#5a381c', [1, 1]), 0, .85, -1.9); for (const dx of [-1.6, 1.6]) box(co, .1, .85, .9, 0x4b2e14, dx, .42, -1.9);
plant(co, -7, -2, 1.1); plant(co, 7.2, -2, 1.1); clock(co, 6, 4.5, -3.5); box(co, 1.2, .5, .5, 0x9a3412, 3.3, .25, 1.4); shaft(co, -3, 3.5, -1.5, .5);
const oldman = mkc({ shirtColor: '#7c2d12', accent: '#fef3c7', tag: '1890', hatType: 'tophat', hatColor: 0x1f2937 }, 'clubhouse', [-1.1, 1.2], .15);
const pal = mkc({ shirtColor: '#0ea5e9', accent: '#e0f2fe', tag: 'PAL', hatType: 'cap', hatColor: 0xdc2626 }, 'clubhouse', [1.4, 1.5], -.2);
const oldBall = golfBall(oldman.rightHand, 0, -.04, .08, .09, false);
const lb = mkScene('lab', 400, { bg: 0x1e293b, key: 1, amb: .6 });
floorP(lb, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 30, 30); wallP(lb, T.panel('#1e3a8a', [6, 2]), 28, 7, 0, 3.5, -3.8, 0);
bigScreen(lb, -3.8, 3.2, -3.6, 3.0, 1.8, 'DRAG', '#22d3ee'); bigScreen(lb, 4.0, 3.2, -3.6, 2.6, 1.6, 'AIRFLOW', '#4ade80'); sign(lb, 'WIND TUNNEL', '#0f172a', '#facc15', 0, 5.2, -3.7, 3.4, .8);
cyl(lb, .7, .8, .5, 0x475569, 0, .25, -1.2); const bigBall = golfBall(lb, 0, 1.4, -1.2, .9, true);
box(lb, 1.8, .5, .12, TEX.label('WAKE', '#0b1020', '#f87171'), 1.9, 1.5, -1.0);
deskSet(lb, -4.8, -2.4, 'DATA', '#22d3ee'); deskSet(lb, 5.0, -2.4, 'DATA', '#fbbf24'); poster(lb, ['DRAG', 'TEST'], '#0f172a', '#facc15', -7, 3.0, -3.7, 1.3, 1.7, 0); plant(lb, 7, -2, 1.1); clock(lb, 7, 4.6, -3.7);
const wake = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.2, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); wake.rotation.z = -Math.PI / 2; wake.position.set(1.7, 1.4, -1.2); lb.add(wake);
const ST = streak(lb, 22);
const sci = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'LAB', glasses: true, hairColor: 0x1f2937 }, 'lab', [-2.2, 1.5], .3);
const CAST = { gus, oldman, pal, sci };
act(gus, 0, 'hold_front', 'smirk'); act(gus, 1.1, 'point', 'happy'); act(gus, 2.4, 'shrug', 'worried'); move(gus, 11.9, 12.4, [-.2, 2.6], [-3.4, 2.6]); act(gus, 12.5, 'cheer', 'happy');
act(oldman, 0, 'idle', 'neutral'); act(oldman, 3.8, 'hold_front', 'shocked'); act(oldman, 5.8, 'point', 'happy'); act(oldman, 7.4, 'shrug', 'smirk');
act(pal, 0, 'idle', 'neutral'); act(pal, 4.2, 'think', 'worried'); act(pal, 6.4, 'point_up', 'shocked');
act(sci, 0, 'idle', 'neutral'); act(sci, 8.6, 'point', 'happy'); act(sci, 10.2, 'talk', 'happy'); act(sci, 12.3, 'point_up', 'smirk');
ANIM.push(t => {
  const fl = (m, z0, zl, tl, dur, h, x) => { const u = (t - tl) / dur; if (u > 0 && u < 1) { m.position.set(x, .14 + Math.sin(u * Math.PI) * h, z0 + (zl - z0) * u); m.visible = true; } else if (u >= 1) m.position.set(x, .14, zl); else m.position.set(x, .14, z0); };
  const L = (t > 11.9) ? 12.1 : 1.0;
  fl(sm, .5, -9.3, L, 1.7, 2.6, -1.5); fl(dm, .5, -21.2, L, 2.5, 4.4, 1.5);
  bigBall.rotation.y = t * .6; wake.visible = t > 9.0 && t < 12.2; oldBall.rotation.y = t * 1.5;
  for (const s of ST) { const u = ((t * s.sp + s.ph) % 3) / 3; s.m.position.set(-3 + u * 6, 1.4 + s.y * .5 + Math.sin(u * 6.28) * .1, -1.2 + s.z * 2.0); s.m.visible = t > 8.4 && t < 12.4; }
});
const SHOTS = [
  shot(0, 3.5, 'range', 'custom', 0, { a: [[-1.6, 2.2, 8.6], [0, 1.5, 0]], b: [[.4, 2.4, 7.6], [0, 1.9, -1]], fov: 60, shake: [1.1, .3, .03] }),
  shot(3.5, 6.0, 'clubhouse', 'med', -1.1, { fz: 1.2 }),
  shot(6.0, 8.6, 'clubhouse', 'custom', 0, { a: [[2.6, 2.1, 5.8], [-.2, 1.7, 1.2]], b: [[1.4, 2.0, 5.0], [-.6, 1.8, 1.2]], fov: 56, roll0: .05 }),
  shot(8.6, 10.6, 'lab', 'custom', 0, { a: [[-1.0, 2.6, 5.4], [0, 1.4, -1.2]], b: [[.4, 2.2, 4.2], [.4, 1.5, -1.2]], fov: 58 }),
  shot(10.6, 12.3, 'lab', 'custom', 0, { a: [[3.0, 1.9, 4.6], [.3, 1.5, -1.2]], b: [[2.2, 1.8, 3.6], [.6, 1.5, -1.2]], fov: 56, roll0: -.05 }),
  shot(12.3, 15.24, 'range', 'custom', 0, { a: [[0, 3.6, 6.2], [0, 2.0, -12]], b: [[0, 4.4, 5.0], [0, 2.8, -18]], fov: 62, shake: [.9, .4, .03] })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
