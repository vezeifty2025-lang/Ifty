const BADGES = [
  { t0: .1, t1: 4.9, text: 'NASA VS AUSTRALIA', color: '#ffd23f' },
  { t0: 5.1, t1: 6.5, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.7, t1: 10.8, text: 'JULY 1979', sub: 'Skylab breaks up', color: '#5ab8ff' },
  { t0: 11.0, t1: 13.5, text: 'FINE: $400', sub: 'for littering', color: '#ff7a8a' },
  { t0: 13.7, t1: 14.9, text: 'NEVER PAID', color: '#ff5a4f' },
  { t0: 15.1, t1: 18.7, text: '30 YEARS LATER', sub: 'a radio host paid', color: '#7CFC8A' }
];
const gn = mkScene('nasa', 0, { bg: 0x2a3b66, key: .9, amb: .55 });
floorP(gn, TEX.tiles('#334155', '#1e293b', [8, 8]), 28, 28); wallP(gn, T.panel('#1e3a8a', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
bigScreen(gn, -2.6, 3.2, -3.5, 3.0, 1.7, 'SKYLAB', '#4ade80'); bigScreen(gn, 1.6, 3.2, -3.5, 2.6, 1.5, 'ORBIT', '#f87171'); bigScreen(gn, 4.8, 3.0, -3.5, 1.8, 1.2, 'T-0', '#facc15');
sign(gn, 'NASA', '#1d4ed8', '#f8fafc', 0, 5.2, -3.5, 2.4, .8); deskSet(gn, -3.6, -2.3, 'DATA', '#22d3ee'); deskSet(gn, 3.4, -2.3, 'DATA', '#fbbf24'); chair(gn, -3.6, -1.3, 0x1e293b); chair(gn, 3.4, -1.3, 0x1e293b);
const sk0 = skylabMesh(gn, .1, 1.1, -2.2, .38); poster(gn, ['SKYLAB', '1973'], '#0f172a', '#facc15', -6.2, 3.0, -3.4, 1.3, 1.7, 0); clock(gn, 6.4, 4.2, -3.5); plant(gn, 6.6, -1.5, 1.1); plant(gn, -6.6, -1.8, 1.1);
const ge = mkScene('esperance', 200, { bg: 0xf3d6a2, key: .95, amb: .5 });
floorP(ge, T.ground('#c1692b', '#8c4a12', [8, 8]), 44, 44); wallP(ge, TEX.sky('#4aa3e8', '#fbe6b8'), 60, 18, 0, 8, -11, 0);
box(ge, 14, .02, 2.4, 0x5b5f66, 0, .02, -.8); box(ge, 14, .03, .12, 0xfde047, 0, .04, -.8);
house(ge, -4.6, -4.8, 3, 2.4, 0xb45309, false, 2); house(ge, -.2, -5.2, 3.2, 2.2, 0x0e7490, false, 2); house(ge, 4.4, -4.9, 3, 2.6, 0xa16207, false, 2);
sign(ge, 'ESPERANCE', '#7c2d12', '#fef3c7', 0, 5.4, -8.5, 4.0, .9); sign(ge, 'SHIRE HALL', '#14532d', '#ecfccb', -4.6, 3.3, -3.95, 2.4, .6); box(ge, .1, 3, .1, 0x6b4423, 6.8, 1.5, -2.8); box(ge, 1.4, .08, .08, 0x6b4423, 6.8, 2.9, -2.8); palm(ge, -7.5, -3.2, 1.2); palm(ge, 7.8, -4.2, 1.1); bench(ge, 2.3, -2.5); cyl(ge, .06, .06, 3, 0x9ca3af, -2.4, 1.5, -3.0); sph(ge, .18, 0xfef08a, -2.4, 3.1, -3.0, {});
place(ge, new THREE.SphereGeometry(1.2, 16, 12), M(0xfff1b8, null, 0xfde68a, 1), 8, 8.5, -10, { edges: false });
const DEB = debris(ge, 16, -6, 6, -3.8, -.4); const sk1 = skylabMesh(ge, 0, 6.8, -3, 1.0);
const gr = mkScene('radio', 400, { bg: 0x3b2a4a, key: .9, amb: .55 });
floorP(gr, TEX.wood('#7c5a3a', '#6b4a2c', [4, 4]), 28, 28); wallP(gr, T.panel('#4c1d95', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
neon(gr, 'ON AIR', 0, 4.4, -3.4, 2.8, .9, '#fb7185'); neon(gr, 'HIGHWAY RADIO', -4.6, 3.2, -3.4, 3.6, .8, '#38bdf8'); box(gr, 3.2, .1, 1.1, TEX.wood('#8b5a2b', '#7a4a22', [1, 1]), 0, .85, 1.6); for (const dx of [-1.4, 1.4]) box(gr, .1, .85, .9, 0x374151, dx, .42, 1.6);
cyl(gr, .03, .03, .5, 0x111827, 0, 1.13, 1.55); sph(gr, .09, 0x111827, 0, 1.42, 1.55, {}); cyl(gr, .3, .3, .1, 0x1e1b4b, 3.6, .05, -2.6); for (const sx of [-6, 6]) box(gr, 1, 1.8, .8, 0x111827, sx, .9, -2.8);
box(gr, 2.6, 1.5, .08, TEX.label('$400 CHEQUE', '#fef9c3', '#14532d'), 4.8, 2.7, -3.4, {}); clock(gr, -2.2, 4.4, -3.5); chair(gr, 0, .55, 0x7f1d1d); plant(gr, 6.4, -2, 1.1); plant(gr, -6.5, -1.6, 1.1); shelf(gr, -2.4, 2.2, -3.4, 6, 2);
const nasaGuy = mkc({ shirtColor: '#f8fafc', accent: '#1d4ed8', tag: 'NASA', hairColor: 0x1f2937, glasses: true }, 'nasa', [-.6, 1.4], .25);
const prez = mkc({ shirtColor: '#15803d', accent: '#ecfccb', tag: 'SHIRE', hatType: 'tophat', hatColor: 0x7c2d12 }, 'esperance', [-.4, 1.5], .2);
const host = mkc({ shirtColor: '#7c3aed', accent: '#ede9fe', tag: 'RADIO', hatType: 'beanie', hatColor: 0xfb7185, glasses: true }, 'radio', [0, .55], 0);
const fan = mkc({ shirtColor: '#0ea5e9', accent: '#e0f2fe', tag: 'FAN', hatType: 'cap', hatColor: 0xfacc15 }, 'radio', [2.3, 1.7], -.2);
const ticket = new THREE.Group(); place(ticket, new THREE.BoxGeometry(.5, .35, .03), M(0xffffff, TEX.label('FINE $400', '#fef9c3', '#b91c1c')), 0, 0, 0, { edges: false }); ticket.position.set(0, -.05, .12); prez.rightHand.add(ticket);
const CAST = { nasaGuy, prez, host, fan };
act(nasaGuy, 0, 'point_up', 'shocked'); act(nasaGuy, 1.7, 'panic', 'panic'); act(nasaGuy, 3.0, 'facepalm', 'worried'); act(nasaGuy, 13.7, 'shrug', 'smirk');
act(prez, 2.7, 'hold_front', 'smirk'); act(prez, 5.2, 'talk', 'neutral'); act(prez, 7.0, 'panic', 'shocked'); act(prez, 10.9, 'hold_front', 'angry'); act(prez, 12.0, 'point', 'smirk');
act(host, 15.0, 'sit_talk', 'happy'); act(host, 17.2, 'sit_point', 'happy'); act(fan, 15.0, 'wave', 'happy'); act(fan, 17.5, 'cheer', 'happy');
ANIM.push(t => { sk1.visible = t > 5.8 && t < 7.7; sk1.rotation.z = t * 1.6; sk1.position.y = 6.8 - Math.max(0, t - 6.4) * 1.0; sk0.rotation.y = t * .8;
  for (const d of DEB) { const u = clamp01((t - 7.2 - d.d * .5) / (1.5 * d.sp)); d.m.visible = t > 7.0; d.m.position.y = 15 - (15 - .2) * u * u; d.m.rotation.x = d.r * (1 - u); d.m.rotation.z = d.r * .7 * (1 - u); } });
const SHOTS = [
  shot(0, 2.7, 'nasa', 'wide', -.5, { fz: 1 }),
  shot(2.7, 5.1, 'esperance', 'wide', -.4, { fz: 1.4 }),
  shot(5.1, 6.9, 'esperance', 'wide', -.4, { fz: 1.4, fov: 60 }),
  shot(6.9, 10.9, 'esperance', 'far', 0, { fz: 0, shake: [.9, 1.2, .05], roll0: -.04 }),
  shot(10.9, 13.7, 'esperance', 'wide', -.4, { fz: 1.4, roll0: .04 }),
  shot(13.7, 15.0, 'nasa', 'med', -.5, { fz: 1.4 }),
  shot(15.0, 18.82, 'radio', 'wide', 1.0, { fz: 1 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
