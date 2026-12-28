---
name: toi-style
description: Make 16:9 story videos in the user's blue-hoodie-boy cartoon style - ink-outlined 2D characters in perspective sets, second-person Hinglish narration, fast cuts, a few well-placed sounds and quiet music, rendered in code. Use for "toi-style", "toi style video", "hoodie boy video", "same style as the school video", "next part" of such a film, merging its parts, changing its sound or music, or a new script or voiceover in this look.
---

# Toi Style

2D ink-outlined characters (white ball head, big indigo eyes) standing inside a real perspective set, told in second person ("tu..." / "tum..."). Everything is drawn in code, so any shot can be changed and re-rendered. No image generator is needed.

**Output:** 1920x1080, 30 fps, MP4 (H.264 + AAC). The blue-hoodie boy is the user's own character: keep him exactly on model.

## The creator's standing choices
These came from the creator's own feedback. Follow them without asking again; what they say in the current chat wins.
- **Start straight away.** Voiceover plus script is enough. No setup questions.
- **The voiceover is final.** Never trim, stretch, re-time or replace it. Everything else is timed to it.
- **No captions.** Lettering inside the scene (a sign, a chalkboard) only when the story needs it, and say so when you add any.
- **Few sound effects.** Only where the scene needs one, and it must be the sound of what is on screen. The opening stays almost bare. An earlier mix with about two effects a second was rejected as too much.
- **One listening sound.** Whenever the hero hears someone's thoughts, use the `hear` cue, the same one every time, and nowhere else.
- **Levels against the voice:** music 20%, effects 30%.
- **Music fades:** 5 s in at the start of the film, 5 s out at the end.
- **Many parts, one film.** When parts arrive one at a time, build each, join it to the earlier ones and deliver the whole film so far, always at the same file path.
- **Sound feedback changes only sound.** Do not re-render or re-encode the picture.
- Reply briefly in the language they write in.

## Read these when you need them
- `references/sound.md` - which moments get a sound, cue format, levels, music. **Read before writing any `cues.json`.**
- `references/library.md` - 24 ready characters and about 25 ready places and props. Read before drawing anything new.
- `references/style-analysis.md` - the reference video measured shot by shot. Read before planning a new film.
- `references/animation-camera.md` - body mechanics, camera recipes, staging rules, known pitfalls. Read before writing shots.
- `projects/example_mind_reader/story.js` - 71 finished shots from the creator's film (home, school, hospital, office, inner worlds, like/subscribe ending), with its sparse `cues.json`. `projects/demo_mann_ki_awaaz/story.js` - 12 shots in the school hall. Copy the closest shot instead of starting blank.
- `assets/cast.png`, `assets/look.png`, `assets/library-cast.jpg`, `assets/library-sets.jpg` - what correct output looks like.

## Setup (once per machine)
`bash scripts/setup.sh` installs the drawing library, Whisper and the free Hindi voice. If the user always records their own voice: `bash scripts/setup.sh novoice`. Work in a writable copy of this folder.

## Workflow
1. **Get the voice.**
   - *User sent a voiceover:* `python3 scripts/align.py projects/NAME voice.mp3 hi`. It keeps the recording as it is and writes `timings.json` (phrases) and `env.json` (voice loudness per frame, for talking mouths). Fix the `heard` text against the script; leave the times alone.
   - *Script only:* write `projects/NAME/script.json` (copy the template), then `python3 scripts/make_vo.py projects/NAME`. Write `hi` in Devanagari, English words included (फुटबॉल), so they are pronounced properly. Tell the user this voice is clear but less expressive than a real recording.
2. **Plan shots** from `timings.json`: one idea per shot, 1.0-2.3 s each, about 1.5 s on average. Cut 0.05-0.15 s before the phrase that needs the picture. Table columns: time, spoken words, picture, camera, sound. Leave the sound column empty for most shots.
3. **Copy `projects/_template`** to `projects/NAME`. Write one function per shot in `story.js`, each a pure function of `t`, so any frame renders alone. `DUR` must be a whole number of frames divided by 30 and equal to `duration` in `cues.json`.
4. **Look before rendering.** `node engine/render.js projects/NAME sheet 0.3 1.2 2.4 ...` gives a contact sheet in seconds; `still 1.9` gives a full frame. Check two or three times per shot, including the middle of every fast move and every blink.
5. **Write `cues.json`** from `references/sound.md`, using the same event times as the picture.
6. **Build.**
   - *One-part film:* `bash scripts/build.sh projects/NAME final_name`.
   - *Part of a longer film:* `node engine/render.js projects/NAME video`, then the join below.
   - Rendering takes about 80-240 s per 1000 frames on two cores, joining about 60 s per 1000. For anything over a minute of film run it in the background and wait for `picture.mp4 N frames`.
7. **Quality gate** (below). Fix, rebuild, deliver.

## Joining parts
`python3 scripts/merge.py full/film.mp4 projects/part1 projects/part2 projects/part3`

List every part in order, every time. It remixes all parts so the 5 s fades sit only at the two ends of the film, joins them with one encode, then checks frame count, loudness and that each voice still starts exactly where it was recorded. It replaces the old film only when all checks pass. Keep every part's `out/picture.mp4`; without them the film cannot be joined again.

New parts keep the same cast, sets and running objects. Before writing, look at the last frames of the previous part so the join reads as one film.

## When only the sound changes
Edit `cues.json`, then `python3 scripts/merge.py full/film.mp4 <all parts> --sound-only`. The picture is copied bit for bit and the script confirms it is identical. For a one-part film, give its finished MP4 and that one project.

## Story recipe
- **0-2.5 s hook:** the hero is visible in frame 1 and the line opens a contradiction ("Poore school ko lagta hai tu ajeeb hai").
- **Secret or rule** by 6 s, shown with a graphic idea rather than explained.
- **Threat introduced like a star:** low angle, one insert that proves status.
- **Physical turn** at about 55%, hard sound, music cuts out.
- **Inside moment** (eye, thought, close object), slower and cooler.
- **Reversal**, warm light, then a silent reaction as the last beat.
- Short present-tense sentences of 3-9 words. "Tu" is the viewer. The narrator also speaks other characters' lines.
- **Give feelings an object** and carry it through the film: a song drawn as a brick wall, a secret as a "?" under glass. Bring it back changed at the payoff.

## Engine cheat sheet
```js
const cm = new Camera({x,y,z,yaw,pitch,roll,f});     // metres; +z down the hall, lockers at x=+2.6, windows at x=-2.6
S.corridor(c, cm, {blur, farBlur, sun});             // full set, reflections and projected sunlight
place(c, cm, 'hero', {x,z,blur,reflect,shadow}, pose, light);
pose = {exp:'sad'|blend(a,b,k), yaw, pitch, tilt, bodyYaw, lean, bob, blink, blush, tear, lookX, lookY, pack,
        armL:{hand:[x,y],pose:'rest|open|fist|point|grip|flat',bend,ang}, legL:{foot:[x,y],rot}, prop, front:{armL:'over'}}
```
- Character units: feet at y=0, up is negative, hero 800 units = 1.30 m. `yaw` turns the head (+ = screen right, PI = back view); `bodyYaw` turns the torso.
- Expressions: neutral sad worried shock smile soft smirk angry scared sly. Always `blend` between them over 0.2-0.4 s.
- Cast: hero, kabir, meera, zoya, arjun, dev, sana, rohan. Add a character by copying a line in `CAST` (body, top, colours, hair).
- `kf`, `ramp`, `kick` cover keyframes, eased moves and springy follow-through. `local(cam, X, worldPoint)` pins a hand to something in the set.
- `F.hearing`, `F.bubble`, `F.tiffin`, `F.eyeShot`, `F.iris`, `F.motes`, `F.grade` are ready effects.
- Hooks for one-off changes: `pose.face`, `pose.after` and `pose.deco` draw on the head or body; `pose.noLegs` hides the legs behind furniture; `pose.sit` seats a figure.
- Classroom, kitchen, canteen, bus, terrace, stage and more are ready: `const Q = require('../../library/world5.js')`. For a place that is not there, draw boxes with `poly` and `seg` in metres, as `kitchen()` does.

## Quality gate
Do not deliver until all are true.
- [ ] 1920x1080, 30 fps, right length, no black or frozen frames (`qc.py`; for a joined film `merge.py` ends with "ready"). Every "unplanned spike" is an impact or transition you meant.
- [ ] You have looked at the rendered film, not only stills: tile it at 3 frames a second with `ffmpeg -ss S -t 18 -i picture.mp4 -vf "fps=3,scale=240:-1,tile=9x6" -frames:v 1 strip.jpg`.
- [ ] Frame 1 already shows the hero and works as a thumbnail.
- [ ] Hero matches `assets/cast.png`: bald white head, two-dot eyes, blue hoodie, cyan strings and dashed pocket.
- [ ] Standing feet do not slide, hands touch what they hold, no limb passes through a torso, nothing covers a face or eyes by accident.
- [ ] `mix.py` prints no warning: 10-15 sound moments a minute, 2-4 in the first 20 s of the film.
- [ ] Each sound lands within one frame of its action and is the sound of that action. Every `hear` cue is a moment when he really listens to a mind.
- [ ] Every line is understandable in the final mix; loudness near -14 LUFS, peak below -1 dB.
- [ ] No captions, lettering or logos that were not asked for.

You can measure sound but not hear it. Say so in one line when delivering, and ask for the time of anything that sounds off.
