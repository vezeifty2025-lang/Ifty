const BADGES = [
  { t0: .1, t1: 2.4, text: 'OUTRUN A BEAR?', color: '#ffd23f' },
  { t0: 2.5, t1: 3.5, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 3.9, t1: 6.5, text: 'BEAR ~35 MPH', color: '#ff7a8a' },
  { t0: 6.6, t1: 9.0, text: 'TOP SPRINT ~28', sub: 'sprinters peak only briefly', color: '#5ab8ff' },
  { t0: 9.1, t1: 11.3, text: 'RUNNING = CHASE', sub: 'can trigger the chase', color: '#fb923c' },
  { t0: 11.4, t1: 13.6, text: 'DON\'T RUN', color: '#ff5a4f' },
  { t0: 13.7, t1: 15.3, text: 'HOLD YOUR GROUND', color: '#7CFC8A' }
];
function forest(g) { floorP(g, T.grass([14, 14]), 80, 80, -20); skyDome(g, '#38bdf8', '#e0f2fe', -34); box(g, 40, .06, 3.2, T.ground('#a8895a', '#7c5f3a', [10, 1]), 0, .03, 1.8);
  for (let i = 0; i < 10; i++) tree(g, -13 + i * 2.9, -5 - (i % 3) * 2.5, 1.6 + (i % 2) * .5); mountain(g, -11, -26, 8, 7, 0x64748b, true); mountain(g, 12, -26, 9, 6, 0x7b8da1, true);
  for (let i = 0; i < 5; i++) sph(g, .3 + (i % 3) * .1, 0x6b7280, -6 + i * 3.1, .2, -1.5 - (i % 2)); box(g, .15, 1.6, .15, 0x6b4423, -4.6, .8, -1.0); sign(g, 'BEAR COUNTRY', '#7c2d12', '#fef3c7', -4.6, 1.7, -.95, 1.6, .4); shaft(g, 3, 6, -3, .4); }
function trot(b, ph, amp) { b.legs.forEach((l, i) => { l.rotation.z = Math.sin(ph + (i % 2 ? 0 : Math.PI) + (i > 1 ? 1.2 : 0)) * amp; }); }
const f1 = mkScene('forest', 0, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 30, fogFar: 90 });
forest(f1);
const sam = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'SPRINT', hatType: 'cap', hatColor: 0xdc2626 }, 'forest', [-3.2, 1.9], 0);
move(sam, 0.2, 2.4, [-3.2, 1.9], [2.6, 1.9], true); act(sam, 0, 'idle', 'shocked'); act(sam, 0.2, 'panic', 'panic'); act(sam, 2.5, 'facepalm', 'sad');
const bear1 = bearMesh(f1, -7, 0, .2, 1.0, 0);
const bd = mkScene('board', 200, { bg: 0x1e293b, key: 1, amb: .6 });
room(bd, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#14532d', [6, 2]));
sign(bd, 'SPEED BOARD', '#0f172a', '#facc15', 0, 5.3, -3.5, 3.6, .8); bigScreen(bd, -5.2, 3.3, -3.5, 2.6, 1.6, 'MPH', '#22d3ee'); bigScreen(bd, 5.2, 3.3, -3.5, 2.6, 1.6, 'CHASE', '#f87171');
const bb = box(bd, .9, 3.5, .9, 0x7c4a21, 1.2, 1.75, -.2), sb = box(bd, .9, 2.8, .9, 0x2563eb, 0, 1.4, -.2);
const bl = sign(bd, 'BEAR ~35', '#7c2d12', '#fff7ed', 1.2, 3.85, .4, 1.4, .35), sl = sign(bd, 'HUMAN ~28', '#1e3a8a', '#eff6ff', 0, 3.15, .4, 1.5, .35);
deskSet(bd, -6.6, -2.4, 'DATA', '#22d3ee'); deskSet(bd, 6.8, -2.4, 'DATA', '#fbbf24'); plant(bd, 7.8, -.6, 1.1); clock(bd, 7.4, 4.6, -3.5); poster(bd, ['RACE', 'DAY'], '#0f172a', '#facc15', -7.4, 3.0, -3.5, 1.3, 1.7, 0); box(bd, 3.2, .08, 2.0, T.stripes('#14532d', '#166534', [3, 1]), -1.0, .03, 1.2); shaft(bd, 0, 5.6, -1, .4);
const rg = mkc({ shirtColor: '#166534', accent: '#dcfce7', tag: 'RANGER', hatType: 'cap', hatColor: 0x14532d }, 'board', [-1.5, 1.8], .25);
const tr = mkScene('trail', 400, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 30, fogFar: 90 });
forest(tr); sign(tr, 'DON\'T RUN', '#7f1d1d', '#fef2f2', 2.2, 3.1, -.4, 1.8, .5); box(tr, .15, 2.4, .15, 0x6b4423, 2.2, 1.2, -.45);
const bear3 = bearMesh(tr, 4.0, 0, -1.2, .9, Math.PI);
const hal = mkc({ shirtColor: '#f59e0b', accent: '#fffbeb', tag: 'HAL', hatType: 'beanie', hatColor: 0x7c3aed }, 'trail', [-1.0, 1.9], 0);
const rg3 = mkc({ shirtColor: '#166534', accent: '#dcfce7', tag: 'RANGER', hatType: 'cap', hatColor: 0x14532d }, 'trail', [.9, 2.0], -.2);
const CAST = { sam, rg, hal, rg3 };
act(rg, 0, 'idle', 'neutral'); act(rg, 3.7, 'talk', 'happy'); act(rg, 4.6, 'point', 'smirk'); act(rg, 6.7, 'point_up', 'happy'); act(rg, 8.0, 'talk', 'smirk');
act(hal, 0, 'idle', 'neutral'); act(hal, 9.1, 'panic', 'panic'); move(hal, 9.2, 10.3, [-1.0, 1.9], [-3.4, 1.9], true); act(hal, 10.4, 'facepalm', 'worried'); act(hal, 12.8, 'idle', 'worried'); move(hal, 12.9, 13.6, [-3.4, 1.9], [-1.0, 1.9]); act(hal, 13.7, 'hold_front', 'worried'); act(hal, 14.6, 'idle', 'smirk');
act(rg3, 0, 'idle', 'neutral'); act(rg3, 11.4, 'point', 'angry'); act(rg3, 12.6, 'talk', 'worried'); act(rg3, 13.8, 'cheer', 'happy');
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
ANIM.push(t => {
  const bx = -7 + ez((t - .1) / 2.6) * 11.5; bear1.position.x = bx; trot(bear1, t * 16, .7); bear1.visible = t < 3.4;
  bb.scale.y = ez((t - 4.0) / 1.4) + .001; bb.position.y = 1.75 * bb.scale.y; sb.scale.y = ez((t - 6.7) / 1.4) + .001; sb.position.y = 1.4 * sb.scale.y; bl.visible = t > 5.3; sl.visible = t > 8.1;
  let x3 = 4.0, ry = Math.PI, run = 0; if (t > 9.4 && t < 10.8) { x3 = 4.0 - ez((t - 9.4) / 1.4) * 5.6; run = 1; } else if (t >= 10.8 && t < 11.8) { x3 = -1.6; } else if (t >= 11.8) { x3 = -1.6 + ez((t - 11.8) / 1.6) * 5.2; ry = 0; run = .3; } else x3 = 4.0;
  bear3.position.x = x3; bear3.rotation.y = ry; trot(bear3, t * 14, run ? .65 * run : .05);
});
const SHOTS = [
  shot(0, 3.4, 'forest', 'custom', 0, { a: [[-3.4, 1.6, 7.8], [-2.4, 1.5, .8]], b: [[1.4, 1.8, 6.6], [2.2, 1.5, .8]], fov: 60, roll0: .04, shake: [1.4, .6, .03] }),
  shot(3.4, 6.7, 'board', 'custom', 0, { a: [[-.2, 2.6, 8.6], [-.1, 2.1, .2]], b: [[.1, 2.8, 7.8], [-.1, 2.2, .2]], fov: 60 }),
  shot(6.7, 9.0, 'board', 'custom', 0, { a: [[-1.0, 2.4, 7.6], [-.4, 2.0, .2]], b: [[.2, 2.6, 7.2], [-.1, 2.2, .2]], fov: 58, roll0: -.04 }),
  shot(9.0, 11.4, 'trail', 'custom', 0, { a: [[2.6, 1.8, 7.6], [0, 1.4, .6]], b: [[0, 1.6, 7.0], [-1.0, 1.4, .8]], fov: 62, shake: [.5, 1.2, .04] }),
  shot(11.4, 13.7, 'trail', 'custom', 0, { a: [[2.2, 2.2, 5.6], [1.0, 1.9, 1.8]], b: [[1.4, 2.0, 4.8], [.8, 1.9, 1.9]], fov: 56 }),
  shot(13.7, 15.4, 'trail', 'custom', 0, { a: [[-.2, 1.2, 6.6], [-.6, 1.8, 1.9]], b: [[-.6, 1.5, 5.6], [-.6, 1.9, 1.9]], fov: 58, roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
