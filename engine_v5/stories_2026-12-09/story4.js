const BADGES = [
  { t0: .1, t1: 3.0, text: 'HUGE MOON?', color: '#ffd23f' },
  { t0: 3.1, t1: 3.8, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.4, t1: 5.7, text: 'SAME SIZE', sub: 'in photos', color: '#5ab8ff' },
  { t0: 5.8, t1: 8.2, text: 'PINKY COVERS IT', sub: 'high or low', color: '#7CFC8A' },
  { t0: 8.3, t1: 9.8, text: 'BRAIN ILLUSION', color: '#ff7a8a' },
  { t0: 9.9, t1: 13.0, text: 'STILL DEBATED', sub: 'experts disagree on why', color: '#fb923c' },
  { t0: 13.1, t1: 15.2, text: 'TRICK OF PERCEPTION', color: '#ffd23f' }
];
function moonLight(g, x, y, z, r) { const m = moonMesh(g, x, y, z, r); return m; }
const hz = mkScene('horizon', 0, { bg: 0xfdba74, key: .9, amb: .65, fogNear: 40, fogFar: 120, keyColor: 0xffd7a8 });
floorP(hz, T.grass([14, 14]), 80, 80, -20); skyDome(hz, '#7c3aed', '#fdba74', -40);
const bigMoon = moonLight(hz, 1.4, 5.5, -24, 6.2); mountain(hz, -10, -22, 7, 5, 0x6b4f3a, false); mountain(hz, 12, -22, 8, 4, 0x5c4331, false);
for (let i = 0; i < 9; i++) tree(hz, -11 + i * 2.8, -10 - (i % 3) * 3, 1.4 + (i % 2) * .4);
house(hz, 5.6, -6, 2.6, 2.4, 0x9a3412, false, 2); fence(hz, -6, 3, -3.2); box(hz, 3.0, .08, 3.0, 0x6b4423, -2.9, .04, -1.6); plant(hz, 3.6, -1.4, 1.1); shaft(hz, -3, 6, -3, .5);
const lia = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'LIA', hairColor: 0x7c2d12 }, 'horizon', [-1.2, 1.7], .2);
const ph = mkScene('photos', 200, { bg: 0x1e293b, key: 1, amb: .65 });
room(ph, TEX.wood('#6b4423', '#5a381c', [5, 5]), T.panel('#312e81', [6, 2]));
const phTex = (hor) => canvasTex(256, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0f172a'); g.addColorStop(1, hor ? '#fb923c' : '#1e3a8a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#f3f4f6'; c.beginPath(); c.arc(128, hor ? 170 : 90, 46, 0, 7); c.fill(); if (hor) { c.fillStyle = '#1f2937'; c.fillRect(0, 214, w, 42); } });
box(ph, 2.3, 2.8, .1, 0xb8860b, -1.6, 3.1, -3.4); box(ph, 2.1, 2.6, .1, phTex(true), -1.6, 3.1, -3.33, { edges: false }); box(ph, 2.3, 2.8, .1, 0xb8860b, 1.6, 3.1, -3.4); box(ph, 2.1, 2.6, .1, phTex(false), 1.6, 3.1, -3.33, { edges: false });
sign(ph, 'HORIZON', '#7c2d12', '#fff7ed', -1.6, 1.35, -3.3, 1.8, .4); sign(ph, 'OVERHEAD', '#1e3a8a', '#eff6ff', 1.6, 1.35, -3.3, 1.8, .4); glow(ph, 1.8, .5, .08, TEX.label('SAME SIZE', '#052e16', '#7CFC8A'), 0, 4.9, -3.3, 0x22c55e, .5);
shelf(ph, -5.0, 2.4, -3.4, 6, 2.0); shelf(ph, 5.0, 2.4, -3.4, 6, 2.0); plant(ph, -6.4, -2, 1.2); plant(ph, 6.4, -2, 1.2); clock(ph, 7, 4.6, -3.5); box(ph, 3.2, .08, 2.0, T.stripes('#1e3a8a', '#312e81', [3, 1]), 0, .03, 1.0); shaft(ph, 0, 5.6, -1, .4);
const lia2 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'LIA', hairColor: 0x7c2d12 }, 'photos', [-1.2, 1.7], .2);
const ben = mkc({ shirtColor: '#16a34a', accent: '#dcfce7', tag: 'BEN', hatType: 'beanie', hatColor: 0xdc2626 }, 'photos', [1.4, 1.8], -.2);
const nt = mkScene('night', 400, { bg: 0x0b1228, key: .8, amb: .55, keyColor: 0xbcd0ff, fogNear: 50, fogFar: 140 });
floorP(nt, T.grass([14, 14]), 80, 80, -20); skyDome(nt, '#020617', '#1e3a8a', -40); stars(nt, 80, 60, 8);
const smallMoon = moonLight(nt, 0, 7, -10, 1.2); tree(nt, -6, -6, 1.6); tree(nt, 6.5, -7, 1.8); tree(nt, 4, -3, 1.2); fence(nt, -5, 2, -2.6); house(nt, -5.6, -7, 2.4, 2.2, 0x475569, false, 2); plant(nt, 3.6, -1.2, 1.1);
const pinky = new THREE.Group(); pinky.position.set(0, 3.08, .85); nt.add(pinky); place(pinky, new THREE.CylinderGeometry(.27, .27, 1.8, 14), M(0xf2b48a), 0, -.9, 0, { edges: false }); place(pinky, new THREE.SphereGeometry(.27, 14, 10), M(0xf2b48a), 0, 0, 0, { edges: false }); pinky.visible = false;
const brain = new THREE.Group(); brain.position.set(-.95, 3.35, 1.5); nt.add(brain); for (let i = 0; i < 6; i++) place(brain, new THREE.SphereGeometry(.2, 10, 8), M(0xfda4af), Math.cos(i) * .22, Math.sin(i * 1.7) * .14, Math.sin(i) * .18, { edges: false }); place(brain, new THREE.SphereGeometry(.3, 12, 10), M(0xfda4af), 0, 0, 0, { edges: false }); brain.visible = false;
const lia3 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'LIA', hairColor: 0x7c2d12 }, 'night', [-.95, 1.5], .2);
const lb = mkScene('lab', 600, { bg: 0x1e293b, key: 1, amb: .6 });
room(lb, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#1e3a8a', [6, 2]));
sign(lb, 'VISION LAB', '#0f172a', '#facc15', -5.6, 4.7, -3.5, 3.0, .7); bigScreen(lb, -3.8, 3.2, -3.5, 3.0, 1.8, 'PONZO?', '#22d3ee'); bigScreen(lb, 3.8, 3.2, -3.5, 3.0, 1.8, 'SKY BOWL?', '#4ade80'); box(lb, 1.6, 1.1, .06, TEX.label('???', '#0b1020', '#f87171'), 0, 3.0, -3.45);
deskSet(lb, -5.4, -2.4, 'DATA', '#22d3ee'); deskSet(lb, 5.6, -2.4, 'DATA', '#fbbf24'); plant(lb, 7, -2, 1.1); clock(lb, 7, 4.6, -3.5); poster(lb, ['EYES', 'LIE'], '#0f172a', '#facc15', -7, 3.0, -3.5, 1.3, 1.7, 0); box(lb, 3.2, .08, 2.0, T.stripes('#1e3a8a', '#1d4ed8', [3, 1]), 0, .03, 1.0); shaft(lb, 0, 5.6, -1, .4);
const sc1 = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'DR', glasses: true, hairColor: 0x1f2937 }, 'lab', [-1.1, 1.6], .3);
const sc2 = mkc({ shirtColor: '#f8fafc', accent: '#dc2626', tag: 'PROF', hairColor: 0x9ca3af }, 'lab', [1.1, 1.8], -.3);
const CAST = { lia, lia2, ben, lia3, sc1, sc2 };
act(lia, 0, 'point_up', 'shocked'); act(lia, 2.6, 'shrug', 'smirk');
act(lia2, 0, 'idle', 'neutral'); act(lia2, 3.6, 'point_up', 'happy'); act(ben, 0, 'idle', 'neutral'); act(ben, 4.4, 'point', 'happy');
act(lia3, 0, 'idle', 'neutral'); act(lia3, 5.6, 'point_up', 'happy'); act(lia3, 8.3, 'think', 'worried');
act(sc1, 0, 'idle', 'neutral'); act(sc1, 9.9, 'talk', 'angry'); act(sc1, 12.0, 'shrug', 'smirk'); act(sc2, 0, 'idle', 'neutral'); act(sc2, 10.6, 'talk', 'angry'); act(sc2, 12.6, 'point_up', 'happy'); act(sc2, 14.0, 'cheer', 'happy');
ANIM.push(t => { bigMoon.rotation.y = t * .05; pinky.visible = t > 5.9 && t < 8.3; brain.visible = t > 8.4 && t < 9.9; brain.position.y = 3.35 + Math.sin(t * 5) * .1; brain.rotation.y = t * 2; });
const SHOTS = [
  shot(0, 3.4, 'horizon', 'custom', 0, { a: [[-1.6, 1.2, 6.6], [.2, 3.4, -8]], b: [[-.8, 1.4, 5.8], [-.2, 3.0, -4]], fov: 62, shake: [2.6, .3, .03] }),
  shot(3.4, 5.7, 'photos', 'custom', 0, { a: [[-.4, 2.4, 7.2], [0, 2.8, -3]], b: [[.2, 2.6, 6.2], [0, 2.8, -3]], fov: 58 }),
  shot(5.7, 8.3, 'night', 'custom', 0, { a: [[-.5, 1.4, 5.5], [-.3, 4.2, -2]], b: [[-.5, 1.4, 5.5], [-.3, 4.6, -2]], fov: 60, roll0: .04 }),
  shot(8.3, 9.9, 'night', 'custom', 0, { a: [[.6, 2.4, 5.6], [-.95, 2.3, 1.4]], b: [[-.4, 2.4, 4.8], [-.95, 2.4, 1.4]], fov: 56, roll0: -.05 }),
  shot(9.9, 12.6, 'lab', 'custom', 0, { a: [[0, 2.6, 7.2], [0, 1.8, .8]], b: [[0, 2.4, 6.0], [0, 1.9, .8]], fov: 60 }),
  shot(12.6, 15.4, 'lab', 'custom', 0, { a: [[.8, 2.3, 6.6], [.2, 1.9, 1.2]], b: [[.3, 2.2, 5.8], [.2, 1.9, 1.4]], fov: 56, roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
