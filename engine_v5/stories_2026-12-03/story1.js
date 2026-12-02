const BADGES = [
  { t0: .1, t1: 3.2, text: 'FIRST CLASS FOR LIFE', color: '#ffd23f' },
  { t0: 8.5, t1: 11.2, text: '$250,000', sub: 'one-time price', color: '#7CFC8A' },
  { t0: 14.1, t1: 17.4, text: '2008', sub: 'pass cancelled', color: '#ff5a4f' },
  { t0: 19.7, t1: 21.9, text: 'FINE PRINT', color: '#ff5a4f' }
];
// ---- scene 1: first class cabin ----
const gp = mkScene('plane', 0, { bg: 0xb9c7dd, kx: 3, ky: 8, kz: 6 });
floorP(gp, TEX.tiles('#1e3a8a', '#274690', [8, 8]), 28, 28);
wallP(gp, T.panel('#d8dfe9', [5, 2]), 18, 6, 0, 3, -3, 0);
wallP(gp, T.panel('#cdd5e2', [4, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
for (const x of [-3.4, 0, 3.4]) windowSky(gp, x, 2.1, -2.93, 1.2, .9, '#2b6cd9', '#e0f2fe');
box(gp, 17, .5, .6, 0xe2e8f0, 0, 4.2, -2.7); box(gp, 17, .08, .3, 0xfef3c7, 0, 3.9, -2.55);
for (const x of [-3.6, 3.6]) { box(gp, 1.1, .5, .9, 0x7c2d12, x, .55, -1.6); box(gp, 1.1, 1.0, .25, 0x7c2d12, x, 1.0, -2.0); box(gp, .2, .45, .8, 0x6b2410, x + (x < 0 ? .65 : -.65), .8, -1.6); }
box(gp, .9, .06, .6, 0x9ca3af, 2.2, .8, -1.8); cyl(gp, .05, .05, .8, 0x9ca3af, 2.2, .4, -1.8); cyl(gp, .09, .07, .26, 0xfef3c7, 2.2, .96, -1.8); sph(gp, .1, 0xf59e0b, 2.35, .93, -1.75);
sign(gp, '1ST CLASS', '#7c2d12', '#facc15', 0, 3.55, -2.88, 2.6, .65);
box(gp, 3, .02, .5, 0xdc2626, 0, .02, 0); shaft(gp, -1.6, 2.4, -1.4, -.5);
box(gp, .9, 1.2, .6, 0xd1d5db, -2.4, .6, 1.8); box(gp, 4.2, .2, .1, 0xf8fafc, 0, 3.0, -2.9);
// ---- scene 2: sales office ----
const go = mkScene('office', 200, { bg: 0xe9dcbc });
floorP(go, TEX.wood('#c89a64', '#b5834f', [5, 5]), 18, 18);
wallP(go, TEX.wall('#e8d9b5', [5, 2]), 18, 6, 0, 3, -3, 0);
wallP(go, TEX.wall('#decfa8', [3, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
box(go, 2.0, .95, .8, TEX.wood('#7a4a22', '#6b3f1c', [1, 1]), 1.8, .48, .1); box(go, 2.2, .08, 1.0, TEX.wood('#a9703a', '#8b5a2b', [1, 1]), 1.8, 1.0, .1);
box(go, .9, .55, .06, TEX.screen('PASS', '#22d3ee'), 1.4, 1.35, -.1); box(go, .08, .25, .08, 0x374151, 1.4, 1.1, -.1);
poster(go, ['LIFETIME', 'PASS', '$250K'], '#1e3a8a', '#facc15', -2.6, 2.4, -2.9, 1.5, 1.9, 0, 'FLY FOREVER');
windowSky(go, 2.8, 2.5, -2.93, 2.0, 1.6, '#60a5fa', '#e0f2fe'); clock(go, .2, 3.4, -2.9); shelf(go, -.6, 1.9, -2.8, 7); plant(go, -3.6, -2.3, 1.2); plant(go, 4.6, -2.2);
sign(go, 'SALES', '#1e3a8a', '#ffffff', 1.8, 1.55, .6, 1.0, .3); box(go, .5, .5, .5, 0x7c3a12, -3.6, .25, 1.2); shaft(go, 2.8, 2.2, -1.2, .6);
box(go, 1.6, .12, .6, 0xe2e8f0, -1.6, .06, -2.5);
// ---- scene 3: gate lounge ----
const gl = mkScene('lounge', 400, { bg: 0xbcd6ee });
floorP(gl, TEX.tiles('#e5e7eb', '#cbd5e1', [6, 6]), 18, 18);
wallP(gl, TEX.sky('#4f9be8', '#e6f4ff'), 18, 4.6, 0, 2.6, -3.2, 0); box(gl, 18, .3, .3, 0x334155, 0, .32, -3.1); box(gl, 18, .25, .3, 0x334155, 0, 4.9, -3.1);
for (let i = -4; i <= 4; i += 2) box(gl, .12, 4.6, .18, 0x475569, i * 2 + 1, 2.6, -3.05);
box(gl, 18, 1.2, .3, 0xcbd5e1, 0, .6, -3.4);
const gAir = airplane(gl, -4, 2.8, -7, 1.1, .2);
box(gl, 3.2, 1.2, .2, T.poster(['GATE B7', 'CANCELLED'], '#0f172a', '#fb7185', ''), 0, 4.2, -2.7);
for (const x of [-4.4, -3.2]) { box(gl, 1.0, .12, .55, 0x1e40af, x, .5, -2.2); box(gl, 1.0, .6, .1, 0x1e40af, x, .85, -2.5); }
plant(gl, 4.4, -2.3, 1.2); cyl(gl, .3, .3, .7, 0x4b5563, -5.2, .35, .8); box(gl, .7, .9, .4, 0xb91c1c, 3.6, .45, -1.4); box(gl, .6, .75, .3, 0x16a34a, 4.3, .38, -1.2);
box(gl, 1.4, 2.4, .5, T.poster(['EXIT'], '#14532d', '#d1fae5', ''), 5.6, 1.2, -2.2); shaft(gl, 1, 2.6, -1.2, -.4);
// ---- cast (one copy per scene because ox is fixed per character) ----
function rob(sc) { const c = createCharacter({ shirtColor: '#2563eb', accent: '#f8fafc', tag: 'ROB', hairColor: 0x3b2314 }); c.ox = SCENES[sc].ox; return c; }
function agent(sc) { const c = createCharacter({ shirtColor: '#b91c1c', accent: '#f8fafc', tag: 'AGENT', hatType: 'cap', hatColor: 0x1e3a8a }); c.ox = SCENES[sc].ox; return c; }
const rob1 = rob('plane'), rob2 = rob('office'), rob3 = rob('lounge'), ag2 = agent('office'), ag3 = agent('lounge');
const CAST = { rob1, rob2, rob3, ag2, ag3 };
rob1.home = [0, 1.3];
act(rob1, 0, 'cheer', 'happy'); act(rob1, 2.0, 'talk', 'happy'); act(rob1, 3.2, 'wave', 'smirk'); act(rob1, 4.3, 'idle', 'happy');
rob2.home = [-3.2, 1.3]; ag2.home = [1.8, -.95];
act(rob2, 0, 'idle', 'happy'); move(rob2, 4.9, 6.4, [-3.2, 1.3], [.1, 1.3]); face(rob2, 6.4, .5); act(rob2, 6.4, 'hold_front', 'happy'); act(rob2, 9.0, 'cheer', 'happy');
act(ag2, 0, 'idle', 'neutral'); act(ag2, 6.4, 'talk', 'happy'); act(ag2, 8.2, 'point', 'happy'); act(ag2, 10.6, 'cheer', 'happy');
rob3.home = [-.7, 1.0]; ag3.home = [1.5, .3]; ag3.baseAngle = -.5; rob3.baseAngle = .4;
act(rob3, 0, 'idle', 'neutral'); act(rob3, 12.3, 'panic', 'shocked'); act(rob3, 15.4, 'facepalm', 'sad'); act(rob3, 17.6, 'panic', 'worried'); act(rob3, 19.4, 'shrug', 'worried');
act(ag3, 0, 'idle', 'neutral'); act(ag3, 12.8, 'point', 'angry'); act(ag3, 14.2, 'hold_front', 'angry'); act(ag3, 17.0, 'talk', 'angry'); act(ag3, 19.4, 'idle', 'smirk');
const letter = new THREE.Group(); addToonMesh(letter, new THREE.BoxGeometry(.28, .02, .2), createToonMat(0xffffff, TEX.label('LETTER', '#f8fafc', '#b91c1c')), 1.06); letter.position.set(0, -.05, .1); ag3.rightHand.add(letter);
const SHOTS = [
  shot(0, 3.0, 'plane', 'med', 0, { shake: undefined }),
  shot(3.0, 4.8, 'plane', 'high', 0),
  shot(4.8, 8.2, 'office', 'wide', .5),
  shot(8.2, 12.2, 'office', 'med', 1.0, { roll0: .03, fov: 64 }),
  shot(12.2, 15.2, 'lounge', 'close', -.7, { roll0: -.05, fov: 52 }),
  shot(15.2, 19.2, 'lounge', 'med', .4, { fov: 62 }),
  shot(19.2, 22.0, 'lounge', 'med', .3, { roll0: .05, fov: 64 })
];
function updateWorld(t, sh) { gAir.position.x = -4 + t * .35; }
