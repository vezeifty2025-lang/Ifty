// ---- kit2: cast helper + extra props ----
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
function coinMesh(g, x, y, z, r, rx) { const m = M(0xfacc15, null, 0xf59e0b, .35); const c = place(g, new THREE.CylinderGeometry(r, r, r * .22, 24), m, x, y, z, { rx: rx === undefined ? Math.PI / 2 : rx }); return c; }
function pizzaTex() { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.fillStyle = '#d9822b'; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.fill(); c.fillStyle = '#f6d365'; c.beginPath(); c.arc(128, 128, 100, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = '#c0392b'; c.beginPath(); c.arc(128 + Math.cos(i * 2.1) * (20 + i * 8), 128 + Math.sin(i * 2.1) * (20 + i * 8), 14, 0, 7); c.fill(); } }); }
function pizzaMesh(g, x, y, z, r) { return place(g, new THREE.CylinderGeometry(r, r, .08, 28), [M(0xd9a441), M(0xffffff, pizzaTex()), M(0xd9a441)], x, y, z, {}); }
function pizzaBox(parent, x, y, z) { const b = new THREE.Group(); addToonMesh(b, new THREE.BoxGeometry(.5, .07, .5), createToonMat(0xffffff, TEX.label('PIZZA', '#f8fafc', '#dc2626')), 1.06); b.position.set(x || 0, y || -.04, z || .1); parent.add(b); return b; }
function bigScreen(g, x, y, z, w, h, txt, col) { return glow(g, w, h, .08, TEX.screen(txt, col || '#22d3ee'), x, y, z, 0x0e7490, .3); }
function neon(g, txt, x, y, z, w, h, col) { return glow(g, w, h, .08, TEX.label(txt, '#0b1020', col || '#f472b6'), x, y, z, 0x7c3aed, .5); }
