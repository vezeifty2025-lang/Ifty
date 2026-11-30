---
name: emotion-scale-face-edit
description: Edit the user's face-talking (talking-head) video in the warm sunset-glow reference style, picking subtitles, light, zoom, graphics and B-roll from an emotion scale so the visuals follow what he is saying. Use whenever the user gives a video of himself talking and asks for an edit.
---

# Emotion-scale face-talking edit

Use this when the user uploads a video of himself talking to camera and wants it edited "like the reference". The source is the user's own footage: never replace his face or voice, only grade, caption, zoom and add graphics.

## Reference breakdown (35 s, 3:4, 30 fps, Bangla)

Measured from the reference clip (frames sampled at 1 fps plus close-ups).

| Part | Time | What is on screen |
|---|---|---|
| Talk, low mood | 0-19 s | Seated talking head, chest-up, white tee, desk with phone showing a chart. Orange "sunset lamp" circle glows on the wall behind the head. Two-line Bangla subtitle at the bottom. Slow, heavy delivery. |
| Prop reveal | 19-26 s | He puts on black sunglasses, leans back, chin up. Subtitles disappear. Camera sits slightly closer. Mood flips to confident. |
| B-roll montage | 25-30 s | Luxury shots: helicopter on grass, phone call with blur-to-sharp focus pull, bodyguards walking away. No subtitles. |
| End card | 31-35 s | Platform end card with handle. |

Story shape: doubt and darkness, then a silent prop moment, then proof shots. The edit withholds text exactly when the picture carries the point.

### Light and colour
- Key look: warm, soft, low contrast. Wall average about `rgb(135,95,75)`; skin is warm, shadows lifted, slight bloom on highlights.
- Backdrop accent: one large orange disc behind the head, core about `#FF8A1F`, falling off to `#C2571A`, soft edge. It works as a halo and separates the head from the wall.
- No hard vignette, no cold colours anywhere in the talk section.

### Subtitles
- Bangla, rounded handwritten-style face, bold.
- Fill about `#E6933A` (measured `rgb(232,147,53)`), darker orange stroke, soft outer glow of the same hue.
- Two lines, 3 to 5 words per line, centred, sitting at 78 to 90 % of the height, over the desk and not over the face.
- Phrase-by-phrase replacement in sync with speech. No per-word colour change, no box behind the text.

### Motion
- Camera is almost locked. Energy comes from his acting (hand gestures, lean, head tilt) and from a small punch-in at the mood flip.
- Montage shots are 1 to 2 s each, with a focus pull or slow push inside the shot.

Not measured: exact music track and SFX. Treat audio as a soft pad under the talk and a lift at the reveal; confirm with the user if it matters.

## The emotion scale

Transcribe the user's video with word timestamps (see `auto-captions-whisper`), split into phrases, and tag each phrase with one level. Then apply the row.

| Lvl | Emotion in the words | Light / grade | Glow disc | Zoom / motion | Subtitle | Graphics / B-roll | Sound |
|---|---|---|---|---|---|---|---|
| 1 | Sad, lost, tired, "nothing works" | Darker by 15 %, saturation down 20 %, slight cool-free desaturation, soft vignette 0.35 | Dim, 40 % opacity, deeper `#C2571A` | Very slow push-in 100 to 104 % over the phrase | Fill `#D9A066`, weak glow, slower fade-in (8 frames) | None. Keep the frame empty | Low pad, no hits |
| 2 | Doubt, question, worry | Reference neutral warm | 60 % | Locked, or 2 % drift | Reference orange `#E6933A`, normal glow | Small "?" or thought icon near the head, optional | Soft riser into the next line |
| 3 | Explaining, calm fact | Reference neutral warm | 75 % | Locked; cut to 108 % on a new point | Reference style; key word in `#FFD27A` | Simple supporting graphic beside the head: number, icon, one chart line | Light tick on each graphic |
| 4 | Realisation, turn, "but then" | Brightness +8 %, contrast +10 % | 90 %, pulse once | Snap punch-in to 112 % in 4 frames, hold | Key word scales 115 % with stronger glow | Light leak or orange flash for 6 frames at the turn | Whoosh + soft hit |
| 5 | Confidence, success, flex | Brightness +12 %, warm highlights, bloom up | 100 %, slightly larger | 110 to 115 %, slow push; lean-back moments held | Hide subtitles while a prop or gesture makes the point; otherwise gold `#FFC24A` with strong glow | Proof B-roll montage, 1 to 2 s shots, focus pull in; real app screens when an app is named | Beat drop, bass hit on first B-roll |
| 6 | Anger, warning, urgency | Contrast +18 %, slight red push in the glow | 100 %, `#FF5A1F` | 115 % with 3 px shake for 8 frames | White `#FFF3E0` with red-orange stroke, 1 line, bigger | Warning mark, red underline on the key word | Impact hit |

Rules for using the scale:
1. One level per phrase. Change level only when the meaning changes; hold a level for at least 1.5 s so the grade does not flicker.
2. Move between levels over 6 to 10 frames, except level 4, which snaps.
3. Levels follow the words. If he says something sad with a smile, tag by the words and soften one level.
4. Graphics appear on the exact word they illustrate and leave when the phrase ends.
5. Never cover the eyes or mouth. Graphics sit beside or above the head; subtitles stay in the bottom band.
6. End on level 5 or a clear call to action, then the end card with the user's own handle.

## Build steps

1. Probe the source (size, fps, duration). Keep the source aspect; target 1080 wide.
2. Transcribe with faster-whisper large-v3-turbo, passing audio as a float32 numpy array. Set the language explicitly (`bn`, `hi` or `en`); auto-detect mislabels Bangla as Hindi.
3. Correct the transcript text by listening context, then group words into 2-line phrases of 3 to 5 words per line.
4. Tag each phrase 1 to 6 and write a spec JSON: `{start, end, text, level, keyword, graphic}`.
5. If the footage has no glow lamp, add the disc in the edit: a blurred radial gradient behind the head (segment the person, or place it above the shoulders and mask with a soft luma key).
6. Render in Remotion: source video as base layer with per-level grade (CSS filters or colour matrix), zoom via scale on the video layer anchored on the face, subtitle layer, graphics layer, B-roll overlays.
7. Follow `fast-render` and `clear-video-export` for speed and a sharp encode.
8. Inspect frames at every level change before delivering.

## Do not
- No cartoon characters on this style.
- No cold or blue grades, no boxed captions, no per-word karaoke colours.
- No B-roll that implies guaranteed income or results; proof shots must be the user's own or clearly generic.
