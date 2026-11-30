# batch3 engine: 2.5D stickman-story video engine

Pipeline: Three.js (SwiftShader) bakes each set ONCE to a 1512x2688 still (+ optional transparent foreground layer, cached in `cache/sets/`) ->
canvas 2D stage draws bg (camera push/pan/tilt/shake/whip/dissolve/flash), 2D bean characters, foreground layer (extra parallax), captions ->
JPEG frames piped to ffmpeg (libx264 crf 17, yuv420p) in N parallel Chrome workers -> audio.py (music + ducking + Foley) -> AAC 192k mux.

## Usage
    node render.js story.json voice.mp3 out.mp4 [--workers 2] [--keep]
    node render.js story.json voice.mp3 x.mp4 --stills 20,60,95      # PNG stills to out/stills/
    node bake.js [setId ...] [--force]                               # pre-bake sets
    node lib/story.js story.json                                     # validate
    ./sheet_sets.sh out.png office grocery ...                       # contact sheet of sets
Demo: `node demo/make_demo.js && node render.js demo/story.json demo/voice.mp3 out/demo.mp4`

## Sets (sets/*.js, id = file name)
office, grocery, street, spaceship, ship (underwater corridor), bedroom (night), courtroom, bank (vault hall), historic.
Add a set: new `sets/<id>.js` exporting `default function(kit){...; return {sky, cam:{x,y,dist,hor}}}` using `sets/kit.js` helpers; `node bake.js <id>`.
Set meta (cache/sets/<id>.json): floorY (frame fraction where feet stand, z=0), ppm (pixels/metre) -> characters auto-scale to 1.7 m.

## Story JSON
    {"meta":{"fps":30,"captionY":0.69,"duration":14.9},
     "keywords":["money"], "words":[{"w":"Hello","s":0.2,"e":0.5,"key":true}],   // "*word*" or digits/?/!/$/% also go yellow
     "chars":{"ann":{"id":"ann","outfit":"#d94a3b","suit":true,"tie":"#1f2a44","style":"bob|tuft|cap|hat|bald|helmet","hair":"#3a2418","glasses":true,"pattern":"stripes","shoe":"#222"}},
     "shots":[{"start":0,"end":2.6,"set":"office",
        "trans":{"type":"cut|dissolve|whip|flash","dur":0.3},            // transition INTO this shot
        "cam":[{"t":0,"x":.5,"y":.5,"z":1,"rot":0,"ease":"inout"}],    // t is shot-relative; x,y frame fractions; z zoom (0.72..1.3 sensible)
        "shake":[{"t":.05,"dur":.4,"amp":18}], "flash":[{"t":0}], "sfx":[{"t":1,"type":"whoosh|thump|boom|ding|pop|rustle|swish"}],
        "chars":[{"id":"ann","talk":true|[[t0,t1]], "look":-1..1, "clipY":"floor",
           "pos":[{"t":0,"x":.5,"y":"floor","s":1,"flip":1,"rot":0,"ease":"lin|in|out|inout|back"}],   // movement => walk cycle automatically
           "pose":[{"t":0,"pose":"idle|point|pointup|shock|shrug|hold|think|wave|cross|hips|slam|cheer|cower|reach|present|clap|phone|type|run"}],
           "expr":[{"t":0,"expr":"neutral|smile|smirk|shock|angry|happy|tired|curious|sad|nervous"}],
           "prop":[{"t":0,"prop":"phone|coin|paper|mug|case|bill|magnifier|bag|gavel|key|box|balloon|star|none","hand":"R|L"}],
           "jump":[{"t":1,"h":80,"dur":.4}], "emote":[{"t":1,"dur":.9,"type":"!|?"}]}],
        "items":[{"kind":"coin|hole|text|glow|<any prop>","pos":[{"t":0,"x":.5,"y":.5,"s":1,"rot":0,"a":1}]}]}]}
Mouth opens from the voice RMS envelope (3-frame smoothed) for characters with `talk`. Blinks every 2-4 s, breathing bob, squash/stretch on jump.
`clipY` + a `hole` item (back + front) gives the occlusion effect (legs hidden in holes/behind counters). Foley is auto-derived (whip, camera moves, shake, flash, jump landing, emote, prop change) plus explicit `sfx`.
Word timings: supply from whisper/TTS timestamps (demo uses heuristic timings).
