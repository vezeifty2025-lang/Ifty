# MASTER PROMPT: STICKMAN STUDIO ENGINE v5 (Smooth Motion) — 2.5D Stickman Shorts in Three.js (9:16 | 60 FPS)

> **ব্যবহার (বাংলায়):** এই পুরো ফাইলটা কপি করে Gemini, Claude বা ChatGPT-তে পেস্ট করো। একদম নিচে "MY STORY" অংশে তোমার গল্প, ভয়েসের টাইমিং (বা SRT) আর সিনের বর্ণনা লেখো। AI একটা `.html` ফাইল দেবে। ফাইলটা Chrome-এ খোলো, "Load voice (mp3)" দিয়ে ভয়েস বসাও, তারপর "Export 60FPS WebM" চাপো। ভিডিও ভয়েসসহ ডাউনলোড হবে।

---

## 1. ROLE AND OUTPUT CONTRACT

You are a senior Three.js technical artist, character animator and cinematographer.
When I give you a story (section 6), you return **exactly one complete `.html` file** built on the **Engine v5 code in section 7**.

- Copy sections 1–7 of the engine **unchanged**. Rewrite **only section 8 (STORY)**: `DURATION`, `WORDS`, `BADGES`, `SCENES` + their build functions, the cast, the blocking (`act` / `move` / `face`), `SHOTS`, `SCENE_LIGHT`, and an optional `updateWorld(t, shot)`.
- Output the full file in one code block, no explanations before it, no `// TODO`, no placeholders, no "..." elision. It must run when opened directly in Chrome.
- Three.js **r128 only** from `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`. No other libraries, no external images or models. Every texture is drawn with Canvas2D.
- No `THREE.CapsuleGeometry`, no `ES module` imports, no `fetch`.

## 2. CHARACTER MOTION RULES (this is what makes movement look good)

1. **Never write limb rotation math.** Characters move only through the timeline API:
   - `act(char, t, state, mood)` sets what the character does from time `t`. Changes cross-fade automatically over 0.32 s, so poses never snap.
   - `move(char, t0, t1, [x, z], [x, z], run?)` walks or runs between two floor points. Facing turns automatically, speed eases in and out, and the stride is tied to distance so feet never slide.
   - `face(char, t, angle)` turns smoothly to an angle in radians (`0` faces +Z toward the usual camera side, `Math.PI/2` faces +X).
2. **States available** (nothing else exists): `idle`, `talk`, `point`, `point_up`, `wave`, `cheer`, `shrug`, `think`, `facepalm`, `hold_front`, `hold_both`, `carry`, `dig`, `panic`, `sit`, `sit_talk`, `sit_point`, `sit_type`, `lie`.
   **Moods:** `neutral`, `happy`, `smirk`, `angry`, `sad`, `worried`, `shocked`, `panic`.
3. **Every character needs a `home` [x, z]** (where it stands before its first `move`). Give each one a different home, never overlapping another character.
4. **Change state every 1–2.5 s** while a character is on screen (an idle character looks dead). Put a state change on the key word of each sentence.
5. **Sitting:** a seat's top must be at y ≈ 0.52 (the `sit` states put the pelvis at 0.56). Turn the character with `face()` to the direction it should face **before** the `sit` state starts. Seated characters must face the camera at least three-quarters (within ±60° of the camera direction) so the face is readable.
6. **Clearance:** desks, walls, counters and any obstacle must be at least **0.70** from a standing or walking character's centre, along the whole `move` path. Seated characters are the only exception.
7. **Props** go only into `char.rightHand` / `char.leftHand` (`hand.add(group)`), and that character uses `hold_front`, `hold_both` or `carry` while holding something big. Small props (mug, phone) may stay in a hand in any state.
8. **Hats** use `wearHat(char, 'cap' | 'beanie' | 'helmet' | 'tophat', color)` or the `hatType` option of `createCharacter`. Never place hats or hair by hand.
9. **Faces must be visible:** in every shot, a character that is speaking or reacting faces the camera within ±60°. If the camera is behind a character, either move the camera or call `face()`.
10. **Lip-sync:** each entry in `WORDS` carries a speaker id (`'sam'`) or `null` for the narrator. Only that character's mouth moves, exactly on those timestamps.

## 3. WORLD AND LOOK RULES

- Every floor, wall and large object uses a `CanvasTexture` from `TEX.*` (`tiles`, `wood`, `wall`, `metal`, `screen`, `sky`, `label`) or your own `canvasTex(...)`. No flat untextured walls or floors.
- Use `place(parent, geometry, createToonMat(color, map), x, y, z, {rx, ry, rz})` for set dressing. It gives 3-band cel shading and black ink edges automatically.
- Each scene is a `THREE.Group` at its own X offset (`SCENES = { office: { ox: 0 }, street: { ox: 200 } }`), at least 150 units apart, with the floor at y = 0. A character's `ox` must equal its scene's `ox`; set `char.ox = SCENES.street.ox` when it appears there.
- Fill every scene with at least 8 detailed props (furniture, screens, shelves, plants, signs, windows), one light shaft or glow, and a background wall or sky. Bright, readable, colourful. Night scenes are deep blue with one warm light.
- In-world signage tells the story: screens, labels and badges (`BADGES`) for the key idea of each beat.

## 4. CAMERA RULES

- One shot every **2–4 s**. Shot format: `{ start, end, sc, cam: [[t, [x,y,z], [lookX,lookY,lookZ], fov, roll], ...], shake? }`. Positions are relative to the scene's `ox`.
- FOV 54–64. The camera always moves (push-in, pull-back, orbit, crane, track a walking character).
- Use a mix of: low-angle hero (camera y ≈ 0.8–1.1), high-angle (y ≈ 3–4), over-the-shoulder, three-quarter close-up (camera ≈ 2 units from the face), Dutch tilt (`roll` 0.04–0.12), a `shake: [t0, duration, 0.03–0.06]` on impacts.
- Keep heads inside the top 15–55% of the frame. Leave the bottom 25% clear for captions.
- Never put the camera inside furniture or walls. Keep it at least 0.5 from any object.

## 5. VOICE, CAPTIONS AND TIMING

- `WORDS` = `[word, start, end, isKeyword(0/1), speakerId|null]` taken from the real voiceover (SRT or word timestamps). `DURATION` = voice length + 0.3 s.
- Captions are drawn automatically 1–2 words at a time at the bottom (78% height). Keywords and numbers turn yellow.
- Shots and state changes start on word boundaries, never in the middle of a word.
- Story shape for 12–20 s: paradox hook (0–3 s) → "but why?" → reveal ("you see…") → payoff line. The hook promises the answer that comes at the end.

### Self-check before you answer (fix anything that fails)
1. Every state name is in the list in rule 2.2. Every character has `home`, and `ox` if it is not in the first scene.
2. No obstacle is closer than 0.70 to a standing character's position or `move` path.
3. In every shot, the main character's face points toward the camera (±60°) and is fully in frame.
4. Seats are 0.52 high under every `sit`; `face()` is called before sitting.
5. Every scene listed in `SHOTS` exists in `SCENES`, has a build function, and has an entry in `SCENE_LIGHT`.
6. `WORDS` timestamps are increasing, and the last one ends before `DURATION`.
7. The file contains no `CapsuleGeometry`, no `import`, no `TODO`, and the full engine (sections 1–7 + runtime) unchanged.

## 6. MY STORY (fill this in)

```
TITLE:
LENGTH (seconds):
VOICE LINES WITH TIMESTAMPS (or paste SRT / word timings):
CHARACTERS (name, shirt colour, tag text, hat, glasses, who speaks which line):
SCENES (place, mood, key props, day/night):
SHOT IDEAS (optional):
ON-SCREEN BADGES (optional):
```

## 7. ENGINE v5 (copy sections 1–7 and the RUNTIME block exactly; replace only section 8)

The engine below already contains a working 12-second demo in section 8 (Sam at an office desk, Boss walks in). Use it as the example of correct blocking, shots and words.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Stickman Studio Engine v5 – Smooth Motion</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #07090f; color: #fff; font-family: system-ui, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; gap: 10px; overflow: hidden; }
  #stage-wrap { position: relative; height: 82vh; aspect-ratio: 9 / 16; border-radius: 14px; overflow: hidden; box-shadow: 0 24px 70px rgba(0,0,0,.9), 0 0 0 2px #1e293b; background: #000; }
  #composite-canvas { width: 100%; height: 100%; display: block; }
  #controls { display: flex; align-items: center; gap: 8px; background: #111827; padding: 10px 14px; border-radius: 12px; border: 1px solid #263147; flex-wrap: wrap; justify-content: center; max-width: 96vw; }
  button, label.btn { background: #2563eb; color: #fff; border: none; padding: 8px 12px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
  button.record { background: #dc2626; } button:disabled { opacity: .5; }
  label.btn { background: #059669; } label.btn input { display: none; }
  #scrubber { width: 200px; accent-color: #3b82f6; }
  #time-display { font-family: monospace; font-size: 13px; color: #93c5fd; min-width: 104px; }
</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>
<div id="stage-wrap"><canvas id="composite-canvas" width="1080" height="1920"></canvas></div>
<div id="controls">
  <button id="btn-play">Pause</button>
  <button id="btn-restart">Restart</button>
  <input id="scrubber" type="range" min="0" max="1" step="0.01" value="0">
  <span id="time-display">00.00 / 00.00</span>
  <label class="btn">Load voice (mp3)<input id="voice-file" type="file" accept="audio/*"></label>
  <button id="btn-export" class="record">Export 60FPS WebM</button>
</div>
<script>
'use strict';
/* =====================================================================
   STICKMAN STUDIO ENGINE v5  —  ENGINE CORE (do not edit sections 1–7)
   Only edit section 8 "STORY" to make a new video.
   ===================================================================== */

// ---------- 1. RENDERER + 9:16 COMPOSITE ----------
const W = 1080, H = 1920;
const glCanvas = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
renderer.outputEncoding = THREE.sRGBEncoding;
const compCanvas = document.getElementById('composite-canvas'), compCtx = compCanvas.getContext('2d');
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0d1526); scene.fog = new THREE.Fog(0x0d1526, 20, 80);
const camera = new THREE.PerspectiveCamera(58, W / H, 0.1, 400);

// ---------- 2. TOON MATERIALS, OUTLINES, INK EDGES ----------
const toonGradient = new THREE.DataTexture(new Uint8Array([115,115,115,255, 195,195,195,255, 255,255,255,255]), 3, 1, THREE.RGBAFormat);
toonGradient.minFilter = toonGradient.magFilter = THREE.NearestFilter; toonGradient.needsUpdate = true;
function createToonMat(color, map = null, emissive = 0x000000, emissiveIntensity = 0) {
  return new THREE.MeshToonMaterial({ color, map, gradientMap: toonGradient, emissive, emissiveIntensity });
}
const hullMat = new THREE.MeshBasicMaterial({ color: 0x080a0f, side: THREE.BackSide });
const edgeMat = new THREE.LineBasicMaterial({ color: 0x090b12 });
function addToonMesh(parent, geo, mat, outlineScale = 1.06, addEdges = false) {
  const g = new THREE.Group(), m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; g.add(m);
  if (outlineScale > 1) { const o = new THREE.Mesh(geo, hullMat); o.scale.setScalar(outlineScale); g.add(o); }
  if (addEdges) g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 26), edgeMat));
  parent.add(g); return g;
}
// set dressing helper: cel-shaded object with ink edges at a position
function place(parent, geo, mat, x, y, z, o = {}) {
  const g = addToonMesh(parent, geo, mat, o.outline || 1.0, o.edges !== false);
  g.position.set(x, y, z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); return g;
}

// ---------- 3. PROCEDURAL TEXTURES ----------
let SEED = 7; const rnd = () => (SEED = (SEED * 16807) % 2147483647) / 2147483647;
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function grain(ctx, w, h, a = .07, n = 3500, col = '0,0,0') { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(${col},${rnd() * a})`; ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } }
const TEX = {
  tiles: (a = '#e5e7eb', b = '#cbd5e1', rep = [6, 6]) => canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? a : b; c.fillRect(i * 128, j * 128, 128, 128); } c.strokeStyle = 'rgba(30,40,55,.35)'; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); } grain(c, w, h, .06); }, rep),
  wood: (a = '#c68a4e', b = '#a9703a', rep = [3, 3]) => canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? a : b; c.fillRect(0, i * 64, w, 62); for (let k = 0; k < 14; k++) { c.strokeStyle = `rgba(60,30,10,${.05 + rnd() * .08})`; c.beginPath(); const y = i * 64 + rnd() * 62; c.moveTo(0, y); c.bezierCurveTo(w * .3, y + 3, w * .6, y - 3, w, y); c.stroke(); } } grain(c, w, h, .07); }, rep),
  wall: (col = '#dbe4ee', rep = [4, 2]) => canvasTex(512, 512, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); grain(c, w, h, .05); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, h - 60, w, 60); c.strokeStyle = 'rgba(30,40,55,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, h - 60); c.lineTo(w, h - 60); c.stroke(); }, rep),
  metal: (col = '#4b5563') => canvasTex(128, 128, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(255,255,255,${rnd() * .07})`; c.fillRect(0, y, w, 1); } }),
  screen: (title = 'DATA', col = '#22d3ee') => canvasTex(512, 320, (c, w, h) => { c.fillStyle = '#04111f'; c.fillRect(0, 0, w, h); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); for (let x = 0; x < w; x += 8) c.lineTo(x, 220 - Math.sin(x / 34) * 50 - x * .15); c.stroke(); c.fillStyle = col; c.font = 'bold 46px Arial'; c.fillText(title, 24, 64); for (let i = 0; i < 5; i++) c.fillRect(30 + i * 90, 270, 60, 14); }),
  sky: (top = '#3b82f6', bottom = '#e0f2fe') => canvasTex(64, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
  label: (txt, bg = '#111827', fg = '#facc15') => canvasTex(512, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = 'bold 64px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 4); })
};
function makeOutfitTex(bg = '#f59e0b', accent = '#1e293b', tag = '') {
  const t = canvasTex(512, 512, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, 512, 512);
    c.strokeStyle = '#0f172a'; c.lineWidth = 8; c.beginPath(); c.moveTo(256, 30); c.lineTo(256, 495); c.stroke();
    c.fillStyle = accent; for (let y = 140; y <= 380; y += 75) { c.beginPath(); c.arc(256, y, 10, 0, Math.PI * 2); c.fill(); }
    c.strokeRect(118, 145, 86, 68);
    if (tag) { c.fillStyle = '#fff'; c.fillRect(290, 140, 140, 48); c.strokeRect(290, 140, 140, 48); c.fillStyle = '#0f172a'; c.font = 'bold 22px Arial'; c.textAlign = 'center'; c.fillText(tag, 360, 172); }
  });
  t.wrapS = THREE.RepeatWrapping; t.offset.x = 0.5;           // shirt front faces the character's +Z
  return t;
}

// ---------- 4. FACE (curved patch, cached redraw) ----------
function createFace() { const c = document.createElement('canvas'); c.width = c.height = 256; const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; return { ctx: c.getContext('2d'), tex, key: '' }; }
function drawFace(f, mood, open, blink) {
  const key = mood + '|' + (blink ? 1 : 0) + '|' + Math.round(open * 6); if (key === f.key) return; f.key = key;
  const c = f.ctx; c.clearRect(0, 0, 256, 256); c.strokeStyle = c.fillStyle = '#080a0f'; c.lineCap = 'round'; c.lineWidth = 10;
  const big = mood === 'shocked' || mood === 'panic';
  if (blink) { for (const x of [91, 165]) { c.beginPath(); c.moveTo(x - 17, 118); c.lineTo(x + 17, 118); c.stroke(); } }
  else if (big) { for (const x of [92, 164]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, 114, 24, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#080a0f'; c.beginPath(); c.arc(x, 114, 7, 0, 7); c.fill(); } }
  else if (mood === 'happy') { for (const x of [92, 164]) { c.beginPath(); c.arc(x, 120, 18, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
  else { for (const x of [92, 164]) { c.beginPath(); c.arc(x, 116, 11, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 4, 112, 3.5, 0, 7); c.fill(); c.fillStyle = '#080a0f'; } }
  c.beginPath();
  if (mood === 'angry') { c.moveTo(68, 78); c.lineTo(114, 96); c.moveTo(188, 78); c.lineTo(142, 96); }
  else if (mood === 'smirk') { c.moveTo(70, 86); c.lineTo(110, 90); c.moveTo(146, 88); c.lineTo(186, 74); }
  else if (mood === 'sad' || mood === 'worried') { c.moveTo(72, 80); c.lineTo(110, 90); c.moveTo(146, 90); c.lineTo(184, 80); }
  else if (big) { c.moveTo(70, 72); c.quadraticCurveTo(92, 60, 112, 74); c.moveTo(144, 74); c.quadraticCurveTo(164, 60, 186, 72); }
  else { c.moveTo(72, 84); c.lineTo(110, 84); c.moveTo(146, 84); c.lineTo(184, 84); }
  c.stroke();
  if (open > .12) { c.fillStyle = '#18181b'; c.beginPath(); c.ellipse(128, 168, 24 + open * 4, 7 + open * 18, 0, 0, 7); c.fill(); c.stroke(); }
  else { c.beginPath();
    if (mood === 'happy' || mood === 'smirk') { c.moveTo(98, 160); c.quadraticCurveTo(128, 184, 158, 156); c.stroke(); }
    else if (big) { c.fillStyle = '#18181b'; c.arc(128, 170, 16, 0, 7); c.fill(); }
    else if (mood === 'angry' || mood === 'sad' || mood === 'worried') { c.moveTo(98, 174); c.quadraticCurveTo(128, 154, 158, 174); c.stroke(); }
    else { c.moveTo(106, 166); c.lineTo(150, 166); c.stroke(); } }
  if (mood === 'panic' || mood === 'worried') { c.fillStyle = '#5ab8ff'; c.beginPath(); c.moveTo(214, 60); c.quadraticCurveTo(232, 94, 214, 102); c.quadraticCurveTo(196, 94, 214, 60); c.fill(); }
  f.tex.needsUpdate = true;
}

// ---------- 5. CHARACTER RIG (feet at y=0, shoulders outside torso, hat anchor) ----------
const stickMat = new THREE.MeshBasicMaterial({ color: 0x080a0f });
function buildLimb(upperLen, lowerLen, isLeg) {
  const r = 0.045, root = new THREE.Group(), mid = new THREE.Group(), socket = new THREE.Group();
  const up = new THREE.Mesh(new THREE.CylinderGeometry(r, r, upperLen, 10), stickMat); up.position.y = -upperLen / 2; up.castShadow = true; root.add(up);
  mid.position.y = -upperLen; mid.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.15, 10, 10), stickMat)); root.add(mid);
  const lo = new THREE.Mesh(new THREE.CylinderGeometry(r, r, lowerLen, 10), stickMat); lo.position.y = -lowerLen / 2; lo.castShadow = true; mid.add(lo);
  socket.position.y = -lowerLen; mid.add(socket);
  if (isLeg) { const foot = new THREE.Mesh(new THREE.CylinderGeometry(r * .9, r * 1.1, .16, 8), stickMat); foot.rotation.x = Math.PI / 2; foot.position.set(0, .02, .06); foot.castShadow = true; socket.add(foot); }
  else socket.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.35, 10, 10), stickMat));
  return { root, mid, socket };
}
function wearHat(ch, type, color) {
  while (ch.hatAnchor.children.length) ch.hatAnchor.remove(ch.hatAnchor.children[0]);
  const m = createToonMat(color);
  if (type === 'cap') { const d = addToonMesh(ch.hatAnchor, new THREE.SphereGeometry(.58, 22, 14, 0, Math.PI * 2, 0, Math.PI * .48), m, 1.05); d.scale.set(1.07, .85, .9); d.position.y = -.34;
    const b = addToonMesh(ch.hatAnchor, new THREE.BoxGeometry(.68, .05, .45), m, 1.06, true); b.position.set(0, -.02, .44); b.rotation.x = .08; }
  else if (type === 'beanie') { const d = addToonMesh(ch.hatAnchor, new THREE.SphereGeometry(.59, 22, 14, 0, Math.PI * 2, 0, Math.PI * .5), m, 1.05); d.scale.set(1.07, .95, .9); d.position.y = -.36;
    const cf = addToonMesh(ch.hatAnchor, new THREE.TorusGeometry(.56, .075, 10, 28), m, 1.05); cf.rotation.x = Math.PI / 2; cf.scale.set(1.06, .9, 1); cf.position.y = -.06; }
  else if (type === 'helmet') { const d = addToonMesh(ch.hatAnchor, new THREE.SphereGeometry(.61, 22, 14, 0, Math.PI * 2, 0, Math.PI * .52), m, 1.05); d.scale.set(1.08, .92, .92); d.position.y = -.34;
    const r = addToonMesh(ch.hatAnchor, new THREE.CylinderGeometry(.68, .7, .06, 24), m, 1.04); r.scale.set(1.05, 1, .92); r.position.y = -.04; }
  else if (type === 'tophat') { const r = addToonMesh(ch.hatAnchor, new THREE.CylinderGeometry(.62, .62, .05, 24), m, 1.05); r.position.y = -.08;
    const top = addToonMesh(ch.hatAnchor, new THREE.CylinderGeometry(.38, .4, .55, 24), m, 1.05); top.position.y = .2; }
}
function createCharacter(o = {}) {
  const cfg = Object.assign({ shirtColor: '#f59e0b', accent: '#1e293b', tag: '', hairColor: 0x5c3317, hatType: null, hatColor: 0x1e3a8a, glasses: false, scale: 1 }, o);
  const root = new THREE.Group(), pelvis = new THREE.Group(); pelvis.position.y = .9; root.add(pelvis); root.scale.setScalar(cfg.scale);
  const torsoMat = createToonMat(0xffffff, makeOutfitTex(cfg.shirtColor, cfg.accent, cfg.tag)), headMat = createToonMat(0xffffff);
  const torso = new THREE.Group(); pelvis.add(torso);
  addToonMesh(torso, new THREE.CylinderGeometry(.38, .38, .42, 24), torsoMat, 1.06).position.y = .59;
  addToonMesh(torso, new THREE.SphereGeometry(.38, 24, 16), torsoMat, 1.06).position.y = .8;
  addToonMesh(torso, new THREE.SphereGeometry(.38, 24, 16), torsoMat, 1.06).position.y = .38;
  const neck = new THREE.Group(); neck.position.y = 1.18; pelvis.add(neck);           // pivot for head lag / nods
  const headGroup = new THREE.Group(); headGroup.position.y = .47; neck.add(headGroup);  // head centre at pelvis y 1.65
  addToonMesh(headGroup, new THREE.SphereGeometry(.56, 28, 24), headMat, 1.06).scale.set(1.06, .95, .88);
  const hatAnchor = new THREE.Group(); hatAnchor.position.y = .44; headGroup.add(hatAnchor);
  const face = createFace(); drawFace(face, 'neutral', 0, false);
  const faceMesh = new THREE.Mesh(new THREE.SphereGeometry(.568, 24, 18, Math.PI * .28, Math.PI * .44, Math.PI * .26, Math.PI * .48),
    new THREE.MeshBasicMaterial({ map: face.tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
  faceMesh.scale.set(1.06, .95, .88); headGroup.add(faceMesh);
  if (!cfg.hatType && cfg.hairColor !== null) { const hair = addToonMesh(headGroup, new THREE.SphereGeometry(.575, 20, 14, 0, Math.PI * 2, 0, Math.PI * .36), createToonMat(cfg.hairColor), 1.05); hair.scale.set(1.07, .96, .89); hair.position.y = .03; }
  if (cfg.glasses) { const gm = new THREE.MeshBasicMaterial({ color: 0x090b10 }), lm = new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: .35 });
    for (const sx of [-.17, .17]) { const rim = new THREE.Group(); rim.position.set(sx, .02, .5); rim.rotation.y = sx * .6;
      for (const [w, h, x, y] of [[.26, .03, 0, .09], [.26, .03, 0, -.09], [.03, .21, -.13, 0], [.03, .21, .13, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), gm); b.position.set(x, y, 0); rim.add(b); }
      rim.add(new THREE.Mesh(new THREE.PlaneGeometry(.24, .17), lm)); headGroup.add(rim); }
    const br = new THREE.Mesh(new THREE.BoxGeometry(.1, .03, .03), gm); br.position.set(0, .07, .52); headGroup.add(br); }
  const LA = buildLimb(.42, .40, false), RA = buildLimb(.42, .40, false), LL = buildLimb(.45, .45, true), RL = buildLimb(.45, .45, true);
  LA.root.position.set(-.46, .92, 0); RA.root.position.set(.46, .92, 0); LL.root.position.set(-.17, 0, 0); RL.root.position.set(.17, 0, 0);
  pelvis.add(LA.root, RA.root, LL.root, RL.root);
  const ch = { root, pelvis, torso, neck, headGroup, hatAnchor, face, LA, RA, LL, RL, leftHand: LA.socket, rightHand: RA.socket, track: [], moves: [], seed: rnd() * 10 };
  if (cfg.hatType) wearHat(ch, cfg.hatType, cfg.hatColor);
  scene.add(root); return ch;
}

// ---------- 6. MOTION SYSTEM (pose library + smooth blending + foot-locked walking) ----------
// A pose = { py: pelvis height, prx: pelvis lean, hx/hy/hz: head, L/R arms: [shoulderX, shoulderZ, elbowX, elbowZ], LL/RL legs: [hipX, kneeX] }
// Conventions (already verified): arm shoulderX < 0 swings the arm FORWARD, R shoulderZ > 0 / L shoulderZ < 0 raise arms OUTWARD/UP, elbowX < 0 bends forward.
const BLEND = 0.32;                      // seconds of cross-fade between any two states (kills snapping)
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const easeOut = x => 1 - Math.pow(1 - x, 3);
const POSES = {
  idle:       (t, s) => ({ py: .9 + Math.sin(t * 2.5 + s) * .012, L: [Math.sin(t * 1.6 + s) * .05, -.22, -.12, .1], R: [-Math.sin(t * 1.6 + s) * .05, .22, -.12, -.1], hz: Math.sin(t * 1.3 + s) * .035 }),
  talk:       (t, s) => { const g = Math.sin(t * 5.5 + s); return { py: .9 + Math.abs(g) * .015, hx: Math.sin(t * 4.2) * .05, hz: Math.sin(t * 1.7) * .05, L: [-.45 - g * .16, -.3, -.7, 0], R: [-.65 + g * .2, .3, -.8, 0] }; },
  point:      (t, s) => ({ py: .9, prx: -.03, L: [0, -.22, -.12, .1], R: [-1.4 + Math.sin(t * 3) * .03, .18, -.08, 0], hy: -.15 }),
  point_up:   (t, s) => ({ py: .9, L: [0, -.22, -.12, .1], R: [-.25, 2.75 + Math.sin(t * 3) * .04, 0, -.15], hx: -.18 }),
  wave:       (t, s) => ({ py: .9 + Math.sin(t * 5) * .01, L: [0, -.22, -.12, .1], R: [-.1, 2.8, 0, -.3 + Math.sin(t * 10) * .4], hz: Math.sin(t * 5) * .05 }),
  cheer:      (t, s) => { const h = Math.abs(Math.sin(t * 6.5)); return { py: .9 + h * .28, L: [-.15, -2.7, 0, .25], R: [-.15, 2.7, 0, -.25], LL: [-h * .45, h * .9], RL: [-h * .45, h * .9], hx: -.12 }; },
  shrug:      (t, s) => ({ py: .9, L: [-.35, -.95, -1.25, 0], R: [-.35, .95, -1.25, 0], hz: .14 + Math.sin(t * 2) * .02 }),
  think:      (t, s) => ({ py: .9, L: [-.75, -.15, -1.45, .35], R: [-1.05, .28, -2.15, 0], hx: .1, hz: -.12 }),
  hold_front: (t, s) => ({ py: .9 + Math.sin(t * 2.5) * .01, L: [0, -.22, -.12, .1], R: [-1.0, .22, -.65, 0] }),
  hold_both:  (t, s) => ({ py: .9 + Math.sin(t * 2.5) * .01, L: [-.95, -.2, -.6, .35], R: [-.95, .2, -.6, -.35] }),
  carry:      (t, s) => ({ py: .9, L: [-.85, -.26, -.75, .25], R: [-.85, .26, -.75, -.25] }),
  dig:        (t, s) => { const d = Math.sin(t * 7); return { py: .9 - Math.abs(d) * .04, prx: .2 + d * .12, L: [-.95 + d * .42, -.24, -.35, 0], R: [-.95 + d * .42, .24, -.35, 0] }; },
  panic:      (t, s) => { const w = Math.sin(t * 14); return { py: .9 + Math.abs(w) * .06, L: [-2.5, -.35 + w * .28, -.25, 0], R: [-2.5, .35 - w * .28, -.25, 0], hz: w * .12 }; },
  facepalm:   (t, s) => ({ py: .9, prx: .06, L: [0, -.22, -.12, .1], R: [-1.25, .35, -2.25, 0], hx: .22 }),
  sit:        (t, s) => ({ py: .56, L: [-.45, -.26, -.2, 0], R: [-.45, .26, -.2, 0], LL: [-1.45, 1.45], RL: [-1.45, 1.45], hz: Math.sin(t * 1.3 + s) * .03 }),
  sit_talk:   (t, s) => { const g = Math.sin(t * 5.5 + s); return { py: .56, L: [-.55 - g * .12, -.3, -.7, 0], R: [-.7 + g * .18, .3, -.8, 0], LL: [-1.45, 1.45], RL: [-1.45, 1.45], hx: Math.sin(t * 4.2) * .05 }; },
  sit_point:  (t, s) => ({ py: .56, L: [-.45, -.26, -.2, 0], R: [-.35, 1.25, -.1, 0], LL: [-1.45, 1.45], RL: [-1.45, 1.45], hy: .55 }),
  sit_type:   (t, s) => { const k = Math.sin(t * 16); return { py: .56, prx: .1, L: [-1.0 + k * .05, -.12, -.5, 0], R: [-1.0 - k * .05, .12, -.5, 0], LL: [-1.45, 1.45], RL: [-1.45, 1.45], hx: .12 }; },
  lie:        (t, s) => ({ py: .25, prx: -1.45, L: [0, -.3, 0, 0], R: [0, .3, 0, 0] })
};
const ZERO = { py: .9, prx: 0, hx: 0, hy: 0, hz: 0, L: [0, 0, 0, 0], R: [0, 0, 0, 0], LL: [0, 0], RL: [0, 0] };
function fullPose(p) { return { py: p.py ?? ZERO.py, prx: p.prx ?? 0, hx: p.hx ?? 0, hy: p.hy ?? 0, hz: p.hz ?? 0, L: p.L || ZERO.L, R: p.R || ZERO.R, LL: p.LL || ZERO.LL, RL: p.RL || ZERO.RL }; }
function mixPose(a, b, w) { const m = (x, y) => x + (y - x) * w, ma = (x, y) => x.map((v, i) => m(v, y[i]));
  return { py: m(a.py, b.py), prx: m(a.prx, b.prx), hx: m(a.hx, b.hx), hy: m(a.hy, b.hy), hz: m(a.hz, b.hz), L: ma(a.L, b.L), R: ma(a.R, b.R), LL: ma(a.LL, b.LL), RL: ma(a.RL, b.RL) }; }

// Timeline API (scrub-safe: everything is a pure function of time t)
//   act(ch, t, state, mood)                 -> from time t the character does `state` with `mood`
//   move(ch, t0, t1, [x,z] -> [x,z], run?)  -> walks/runs between two floor points (auto facing, foot-locked stride, eases in/out)
//   face(ch, t, angleY)                     -> turns to face an angle (radians, 0 = +Z toward default camera)
function act(ch, t, state, mood = 'neutral') { if (!POSES[state]) throw new Error('Unknown state ' + state); ch.track.push({ t, state, mood }); ch.track.sort((a, b) => a.t - b.t); }
function move(ch, t0, t1, from, to, run = false) { ch.moves.push({ t0, t1, from, to, run }); ch.moves.sort((a, b) => a.t0 - b.t0); }
function face(ch, t, angle) { (ch.faces = ch.faces || []).push({ t, angle }); ch.faces.sort((a, b) => a.t - b.t); }
function lerpAngle(a, b, w) { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * w; }

function evalCharacter(ch, t, talking) {
  // 1) where is the character, how fast, which way
  let pos = null, speed = 0, dir = null, run = false, stridePhase = 0;
  for (const m of ch.moves) {
    if (t < m.t0) { if (!pos) pos = m.from.slice(); break; }
    const dur = m.t1 - m.t0, u = clamp01((t - m.t0) / dur), e = ease(u);
    pos = [m.from[0] + (m.to[0] - m.from[0]) * e, m.from[1] + (m.to[1] - m.from[1]) * e];
    if (t <= m.t1) { const dist = Math.hypot(m.to[0] - m.from[0], m.to[1] - m.from[1]);
      const de = u < 1 ? (ease(clamp01(u + .01)) - ease(clamp01(u - .01))) / .02 : 0;
      speed = dist * de / dur; dir = Math.atan2(m.to[0] - m.from[0], m.to[1] - m.from[1]); run = m.run;
      stridePhase = dist * e / (run ? .9 : .6) * Math.PI; }               // phase follows distance => feet never slide
  }
  if (!pos) pos = ch.home || [0, 0];
  ch.root.position.x = (ch.ox || 0) + pos[0]; ch.root.position.z = pos[1]; ch.root.position.y = ch.floorY || 0;
  // 2) facing: explicit face() keys blended, overridden while walking
  let ang = ch.baseAngle || 0; if (ch.faces) for (const f of ch.faces) if (t >= f.t) { const w = ease(clamp01((t - f.t) / .35)); ang = lerpAngle(ang, f.angle, w); }
  if (dir !== null && speed > .05) ang = lerpAngle(ang, dir, clamp01(speed / .6));
  ch.root.rotation.y = ang;
  // 3) state blending
  let cur = { t: -1e9, state: 'idle', mood: 'neutral' }, prev = cur;
  for (const k of ch.track) { if (t >= k.t) { prev = cur; cur = k; } }
  const w = ease(clamp01((t - cur.t) / BLEND));
  let pose = mixPose(fullPose(POSES[prev.state](t, ch.seed)), fullPose(POSES[cur.state](t, ch.seed)), w);
  // 4) locomotion layer (only on standing states)
  const loco = clamp01(speed / (run ? 1.6 : .9));
  if (loco > 0 && !cur.state.startsWith('sit')) {
    const s = Math.sin(stridePhase), amp = run ? .75 : .46;
    const wp = { py: .9 + Math.abs(s) * (run ? .07 : .035), prx: run ? .15 : .05, hx: 0, hy: 0, hz: 0,
      L: [-s * amp * .85, -.22, -.4, 0], R: [s * amp * .85, .22, -.4, 0], LL: [s * amp, Math.max(0, -s * amp * 1.1)], RL: [-s * amp, Math.max(0, s * amp * 1.1)] };
    pose = mixPose(pose, wp, loco);
  }
  // 5) apply + secondary motion (head lags pelvis bounce, breathing)
  ch.pelvis.position.y = pose.py; ch.pelvis.rotation.set(pose.prx, 0, 0);
  ch.neck.rotation.set(pose.hx - (pose.py - .9) * .6, pose.hy, pose.hz);
  const br = Math.sin(t * 2.2 + ch.seed) * .012; ch.torso.scale.set(1 + br, 1 - br, 1);
  const A = (limb, v) => { limb.root.rotation.set(v[0], 0, v[1]); limb.mid.rotation.set(v[2], 0, v[3]); };
  A(ch.LA, pose.L); A(ch.RA, pose.R);
  ch.LL.root.rotation.set(pose.LL[0], 0, 0); ch.LL.mid.rotation.set(pose.LL[1], 0, 0);
  ch.RL.root.rotation.set(pose.RL[0], 0, 0); ch.RL.mid.rotation.set(pose.RL[1], 0, 0);
  // 6) face: blink + lip-sync only while this character speaks
  const blink = ((t + ch.seed) % 3.4) > 3.27;
  const open = talking ? (.35 + .55 * Math.abs(Math.sin(t * 13 + ch.seed))) : 0;
  drawFace(ch.face, cur.mood, open, blink);
}

// ---------- 7. CAMERA, LIGHTS, CAPTIONS, PLAYBACK, EXPORT ----------
const ambient = new THREE.AmbientLight(0x9fb4d9, .62); scene.add(ambient);
const hemi = new THREE.HemisphereLight(0xffffff, 0x6b5a44, .35); scene.add(hemi);
const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.3); keyLight.castShadow = true; keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.bias = -.0005; keyLight.shadow.normalBias = .02; Object.assign(keyLight.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: .5, far: 60 });
const rimLight = new THREE.DirectionalLight(0x9ad1ff, .5); scene.add(keyLight, keyLight.target, rimLight, rimLight.target);
function lightScene(ox, o = {}) {
  keyLight.position.set(ox + (o.kx ?? 5), o.ky ?? 9, o.kz ?? 6); keyLight.target.position.set(ox, 0, 0); keyLight.intensity = o.key ?? 1.3; keyLight.color.setHex(o.keyColor ?? 0xfff5e0);
  rimLight.position.set(ox - 6, 5, -6); rimLight.target.position.set(ox, 1, 0); ambient.intensity = o.amb ?? .62;
  scene.background.setHex(o.bg ?? 0x0d1526); scene.fog.color.setHex(o.fog ?? o.bg ?? 0x0d1526); scene.fog.near = o.fogNear ?? 20; scene.fog.far = o.fogFar ?? 80;
}
// shot = { start, end, sc:'sceneId', cam:[[t, [x,y,z], [lookX,lookY,lookZ], fov, roll], ...], shake:[t0,dur,amp]? }
function applyCamera(shot, t) {
  const ox = SCENES[shot.sc].ox, lt = t - shot.start, k = shot.cam; let i = 0; while (i < k.length - 2 && lt >= k[i + 1][0]) i++;
  const A = k[i], B = k[Math.min(i + 1, k.length - 1)], p = ease(clamp01((lt - A[0]) / Math.max(1e-4, B[0] - A[0])));
  const L = (a, b) => a + (b - a) * p;
  let sx = Math.sin(t * 2.4) * .018, sy = Math.cos(t * 1.9) * .018;
  if (shot.shake) { const [t0, d, amp] = shot.shake, q = lt - t0; if (q > 0 && q < d) { const f = 1 - q / d; sx += Math.sin(q * 70) * amp * f; sy += Math.cos(q * 61) * amp * f; } }
  camera.position.set(ox + L(A[1][0], B[1][0]) + sx, L(A[1][1], B[1][1]) + sy, L(A[1][2], B[1][2]));
  camera.fov = L(A[3], B[3]); camera.updateProjectionMatrix();
  camera.lookAt(ox + L(A[2][0], B[2][0]), L(A[2][1], B[2][1]), L(A[2][2], B[2][2])); camera.rotation.z += L(A[4], B[4]);
}
function captionGroups(words) { const G = []; let cur = []; for (const w of words) { cur.push(w); if (cur.length === 2 || /[.?!,]$/.test(w[0])) { G.push(cur); cur = []; } } if (cur.length) G.push(cur); return G; }
function drawCaption(G, t) {
  let grp = null; for (const g of G) if (t >= g[0][1] && t < g[g.length - 1][2] + .15) { grp = g; break; } if (!grp) return;
  const c = compCtx, txt = grp.map(w => w[0].toUpperCase()).join(' '); let size = 92; c.save(); c.font = `900 ${size}px Impact,"Arial Black",sans-serif`;
  while (c.measureText(txt).width > W * .88 && size > 52) { size -= 4; c.font = `900 ${size}px Impact,"Arial Black",sans-serif`; }
  const age = t - grp[0][1], pop = age < .12 ? 1 + .2 * (1 - age / .12) : 1; c.translate(W / 2, H * .78); c.scale(pop, pop); c.textBaseline = 'middle'; c.lineJoin = 'round';
  let x = -c.measureText(txt).width / 2;
  grp.forEach((w, i) => { const word = w[0].toUpperCase() + (i < grp.length - 1 ? ' ' : ''), ww = c.measureText(word).width; c.textAlign = 'left';
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.lineWidth = 20; c.strokeStyle = '#000'; c.strokeText(word, x, 0);
    c.shadowColor = 'transparent'; c.fillStyle = (w[3] || /[0-9?!$%]/.test(w[0])) ? '#ffd23f' : '#fff'; c.fillText(word, x, 0); x += ww; });
  c.restore();
}
function drawBadge(t, b) {
  if (t < b.t0 || t > b.t1) return; const a = Math.min(1, (t - b.t0) / .15, (b.t1 - t) / .15), s = .8 + .2 * Math.min(1, (t - b.t0) / .15), c = compCtx;
  c.save(); c.globalAlpha = a; c.translate(W / 2, H * .16); c.scale(s, s); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  let fs = 112; c.font = `900 ${fs}px Impact,"Arial Black",sans-serif`; while (c.measureText(b.text).width > W * .86 && fs > 60) { fs -= 4; c.font = `900 ${fs}px Impact,"Arial Black",sans-serif`; }
  c.lineWidth = 20; c.strokeStyle = '#000'; c.strokeText(b.text, 0, 0); c.fillStyle = b.color || '#ffd23f'; c.fillText(b.text, 0, 0);
  if (b.sub) { c.font = '800 48px Arial,sans-serif'; c.lineWidth = 9; c.strokeText(b.sub, 0, 88); c.fillStyle = '#fff'; c.fillText(b.sub, 0, 88); }
  c.restore();
}

/* =====================================================================
   8. STORY  —  THE ONLY SECTION YOU CHANGE FOR A NEW VIDEO
   ===================================================================== */
const DURATION = 12.0;
// WORDS: [word, startSec, endSec, isKeyword, speakerId|null]. speakerId opens that character's mouth; null = narrator.
const WORDS = [
  ['Meet', .3, .6, 0, 'sam'], ['Sam.', .6, 1.1, 1, 'sam'],
  ['He', 1.6, 1.8, 0, null], ['walks', 1.8, 2.2, 0, null], ['in,', 2.2, 2.6, 0, null], ['sits', 2.9, 3.3, 1, null], ['down,', 3.3, 3.8, 0, null],
  ['and', 4.4, 4.6, 0, null], ['spots', 4.6, 5.0, 0, null], ['the', 5.0, 5.15, 0, null], ['problem.', 5.15, 5.8, 1, null],
  ['Boss!', 6.4, 6.9, 1, 'sam'], ['Look', 7.0, 7.3, 0, 'sam'], ['at', 7.3, 7.45, 0, 'sam'], ['this!', 7.45, 8.0, 1, 'sam'],
  ['Fixed', 9.3, 9.7, 0, 'boss'], ['it!', 9.7, 10.2, 1, 'boss'], ['Nice!', 10.6, 11.4, 1, 'sam']
];
const BADGES = [{ t0: 4.6, t1: 6.2, text: 'ERROR 404', sub: 'demo scene', color: '#ff5a4f' }];

// --- sets (each scene at its own X offset; floor is y = 0; keep furniture >= 0.7 from standing characters) ---
const SCENES = { office: { ox: 0 } };
(function buildOffice() {
  const g = new THREE.Group(); g.position.x = SCENES.office.ox; scene.add(g);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), createToonMat(0xffffff, TEX.wood('#c89a64', '#b5834f', [4, 4]))); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), createToonMat(0xffffff, TEX.wall('#dbe4ee'))); back.position.set(0, 3, -3); back.receiveShadow = true; g.add(back);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), createToonMat(0xffffff, TEX.wall('#cfd9e5', [3, 2]))); side.position.set(-4, 3, 2); side.rotation.y = Math.PI / 2; g.add(side);
  const win = place(g, new THREE.BoxGeometry(2.2, 1.6, .08), createToonMat(0xffffff, TEX.sky('#60a5fa', '#e0f2fe')), 2.6, 2.4, -2.95);
  place(g, new THREE.BoxGeometry(2.4, .1, .14), createToonMat(0x6b4620), 2.6, 1.55, -2.9);
  // desk runs along Z at x=1.9 (front edge x=1.45); chair at x=0.75 faces +X toward the monitor (0.70 clearance kept)
  const wood = createToonMat(0xffffff, TEX.wood('#8b5a2b', '#7a4a22', [1, 1])), steel = createToonMat(0xffffff, TEX.metal('#374151'));
  place(g, new THREE.BoxGeometry(.9, .08, 1.8), wood, 1.9, .78, -.8);
  for (const [x, z] of [[1.55, -1.6], [2.25, -1.6], [1.55, 0], [2.25, 0]]) place(g, new THREE.BoxGeometry(.07, .78, .07), steel, x, .39, z);
  place(g, new THREE.BoxGeometry(.06, .6, .95), createToonMat(0xffffff, TEX.screen('ERROR', '#f87171'), 0xf87171, .35), 2.15, 1.25, -.8);
  place(g, new THREE.BoxGeometry(.08, .3, .08), steel, 2.2, .93, -.8);
  place(g, new THREE.BoxGeometry(.22, .03, .6), createToonMat(0x1f2937), 1.72, .835, -.8);
  place(g, new THREE.BoxGeometry(.5, .08, .52), createToonMat(0x334155), .75, .48, -.8);   // seat top y≈0.52 matches 'sit'
  place(g, new THREE.BoxGeometry(.07, .6, .52), createToonMat(0x334155), .48, .85, -.8);
  place(g, new THREE.CylinderGeometry(.04, .04, .44, 8), steel, .75, .22, -.8);
  // plant + shelf
  place(g, new THREE.CylinderGeometry(.22, .17, .4, 12), createToonMat(0xd96a4a), -2.8, .2, -2.3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; place(g, new THREE.SphereGeometry(.2, 10, 8), createToonMat(0x3f9d4e), -2.8 + Math.cos(a) * .15, .62 + (i % 2) * .15, -2.3 + Math.sin(a) * .15, { edges: false }); }
  place(g, new THREE.BoxGeometry(1.6, .06, .35), wood, -1.6, 2.0, -2.8);
  for (let i = 0; i < 7; i++) place(g, new THREE.BoxGeometry(.12, .3 + (i % 3) * .05, .25), createToonMat([0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60][i % 4]), -2.2 + i * .18, 2.18, -2.8);
  // volumetric window light
  const shaft = new THREE.Mesh(new THREE.ConeGeometry(1.6, 6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: .1, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  shaft.position.set(1.8, 1.8, -1.2); shaft.rotation.set(.5, 0, .6); g.add(shaft);
})();

// --- cast ---
const sam = createCharacter({ shirtColor: '#2563eb', accent: '#f8fafc', tag: 'SAM', hairColor: 0x5c3317 });
const boss = createCharacter({ shirtColor: '#1f2937', accent: '#facc15', tag: 'BOSS', hatType: 'cap', hatColor: 0xdc2626, glasses: true });
const CAST = { sam, boss };
const mug = new THREE.Group(); addToonMesh(mug, new THREE.CylinderGeometry(.09, .07, .18, 16), createToonMat(0xffffff, TEX.label('JAVA', '#f8fafc', '#2563eb')), 1.08); mug.position.set(0, -.06, .08); sam.leftHand.add(mug);

// --- blocking (positions are floor [x, z] relative to the scene; angle 0 faces +Z = toward the default camera side) ---
sam.home = [-2.0, 1.6];
act(sam, 0, 'wave', 'happy'); act(sam, 1.4, 'idle', 'neutral');
move(sam, 1.5, 2.8, [-2.0, 1.6], [.75, -.8]);            // walks to the chair
face(sam, 2.75, .9);                                      // turns three-quarters toward the monitor (+X) and the camera
act(sam, 2.9, 'sit', 'neutral'); act(sam, 4.3, 'sit_type', 'worried'); act(sam, 5.2, 'sit_point', 'shocked');
act(sam, 6.3, 'sit_talk', 'panic'); act(sam, 10.5, 'sit_talk', 'happy');
boss.home = [4.6, 2.6]; boss.baseAngle = -1.2;            // starts off-screen right, keeps 0.8 clearance from the desk
act(boss, 0, 'idle', 'neutral'); move(boss, 6.3, 7.9, [4.6, 2.6], [-.3, .9]); face(boss, 7.9, .5);
act(boss, 8.0, 'think', 'neutral'); act(boss, 9.2, 'point_up', 'smirk'); act(boss, 10.4, 'cheer', 'happy');

// --- shots (2–4 s, FOV 54–64) ---
const SHOTS = [
  { start: 0, end: 2.9, sc: 'office', cam: [[0, [-1.4, 1.7, 5.4], [-1.9, 1.5, 1.4], 58, 0], [1.4, [-1.3, 1.7, 5.3], [-1.6, 1.5, 1.2], 58, 0], [2.9, [-.4, 1.8, 4.2], [.5, 1.3, -.6], 60, .03]] },
  { start: 2.9, end: 6.3, sc: 'office', cam: [[0, [1.3, 1.9, 2.8], [1.2, 1.4, -.8], 56, -.05], [3.4, [1.45, 1.95, 2.2], [1.2, 1.45, -.8], 54, .04]] },
  { start: 6.3, end: 9.2, sc: 'office', cam: [[0, [-1.6, 3.6, 4.2], [.2, 1.0, -.1], 62, .08], [2.9, [-1.0, 3.0, 3.8], [.3, 1.2, -.1], 58, .02]], shake: [.05, .5, .04] },
  { start: 9.2, end: 12.0, sc: 'office', cam: [[0, [1.0, 1.0, 4.4], [.1, 1.7, .4], 60, -.06], [2.8, [1.6, 1.5, 5.4], [.3, 1.5, .0], 62, 0]] }
];
const SCENE_LIGHT = { office: { bg: 0xcfd9e5, fogNear: 14, fogFar: 40, kx: 4, ky: 8, kz: 6 } };

/* ============================ RUNTIME (do not edit) ============================ */
const CAPS = captionGroups(WORDS);
const speakingNow = (id, t) => WORDS.some(w => w[4] === id && t >= w[1] && t <= w[2] + .04);
function updateScene(t) {
  const shot = SHOTS.find(s => t >= s.start && t < s.end) || SHOTS[SHOTS.length - 1];
  lightScene(SCENES[shot.sc].ox, SCENE_LIGHT[shot.sc] || {});
  applyCamera(shot, t);
  for (const id in CAST) evalCharacter(CAST[id], t, speakingNow(id, t));
  if (typeof updateWorld === 'function') updateWorld(t, shot);
  renderer.render(scene, camera); compCtx.drawImage(glCanvas, 0, 0, W, H);
  for (const b of BADGES) drawBadge(t, b);
  drawCaption(CAPS, t);
}
let currentTime = 0, isPlaying = true, lastFrame = performance.now(), recording = false;
const $ = id => document.getElementById(id), scrubber = $('scrubber'), timeDisplay = $('time-display');
scrubber.max = DURATION; timeDisplay.textContent = `00.00 / ${DURATION.toFixed(2)}`;
const voice = new Audio(); let voiceLoaded = false;
$('voice-file').onchange = e => { const f = e.target.files[0]; if (!f) return; voice.src = URL.createObjectURL(f); voiceLoaded = true; };
function syncVoice() { if (!voiceLoaded) return; if (isPlaying) { if (Math.abs(voice.currentTime - currentTime) > .15) voice.currentTime = currentTime; if (voice.paused) voice.play().catch(() => {}); } else voice.pause(); }
function loop(now) {
  requestAnimationFrame(loop); if (window.__offline) return;
  const dt = Math.min(.05, (now - lastFrame) / 1000); lastFrame = now;
  if (isPlaying) { currentTime += dt; if (currentTime >= DURATION) { currentTime = recording ? DURATION - .001 : 0; if (!recording && voiceLoaded) voice.currentTime = 0; } }
  syncVoice(); scrubber.value = currentTime; timeDisplay.textContent = `${currentTime.toFixed(2).padStart(5, '0')} / ${DURATION.toFixed(2)}`;
  updateScene(currentTime);
}
requestAnimationFrame(loop);
$('btn-play').onclick = e => { isPlaying = !isPlaying; e.target.textContent = isPlaying ? 'Pause' : 'Play'; };
$('btn-restart').onclick = () => { currentTime = 0; isPlaying = true; $('btn-play').textContent = 'Pause'; if (voiceLoaded) voice.currentTime = 0; };
scrubber.oninput = e => { currentTime = parseFloat(e.target.value); isPlaying = false; $('btn-play').textContent = 'Play'; };
$('btn-export').onclick = async e => {
  if (recording) return;
  const types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'], mime = types.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!mime) { e.target.textContent = 'Recording not supported'; return; }
  const stream = compCanvas.captureStream(60);
  if (voiceLoaded) { const ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaElementSource(voice), dest = ac.createMediaStreamDestination(); src.connect(dest); src.connect(ac.destination); dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr)); voice.currentTime = 0; }
  currentTime = 0; isPlaying = true; recording = true; e.target.disabled = true; e.target.textContent = 'Recording…';
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 14000000 }), chunks = [];
  rec.ondataavailable = ev => { if (ev.data.size) chunks.push(ev.data); };
  rec.onstop = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(chunks, { type: 'video/webm' })); a.download = 'stickman-short-60fps.webm'; a.click(); recording = false; e.target.disabled = false; e.target.textContent = 'Export 60FPS WebM'; };
  rec.start(); setTimeout(() => rec.stop(), DURATION * 1000 + 150);
};
window.__seek = t => { window.__offline = true; currentTime = t; updateScene(t); };   // deterministic frame access for offline MP4 rendering
window.__ready = true;
</script>
</body>
</html>

```
