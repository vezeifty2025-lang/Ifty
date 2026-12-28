# Sound guide
The voice carries the film. Music is a quiet bed, and an effect is an event, not decoration.

## Which moments get a sound
Go through the shot list and ask: *would the viewer notice if this were silent?* If not, leave it silent. Most shots have no effect at all.

| Give it a sound | Leave it silent |
|---|---|
| The thing the line is about makes a noise (alarm rings, door opens, tongs fall) | Pops when an icon or bubble appears |
| He listens to someone's mind: `hear` | Whooshes on cuts, pushes and pans |
| The story turns (lights cut out, a slam, a heartbeat in silence) | Dings on every idea, stamps on every word |
| A repeated action that IS the shot (feet stamping, chess moves) | Cloth, blinks, small hand moves |
| A place needs one bed for a moment (crickets, rain, a crowd) | A second bed on top of the first |

- **Count:** 10-15 moments a minute, where a run of footsteps is one moment. `mix.py` prints the count and warns.
- **Opening:** 2-4 moments in the first 20 s of the film. Let the voice and the first `hear` own it.
- **Match the scene:** use the real thing from `assets/sfx`. If nothing fits, silence is better than a wrong sound.
- **Emotional lines stay bare.** A confession or hug gets at most a heartbeat.
- **Silence is a tool.** Before the biggest hit, or when the story says "quiet", end the music section and every bed.
- Never put two loud effects within half a second unless they are one action.

## The listening sound: `hear`
`{"t": 29.85, "fx": "hear", "g": 0.75, "args": [length, minds, rise, tail]}`

Soft breathy whispering with a faint glow under it. No word can be made out. It drops by half while the narrator speaks. It is the film's signature, so it means only one thing: *he is hearing a mind.*
- `minds`: 1 for one person, 5 for a classroom, 8 for a panicking hall.
- Start it when he tunes in, usually 0.05 s after the cut, and end it when the thought is spoken.
- **Cut it dead** (`tail` 0.03) when the mind goes silent, he switches off, or there is nothing there. The sudden hole is the effect.
- Long `rise` (2-3 s) for panic building, long `tail` (2 s) for noise easing away.
- If a mind contains a song, play `tune` instead.
- **The creator's own sound:** save their file as `assets/sfx/hear.wav` (or `projects/NAME/hear.wav`) and every `hear` cue uses it. If they mention a "provided" sound and no file came, say so and ask for it.

## Levels (automatic)
Everything is measured against the voice. `g` 1 peaks at 30% of the voice peak (`sfx_level` 0.30). Music is set to exactly 20% of the voice while someone speaks (`music_level` 0.20). `merge.py` brings the film to -14 LUFS. Change these numbers only when the creator asks.

Useful `g`: hits, clicks, switches, heartbeats 0.8-1.0; `hear` 0.75; steps 0.5-0.9; paper, plates 0.4-0.6; beds (crickets, crowd, sizzle, wind) 0.25-0.45.

## Cue format
`{"t": seconds, "fx": name, "g": 0-1, "pan": -1..1, "args": [...]}`

**Recorded sounds, first choice:** `"fx": "smp", "args": ["name", start, length, fade]`. Names, lengths and hit times are in `assets/sfx/README.md`. Give long clips a length and a fade of 0.3 or more. Need another? The three free packs named there hold about 1500 more; add only CC0 files.

**Made in code**, for what recordings do not cover: tune (0 or 1, slowness, crackle: an old song's two lines) | rewind (length) | slam (metal locker) | scratch (record stops) | tock (small hard thing lands) | lid (lunchbox) | bell (Hz, length, brightness: monitor beep) | step (gain, heavy) | gulp | squeak | riser (length) | beat. More are listed in the `FX` line of `scripts/mix.py`; whoosh, pop, stamp and shimmer are there too but are the decorative kind to avoid.

**Repeated actions:** cycle `footstep_wood_000` to `_004` (or concrete, grass, carpet) so steps do not sound copied. Take step times from the walk phase.

## Sounds that worked
| Scene | Cue |
|---|---|
| Class full of minds | `hear` 2.75 s, 5 minds |
| Alarm, then the hand hits it | `time-alarm`, cut 0.02 s before the hit |
| Kitchen | `frying_sizzle-2` 0.3, or one `dishes-2` |
| Night | `crickets-1`, start 1, 1.4 s, 0.3 |
| Hall lights cut out | `mechanical-switch-heavy` three times, then `129-power-down` |
| He covers his ears as noise peaks | `hear` 8 minds, `rise` 2.8, `tail` 0.03, then `boom-hit-strong` |
| Counting seconds in total silence | `clock_tick-3` on each number, nothing else |
| His own heart | `heartbeat-1` or `heartbeat-2` |
| Voice inside his head | `boom-hit-medium` once |
| Stranger enters | `doorOpen_2`, then slow `footstep_concrete` at 1.0 |
| Subscribe button | `click-mouse-medium` with `bell-3` 0.3 |

## Music
Each section has start, end, bpm, chords (MIDI notes), pad, arp `[beat, note index, gain]`, bass and drums. Change section with the story: curious, swagger, silence (`hard_stop`), lonely piano, warm resolve. End on the home chord.
- The film fades in over 5 s and out over 5 s. `mix.py` does this for a one-part film; `merge.py` puts the fades at the two ends of a joined film. Run the last section to the very end so there is something to fade.
- For no music, use `"music": []`.
