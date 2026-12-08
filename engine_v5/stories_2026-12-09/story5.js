const BADGES = [
  { t0: .1, t1: 2.9, text: 'JUMP TO SURVIVE?', color: '#ffd23f' },
  { t0: 3.2, t1: 3.9, text: 'BUT WHY?', color: '#ff5a4f' },
  { t0: 4.3, t1: 7.7, text: 'JUMP = TINY SAVE', sub: 'only 2-3 mph slower', color: '#5ab8ff' },
  { t0: 7.8, t1: 11.8, text: 'CABLES + BRAKES', sub: 'free fall is extremely rare', color: '#7CFC8A' },
  { t0: 11.9, t1: 15.3, text: 'LUCK, NOT JUMPING', sub: '1945 survivor', color: '#fb923c' }
];
const lf = mkScene('lift', 0, { bg: 0x1f2937, key: 1.1, amb: .62 });
floorP(lf, TEX.tiles('#94a3b8', '#64748b', [8, 8]), 30, 30); wallP(lf, T.panel('#334155', [8, 3]), 28, 9, 0, 4.5, -3.6, 0);
const car = elevatorCar(lf, 0, 0, 2.8, 2.9); const dsp = liveLabel(lf, 0, 2.45, -1.0, 1.3, .4, '#0b1020', '#f87171');
box(lf, .6, 3.4, .6, 0x475569, -2.6, 1.7, -2.2); box(lf, .6, 3.4, .6, 0x475569, 2.6, 1.7, -2.2); sign(lf, 'ELEVATOR', '#0f172a', '#7dd3fc', 0, 4.6, -3.4, 3.2, .7); poster(lf, ['STAY', 'CALM'], '#fef2f2', '#b91c1c', -4.4, 3.0, -3.4, 1.3, 1.7, 0); poster(lf, ['SAFETY', 'FIRST'], '#fefce8', '#a16207', 4.4, 3.0, -3.4, 1.3, 1.7, 0); plant(lf, -5.4, -1.5, 1.2); plant(lf, 5.6, -1.5, 1.2); clock(lf, 6.2, 5.0, -3.5); shaft(lf, 2, 6, -2, .5);
const jo = mkc({ shirtColor: '#7c3aed', accent: '#ede9fe', tag: 'JO', hairColor: 0x92400e }, 'lift', [0, .5], 0);
const sp = mkScene('speed', 200, { bg: 0x1e293b, key: 1, amb: .6 });
room(sp, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#1e3a8a', [6, 2]));
sign(sp, 'SPEED LAB', '#0f172a', '#facc15', 0, 5.3, -3.5, 3.4, .8); bigScreen(sp, -4.8, 3.3, -3.5, 2.6, 1.6, 'MPH', '#22d3ee'); bigScreen(sp, 5.0, 3.3, -3.5, 2.6, 1.6, 'DROP', '#f87171');
const gb = box(sp, .9, .3, .9, 0x22c55e, .4, .15, -.2); const rb = box(sp, .9, 2.6, .9, 0xef4444, 1.9, 1.3, -.2);
sign(sp, 'YOUR JUMP', '#14532d', '#f0fdf4', .4, 1.0, .4, 1.2, .35); sign(sp, 'FALL SPEED', '#7f1d1d', '#fef2f2', 1.9, 2.9, .4, 1.5, .35);
deskSet(sp, -6.4, -2.4, 'DATA', '#22d3ee'); deskSet(sp, 6.8, -2.4, 'DATA', '#fbbf24'); plant(sp, 7.8, -.6, 1.1); clock(sp, 7.4, 4.6, -3.5); poster(sp, ['JUMP', 'TEST'], '#0f172a', '#facc15', -7.4, 3.0, -3.5, 1.3, 1.7, 0); box(sp, 3.2, .08, 2.0, T.stripes('#1e3a8a', '#1d4ed8', [3, 1]), -1.2, .03, 1.2); shaft(sp, 0, 5.6, -1, .4);
const doc = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'DR', glasses: true, hairColor: 0x1f2937 }, 'speed', [-1.1, 1.7], .3);
const sh = mkScene('shaft', 400, { bg: 0x0f172a, key: .95, amb: .6 });
floorP(sh, TEX.metal('#475569'), 30, 30); wallP(sh, T.panel('#1e293b', [8, 3]), 28, 9, 0, 4.5, -3.6, 0);
for (const dx of [-.9, -.3, .3, .9]) cyl(sh, .06, .06, 8, 0x9ca3af, dx, 4.2, -1.6); box(sh, 2.6, .5, .8, 0x64748b, 0, 8.2, -1.6); box(sh, 2.4, 1.1, 1.0, 0x1d4ed8, 0, .8, -1.6); sign(sh, 'CAR', '#0f172a', '#7dd3fc', 0, .9, -1.05, 1.2, .5);
for (const dx of [-1.6, 1.6]) box(sh, .18, 9, .3, 0xfbbf24, dx, 4.5, -1.6); box(sh, 1.0, .5, .4, TEX.label('BRAKE', '#7f1d1d', '#fef2f2'), -1.6, 1.4, -1.3); box(sh, 1.0, .5, .4, TEX.label('BRAKE', '#7f1d1d', '#fef2f2'), 1.6, 1.4, -1.3);
cyl(sh, .6, .6, .3, 0xef4444, 3.6, 1.2, -2.0, { rx: Math.PI / 2 }); sign(sh, 'GOVERNOR', '#0f172a', '#fde68a', 3.6, 2.1, -1.9, 1.6, .4); sign(sh, '4-8 CABLES', '#0f172a', '#7CFC8A', -3.6, 3.2, -1.9, 2.0, .5);
glow(sh, 1.0, .3, .08, TEX.label('CHECKED', '#052e16', '#7CFC8A'), 3.6, 3.0, -3.4, 0x22c55e, .5); plant(sh, 5.6, -1.5, 1.1); shaft(sh, 2, 6, -2, .5); clock(sh, -6, 4.6, -3.5);
const eve = mkc({ shirtColor: '#0ea5e9', accent: '#e0f2fe', tag: 'ENG', hatType: 'helmet', hatColor: 0xfacc15 }, 'shaft', [-.4, 1.8], .15);
const ny = mkScene('oldny', 600, { bg: 0xd9c9a3, key: .95, amb: .6 });
floorP(ny, TEX.tiles('#d6c9a5', '#a8895a', [8, 8]), 30, 30); wallP(ny, T.bricks('#8a6a3a', [8, 3]), 28, 9, 0, 4.5, -3.6, 0);
const car2 = elevatorCar(ny, 0, 0, 2.8, 2.9); sign(ny, 'EMPIRE STATE 1945', '#292524', '#fde68a', 0, 4.4, -3.4, 4.6, .7);
for (let i = 0; i < 5; i++) place(ny, new THREE.TorusGeometry(.5 - i * .06, .05, 8, 22), M(0x374151), 0, .15 + i * .08, 1.9 - 3.0, { rx: Math.PI / 2 });
poster(ny, ['1945'], '#fef3c7', '#78350f', -4.4, 3.0, -3.4, 1.3, 1.7, 0); plant(ny, -5.4, -1.5, 1.2); plant(ny, 5.6, -1.5, 1.2); clock(ny, 6.2, 5.0, -3.5); shaft(ny, -2, 6, -2, .5);
const op = mkc({ shirtColor: '#92400e', accent: '#fef3c7', tag: '1945', hairColor: 0x1c1917 }, 'oldny', [0, .6], 0);
const CAST = { jo, doc, eve, op };
act(jo, 0, 'idle', 'worried'); act(jo, .9, 'panic', 'panic'); act(jo, 2.2, 'cheer', 'shocked'); act(jo, 2.9, 'facepalm', 'sad');
act(doc, 0, 'idle', 'neutral'); act(doc, 3.6, 'talk', 'happy'); act(doc, 5.0, 'point', 'smirk'); act(doc, 6.6, 'point_up', 'happy');
act(eve, 0, 'idle', 'neutral'); act(eve, 7.8, 'talk', 'happy'); act(eve, 9.0, 'point', 'happy'); act(eve, 10.2, 'point_up', 'smirk');
act(op, 0, 'lie', 'sad'); act(op, 11.9, 'lie', 'sad'); face(op, 11.0, 0);
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
ANIM.push(t => {
  dsp.set(t < 1.0 ? 'FLOOR 40' : (Math.floor(t * 6) % 2 ? 'FALLING!' : 'FALLING'));
  const fall = t > 1.0 && t < 3.3; jo.floorY = fall ? Math.sin(t * 40) * .02 : 0; car.position.y = fall ? Math.sin(t * 33) * .03 : 0;
  gb.scale.y = 1; rb.scale.y = ez((t - 5.0) / 1.6) * 1 + .001; rb.position.y = 1.3 * rb.scale.y; gb.scale.y = ez((t - 5.0) / .8) + .001; gb.position.y = .15 * gb.scale.y;
});
const SHOTS = [
  shot(0, 3.4, 'lift', 'custom', 0, { a: [[0, 1.8, 7.6], [0, 1.6, .2]], b: [[0, 1.9, 6.0], [0, 1.7, .4]], fov: 58, shake: [1.0, 2.3, .045] }),
  shot(3.4, 7.8, 'speed', 'custom', 0, { a: [[.4, 2.4, 7.8], [.4, 1.7, .2]], b: [[.8, 2.3, 6.8], [.6, 1.7, .2]], fov: 60, roll0: .04 }),
  shot(7.8, 10.4, 'shaft', 'custom', 0, { a: [[0, 1.6, 7.8], [0, 3.4, -1.6]], b: [[0, 3.4, 7.0], [0, 4.0, -1.6]], fov: 62 }),
  shot(10.4, 11.9, 'shaft', 'custom', 0, { a: [[-1.2, 2.4, 5.6], [-.4, 1.8, 1.4]], b: [[-.2, 2.3, 4.8], [-.4, 1.9, 1.6]], fov: 56, roll0: -.05 }),
  shot(11.9, 13.8, 'oldny', 'custom', 0, { a: [[0, 3.2, 6.6], [0, .8, 0]], b: [[0, 2.8, 5.6], [0, .8, 0]], fov: 58 }),
  shot(13.8, 15.4, 'oldny', 'custom', 0, { a: [[-1.4, 1.2, 6.6], [0, 1.2, 0]], b: [[0, 1.4, 5.4], [0, 1.3, 0]], fov: 58, roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
