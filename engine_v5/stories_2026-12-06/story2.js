const BADGES = [
  { t0: .1, t1: 2.6, text: '68 YEARS OF HICCUPS', color: '#ffd23f' },
  { t0: 2.7, t1: 3.9, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 4.1, t1: 8.5, text: '1922', sub: 'a hog on the farm', color: '#5ab8ff' },
  { t0: 8.7, t1: 11.7, text: 'TINY BLOOD VESSEL?', sub: 'doctors guessed', color: '#ff7a8a' },
  { t0: 11.9, t1: 16.9, text: '400,000,000 HICCUPS', sub: '20-40 a minute', color: '#ff9f43' },
  { t0: 17.2, t1: 20.8, text: '1990: STOPPED', color: '#7CFC8A' }
];
function hog(g, x, z, s) { const p = new THREE.Group(); p.position.set(x, 0, z); p.scale.setScalar(s || 1); g.add(p); place(p, new THREE.SphereGeometry(.7, 18, 14), M(0xf9a8d4), 0, .7, 0).scale.x = 1.5; place(p, new THREE.SphereGeometry(.38, 14, 12), M(0xf9a8d4), .95, .75, 0); place(p, new THREE.CylinderGeometry(.16, .16, .16, 12), M(0xf472b6), 1.28, .72, 0, { rz: Math.PI / 2 }); for (const dz of [-.3, .3]) for (const dx of [-.6, .6]) place(p, new THREE.CylinderGeometry(.09, .09, .5, 8), M(0xf9a8d4), dx, .25, dz); return p; }
const gb = mkScene('barn', 0, { bg: 0xe9d5a8, key: 1.15, amb: .85 });
floorP(gb, T.ground('#a8895a', '#8a6d3f', [6, 6]), 28, 28); wallP(gb, TEX.wood('#9a3412', '#7c2d12', [6, 3]), 24, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 6; i++) box(gb, 1.0, .8, .9, T.stripes('#eab308', '#ca8a04', [3, 1]), -5.2 + (i % 3) * 1.1, .4 + Math.floor(i / 3) * .8, -2.8); crates(gb, 4.2, -2.8, 'FARM', 4); hog(gb, 2.2, -1.1, .9); box(gb, .1, 1.2, 4, 0x78350f, -2.4, .6, -.4); box(gb, .1, 1.2, 4, 0x78350f, 5.8, .6, -.4);
sign(gb, 'FARM 1922', '#78350f', '#fef3c7', 0, 4.6, -3.5, 3.4, .8); windowSky(gb, -1.6, 3.2, -3.55, 2.0, 1.4, '#7dd3fc', '#fef9c3'); clock(gb, 3.4, 3.6, -3.5); plant(gb, -6.0, -2.2, 1.2); shaft(gb, 0, 3.6, -1, .3); sunMoon(gb, 7, 7, -13, 1.1, 0xfef3c7);
const gdoc = mkScene('clinic', 200, { bg: 0xd2e7f0, key: 1.15, amb: .88 });
floorP(gdoc, TEX.tiles('#e0f2fe', '#bae6fd', [8, 8]), 28, 28); wallP(gdoc, T.panel('#bae6fd', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
bigScreen(gdoc, -2.2, 3.0, -3.5, 2.6, 1.3, 'X-RAY', '#38bdf8'); poster(gdoc, ['BRAIN', 'GUESS'], '#f0f9ff', '#0369a1', 1.4, 3.2, -3.5, 1.4, 1.8, 0); sign(gdoc, 'DOCTOR 1922', '#0369a1', '#e0f2fe', 4.4, 4.6, -3.5, 3.4, .8); shelf(gdoc, -5.2, 2.2, -3.4, 6, 1.9); deskSet(gdoc, 4.0, -2.4, 'NOTES', '#38bdf8'); clock(gdoc, 6.3, 3.6, -3.5); plant(gdoc, -6.2, -2.0, 1.2); shaft(gdoc, 0, 3.6, -1, .3);
const gk = mkScene('kitchen', 400, { bg: 0xf3e6c8, key: 1.15, amb: .88 });
floorP(gk, TEX.wood('#a77b4f', '#8f6840', [5, 5]), 28, 28); wallP(gk, T.panel('#fde68a', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
bigScreen(gk, -2.0, 3.0, -3.5, 3.0, 1.4, 'HIC! x400M', '#facc15'); box(gk, 3.4, 1.0, 1.2, 0x9ca3af, 3.8, .5, -2.7); box(gk, 3.6, .1, 1.3, 0xe5e7eb, 3.8, 1.05, -2.7); cyl(gk, .4, .4, .5, 0xf97316, 3.4, 1.35, -2.7); cyl(gk, .4, .4, .5, 0xfef3c7, 4.4, 1.35, -2.7);
poster(gk, ['1990', 'THE END'], '#fff7ed', '#c2410c', 1.6, 3.2, -3.5, 1.4, 1.8, 0); clock(gk, 6.2, 3.6, -3.5); shelf(gk, -5.4, 2.2, -3.4, 6, 1.9); windowSky(gk, -4.0, 3.3, -3.55, 1.8, 1.3, '#7dd3fc', '#fef9c3'); plant(gk, -6.2, -2.0, 1.2); plant(gk, 6.4, -.6, 1.2); shaft(gk, 0, 3.6, -1, .3);
const charles = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'CHARLES', hatType: 'cap', hatColor: 0x78350f }, 'barn', [-1.2, 1.5], .3);
const farmer2 = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'NEIGHBOR', hairColor: 0x3b2314 }, 'barn', [3.8, 1.3], -.3);
const charles2 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'CHARLES', hatType: 'cap', hatColor: 0x78350f }, 'clinic', [-.6, 1.5], .3);
const doc = mkc({ shirtColor: '#f8fafc', accent: '#0ea5e9', tag: 'DOCTOR', hairColor: 0x1f2937, glasses: true }, 'clinic', [1.6, 1.3], -.3);
const charles3 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'CHARLES', hatType: 'cap', hatColor: 0x78350f }, 'kitchen', [-.4, 1.5], .3);
const friend = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'FRIEND', hairColor: 0x7c2d12 }, 'kitchen', [2.2, 1.3], -.3);
const CAST = { charles, farmer2, charles2, doc, charles3, friend };
act(charles, 0, 'panic', 'shocked'); act(charles, 2.7, 'shrug', 'worried'); act(charles, 4.3, 'point', 'worried'); act(charles, 6.6, 'panic', 'shocked'); act(farmer2, 0, 'idle', 'neutral'); act(farmer2, 3.2, 'point_up', 'shocked'); act(farmer2, 7.4, 'facepalm', 'worried');
act(doc, 8.6, 'think', 'neutral'); act(charles2, 8.6, 'panic', 'worried'); act(doc, 10.0, 'point_up', 'neutral'); act(charles2, 10.8, 'shrug', 'sad');
act(charles3, 11.8, 'panic', 'shocked'); act(friend, 11.8, 'point_up', 'shocked'); act(charles3, 13.6, 'facepalm', 'sad'); act(friend, 14.0, 'shrug', 'worried'); act(charles3, 15.8, 'panic', 'worried');
act(charles3, 17.3, 'think', 'shocked'); act(friend, 17.3, 'idle', 'neutral'); act(charles3, 19.0, 'cheer', 'happy'); act(friend, 19.2, 'cheer', 'happy');
const SHOTS = [
  shot(0, 2.7, 'barn', 'med', -1.1, { fov: 60 }),
  shot(2.7, 4.1, 'barn', 'close', -1.1),
  shot(4.1, 8.6, 'barn', 'wide', .4, { roll0: .03, shake: [6.5, .5, .04] }),
  shot(8.6, 11.8, 'clinic', 'wide', .5, { fov: 58 }),
  shot(11.8, 14.8, 'kitchen', 'wide', .9, { fov: 60 }),
  shot(14.8, 17.2, 'kitchen', 'wide', .9, { roll0: -.03 }),
  shot(17.2, 21.1, 'kitchen', 'close', -.4)
];
function updateWorld(t, sh) { }
