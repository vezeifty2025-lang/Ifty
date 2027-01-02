# TOI studio: one "What If" film a day (YouTube + Facebook only)
Owner speaks Bangla: talk to them in Bangla. Since 2026-12-29 this is the ONLY content for YouTube "Beyond Logic By Ifty" and Facebook "ITZ Dynorix AI".
Nothing goes to Instagram or TikTok. All older routines (What-If 3D toy, stickman, science, trading) are off: ignore their rules.

## 0. Setup (~5 min)
```bash
mkdir -p /home/claude/work && cp -r /home/claude/ifty/toi_studio/. /home/claude/work/ && cd /home/claude/work && npm i --no-audit --no-fund
pip install -q --break-system-packages -r requirements.txt; pip install -q --break-system-packages chatterbox-tts faster-whisper   # several minutes; use setsid nohup
```
Read `SKILL.md` (engine), `references/toi-master-prompt.md`, `references/make-toi-thumbnail.md`, `references/sound.md`, `references/animation-camera.md`.
Copy scenes from `projects/luck/story.js` (65 shots), `projects/lies30/story.js` and `projects/example_mind_reader/story.js`; look in `library/` before drawing anything new.

## 1. Research (every day, before writing)
- Web search the TOI channel (@TOI-Histoire) and similar second-person "What if you..." cartoon channels; what is getting views now.
- Known TOI winners: secretly training for 10 years (41M), choose your SPEED every morning (25M), understand every language (13M), Mom secretly training (11M), everyone thinks you're weak (10M), mafia boss as student (9.5M), breathe underwater (8.7M), talk to animals (8.4M), "in this city..." rules (5.5-7.3M), go back 60 seconds (6.7M).
- Write 10 ideas, score them (curiosity in the title, visual gag potential, emotional twist, not already on YouTube), pick the best one not in `research/used_topics.json`. Search the chosen title on the web first; if the same video exists, change the angle. Never copy TOI's script, characters or thumbnail.
- VARY day to day: family twist / funny city rule / superpower / school secret / time / mystery. Never the same type, setting or twist two days running.

## 2. Script
- About 2 minutes, 1,600-1,900 characters, 35-45 short lines, simple words. Line 1 is the "What if" hook, line 2 promises the ending. Turn at ~55%, twist at ~75%, warm or funny last line.
- Give characters their own spoken lines (owner asked for varied dialogue). New sentence patterns every time: do not reuse openings or closings from earlier scripts.
- No subscribe ask in the middle. No captions.

## 3. Voice: LOUD AND CLEAR (owner's complaint: words could not be understood)
- `setsid nohup python3 scripts/make_vo_loud.py projects/NAME > /tmp/vo.log 2>&1 &` (~20-30 min for 2 minutes). Never run it while rendering (memory).
- `who`: NARR deep narrator, OLD older man, KID hero, BULLY, MAN. Change which reference is the narrator between days (edit `REF`: v10_5 and v10_1 are the brightest and clearest; v09_3 is dull, use it only for short kid lines).
- Do not use the old Kokoro voice (`make_vo_en.py`) for the narrator; it is the one that was hard to understand. Never the "Rayhan" voice.
- Read `vo_report.json` yourself. Any line where a word is missing or wrong: reword it simpler, delete its wav in `vo_lines/`, run again.
- In `cues.json`: `"music_level": 0.11, "sfx_level": 0.22`. After mixing, transcribe the FINAL mp4 with faster-whisper small.en: at least 95% of the words must match the script, otherwise lower the music. Loudness about -14 LUFS, peak below -1 dB.

## 4. Picture
- 1920x1080, 30 fps, 50-65 shots, each a pure function of `t` timed from `timings.json`. Mouth of the speaking character only, from `env.json` (`timings.json` gives `who`).
- Hero: the blue-hoodie boy exactly on model (`assets/cast.png`). Nobody has a forehead dot. Both arms visible, nothing covers a face, feet on the floor, no sliding.
- Check with `node engine/render.js projects/NAME sheet t1 t2 ...` and LOOK at every shot before rendering. Then `... video` in the background, `python3 scripts/merge.py projects/NAME/out/final.mp4 projects/NAME --crf 20`, `python3 scripts/qc.py`.
- Final file must be under 95 MB (GitHub and Buffer both stop at 100 MB).

## 5. Thumbnail (1920x1080 JPG, under 2 MB)
- Copy the drawing helpers in `thumbs/thumb7.js` (approved look: `thumbs/reference_stolen_luck.jpg`). One clean scene, one huge prop in the middle with the label on it, relaxed hero with half-closed lids and pink cheeks, someone secretly doing something, bright real setting, thick black outlines, 0-4 words.
- Neat, not busy. Different setting, colours, prop and font each day (`fonts/`). LOOK at it at 320 px wide too.

## 6. Upload (Buffer only; org 6b071b67bda49129ae5431f0)
1. Copy to `/home/claude/ifty/videos/toi/NAME.mp4` and `NAME.jpg`, commit, push to main. Remove `videos/toi/*.mp4` older than 7 days in the same commit.
2. `upload_asset` with `https://raw.githubusercontent.com/vezeifty2025-lang/Ifty/main/videos/toi/NAME.mp4`; wait for ready.
3. `list_channels` first. YouTube `6b071dca8541f09ecba0786f`: customScheduled, 21:00 Asia/Dhaka the same day (10 a.m. New York), metadata.youtube {type: regularVideo, title, categoryId "1", madeForKids false, privacy public}. If 21:00 has passed, use shareNow.
4. Facebook `6b072cbe8541f09ecba18eab`: same time, metadata.facebook {type: post}. If `isDisconnected` is true Buffer refuses it: skip it, and tell the owner to reconnect the page in Buffer.
5. Before posting, `list_posts` for today: never post the same film twice (the owner sometimes uploads by hand; check the titles).
6. Buffer cannot set a custom YouTube thumbnail. Send the JPG with SendUserFile and tell the owner to set it: YouTube Studio app > the video > pencil > thumbnail.

## 7. SEO
Title short, English, "What If ...?" + "| Shorts Animation Cartoon". Description: 2-3 lines incl. Shorts, Animation, Cartoon, one question, and a follow line. Lowercase hashtags including #shorts. 12-15 keywords.
Report: title / description+hashtags / keywords, each in its own code box.

## 8. Save
Add the topic to `research/used_topics.json`, copy the project's `story.js`, `script.json`, `cues.json`, `timings.json` and the thumbnail script back into this folder, add a dated line under "Session notes" with anything learned, commit, push.

## Session notes
- 2026-12-29: studio created. `projects/janitor` has script and finished voice; it needs shots, thumbnail, upload. It is the first film of the routine.
- Voice generation can die if the session goes idle; it resumes where it stopped (finished lines are cached). Keep polling in the foreground, at most 10 minutes per command.
- 2026-12-29 (janitor made, 73 shots, 2:15): start new films with `const Q = require('../../library/kit.js')` (street, runs, big hands, confetti, lip sync via `track(__dirname)`), and copy `shot(name, time, fn)` from `projects/janitor/story.js`. That file also has: flat lockers wall, stairs, library with falling bookcase, school gate, photo wall, car, bench, mop, bucket, wet-floor sign, calendar day cards, pocket watch, old-man versions of the cast. Gloves: `glove:'#ffc93c'` on a CAST entry.
- `python3 scripts/words.py file` prints every word with its time: use it on `vo.wav` to place cuts inside a line, and on the final mp4 for the 95% word check.
- `qc.py` needs the project path written as `./projects/NAME`. A render takes about 4.5 minutes. The limiter in `merge.py` is now 0.78 because 0.82 peaked at -0.9 dB.
- Hands near a seated or front-facing face cover it: keep the hand target outside x +-130 or below y -450. People sitting on a bench: use `groundSit`, not `sit`.
- TOI check on 2026-12-29: 621K subscribers (vidIQ); the "secretly ... for 10 years" pattern is still its biggest film (41M), latest films are mafia boss student (8.2M) and strongest in school (9.8M).
- Next film: not school and not a secret helper (used today). Facebook page was still disconnected in Buffer.
- 2026-12-30 (elevator made, 77 shots, 2:12, 363/363 words heard): `projects/elevator/base.js` is reusable: hero at 3 (`baby`), 30 (`man`, beard) and 80 (`old`, white beard, `cane`), `sam`/`samOld` (red star cap), `mom`, `lobby` with elevator, `cabin`, `panel` of age buttons, `park(c,t,dusk)`, `bench`, `poster`. Its `wash` covers zoomed views; the kit one leaves a visible rectangle when used inside `zoomAt`.
- Fast way of working: write fake `timings.json`/`env.json` (len/14+.2 s a line) and draw all shots while the voice is generating (about 50 min for 41 lines when both run). `node scripts/shotsheet.js projects/NAME out.jpg 4 0.3,0.85 shot1 shot2` makes a contact sheet by shot name.
- `cuts.json` holds cut points inside a line (from `words.py`), read by `at(id, k)`. `mkcues.js` writes `cues.json` from the shot times.
- `make_vo_loud.py`: `script.json` may now set `"refs"` (voice per role) and `"pitch"` (KID 1.18 sounds like a child). Narrator today v10_1; yesterday v10_5. Avoid "eighty, too" (heard as 82).
- If Hugging Face answers 429, wait 90 s and run again. `qc.py` takes two arguments: the video, then `./projects/NAME`.
- "Choose your AGE every morning" is already used by other small channels (Trovix and others), so the elevator angle was made instead. TOI list (OutlierKit, 26 Dec): grandma training 36M, choose your speed 23M, every language 11M, no one had ever seen your face 6.5M, city where it is forbidden to sleep 6.3M.
- Next film: not a magic place and not a lost person found (used today). Good candidates: an "In this city..." rule or a superpower comedy. Facebook page still disconnected in Buffer.
- 2026-12-31 (sorry made, 76 shots, 2:21, 403/404 words heard): `projects/sorry/base.js` is reusable: `city(c,t,x,{night})` with shops and posters, `van`, `jail`, `bars`, `hall`, `deskM`, `house(c,t,{open,night,inside})`, `room`, `sofa`, `bubble` (speech), `guitar`, `boat`, `skate`, `cake`, `cat`, `banSign`, `mposter`; cast `maya`, `mayor`, `bro`, `cop`, `cop2`, `big`, `jw`, `jt`, `bride`, `groom`.
- Never pass a 3-digit colour (`'#fff'`) to `wash`, `mix` or `rgba`: it paints a solid brown frame. Hands holding something in front: left `bend: 1`, right `bend: -1` puts the elbows outside; the opposite crosses the arms. Use the `open` hand, not `point`, for a raised hand (one finger looks rude).
- Voice took about 45 min in all; drawing contact sheets at the same time ran the machine out of memory once, and it resumed from the finished lines. Lines that are spoken too fast can be slowed with `atempo=0.82-0.93` on the raw wav in `vo_lines/`, then run the script again. Narrator today v10_5.
- "City where sorry is forbidden" already exists as small Roblox shorts, so the angle was the arrest, the kind prisoners and the mayor's brother. TOI on 26 Dec (OutlierKit): grandma training 36M, choose your speed 23M, in-this-city films 5.4-6.3M.
- YouTube views in Buffer are still 0-5 a film (about a day late). Next film: not a city rule and not brothers. Good candidate: a superpower comedy. Facebook page still disconnected in Buffer.

- 2027-01-01 (house made, 74 shots, 2:14, 381/381 words heard): `projects/house/base.js` is reusable: `face(c,x,y,s,exp,{v,b,lx,ly,skin,tear,blush})` puts a talking face on anything (exp: ok joy mad sad scared smug bored shut kind shock); `obj(c,name,x,y,s,{e,v,...})` draws clock pillow toilet brush fridge sock washer sofa lamp tv plant toaster mug book cookie case shoes toolbox radio keys door; sets `den`, `bedroom`, `bath`, `kitchenF`, `hallD` (door inside), `porch(c,t,dusk)` (door outside, steps), `shop`, `counterF`, `tableF`; cast `dad` (white shirt, red tie), `dadA` (apron), `mom`, `heroA`. In `story.js`: `sil()` coloured silhouette, `clockW` wall clock, `seat()` = correct `bob` for `groundSit` (passing another bob makes the sitter float).
- Voice: about 45 min for 40 lines; the process was killed for memory once near the end, rerunning continues. Never `tail` the voice log raw: filter with `grep -av Sampling`. Short emotional lines come out too fast: `atempo` 0.78-0.9 on the raw wav. "Ow!" is heard as "Oh": use "Hey!" or "Ouch!". Narrator today v10_1.
- "Every sneeze teleports you" was considered and dropped: at least 9 YouTube videos have it already. "What if all your objects could talk" exists once, so the angle was the front door that keeps Dad's secret.
- Next film: not objects, not a parent's secret. Good candidates: an "In this city..." rule, a time story, or a mystery. Facebook page still disconnected in Buffer.

- 2027-01-02 (statue made, 74 shots, 2:21, 378/378 words heard): `projects/statue/base.js` is reusable: `plaza(c,t,{x,e})` town square with clock tower (e = evening), `fountain` (o.top draws whoever stands on it), `bridge(c,t,{e})`, `pitch`, `goalN`, `ball`, `bakery`, `counterB`, `bigCake`, `taxi`, `bikeman`, `pigeon`, `iceC`, `alarmC`, `watch`, `press` (thumb on the button); `frost(c)` = cold stopped world, call it after the set and before the people who still move; `stony(c, fn, {clip, dark})` turns any drawing to grey stone, also only a part of it. Cast `nora` (red dress, white bow; body `girl`), `ref`, `baker`, `mayor2`, `biker`, `babyH`.
- `python3 projects/NAME/mkcuts.py` writes `cuts.json` by naming the word each inner shot starts on. Copy it: much faster than reading times by hand.
- Girl voice (v09_2, pitch 1.32) comes out too fast: `atempo` .75-.9 on the raw wavs. One-word lines ("Smash!") can start with a second of noise: look at the loudness and trim. Running the voice alone still ran out of memory once; a retry loop around the script fixes it. Wait for SETUPDONE before starting the voice.
- "Stop time" exists on several channels as the plain idea; the angle here is the statue that only lives while time is stopped. Narrator today v10_5. Facebook page still disconnected in Buffer. YouTube views 4-7 a film.
- Next film: not time, not a stopped or magic object, not a lonely child. Good candidates: a body-swap comedy, an animal story, or an "In this city..." rule.
