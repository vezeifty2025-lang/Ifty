# Reference video analysis
File: 61.8 s, 1920x1080, 25 fps, stereo AAC. Measured with scene detection, frame strips, pitch and loudness tools, and Whisper. Items marked (judged) are read by eye.

## Shot list
| # | Time | Length | Picture | Camera and motion |
|---|---|---|---|---|
| 1 | 0.00-3.64 | 3.6 | Hero walks to camera; students stare and whisper; a passer-by crosses | Floor-level, slow rise and push |
| 2 | 3.64-8.80 | 5.2 | Khaki legs wipe the frame; waist, then face; bully closes in behind | Cut hidden by the wipe; tilt up |
| 3 | 8.80-9.84 | 1.0 | Bully grabs the backpack | Medium, locked |
| 4 | 9.84-10.80 | 1.0 | Shove: hands snap out, body arcs back | Wider, holds the arc |
| 5 | 10.80-11.80 | 1.0 | Impact; papers fly past the lens | Close, big foreground parallax |
| 6 | 11.80-13.20 | 1.4 | Bully against the window, sneer then grin | Low angle, tilted horizon |
| 7 | 13.20-14.40 | 1.2 | Hero looks up, blinks, mutters | Close-up |
| 8 | 14.40-15.64 | 1.2 | Both small in a long hallway | Wide |
| 9 | 15.64-16.92 | 1.3 | Bully, hands on hips, smirk | Low hero shot |
| 10 | 16.92-18.40 | 1.5 | Trophy cabinet and team photo | Insert, pan and push |
| 11 | 18.40-20.36 | 2.0 | Medals and cups | Insert, pull back |
| 12 | 20.36-21.60 | 1.2 | Bully's back fills centre; two friends step in | Frontal, symmetric |
| 13 | 21.60-23.16 | 1.6 | Bully towers over hero | Medium two-shot |
| 14 | 23.16-24.16 | 1.0 | Small "sorry" | Close-up |
| 15 | 24.16-25.24 | 1.1 | Hand cupped to ear | Low medium |
| 16 | 25.24-26.48 | 1.2 | Friend laughs between them | Three-shot |
| 17 | 26.48-27.60 | 1.1 | Collar grab | Reverse three-shot |
| 18 | 27.60-29.28 | 1.7 | Pinned to the locker | Wide two-shot |
| 19 | 29.28-31.28 | 2.0 | Hero flinches; mark under the eye | Close-up |
| 20 | 31.28-32.92 | 1.6 | Three bystanders look away | Frontal group |
| 21 | 32.92-36.44 | 3.5 | Grip on the collar, then down to his hand | Continuous tilt and push |
| 22 | 36.44-39.44 | 3.0 | Open hand closes to a fist | Extreme close-up |
| 23 | 39.44-41.48 | 2.0 | Bully in front, friend filming behind | Focus pull |
| 24 | 41.48-42.72 | 1.2 | The scene inside a phone screen | Insert |
| 25 | 42.72-44.60 | 1.9 | Three more phones come out | Frontal pan |
| 26 | 44.60-45.44 | 0.8 | Phone reflected in the eye | Extreme close-up |
| 27 | 45.44-46.44 | 1.0 | Fist opens | Match cut to shot 22 |
| 28 | 46.44-47.56 | 1.1 | Pushed to the floor | Wide |
| 29 | 47.56-49.60 | 2.0 | Shoe stamps on the notebook | Floor insert |
| 30 | 49.60-52.12 | 2.5 | Legs pass; the hall empties | Low, foreground wipes |
| 31 | 52.12-53.40 | 1.3 | He opens the notebook | Push-in |
| 32 | 53.40-57.04 | 3.6 | Shoe print, finger on the number 46 | Top-down insert |
| 33 | 57.04-58.60 | 1.6 | He touches the bruise | Close-up |
| 34 | 58.60-61.04 | 2.4 | Mirror, from behind | Wide, slow push |
| 35 | 61.04-61.79 | 0.7 | Reflection | Medium |

## Visual style
- Outline: dark indigo `#24055c`, never black, about 5-10 px, thicker on near figures.
- Hero: head about a third of his height; white with a lavender crescent on the left; hoodie `#0049cf`; strings `#49cbe8`; trousers `#14288c`. No neck, no nose.
- Eyes `#24025c` with one large and one small highlight. Brows and lids do most of the acting. Tough characters get flat lids.
- Shading: soft gradient plus one or two darker bands and a few crease lines.
- Set: painted, no hard outline. Red lockers `#d5303a` to `#7e1822`, tan walls, cream ceiling, maroon skirting, reflective floor.
- Light: warm sun from the windows on the lower lockers and floor; hazy far end. Private moments go cooler.
- Composition: low cameras, strong corridor perspective, large blurred foreground pieces.

## Motion
- Held poses with small breathing, joined by quick changes of about 3-6 frames.
- Shove: wind-up, snap, long hold on the arc, cut on impact.
- Walk: head and body dip, hem swings late, feet cross near the centre line.
- Blinks and small head turns keep close-ups alive.

## Edit
35 shots, average 1.8 s. Hard cuts; variety comes from size changes, foreground wipes and match cuts. Close-ups follow lines about feeling, inserts follow facts.

## Voice
French, second person, present tense, one narrator doing every part. Median pitch about 187 Hz over the first 25 s, with a wide range (139-269 Hz, 10th-90th percentile). Pauses mostly 0.3-0.6 s, longest about 0.9 s, before the reveal.

## Sound
Integrated loudness -18.5 LUFS. In narration gaps the remaining sound sits around -33 to -44 dB RMS, so the bed is far below the voice. (judged) Effects mark contacts: steps, grab, locker hit, paper, shoe, tap.

## Typography
No captions or titles. The only lettering is inside the world (the 46 on the shoe, posters).

## Problems seen, and what this skill does instead
| In the reference (judged) | Here |
|---|---|
| Head turns swap between drawn angles | Features sit on a rotating sphere, so turns are continuous |
| Shove pose holds almost still in mid-air | Eased moves with springy follow-through |
| Front-walk feet drift over the floor | Side walks lock the standing foot to the floor |
| 46 of 1,545 frames are near-duplicates | Every frame is drawn at 30 fps; `qc.py` flags frozen ones |
| Set and figure light do not always agree | One sun direction drives floor, lockers and figure warmth |
