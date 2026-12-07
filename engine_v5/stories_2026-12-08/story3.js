
const BADGES = [
  { t0: .1, t1: 3.5, text: 'THE TINY HOLE', sub: 'in every pen cap', color: '#ffd23f' },
  { t0: 3.7, t1: 4.5, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.7, t1: 6.5, text: 'KIDS SWALLOW CAPS', color: '#ff7a8a' },
  { t0: 6.7, t1: 9.0, text: 'ISO 11540', sub: 'safety standard', color: '#5ab8ff' },
  { t0: 9.2, t1: 12.2, text: '8 LITERS / MIN', sub: 'air must pass through', color: '#7CFC8A' },
  { t0: 12.4, t1: 14.9, text: 'KEEPS A CHILD BREATHING', color: '#ffd23f' }
];
const gd = mkScene('desk', 0, { bg: 0xe8dcc6, key: 1.05, amb: .62 });
floorP(gd, TEX.wood('#c89a64', '#b5834f', [5, 5]), 30, 30); wallP(gd, T.panel('#bfdbfe', [6, 2]), 28, 7, 0, 3.5, -3.6, 0);
box(gd, 5.5, .12, 1.8, TEX.wood('#8b5a2b', '#7a4a22', [1, 1]), 0, 1.0, -2.3); for (const dx of [-2.5, 2.5]) box(gd, .12, 1.0, 1.5, 0x6b4423, dx, .5, -2.3);
bigCap(gd, 0, 1.06, -2.3, 1.1); for (let i = 0; i < 5; i++) penMesh(gd, -1.7 + i * .12, 1.2 + i * .01, -2.0 - i * .1, .9, .2 + i * .1, 0);
box(gd, .9, .06, 1.2, 0xfef3c7, 1.9, 1.08, -2.2, { ry: .3 }); cyl(gd, .22, .2, .4, 0xdc2626, -2.1, 1.25, -2.8); windowSky(gd, 3.4, 3.2, -3.5, 2.4, 1.8, '#60a5fa', '#e0f2fe'); poster(gd, ['BIC', 'PEN'], '#1d4ed8', '#fef3c7', -3.4, 3.1, -3.5, 1.3, 1.7, 0); shelf(gd, -3, 2.5, -3.4, 6, 2); plant(gd, 6.4, -2, 1.1); clock(gd, 0, 4.7, -3.5); shaft(gd, 2, 3.5, -1.5, .5);
const pia = mkc({ shirtColor: '#2563eb', accent: '#eff6ff', tag: 'PIA', glasses: true, hairColor: 0x7c2d12 }, 'desk', [-1.5, 1.1], .25);
const hcap = new THREE.Group(); place(hcap, new THREE.CylinderGeometry(.1, .1, .5, 14), M(0x1e40af), 0, 0, 0); place(hcap, new THREE.CylinderGeometry(.03, .03, .03, 8), M(0x04070c), 0, .26, 0, { edges: false }); hcap.position.set(0, -.1, .1); pia.rightHand.add(hcap);
const gl = mkScene('living', 200, { bg: 0xfde68a, key: 1.05, amb: .62 });
floorP(gl, TEX.wood('#c89a64', '#b5834f', [5, 5]), 30, 30); wallP(gl, T.stripes('#fde68a', '#fcd34d', [8, 1]), 28, 7, 0, 3.5, -3.6, 0);
box(gl, 4.4, .4, 1.6, 0x7c3aed, -2.8, .45, -2.6); box(gl, 4.4, .9, .4, 0x6d28d9, -2.8, 1.0, -3.2); box(gl, 3.2, .06, 2.0, 0xdc2626, 1.8, .03, -1.2); crates(gl, 5, -2.2, 'TOYS', 3); box(gl, 1.8, 1.4, .1, TEX.label('HOME', '#fef3c7', '#7c2d12'), 2.6, 3.0, -3.5); windowSky(gl, -3.6, 3.2, -3.5, 2.2, 1.7, '#60a5fa', '#e0f2fe'); plant(gl, 6.6, -2.2, 1.2); shelf(gl, 5.8, 2.5, -3.4, 6, 2); clock(gl, 0, 4.7, -3.5);
for (let i = 0; i < 6; i++) box(gl, .35, .35, .35, [0xef4444, 0x3b82f6, 0x22c55e, 0xfacc15][i % 4], .6 + i * .4, .18, -.4 - (i % 2) * .5, { ry: i });
const kid = mkc({ shirtColor: '#22c55e', accent: '#f0fdf4', tag: 'KID', hatType: 'beanie', hatColor: 0xf97316, scale: .72 }, 'living', [.2, 1.5], 0);
const kcap = new THREE.Group(); place(kcap, new THREE.CylinderGeometry(.09, .09, .45, 14), M(0x1e40af), 0, 0, 0); place(kcap, new THREE.CylinderGeometry(.03, .03, .03, 8), M(0x04070c), 0, .23, 0, { edges: false }); kcap.position.set(0, -.1, .1); kid.rightHand.add(kcap);
const mom = mkc({ shirtColor: '#db2777', accent: '#fdf2f8', tag: 'MOM', hairColor: 0x3f2a14 }, 'living', [2.2, 1.8], -.3);
const ls = mkScene('std', 400, { bg: 0x1e293b, key: 1, amb: .6 });
floorP(ls, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 30, 30); wallP(ls, T.panel('#065f46', [6, 2]), 28, 7, 0, 3.5, -3.8, 0); sign(ls, 'ISO 11540', '#0f172a', '#facc15', 0, 5.0, -3.7, 3.4, .8);
bigScreen(ls, -4.0, 3.2, -3.7, 3.0, 1.8, '8 L/MIN', '#4ade80'); bigScreen(ls, 4.2, 3.2, -3.7, 2.6, 1.6, 'AIRFLOW', '#22d3ee'); cyl(ls, .8, .9, .6, 0x475569, -.8, .3, -1.3); const stCap = bigCap(ls, -.8, .6, -1.3, 1.3);
const AIR = []; for (let i = 0; i < 12; i++) AIR.push({ m: place(ls, new THREE.BoxGeometry(.04, .3, .04), M(0xffffff, null, 0x7dd3fc, 1), 0, 0, 0, { edges: false }), ph: i / 12, dx: (i % 3 - 1) * .08 });
deskSet(ls, -5.8, -2.4, 'DATA', '#22d3ee'); poster(ls, ['SAFE', 'CAPS'], '#0f172a', '#4ade80', 7, 3.0, -3.7, 1.3, 1.7, 0); plant(ls, 7.4, -1.6, 1.1); clock(ls, -7.3, 4.6, -3.7);
const sci = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'LAB', glasses: true, hairColor: 0x1f2937 }, 'std', [.9, 1.9], -.3);
const CAST = { pia, kid, mom, sci };
act(pia, 0, 'hold_front', 'smirk'); act(pia, 1.4, 'point', 'happy'); act(pia, 2.6, 'shrug', 'worried'); move(pia, 11.8, 12.3, [-1.5, 1.1], [-1.0, 1.2]); act(pia, 12.4, 'point', 'happy'); act(pia, 13.7, 'cheer', 'happy');
act(kid, 4.5, 'hold_front', 'shocked'); act(kid, 5.5, 'panic', 'worried'); act(mom, 4.5, 'idle', 'neutral'); act(mom, 5.4, 'panic', 'shocked'); move(mom, 5.2, 6.2, [2.2, 1.8], [1.5, 1.6]);
act(sci, 6.6, 'point', 'happy'); act(sci, 8.4, 'talk', 'happy'); act(sci, 10.2, 'point_up', 'smirk');
ANIM.push(t => { for (const a of AIR) { const u = (t * .8 + a.ph) % 1; a.m.position.set(a.dx - 1.2 + (a.ph * 10 % 1) * .8, 3.2 - u * 2.4, -1.3); a.m.visible = t > 8.6 && t < 12.4; } stCap.rotation.y = t * .7; });
const SHOTS = [
  shot(0, 3.6, 'desk', 'med', -.5, { fz: 1.1, fov: 58 }),
  shot(3.6, 6.6, 'living', 'custom', 0, { a: [[2.2, 2.2, 5.8], [1.0, 1.4, 1.2]], b: [[1.2, 2.0, 4.8], [.8, 1.3, 1.2]], fov: 58 }),
  shot(6.6, 9.2, 'std', 'custom', 0, { a: [[-1.4, 2.6, 6.2], [-.2, 1.6, -.4]], b: [[-.6, 2.4, 5.2], [.0, 1.6, -.2]], fov: 58, roll0: -.04 }),
  shot(9.2, 12.4, 'std', 'custom', 0, { a: [[-.5, 3.4, 3.8], [-.8, 1.5, -1.3]], b: [[-.6, 3.8, 3.0], [-.8, 1.2, -1.3]], fov: 56, roll0: .05 }),
  shot(12.4, 15.24, 'desk', 'custom', 0, { a: [[-.4, 2.1, 6.0], [-.5, 1.5, -.4]], b: [[-.3, 2.0, 5.2], [-.4, 1.5, -.4]], fov: 56 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
