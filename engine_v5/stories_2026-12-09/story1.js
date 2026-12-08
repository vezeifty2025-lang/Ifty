const BADGES = [
  { t0: .1, t1: 3.4, text: 'CATS LAND ON FEET', color: '#ffd23f' },
  { t0: 3.55, t1: 4.4, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 4.6, t1: 6.9, text: 'FLEXIBLE SPINE', color: '#5ab8ff' },
  { t0: 7.0, t1: 10.8, text: 'TWIST BOTH HALVES', sub: 'opposite directions + inner ear', color: '#7CFC8A' },
  { t0: 10.9, t1: 13.2, text: 'NEEDS 1-2 FEET', color: '#ff7a8a' },
  { t0: 13.6, t1: 15.3, text: 'STILL CAN HURT', color: '#fb923c' }
];
const lv = mkScene('living', 0, { bg: 0xfde8c8, key: 1.1, amb: .62, fogNear: 25, fogFar: 70 });
room(lv, TEX.wood('#c68a4e', '#a9703a', [5, 5]), TEX.wall('#fcd9a8', [4, 2]));
windowSky(lv, -3.6, 3.0, -3.5, 2.4, 1.8, '#60a5fa', '#e0f2fe'); windowSky(lv, 3.8, 3.0, -3.5, 2.2, 1.7, '#60a5fa', '#e0f2fe');
poster(lv, ['HOME', 'SWEET'], '#fef3c7', '#9a3412', .1, 3.1, -3.5, 1.3, 1.6, 0); shelf(lv, -1.2, 2.2, -3.4, 6, 2.0); shelf(lv, 1.4, 2.2, -3.4, 5, 2.0);
box(lv, 3.4, .1, 2.4, T.stripes('#ef4444', '#fecaca', [3, 1]), 0, .03, .4); box(lv, 3.0, .6, .9, 0x7c3aed, -3.4, .3, -1.6); box(lv, 3.0, .9, .25, 0x6d28d9, -3.4, .75, -2.0); box(lv, .9, .5, .9, 0xa78bfa, -2.2, .25, -1.6);
plant(lv, 4.6, -1.8, 1.3); plant(lv, -5.2, -2.6, 1.1); clock(lv, 5.4, 4.5, -3.5); box(lv, .9, 1.9, .9, 0x92400e, 3.8, .95, -2.4); box(lv, 1.2, .08, 1.2, 0xb45309, 3.8, 1.9, -2.4); shaft(lv, -3.4, 5.4, -2.6, .5);
box(lv, 1.2, .22, 1.2, 0xfb7185, 0, .12, 2.4);
const cat1 = catMesh(lv, -.74, 1.25, 1.9, .6, 0xea7a14, -.5); cat1.fr.rotation.x = Math.PI; cat1.bk.rotation.x = Math.PI;
const mia = mkc({ shirtColor: '#ec4899', accent: '#fdf2f8', tag: 'MIA', hairColor: 0x7c2d12 }, 'living', [-1.3, 1.4], .1);
const lb = mkScene('lab', 200, { bg: 0x1e293b, key: 1, amb: .6 });
room(lb, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), T.panel('#1e3a8a', [6, 2]));
bigScreen(lb, -3.8, 3.2, -3.5, 3.0, 1.8, 'SPINE', '#22d3ee'); bigScreen(lb, 4.0, 3.2, -3.5, 2.6, 1.6, 'INNER EAR', '#4ade80'); sign(lb, 'CAT PHYSICS LAB', '#0f172a', '#facc15', 0, 5.3, -3.5, 4.6, .8);
cyl(lb, .7, .8, .9, 0x475569, 1.2, .45, -.3); const cat2 = catMesh(lb, 1.2, 1.45, -.3, 1.1, 0xea7a14, 0);
deskSet(lb, -5.2, -2.4, 'DATA', '#22d3ee'); deskSet(lb, 5.6, -2.4, 'DATA', '#fbbf24'); poster(lb, ['TWIST', 'TEST'], '#0f172a', '#facc15', -7, 3.0, -3.5, 1.3, 1.7, 0); plant(lb, 7, -2, 1.1); clock(lb, 7, 4.6, -3.5);
ruler(lb, 3.3, 1.0, 2.2); sign(lb, '1-2 FT', '#0b1020', '#7CFC8A', 3.3, 2.6, 1.0, 1.0, .4); box(lb, 1.6, .25, 1.2, 0xfb7185, 2.2, .13, 1.8); shaft(lb, 0, 5.6, -1, .4);
const cat3 = catMesh(lb, 2.2, 2.2, 1.8, .7, 0xea7a14, 0); cat3.visible = false;
const doc = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'DR', glasses: true, hairColor: 0x1f2937 }, 'lab', [-1.6, 1.5], .25);
const vt = mkScene('vet', 400, { bg: 0xbfe6f5, key: 1, amb: .65 });
room(vt, TEX.tiles('#f1f5f9', '#cbd5e1', [8, 8]), T.panel('#0e7490', [6, 2]));
poster(vt, ['CAUTION', 'HIGH FALLS'], '#fef2f2', '#b91c1c', -3.6, 3.1, -3.5, 1.5, 1.8, 0); poster(vt, ['PET', 'CARE'], '#ecfeff', '#0e7490', 3.6, 3.1, -3.5, 1.3, 1.7, 0); sign(vt, 'VET CLINIC', '#0f172a', '#7dd3fc', 0, 5.2, -3.5, 4.2, .8);
box(vt, 1.0, .7, .8, 0xe2e8f0, .05, .45, .2); box(vt, 1.1, .08, .9, 0x94a3b8, .05, .82, .2); box(vt, 2.0, 2.2, .6, 0x94a3b8, -5.2, 1.1, -2.6); box(vt, 2.0, 2.2, .6, 0x94a3b8, 5.0, 1.1, -2.6);
plant(vt, 6.6, -2, 1.2); clock(vt, 6.6, 4.6, -3.5); shelf(vt, -2.0, 2.4, -3.4, 6, 2.0); box(vt, .8, .5, .8, TEX.label('FIRST AID', '#fff', '#dc2626'), 3.0, 2.6, -3.3); shaft(vt, 2, 5.4, -2, .5);
const cat4 = catMesh(vt, .05, 1.1, .2, .7, 0xea7a14, -.3); box(cat4, .6, .12, .12, 0xffffff, .5, .02, .35); 
const mia2 = mkc({ shirtColor: '#ec4899', accent: '#fdf2f8', tag: 'MIA', hairColor: 0x7c2d12 }, 'vet', [-1.4, 1.8], .3);
const vet = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'VET', glasses: true, hairColor: 0x374151 }, 'vet', [1.5, 1.8], -.3);
const CAST = { mia, doc, mia2, vet };
act(mia, 0, 'hold_front', 'happy'); act(mia, 2.0, 'point', 'smirk'); act(mia, 3.0, 'cheer', 'shocked');
act(doc, 0, 'idle', 'neutral'); act(doc, 3.6, 'think', 'worried'); act(doc, 4.9, 'point', 'happy'); act(doc, 6.8, 'talk', 'happy'); act(doc, 9.4, 'point_up', 'smirk'); act(doc, 11.0, 'point', 'happy');
act(mia2, 0, 'idle', 'neutral'); act(mia2, 13.7, 'think', 'worried'); act(vet, 0, 'idle', 'neutral'); act(vet, 13.8, 'shrug', 'worried');
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
ANIM.push(t => {
  const u = ez((t - 2.4) / .55), v = ez((t - 2.55) / .6), d = (t - 2.4) / .75;
  if (t < 2.4) cat1.position.set(-.74, 1.25 + Math.sin(t * 9) * .01, 1.9); else { const q = Math.min(1, d); cat1.position.set(-.74 + .74 * q, 1.25 - (1.25 - .35) * q * q, 1.9 + .4 * q); }
  cat1.fr.rotation.x = Math.PI * (1 - u); cat1.bk.rotation.x = Math.PI * (1 - v); cat1.visible = true;
  const w = ez((t - 6.6) / 1.6), w2 = ez((t - 7.6) / 1.5); cat2.fr.rotation.x = (t < 6.6 ? .1 : Math.PI * w * (t < 9.4 ? 1 : 1)) ; cat2.bk.rotation.x = t < 7.6 ? 0 : -Math.sin(w2 * Math.PI) * .6; cat2.rotation.y = t > 5 ? Math.sin(t * .8) * .3 : 0;
  cat3.visible = t > 11.0 && t < 13.6; { const q = Math.min(1, Math.max(0, (t - 11.4) / .7)); cat3.position.set(2.2, 2.2 - (2.2 - .28) * q * q, 1.8); cat3.fr.rotation.x = Math.PI * (1 - ez((t - 11.45) / .3)); cat3.bk.rotation.x = Math.PI * (1 - ez((t - 11.55) / .3)); }
  cat4.tail.rotation.z = 1.0 + Math.sin(t * 6) * .3;
});
const SHOTS = [
  shot(0, 3.5, 'living', 'custom', 0, { a: [[-2.4, 2.0, 6.2], [-.6, 1.5, 1.7]], b: [[-.6, 1.9, 6.4], [-.3, 1.0, 2.0]], fov: 58, shake: [2.6, .3, .03] }),
  shot(3.5, 6.4, 'lab', 'custom', 0, { a: [[2.4, 2.6, 6.6], [-1.4, 1.7, 1]], b: [[.8, 2.4, 5.6], [-1.2, 1.9, 1]], fov: 58, roll0: .04 }),
  shot(6.4, 9.0, 'lab', 'custom', 0, { a: [[-1.2, 2.4, 5.4], [1.2, 1.6, -.3]], b: [[.4, 2.0, 4.0], [1.2, 1.55, -.3]], fov: 56 }),
  shot(9.0, 10.9, 'lab', 'custom', 0, { a: [[-.8, 2.4, 5.2], [-.6, 1.8, 1.2]], b: [[-.2, 2.4, 4.6], [-.2, 1.8, 1.0]], fov: 56, roll0: -.05 }),
  shot(10.9, 13.7, 'lab', 'custom', 0, { a: [[1.0, 2.8, 6.4], [2.7, 1.5, 1.4]], b: [[2.2, 2.4, 5.4], [2.7, 1.2, 1.8]], fov: 58 }),
  shot(13.7, 15.4, 'vet', 'custom', 0, { a: [[0, 3.0, 8.2], [0, 1.4, .8]], b: [[0, 2.7, 7.0], [0, 1.4, .8]], fov: 60, roll0: .04 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
