# Ready characters, places and props
Look at `assets/library-cast.jpg` and `assets/library-sets.jpg` first. Then:

`const Q = require('../../library/world5.js')` gives everything below plus the whole engine (`Camera`, `C`, `S`, `F`, `CAST`...). Each world file extends the one before it, so load only `world5.js`. Exact arguments are at each function in `library/world1.js` to `world5.js`; `projects/example_mind_reader/story.js` shows most of them in use.

In argument lists: `c` canvas, `cm` camera, `t` time, `o` options, `s` size, `x, y` pixels. Functions with `cm` are 3D sets in metres. The others are flat pictures in pixels.

## Characters (`CAST`)
hero | naya (Vihaan, the quiet new boy) | maa | papa | nani | tinni (class 1) | tmum (Tinni's mother) | meera | miss (the strange new teacher) | sir (maths) | bhaiya (canteen) | guard | uncle, didi, debt (neighbours) | sci (scientist) | king, rani (school play) | kabir, zoya, arjun, dev, sana, rohan (school)

Keep these people looking the same in every video. Add a new one by copying a line in `CAST`.

- `place(c, cm, who, {x,z}, pose, light)` stands someone in a 3D set.
- `fig(c, who, x, y, s, pose)` draws someone flat; `x, y` = point between the feet.
- `dfig(c, colour, alpha, fn, {rim, rx})` tints only the figure and adds a rim light: use it at night.
- `groundSit`, `kneel`, `headHold` are ready body poses.

## Places
| Place | Call |
|---|---|
| Classroom, seats, pupils | `classroom(c,cm,t,o)`, `seats(c,cm,t,o)`, `desk`, `chair`, `beam` (light), `SEATS`, `NEW` (new boy's seat) |
| Classroom front with chalkboard | `boardWall(c,t,fn)`; `fn` draws the chalk |
| School hall with lockers | `S.corridor(c,cm,o)` |
| Kitchen, morning and night | `kitchen(c,cm,t,o)`, `nightKitchen(c,cm,t)`, `table` |
| School bus, inside and outside | `bus(c,cm,t,o)`, `busSeat`, `busSide(c,x,y,s,t,heads)` |
| Canteen | `canteen(c,cm,t,o)`, `counter`, `displayCase` |
| Block of flats, city at night | `building(c,t,o)`, `cityAround`, `nightSky`, `moon` |
| Bed from above | `bed(c,t,o)`; `o.who` = sleeper |
| Terrace at sunset | `terrace(c,t,o)` |
| Annual-function hall | `hallA` (facing the stage), `stage`, `rowsBack`, `hallB` (facing the audience), `rowsFront` |
| Costume cupboard, yard at night | `almirah(c,x,y,s,o)`, `yard(c,t,o)` |
| Inside his head | `voidBg(c,t,colours...)` |
| Hospital, office, calendar | shots `naniS`, `job`, `weeks` in the example story |

## Props and effects
- **Food:** paratha, halfParatha, plate, dish, tumbler, glass, samosa, chimta, leaf, steam2
- **School:** paper, sheet, pen, bag, chess (with `piece`, `posAfter`), lightShoe, crown
- **Home:** gasCyl, flame, clock, gramophone
- **Song and wall:** goldNote, orbitNotes, brick, noteBrick, noteWall
- **Mind:** ICN (thought icons for `F.bubble`), ring, glow, brain, xray, monster, brokenHeart, heart, spark
- **Air:** smoke, puffs, flies
- **Dark hall:** eyes, mini (cheap crowd people)
- **Screen:** thumb (like button), counter10 (big countdown), text, bulb
