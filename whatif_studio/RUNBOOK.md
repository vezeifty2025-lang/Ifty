# What-If 3D Studio — RUNBOOK (daily routine)

Series: English "What if life had [game mechanic]?" 3D toy-style Shorts, colourful neon glossy look,
16:9 1920x1080 24 fps (user decision 2026-12-14: keep 16:9), 18-24 s, 3 videos per day,
uploaded to YouTube (Beyond Logic By Ifty), Facebook (ITZ Dynorix AI), Instagram (beyond.ifty) via Buffer only.
Talk to the user in Bangla.

## 1. Setup (fresh session, ~10 min)
```bash
cd /home/claude && git clone --depth 1 --filter=blob:none --sparse https://github.com/vezeifty2025-lang/Ifty ifty
cd ifty && git sparse-checkout set --no-cone /whatif_studio/ /videos/whatif/
mkdir -p /home/claude/otl/v3 /home/claude/tts
cp -r whatif_studio/studio/* /home/claude/otl/v3/ && cp whatif_studio/shot3.mjs /home/claude/otl/ && cp -r whatif_studio/tts/* /home/claude/tts/
cd /home/claude/otl && npm init -y >/dev/null && npm i three@0.170.0 >/dev/null
pip install -q --break-system-packages torch torchaudio --index-url https://download.pytorch.org/whl/cpu
pip install -q --break-system-packages chatterbox-tts faster-whisper
(cd /home/claude/otl && nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
```
shot3.mjs imports playwright from `/opt/npm-tools/node_modules/playwright/index.mjs` and uses `/usr/bin/google-chrome`
with swiftshader. If either is missing: `npm i playwright` in /home/claude/otl, `npx playwright install chromium`, and edit the
import/executablePath in shot3.mjs.
Chatterbox downloads its model from Hugging Face on first use (may be slow/throttled; retry once).

## 2. Audit (every day until 2026-12-24)
Buffer org `6b071b67bda49129ae5431f0`. Channels: YouTube `6b071dca8541f09ecba0786f`, Facebook `6b072cbe8541f09ecba18eab`,
Instagram `6b071ceb8541f09ecba06ff0`. `list_posts` with includeMetrics for the last 3 days (output is big: save + parse with python).
Per post note views, reach, averageTimeWatched (IG), reactions/comments/shares. Append a dated section to
`whatif_studio/research/audit_log.md`: best/worst topic, average watch time trend, what to change today. Use winners to steer topic choice
(more of the topic family that held watch time / got shares).

## 3. Research + pick 3 topics
Web-search what is trending in Instagram Reels / animated what-if / relatable family-friend humour today. Pick 3 unused topics
(see `research/topics_backlog.md`, skip `research/used_topics.json`), favour emotional + "send this to your mom/dad/sister/best friend" triggers.
Mix: 1 emotional family, 1 funny relatable, 1 crush/friend twist.

## 4. Script rules (each video)
- 7-9 lines, total spoken text ≤ 330 chars, plain spoken English.
- Line 0 = hook: "What if [X]? [promise about the ending]" — the game UI must already be on screen in frame 1 (crisis visible).
- Every line = its own scene/camera; twist at ~70-80 %; last line pays off the hook; loopable ending.
- Speakers (ENGLISH MALE VOICES ONLY, never Rayhan): NARR (deep narrator, ref v10_5), HERO (young guy, v09_3), FRIEND (v09_2),
  DAD / TEACH (v10_1), QUIET / BOSS (v10_4). Female characters (mom, girl) do NOT speak — narrator tells their part.
- Exaggeration value per line 0.4-0.85 (emotion: excited/shocked high, sad/soft low).
- Write episodes to `/home/claude/tts/episodes.json`:
  `{"vid_id": {"lines": [["NARR", 0.7, "text"], ...], "sfx": {"1": "chime", "4": "buzz"}, "beat": 0.5}}`
  sfx types: chime, buzz, alarm, glitch (keyed by line index).

## 5. Voice
`cd /home/claude/tts && nohup python3 gen.py vid1 vid2 vid3 > gen.log 2>&1 &` — generates each line up to 3 tries and keeps the
best whisper match (score printed in gen.log). Any line < 0.8: rewrite the text simpler, delete its wav, re-run.

## 6. Scenes (one spec file per video)
Write `/home/claude/otl/v3/vid_<vid>.js` exporting `meta` {question, send, thumb(p)}, `lines` (one function per line) and `endScene`.
Copy the structure of `vid_mom_patience.js`, `vid_friend_xp.js`, `vid_dad_achievement.js`.
- Cast `W.C`: hero (orange hoodie), girl (bun), mom (pink, apron), teach (bald, glasses), friend (green hoodie, spiky hair),
  quiet (blue hoodie, glasses), dad (blue sweater, moustache), boss (grey suit, tie).
- Sets (`only('NAME')`, x offset): BED 0, KIT 40, CLS 80, PARK 120 (`parkMode(day)`), HALL 160 (school lockers), OFF 200, VOID 240 (game menu).
- Helpers: place, idle, walk, sit (place(...,{seated:true})), hpBar (label/col/flash), heartMeter, floater, pop, toast, trophy,
  loading, menu, banner, counter, glitch, thought, shot(pos, look, focus, aperture). Set S.mood = {name: 'happy'|'sad'|'angry'|'shocked'|
  'smug'|'nervous'|'panic'|'love'|'neutral'}; the speaking character lip-syncs automatically.
- Thumbnail = `meta.thumb` big title shown from frame 0 to 2.6 s — a DIFFERENT font (Anton / Archivo Black / Fira Sans italic …),
  colour and layout every video.
- Rules: captions bottom only; no subscribe ask mid-video; arms from shoulders; both arms visible; feet on floor; colourful neon glossy look.
- Test before voice is ready: make `t_<vid>/timeline.json` with fake 2.4 s lines + `vid_t_<vid>.js` re-exporting the spec
  (see how it was done in the 2026-12-14 session), then
  `node /home/claude/otl/shot3.mjs t_<vid> 1.5,3.9,... v3/st/x` and LOOK at every still (faces visible, nothing cropped, UI readable).

## 7. Build + render (~20-25 min per video, run sequentially)
```bash
cd /home/claude/otl/v3 && python3 build_tl.py <vid> && python3 mix3.py <vid> && ./render.sh <vid>
ffmpeg -y -framerate 24 -i <vid>/fr/f_%04d.jpg -i <vid>/mix.wav -vf "unsharp=5:5:0.5:5:5:0" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart <vid>/final.mp4
```
QA: grab 4 frames, check them; transcribe voice.wav with faster-whisper and compare with the script; loudness mean ≈ -15 dB.

## 8. Upload (Buffer)
1. Copy final.mp4 to `/home/claude/ifty/videos/whatif/<vid>.mp4`, `git add --sparse`, commit, push to main.
2. `upload_asset` with url `https://raw.githubusercontent.com/vezeifty2025-lang/Ifty/main/videos/whatif/<vid>.mp4`.
3. create_post on all 3 channels, `mode: customScheduled`, `schedulingType: automatic`, dueAt today 12:30, 16:30, 19:30 Asia/Dhaka (+06:00)
   (if a slot is <15 min away or past, use the next free slot or shareNow). Skip slots that already have a What-If post scheduled.
   - YouTube: metadata.youtube {type: regularVideo, title, categoryId "1", madeForKids false, privacy public}
   - Facebook: metadata.facebook {type: post}
   - Instagram: metadata.instagram {type: reel, shouldShareToFeed: true}
   - asset video metadata thumbnailOffset 900 (the title frame).
   - Title: "What If … ? | Shorts Animation Cartoon" (short). Description: 2 sentences incl. Shorts, Animation, Cartoon + the
     "send this to …" line + a question. Hashtags: exactly 5 lowercase: #shorts #animation #cartoon #whatif + 1 topic tag.
4. Add vids to `research/used_topics.json`, push episodes/spec files to `whatif_studio/studio/`, commit + push.

## 9. Report
SendUserMessage in Bangla: 3 topics, voices used, scheduled times, audit highlights, and SEO for each video in separate
copy-ready code boxes (title / description+hashtags / keywords — 12 YouTube keywords).

## Session notes 2026-12-15 (faster + safer)
- `download.pytorch.org` is blocked in the cloud session: skip that pip line, `pip install chatterbox-tts faster-whisper` pulls torch from PyPI.
- Do NOT run `gen.py` and a render at the same time (out-of-memory kill). Voice first (~12 min for 24 lines), then render.
- gen.py now normalises numbers ("30" = "thirty") so correct lines are not retried.
- build_tl.py: `python3 build_tl.py <vid> [tempo] [gap]` also trims pauses; tempo up to ~1.12 to stay at or under 24 s total (end + 2.2).
- Engine canvas is now true 1920x1080 (was 1600x900 upscaled): ~2.2 s/frame, ~20 min per video.
- resetRig now resets hip height (legs were detached in a standing scene after a seated one).
- New sets: HOME (x 280, front door: `homeState({open, sky})`, sofa), CAFE (x 320, table for two). New cast: sis, heroP (hero in purple hoodie), bully, mail (mailman), date.
- New helpers: `dog(x,z,ry,t,{mode:'stand|sit|run|lie|bark',mood,sock,tilt})`, `floorSit(ch)`, `PROPS` (sisPhone, brokenPhone, cookie), `PACK` (backpack), `questLog(items,p,{title,side,top})`, `options(opts,sel,p,{side,top,w})`.
- BED set looks hazy: set `W.bloom.strength = 0.15` there.
- `banner()` is centred by CSS; move it with `.replace('style="', 'style="left:26%;top:60px;')`.
- `bash enc.sh <vid>` encodes, prints size/loudness and writes a 1-fps contact sheet to st/Q_<vid>.jpg (mkdir st first).

## Session notes 2026-12-16
- `gen.py` is killed by the kernel (silently) if stills are rendered while it runs. Write specs during voice work, render stills after. It resumes from existing wavs.
- `python3 chk.py` (tts/) re-checks every line with whisper small.en and prints length + text next to the script. Read all of them.
- `python3 fake.py vid1 vid2` (studio/) makes the `t_<vid>` test timelines.
- world.js additions: `XMAS`, `PILE`, `TILES`, `FEAST` (set `.visible = true` each frame), `GIFT`+`carry(ch, GIFT.mom)`, `HATS`, `SHADE` (dad as a lamp), `BLANKET`, `party(t)`+`dance()`, `night(k)`, `KITT` (hide the kitchen table), `meter()` (fixed bar), `chip()`, `bubble()`. `decoReset()` clears them all every frame.
- player.js: `S.after = () => ...` runs after `pose()` (closed eyes while sleeping).
- Emoji such as ⚡ need `font-family:Noto Color Emoji`. Inside the JS strings write the font name without quotes.
- Keep fixed bars at top 100-215 and aim the camera `look` y at 2.0-2.45 so the bar does not cover faces.
- `python3 chkfinal.py vid1 vid2` (tts/) transcribes the finished final.mp4 with music, as the last audio check. Run it after all renders.

## Session notes 2026-12-17
- First check `list_channels`: `isDisconnected: true` means every post to that channel will fail. Tell the user to reconnect it in Buffer (Facebook dropped on Dec 16).
- Per-line pauses: add `"gaps": {"1": 0.7}` to a vid in episodes.json (seconds after that line). Use it when the viewer has to read a joke on screen. Keep end + 2.2 at or under 24 s.
- `st.sh <vid>` (copy it to /home/claude/otl/) renders 13 stills from the real timeline and writes one contact sheet to v3/st/C_<vid>.jpg.
- `all.sh` idea: loop render.sh + enc.sh over the 3 vids with nohup, then poll.
- world.js additions: `shades(drop, tilt)` sunglasses on hero, `cross(ch)` folded arms, `TUTU`, `PIZZA` (friend), `SOCKS` and `CONSOLE` (hero), `BAGS` (mom), `FPHONE` (friend), `boots(x,y,z,ry,s)`, `suitcase(x,z,ry)`, `wallet(x,z,ry,t,{mood,bills,s,hit})` creature, `tear(ch,p,side)`, new set `SHOP` (x 360).
- Hug pose that keeps both faces visible: the two about 1.34 apart, rotation +0.8 / -0.8.
- hideAll() now resets root scale, so a scaled-down kid version does not leak into the next scene.

## Session notes 2026-12-18
- Facebook still `isDisconnected: true`; FB posts are still created so they go out if the user reconnects before the slot.
- all.sh now loops over a list at the top: edit the vid names on that line by hand (a greedy `sed` wiped the loop body once).
- Patch one scene without a full re-render: render only frames from `int(lines[i].s*24)` to N with shot3.mjs into a temp folder, rename them into `fr/` with the frame offset, then `bash enc.sh <vid>` (~5 min instead of 20).
- Fixed top bars (boss HP, timers): aim the camera `look` y at 2.3 or the bar sits on the faces. Banners that pop late: put them low (`top:770px`) above the caption, not over the cast.
- New in specs (copy freely): `dlg()` typewriter RPG dialogue box + `tag()` NPC label (vid_npc_family), speedrun `timer()`/`splits()` + `run()` pose (vid_gift_speedrun), centred `boss()` HP bar (vid_her_dad_boss).

## Session notes 2026-12-19
- Whisper scored "What a sneaking…" 0.96 against "What if…", so gen.py kept a hook that misses "if". Read the line-0 transcript yourself. If "What if" is not heard, `tts/redo_whatif.py` (edit text/ref) retries until whisper hears "what if".
- Close-ups: the camera needs ~2.5-3.5 units of distance from a face; 1.5 or less fills the frame with one head. 
- all.sh: write the whole line with `echo '…' > all.sh`; a bad `sed` left the old vid list in place once and it started rendering old videos.
- New in specs: GTA wanted `stars()` + police `pol()` vignette and `passed()` MISSION PASSED (vid_wanted_level), `det()` SVG polygraph panel with LIE/LOVE stamp (vid_lie_detector), arcade `slot()` player panels + co-op meter (vid_player_two).
- Thumb fonts used so far: Fira Sans italic, Bitter, Anton, Archivo Black, Inter, Montserrat, Poppins, Comic Relief, DM Sans. Still unused: Gelasio, Crimson Text, Caladea.
- The session was cut once mid-render: the render loop AND the `http.server` died (shot3 then fails at once with "done" and 0 frames). Start both with `setsid nohup … < /dev/null & disown`. Resume a half-rendered video with `studio/resume.sh <vid> <first missing frame>` (copy to /home/claude/otl), then `bash enc.sh <vid>` (see `studio/all2.sh`).
- Keep sleeps while waiting at ≤ 5 min per command.

## Session notes 2026-12-20
- The working copy may already exist at /home/claude/ifty (not sparse): `git fetch --depth 1 origin && git reset --hard origin/main` instead of re-cloning.
- `fake.py` and `st.sh` now use the real line count (9-line scripts were cut at line 8 before).
- DAD and TEACH share ref v10_1; BOSS and QUIET share v10_4. Never let two characters with the same ref talk in one video (relatives video: one uncle speaks).
- Whisper misheard "marks"→"march", "seat"→"seed", "combo"→"cobbo", "grades"→"grace": avoid short words that sound like other words in the last line; re-check with chk.py (small.en) every time.
- Table scenes (KIT + FEAST): hero ry 0.75 / dad ry -0.75 (not ±1.3) so their faces turn to the camera.
- Thumb fonts used: + Gelasio, Caladea, Liberation Sans Narrow italic. Keep thumb text ASCII (curly quotes and "·" garbled in Gelasio). Emoji on the end card question render as outlines: prefer ❤️/🎄/💘 that showed in colour.
- New in specs: `qte()` button + shrinking ring (vid_crush_qte), `lobby()` 5-slot party panel + KICK PLAYER? dialog (vid_home_lobby), projectile question `shotQ()` + shield ring (vid_relative_damage).

## Session notes 2026-12-21
- Facebook still `isDisconnected: true` (6th day); FB posts are still created.
- A raw `<div class="pop" style="left:…">` has no translate(-50%) (only `pop()` adds it): long labels run off the right edge. Use `left:70px;transform:none` or the `pop()` helper.
- `read A B < file` fails when the file has no trailing newline: pass patch frame numbers literally.
- Camera rule of thumb in this engine: a single standing character needs ~4.5-5.5 units of camera distance (look y ~2.0); 3 units already fills the frame with the head and puts it under the top HUD.
- Thumb fonts used: + Crimson Text (mom_remember), Gillius ADF (dad_dialogue), Carlito italic (friend_streak).
- New in specs: GTA-style `gta()` notification (vid_mom_remember), radial reply `wheel()` + `msg()` text bubble + drafts panel (vid_dad_dialogue), streak `hud()` with countdown timer (vid_friend_streak).

## Session notes 2026-12-22
- Facebook still `isDisconnected: true` (7th day); FB posts are still created.
- Specs can build their own props: `import { clay, mesh, rbox, glow } from './engine.js'` and `import { THREE, scene, C } from './world.js'` at the top of the spec; add a Group to `scene` or a character's `body`, and set its `.visible` yourself in EVERY line/endScene (decoReset does not know it). Examples: food-tub tower on the hero's back + floor pile (vid_mom_inventory), scarf + loot beam (vid_secret_santa), storage boxes on the bed (vid_home_tips).
- OFF set: the hero at z -1.4 hides behind a desk monitor; put him at z 0.7 and keep the camera z ≤ 5.7 (camera beyond ~6 sits behind the room's front wall and shows a blank wall).
- Thumb title over faces: the hook frame is the thumbnail, so put the title at `top:auto;bottom:150px` when the cast's heads are in the top half.
- `tts/redo2.py vid:idx …` regenerates single lines and checks them with whisper small.en (line 0 must start with "what if"). Whisper misheard "knits"→"needs", "where is my bed"→"guide", "Walking speed"→"Walk in speed": rewrote those lines.
- Thumb fonts used: + Anonymous Pro (home_tips), Bitstream Charter italic (mom_inventory), Cardo (secret_santa).
- New in specs: loading bar with tips `load()` (vid_home_tips), 4x4 inventory grid + weight bar `inv()` (vid_mom_inventory), rarity loot `card()` common/rare/legendary with flip-in (vid_secret_santa).
- The session was cut again mid-render of video 3 (container restart at frame 379): `resume.sh secret_santa 378` + `enc.sh` finished it in ~9 min. Upload each video as soon as it is encoded, so a cut never costs an already-finished slot.

## Session notes 2026-12-23
- Facebook: Buffer now REFUSES new posts to the disconnected page ("This channel is disconnected", HTTP 400), so no FB posts were created. Only YT + IG went out until the user reconnects ITZ Dynorix AI.
- The container restarted mid-render again (frame 349 of video 1): `resume.sh` + `enc.sh` via all2.sh finished it. Restart `http.server` first.
- Own 3D props in a spec: a glowing spawn beam (`BEAM`, torus rings + additive cylinder). Keep the cylinder opacity ≤ 0.05 or it washes out faces standing inside it.
- Kitchen scenes look hazy with the default bloom: set `W.bloom.strength = 0.2` there.
- A dark "paused" overlay with `backdrop-filter:grayscale` killed the neon look: use a light purple tint (alpha ≤ 0.2) and night(≥0.8) instead.
- hpBar takes 0-100, not 0-1.
- Whisper heard "Dad... I'm hungry" as "that I'm hungry": rewrote to "Hey Dad, I'm hungry." "I only know" → "I only note": use "I just know".
- Thumb fonts used: + Lora (mom_respawn), FreeSans bold oblique (dad_combo), DejaVu Serif Condensed (crush_pause).
- New in specs: GAME OVER + respawn ring `gameOver()` and lives counter (vid_mom_respawn), fighting-game `combo()` counter with draining timer (vid_dad_combo), PAUSED badge + `pmenu()` pause menu + phone chat panel + crossed-out drafts (vid_crush_pause).

## Session notes 2026-12-24 (last audit day)
- Audit period ended (Dec 14-24). From Dec 25: skip step 2, keep 3 videos/day. Facebook still `isDisconnected: true` (9th day): only YT + IG.
- HOME/OFF cameras: keep camera z ≤ 5.6 (6.4 showed only the orange front wall). To fit a top HUD over a standing cast, move the cast back to z -2 and aim look y 2.5-2.6 instead of pulling the camera back.
- Compact full-width top bar (battle-pass track, ~170 px tall at top 60) leaves faces free with look y ≥ 2.5.
- Whisper heard "Hi Mom" as "I'm out", "Free tier gets socks" as "sucks": use "Hello Mom", "gets you socks". redo2.py fixed both in 1-2 tries.
- Thumb fonts used: + Open Sans (mom_login), Roboto (dad_battlepass), Liberation Serif (crush_travel). Still unused: GFS Baskerville, Source Sans 3, Inter Display.
- New in specs: login calendar `cal()` + flip reward `card()` (vid_mom_login), battle-pass track `pass()` + own 3D controller PAD / open BOX / TV light (vid_dad_battlepass), `map()` with fast-travel button, `errBox()`, portal `ring()` (vid_crush_travel).
- An own 3D prop placed off-screen "behind the camera" must really be behind it: the TV at z 3.6 sat in front of the end-scene camera (z 4.0) and the whole end card went black. Check the end-card still too. Patched only frames 515-567 and re-encoded.

## Session notes 2026-12-25 (first day after the audit)
- Facebook still `isDisconnected: true` (10th day): only YT + IG. A quick IG metrics glance still helps: battle pass (funny dad) 18 s avg watch early, mom login 6.4 s, crush pause 6.0 s, dad combo 8.7 s. Funny dad keeps winning.
- The default `hero` has a white round toy head (no hair): that is the design, not a missing texture.
- Voices took only ~11 min for 27 lines; whisper again heard "Dad, you…" as "that you" (use "Hey Dad, …") and "Your turn to rest" as "Your tend" (use "You get to rest").
- Captions show the episodes.json text: after the voice is made you can change a line's text to digits ("Locked. 999.") without regenerating the wav.
- PARK bench (seated) cameras: look y 2.3 and camera distance ≥ 4 (look y 1.9 put the heads under the top HUD, distance 3 filled the frame with heads).
- Thumb fonts used: + Source Sans 3 (dad_patch), GFS Baskerville (mom_dayoff), Inter Display (friend_secrets). Still unused: Lora was used; try Merriweather/Oswald if installed (check fc-list).
- New in specs: `notes()` patch-notes window with BUFF/NERF/BUG tags + glitching HIDDEN FIX row (vid_dad_patch), flipping `days()` counter + `tick()` task checklist (vid_mom_dayoff), `vault()` secrets counter + `files()` owner list (vid_friend_secrets).

## Session notes 2026-12-26
- Facebook still `isDisconnected: true` (11th day): only YT + IG. IG glance (metrics last refreshed Dec 25 11:09 UTC): battle pass 14.8 s avg watch (best ever), dad patch 7.2 s, mom login 6.0 s, crush travel 5.5 s.
- Fresh container: `/home/claude/otl` did not exist; setup + Chatterbox install took ~5 min, voices ~25 min for 25 lines (model download included).
- Own 3D containers (fridge) must be hollow: a solid rbox body hides everything placed inside. Build back/side/top/bottom panels and put the glowing back panel at the back (it blocked the shelves at the front).
- `.thumb div` is `display:inline-block` (index.html): stacked title lines in a thumb need `display:block` on each inner div, or they sit side by side and run off-screen.
- `W.meter()` with left 70 was cut off at the top; use a chip-style div for single values.
- Whisper: "Wait for the top stat" heard as "top staff" (use "top one"); "Mom is the …" lost "Mom" at the start (use "Wow. Mom is …"); "what's for dinner" heard as "what for dinner" (use "what are we eating tonight?"); "always there" → "all is there" fixed on a redo.
- Thumb fonts used: + TeX Gyre Heros Cn (dad_leftovers), TeX Gyre Schola (mom_savefile), TeX Gyre Adventor (friend_wrapped). Still unused: TeX Gyre Bonum/Pagella/Termes, Utopia, Loma, Latin Modern Sans Demi Cond.
- New in specs: durability bars `dur()` with BROKEN state + hollow 3D fridge with door + turkey/pie props (vid_dad_leftovers), save-select `slots()` with locked MOM.SAV + `momSav()` rows and AGE counter (vid_mom_savefile), Wrapped story `card()` with big counter / loading bar / YES-NO renew buttons + "on my way" bubbles (vid_friend_wrapped).
- chkfinal heard the friend_wrapped hook as "But his best friends…" under the line-0 chime; dropping the line-0 sfx + `mix3.py` + `enc.sh` (no re-render, ~1 min) made "What if" clear. Check the hook in chkfinal before uploading; skip the chime on line 0 when the hook starts on a soft "What".

## Session notes 2026-12-27
- Facebook still `isDisconnected: true` (12th day): only YT + IG. Fresh container again; Chatterbox install ~4 min, voices ~22 min for 26 lines (HF throttling warning printed, download still worked).
- Whisper: "Bro, pick money" heard as "roll" (use "Dude"); "Year complete" heard as "You're complete" (use "The year is over"); "Calls from Mom he missed" heard as "calls her mom" (use "Missed calls from Mom: 30").
- Panels at top-right (600-700 px wide) cover the face of whoever sits in the frame centre: aim the camera `look` x ~0.9 units toward the panel side so the cast sits on the other half (PARK bench duo: look P+0.9 with the panel right, P-0.9 with it left).
- The hook title (thumb) hides the cast when both sit in the same half: a compact title at top-left (top:40-50px, ~110 px font) + look y 2.9-2.95 (heads lower) worked for KIT and PARK.
- CSS `zoom:1.2` on a whole HTML panel is a quick way to enlarge small text panels without rewriting every font size.
- Thumb fonts used: + TeX Gyre Bonum (dad_whatday), Utopia (mom_yearstats), Loma (crush_wish). Still unused: TeX Gyre Pagella/Termes, Latin Modern Sans Demi Cond.
- New in specs: spinning weekday `counter()` with spin/unknown/lock modes + rubber `stamp()` (vid_dad_whatday), golden year `stats()` panel with locked hidden row + 12-month check grid (vid_mom_yearstats), `wish()` menu with cursor/CONFIRM, stuck `loadBar()` at 99 %, typewriter phone text + CSS `fireworks()` (vid_crush_wish).
- The container restarted again mid-render (dad_whatday frame 281): restarted `http.server`, `resume.sh dad_whatday 280` + enc.sh via all2.sh. Commit the spec files BEFORE rendering so a restart cannot lose them. `git push` to the lowercase remote prints "repository moved": push to https://github.com/vezeifty2025-lang/Ifty.git.

## Session notes 2026-12-28
- Facebook still `isDisconnected: true` (13th day): only YT + IG. Fresh container; Chatterbox install ~4 min, voices ~30 min for 26 lines.
- Hugging Face returned 429 for `faster-whisper-small.en` (only base.en was cached by gen.py): `tts/redo2b.py` and `tts/chkfinal_b.py` are the same scripts on base.en; run them with `HF_HUB_OFFLINE=1`.
- base.en heard "What if Mom had…" as "would have mom had" (gen.py kept it at 0.9): always read the line-0 transcript; redo2b fixed it on the first try. "I'm staying up" heard as "on staying up": wrote "I am staying up".
- Engine pose() overrides head/body rotation set inside a line: put slumped/sleeping poses (body.rotation.z, head tilt, closed eyes) in `S.after` (see `sleepy()` in vid_dad_stamina).
- KIT set camera: bigger z = farther. Mom at the stove (z -3.9) framed well at camera z 3.5-3.9, look y 2.85-2.95 (z 0.9 filled the frame with her head). HOME sofa close-up of a seated character: camera z ~2.6-2.9, look y 2.35.
- A value that wobbles (e.g. `100 - 2*sin - 1`) can print 101 %: keep wobbles under the max. Patched by rendering only frames 0-94 straight into fr/ and re-running enc.sh (~4 min).
- Thumb fonts used: + TeX Gyre Pagella (dad_stamina), TeX Gyre Termes (mom_quest), Latin Modern Sans Demi Cond (friend_readycheck). Still unused: Latin Modern Roman Demi, TeX Gyre Heros (plain), LM Mono.
- New in specs: `stamina()` panel with clock + drain/refill and floating `zzz()` (vid_dad_stamina), `quest()` main-quest log with done/on rows, progress bar and a locked final row that changes text (vid_mom_quest), `ready()` 5-player NYE ready-check with ✔/✖ and cancel reasons (vid_friend_readycheck).
