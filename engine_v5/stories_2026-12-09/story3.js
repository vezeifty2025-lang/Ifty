const BADGES = [
  { t0: .1, t1: 2.6, text: 'WHY ROUND?', color: '#ffd23f' },
  { t0: 2.8, t1: 3.6, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.0, t1: 8.4, text: 'ROUND CAN\'T FALL IN', sub: 'however you turn it', color: '#5ab8ff' },
  { t0: 8.5, t1: 10.4, text: 'SQUARE FALLS IN', sub: 'diagonally', color: '#ff7a8a' },
  { t0: 10.5, t1: 12.0, text: 'EASY TO ROLL', color: '#7CFC8A' },
  { t0: 12.1, t1: 13.7, text: 'NO ALIGNING', color: '#fb923c' },
  { t0: 13.8, t1: 15.3, text: 'ONE OF SEVERAL', sub: 'reasons', color: '#ffd23f' }
];
const cone = (g, x, z) => { place(g, new THREE.ConeGeometry(.25, .7, 12), M(0xf97316), x, .35, z); box(g, .5, .05, .5, 0xf97316, x, .03, z); box(g, .3, .1, .3, 0xffffff, x, .4, z, { edges: false }); };
function city(g, bg) { skyDome(g, '#3b82f6', '#e0f2fe', -30); box(g, 40, .2, 4, T.ground('#9ca3af', '#6b7280', [10, 1]), 0, .1, -2.6); skyline(g, -12, 10);
  box(g, 7, 4.2, 1.4, T.bricks('#9a3412', [3, 2]), -4.6, 2.1, -5.2); box(g, 5, 3.4, 1.4, T.bricks('#1d4ed8', [3, 2]), 5.2, 1.7, -5.4);
  tree(g, 6.0, -1.5, 1.2); tree(g, -6.2, -2.0, 1.4); cyl(g, .22, .26, .8, 0xdc2626, 3.4, .4, -1.8); sph(g, .22, 0xdc2626, 3.4, .85, -1.8); box(g, .5, 2.6, .5, 0x6b7280, -3.4, 1.3, -2.2); glow(g, .5, .3, .5, 0xfde047, -3.4, 2.7, -2.2, 0xfde047, .8); shaft(g, 3, 6, -3, .4); }
const st = mkScene('street', 0, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 25, fogFar: 70 });
floorP(st, asphalt([8, 8]), 40, 40); city(st); cone(st, -2.6, 2.4); cone(st, 2.8, 2.4); cone(st, 2.8, -.2); sign(st, 'WORKS', '#f97316', '#111827', -2.6, 2.4, -.6, 1.2, .35);
const mh0 = manhole(st, 1.0, 1.4, .7, false); box(st, 3.0, .6, 1.2, 0x2563eb, 5.2, .45, 1.4);
const wes = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'WES', hatType: 'helmet', hatColor: 0xfacc15 }, 'street', [-.1, 1.5], .2);
const dm = mkScene('demo', 200, { bg: 0x1e293b, key: 1, amb: .6 });
room(dm, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#1e3a8a', [6, 2]));
sign(dm, 'LID TEST LAB', '#0f172a', '#facc15', 0, 5.3, -3.5, 4.2, .8); bigScreen(dm, -4.6, 3.3, -3.5, 2.6, 1.6, 'LID', '#22d3ee'); bigScreen(dm, 4.8, 3.3, -3.5, 2.6, 1.6, 'HOLE', '#f87171');
box(dm, 1.9, .9, 1.9, 0x64748b, -2.5, .45, -.6); cyl(dm, .75, .75, .03, 0x04070c, -2.5, .92, -.6, { edges: false }); box(dm, 1.9, .9, 1.9, 0x64748b, 2.5, .45, -.6); box(dm, 1.4, .03, 1.4, 0x04070c, 2.5, .92, -.6, { edges: false });
sign(dm, 'ROUND', '#14532d', '#f0fdf4', -2.5, 1.2, .4, 1.3, .35); sign(dm, 'SQUARE', '#7f1d1d', '#fef2f2', 2.5, 1.2, .4, 1.3, .35);
deskSet(dm, -6.4, -2.4, 'DATA', '#22d3ee'); deskSet(dm, 6.6, -2.4, 'DATA', '#fbbf24'); plant(dm, 7.4, -.6, 1.1); clock(dm, 7.4, 4.6, -3.5); poster(dm, ['LID', 'RULES'], '#0f172a', '#facc15', -7.4, 3.0, -3.5, 1.3, 1.7, 0); shaft(dm, 0, 5.6, -1, .4);
const lidR = cyl(dm, .9, .9, .08, 0x4b5563, -2.5, 1.0, -.6), lidS = box(dm, 1.55, .08, 1.55, 0x4b5563, 2.5, 1.0, -.6);
const wes2 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'WES', hatType: 'helmet', hatColor: 0xfacc15 }, 'demo', [-.1, 1.7], 0);
const rd = mkScene('road', 400, { bg: 0xbfe3ff, key: 1.05, amb: .6, fogNear: 25, fogFar: 70 });
floorP(rd, asphalt([8, 8]), 40, 40); city(rd); cone(rd, -3.4, 2.6); cone(rd, 3.6, 2.6); manhole(rd, 2.0, 1.2, .7, false); cyl(rd, .6, .6, .06, 0x04070c, 2.0, .02, 1.2, { edges: false });
const wheel = cyl(rd, .7, .7, .08, 0x4b5563, -2.0, .7, 1.2, { rx: Math.PI / 2 }); const lidA = cyl(rd, .7, .7, .08, 0x4b5563, 2.0, 1.4, 1.2); lidA.visible = false;
const wes3 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'WES', hatType: 'helmet', hatColor: 0xfacc15 }, 'road', [-2.8, 2.0], .2);
const CAST = { wes, wes2, wes3 };
act(wes, 0, 'talk', 'smirk'); act(wes, 1.2, 'point', 'happy'); act(wes, 2.5, 'shrug', 'worried');
act(wes2, 0, 'idle', 'neutral'); act(wes2, 3.3, 'point', 'happy'); act(wes2, 6.0, 'talk', 'smirk'); act(wes2, 8.6, 'point', 'shocked'); act(wes2, 9.6, 'shrug', 'worried');
act(wes3, 0, 'idle', 'neutral'); act(wes3, 10.5, 'carry', 'happy'); move(wes3, 10.7, 12.2, [-2.8, 2.0], [-.4, 2.0]); act(wes3, 12.3, 'point', 'happy'); act(wes3, 13.8, 'cheer', 'happy');
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
ANIM.push(t => {
  lidR.position.y = 1.0 + (t > 4.2 && t < 8.3 ? Math.abs(Math.sin((t - 4.2) * 2.2)) * .35 * (t < 8.0 ? 1 : 0) : 0); lidR.rotation.set(Math.sin(t * 2) * .12, t * .9, Math.cos(t * 2) * .12); lidR.visible = true;
  const u = ez((t - 8.6) / 1.2); lidS.rotation.set(u * 1.1, u * .8, 0); lidS.position.set(2.5, 1.0 - u * .75, -.6 + u * .1); if (t < 8.6) { lidS.position.y = 1.0 + Math.abs(Math.sin(t * 2)) * .02; lidS.rotation.set(0, 0, 0); }
  const rx = Math.min(1, Math.max(0, (t - 10.7) / 1.5)); wheel.position.set(-2.0 + (t > 10.7 ? (-2.0 + 2.0 * 0) : 0), .7, 1.2);
  const wx = t < 10.7 ? -2.0 : -2.0 + ez(rx) * 2.4; wheel.position.x = wx; wheel.rotation.z = -(wx + 2.0) / .7; wheel.visible = t < 12.3;
  lidA.visible = t >= 12.3; { const q = ez((t - 12.3) / .5); lidA.position.y = 1.4 - 1.32 * q; lidA.rotation.y = 2.5 * (1 - q) + (t > 12.8 ? Math.sin((t - 12.8) * 1.3) * 1.5 : 0); lidA.rotation.x = .3 * (1 - q); }
});
const SHOTS = [
  shot(0, 3.4, 'street', 'custom', 0, { a: [[-.2, 2.2, 7.2], [.5, 1.4, 1.4]], b: [[.4, 2.4, 6.4], [.5, 1.0, 1.4]], fov: 58, shake: [2.7, .3, .03] }),
  shot(3.4, 8.4, 'demo', 'custom', 0, { a: [[-.2, 3.0, 6.8], [-1.0, 1.4, -.2]], b: [[-.9, 2.6, 5.8], [-1.3, 1.0, -.2]], fov: 58, roll0: .04 }),
  shot(8.4, 10.5, 'demo', 'custom', 0, { a: [[1.0, 3.2, 6.6], [2.0, 1.2, -.4]], b: [[2.4, 2.8, 5.2], [2.5, 1.0, -.6]], fov: 56, shake: [.9, .4, .04] }),
  shot(10.5, 12.3, 'road', 'custom', 0, { a: [[-2.4, 1.6, 6.8], [-1.6, 1.0, 1.4]], b: [[-.6, 1.8, 6.4], [-.2, 1.0, 1.4]], fov: 58, roll0: -.05 }),
  shot(12.3, 13.8, 'road', 'custom', 0, { a: [[3.4, 3.2, 5.6], [1.6, .5, 1.2]], b: [[2.8, 3.8, 4.6], [2.0, .3, 1.2]], fov: 58 }),
  shot(13.8, 15.42, 'road', 'custom', 0, { a: [[-.6, 2.0, 7.6], [-.2, 1.5, 2.0]], b: [[-.2, 1.9, 6.4], [-.2, 1.7, 2.0]], fov: 60, roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
