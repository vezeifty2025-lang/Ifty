import { THREE, scene, cam, composer, bloom, mesh, clay, glow, rbox, sph, cap, cyl, makeChar, pose, resetRig, idle, walk, sit, ease, lerp, seg, shot } from './engine.js';
export { THREE, ease, lerp, seg, pose, idle, walk, sit, resetRig, shot, bloom };

const hemi = new THREE.HemisphereLight('#fff6ee', '#6d5f86', 0.9); scene.add(hemi);
function set(name, x) { const g = new THREE.Group(); g.position.x = x; g.name = name; scene.add(g); return g; }
function dirLight(g, color, int, pos) {
  const l = new THREE.DirectionalLight(color, int); l.position.set(...pos); l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 40 });
  l.shadow.radius = 5; l.shadow.bias = -0.0004; g.add(l); g.add(l.target); return l;
}
function room(g, wall, floor, w = 14, d = 12, front = true) {
  mesh(rbox(w, 0.2, d, 0.02), clay(floor, 0.8), [0, -0.1, 0], g);
  mesh(rbox(w, 7, 0.2, 0.02), clay(wall, 0.95), [0, 3.5, -d / 2], g);
  mesh(rbox(0.2, 7, d, 0.02), clay(wall, 0.95), [-w / 2, 3.5, 0], g);
  mesh(rbox(0.2, 7, d, 0.02), clay(wall, 0.95), [w / 2, 3.5, 0], g);
  if (front) mesh(rbox(w, 7, 0.2, 0.02), clay(wall, 0.95), [0, 3.5, d / 2], g);
  mesh(rbox(w, 0.5, 0.25, 0.05), clay('#ffffff', 0.7), [0, 0.25, -d / 2 + 0.15], g);
}
function fairy(g, x0, x1, y, z, n = 18) { for (let i = 0; i < n; i++) { const k = i / (n - 1); mesh(sph(0.055, 12, 10), glow('#ffd58a', 4), [lerp(x0, x1, k), y - Math.sin(k * Math.PI) * 0.35, z], g); } }
function plant(g, p, s = 1) { mesh(cyl(0.28 * s, 0.22 * s, 0.45 * s), clay('#d9764a', 0.7), [p[0], p[1] + 0.22 * s, p[2]], g); for (let i = 0; i < 6; i++) mesh(sph(0.26 * s, 24, 18), clay(i % 2 ? '#62a35b' : '#4f9150', 0.75), [p[0] + Math.sin(i * 1.7) * 0.18 * s, p[1] + (0.65 + (i % 3) * 0.14) * s, p[2] + Math.cos(i * 1.7) * 0.18 * s], g); }
function shelf(g, p, rot = 0) { const s = new THREE.Group(); s.position.set(...p); s.rotation.y = rot; g.add(s); mesh(rbox(1.8, 2.6, 0.55, 0.05), clay('#8a5838', 0.7), [0, 1.3, 0], s); const cols = ['#d8584a', '#4a86d4', '#e9c24a', '#5aa86a', '#9a5ad4', '#f08a4a']; for (let r = 0; r < 3; r++) for (let b = 0; b < 6; b++) mesh(rbox(0.2, 0.55 + (b % 3) * 0.06, 0.4, 0.03), clay(cols[(b + r * 2) % 6], 0.6), [-0.6 + b * 0.24, 0.45 + r * 0.82, 0.05], s); }
function poster(g, p, c1, c2) { mesh(rbox(1.1, 1.4, 0.04, 0.02), clay('#fbf7ef', 0.8), p, g); mesh(rbox(0.6, 0.6, 0.02, 0.02), clay(c1, 0.7), [p[0], p[1] + 0.2, p[2] + 0.03], g); mesh(sph(0.22), clay(c2, 0.6), [p[0] - 0.1, p[1] - 0.3, p[2] + 0.03], g, [1, 1, 0.2]); }
function windowGlow(g, p, w = 2.2, h = 2.4, col = '#fff1d6', ry = 0) { const o = new THREE.Group(); o.position.set(...p); o.rotation.y = ry; g.add(o); mesh(rbox(w + 0.25, h + 0.25, 0.12, 0.04), clay('#ffffff', 0.6), [0, 0, 0], o); mesh(rbox(w, h, 0.05, 0.02), glow(col, 1.6), [0, 0, 0.05], o); mesh(rbox(0.08, h, 0.08, 0.02), clay('#ffffff', 0.6), [0, 0, 0.1], o); }
function desk(g, x, z, col = '#5a7fd6') { mesh(rbox(1.7, 0.1, 1.05, 0.04), clay('#ead7b5', 0.55), [x, 1.15, z], g); for (const [a, b] of [[-0.75, -0.42], [0.75, -0.42], [-0.75, 0.42], [0.75, 0.42]]) mesh(cyl(0.035, 0.035, 1.15, 12), clay('#9a9ab0', 0.35, { metalness: 0.3 }), [x + a, 0.57, z + b], g); mesh(rbox(0.85, 0.08, 0.75, 0.04), clay(col, 0.6), [x, 0.68, z + 0.95], g); mesh(rbox(0.85, 0.75, 0.08, 0.04), clay(col, 0.6), [x, 1.1, z + 1.33], g); }

export const SETS = {};
function neon(g, w, d, cols = ['#00f0ff', '#ff2bd6', '#9d5cff']) {
  const strip = (len, pos, rot, c) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, len, 6, 12), glow(c, 6)); m.position.set(...pos); m.rotation.set(...rot); g.add(m); };
  strip(w - 0.6, [0, 0.55, -d / 2 + 0.3], [0, 0, Math.PI / 2], cols[0]);
  strip(w - 0.6, [0, 6.75, -d / 2 + 0.25], [0, 0, Math.PI / 2], cols[1]);
  strip(d - 0.6, [-w / 2 + 0.25, 6.75, 0], [Math.PI / 2, 0, 0], cols[2]); strip(d - 0.6, [w / 2 - 0.25, 6.75, 0], [Math.PI / 2, 0, 0], cols[2]);
  strip(d - 0.6, [-w / 2 + 0.3, 0.55, 0], [Math.PI / 2, 0, 0], cols[1]); strip(d - 0.6, [w / 2 - 0.3, 0.55, 0], [Math.PI / 2, 0, 0], cols[0]);
  const l1 = new THREE.PointLight(cols[1], 10, 12, 1.6); l1.position.set(-w / 2 + 1.5, 3, 1); g.add(l1);
  const l2 = new THREE.PointLight(cols[0], 10, 12, 1.6); l2.position.set(w / 2 - 1.5, 3, 1); g.add(l2);
}
// ---- bedroom
{ const g = SETS.BED = set('BED', 0); room(g, '#7d5cff', '#f2c9e6'); neon(g, 14, 12); windowGlow(g, [-2.8, 3.6, -5.85]); fairy(g, -4.5, 4.5, 5.6, -5.75, 22);
  mesh(rbox(3.2, 0.55, 2.2, 0.2), clay('#7f6ac2', 0.9), [3.8, 0.55, -4.4], g); mesh(rbox(3.0, 0.3, 2.0, 0.25), clay('#f2eef8', 0.95), [3.8, 0.95, -4.4], g); mesh(rbox(1.0, 0.35, 0.7, 0.15), clay('#ffffff', 0.95), [3.0, 1.2, -5.0], g); mesh(rbox(3.2, 1.6, 0.2, 0.08), clay('#5a4a9a', 0.8), [3.8, 1.2, -5.55], g);
  shelf(g, [-5.6, 0, -5.4]); plant(g, [-4.2, 0, -5.2], 1.2); poster(g, [0.6, 4.2, -5.85], '#f08a4a', '#4a86d4'); poster(g, [2.0, 4.0, -5.85], '#7cc3a8', '#e9c24a');
  mesh(rbox(1.6, 0.08, 0.9, 0.04), clay('#e8d4b4', 0.6), [-1.5, 1.2, -5.2], g); mesh(rbox(1.15, 0.68, 0.02, 0.02), glow('#7ab8ff', 0.8), [-1.5, 1.75, -5.36], g);
  for (const x of [-2.2, -0.8]) mesh(cyl(0.05, 0.05, 1.2), clay('#8a8aa0', 0.4), [x, 0.6, -5.2], g);
  mesh(new THREE.CircleGeometry(2.2, 48), clay('#efd6e3', 0.95), [0, 0.01, -1.5], g, [1, 1, 1], [-Math.PI / 2, 0, 0]);
  mesh(rbox(1.2, 2.0, 0.08, 0.04), clay('#cfe0f5', 0.1, { metalness: 0.6 }), [-5.88, 2.0, -2.2], g, [1, 1, 1], [0, Math.PI / 2, 0]);
  dirLight(g, '#ffe7c8', 2.2, [-5, 9, 6]); const p = new THREE.PointLight('#ffb98a', 12, 12); p.position.set(-2.8, 3.5, -4); g.add(p); }
// ---- kitchen
export const KITX = {}; export const KITT = new THREE.Group();
{ const g = SETS.KIT = set('KIT', 40); room(g, '#22c4b8', '#ffd9a8'); neon(g, 14, 12, ['#ff2bd6', '#ffd400', '#00f0ff']);
  mesh(rbox(8, 1.6, 1.4, 0.06), clay('#ffb347', 0.6), [0, 0.8, -5.1], g); mesh(rbox(8.1, 0.12, 1.5, 0.04), clay('#c9a77d', 0.5), [0, 1.66, -5.05], g);
  for (let i = 0; i < 5; i++) mesh(rbox(1.4, 1.1, 0.05, 0.03), clay(['#ff6b9a', '#ffd23f', '#3ad0ff', '#9d7bff', '#4be38a'][i], 0.5), [-3.1 + i * 1.55, 0.85, -4.37], g);
  mesh(rbox(8, 1.4, 0.9, 0.06), clay('#ff7ab8', 0.6), [0, 4.6, -5.4], g); windowGlow(g, [2.6, 3.1, -5.85], 2.2, 1.6, '#fff8e0');
  mesh(rbox(0.9, 0.6, 0.55, 0.15), clay('#e85b4a', 0.35, { clearcoat: 0.6 }), [-0.6, 2.02, -4.9], g);
  plant(g, [3.3, 1.72, -5.0], 0.7); for (let i = 0; i < 3; i++) mesh(cyl(0.16, 0.13, 0.3), clay(['#f0b35a', '#7cc3a8', '#ef7a5a'][i], 0.6), [1.0 + i * 0.4, 1.87, -5.1], g);
  KITT.position.set(0, 0, 0); g.add(KITT);
  // dining table
  mesh(rbox(2.6, 0.12, 1.4, 0.05), clay('#c98d5a', 0.55), [0, 1.15, -1.2], KITT); for (const [a, b] of [[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.55], [1.15, 0.55]]) mesh(cyl(0.06, 0.05, 1.12, 12), clay('#a8703f', 0.6), [a, 0.56, -1.2 + b], KITT);
  KITX.plate = mesh(cyl(0.3, 0.26, 0.05, 32), clay('#ffffff', 0.3), [0, 1.24, -0.9], KITT); mesh(sph(0.16, 20, 14), clay('#e9a24a', 0.7), [0, 1.3, -0.9], KITT, [1.2, 0.5, 1]);
  mesh(cyl(0.6, 0.6, 0.02, 40), glow('#fff4dc', 1.2), [0, 6.85, -1.2], g);
  dirLight(g, '#fff3dc', 2.3, [4, 9, 6]); const p = new THREE.PointLight('#ffd9a8', 10, 10); p.position.set(0, 4.5, -1.2); g.add(p); }
// ---- classroom (also library feel)
{ const g = SETS.CLS = set('CLS', 80); room(g, '#ff5fa2', '#ffe2b8'); neon(g, 14, 12, ['#00f0ff', '#ffe600', '#7d5cff']);
  mesh(rbox(6.5, 2.8, 0.1, 0.03), clay('#fbfbff', 0.3), [0, 3.4, -5.85], g);
  const graph = new THREE.CatmullRomCurve3([[-1.8, 2.5], [-0.8, 3.4], [0.6, 4.1], [1.8, 4.3]].map(([x, y]) => new THREE.Vector3(x, y, -5.78))); mesh(new THREE.TubeGeometry(graph, 30, 0.035, 8), clay('#e2574c', 0.5), [0, 0, 0], g);
  ['#6f8fd6', '#8fb6e8', '#f0b35a', '#ef7a5a', '#b08ae0', '#6fa0e6', '#7cc3a8', '#f0b35a'].forEach((c, i) => mesh(rbox(0.85, 0.5, 0.05, 0.03), clay(c, 0.7), [-5.2 + i * 1.45, 5.7, -5.85], g));
  fairy(g, -3.2, 3.2, 5.1, -5.7, 16); shelf(g, [5.2, 0, -5.4]); shelf(g, [-6.6, 0, 1], Math.PI / 2); plant(g, [5.2, 2.6, -5.4], 0.9);
  for (const x of [-4, 0, 4]) for (const z of [-2, 1.6]) desk(g, x, z);
  windowGlow(g, [-3, 3.4, 5.85], 2.2, 2.4, '#fff1d6', Math.PI); windowGlow(g, [3, 3.4, 5.85], 2.2, 2.4, '#fff1d6', Math.PI);
  mesh(rbox(2.4, 1.0, 1.0, 0.05), clay('#8a5a3a', 0.6), [-3.6, 0.5, -4.6], g);
  dirLight(g, '#fff0dc', 2.2, [-5, 9, 6]); const p = new THREE.PointLight('#ffcf9a', 10, 12); p.position.set(0, 4.5, -3); g.add(p); }
// ---- hallway with lockers
{ const g = SETS.HALL = set('HALL', 160); room(g, '#4a7dff', '#c8b6ff', 16, 7, false); neon(g, 16, 7, ['#ff2bd6', '#00f0ff', '#ffe600']);
  const cols = ['#4a86d4', '#e85b4a', '#f0b35a', '#5aa86a'];
  for (let i = 0; i < 12; i++) { const x = -7 + i * 1.0; mesh(rbox(0.92, 2.6, 0.5, 0.04), clay(cols[Math.floor(i / 3) % 4], 0.45, { clearcoat: 0.3 }), [x, 1.3, -3.2], g); for (let k = 0; k < 4; k++) mesh(rbox(0.5, 0.04, 0.02, 0.01), clay('#22263a', 0.6), [x, 2.3 - k * 0.08, -2.94], g); mesh(cyl(0.03, 0.03, 0.12, 8), clay('#ddd', 0.3, { metalness: 0.7 }), [x + 0.3, 1.4, -2.92], g, [1, 1, 1], [Math.PI / 2, 0, 0]); }
  for (let i = 0; i < 4; i++) mesh(rbox(1.6, 0.08, 0.5, 0.02), glow('#ffffff', 1.4), [-6 + i * 4, 6.85, 0], g);
  poster(g, [5.5, 3.8, -3.45], '#ef7a5a', '#7cc3a8'); plant(g, [6.6, 0, -2.8], 1.1);
  mesh(rbox(16, 0.02, 1.4, 0.01), clay('#b4acc6', 0.7), [0, 0.01, 0], g);
  dirLight(g, '#fff4e6', 2.0, [-4, 9, 7]); }
// ---- office
{ const g = SETS.OFF = set('OFF', 200); room(g, '#3fd0ff', '#8a7dff'); neon(g, 14, 12, ['#ff2bd6', '#9dff3a', '#ffe600']);
  for (let i = 0; i < 4; i++) mesh(rbox(2.2, 0.06, 0.6, 0.02), glow('#f4fbff', 1.6), [-4.5 + i * 3, 6.85, -1], g);
  for (const x of [-3.5, 0, 3.5]) for (const z of [-3.2, 0.4]) { mesh(rbox(2.2, 0.08, 1.1, 0.03), clay('#f3f3f5', 0.5), [x, 1.15, z], g); mesh(rbox(0.06, 1.15, 1.0, 0.02), clay('#666a7a', 0.5), [x - 1.05, 0.57, z], g); mesh(rbox(0.06, 1.15, 1.0, 0.02), clay('#666a7a', 0.5), [x + 1.05, 0.57, z], g);
    mesh(rbox(0.9, 0.55, 0.05, 0.02), clay('#1e2230', 0.3), [x, 1.6, z - 0.3], g); mesh(rbox(0.82, 0.47, 0.02, 0.01), glow('#8fc3ff', 0.7), [x, 1.6, z - 0.27], g); mesh(rbox(2.2, 1.2, 0.06, 0.03), clay('#7a8fb0', 0.8), [x, 1.6, z - 0.58], g); }
  windowGlow(g, [-3, 3.6, -5.85], 3, 2.2, '#dce9ff'); windowGlow(g, [3, 3.6, -5.85], 3, 2.2, '#dce9ff'); plant(g, [6, 0, -5], 1.3);
  mesh(rbox(1.2, 0.8, 0.05, 0.02), clay('#ffffff', 0.8), [0, 4.2, -5.85], g); mesh(rbox(1, 0.06, 0.02, 0.01), clay('#e2574c', 0.6), [0, 4.3, -5.82], g, [1, 1, 1], [0, 0, -0.4]);
  dirLight(g, '#eef4ff', 1.8, [-5, 9, 6]); }
// ---- park (day/night)
export const PARKX = {};
{ const g = SETS.PARK = set('PARK', 120);
  mesh(rbox(40, 0.2, 30, 0.02), clay('#3fcf7a', 0.9), [0, -0.1, 0], g); mesh(rbox(40, 0.04, 3, 0.02), clay('#a8a6b8', 0.85), [0, 0.02, 1.5], g);
  PARKX.sky = mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.MeshBasicMaterial({ color: '#1d2550', side: THREE.BackSide }), [0, 0, 0], g); PARKX.sky.castShadow = PARKX.sky.receiveShadow = false;
  mesh(rbox(26, 9, 1, 0.05), clay('#8a4dff', 0.9), [0, 4.5, -10], g); for (const [y, c] of [[0.3, '#00f0ff'], [8.9, '#ff2bd6']]) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 25, 6, 12), glow(c, 6)); m.position.set(0, y, -9.4); m.rotation.z = Math.PI / 2; g.add(m); }
  PARKX.wins = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { const lit = (i * 3 + j) % 3 !== 0; PARKX.wins.push(mesh(rbox(1.2, 1.7, 0.1, 0.4), lit ? glow('#ffd79a', 1.3) : clay('#2c3060', 0.5), [-10.5 + i * 3, 2.6 + j * 3.4, -9.45], g)); }
  const tree = (p, s = 1) => { mesh(cyl(0.18 * s, 0.25 * s, 3 * s, 16), clay('#4a3a3a', 0.9), [p[0], 1.5 * s, p[2]], g); for (let i = 0; i < 7; i++) mesh(sph(1.0 * s, 28, 20), clay(i % 2 ? '#3f6f6a' : '#4d827a', 0.9), [p[0] + Math.sin(i * 2.1) * 0.9 * s, (3.3 + (i % 3) * 0.45) * s, p[2] + Math.cos(i * 2.1) * 0.7 * s], g); };
  tree([-6, 0, -5], 1.2); tree([6.5, 0, -6], 1.3); tree([-11, 0, -7], 1.1); tree([11, 0, -4], 1.0);
  PARKX.lamps = []; for (const [x, z] of [[-3.2, -1.6], [4.2, -1.8]]) { mesh(cyl(0.07, 0.1, 3.6, 14), clay('#22263a', 0.4, { metalness: 0.4 }), [x, 1.8, z], g); PARKX.lamps.push(mesh(sph(0.28), glow('#ffe2a8', 6), [x, 3.75, z], g)); const l = new THREE.PointLight('#ffcf8a', 18, 9, 1.6); l.position.set(x, 3.6, z); g.add(l); PARKX.lamps.push(l); }
  for (let i = 0; i < 6; i++) mesh(sph(0.45, 20, 16), clay(i % 2 ? '#5e8f5a' : '#6fa36a', 0.9), [-1.6 + i * 0.6, 0.35, -2.3], g, [1, 0.8, 1]);
  for (let i = 0; i < 8; i++) mesh(sph(0.07, 10, 8), glow(['#ff7aa8', '#ffd25a', '#b28aff'][i % 3], 2), [-1.5 + i * 0.45, 0.75, -2.0], g);
  const B = new THREE.Group(); B.position.set(0, 0, -1.2); g.add(B);
  for (let i = 0; i < 4; i++) mesh(rbox(3.2, 0.08, 0.16, 0.03), clay('#8a5a3a', 0.7), [0, 0.62, -0.2 + i * 0.17], B);
  for (let i = 0; i < 3; i++) mesh(rbox(3.2, 0.14, 0.06, 0.03), clay('#8a5a3a', 0.7), [0, 0.9 + i * 0.2, -0.33], B, [1, 1, 1], [-0.15, 0, 0]);
  for (const x of [-1.45, 1.45]) mesh(rbox(0.1, 0.62, 0.6, 0.03), clay('#2a2e44', 0.5, { metalness: 0.4 }), [x, 0.31, 0], B);
  PARKX.sun = new THREE.DirectionalLight('#8fa4ff', 0.9); PARKX.sun.position.set(-6, 10, 5); PARKX.sun.castShadow = true; PARKX.sun.shadow.mapSize.set(2048, 2048); Object.assign(PARKX.sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); g.add(PARKX.sun); g.add(PARKX.sun.target); }
export function parkMode(day) {
  PARKX.sky.material.color.set(day ? '#6fc8ff' : '#2a1060'); PARKX.sun.color.set(day ? '#fff2dc' : '#8fa4ff'); PARKX.sun.intensity = day ? 2.4 : 0.9;
  PARKX.lamps.forEach(l => (l.visible = !day)); hemi.intensity = day ? 1.2 : 0.9;
}
// ---- void (game menu)
{ const g = SETS.VOID = set('VOID', 240);
  const sky = mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: '#1a1440', side: THREE.BackSide }), [0, 0, 0], g); sky.castShadow = sky.receiveShadow = false;
  for (let i = 0; i < 60; i++) mesh(sph(0.04 + (i % 3) * 0.02, 8, 6), glow(['#8f7bff', '#ffd36b', '#6fd8ff'][i % 3], 3), [Math.sin(i * 12.9) * 9, Math.sin(i * 4.7) * 4 + 3, -4 - Math.abs(Math.sin(i * 3.3)) * 8], g);
  mesh(new THREE.CircleGeometry(3, 64), clay('#2a2160', 0.6), [0, 0.01, 0], g, [1, 1, 1], [-Math.PI / 2, 0, 0]);
  mesh(new THREE.TorusGeometry(3, 0.04, 10, 96), glow('#8f7bff', 2), [0, 0.03, 0], g, [1, 1, 1], [-Math.PI / 2, 0, 0]);
  const l = new THREE.SpotLight('#ffffff', 40, 20, 0.6, 0.5); l.position.set(0, 8, 3); l.castShadow = true; g.add(l); g.add(l.target); }

// ---- home living room with front door (added 2026-12-15)
export const HOMEX = {};
{ const g = SETS.HOME = set('HOME', 280); room(g, '#ff8a3d', '#8fe3ff'); neon(g, 14, 12, ['#00f0ff', '#ff2bd6', '#ffe600']);
  // front door on back wall, hinge at left edge
  const D = new THREE.Group(); D.position.set(-2.4, 0, -5.8); g.add(D);
  mesh(rbox(2.5, 4.3, 0.14, 0.05), clay('#ffffff', 0.5), [0, 2.1, -0.02], D);
  HOMEX.out = mesh(rbox(2.0, 3.9, 0.04, 0.02), new THREE.MeshBasicMaterial({ color: '#bfeaff' }), [0, 1.98, 0.08], D);
  const hinge = HOMEX.hinge = new THREE.Group(); hinge.position.set(-1.0, 0, 0.14); D.add(hinge);
  mesh(rbox(2.0, 3.9, 0.1, 0.05), clay('#e0245e', 0.45, { clearcoat: 0.8 }), [1.0, 1.98, 0], hinge);
  for (const [y, h] of [[2.9, 1.3], [1.1, 1.2]]) for (const x of [0.58, 1.42]) mesh(rbox(0.6, h, 0.05, 0.03), clay('#ff5a8a', 0.45), [x, y, 0.05], hinge);
  mesh(sph(0.09), clay('#ffd23f', 0.2, { metalness: 0.7 }), [1.82, 1.9, 0.12], hinge);
  mesh(rbox(2.2, 0.04, 1.0, 0.02), clay('#7d5cff', 0.9), [0, 0.03, 0.75], D);
  HOMEX.win = mesh(rbox(1.5, 1.9, 0.05, 0.02), new THREE.MeshBasicMaterial({ color: '#aee6ff' }), [-5.2, 3.0, -5.82], g); mesh(rbox(1.75, 2.15, 0.06, 0.04), clay('#ffffff', 0.6), [-5.2, 3.0, -5.87], g); mesh(rbox(0.07, 1.9, 0.07, 0.02), clay('#ffffff', 0.6), [-5.2, 3.0, -5.78], g);
  // sofa
  const S = new THREE.Group(); S.position.set(2.9, 0, -3.4); g.add(S); const sc = clay('#7d3cff', 0.7), sc2 = clay('#a45cff', 0.7);
  mesh(rbox(4.2, 0.55, 1.5, 0.2), sc, [0, 0.36, 0], S); mesh(rbox(4.2, 1.5, 0.5, 0.22), sc, [0, 1.0, -0.65], S); for (const x of [-2.05, 2.05]) mesh(rbox(0.5, 1.05, 1.6, 0.22), sc, [x, 0.6, 0], S); for (const x of [-0.88, 0.88]) mesh(rbox(1.68, 0.26, 1.25, 0.12), sc2, [x, 0.66, 0.1], S);
  mesh(rbox(0.6, 0.6, 0.25, 0.12), clay('#ffd23f', 0.8), [1.45, 1.05, -0.25], S, [1, 1, 1], [-0.2, 0, 0.15]);
  mesh(new THREE.CircleGeometry(2.6, 48), clay('#ff9ad5', 0.95), [0.6, 0.01, -1.2], g, [1, 1, 1], [-Math.PI / 2, 0, 0]);
  poster(g, [2.0, 4.4, -5.85], '#00c2ff', '#ffd23f'); poster(g, [3.6, 4.4, -5.85], '#ff4f9a', '#4be38a'); shelf(g, [5.9, 0, -5.4]); plant(g, [0.1, 0, -5.2], 1.3); plant(g, [-6.1, 0, -4.2], 1.1); fairy(g, 0.6, 5.2, 6.0, -5.75, 20);
  dirLight(g, '#fff0d8', 2.3, [4, 9, 6]); const p = new THREE.PointLight('#ffc89a', 12, 12); p.position.set(-1, 4.5, -2); g.add(p); }
export function homeState({ open = 0, sky = '#aee6ff' } = {}) { HOMEX.hinge.rotation.y = -open * 1.75; HOMEX.win.material.color.set(sky); HOMEX.out.material.color.set(sky); }
// ---- cafe (date)
{ const g = SETS.CAFE = set('CAFE', 320); room(g, '#5a1fb8', '#ff9ac0'); neon(g, 14, 12, ['#ff2b8a', '#00f0ff', '#ffb300']);
  // neon heart sign
  const hp = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; hp.push(new THREE.Vector3(16 * Math.sin(a) ** 3 * 0.065, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.065 + 4.5, -5.7)); }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp), 120, 0.05, 8), glow('#ff3d8a', 5), [0, 0, 0], g);
  for (const x of [-3.6, 3.6]) windowGlow(g, [x, 3.4, -5.85], 2.2, 2.6, '#5a8cff');
  mesh(cyl(0.95, 0.95, 0.08, 48), clay('#ffffff', 0.25), [0, 1.12, -1.2], g); mesh(cyl(0.07, 0.07, 1.1), clay('#ffd23f', 0.3, { metalness: 0.5 }), [0, 0.56, -1.2], g); mesh(cyl(0.5, 0.55, 0.06, 40), clay('#ffd23f', 0.3, { metalness: 0.5 }), [0, 0.04, -1.2], g);
  for (const x of [-0.35, 0.35]) { mesh(cyl(0.13, 0.1, 0.24), clay(x < 0 ? '#00c2ff' : '#ff7a3d', 0.35), [x, 1.28, -1.0], g); mesh(cyl(0.115, 0.115, 0.02), clay('#5a3020', 0.4), [x, 1.395, -1.0], g); }
  mesh(cyl(0.05, 0.07, 0.3), glow('#ffcf6b', 2.2), [0, 1.3, -1.45], g); mesh(sph(0.06), glow('#ff9a3c', 5), [0, 1.52, -1.45], g, [0.8, 1.6, 0.8]);
  for (const x of [-1.75, 1.75]) { mesh(cyl(0.48, 0.44, 0.16, 32), clay('#12d6b0', 0.6), [x, 0.46, -1.2], g); mesh(cyl(0.06, 0.06, 0.42), clay('#ffffff', 0.3), [x, 0.2, -1.2], g); mesh(rbox(0.14, 1.1, 0.95, 0.07), clay('#12d6b0', 0.6), [x + Math.sign(x) * 0.5, 1.0, -1.2], g); }
  for (const x of [-4.3, 4.3]) { mesh(cyl(0.7, 0.7, 0.07, 40), clay('#ffffff', 0.3), [x, 1.05, -3.8], g); mesh(cyl(0.06, 0.06, 1.05), clay('#ffd23f', 0.3), [x, 0.52, -3.8], g); plant(g, [x, 1.08, -3.8], 0.55); }
  for (let i = 0; i < 5; i++) { const x = -4 + i * 2; mesh(cyl(0.012, 0.012, 1.4), clay('#222', 0.5), [x, 6.2, -3], g); mesh(sph(0.2), glow(['#ffd36b', '#ff7ab8', '#6fe0ff'][i % 3], 2.2), [x, 5.4, -3], g); }
  plant(g, [-6.1, 0, -5], 1.3); plant(g, [6.1, 0, -5], 1.3);
  dirLight(g, '#ffe6f0', 1.6, [3, 9, 7]); const p = new THREE.PointLight('#ffb0d0', 5, 10); p.position.set(0, 4, -1); g.add(p); }

// ================= CAST =================
export const C = {
  hero: makeChar({}),
  girl: makeChar({ skin: '#f1c49c', top: '#ffffff', pants: '#5a3dff', hair: 'bun', hairCol: '#8a4f2b', hood: false, headR: 0.6, eyeCol: '#3a2418', browCol: '#6a3a20' }),
  mom: makeChar({ skin: '#f0c7a0', top: '#ff4f9a', pants: '#6a5a7a', hair: 'bun', hairCol: '#5a3e30', hood: false, headR: 0.6, browCol: '#4a3020' }),
  teach: makeChar({ skin: '#e9b48a', top: '#7a4e34', pants: '#4a4a5a', shoe: '#3a2a22', glasses: true, stache: true, bald: true, hood: false, headR: 0.62 }),
  friend: makeChar({ skin: '#a8724c', top: '#12d67a', pants: '#2e3448', hair: 'spiky', hairCol: '#1e1a22', headR: 0.6 }),
  dad: makeChar({ skin: '#e8b890', top: '#2f7dff', pants: '#5a4a3a', shoe: '#3a2a22', hair: 'spiky', hairCol: '#3a2a20', stache: true, stacheCol: '#4a3226', hood: false, headR: 0.63, browCol: '#3a2a20' }),
  quiet: makeChar({ skin: '#f2d6bc', top: '#00b8ff', pants: '#2e3448', glasses: true, hair: 'spiky', hairCol: '#2a1e18', headR: 0.6 }),
  sis: makeChar({ skin: '#f3efe9', top: '#b03dff', pants: '#ff5ac8', hair: 'bun', hairCol: '#3a2030', headR: 0.61, eyeCol: '#2b1d18', browCol: '#3a2030' }),
  heroP: makeChar({ top: '#b03dff' }),
  bully: makeChar({ skin: '#f0c8a8', top: '#ff3344', pants: '#2e3448', hair: 'spiky', hairCol: '#ffb300', headR: 0.64, browCol: '#a86a10' }),
  mail: makeChar({ skin: '#e8b890', top: '#2f6dff', pants: '#25346a', shoe: '#222', hood: false, headR: 0.61, stache: true, stacheCol: '#5a3a20' }),
  date: makeChar({ skin: '#f1c49c', top: '#ff3d7f', pants: '#5a3dff', hair: 'bun', hairCol: '#a8431f', hood: false, headR: 0.6, eyeCol: '#1f3a2a', browCol: '#7a3018' }),
  boss: makeChar({ skin: '#f2d2b8', top: '#4a5068', pants: '#3a3e50', shoe: '#222', glasses: true, bald: true, hood: false, headR: 0.63 }),
};
// tie for boss, apron for mom
mesh(rbox(0.12, 0.5, 0.04, 0.02), clay('#c43a3a', 0.5), [0, 1.42, 0.31], C.boss.body);
mesh(rbox(0.5, 0.62, 0.04, 0.05), clay('#fff6e8', 0.8), [0, 1.2, 0.3], C.mom.body);
// mailman cap + bag
{ const m = C.mail; mesh(new THREE.SphereGeometry(0.64, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.4), clay('#2f6dff', 0.5), [0, 0.05, 0], m.head); mesh(cyl(0.42, 0.42, 0.04, 40), clay('#16307a', 0.4), [0, 0.27, 0.36], m.head, [1, 1, 0.8], [0.2, 0, 0]); mesh(sph(0.07), glow('#ffd23f', 1.5), [0, 0.42, 0.52], m.head);
  mesh(rbox(0.6, 0.5, 0.22, 0.08), clay('#c98d5a', 0.6), [0.42, 0.95, 0.2], m.body); }
// backpack for hero (toggle)
export const PACK = new THREE.Group(); C.hero.body.add(PACK); mesh(rbox(0.6, 0.75, 0.3, 0.12), clay('#00c2ff', 0.5), [0, 1.35, -0.42], PACK); mesh(rbox(0.42, 0.3, 0.12, 0.06), clay('#ffd23f', 0.5), [0, 1.2, -0.6], PACK); PACK.visible = false;
// hand props
function prop(hand, build) { const o = new THREE.Group(); hand.add(o); build(o); o.visible = false; return o; }
const phone = broken => o => { mesh(rbox(0.22, 0.4, 0.035, 0.03), clay('#22263a', 0.3), [0, -0.12, 0.08], o); mesh(rbox(0.19, 0.35, 0.01, 0.01), glow(broken ? '#ff4a5a' : '#7ad0ff', 1.1), [0, -0.12, 0.102], o); if (broken) for (const [x, r] of [[0, 0.5], [0.03, -0.6], [-0.03, 1.2]]) mesh(rbox(0.012, 0.28, 0.006, 0.002), clay('#101020', 0.5), [x, -0.12, 0.112], o, [1, 1, 1], [0, 0, r]); };
const cookie = o => { mesh(cyl(0.19, 0.19, 0.06, 32), clay('#d98a3a', 0.6), [0, -0.08, 0.1], o, [1, 1, 1], [Math.PI / 2, 0, 0]); for (const [x, y] of [[0.06, 0.05], [-0.07, 0.02], [0.02, -0.08], [-0.03, 0.1]]) mesh(sph(0.03, 12, 8), clay('#4a2416', 0.4), [x, -0.08 + y, 0.135], o); };
export const PROPS = { sisPhone: prop(C.sis.armR.hand, phone(false)), brokenPhone: prop(C.hero.armR.hand, o => { const q = new THREE.Group(); q.rotation.x = 2.15; q.position.set(0, -0.06, 0.1); q.scale.setScalar(1.45); o.add(q); phone(true)(q); q.children.forEach(m => m.position.y += 0.24); }), cookie: prop(C.hero.armR.hand, o => { const q = new THREE.Group(); q.rotation.x = 2.5; q.position.set(0, -0.05, 0.02); q.scale.setScalar(1.25); o.add(q); cookie(q); q.children.forEach(m => m.position.y += 0.16); }) };
// ---- dog
function makeDog() {
  const fur = '#ffab3d', light = '#fff0d8', dark = '#c8641c'; const root = new THREE.Group(); scene.add(root); const body = new THREE.Group(); root.add(body);
  const trunk = new THREE.Group(); trunk.position.set(0, 0.62, 0); body.add(trunk);
  mesh(cap(0.3, 0.55), clay(fur, 0.7), [0, 0, 0], trunk, [1, 1, 1], [Math.PI / 2, 0, 0]); mesh(sph(0.25), clay(light, 0.7), [0, -0.06, 0.42], trunk, [0.9, 0.95, 0.8]);
  const legs = []; for (const [x, z] of [[-0.17, 0.32], [0.17, 0.32], [-0.17, -0.32], [0.17, -0.32]]) { const h = new THREE.Group(); h.position.set(x, -0.12, z); trunk.add(h); mesh(cap(0.095, 0.26), clay(fur, 0.7), [0, -0.2, 0], h); mesh(sph(0.12), clay(light, 0.6), [0, -0.41, 0.05], h, [0.95, 0.65, 1.25]); legs.push(h); }
  const tail = new THREE.Group(); tail.position.set(0, 0.16, -0.52); trunk.add(tail); mesh(cap(0.075, 0.38), clay(fur, 0.7), [0, 0.22, 0], tail); mesh(sph(0.095), clay(light, 0.7), [0, 0.46, 0], tail);
  const neck = new THREE.Group(); neck.position.set(0, 0.22, 0.42); trunk.add(neck); mesh(new THREE.TorusGeometry(0.225, 0.05, 12, 36), clay('#ff2b5e', 0.4), [0, 0.08, 0.02], neck, [1, 1, 1], [Math.PI / 2.4, 0, 0]); mesh(sph(0.07), clay('#ffd23f', 0.2, { metalness: 0.7 }), [0, -0.02, 0.27], neck);
  const head = new THREE.Group(); head.position.set(0, 0.46, 0.12); neck.add(head);
  mesh(sph(0.42, 48, 36), clay(fur, 0.65), [0, 0, 0], head, [1, 0.95, 0.92]); mesh(sph(0.22, 32, 24), clay(light, 0.6), [0, -0.12, 0.36], head, [1.05, 0.78, 0.9]); mesh(sph(0.08, 20, 16), clay('#201418', 0.2), [0, -0.02, 0.56], head, [1.25, 0.85, 0.8]); mesh(sph(0.13, 20, 16), clay(light, 0.6), [0, 0.24, 0.3], head, [0.6, 1.2, 0.5]);
  const em = new THREE.MeshPhysicalMaterial({ color: '#1d1210', roughness: 0.12, clearcoat: 1 }); const eyes = [];
  for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(0.17 * s, 0.07, 0.35); head.add(e); mesh(sph(0.085, 24, 18), em, [0, 0, 0], e, [0.85, 1.15, 0.5]); mesh(sph(0.027, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff' }), [0.025, 0.04, 0.04], e); eyes.push(e); }
  const brows = []; for (const s of [-1, 1]) { const b = mesh(cap(0.02, 0.09), clay(dark, 0.7), [0.17 * s, 0.22, 0.35], head, [1, 1, 1], [0, 0, Math.PI / 2]); brows.push(b); }
  const ears = []; for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(0.34 * s, 0.22, -0.02); head.add(e); mesh(sph(0.17, 24, 18), clay(dark, 0.7), [0.06 * s, -0.2, 0], e, [0.5, 1.45, 0.85]); ears.push(e); }
  const jaw = new THREE.Group(); jaw.position.set(0, -0.22, 0.34); head.add(jaw); mesh(sph(0.12, 20, 14), clay('#7a1f2a', 0.5), [0, -0.02, 0.04], jaw, [1, 0.6, 0.9]); const tongue = mesh(sph(0.085, 18, 12), clay('#ff6a8a', 0.4), [0, -0.09, 0.14], jaw, [0.8, 1.2, 0.4]);
  const sock = new THREE.Group(); sock.position.set(0, -0.26, 0.5); head.add(sock); mesh(cap(0.085, 0.3), clay('#00e0ff', 0.6), [0, -0.16, 0], sock); mesh(cap(0.085, 0.14), clay('#00e0ff', 0.6), [0.1, -0.35, 0], sock, [1, 1, 1], [0, 0, Math.PI / 2]); for (const y of [-0.02, -0.12]) mesh(cyl(0.094, 0.094, 0.05), clay('#ff2bd6', 0.5), [0, y, 0], sock); mesh(cap(0.06, 0.28), clay('#00e0ff', 0.6), [0, 0.02, 0.0], sock, [1, 1, 1], [0, 0, Math.PI / 2]);
  return { root, body, trunk, legs, tail, neck, head, eyes, brows, ears, jaw, tongue, sock };
}
export const DOG = makeDog();
// mode: stand | sit | run | lie | bark ; mood: happy | sad | angry
export function dog(x, z, ry, t, { mode = 'stand', mood = 'happy', sock = false, tilt = 0, up = 0, wag = null } = {}) {
  const d = DOG; d.root.visible = true; d.root.position.set(x, 0, z); d.root.rotation.set(0, ry, 0); d.trunk.position.y = 0.62; d.trunk.rotation.set(0, 0, 0); d.neck.rotation.set(0, 0, 0); d.head.rotation.set(0, 0, tilt); d.legs.forEach(l => { l.rotation.set(0, 0, 0); l.position.y = -0.12; }); d.sock.visible = sock;
  const w = wag ?? (mood === 'happy' ? 1 : mood === 'angry' ? 0.25 : 0.06); d.tail.rotation.set(mood === 'sad' ? -1.9 : -0.5, 0, Math.sin(t * 16) * 0.7 * w);
  if (mode === 'sit') { d.trunk.rotation.x = -0.6; d.trunk.position.y = 0.56; d.neck.rotation.x = 0.6; d.legs[0].rotation.x = d.legs[1].rotation.x = 0.6; d.legs[0].position.y = d.legs[1].position.y = -0.2; d.legs[2].rotation.x = d.legs[3].rotation.x = -0.75; d.tail.rotation.x -= 0.5; }
  if (mode === 'lie') { d.trunk.position.y = 0.31; d.legs[0].rotation.x = d.legs[1].rotation.x = -1.45; d.legs[2].rotation.x = d.legs[3].rotation.x = -1.3; d.neck.position.y = 0.1; d.neck.rotation.x = 0.1; } else d.neck.position.y = 0.22;
  if (mode === 'run') { const s = Math.sin(t * 17); d.legs[0].rotation.x = s * 0.95; d.legs[1].rotation.x = s * 0.8; d.legs[2].rotation.x = -s * 0.95; d.legs[3].rotation.x = -s * 0.8; d.trunk.position.y = 0.66 + Math.abs(Math.cos(t * 17)) * 0.12; d.trunk.rotation.x = s * 0.1; }
  if (mode === 'bark') { const b = Math.max(0, Math.sin(t * 15)); d.trunk.position.y = 0.62 + b * 0.1; d.head.rotation.x = -0.25 * b; d.trunk.rotation.x = -0.12 * b; }
  d.trunk.position.y += up; const b = mode === 'bark' ? Math.max(0, Math.sin(t * 15)) : mood === 'happy' && !sock ? 0.55 : 0; d.jaw.visible = b > 0.1; d.jaw.scale.set(1, 0.5 + b, 1); d.tongue.visible = mood === 'happy';
  const bl = (t + 1.1) % 2.9 < 0.12; d.eyes.forEach(e => e.scale.y = bl ? 0.1 : mood === 'sad' ? 0.85 : 1); const r = mood === 'sad' ? 0.4 : mood === 'angry' ? -0.5 : 0.1; d.brows[0].rotation.z = Math.PI / 2 + r; d.brows[1].rotation.z = Math.PI / 2 - r;
  d.ears.forEach((e, i) => { e.rotation.z = (i ? 1 : -1) * (mood === 'sad' ? 0.02 : 0.3 + (mode === 'run' ? Math.abs(Math.sin(t * 17)) * 0.6 : 0)); });
  return d;
}
export const floorSit = ch => { sit(ch); ch.root.position.y = -0.5; ch.legs.forEach((l, i) => { l.knee.rotation.x = 0.1; l.hip.rotation.y = i ? 0.25 : -0.25; }); };
export const ALL = Object.values(C);

// ================= UI helpers =================
const v3 = new THREE.Vector3();
export function screenOf(ch, dy = 0.85) { ch.head.getWorldPosition(v3); v3.y += dy; v3.project(cam); return [Math.min(1700, Math.max(220, (v3.x * 0.5 + 0.5) * 1920)), Math.min(900, Math.max(95, (-v3.y * 0.5 + 0.5) * 1080)), v3.z]; }
export function hpBar(ch, val, { label = 'HP', col, dy = 0.95, w = 330, flash = false } = {}) {
  let [x, y, z] = screenOf(ch, dy); if (z > 1) return ''; x = Math.min(1890 - w / 2, Math.max(30 + w / 2, x));
  const c = col || (val > 50 ? '#55e07a' : val > 20 ? '#ffc43d' : '#ff4a5a');
  return `<div class="hp" style="left:${x}px;top:${y}px;width:${w}px;${flash ? 'animation:none;box-shadow:0 0 30px #ff4a5a' : ''}"><span class="hl">${label}</span><div class="hb"><i style="width:${Math.max(0, Math.min(100, val))}%;background:${c}"></i></div><span class="hv">${Math.round(val)}%</span></div>`;
}
export function heartMeter(ch, val, dy = 0.95) { let [x, y, z] = screenOf(ch, dy); if (z > 1) return ''; x = Math.min(1640, x); return `<div class="hp love" style="left:${x}px;top:${y}px;width:340px"><span class="hl">♥</span><div class="hb"><i style="width:${Math.max(0, Math.min(100, val))}%;background:linear-gradient(90deg,#ff7aa8,#ff3d7f)"></i></div><span class="hv">${Math.round(val)}%</span></div>`; }
export function floater(ch, txt, p, col, dy = 0.4, dx = 120) { const [x, y] = screenOf(ch, dy); return `<div class="dmg" style="left:${Math.min(1700, x + dx)}px;top:${y - p * 90}px;color:${col};opacity:${p < 0.85 ? 1 : (1 - p) / 0.15}">${txt}</div>`; }
export const pop = (txt, p, bg, top = 150) => `<div class="pop" style="top:${top}px;background:${bg};opacity:${Math.min(1, p * 2)};transform:translate(-50%,${(1 - ease(p)) * 30}px) scale(${0.7 + ease(p) * 0.3})">${txt}</div>`;
export const toast = (icon, txt, p, col = '#7fb2ff') => `<div class="toast" style="opacity:${p};transform:translateY(${(1 - p) * -30}px)"><span class="ic" style="background:${col}">${icon}</span>${txt}</div>`;
export const trophy = (title, sub, p, rare = false) => `<div class="trophy ${rare ? 'rare' : ''}" style="opacity:${Math.min(1, p * 2)};transform:translate(-50%,${(1 - ease(p)) * 60}px)"><div class="cup">🏆</div><div><div class="tt">ACHIEVEMENT UNLOCKED</div><div class="tn">${title}</div><div class="ts">${sub}</div></div></div>`;
export const loading = (p, k, tip = 'TIP: Rest restores HP.') => `<div class="load" style="opacity:${p}"><div class="lt">LOADING<span>${'.'.repeat(1 + Math.floor(k * 8) % 3)}</span></div><div class="bar"><i style="width:${Math.min(100, k * 100)}%"></i></div><div class="tip">${tip}</div></div>`;
export const menu = (opts, sel, p, title) => `<div class="menu" style="opacity:${p};transform:translate(-50%,-50%) scale(${0.85 + ease(p) * 0.15})"><div class="mt">${title}</div>${opts.map((o, i) => `<div class="mo ${sel === i ? 'sel' : ''}" style="${o[1] ? 'color:' + o[1] : ''}">${sel === i ? '▶ ' : ''}${o[0]}</div>`).join('')}</div>`;
export const banner = (txt, p, col = '#ff4a5a') => `<div class="banner" style="opacity:${p};border-color:${col};color:${col}">${txt}</div>`;
export const counter = (label, val, p) => `<div class="attempt" style="opacity:${p}">${label} <b>${val}</b></div>`;
export const glitch = () => `<div class="glitch"></div>`;
export const thought = (ch, icon, p) => { const [x, y] = screenOf(ch, 0.7); return `<div class="thought" style="left:${x + 90}px;top:${y - 40}px;opacity:${p};transform:scale(${0.5 + ease(p) * 0.5})">${icon}</div>`; };

export function hideAll() { decoReset(); DOG.root.visible = false; PACK.visible = false; for (const k in PROPS) PROPS[k].visible = false;  for (const k in SETS) SETS[k].visible = false; ALL.forEach(c => { c.root.visible = false; c.root.scale.setScalar(1); resetRig(c); c.root.rotation.set(0, 0, 0); }); }
export function only(name) { for (const k in SETS) SETS[k].visible = k === name; }
export function place(ch, x, z, ry = 0, { seated = false } = {}) { ch.root.visible = true; ch.root.position.set(x, 0, z); ch.root.rotation.y = ry; if (seated) sit(ch); }
// quest log panel: items [[icon, text, state('', 'on', 'done')]]
export const questLog = (items, p, { title = 'QUEST LOG', side = 'left', top = 300 } = {}) => `<div style="position:absolute;${side}:80px;top:${top}px;width:640px;padding:24px 28px;border-radius:24px;background:linear-gradient(160deg,rgba(30,14,80,.93),rgba(90,20,120,.9));border:4px solid #ffd23f;box-shadow:0 0 50px rgba(255,210,63,.45);color:#fff;opacity:${p};transform:translateX(${(1 - ease(p)) * (side === 'left' ? -60 : 60)}px)"><div style="font:900 40px 'Fira Sans';letter-spacing:5px;color:#ffd23f;margin-bottom:12px">📜 ${title}</div>${items.map(([ic, tx, st]) => `<div style="display:flex;align-items:center;gap:16px;font:800 40px 'Fira Sans';padding:11px 16px;margin:8px 0;border-radius:14px;white-space:nowrap;background:${st === 'on' ? 'rgba(255,210,63,.28)' : 'rgba(255,255,255,.09)'};${st === 'on' ? 'box-shadow:0 0 0 3px #ffd23f' : ''}"><span>${ic}</span><span>${tx}</span><span style="margin-left:auto;color:#55ffa0">${st === 'done' ? '✔' : ''}</span></div>`).join('')}</div>`;
// dialogue options: opts [[text, tag, tagColor]], sel index
export const options = (opts, sel, p, { side = 'right', top = 330, w = 700 } = {}) => `<div style="position:absolute;${side}:80px;top:${top}px;width:${w}px;opacity:${p};transform:translateX(${(1 - ease(p)) * (side === 'left' ? -60 : 60)}px)">${opts.map(([tx, tag, col], i) => `<div style="display:flex;align-items:center;gap:18px;height:88px;margin:16px 0;padding:0 22px;border-radius:44px;color:#fff;font:800 40px 'Poppins';white-space:nowrap;background:${sel === i ? 'linear-gradient(90deg,#ff2b8a,#ff8a3d)' : 'linear-gradient(90deg,rgba(40,14,90,.93),rgba(90,30,140,.9))'};border:4px solid ${sel === i ? '#fff' : '#b98aff'};${sel === i ? 'box-shadow:0 0 50px rgba(255,60,150,.8);transform:scale(1.05)' : ''}"><span style="width:50px;height:50px;flex:none;border-radius:50%;background:#fff;color:#5a1fb8;display:flex;align-items:center;justify-content:center;font-size:30px">${'ABCD'[i]}</span>${tx}${tag ? `<span style="margin-left:auto;font-size:30px;padding:2px 16px;border-radius:20px;background:${col};color:#180a30">${tag}</span>` : ''}</div>`).join('')}</div>`;
export { composer, cam, scene };

// ================= added 2026-12-16: Christmas, night, party, gifts =================
export function giftBox(g, p, s = [0.6, 0.5, 0.6], c1 = '#ff2b5e', c2 = '#ffe14a', ry = 0) {
  const o = new THREE.Group(); o.position.set(p[0], p[1] + s[1] / 2, p[2]); o.rotation.y = ry; g.add(o);
  mesh(rbox(s[0], s[1], s[2], 0.04), clay(c1, 0.4), [0, 0, 0], o); mesh(rbox(s[0] * 1.02, s[1] * 1.02, s[2] * 0.2, 0.02), clay(c2, 0.35), [0, 0, 0], o); mesh(rbox(s[0] * 0.2, s[1] * 1.02, s[2] * 1.02, 0.02), clay(c2, 0.35), [0, 0, 0], o);
  for (const k of [-1, 1]) mesh(new THREE.TorusGeometry(s[0] * 0.15, s[0] * 0.045, 10, 24), clay(c2, 0.35), [k * s[0] * 0.14, s[1] / 2 + s[0] * 0.1, 0], o, [1, 0.8, 1], [0, 0, k * 0.5]); mesh(sph(s[0] * 0.07, 14, 10), clay(c2, 0.35), [0, s[1] / 2 + s[0] * 0.05, 0], o);
  return o;
}
const GC = [['#ff2b5e', '#ffe14a'], ['#00c2ff', '#ffffff'], ['#9d3cff', '#4bffb0'], ['#14c96b', '#ff4f9a'], ['#ff8a1f', '#7df0ff']];
export const XMAS = new THREE.Group(); SETS.HOME.add(XMAS); XMAS.visible = false;
{ const T = new THREE.Group(); T.position.set(-0.15, 0, -4.35); XMAS.add(T);
  mesh(cyl(0.16, 0.2, 0.6), clay('#7a4a2a', 0.8), [0, 0.3, 0], T);
  [[1.25, 1.5, 1.1], [1.0, 1.35, 1.95], [0.74, 1.15, 2.75], [0.46, 0.9, 3.45]].forEach(([r, h, y], i) => mesh(new THREE.ConeGeometry(r, h, 40), clay(i % 2 ? '#12b76a' : '#0c9a58', 0.75), [0, y, 0], T));
  mesh(new THREE.OctahedronGeometry(0.24), glow('#ffe14a', 4), [0, 4.1, 0], T);
  for (let i = 0; i < 34; i++) { const k = i / 34, a = i * 1.15, r = lerp(1.12, 0.3, k), y = lerp(0.75, 3.65, k); mesh(sph(i % 3 ? 0.05 : 0.1, 14, 10), glow(['#ff2bd6', '#00f0ff', '#ffe14a', '#ff5a3d'][i % 4], i % 3 ? 5 : 1.1), [Math.cos(a) * r, y, Math.sin(a) * r], T); }
  [[-1.1, -3.7, 0.7, 0], [0.75, -3.45, 0.6, 1], [0.0, -3.1, 0.5, 2], [-0.55, -3.2, 0.42, 3]].forEach(([x, z, s, c], i) => giftBox(XMAS, [x, 0, z], [s, s * 0.85, s], ...GC[c], i * 0.5)); }
// extra gift pile for the wrapping scene
export const PILE = new THREE.Group(); SETS.HOME.add(PILE); PILE.visible = false;
[[-1.5, 0, -1.6, 0.8, 1], [-1.45, 0.7, -1.6, 0.6, 0], [-1.5, 1.22, -1.6, 0.45, 3], [-2.2, 0, -0.9, 0.6, 4], [1.9, 0, -1.5, 0.85, 2], [1.95, 0.74, -1.5, 0.62, 4], [1.9, 1.28, -1.5, 0.45, 1], [2.55, 0, -0.7, 0.6, 0], [1.4, 0, -0.45, 0.42, 3], [-1.25, 0, -0.35, 0.42, 2]].forEach(([x, y, z, s, c], i) => giftBox(PILE, [x, y, z], [s, s * 0.85, s], ...GC[c], i * 0.37));
// carried gifts / hats
const carried = (ch, c) => { const o = giftBox(ch.body, [0, 1.08, 0.64], [0.74, 0.52, 0.5], ...GC[c]); o.visible = false; return o; };
export const GIFT = { mom: carried(C.mom, 0), dad: carried(C.dad, 1), hero: carried(C.hero, 2), sis: carried(C.sis, 3) };
export const carry = (ch, g) => { g.visible = true; ch.armL.sh.rotation.set(-0.75, 0, 0.02); ch.armR.sh.rotation.set(-0.75, 0, -0.02); ch.armL.el.rotation.set(-0.75, 0, 0.25); ch.armR.el.rotation.set(-0.75, 0, -0.25); };
const santa = ch => { const o = new THREE.Group(); ch.head.add(o); o.position.y = 0.06; mesh(new THREE.TorusGeometry(0.53, 0.095, 14, 44), clay('#ffffff', 0.9), [0, 0.32, 0], o, [1, 1, 1], [Math.PI / 2, 0, 0]); mesh(new THREE.ConeGeometry(0.52, 0.85, 36), clay('#ff1f3d', 0.7), [0.08, 0.76, 0], o, [1, 1, 1], [0, 0, -0.2]); mesh(sph(0.14), clay('#ffffff', 0.9), [0.2, 1.2, 0], o); o.visible = false; return o; };
const partyHat = (ch, c) => { const o = new THREE.Group(); ch.head.add(o); mesh(new THREE.ConeGeometry(0.28, 0.62, 32), clay(c, 0.4), [0, 0.88, 0.02], o); mesh(sph(0.1), glow('#ffe14a', 1.6), [0, 1.2, 0.02], o); o.visible = false; return o; };
export const HATS = { dad: santa(C.dad), mom: santa(C.mom), friend: partyHat(C.friend, '#ff2bd6'), bully: partyHat(C.bully, '#00d0ff'), sis: partyHat(C.sis, '#ffd400'), date: partyHat(C.date, '#14d67a') };
export const SHADE = new THREE.Group(); C.dad.head.add(SHADE); SHADE.visible = false;
{ const m = new THREE.MeshStandardMaterial({ color: '#ffd98a', emissive: '#ffb03a', emissiveIntensity: 0.9, side: THREE.DoubleSide, roughness: 0.6 }); mesh(new THREE.CylinderGeometry(0.5, 0.86, 0.8, 48, 1, true), m, [0, 0.62, 0], SHADE); for (const [r, y] of [[0.86, 0.22], [0.5, 1.02]]) mesh(new THREE.TorusGeometry(r, 0.035, 10, 48), clay('#ff2bd6', 0.4), [0, y, 0], SHADE, [1, 1, 1], [Math.PI / 2, 0, 0]); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; mesh(sph(0.04, 10, 8), glow('#ff7ad5', 1.5), [Math.cos(a) * 0.87, 0.14, Math.sin(a) * 0.87], SHADE); } }
const shadeL = new THREE.PointLight('#ffc860', 8, 6, 1.6); shadeL.position.set(0, 0.5, 0.9); SHADE.add(shadeL);
// cups
export const CUP = { quiet: prop(C.quiet.armR.hand, o => { mesh(cyl(0.12, 0.1, 0.24), clay('#ff5ad0', 0.35), [0, -0.02, 0.12], o, [1, 1, 1], [1.5, 0, 0]); }) };
// blanket for the kid in bed
export const BLANKET = { lie: new THREE.Group(), sit: new THREE.Group() };
for (const k in BLANKET) { SETS.BED.add(BLANKET[k]); BLANKET[k].visible = false; }
mesh(rbox(1.8, 0.85, 1.7, 0.34), clay('#00b8ff', 0.85), [3.8, 1.3, -3.94], BLANKET.lie); mesh(rbox(1.72, 0.2, 0.3, 0.1), clay('#ffffff', 0.85), [3.8, 1.66, -4.72], BLANKET.lie);
mesh(rbox(1.9, 0.55, 1.35, 0.25), clay('#00b8ff', 0.85), [3.8, 1.25, -3.95], BLANKET.sit); mesh(rbox(1.92, 0.16, 0.28, 0.08), clay('#ffffff', 0.85), [3.8, 1.5, -4.5], BLANKET.sit);
// glowing floor tiles for the stealth mission
export const TILES = new THREE.Group(); SETS.HOME.add(TILES); TILES.visible = false; const tiles = [];
for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const bad = (i * 2 + j) % 3 === 0; const t = mesh(rbox(0.92, 0.03, 0.92, 0.015), glow(bad ? '#ff1f4a' : '#12e08a', 0.7), [-2.8 + i * 1.0, 0.02, -2.2 + j * 1.0], TILES); t.castShadow = false; tiles.push(t); }
// party decoration
export const PARTY = new THREE.Group(); SETS.HOME.add(PARTY); PARTY.visible = false;
const ball = new THREE.Group(); ball.position.set(0.4, 5.0, -2.2); PARTY.add(ball);
mesh(sph(0.5, 24, 16), clay('#e8e8ff', 0.1, { metalness: 0.6 }), [0, 0, 0], ball); for (let i = 0; i < 60; i++) { const y = 1 - 2 * (i + 0.5) / 60, r = Math.sqrt(1 - y * y), a = i * 2.4; mesh(rbox(0.12, 0.12, 0.03, 0.01), glow(['#ff2bd6', '#00f0ff', '#ffe14a', '#ffffff'][i % 4], 1.6), [Math.cos(a) * r * 0.5, y * 0.5, Math.sin(a) * r * 0.5], ball).lookAt(ball.getWorldPosition(new THREE.Vector3())); }
mesh(cyl(0.015, 0.015, 1.6), clay('#222', 0.5), [0.4, 6.2, -2.2], PARTY);
const loons = []; [[-5.6, 3.9, '#ff2b5e'], [-5.0, 4.5, '#00c2ff'], [-4.5, 3.8, '#ffe14a'], [5.2, 4.2, '#9d3cff'], [4.6, 4.8, '#14d67a'], [5.8, 4.8, '#ff7a1f'], [0.9, 4.6, '#ff4fb8'], [-0.6, 4.3, '#00e0c0']].forEach(([x, y, c]) => { const b = new THREE.Group(); b.position.set(x, y, -4.9); PARTY.add(b); mesh(sph(0.42), clay(c, 0.2), [0, 0, 0], b, [1, 1.2, 1]); mesh(cyl(0.008, 0.008, 1.8), clay('#ffffff', 0.6), [0, -1.4, 0], b); loons.push(b); });
for (let i = 0; i < 15; i++) mesh(new THREE.ConeGeometry(0.2, 0.42, 3), clay(['#ff2b5e', '#ffe14a', '#00c2ff', '#14d67a'][i % 4], 0.5), [-6 + i * 0.85, 5.75 - Math.sin(i / 14 * Math.PI) * 0.4, -5.6], PARTY, [1, 1, 0.2], [Math.PI, 0, 0]);
const pl = ['#ff2bd6', '#00d0ff', '#ffd400'].map(c => { const l = new THREE.PointLight(c, 11, 10, 1.5); PARTY.add(l); return l; });
export function party(t) { PARTY.visible = true; ball.rotation.y = t * 1.2; loons.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.3 + i) * 0.08; }); pl.forEach((l, i) => l.position.set(Math.sin(t * 1.6 + i * 2.1) * 4, 3.6, -1.5 + Math.cos(t * 1.3 + i * 2.1) * 2)); for (const k of ['friend', 'bully', 'sis', 'date']) HATS[k].visible = true; night(0.6); }
export function dance(ch, t, ph = 0) { const s = Math.sin(t * 8 + ph); ch.root.position.y = Math.abs(s) * 0.1; ch.body.rotation.z = s * 0.1; ch.armL.sh.rotation.set(0, 0, -2.3 + s * 0.3); ch.armR.sh.rotation.set(0, 0, 2.3 + s * 0.3); ch.armL.el.rotation.set(0, 0, -0.5 - s * 0.3); ch.armR.el.rotation.set(0, 0, 0.5 - s * 0.3); ch.head.rotation.z = -s * 0.1; }
// night mood: k 1 = normal, lower = darker and bluer (reset every frame in hideAll)
const suns = []; for (const n in SETS) SETS[n].children.forEach(l => { if (l.isDirectionalLight && n !== 'PARK') suns.push([l, l.intensity, l.color.clone()]); });
export function night(k = 0.45) { const b = new THREE.Color('#8f9dff'); suns.forEach(([l, i, c]) => { l.intensity = i * k; l.color.copy(c).lerp(b, 1 - k); }); hemi.intensity = 0.9 * k; scene.environmentIntensity = 0.5 * (0.35 + 0.65 * k); }
export function decoReset() { KITT.visible = true; suns.forEach(([l, i, c]) => { l.intensity = i; l.color.copy(c); }); hemi.intensity = 0.9; scene.environmentIntensity = 0.5; for (const o of [SHADES, TUTU, PIZZA, SOCKS, CONSOLE, BAGS, BOOTS, CASE, WAL.root, FPHONE, FEAST, POT, PAPER, XMAS, PILE, TILES, PARTY, SHADE, BLANKET.lie, BLANKET.sit, CUP.quiet, ...Object.values(GIFT), ...Object.values(HATS)]) o.visible = false; }
// fixed screen meter (not attached to a head)
export const meter = (label, val, col, { left = 960, top = 90, w = 760, flash = false, unit = '%' } = {}) => `<div class="hp" style="left:${left}px;top:${top}px;width:${w}px;${flash ? 'box-shadow:0 0 50px ' + col + ';border-color:' + col : ''}"><span class="hl" style="white-space:nowrap">${label}</span><div class="hb"><i style="width:${Math.max(0, Math.min(100, val))}%;background:${col}"></i></div><span class="hv">${Math.round(val)}${unit}</span></div>`;
export const chip = (txt, { left = 70, top = 60, col = '#ffd23f', right = null } = {}) => `<div style="position:absolute;${right !== null ? 'right:' + right + 'px' : 'left:' + left + 'px'};top:${top}px;padding:12px 30px;border-radius:18px;background:rgba(20,10,60,.88);border:4px solid ${col};color:#fff;font:900 46px 'Fira Sans';white-space:nowrap;box-shadow:0 0 34px ${col}66">${txt}</div>`;
export const bubble = (txt, left, top, p = 1) => `<div style="position:absolute;left:${left}px;top:${top}px;padding:16px 32px;border-radius:36px 36px 36px 6px;background:#fff;color:#2a1060;font:800 44px 'Poppins';white-space:nowrap;box-shadow:0 12px 34px rgba(0,0,0,.35);transform:scale(${0.6 + ease(p) * 0.4});opacity:${Math.min(1, p * 2)}">${txt}</div>`;
// kitchen feast, carried pot, paper list
export const FEAST = new THREE.Group(); SETS.KIT.add(FEAST); FEAST.visible = false;
{ mesh(cyl(0.5, 0.42, 0.07, 40), clay('#ffffff', 0.3), [0, 1.25, -1.25], FEAST); mesh(sph(0.32), clay('#d9822b', 0.35), [0, 1.48, -1.25], FEAST, [1.25, 0.8, 1]); for (const s of [-1, 1]) { mesh(cap(0.085, 0.16), clay('#d9822b', 0.35), [0.36 * s, 1.5, -1.12], FEAST, [1, 1, 1], [0.4, 0, -s * 0.9]); mesh(sph(0.06), clay('#fff6e0', 0.5), [0.5 * s, 1.58, -1.08], FEAST); }
  [[-0.95, '#14c96b'], [0.95, '#ff5a8a'], [-0.62, '#ffe14a'], [0.64, '#9d3cff']].forEach(([x, c], i) => { const z = i < 2 ? -1.35 : -0.85; mesh(cyl(0.22, 0.15, 0.16, 32), clay('#ffffff', 0.3), [x, 1.29, z], FEAST); mesh(sph(0.19), clay(c, 0.5), [x, 1.37, z], FEAST, [1, 0.5, 1]); }); }
export const POT = prop(C.mom.body, o => { mesh(cyl(0.34, 0.3, 0.36, 36), clay('#ff3d3d', 0.3), [0, 1.22, 0.72], o); mesh(cyl(0.36, 0.36, 0.05, 36), clay('#ffd23f', 0.3), [0, 1.42, 0.72], o); mesh(sph(0.06), clay('#222', 0.4), [0, 1.48, 0.72], o); });
export const PAPER = prop(C.hero.body, o => { mesh(rbox(0.62, 0.78, 0.02, 0.01), clay('#fffdf2', 0.8), [0, 1.42, 0.72], o, [1, 1, 1], [-0.5, 0, 0]); for (let i = 0; i < 5; i++) mesh(rbox(0.4, 0.03, 0.01, 0.004), clay('#d8103f', 0.7), [0, 1.62 - i * 0.1, 0.615 + i * 0.054], o, [1, 1, 1], [-0.5, 0, 0]); });

// ================= added 2026-12-17: sunglasses, tutu, pizza, socks, console, bags, boots, suitcase, wallet creature, shop =================
export const SHADES = new THREE.Group(); C.hero.head.add(SHADES); SHADES.visible = false;
{ const m = new THREE.MeshPhysicalMaterial({ color: '#0c0a18', roughness: 0.08, clearcoat: 1, metalness: 0.2 }); for (const s of [-1, 1]) { const l = mesh(rbox(0.4, 0.26, 0.07, 0.1), m, [0.225 * s, 0.03, 0.63], SHADES, [1, 1, 1], [0, s * 0.34, 0]); l.castShadow = false; mesh(rbox(0.46, 0.05, 0.08, 0.02), clay('#00e5ff', 0.3), [0.225 * s, 0.175, 0.63], SHADES, [1, 1, 1], [0, s * 0.34, 0]); mesh(rbox(0.04, 0.05, 0.62, 0.02), clay('#00e5ff', 0.3), [0.6 * s, 0.1, 0.28], SHADES, [1, 1, 1], [0, s * 0.1, 0]); } mesh(rbox(0.14, 0.05, 0.06, 0.02), clay('#00e5ff', 0.3), [0, 0.12, 0.69], SHADES); }
export const shades = (drop = 0, tilt = 0) => { SHADES.visible = true; SHADES.position.set(0, -drop * 0.26, drop * 0.06); SHADES.rotation.set(0, 0, tilt); };
export const cross = ch => { ch.armL.sh.rotation.set(-1.05, 0, 0.0); ch.armR.sh.rotation.set(-0.92, 0, 0.0); ch.armL.el.rotation.set(0, 0, 1.45); ch.armR.el.rotation.set(0, 0, -1.45); };
export const TUTU = new THREE.Group(); C.hero.body.add(TUTU); TUTU.visible = false;
for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry(0.78 - i * 0.1, 0.2, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: ['#ff3db0', '#ff8ad6', '#ffd0f0'][i], side: THREE.DoubleSide, roughness: 0.5 }), [0, 1.0 + i * 0.05, 0], TUTU);
export const PIZZA = prop(C.friend.body, o => { const q = new THREE.Group(); q.position.set(0, 1.12, 0.85); q.rotation.x = 0.72; o.add(q); mesh(rbox(1.0, 0.1, 1.0, 0.03), clay('#f4f0e6', 0.7), [0, 0, 0], q); mesh(cyl(0.43, 0.43, 0.06, 40), clay('#e09a3e', 0.6), [0, 0.07, 0], q); mesh(cyl(0.37, 0.37, 0.03, 40), clay('#ffd23f', 0.4), [0, 0.105, 0], q); for (let i = 0; i < 7; i++) mesh(cyl(0.065, 0.065, 0.03, 20), clay('#e0243a', 0.4), [Math.cos(i * 0.9) * (i ? 0.23 : 0), 0.125, Math.sin(i * 0.9) * (i ? 0.23 : 0)], q); });
export const SOCKS = prop(C.hero.body, o => { for (const s of [-1, 1]) { const q = new THREE.Group(); q.position.set(s * 0.19, 1.5, 0.68); o.add(q); mesh(cap(0.1, 0.34), clay('#ff2b5e', 0.6), [0, -0.05, 0], q); mesh(cap(0.1, 0.16), clay('#14c96b', 0.6), [s * 0.1, -0.28, 0.02], q, [1, 1, 1], [0, 0, Math.PI / 2]); mesh(cyl(0.125, 0.125, 0.1), clay('#ffffff', 0.7), [0, 0.18, 0], q); mesh(cyl(0.108, 0.108, 0.05), clay('#ffe14a', 0.6), [0, 0.02, 0], q); } });
export const CONSOLE = prop(C.hero.body, o => { mesh(rbox(1.0, 0.72, 0.34, 0.06), clay('#1a0f4a', 0.3), [0, 1.3, 0.62], o); mesh(rbox(0.9, 0.14, 0.02, 0.01), glow('#ff2bd6', 1.2), [0, 1.56, 0.8], o); const g = clay('#ffffff', 0.25); mesh(cap(0.11, 0.3), g, [0, 1.27, 0.82], o, [1, 1, 0.6], [0, 0, Math.PI / 2]); for (const s of [-1, 1]) { mesh(cap(0.095, 0.14), g, [s * 0.24, 1.2, 0.82], o, [1, 1, 0.6], [0, 0, s * 0.5]); mesh(cyl(0.05, 0.05, 0.04, 20), glow(s < 0 ? '#00e5ff' : '#ffe14a', 1.4), [s * 0.17, 1.29, 0.9], o, [1, 1, 1], [Math.PI / 2, 0, 0]); } });
export const BAGS = new THREE.Group(); C.mom.body.add(BAGS); BAGS.visible = false;
for (const [s, c, z] of [[-1, '#00c2ff', 0.1], [1, '#ffe14a', 0.1], [-1, '#ff2bd6', 0.42], [1, '#14d67a', 0.42]]) { mesh(rbox(0.46, 0.56, 0.24, 0.03), clay(c, 0.4), [s * 0.86, 0.72, z], BAGS); mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 24), clay('#ffffff', 0.4), [s * 0.86, 1.02, z], BAGS); mesh(rbox(0.26, 0.26, 0.02, 0.01), clay('#ffffff', 0.5), [s * 0.86, 0.72, z + 0.125], BAGS); }
export const BOOTS = new THREE.Group(); scene.add(BOOTS); BOOTS.visible = false;
for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(s * 0.2, 0, 0); BOOTS.add(b); mesh(rbox(0.3, 0.08, 0.62, 0.04), clay('#3a1c10', 0.6), [0, 0.04, 0.08], b); mesh(sph(0.17), clay('#e8861f', 0.4), [0, 0.15, 0.24], b, [0.88, 0.8, 1.1]); mesh(cyl(0.155, 0.15, 0.5), clay('#e8861f', 0.4), [0, 0.36, -0.06], b); mesh(cyl(0.175, 0.175, 0.1), clay('#fff0d8', 0.8), [0, 0.6, -0.06], b); for (let i = 0; i < 3; i++) mesh(rbox(0.2, 0.025, 0.03, 0.01), clay('#ffe14a', 0.4), [0, 0.28 + i * 0.09, 0.1 - i * 0.005], b); }
export const boots = (x, y, z, ry = 0, s = 1) => { BOOTS.visible = true; BOOTS.position.set(x, y, z); BOOTS.rotation.y = ry; BOOTS.scale.setScalar(s); };
export const CASE = new THREE.Group(); scene.add(CASE); CASE.visible = false;
mesh(rbox(0.75, 1.05, 0.4, 0.1), clay('#00c2ff', 0.3), [0, 0.64, 0], CASE); for (const x of [-0.2, 0, 0.2]) mesh(rbox(0.05, 0.9, 0.42, 0.02), clay('#0090d8', 0.4), [x, 0.64, 0], CASE); for (const x of [-0.16, 0.16]) mesh(cyl(0.02, 0.02, 0.5), clay('#ffffff', 0.3), [x, 1.36, 0], CASE); mesh(rbox(0.4, 0.07, 0.07, 0.03), clay('#22263a', 0.4), [0, 1.62, 0], CASE); for (const x of [-0.26, 0.26]) mesh(sph(0.08), clay('#22263a', 0.4), [x, 0.07, 0], CASE); mesh(sph(0.13), glow('#ff2bd6', 0.8), [0.14, 0.85, 0.2], CASE, [1, 1, 0.2]); mesh(sph(0.1), glow('#ffe14a', 0.8), [-0.16, 0.5, 0.2], CASE, [1, 1, 0.2]);
export const suitcase = (x, z, ry = 0) => { CASE.visible = true; CASE.position.set(x, 0, z); CASE.rotation.y = ry; };
export const FPHONE = prop(C.friend.body, o => { const q = new THREE.Group(); q.position.set(0.12, 1.42, 0.72); q.rotation.x = 0.45; o.add(q); mesh(rbox(0.3, 0.54, 0.05, 0.04), clay('#ff2bd6', 0.3), [0, 0, 0], q); mesh(rbox(0.26, 0.48, 0.01, 0.01), glow('#7ad0ff', 1.1), [0, 0, -0.03], q); });
// wallet creature: mood happy | panic | hurt | sad ; bills 0..5
export const WAL = (() => { const root = new THREE.Group(); scene.add(root); root.visible = false; const body = new THREE.Group(); root.add(body);
  mesh(rbox(1.15, 0.82, 0.36, 0.12), clay('#a8531c', 0.45), [0, 0.62, 0], body); mesh(rbox(1.18, 0.16, 0.39, 0.07), clay('#7d3a10', 0.5), [0, 0.93, 0], body); mesh(rbox(0.2, 0.3, 0.44, 0.07), clay('#ffd23f', 0.25), [0.52, 0.66, 0], body);
  const bills = [0, 1, 2, 3, 4].map(i => mesh(rbox(0.62, 0.42, 0.03, 0.02), clay(i % 2 ? '#14d67a' : '#4bffa0', 0.5), [-0.24 + i * 0.11, 1.12 + (i % 2) * 0.07, -0.1 + i * 0.045], body, [1, 1, 1], [0, 0, 0.16 - i * 0.08]));
  const em = new THREE.MeshPhysicalMaterial({ color: '#1d1210', roughness: 0.12, clearcoat: 1 }), eyes = [], brows = []; for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(-0.08 + s * 0.2, 0.68, 0.19); body.add(e); mesh(sph(0.135, 24, 18), clay('#ffffff', 0.3), [0, 0, -0.01], e, [1, 1.15, 0.35]); mesh(sph(0.085, 24, 18), em, [0, 0, 0.03], e, [0.9, 1.15, 0.4]); mesh(sph(0.027, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff' }), [0.025, 0.045, 0.07], e); eyes.push(e); brows.push(mesh(cap(0.025, 0.14), clay('#4a1f08', 0.6), [-0.08 + s * 0.2, 0.87, 0.23], body, [1, 1, 1], [0, 0, Math.PI / 2])); }
  const mouth = mesh(sph(0.085, 20, 14), clay('#5a1220', 0.5), [-0.08, 0.42, 0.185], body, [1, 0.5, 0.3]); const feet = [-1, 1].map(s => mesh(sph(0.15), clay('#ffd23f', 0.4), [s * 0.27, 0.11, 0.08], root, [0.95, 0.7, 1.3])); const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.58, 0.6, 0.05); body.add(a); mesh(cap(0.055, 0.26), clay('#7d3a10', 0.5), [0, -0.18, 0], a); mesh(sph(0.095), clay('#ffd23f', 0.4), [0, -0.36, 0], a); return a; });
  return { root, body, bills, eyes, brows, mouth, feet, arms }; })();
export function wallet(x, z, ry, t, { mood = 'happy', bills = 5, s = 1, y = 0, hit = 0 } = {}) { const w = WAL; w.root.visible = true; w.root.position.set(x + (hit ? Math.sin(t * 60) * 0.08 * hit : 0), y, z); w.root.rotation.set(0, ry, hit * 0.25); w.root.scale.setScalar(s); w.bills.forEach((b, i) => b.visible = i < bills);
  const bad = mood !== 'happy'; w.body.position.y = mood === 'happy' ? Math.abs(Math.sin(t * 6)) * 0.12 : mood === 'panic' ? Math.sin(t * 34) * 0.015 : 0; w.body.scale.set(1 + hit * 0.15, 1 - hit * 0.2, 1); const r = mood === 'happy' ? -0.12 : 0.45; w.brows[0].rotation.z = Math.PI / 2 + r; w.brows[1].rotation.z = Math.PI / 2 - r;
  const bl = (t + 0.7) % 2.7 < 0.12; w.eyes.forEach(e => e.scale.set(1, bl || hit > 0.5 ? 0.12 : mood === 'sad' ? 0.75 : 1.1, 1)); w.mouth.scale.set(mood === 'happy' ? 1.3 : 0.9, mood === 'panic' || hit > 0.2 ? 1.1 : mood === 'happy' ? 0.7 : 0.25, 0.3);
  w.arms.forEach((a, i) => { const q = i ? 1 : -1; a.rotation.z = q * (mood === 'happy' ? 2.2 + Math.sin(t * 8) * 0.4 : mood === 'panic' ? 2.5 + Math.sin(t * 22) * 0.2 : 0.35); }); }
// shoe shop
{ const g = SETS.SHOP = set('SHOP', 360); room(g, '#12a8ff', '#ffc0e0'); neon(g, 14, 12, ['#ffe600', '#ff2bd6', '#9dff3a']);
  for (const y of [1.5, 2.9, 4.3]) { mesh(rbox(10, 0.12, 0.8, 0.03), clay('#ffffff', 0.4), [0, y, -5.4], g); for (let i = 0; i < 9; i++) mesh(rbox(0.82, 0.5 + (i % 3) * 0.12, 0.6, 0.05), clay(['#ff2b5e', '#ffe14a', '#9d3cff', '#14d67a', '#ff8a1f'][(i * 2 + Math.round(y)) % 5], 0.4), [-4.4 + i * 1.1, y + 0.36, -5.4], g); }
  mesh(cyl(0.75, 0.85, 1.0, 48), clay('#7d3cff', 0.3), [1.1, 0.5, -1.8], g); mesh(new THREE.TorusGeometry(0.76, 0.035, 10, 60), glow('#ffe14a', 4), [1.1, 1.0, -1.8], g, [1, 1, 1], [Math.PI / 2, 0, 0]); plant(g, [-5.8, 0, -4.4], 1.2); plant(g, [5.8, 0, -4.4], 1.2); fairy(g, -5, 5, 6.1, -5.7, 22);
  dirLight(g, '#fff0e0', 2.1, [4, 9, 6]); const p = new THREE.PointLight('#ffe0a0', 4, 8); p.position.set(1.1, 3.6, -0.8); g.add(p); }
export const tear = (ch, p, side = 1) => { const [x, y] = screenOf(ch, -0.2); return `<div style="position:absolute;left:${x + side * 70}px;top:${y + p * 110}px;width:26px;height:36px;border-radius:50% 50% 50% 50%/65% 65% 40% 40%;background:radial-gradient(circle at 35% 65%,#fff,#5cc8ff 60%);box-shadow:0 0 14px #7ad8ff;opacity:${p < 0.85 ? 1 : 0}"></div>`; };
