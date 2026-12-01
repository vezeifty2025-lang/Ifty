# dark-mg explainer, 16:9 (1920x1080) for Instagram (user rule 2026-12-01)
Same spec format as mg/module (example_spec.json there). Blocks: bigtext, player, comments, lock, steps, timeline, browser, strike, follow, teaser, twocards, igreel (phone with IG reel UI and counters: title, sub, inner, counts[4]), chart (growth bars: title, values, labels, fmt "#K").
Layout: left text column x 140-780, right visual x 820-1800. Captions bottom y 900.
render: python3 render.py spec.json vid.mp4 (edit mg169.html path inside). stills: python3 stills.py spec.json /tmp/s "1,5,9".
sfx: python3 sfx.py spec.json voice.mp3 mix.wav
