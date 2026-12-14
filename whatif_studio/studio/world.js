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
export const KITX = {};
{ const g = SETS.KIT = set('KIT', 40); room(g, '#22c4b8', '#ffd9a8'); neon(g, 14, 12, ['#ff2bd6', '#ffd400', '#00f0ff']);
  mesh(rbox(8, 1.6, 1.4, 0.06), clay('#ffb347', 0.6), [0, 0.8, -5.1], g); mesh(rbox(8.1, 0.12, 1.5, 0.04), clay('#c9a77d', 0.5), [0, 1.66, -5.05], g);
  for (let i = 0; i < 5; i++) mesh(rbox(1.4, 1.1, 0.05, 0.03), clay(['#ff6b9a', '#ffd23f', '#3ad0ff', '#9d7bff', '#4be38a'][i], 0.5), [-3.1 + i * 1.55, 0.85, -4.37], g);
  mesh(rbox(8, 1.4, 0.9, 0.06), clay('#ff7ab8', 0.6), [0, 4.6, -5.4], g); windowGlow(g, [2.6, 3.1, -5.85], 2.2, 1.6, '#fff8e0');
  mesh(rbox(0.9, 0.6, 0.55, 0.15), clay('#e85b4a', 0.35, { clearcoat: 0.6 }), [-0.6, 2.02, -4.9], g);
  plant(g, [3.3, 1.72, -5.0], 0.7); for (let i = 0; i < 3; i++) mesh(cyl(0.16, 0.13, 0.3), clay(['#f0b35a', '#7cc3a8', '#ef7a5a'][i], 0.6), [1.0 + i * 0.4, 1.87, -5.1], g);
  // dining table
  mesh(rbox(2.6, 0.12, 1.4, 0.05), clay('#c98d5a', 0.55), [0, 1.15, -1.2], g); for (const [a, b] of [[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.55], [1.15, 0.55]]) mesh(cyl(0.06, 0.05, 1.12, 12), clay('#a8703f', 0.6), [a, 0.56, -1.2 + b], g);
  KITX.plate = mesh(cyl(0.3, 0.26, 0.05, 32), clay('#ffffff', 0.3), [0, 1.24, -0.9], g); mesh(sph(0.16, 20, 14), clay('#e9a24a', 0.7), [0, 1.3, -0.9], g, [1.2, 0.5, 1]);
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

// ================= CAST =================
export const C = {
  hero: makeChar({}),
  girl: makeChar({ skin: '#f1c49c', top: '#ffffff', pants: '#5a3dff', hair: 'bun', hairCol: '#8a4f2b', hood: false, headR: 0.6, eyeCol: '#3a2418', browCol: '#6a3a20' }),
  mom: makeChar({ skin: '#f0c7a0', top: '#ff4f9a', pants: '#6a5a7a', hair: 'bun', hairCol: '#5a3e30', hood: false, headR: 0.6, browCol: '#4a3020' }),
  teach: makeChar({ skin: '#e9b48a', top: '#7a4e34', pants: '#4a4a5a', shoe: '#3a2a22', glasses: true, stache: true, bald: true, hood: false, headR: 0.62 }),
  friend: makeChar({ skin: '#a8724c', top: '#12d67a', pants: '#2e3448', hair: 'spiky', hairCol: '#1e1a22', headR: 0.6 }),
  dad: makeChar({ skin: '#e8b890', top: '#2f7dff', pants: '#5a4a3a', shoe: '#3a2a22', hair: 'spiky', hairCol: '#3a2a20', stache: true, stacheCol: '#4a3226', hood: false, headR: 0.63, browCol: '#3a2a20' }),
  quiet: makeChar({ skin: '#f2d6bc', top: '#00b8ff', pants: '#2e3448', glasses: true, hair: 'spiky', hairCol: '#2a1e18', headR: 0.6 }),
  boss: makeChar({ skin: '#f2d2b8', top: '#4a5068', pants: '#3a3e50', shoe: '#222', glasses: true, bald: true, hood: false, headR: 0.63 }),
};
// tie for boss, apron for mom
mesh(rbox(0.12, 0.5, 0.04, 0.02), clay('#c43a3a', 0.5), [0, 1.42, 0.31], C.boss.body);
mesh(rbox(0.5, 0.62, 0.04, 0.05), clay('#fff6e8', 0.8), [0, 1.2, 0.3], C.mom.body);
export const ALL = Object.values(C);

// ================= UI helpers =================
const v3 = new THREE.Vector3();
export function screenOf(ch, dy = 0.85) { ch.head.getWorldPosition(v3); v3.y += dy; v3.project(cam); return [Math.min(1700, Math.max(220, (v3.x * 0.5 + 0.5) * 1920)), Math.min(900, Math.max(95, (-v3.y * 0.5 + 0.5) * 1080)), v3.z]; }
export function hpBar(ch, val, { label = 'HP', col, dy = 0.95, w = 330, flash = false } = {}) {
  const [x, y, z] = screenOf(ch, dy); if (z > 1) return '';
  const c = col || (val > 50 ? '#55e07a' : val > 20 ? '#ffc43d' : '#ff4a5a');
  return `<div class="hp" style="left:${x}px;top:${y}px;width:${w}px;${flash ? 'animation:none;box-shadow:0 0 30px #ff4a5a' : ''}"><span class="hl">${label}</span><div class="hb"><i style="width:${Math.max(0, Math.min(100, val))}%;background:${c}"></i></div><span class="hv">${Math.round(val)}%</span></div>`;
}
export function heartMeter(ch, val, dy = 0.95) { const [x, y, z] = screenOf(ch, dy); if (z > 1) return ''; return `<div class="hp love" style="left:${x}px;top:${y}px;width:340px"><span class="hl">♥</span><div class="hb"><i style="width:${Math.max(0, Math.min(100, val))}%;background:linear-gradient(90deg,#ff7aa8,#ff3d7f)"></i></div><span class="hv">${Math.round(val)}%</span></div>`; }
export function floater(ch, txt, p, col, dy = 0.4) { const [x, y] = screenOf(ch, dy); return `<div class="dmg" style="left:${x + 120}px;top:${y - p * 90}px;color:${col};opacity:${p < 0.85 ? 1 : (1 - p) / 0.15}">${txt}</div>`; }
export const pop = (txt, p, bg, top = 150) => `<div class="pop" style="top:${top}px;background:${bg};opacity:${Math.min(1, p * 2)};transform:translate(-50%,${(1 - ease(p)) * 30}px) scale(${0.7 + ease(p) * 0.3})">${txt}</div>`;
export const toast = (icon, txt, p, col = '#7fb2ff') => `<div class="toast" style="opacity:${p};transform:translateY(${(1 - p) * -30}px)"><span class="ic" style="background:${col}">${icon}</span>${txt}</div>`;
export const trophy = (title, sub, p, rare = false) => `<div class="trophy ${rare ? 'rare' : ''}" style="opacity:${Math.min(1, p * 2)};transform:translate(-50%,${(1 - ease(p)) * 60}px)"><div class="cup">🏆</div><div><div class="tt">ACHIEVEMENT UNLOCKED</div><div class="tn">${title}</div><div class="ts">${sub}</div></div></div>`;
export const loading = (p, k, tip = 'TIP: Rest restores HP.') => `<div class="load" style="opacity:${p}"><div class="lt">LOADING<span>${'.'.repeat(1 + Math.floor(k * 8) % 3)}</span></div><div class="bar"><i style="width:${Math.min(100, k * 100)}%"></i></div><div class="tip">${tip}</div></div>`;
export const menu = (opts, sel, p, title) => `<div class="menu" style="opacity:${p};transform:translate(-50%,-50%) scale(${0.85 + ease(p) * 0.15})"><div class="mt">${title}</div>${opts.map((o, i) => `<div class="mo ${sel === i ? 'sel' : ''}" style="${o[1] ? 'color:' + o[1] : ''}">${sel === i ? '▶ ' : ''}${o[0]}</div>`).join('')}</div>`;
export const banner = (txt, p, col = '#ff4a5a') => `<div class="banner" style="opacity:${p};border-color:${col};color:${col}">${txt}</div>`;
export const counter = (label, val, p) => `<div class="attempt" style="opacity:${p}">${label} <b>${val}</b></div>`;
export const glitch = () => `<div class="glitch"></div>`;
export const thought = (ch, icon, p) => { const [x, y] = screenOf(ch, 0.7); return `<div class="thought" style="left:${x + 90}px;top:${y - 40}px;opacity:${p};transform:scale(${0.5 + ease(p) * 0.5})">${icon}</div>`; };

export function hideAll() { for (const k in SETS) SETS[k].visible = false; ALL.forEach(c => { c.root.visible = false; resetRig(c); c.root.rotation.set(0, 0, 0); }); }
export function only(name) { for (const k in SETS) SETS[k].visible = k === name; }
export function place(ch, x, z, ry = 0, { seated = false } = {}) { ch.root.visible = true; ch.root.position.set(x, 0, z); ch.root.rotation.y = ry; if (seated) sit(ch); }
export { composer, cam, scene };
