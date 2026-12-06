const BADGES = [
  { t0: .1, t1: 4.9, text: 'NO BURIALS HERE', color: '#ffd23f' },
  { t0: 5.1, t1: 6.4, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 6.6, t1: 10.0, text: 'PERMAFROST', sub: 'Arctic ground stays frozen', color: '#5ab8ff' },
  { t0: 10.1, t1: 11.9, text: 'DECAY: VERY SLOW', color: '#ff7a8a' },
  { t0: 12.1, t1: 15.9, text: '1918 FLU TRACES', sub: 'found in 1998', color: '#7CFC8A' },
  { t0: 16.1, t1: 19.0, text: 'CEMETERY CLOSED', sub: 'to new burials', color: '#ffd23f' },
  { t0: 19.1, t1: 22.2, text: 'TO THE MAINLAND', sub: 'for the very sick', color: '#5ab8ff' }
];
const gt = mkScene('town', 0, { bg: 0xb9d3ea, key: .95, amb: .55 });
floorP(gt, snowTex([8, 8]), 44, 44); wallP(gt, TEX.sky('#5b7fb3', '#dbeafe'), 60, 18, 0, 8, -12, 0);
mountain(gt, -9, -9, 5, 5, 0x64748b); mountain(gt, 0, -10.5, 6, 6, 0x6b7a90); mountain(gt, 9, -9, 5, 4.4, 0x64748b);
house(gt, -5.5, -4.5, 2.4, 2.2, 0xb91c1c, false, 2); house(gt, -2.6, -5.0, 2.4, 2.4, 0x1d4ed8, false, 2); house(gt, 0.6, -4.6, 2.4, 2.1, 0xca8a04, false, 2);
box(gt, 2.2, 2.4, 2.2, 0xf8fafc, 9, 1.2, -3.8); place(gt, new THREE.ConeGeometry(.5, 1.4, 4), M(0xb91c1c), 9, 3.1, -3.8, { ry: Math.PI / 4 }); sign(gt, 'LONGYEARBYEN', '#1e3a8a', '#f8fafc', -1.5, 4.6, -6.5, 5, .9);
box(gt, .08, 1.6, .08, 0x6b4423, -7.5, .8, -.5); box(gt, .9, .9, .06, TEX.label('POLAR BEAR', '#ef4444', '#fff'), -7.5, 1.8, -.45, {});
fence(gt, 3, 8, -1.8); for (const [x, z] of [[3.6, -2.7], [4.6, -3.0], [5.6, -2.7], [6.6, -3.0], [7.4, -2.7]]) { cross(gt, x, z, 1); box(gt, .9, .12, 1.4, 0xb8d4ee, x, .06, z + .7); }
sign(gt, 'CEMETERY', '#475569', '#f1f5f9', 5.5, 2.4, -1.8, 2.2, .5); cyl(gt, .06, .06, 3.2, 0x374151, -4, 1.6, -2.2); sph(gt, .2, 0xfef08a, -4, 3.3, -2.2, {});
{ const au = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false })); au.position.set(0, 10, -11.5); gt.add(au); }
const gg = mkScene('ground', 200, { bg: 0xc7ddf2, key: .95, amb: .55 });
floorP(gg, snowTex([8, 8]), 44, 44); wallP(gg, TEX.sky('#5b7fb3', '#dbeafe'), 60, 18, 0, 8, -12, 0);
const layers = canvasTex(512, 320, (c, w, h) => { c.fillStyle = '#e8f1fb'; c.fillRect(0, 0, w, 40); c.fillStyle = '#7a5a3a'; c.fillRect(0, 40, w, 90); c.fillStyle = '#9fd0f0'; c.fillRect(0, 130, w, 110); c.fillStyle = '#6aa8d8'; c.fillRect(0, 240, w, 80); grain(c, w, h, .12, 3000); c.fillStyle = '#5b3a1e'; c.fillRect(150, 150, 220, 60); c.strokeStyle = '#2b1a0b'; c.lineWidth = 6; c.strokeRect(150, 150, 220, 60); c.fillStyle = '#facc15'; c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.fillText('FROZEN', 260, 192); });
box(gg, 9, 4.2, .6, layers, 0, 2.1, -3.2); sign(gg, 'PERMAFROST', '#0c4a6e', '#e0f2fe', 0, 5.0, -3.2, 4.4, .8);
for (let i = 0; i < 5; i++) box(gg, .7, .06, .06, 0x94a3b8, -4.6 + i * .3, 4.4 - i * .3, -2.8);
box(gg, 3.0, .1, 1.2, TEX.wood('#8b5a2b', '#7a4a22', [1, 1]), 6.0, .85, -1.6); for (const dx of [-1.3, 1.3]) box(gg, .1, .85, .9, 0x374151, 6 + dx, .42, -1.6); bigScreen(gg, 6.0, 2.6, -2.6, 2.6, 1.4, 'FLU 1918', '#4ade80'); cyl(gg, .12, .12, .6, 0x9ca3af, 5.2, 1.2, -1.6); sph(gg, .16, 0x1f2937, 5.2, 1.6, -1.6, {}); virus(gg, 3.2, 2.3, -2.4, .5); virus(gg, -4.6, 3.0, -2.6, .35); cyl(gg, .14, .14, .5, 0xef4444, 6.8, 1.15, -1.6); box(gg, .5, .5, .5, TEX.label('SAMPLE', '#f8fafc', '#b91c1c'), 4.4, 1.05, -1.6, {});
const ga = mkScene('airport', 400, { bg: 0xcbd5e1, key: .95, amb: .55 });
runway(ga, 44, 44); wallP(ga, TEX.sky('#7fa6d6', '#e2e8f0'), 60, 18, 0, 8, -12, 0); mountain(ga, -9, -10, 5, 4, 0x64748b); mountain(ga, 8, -10, 5, 3.6, 0x6b7a90);
box(ga, 6, 2.6, 2.4, T.panel('#cbd5e1', [2, 1]), -4.5, 1.3, -5); sign(ga, 'TO MAINLAND', '#1e3a8a', '#f8fafc', -4.5, 3.4, -3.75, 4.4, .8); airplane(ga, 3.6, 1.3, -4.4, 1.3, 0); box(ga, .1, 3, .1, 0x9ca3af, 7.4, 1.5, -1.5); box(ga, 1.1, .35, .08, T.stripes('#f97316', '#f8fafc', [4, 1]), 7.9, 2.9, -1.5);
for (const x of [-1.4, -.5, .4]) box(ga, .7, .5, .5, 0x92400e, x, .25, -2.2); bench(ga, -2.6, -1.4); neon(ga, 'FLIGHTS', 0, 4.8, -4.9, 2.6, .8, '#38bdf8'); cyl(ga, .3, .3, .6, 0xf97316, 6.6, .3, -.6, {});
const local = mkc({ shirtColor: '#dc2626', accent: '#fef2f2', tag: 'LOCAL', hatType: 'beanie', hatColor: 0x1e3a8a }, 'town', [-1.3, 1.4], .3);
const researcher = mkc({ shirtColor: '#f8fafc', accent: '#0ea5e9', tag: 'LAB', hatType: 'helmet', hatColor: 0xf8fafc, glasses: true }, 'ground', [-1.9, 1.6], .25);
const local2 = mkc({ shirtColor: '#dc2626', accent: '#fef2f2', tag: 'LOCAL', hatType: 'beanie', hatColor: 0x1e3a8a }, 'town', [2.6, 1.7], -.3);
const nurse = mkc({ shirtColor: '#f8fafc', accent: '#ef4444', tag: 'NURSE', hatType: 'cap', hatColor: 0x22c55e }, 'airport', [-1.2, 1.5], .35);
const patient = mkc({ shirtColor: '#7c3aed', accent: '#ede9fe', tag: 'PATIENT', hatType: 'beanie', hatColor: 0xf59e0b }, 'airport', [1.4, 1.4], -.3);
const CAST = { local, local2, researcher, nurse, patient };
act(local, 0, 'shrug', 'worried'); act(local, 2.0, 'point', 'shocked'); act(local, 4.6, 'think', 'neutral'); act(local, 6.0, 'talk', 'happy'); act(local, 8.0, 'point_up', 'happy'); act(local2, 16.0, 'point', 'sad'); act(local2, 18.0, 'shrug', 'sad');
act(researcher, 10.0, 'think', 'neutral'); act(researcher, 12.0, 'point_up', 'shocked'); act(researcher, 14.4, 'panic', 'worried');
act(nurse, 19.0, 'point', 'neutral'); act(patient, 19.0, 'sit', 'sad'); act(patient, 20.2, 'idle', 'worried'); act(nurse, 21.0, 'wave', 'happy');
ANIM.push(t => { local.root.visible = t < 15.95; local2.root.visible = t >= 15.95; for (const o of gg.children) if (o.isGroup && o.children.length > 10) { o.rotation.y = t * .6; } });
const SHOTS = [
  shot(0, 4.4, 'town', 'wide', 0, { fz: 1, fov: 60 }),
  shot(4.4, 6.2, 'town', 'wide', -1.3, { fz: 1.4 }),
  shot(6.2, 10.0, 'town', 'far', 0, { fz: 0, fov: 62 }),
  shot(10.0, 12.1, 'ground', 'wide', 0, { fz: 0, fov: 62 }),
  shot(12.1, 16.0, 'ground', 'wide', -.4, { fz: 1.2 }),
  shot(16.0, 19.0, 'town', 'wide', 3.8, { fz: 1.2, roll0: .04 }),
  shot(19.0, 22.35, 'airport', 'wide', 0, { fz: 1.2 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
