# Animation and camera guide
## Body mechanics
- **Anticipate, act, settle.** Wind up 6-9 frames, strike 3-5 frames (`'in'` ease), settle with `kick()`.
- **Offset parts.** Head leads a turn; torso follows by 2-4 frames; hem (`sway`) and strings (`string`) trail with `kick`.
- **Walks.** `walkFront(phase)` toward camera, about 1.9 steps/s for sad, 1.9 with `amp` 1.05 for heavy. `walkSide(distance, dir, stride)` takes the distance really travelled, so the planted foot cannot slide. Hero stride about 120 units, tall body about 215.
- **Life in holds.** Always add `bob: 2*Math.sin(t*2.2)` and a blink every 1.5-3 s. Never blink two neighbours together.
- **Contact.** Pin hands to the world with `local()`. Props go through `prop` so they stay between arms and head.
- **Fear** is a 2-unit tremble at about 7 Hz plus a crouch, not large shaking.

## Camera recipes
| Purpose | Settings |
|---|---|
| Opening walk | y .42 rising to .92, f 1.0, pitch easing down |
| Feeling close-up | f 1.38, 1.5 m to 1.2 m push, set blur 9 |
| Power shot | y .62-.78, pitch .33 to .28, small roll easing out, f 1.42 |
| Two-shot at lockers | yaw about 1.5, f 1.2 to 1.42 push after the hit |
| Window line-up | yaw -1.5, f 1.28, truck along z |
| Over shoulder | near figure at blur 13, f 1.42 |
| Eye dive | zoom .98 to 1.24, then 9.5 in the last 12 frames, into darkness |

- One main move per shot, `io` ease, still travelling at the cut. Add `hand(t)` drift at about 5 px.
- Shake only on impact: `kick(t, HIT, 1, 11, 9)` at 16-24 px, gone in 0.4 s.
- Stay on one side of the pair between the block and the offer, so left and right never swap.
- Hard cuts by default. Use an iris or dive only to enter a mind or memory.

## Pitfalls already met
- A foreground passer-by must never cover the hero in the first 10 frames.
- Hand targets closer than about 120 units to the shoulder fold the arm into a ball.
- Front-facing knees must bend toward camera; lowering the hips a lot makes bow legs.
- A pulse that starts at full value jumps; give it 2-4 frames of attack.
- Judge blinks at the half-closed frame, not only open and shut.
- Draw figures far to near. `front:{armL:'over'}` puts a hand over the face.
- A hand raised to the face, a hug or a phone call easily covers the eyes. Check that frame; move the hand target 40-60 units outward.
- Notes, bubbles and rings orbiting a head must pass behind it or above the brows.
- Crowds and foreground people must not hide the door, sign or prop the line is about. Place them after the camera is set.
- Someone writing on a board covers the words. Stand them to one side and check the whole phrase fits in frame.
- An overshooting ease (`kick`, back-ease) can push a radius below zero and crash the render; clamp it with `Math.max(0, r)`.
- A shot that starts with an empty background reads as a mistake. Have the subject in frame, or entering, by frame 3.
- If a render is stopped, its child processes may keep writing. Check that `pgrep -fa render.js` is empty and delete `out/p?.mp4` before rendering again.
