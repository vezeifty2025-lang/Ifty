const BADGES = [
  { t0: .1, t1: 2.4, text: 'SOLD: EIFFEL TOWER', color: '#ffd23f' },
  { t0: 2.6, t1: 4.6, text: 'TWICE!', color: '#ff5a4f' },
  { t0: 6.3, t1: 8.8, text: '1925', sub: 'fake government official', color: '#7CFC8A' },
  { t0: 10.4, t1: 13.8, text: 'SCRAP IRON DEAL', sub: '"the tower is coming down"', color: '#ffd23f' },
  { t0: 15.4, t1: 18.1, text: 'TOO EMBARRASSED', color: '#ff5a4f' },
  { t0: 18.5, t1: 20.9, text: 'AGAIN!', color: '#ffd23f' }
];
const gpar = mkScene('paris', 0, { bg: 0xbfe0f7, fogNear: 28, fogFar: 80 });
floorP(gpar, T.ground('#9ca3af', '#4b5563', [10, 10]), 50, 50); wallP(gpar, TEX.sky('#5aa9e6', '#fde8c8'), 90, 22, 0, 9, -30, 0);
const tw = eiffel(gpar, 2.6, -8, 1.25, 0x5b4a36);
for (const [x, w, h, c] of [[-9, 4, 9, '#d9c79a'], [-4.8, 3, 6, '#cdb98a'], [9.8, 4, 9, '#d9c79a']]) { box(gpar, w, h, 3, T.bricks(c, [2, 3]), x, h / 2, -5); for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) box(gpar, .7, .9, .08, 0x2b4a6b, x - 1 + k * 2, 2 + r * 2, -3.45); box(gpar, w + .2, .25, 3.2, 0x57534e, x, h, -5); }
for (const x of [-3, 3.6]) { cyl(gpar, .06, .08, 3.4, 0x1f2937, x, 1.7, -1.8); sph(gpar, .26, M(0xfff1b0, null, 0xfde68a, .9), x, 3.5, -1.8); }
for (const x of [-6.4, 6.6]) { cyl(gpar, .5, .5, .1, 0xffffff, x, 1.0, 0.2); cyl(gpar, .05, .05, 1, 0x374151, x, .5, .2); cyl(gpar, .02, .9, .7, 0xdc2626, x, 2.1, .2); }
tree(gpar, -7.5, -1.6, 1.3); tree(gpar, 7.8, -1.6, 1.3); sign(gpar, 'PARIS', '#1e3a8a', '#ffffff', 0, 4.8, -3.4, 2.6, .7); shaft(gpar, 2, 3, -1, -.4);
const ghot = mkScene('hotel', 200, { bg: 0xe8cf9a, key: 1.1, keyColor: 0xffe6b8 });
floorP(ghot, T.checker('#7f1d1d', '#991b1b', [10, 10]), 30, 30); wallP(ghot, TEX.wall('#b8893f', [6, 2]), 24, 7, 0, 3.4, -3, 0); wallP(ghot, TEX.wall('#a37733', [3, 2]), 14, 7, -6, 3.4, 3, Math.PI / 2);
for (const x of [-3.2, 3.2]) box(ghot, 1.1, 4.2, .35, 0x7f1d1d, x, 2.3, -2.7); windowSky(ghot, 0, 3.0, -2.93, 3.6, 2.4, '#6aa7e8', '#fde8c8');
box(ghot, 3.2, .15, 1.3, TEX.wood('#4a2a12', '#3b2008', [2, 1]), -3.8, 1.0, -1.3); for (let i = 0; i < 3; i++) box(ghot, .55, .04, .7, 0xfafaf9, -4.3 + i * .5, 1.1, -1.3, { ry: i * .3 }); sph(ghot, .4, 0x2563eb, -2.8, 1.5, -1.3);
box(ghot, 2.6, .5, 1, 0x7c2d12, 4.2, .35, -1.4); box(ghot, 2.6, 1.0, .35, 0x7c2d12, 4.2, .85, -1.9); sph(ghot, .35, M(0xfff1b0, null, 0xfde68a, .9), 0, 5.2, -1.5); cyl(ghot, .03, .03, 1.2, 0xfacc15, 0, 5.9, -1.5);
poster(ghot, ['MINISTRY', 'OF POST'], '#1e3a8a', '#fde68a', -5.4, 3.2, -2.9, 1.5, 1.9, 0); plant(ghot, 5.8, -2.2, 1.3); clock(ghot, 0, 5.4, -2.9); shaft(ghot, 0, 3, -1, .5); box(ghot, 3.2, .02, 1.2, 0xd4a017, 0, .02, 0);
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
const VIC = { shirtColor: '#111827', accent: '#e5e7eb', tag: 'VIC', hatType: 'tophat', hatColor: 0x0b0b0b, hairColor: 0x2b1b10 };
const DEAL = { shirtColor: '#92400e', accent: '#fde68a', tag: 'SCRAP', hairColor: 0x4b2e17 };
const vic1 = mkc(VIC, 'paris', [-.9, 1.7], .3), vic2 = mkc(VIC, 'hotel', [-1.2, 1.5], .4), dl2 = mkc(DEAL, 'hotel', [1.3, 1.4], -.45), cop = mkc({ shirtColor: '#1e3a8a', accent: '#fde68a', tag: 'POLICE', hatType: 'cap', hatColor: 0x1e3a8a }, 'hotel', [4.4, .8], -.4);
const vic3 = mkc(VIC, 'paris', [-.9, 1.7], .3); vic3.ox = 0; const dl3 = mkc({ shirtColor: '#065f46', accent: '#d1fae5', tag: 'DEALER' }, 'paris', [1.6, 1.4], -.5);
const CAST = { vic1, vic2, dl2, cop, dl3 };
const sold = new THREE.Group(); addToonMesh(sold, new THREE.BoxGeometry(.7, .4, .04), createToonMat(0xffffff, TEX.label('SOLD', '#dc2626', '#ffffff')), 1.06); sold.position.set(0, .05, .12); vic1.rightHand.add(sold);
const doc = new THREE.Group(); addToonMesh(doc, new THREE.BoxGeometry(.3, .02, .22), createToonMat(0xffffff, TEX.label('OFFICIAL', '#fef9c3', '#7f1d1d')), 1.06); doc.position.set(0, -.05, .1); vic2.rightHand.add(doc);
act(vic1, 0, 'hold_front', 'smirk'); act(vic1, 1.8, 'point_up', 'smirk'); act(vic1, 3.3, 'cheer', 'happy'); act(vic1, 4.5, 'idle', 'smirk');
act(vic2, 0, 'idle', 'smirk'); act(vic2, 5.6, 'hold_front', 'smirk'); act(vic2, 7.5, 'talk', 'smirk'); act(vic2, 10.0, 'point', 'smirk'); act(vic2, 12.3, 'talk', 'smirk'); act(vic2, 14.0, 'idle', 'smirk');
act(dl2, 0, 'idle', 'neutral'); act(dl2, 6.0, 'think', 'worried'); act(dl2, 10.4, 'panic', 'shocked'); act(dl2, 12.2, 'cheer', 'happy'); act(dl2, 14.3, 'facepalm', 'sad'); act(dl2, 16.2, 'shrug', 'worried');
act(cop, 0, 'idle', 'neutral'); act(cop, 15.0, 'wave', 'neutral'); act(cop, 17.0, 'idle', 'neutral');
act(dl3, 0, 'idle', 'neutral'); act(dl3, 18.6, 'cheer', 'happy'); act(dl3, 20.0, 'wave', 'happy');
act(vic3, 18.3, 'hold_front', 'smirk'); act(vic3, 19.8, 'cheer', 'happy');
CAST.vic3 = vic3; move(vic1, 4.6, 4.62, [-.9, 1.7], [70, 1.7]); vic3.home = [70, 1.7]; move(vic3, 18.0, 18.02, [70, 1.7], [-.9, 1.7]); face(vic3, 18.1, .3);
const sold2 = sold.clone(); vic3.rightHand.add(sold2);
const SHOTS = [
  shot(0, 2.6, 'paris', 'low', -.3, { fov: 62 }),
  shot(2.6, 4.8, 'paris', 'custom', 0, { a: [[-1.5, 2.2, 10.5], [1.0, 4.4, 0]], b: [[0.5, 2.6, 9.0], [1.4, 4.2, 0]], fov: 62 }),
  shot(4.8, 8.6, 'hotel', 'wide', 0, { roll0: .03 }),
  shot(8.6, 11.6, 'hotel', 'close', -1.2, { fov: 52 }),
  shot(11.6, 14.0, 'hotel', 'med', 1.3, { fov: 64 }),
  shot(14.0, 18.2, 'hotel', 'wide', 2.0, { roll0: -.04 }),
  shot(18.2, 20.99, 'paris', 'med', .3, { fov: 66 })
];
function updateWorld(t, sh) { }

dl3.home = [70, 1.4]; move(dl3, 18.0, 18.02, [70, 1.4], [1.6, 1.4]); face(dl3, 18.1, -.5);
