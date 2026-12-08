const BADGES = [
  { t0: .1, t1: 2.4, text: 'WHY OCTAGONS?', color: '#ffd23f' },
  { t0: 2.5, t1: 3.2, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 3.9, t1: 6.9, text: '1923: SHAPE = DANGER', color: '#5ab8ff' },
  { t0: 7.3, t1: 9.0, text: 'MORE SIDES', sub: 'more danger', color: '#7CFC8A' },
  { t0: 9.1, t1: 11.2, text: 'CIRCLE = RAILROAD', color: '#fb923c' },
  { t0: 11.3, t1: 12.9, text: 'OCTAGON = STOP', color: '#ff5a4f' },
  { t0: 13.0, t1: 16.9, text: '1915: WHITE SQUARE', sub: 'first stop sign, Detroit', color: '#ffd23f' }
];
const st = mkScene('street', 0, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 25, fogFar: 70 });
floorP(st, asphalt([8, 8]), 40, 40); skyDome(st, '#3b82f6', '#e0f2fe', -30);
box(st, 40, .2, 4, T.ground('#9ca3af', '#6b7280', [10, 1]), 0, .1, -2.6); skyline(st, -12, 10);
box(st, 7, 4.2, 1.4, T.bricks('#9a3412', [3, 2]), -4.6, 2.1, -5.2); box(st, 5, 3.4, 1.4, T.bricks('#1d4ed8', [3, 2]), 5.2, 1.7, -5.4);
cyl(st, .07, .07, 3.0, 0x9ca3af, 1.9, 1.5, .2); octSign(st, 1.9, 3.1, .3, .75, 'STOP', 0xdc2626, 0); sign(st, 'MAIN ST', '#166534', '#fff', 1.9, 3.95, .25, 1.2, .3);
box(st, 3.0, .6, 1.2, 0xef4444, -4.2, .45, 1.2); box(st, 1.8, .5, 1.1, 0x93c5fd, -4.2, .95, 1.2); for (const dx of [-1, 1]) cyl(st, .3, .3, .2, 0x111827, -4.2 + dx, .3, 1.8, { rx: Math.PI / 2 });
tree(st, 6.0, -1.5, 1.2); tree(st, -6.2, -2.0, 1.4); box(st, 5, .03, 1.0, T.stripes('#ffffff', '#374151', [5, 1]), 0, .03, 2.6); box(st, .5, 2.6, .5, 0x6b7280, -1.5, 1.3, -2.2); glow(st, .45, .45, .2, 0x22c55e, -1.5, 2.4, -1.9, 0x22c55e, .8); shaft(st, 3, 6, -3, .4);
const stu = mkc({ shirtColor: '#dc2626', accent: '#fee2e2', tag: 'STU', hatType: 'cap', hatColor: 0x1e3a8a }, 'street', [-.2, 1.5], .15);
const of = mkScene('office', 200, { bg: 0xe9d5b0, key: 1, amb: .6 });
floorP(of, TEX.wood('#8b5a2b', '#7a4a22', [5, 5]), 30, 30); wallP(of, T.bricks('#8a4b2a', [8, 3]), 28, 7, 0, 3.5, -3.6, 0);
const shC = shapeSign(of, 'circle', -3.3, 2.7, -3.2, .6, 0x2563eb, 'RAIL'); const shO = shapeSign(of, 'oct', -1.1, 2.7, -3.2, .6, 0xdc2626, 'STOP'); shapeSign(of, 'diamond', 1.1, 2.7, -3.2, .6, 0xfacc15, 'WARN'); shapeSign(of, 'square', 3.3, 2.7, -3.2, .5, 0xf8fafc, 'INFO');
sign(of, 'ROAD ENGINEERS 1923', '#1f2937', '#fde68a', 0, 5.2, -3.5, 5.2, .8); windowSky(of, -6.2, 3.0, -3.5, 2.0, 1.7, '#fbbf24', '#fde68a'); windowSky(of, 6.4, 3.0, -3.5, 2.0, 1.7, '#fbbf24', '#fde68a');
box(of, 2.4, .1, 1.0, TEX.wood('#6b4423', '#5a381c', [1, 1]), 0, .85, -2.0); for (const dx of [-1, 1]) box(of, .1, .85, .8, 0x4b2e14, dx, .42, -2.0); box(of, .9, .02, .6, 0xfef3c7, .2, .91, -2.0);
shelf(of, -5.2, 1.6, -3.4, 6, 2.2); plant(of, 5.4, -2.2, 1.2); clock(of, 7.2, 4.4, -3.5); box(of, 1.4, 1.0, .06, TEX.label('MAP', '#fef3c7', '#7c2d12'), 5.6, 2.8, -3.5); shaft(of, 3, 5.6, -2, .5); box(of, 3.0, .08, 2.0, T.stripes('#7f1d1d', '#991b1b', [3, 1]), 0, .03, 1.0);
const e1 = mkc({ shirtColor: '#44403c', accent: '#d6d3d1', tag: '1923', hatType: 'tophat', hatColor: 0x1c1917 }, 'office', [-1.6, 1.6], .2);
const e2 = mkc({ shirtColor: '#1e3a8a', accent: '#dbeafe', tag: 'ENG', glasses: true, hairColor: 0x374151 }, 'office', [1.7, 1.8], -.2);
const dt = mkScene('detroit', 400, { bg: 0xd9c9a3, key: .95, amb: .62, fogNear: 22, fogFar: 60 });
floorP(dt, T.ground('#a8895a', '#7c5f3a', [8, 8]), 40, 40); skyDome(dt, '#c2a878', '#f3e6c4', -28);
box(dt, 8, 4.6, 1.4, T.bricks('#7c4a2a', [3, 2]), -5.0, 2.3, -5.0); box(dt, 6, 3.8, 1.4, T.bricks('#57534e', [3, 2]), 5.6, 1.9, -5.2); sign(dt, 'DETROIT 1915', '#292524', '#fde68a', -5.0, 4.9, -4.2, 3.6, .6);
cyl(dt, .06, .06, 2.4, 0x6b4423, 1.2, 1.2, .2); shapeSign(dt, 'square', 1.2, 2.4, .3, .5, 0xf8fafc, 'STOP');
box(dt, 3.2, .8, 1.3, 0x1f2937, -4.4, .7, 1.4); box(dt, 1.8, .8, 1.2, 0x1f2937, -4.8, 1.4, 1.4); for (const dx of [-1.2, 1.2]) cyl(dt, .45, .45, .18, 0x78716c, -4.4 + dx, .45, 2.0, { rx: Math.PI / 2 });
box(dt, 5, .03, 1.2, T.stripes('#d6c9a5', '#a8895a', [5, 1]), 0, .03, 3.0); tree(dt, 6.2, -1.2, 1.2); box(dt, .4, 2.2, .4, 0x44403c, -1.6, 1.1, -2.4); glow(dt, .4, .4, .4, 0xfcd34d, -1.6, 2.4, -2.4, 0xfcd34d, .8); crates(dt, 4.3, 1.6, 'DETROIT', 2); shaft(dt, -2, 6, -3, .5);
const man = mkc({ shirtColor: '#78350f', accent: '#fef3c7', tag: '1915', hatType: 'tophat', hatColor: 0x1c1917 }, 'detroit', [-.5, 1.7], .2);
const CAST = { stu, e1, e2, man };
act(stu, 0, 'talk', 'happy'); act(stu, 1.2, 'point', 'smirk'); act(stu, 2.5, 'shrug', 'worried');
act(e1, 0, 'idle', 'neutral'); act(e1, 3.4, 'talk', 'happy'); act(e1, 5.2, 'point', 'smirk'); act(e1, 7.3, 'point_up', 'happy'); act(e1, 9.2, 'talk', 'happy'); act(e1, 11.3, 'cheer', 'happy');
move(e1, 8.7, 9.3, [-1.6, 1.6], [-5.2, 1.8]); move(e2, 8.7, 9.3, [1.7, 1.8], [5.2, 1.8]);
act(e2, 0, 'idle', 'neutral'); act(e2, 3.4, 'think', 'worried'); act(e2, 6.6, 'point', 'happy'); act(e2, 9.2, 'think', 'smirk'); act(e2, 11.4, 'point_up', 'shocked');
act(man, 0, 'idle', 'neutral'); act(man, 13.0, 'point', 'smirk'); act(man, 14.8, 'shrug', 'happy'); act(man, 16.0, 'talk', 'happy');
ANIM.push(t => { const p = (a, b) => { const u = (t - a) / (b - a); return u > 0 && u < 1 ? 1 + Math.sin(u * Math.PI) * .3 : 1; }; shC.scale.setScalar(p(9.6, 11.2)); shO.scale.setScalar(p(11.4, 12.8)); });
const SHOTS = [
  shot(0, 3.2, 'street', 'custom', 0, { a: [[-.6, 2.0, 7.4], [.9, 1.8, .6]], b: [[.5, 2.2, 6.4], [.8, 2.0, .6]], fov: 58, shake: [2.5, .3, .03] }),
  shot(3.2, 7.0, 'office', 'custom', 0, { a: [[1.6, 2.5, 6.4], [-1.2, 1.8, 1.4]], b: [[.2, 2.4, 5.4], [-.9, 1.9, 1.5]], fov: 56, roll0: .04 }),
  shot(7.0, 9.1, 'office', 'custom', 0, { a: [[-1.6, 2.2, 6.0], [0, 2.6, -3]], b: [[1.2, 2.4, 5.2], [.4, 2.6, -3]], fov: 56 }),
  shot(9.1, 12.9, 'office', 'custom', 0, { a: [[-2.6, 2.4, 6.6], [-2.4, 2.7, -3]], b: [[-1.4, 2.4, 6.2], [-1.2, 2.7, -3]], fov: 54, roll0: -.05 }),
  shot(12.9, 15.0, 'detroit', 'custom', 0, { a: [[0, 3.0, 7.6], [.2, 1.8, .8]], b: [[1.4, 2.6, 6.0], [.4, 1.9, .8]], fov: 60 }),
  shot(15.0, 17.04, 'detroit', 'custom', 0, { a: [[.6, 1.2, 6.2], [.2, 2.0, .8]], b: [[.2, 1.6, 5.0], [.4, 2.0, .8]], fov: 58, roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
