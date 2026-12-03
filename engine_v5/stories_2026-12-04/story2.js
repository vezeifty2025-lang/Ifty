const BADGES = [
  { t0: .1, t1: 3.0, text: 'ILLEGAL IN AMERICA', color: '#ff5a4f' },
  { t0: 4.9, t1: 7.9, text: '1938 LAW', sub: 'no non-food objects inside candy', color: '#ffd23f' },
  { t0: 8.1, t1: 11.5, text: 'TOY INSIDE CHOCOLATE', color: '#ff5a4f' },
  { t0: 12.6, t1: 17.8, text: 'UP TO $2,500 PER EGG', sub: 'what travelers were warned', color: '#ff5a4f' },
  { t0: 18.65, t1: 20.0, text: 'THE FIX', color: '#7CFC8A' },
  { t0: 20.1, t1: 22.9, text: 'TOY IN A SEPARATE HALF', color: '#7CFC8A' }
];
function eggTex(a, b, txt) { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.fillRect(0, 150, w, 106); c.fillStyle = '#fff'; c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.fillText(txt, 128, 112); }); }
function egg(g, x, y, z, s, a, b, txt) { const e = new THREE.Group(); e.position.set(x, y, z); e.scale.set(s, s * 1.3, s); g.add(e); place(e, new THREE.SphereGeometry(.5, 22, 18), M(0xffffff, eggTex(a || '#7c2d12', b || '#facc15', txt || 'SURPRISE')), 0, 0, 0, { edges: false }); return e; }
const ga = mkScene('airport', 0, { bg: 0xcfe0f5, key: 1.2 });
floorP(ga, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 28, 28); wallP(ga, T.panel('#c7d2e5', [6, 2]), 20, 6, 0, 3, -3, 0); wallP(ga, T.panel('#bcc8dc', [4, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
box(ga, 4.0, .8, 1.1, 0x475569, 2.6, .4, -1.5); box(ga, 4.0, .08, 1.1, TEX.metal('#9ca3af'), 2.6, .84, -1.5); for (let i = 0; i < 3; i++) box(ga, .7, .35, .5, 0x1e3a8a, 1.6 + i * .8, 1.05, -1.5, { ry: i * .2 });
bigScreen(ga, 4.2, 1.8, -2.2, 1.2, .8, 'X-RAY', '#4ade80'); sign(ga, 'U.S. CUSTOMS', '#1e3a8a', '#ffffff', 0, 3.7, -2.9, 3.6, .85); poster(ga, ['NO', 'EGGS'], '#7f1d1d', '#fde68a', -3.6, 2.6, -2.9, 1.5, 1.9, 0, 'DECLARE IT');
windowSky(ga, -1.0, 2.6, -2.93, 2.0, 1.3, '#60a5fa', '#e0f2fe'); box(ga, 1.0, 1.4, .5, 0x1e3a8a, -5, .7, -2.4); plant(ga, -4.4, -2.2, 1.3); clock(ga, 2.6, 3.2, -2.9); shaft(ga, 0, 2.6, -1, .5);
const gl2 = mkScene('law', 200, { bg: 0xe3d5bd });
floorP(gl2, TEX.wood('#9a6b3a', '#7a4f26', [6, 6]), 28, 28); wallP(gl2, TEX.wood('#b98a55', '#9a6b3a', [8, 2]), 20, 6, 0, 3, -3, 0); wallP(gl2, TEX.wood('#a97a48', '#8b5a2b', [3, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
box(gl2, 3.6, .15, 1.3, TEX.wood('#5a3416', '#4a2a12', [2, 1]), 2.4, 1.0, -1.7); for (const x of [.8, 4.0]) box(gl2, .25, 1, 1.0, 0x3b200e, x, .5, -1.7); box(gl2, .8, .12, .55, TEX.label('LAW 1938', '#7f1d1d', '#fde68a'), 2.0, 1.12, -1.7);
cyl(gl2, .16, .16, .3, 0x78350f, 3.0, 1.2, -1.7, { rz: Math.PI / 2 }); poster(gl2, ['FOOD', 'LAW', '1938'], '#fef3c7', '#7f1d1d', -3.4, 2.7, -2.9, 1.6, 2.0, 0); shelf(gl2, 1.0, 2.6, -2.8, 8, 2.4); shelf(gl2, 4.0, 2.0, -2.8, 6, 1.6);
box(gl2, 1.3, 2.8, .4, 0x78350f, -5, 1.4, -2.4); windowSky(gl2, 2.4, 3.6, -2.93, 1.8, 1.0, '#93c5fd', '#f0f9ff'); clock(gl2, -1.2, 3.8, -2.9); plant(gl2, -2.2, -2.3, 1.2); shaft(gl2, 2, 2.6, -1, .5);
const gs2 = mkScene('shop', 400, { bg: 0xfff0c9 });
floorP(gs2, T.checker('#fde68a', '#fb7185', [8, 8]), 28, 28); wallP(gs2, T.stripes('#fbbf24', '#fef3c7', [10, 1]), 20, 6, 0, 3, -3, 0); wallP(gs2, TEX.wall('#fde7b0', [3, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
for (let r = 0; r < 3; r++) { box(gs2, 5.0, .08, .7, TEX.wood('#a16207', '#854d0e', [2, 1]), 2.8, .9 + r * .95, -2.5); for (let i = 0; i < 6; i++) egg(gs2, 1.0 + i * .68, 1.25 + r * .95, -2.5, .42, r == 1 ? '#2563eb' : '#dc2626', '#facc15', 'JOY'); }
sign(gs2, 'CANDY SHOP', '#be123c', '#fef3c7', -3.6, 3.7, -2.9, 2.6, .8); box(gs2, 1.3, 1.0, .9, TEX.label('NEW', '#be123c', '#fde68a'), -3.4, .5, -2.0); for (let i = 0; i < 3; i++) egg(gs2, -3.9 + i * .5, 1.3, -2.0, .4, '#dc2626', '#facc15', 'JOY'); plant(gs2, -4.6, -2.2, 1.2); clock(gs2, -2.6, 3.6, -2.9); shaft(gs2, 1, 2.6, -1, .4);
const trav = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'TRAVELER', hatType: 'beanie', hatColor: 0x7c3aed }, 'airport', [-1.0, 1.4], .35);
const officer = mkc({ shirtColor: '#1e3a8a', accent: '#e2e8f0', tag: 'OFFICER', hatType: 'cap', hatColor: 0x1e293b, glasses: true }, 'airport', [1.4, .5], -.4);
const lawm = mkc({ shirtColor: '#334155', accent: '#fde68a', tag: 'LAWMAKER', hatType: 'tophat', hatColor: 0x1f2937, glasses: true }, 'law', [.2, 1.4], .2);
const clerk = mkc({ shirtColor: '#7f1d1d', accent: '#fef3c7', tag: 'CLERK', hairColor: 0x3b2314 }, 'law', [-2.4, .6], .5);
const kid = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'KID', hatType: 'cap', hatColor: 0xdc2626, scale: .85 }, 'shop', [-.4, 1.5], .2);
const keeper = mkc({ shirtColor: '#be123c', accent: '#fef3c7', tag: 'SHOP', hairColor: 0xb8b8b8 }, 'shop', [2.0, .5], -.3);
const CAST = { trav, officer, lawm, clerk, kid, keeper };
const eh = new THREE.Group(); egg(eh, 0, .05, .08, .3); trav.rightHand.add(eh); const eh2 = new THREE.Group(); egg(eh2, 0, .05, .08, .3, '#2563eb', '#facc15', 'JOY'); kid.rightHand.add(eh2); const eh3 = new THREE.Group(); egg(eh3, 0, .05, .08, .28); lawm.rightHand.add(eh3);
act(trav, 0, 'hold_front', 'happy'); act(trav, 3.1, 'shrug', 'worried'); act(trav, 11.6, 'panic', 'worried'); act(trav, 14.0, 'shrug', 'sad'); act(trav, 16.4, 'facepalm', 'sad'); act(trav, 18.0, 'idle', 'sad');
act(officer, 0, 'idle', 'angry'); act(officer, 1.2, 'point', 'angry'); act(officer, 3.0, 'idle', 'neutral'); act(officer, 11.6, 'talk', 'angry'); act(officer, 13.4, 'point', 'angry'); act(officer, 16.0, 'talk', 'smirk');
act(lawm, 3.2, 'idle', 'neutral'); act(lawm, 4.4, 'point_up', 'neutral'); act(lawm, 6.2, 'talk', 'neutral'); act(lawm, 8.0, 'hold_front', 'worried'); act(lawm, 9.8, 'think', 'neutral'); act(clerk, 3.2, 'idle', 'neutral'); act(clerk, 5.0, 'talk', 'neutral'); act(clerk, 8.5, 'shrug', 'worried');
act(kid, 18.0, 'cheer', 'happy'); act(kid, 20.0, 'hold_front', 'happy'); act(kid, 21.4, 'cheer', 'happy'); act(keeper, 18.0, 'wave', 'happy'); act(keeper, 19.8, 'point', 'happy'); act(keeper, 21.2, 'talk', 'happy');
const SHOTS = [
  shot(0, 3.08, 'airport', 'wide', .3, { roll0: .03 }),
  shot(3.08, 4.3, 'airport', 'close', -1.0),
  shot(4.3, 8.03, 'law', 'med', .2, { fov: 60 }),
  shot(8.03, 11.57, 'law', 'close', .2),
  shot(11.57, 14.3, 'airport', 'wide', .2),
  shot(14.3, 18.06, 'airport', 'low', -.8, { roll0: -.04 }),
  shot(18.06, 20.0, 'shop', 'wide', .6),
  shot(20.0, 22.8, 'shop', 'close', -.4, { fov: 56 })
];
function updateWorld(t, sh) { }
