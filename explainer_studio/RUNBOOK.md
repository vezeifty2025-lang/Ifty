# Daily Explainer Runbook ("Bolt" 16:9 3D/2.5D explainers)

Two new videos per day → YouTube (Beyond Logic By Ifty), Facebook (ITZ Dynorix AI), Instagram (beyond.ifty), all via Buffer.
Reference episodes: `episodes/iss_never_falls/` (newest, no mascot) and `episodes/jet_blades_dont_melt/` (script, beats, Remotion scene file). Talk to the user in Bangla.

## !! CHARACTER RULE (user, 2026-12-10)
- The user REJECTED the "Bolt" robot mascot ("don't give this junk character"). Never use hero_*.png robot renders again.
- Characters must look like the characters in the user's reference video. The character spec lives in `reference/CHARACTER_LOCK.md` (+ frames in `reference/frames/`).
- If `reference/CHARACTER_LOCK.md` does not exist: still make the videos WITHOUT any mascot (cinematic Blender object/environment shots + 2.5D cutaways, see episodes/iss_never_falls), and remind the user once in the final message to attach the reference reel.

## !! FOLLOW CTA RULE (user, 2026-12-10)
- Every video must give viewers a reason/option to follow, but NEVER as a mid-video interruption (viewers leave). Do it in the last ~2 s after the payoff line: end card with the character pointing at an animated platform-accurate Follow/Subscribe button (social-ui-kit style), plus a teaser of tomorrow's topic ("Tomorrow: why elevators can't free-fall — follow so you don't miss it").
- Caption/description and first comment also end with a follow line + tomorrow's teaser (series hook drives follows).

## 0. Setup (fresh cloud session, ~5 min)
```bash
cd /home/claude && git clone --depth 1 https://github.com/vezeifty2025-lang/Ifty ifty   # if not present
cp -r ifty/explainer_studio studio && cd studio && npm install
python3.11 -m venv /home/claude/bpyenv && /home/claude/bpyenv/bin/pip install -q bpy   # Blender 5 (only if new props needed)
pip install -q --break-system-packages faster-whisper soundfile
```
- Remotion browser: `remotion.config.ts` points to `/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell` (fix the glob path if the version differs).
- (OLD, robot rejected) Mascot poses already rendered in `public/renders/hero_*.png` (wave, wave_blink, strain, shock, think, point, present, present_blink, cheer, blow) + `apron.png`, `blade.png`, `bus.png`, `soup.png`. REUSE the mascot; render new sets/props per topic with `blender_studio/scenes.py` (add a new `--what` branch). Cycles CPU ≈ 1–2 min per 1080p still; render in background, poll.
- New mascot pose: `blender_studio/hero_rig.py -- --pose X --mood Y --out public/renders/hero_X.png` (poses dict in the file).

## 1. Audit (first 10 days: 2026-12-10 → 2026-12-20)
- Buffer `list_posts` (status sent, last 3 days, includeMetrics true) for the 3 channels; log per-post views/reach/likes/comments to `research/audit_log.md` in the repo (append one dated section per day). Note which hook/topic/time won and apply it to today's picks.

## 2. Topic + script
- Take the 2 highest-scoring unused topics from `research/topic_backlog.md` (skip anything in `research/used_topics.json`; never Pure Oxygen). Re-verify facts with 2 sources via web search; refresh the backlog with new research when < 8 topics remain.
- Script 105–125 words, ~42 s: line 1 promises the payoff ("By the end of this, you'll know…"), short punchy lines, one "Wait… WHAT?!", "You see," pivot, ironic last line, no subscribe ask, no AI clichés. 9–11 beats alternating 3D (mascot on a Blender set) and CUTAWAY (dark glowing 2.5D SVG).
- VARY THE THEME per video: new set/background colors and lighting mood (e.g. arctic blue, desert noon, neon night city, deep ocean, hospital white, space), new cutaway accent colors — keep the mascot identical.

## 3. Voice (Zeo Tool, no permission prompt needed — user's standing rule)
- English: use a DIFFERENT expressive American English voice every video (list_voices language=en, search "excited"/"storyteller"; never Rayhan). eleven_v3 with per-line tags ([excited], [curious], [shocked], [suspenseful], [whispers], [laughs]). preview_voice_generation → generate_voice.
- Download, then master:
  `ffmpeg -i raw.mp3 -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.18:stop_silence=0.15:stop_threshold=-45dB,atempo=1.06,highpass=f=70,equalizer=f=120:t=q:w=1:g=2,equalizer=f=3500:t=q:w=1.2:g=3,equalizer=f=8000:t=q:w=1.5:g=2,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 public/audio/voiceover.wav`
- Word timestamps: faster-whisper small.en on a 16 kHz numpy array (PyAV path breaks; read with soundfile) → `src/data/captions.json` (merge tokens starting with "," or "-"). durationInFrames = ceil(sec*30)+15 in `src/Root.tsx`.

## 4. Build + QA
- Copy `episodes/jet_blades_dont_melt/ExplainerVideo16x9.tsx` pattern: SCENES table from word times, WhipIn transitions, Hero pose swaps with spring pop + breathing + blink, PushIn, Keyword pops, DarkBG cutaways, captions bottom (active word cyan), SFX (`node scripts/generate_sfx.mjs` once), BGM 0.14.
- On-screen social app mentions → realistic app UI recreation. Captions always at the bottom. Keywords must not clip at the right edge (keep x + width < 1880).
- Render QA stills (`npx remotion still ExplainerVideo16x9 qa/s_F.png --frame=F`) for every scene, make a contact sheet, READ it, fix anything < 8.5/10 (max 3 passes).
- Final: `npx remotion render ExplainerVideo16x9 out/<slug>.mp4 --concurrency=2 --crf=16 --x264-preset=veryfast`, then re-normalize audio to -14 LUFS (`-c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=9`). Must be sharp Full HD.
- Thumbnail: a new Thumbnail composition each time — different font AND different layout every video (never the same big-bold or top/bottom split twice). Append it as the last 0.3 s of the upload file (concat filter) and use thumbnailOffset ≈ (duration-0.15 s) in ms.

## 5. Upload (Buffer only, org 6b071b67bda49129ae5431f0)
- Buffer's direct upload host is blocked: commit the mp4 to this repo under `reels_ep/explainer/<slug>.mp4`, push, then `upload_asset` with url `https://raw.githubusercontent.com/vezeifty2025-lang/Ifty/main/reels_ep/explainer/<slug>.mp4`.
- Channels: YouTube `6b071dca8541f09ecba0786f` (type regularVideo — it's landscape, categoryId "27", title ≤ ~60 chars incl. "Shorts Animation Cartoon" words when they fit), Facebook `6b072cbe8541f09ecba18eab` (type post), Instagram `6b071ceb8541f09ecba06ff0` (type reel, shouldShareToFeed true, firstComment = question).
- Schedule with mode customScheduled, Asia/Dhaka (+06:00), DAYTIME slots the user asked for on 2026-12-10: video A at 10:00, video B at 17:00 the same day (run starts 05:37). If a slot has passed, shareNow.
- Every title/description includes the words Shorts, Animation, Cartoon; hashtags lowercase incl. #shorts; YouTube tags = 12 keywords. Titles in English, short.
- Update `research/used_topics.json`, write `out/<slug>_upload_pack.md` (SEO in separate copy-ready code boxes: title / description+hashtags / keywords), commit + push.
- Finish with a SendUserMessage in Bangla: links/schedule times, topics, voices used, audit highlights.

## Notes added 2026-12-11
- Shared building blocks now live in `episodes/*/common.tsx` (theme-parameterised WhipIn/Plate/Keyword/Label/Gauge/Captions/Follow end card). Copy it to `src/` with the episode file. QA stills in one bundle: `node qa.mjs <CompId> <f1,f2,...> <outdir> 0.5` (script in episodes/every_elevator_cable_snaps/).
- New Blender plates script: `blender_studio/props2.py` (shaft, car, governor, storm, jet). Renders take 0.5–2.5 min each at 24 samples.
- Zeo eleven_v3 reads slowly (~60+ s raw): tighten pauses from whisper word times (max gap ~0.3 s) before mastering, atempo 1.06–1.16.
- Buffer's YouTube metadata has no tags field: the 12 keywords live in each upload_pack.md for manual paste.
- Audit day 2: landscape 16:9 on YouTube posts as a regular video, not a Short → 3 views vs ~600 for vertical Shorts. Suggested a 9:16 cut to the user (awaiting their decision).

## Instagram agent skills (user installed 2026-12-11)
- Source: https://github.com/Jakeschincariol/instagram-agent-skill (MIT). A copy lives in `skills/instagram-agent/`.
- Fresh session setup: `mkdir -p ~/.claude/skills && cp -r /home/claude/ifty/skills/instagram-agent/ig-* ~/.claude/skills/`
- Use `/ig-reel` for hooks + scripts (hookscore.py must give the chosen hook 70+ STRONG, beats.py must have no flags) and `/ig-human` before voicing.

## !! NEW CONTENT TYPE (user, 2026-12-11): "AI Simulation: What If"
- The user said the science "why" explainers got no views and asked for a new content type. They chose AI Simulation What-If (format evidence in research/swipe_2026-12-11.md). They kept 16:9.
- Topics now come from `research/whatif_backlog.md` (NOT topic_backlog.md). Follow its format rules: escalating 3 stages, AI SIMULATION HUD, hook scored 70+ with /ig-reel, script through /ig-human.

## Notes added 2026-12-12 (first What-If day)
- New reusable files: `blender_studio/whatif.py` (plates: gut, gut --variant burn, stomach, rock, rock --variant hot, city, crater) and `episodes/ai_*/whatif_hud.tsx` (persistent AI SIMULATION HUD: badge, LVL 1-3 pills, sim clock; StageSlam, Shake, Flash, Grade).
- Blender speed: 28 samples at 1080p took 25+ CPU-min per plate. Use `--samples 12` (denoised) and 1600x900 for the gut cave: 1-4 min each. Script already caps bounces and turns off caustics.
- ig-human detect.py ignores sentences of 1-2 words for burstiness: mix 3-4 word lines with 18+ word lines. beats.py: hook line ≤ 8 words; "1m" is not counted as a number, "10 km" is.
- Whisper can drop a shouted line ("Wait... WHAT?!" + next sentence): re-transcribe that window with medium.en and patch captions.
- Keep on-screen hook keywords up within the first 0.5 s (delay ≤ 15 frames).
- Buffer post ids 2026-12-12: A (10:00) YT 6b1c95dbf30f22d706999073, FB 6b1c95dc6424bceeb2eb5790, IG 6b1c95dcf30f22d706999074; B (17:00) YT 6b1c976d6424bceeb2eba51f, FB 6b1c976d669944ad5fa702a1, IG 6b1c976eeb81417f37dfa793.
- Teasers promised on screen: B ends with "Tomorrow: AI stops Earth spinning for 1 second" → make backlog #3 first on 2026-12-13.

## Notes added 2026-12-13
- Zeo Tool voice balance ran out (309 characters left this month; a ~800-char script is refused). Fallback used: Kokoro TTS via `kokoro-onnx` in a python3.11 venv (torch/pytorch.org is blocked; the onnx model + voices download from GitHub releases thewh1teagle/kokoro-onnx model-files-v1.0). Script: `scripts/kokoro_tts.py <tagged.txt> <voice> <out.wav> <speed>` (strips [tags]). Voices used: am_fenrir (A), af_heart (B). Ask the user to top up Zeo to go back to eleven_v3.
- New Blender plates: `blender_studio/earthmoon.py` (pole, coast, moon, nightland --variant moon|dark, beach --variant low), 10 samples @1600x900 = 30-80 s each. World sky gradient: Generated Z is -1..1, so ramp stops sit at 0.0-0.45.
- ig-human burstiness counts lines as sentences: run detect.py on the joined prose version (one sentence per line), and beats.py on the line-split version.
- Buffer post ids 2026-12-13: A (10:00) YT 6b1ddfd6bee0e9daaeac1724, FB 6b1ddfd62efac0defce6211a, IG 6b1ddfd6cc218f1d977361a3; B (17:00) YT 6b1de02ccc218f1d9773b2ea, FB 6b1de02d576400542846fbbb, IG 6b1de02dcc218f1d9773b313.
- Teaser promised on screen: B ends with "Tomorrow: AI gives Earth Saturn's rings" → make backlog #5 first on 2026-12-14.

## Notes added 2026-12-14
- Zeo Tool voice balance: 12 characters left (window resets 2026-12-24). Kokoro fallback again: am_michael (A), af_bella (B). Used so far: am_fenrir, af_heart, am_michael, af_bella. Next: am_puck / af_nicole / am_eric / af_sarah. Kokoro setup: python3.11 venv /home/claude/ttsenv + `pip install kokoro-onnx soundfile` + the 2 model files (2 min). Whisper hears Kokoro's "Wait... WHAT?!" as "Weight. What?": patch captions.
- New plates `blender_studio/rings.py` (ringearth --variant hero|edge|shadow, skyline, runway, scale); 12 samples @1600x900 = 1-4 min each. The `shadow` variant is too dark to use: the ring shadow was drawn as a 2.5D cutaway instead. Jet cut-out: `props2.py --what jet` (transparent PNG).
- SVG linearGradient on a perfectly vertical <line> has a zero-width bbox and renders nothing: use a solid stroke.
- Another routine now posts vertical "What If Life Had…" cartoons on the same 3 channels overnight (00:00-03:00 Dhaka). Keep them out of this series' comparison but note them in the audit.
- Buffer post ids 2026-12-14: A (10:00) YT 6b1f3376409ff957989f2506, FB 6b1f33765f81751efe39a152, IG 6b1f3377cc218f1d97d75d47; B (17:00) YT 6b1f33abbee0e9daae0fd27e, FB 6b1f33ac4e5641fbccf2a956, IG 6b1f33acbee0e9daae0fd280.
- Teaser promised on screen: B ends with "Tomorrow: AI swaps the Moon for Jupiter" → make backlog #7 first on 2026-12-15.
