# beyond.ifty reel studio — runbook for the daily scheduled run

Goal: 3 new Hindi/Hinglish student-useful AI/study reels per day for Instagram **beyond.ifty** and Facebook page **ITZ Dynorix AI**, in the "Midnight Minimal" style (black stage, centered kinetic text, chat bubbles, notification cards, recreated app screens, DAY n/30 tag, Hinglish captions at the bottom).


## 0. PLATFORM RULES (user, 2026-11-28) — override everything below
- YouTube + Facebook = Bangla cartoon stories ONLY (3 new per day, Toon engine, section 8).
- Instagram = Hindi tech-tips reels ONLY (Bunty voice, Hinglish captions). Never cartoons on IG, never tech reels on FB/YT.
- Buffer org limit: max **10 scheduled posts at a time** (free plan). Schedule the earliest posts first; later ones may need to wait until earlier ones are sent.
- Publish ONLY with Buffer (user, 2026-11-29). Never Metricool.
- YouTube: Buffer free plan = max 2 Shorts per ROLLING 24 h (paid plan 100). Still make 3 cartoons/day. YouTube slots (researched 2026-11-29, Bangladesh peaks 12-2 pm and 8-10 pm): 13:00 and 20:30 Dhaka, 21:45 only if Buffer allows a 3rd. Queue extra cartoons into the next free slot.

## Tools added 2026-11-29
- Eng element `settings`: {k:'settings', at, app:'android'|'whatsapp'|'sanchar', title, icon?, y, h, rows:[{t, sub?, at?, on?(toggle time), val?, bad?, hl?(highlight time)}]} for phone-settings / WhatsApp / gov-app screens.
- Eng theme `cyber` (magenta/cyan glass). Themes now: midnight (default), glass, sunset, aurora, cyber.
- Toon props: bangle, tin (text), karela, diary (multi-line text), phone (text, c); paper accepts `stamp` ('' hides it).
- Cartoon voice tempo: v3 Bangla comes out 80-90 s raw; compress pauses >0.3 s (keep 0.18 s) and tempo 1.05-1.12 to land under 58 s. Caption timing without whisper: gap-based line alignment (see work scripts in AUDIT notes).

## 1. Setup (fresh workspace)
```bash
git clone https://github.com/vezeifty2025-lang/Ifty.git ~/ifty && cd ~/ifty/studio
npm install                              # remotion 4.0.545
pip install --break-system-packages faster-whisper numpy
ls /usr/bin/google-chrome                # remotion.config.ts expects it
```
Fonts and SFX are in `public/`. `tools/` has `comp.py` (silence compression), `finpro48.sh` (mix + final encode), `trq.py` (whisper word timings).

## 2. Research (every run)
Use the deep-research skill (parallel researchers) for: fresh, verified, FREE AI/study features for Indian students (ChatGPT, Claude, Gemini / Gemini Notebook (ex-NotebookLM), Codex, open-source/offline AI), exam-season angles, and hooks. Never repeat a topic already in `reels/` or `specs/`. Notes from Nov 27: `NOTES_nov27.md`.

## 3. Script (35–50 s spoken, Hinglish)
Structure: emotional hook (fear/pain/question, ≤2.5 s) → PROMISE of an end payoff ("aakhir mein ek secret ...") → step 1/2/3 with visible result → mid CTA at ~60–70%: comment ONE keyword ("PPT", "NOTES", ...) + "main DM kar dunga" + follow → payoff delivered → "ye video apne class/study group mein bhejo". Use eleven_v3 emotion tags per line ([panicked], [whispers], [excited], [amazed], [friendly], [conspiratorial], [cheerful]). The resource must NOT be conditional on following. No fake claims, no paid features sold as free, no trading/bots/signals/broker/Telegram.

## 4. Voice
Zeo Tool connector, voice **Bunty** id `7b9mYhmnp0y2qSH1FnBL`, model eleven_v3, language hi: `preview_voice_generation` → `generate_voice(preview_id, confirm:true)` (the user gave standing approval for voice credits). Download the mp3 with curl (zeotool.com is allowed).
```bash
python3 tools/comp.py vo.mp3 vo_c.wav <mp3_duration> 1.04     # removes long pauses, tempo 1.04
# timings: edit tools/trq.py input/output names, run it on vo_c.wav (language 'hi')
```
Write the caption words in Hinglish (Latin letters) using the whisper word start times.

## 5. Spec + render (Eng composition = data-driven engine `src/Eng.tsx`)
Copy `specs/ppt.json` or `specs/nb.json` as a template. Fields: `dur` (vo length + 0.4), `day` ("DAY 3/30"...), `accent`, `words` ("t word|t word|..."), `breaks` (caption group start times), `scenes` [{t, els:[...]}]. Element kinds: line, bubble, typing, emoji, notif, check, spot, comment, follow, strike, step, list, counter, pill, share, app (app: chatgpt | claude | gemini | notebooklm | codex | terminal, with msgs kinds text/file/code/audio/card and an optional typed input). Vary scene grammar between reels (different hero visuals, accents, emoji, layouts) so no two reels look the same.
```bash
npx remotion still src/index.ts Eng /tmp/s.png --props=specs/X.json --frame=N --scale=0.25   # check 6-10 frames, one at a time
npx remotion render src/index.ts Eng /tmp/a.mp4 --props=specs/X.json --frames=0-779 --crf=12 --muted --concurrency=2
npx remotion render src/index.ts Eng /tmp/b.mp4 --props=specs/X.json --frames=780-END --crf=12 --muted --concurrency=2
ffmpeg -f concat -safe 0 -i list.txt -c copy /tmp/raw.mp4
bash tools/finpro48.sh /tmp/raw.mp4 vo_c.wav <vo_len> <video_len> "pop:0.3 whoosh:3.2 ..." reels/<name>_HD.mp4
```
(finpro48.sh reads SFX from studio/public/sfx automatically.) Each render command must stay under 10 minutes (chunks of ≤ 800 frames).

## 6. Publish
Commit + push `reels/*.mp4` and `specs/*.json` to `main`. Video URL: `https://raw.githubusercontent.com/vezeifty2025-lang/Ifty/main/reels/<file>.mp4` (check it returns 200).
Buffer org `6b071b67bda49129ae5431f0`; Instagram channel `6b071ceb8541f09ecba06ff0` (metadata `{instagram:{type:'reel', shouldShareToFeed:true}}`), Facebook `6b072cbe8541f09ecba18eab` (`{facebook:{type:'reel'}}`), schedulingType automatic, mode customScheduled, dueAt in +06:00 (Asia/Dhaka). Slots: **14:00, 19:00, 22:00 Dhaka** (= 1:30, 6:30, 9:30 PM IST). Caption: hook line + keyword CTA + max 5 lowercase hashtags.
If Facebook returns "lost authorization", tell the user to refresh the channel in Buffer.

## 7. Report
Send the user a short Bangla summary: topics, hooks, times, keywords to DM, any failure.

## 8. YouTube cartoons (Toon engine, added 2026-11-28)
- `src/Toon.tsx` = data-driven 2D Bangla cartoon engine (backgrounds: home, village, street, school, office, headroom, hospital; parametric characters with expressions neutral/sad/cry/happy/smile/surprised/angry, poses down/hold/point/wipe/raise/give/hands/face, walk, lip-sync from voice amplitude, props, chips, cards, rain, camera push). Spec examples: `specs/cartoons/*.json`.
- Voice: Zeo eleven_v3 Bangla narrator (Vidya Rg5w9usCZCJdEdW501zk, Ashwat 1JOQMQINvsOLiEu2pZFd, Vyom zx1lYyhBlNDJZ76WzkhR work; Kamal EppcM8bFS2tfl4Xu0tpj speaks too fast/drops lines). `tools/comp.py` with tempo 1.0, amplitude JSON per frame for lip-sync, caption times from silence gaps + whisper.
- Render: `npx remotion render src/index.ts Toon out.mp4 --props=specs/cartoons/X.json --crf=16 --muted --concurrency=2` (~4 min for 55 s), then `tools/finpro48.sh`. Push to `cartoons/`.
- **Buffer limit: max 2 YouTube posts per day.** A 3rd is rejected ("maximum number of posts YouTube allows in a day (2)"); schedule it for the next day.
