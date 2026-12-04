const BADGES = [
  { t0: .1, t1: 2.7, text: '20 SECONDS EARLY', color: '#ffd23f' },
  { t0: 2.9, t1: 5.4, text: 'COMPANY APOLOGIZED', color: '#ff5a4f' },
  { t0: 7.2, t1: 11.7, text: 'NOV 2017', sub: 'Tsukuba Express, Japan', color: '#5ab8ff' },
  { t0: 11.9, t1: 13.5, text: '9:44:20', sub: 'actual departure', color: '#ff5a4f' },
  { t0: 13.6, t1: 15.0, text: '9:44:40', sub: 'scheduled', color: '#7CFC8A' },
  { t0: 15.1, t1: 18.8, text: 'SORRY', sub: 'for the inconvenience', color: '#ffd23f' },
  { t0: 19.0, t1: 24.2, text: '20 SEC = A MISTAKE', color: '#ff5a4f' }
];
const gs = mkScene('station', 0, { bg: 0xbcd7f2, key: 1.15, amb: .8 });
floorP(gs, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 28, 28); wallP(gs, T.panel('#8aa4c8', [8, 2]), 24, 7, 0, 3.5, -4.2, 0);
const trn = trainCar(gs, 2, 0, -2.4, 7, 0x1e3a8a, 0xf8fafc); rails(gs, -3.4, 24);
box(gs, 24, .06, .25, T.stripes('#facc15', '#111827', [30, 1]), 0, .03, -.6); neon(gs, 'TSUKUBA', -3.6, 4.2, -4.0, 3.2, .8, '#38bdf8');
clock(gs, 3.2, 3.6, -4.0); bigScreen(gs, -.2, 3.2, -4.0, 2.2, 1.0, '9:44:40', '#4ade80'); vending(gs, -5.2, -3.0); bench(gs, -3.4, -3.3); bench(gs, 4.8, 2.2); plant(gs, 6.0, -2.6, 1.2); shaft(gs, 0, 3.4, -1, .3);
const goff = mkScene('office', 200, { bg: 0xd9c9ae, key: 1.1, amb: .8 });
floorP(goff, TEX.wood('#a77b4f', '#8f6840', [5, 5]), 28, 28); wallP(goff, T.panel('#e5dccb', [6, 2]), 20, 7, 0, 3.5, -3.4, 0);
deskSet(goff, 2.4, -1.9, 'REPORT', '#f87171'); deskSet(goff, -2.4, -2.0, 'LOG', '#4ade80'); poster(goff, ['SORRY', '20 SEC'], '#fef3c7', '#b91c1c', 0, 3.2, -3.3, 1.5, 1.9, 0); clock(goff, 4.6, 3.6, -3.3); shelf(goff, -4.2, 2.2, -3.2, 6, 2.0); plant(goff, 5.6, -2.4, 1.2); windowSky(goff, -1.8, 3.4, -3.35, 2.0, 1.4); sign(goff, 'RAILWAY OFFICE', '#1e3a8a', '#e0f2fe', 1.4, 4.7, -3.3, 3.2, .8); shaft(goff, 0, 3.3, -1, .3);
const gcl = mkScene('clockroom', 400, { bg: 0x1a2744, key: 1.0, keyColor: 0xdbeafe, amb: .8 });
floorP(gcl, TEX.tiles('#334155', '#1e293b', [8, 8]), 28, 28); wallP(gcl, T.panel('#1e2f55', [6, 2]), 20, 7, 0, 3.5, -3.4, 0);
cyl(gcl, 1.6, 1.6, .2, T.clockface(), 0, 3.6, -3.2, { rx: Math.PI / 2 }); bigScreen(gcl, -3.8, 2.6, -3.2, 2.0, 1.2, '+20s', '#f87171'); bigScreen(gcl, 3.8, 2.6, -3.2, 2.0, 1.2, 'SORRY', '#facc15'); for (let i = 0; i < 5; i++) box(gcl, .5, .5, .5, TEX.label('JP', '#0b1020', '#f472b6'), -4 + i * 2, .25, -2.4); plant(gcl, -5.8, -2.2, 1.2); plant(gcl, 5.8, -2.2, 1.2); shaft(gcl, 0, 3.4, -1, .3);
const driver = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'DRIVER', hatType: 'cap', hatColor: 0x1e3a8a }, 'station', [-.6, 1.4], .3);
const rider = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'RIDER', hairColor: 0x3b2314 }, 'station', [2.6, 1.2], -.3);
const chief = mkc({ shirtColor: '#111827', accent: '#facc15', tag: 'CHIEF', hairColor: 0x111827, glasses: true }, 'office', [.2, 1.4], 0);
const staff = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'STAFF', hairColor: 0x3b2314 }, 'office', [2.4, .5], -.4);
const boss2 = mkc({ shirtColor: '#111827', accent: '#facc15', tag: 'CHIEF', hairColor: 0x111827, glasses: true }, 'clockroom', [-.6, 1.4], .3);
const pass2 = mkc({ shirtColor: '#0ea5e9', accent: '#f0f9ff', tag: 'RIDER', hairColor: 0x3b2314 }, 'clockroom', [2.2, 1.0], -.3);
const CAST = { driver, rider, chief, staff, boss2, pass2 };
act(driver, 0, 'hold_front', 'happy'); act(driver, 2.7, 'shrug', 'worried'); act(driver, 5.4, 'think', 'worried'); act(driver, 7.2, 'point', 'neutral'); act(driver, 11.9, 'panic', 'shocked'); act(driver, 14.2, 'facepalm', 'worried');
act(rider, 0, 'idle', 'neutral'); act(rider, 3.0, 'point_up', 'shocked'); act(rider, 8.0, 'think', 'neutral'); act(rider, 12.4, 'shrug', 'worried'); act(rider, 14.2, 'wave', 'sad');
act(chief, 0, 'idle', 'neutral'); act(chief, 15.0, 'facepalm', 'sad'); act(chief, 16.4, 'talk', 'worried'); act(chief, 17.8, 'shrug', 'sad'); act(staff, 15.0, 'talk', 'worried'); act(staff, 17.0, 'think', 'worried');
act(boss2, 18.9, 'point_up', 'shocked'); act(boss2, 20.6, 'facepalm', 'worried'); act(boss2, 22.4, 'shrug', 'sad'); act(pass2, 18.9, 'idle', 'neutral'); act(pass2, 20.0, 'shrug', 'neutral'); act(pass2, 22.0, 'cheer', 'happy');
const SHOTS = [
  shot(0, 2.69, 'station', 'med', -.4, { fov: 60 }),
  shot(2.69, 5.44, 'station', 'high', .6),
  shot(5.44, 7.14, 'station', 'close', -.5),
  shot(7.14, 11.79, 'station', 'wide', .8, { roll0: .03 }),
  shot(11.79, 15.0, 'station', 'low', .2, { fov: 60, shake: [2.4, .5, .04] }),
  shot(15.0, 18.93, 'office', 'med', 1.0, { fov: 58 }),
  shot(18.93, 21.9, 'clockroom', 'med', .6, { roll0: -.04 }),
  shot(21.9, 24.52, 'clockroom', 'wide', .6)
];
function updateWorld(t, sh) { const u = Math.max(0, Math.min(1, (t - 12.0) / 2.6)); trn.position.x = 2 + u * u * 26; }
