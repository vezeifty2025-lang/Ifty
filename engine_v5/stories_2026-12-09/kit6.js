// ---- kit6 (2026-12-09): cat, octagon signs, manhole, moon, bear, elevator ----
function room(g, fl, wl, h) { floorP(g, fl, 30, 30); wallP(g, wl, 28, h || 7, 0, (h || 7) / 2, -3.6, 0); }
function catMesh(g, x, y, z, s, col, ry) { const c = new THREE.Group(); c.position.set(x, y, z); c.scale.setScalar(s || 1); c.rotation.y = ry || 0; g.add(c);
  const m = M(col || 0xf59e0b), w = M(0xfff7ed); const fr = new THREE.Group(), bk = new THREE.Group(); c.add(fr); c.add(bk);
  place(fr, new THREE.SphereGeometry(.3, 16, 12), m, .35, 0, 0, { edges: false }).scale.set(1.15, 1, 1);
  place(fr, new THREE.SphereGeometry(.24, 16, 12), m, .7, .16, 0, { edges: false }); // head
  place(fr, new THREE.ConeGeometry(.08, .16, 4), m, .74, .4, .12, { edges: false }); place(fr, new THREE.ConeGeometry(.08, .16, 4), m, .74, .4, -.12, { edges: false });
  place(fr, new THREE.SphereGeometry(.035, 8, 8), M(0x111827), .93, .2, .09, { edges: false }); place(fr, new THREE.SphereGeometry(.035, 8, 8), M(0x111827), .93, .2, -.09, { edges: false });
  place(fr, new THREE.SphereGeometry(.04, 8, 8), M(0xfb7185), .96, .12, 0, { edges: false });
  for (const dz of [-.14, .14]) place(fr, new THREE.CylinderGeometry(.05, .05, .3, 8), w, .42, -.3, dz, { edges: false });
  place(bk, new THREE.SphereGeometry(.32, 16, 12), m, -.2, 0, 0, { edges: false }).scale.set(1.2, 1, 1);
  for (const dz of [-.14, .14]) place(bk, new THREE.CylinderGeometry(.06, .05, .3, 8), w, -.4, -.3, dz, { edges: false });
  const tail = place(bk, new THREE.CylinderGeometry(.04, .05, .7, 8), m, -.78, .15, 0, { rz: 1.0, edges: false });
  for (let i = 0; i < 3; i++) place(c, new THREE.BoxGeometry(.04, .3, .5), M(0x92400e), .1 + i * .22, .02, 0, { edges: false });
  c.fr = fr; c.bk = bk; c.tail = tail; return c; }
function octSign(g, x, y, z, r, txt, col, ry) { const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry || 0; g.add(grp);
  place(grp, new THREE.CylinderGeometry(r, r, .08, 8), M(0xf8fafc), 0, 0, 0, { rx: Math.PI / 2, ry: Math.PI / 8 });
  place(grp, new THREE.CylinderGeometry(r * .9, r * .9, .1, 8), M(col || 0xdc2626), 0, 0, .01, { rx: Math.PI / 2, ry: Math.PI / 8, edges: false });
  box(grp, r * 1.5, r * .5, .02, TEX.label(txt || 'STOP', col ? '#' + col.toString(16).padStart(6, '0') : '#dc2626', '#fff'), 0, 0, .07, { edges: false }); return grp; }
function shapeSign(g, kind, x, y, z, s, col, txt) { const grp = new THREE.Group(); grp.position.set(x, y, z); g.add(grp); const c = M(col);
  if (kind === 'circle') place(grp, new THREE.CylinderGeometry(s, s, .08, 28), c, 0, 0, 0, { rx: Math.PI / 2 });
  else if (kind === 'diamond') place(grp, new THREE.BoxGeometry(s * 1.4, s * 1.4, .08), c, 0, 0, 0, { rz: Math.PI / 4 });
  else if (kind === 'square') place(grp, new THREE.BoxGeometry(s * 1.8, s * 1.8, .08), c, 0, 0, 0);
  else if (kind === 'oct') place(grp, new THREE.CylinderGeometry(s, s, .08, 8), c, 0, 0, 0, { rx: Math.PI / 2, ry: Math.PI / 8 });
  else if (kind === 'tri') place(grp, new THREE.CylinderGeometry(s, s, .08, 3), c, 0, 0, 0, { rx: Math.PI / 2, ry: Math.PI });
  if (txt) box(grp, s * 1.3, s * .45, .02, TEX.label(txt, '#' + col.toString(16).padStart(6, '0'), '#111827'), 0, 0, .06, { edges: false });
  cyl(g, .05, .05, y, 0x6b7280, x, y / 2, z - .1); return grp; }
function manhole(g, x, z, r, square) { const grp = new THREE.Group(); grp.position.set(x, .02, z); g.add(grp);
  const tx = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#4b5563'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1f2937'; c.lineWidth = 6; for (let i = 20; i < 256; i += 28) { c.beginPath(); c.moveTo(i, 10); c.lineTo(i, 246); c.stroke(); c.beginPath(); c.moveTo(10, i); c.lineTo(246, i); c.stroke(); } c.strokeRect(6, 6, 244, 244); });
  if (square) place(grp, new THREE.BoxGeometry(r * 1.8, .08, r * 1.8), M(0xffffff, tx), 0, 0, 0); else place(grp, new THREE.CylinderGeometry(r, r, .08, 32), M(0xffffff, tx), 0, 0, 0);
  grp.hole = place(g, new THREE.CylinderGeometry(r * .9, r * .9, .02, 24), M(0x050608), x, .005, z, { edges: false }); return grp; }
function moonMesh(g, x, y, z, r) { return place(g, new THREE.SphereGeometry(r, 32, 24), M(0xffffff, canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#e5e7eb'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(100,110,125,${.18 + rnd() * .25})`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 4 + rnd() * 14, 0, 7); c.fill(); } }), 0xfff7cc, .35), x, y, z, { edges: false }); }
function bearMesh(g, x, y, z, s, ry) { const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s || 1); b.rotation.y = ry || 0; g.add(b); const m = M(0x4a2810), l = M(0x9a7050);
  place(b, new THREE.SphereGeometry(.7, 20, 14), m, 0, 1.0, 0, { edges: false }).scale.set(1.5, 1, 1); place(b, new THREE.SphereGeometry(.5, 18, 14), m, 1.1, 1.35, 0, { edges: false }).scale.set(1, 1, .9);
  place(b, new THREE.SphereGeometry(.22, 12, 10), l, 1.5, 1.25, 0, { edges: false }); place(b, new THREE.SphereGeometry(.07, 8, 8), M(0x111827), 1.72, 1.3, 0, { edges: false });
  for (const dz of [-.22, .22]) place(b, new THREE.SphereGeometry(.14, 8, 8), m, 1.0, 1.85, dz, { edges: false });
  for (const dz of [-.12, .12]) place(b, new THREE.SphereGeometry(.05, 8, 8), M(0x111827), 1.5, 1.52, dz, { edges: false });
  b.legs = []; for (const [dx, dz] of [[.75, -.35], [.75, .35], [-.75, -.35], [-.75, .35]]) { const lg = new THREE.Group(); lg.position.set(dx, .75, dz); b.add(lg); place(lg, new THREE.CylinderGeometry(.17, .15, .75, 10), m, 0, -.38, 0, { edges: false }); b.legs.push(lg); }
  return b; }
function elevatorCar(g, x, z, w, h) { const c = new THREE.Group(); c.position.set(x, 0, z); g.add(c);
  box(c, w, .1, 2.2, TEX.metal('#6b7280'), 0, .05, 0); box(c, w, .1, 2.2, TEX.metal('#6b7280'), 0, h, 0);
  box(c, .1, h, 2.2, TEX.wood('#8b5a2b', '#7a4a22', [1, 2]), -w / 2, h / 2, 0); box(c, .1, h, 2.2, TEX.wood('#8b5a2b', '#7a4a22', [1, 2]), w / 2, h / 2, 0); box(c, w, h, .1, TEX.wood('#a16207', '#8b5a2b', [2, 2]), 0, h / 2, -1.1);
  glow(c, .9, .3, .06, TEX.label('FLOOR 40', '#0b1020', '#f87171'), 0, h - .3, -1.04, 0xf87171, .5); box(c, .3, .7, .06, 0x374151, w / 2 - .25, 1.2, -1.04); for (let i = 0; i < 4; i++) cyl(c, .05, .05, .04, 0xfbbf24, w / 2 - .25, 1.0 + i * .16, -1.0, { rx: Math.PI / 2 }); return c; }
function cableRig(g, x, ytop, ybot, z) { const arr = []; for (const dx of [-.4, -.13, .13, .4]) arr.push(cyl(g, .025, .025, ytop - ybot, 0x111827, x + dx, (ytop + ybot) / 2, z)); return arr; }
function ruler(g, x, z, hgt) { box(g, .3, hgt, .06, T.stripes('#fde047', '#111827', [1, 6]), x, hgt / 2, z); for (let i = 1; i <= 3; i++) box(g, .5, .05, .05, 0xffffff, x + .1, i * hgt / 3, z + .04); }
function track(g, w, d) { floorP(g, canvasTex(256, 256, (c, ww, hh) => { c.fillStyle = '#c2410c'; c.fillRect(0, 0, ww, hh); c.strokeStyle = '#fff'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, i * 64 + 32); c.lineTo(ww, i * 64 + 32); c.stroke(); } grain(c, ww, hh, .08); }, [4, 6]), w || 30, d || 40, -10); }
function asphalt(rep) { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#374151'; c.fillRect(0, 0, w, h); grain(c, w, h, .18, 2500, '255,255,255'); c.strokeStyle = '#fde047'; c.lineWidth = 8; c.setLineDash([40, 30]); c.beginPath(); c.moveTo(0, 128); c.lineTo(w, 128); c.stroke(); }, rep || [6, 6]); }
