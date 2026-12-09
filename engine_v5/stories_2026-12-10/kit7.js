function outdoor(id, ox, o) { o = o || {}; const g = mkScene(id, ox, { bg: o.bg || 0xbfe3ff, key: 1.05, amb: o.amb || .62, fogNear: 25, fogFar: 70 });
  floorP(g, T.ground(o.g1 || '#7cc04b', o.g2 || '#4f9a2a', [8, 8]), 40, 40); skyDome(g, o.top || '#3b82f6', o.bot || '#e0f2fe', -30);
  mountain(g, -9, -14, 6, 7, 0x64748b); mountain(g, 8, -16, 7, 8, 0x6b7280); tree(g, -6.2, -2.2, 1.3); tree(g, 6.4, -2.0, 1.2); tree(g, -4, -6, 1.6); tree(g, 4.5, -7, 1.5);
  box(g, 1.6, .5, .5, 0x92400e, -4.0, .25, -.8); box(g, 1.6, .1, .6, 0xb45309, -4.0, .55, -.8); if (!o.noShaft) shaft(g, 3, 6, -3, .4); return g; }
function labRoom(id, ox, title, a, b) { const g = mkScene(id, ox, { bg: 0x1e293b, key: 1, amb: .6 });
  room(g, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#1e3a8a', [6, 2]));
  sign(g, title, '#0f172a', '#facc15', 0, 5.3, -3.5, 4.6, .8); bigScreen(g, -4.6, 3.3, -3.5, 2.8, 1.7, a[0], a[1]); bigScreen(g, 4.8, 3.3, -3.5, 2.8, 1.7, b[0], b[1]);
  deskSet(g, -6.6, -2.4, 'DATA', '#22d3ee'); deskSet(g, 6.8, -2.4, 'DATA', '#fbbf24'); plant(g, 7.6, -.6, 1.1); clock(g, 7.4, 4.6, -3.5);
  poster(g, ['LAB', 'TEST'], '#0f172a', '#facc15', -7.6, 3.0, -3.5, 1.3, 1.7, 0); shelf(g, 0, 2.4, -3.4, 6, 2.0); shaft(g, 0, 5.6, -1, .4); return g; }
function sh(s, e, sc, a, b, fov, x) { return shot(s, e, sc, 'custom', 0, Object.assign({ a, b, fov: fov || 58 }, x || {})); }
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
function carMesh(g, x, z, col, conv, s) { const c = new THREE.Group(); c.position.set(x, 0, z); c.scale.setScalar(s || 1); g.add(c);
  box(c, 3.2, .7, 1.5, col, 0, .65, 0); if (!conv) { box(c, 1.7, .6, 1.4, col, -.1, 1.25, 0); box(c, 1.5, .45, 1.45, 0x93c5fd, -.1, 1.28, 0, { edges: false }); } else { box(c, 1.5, .2, 1.2, 0x1f2937, -.2, 1.0, 0); box(c, .1, .5, 1.4, 0x93c5fd, .65, 1.2, 0, { edges: false }); }
  for (const wx of [-1.0, 1.0]) for (const wz of [-.75, .75]) cyl(c, .32, .32, .22, 0x111827, wx, .32, wz, { rx: Math.PI / 2 }); glow(c, .08, .2, .3, 0xfde047, 1.62, .7, .45, 0xfde047, .9); glow(c, .08, .2, .3, 0xfde047, 1.62, .7, -.45, 0xfde047, .9); return c; }
