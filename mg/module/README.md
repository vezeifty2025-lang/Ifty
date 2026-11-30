# dark-mg-explainer module (Instagram Hindi reels)
1. Voice: Zeo Bunty (7b9mYhmnp0y2qSH1FnBL), eleven_v3, hi, emotion tags + [break 0.5s].
2. Timings: faster-whisper small word_timestamps + ffmpeg silencedetect -> scene start/end + caps.
3. Spec JSON (see example_spec.json): duration, scenes[] (blocks: bigtext, player, comments, lock, steps, browser, strike, follow, teaser, twocards; optional at[]/checks_at[]), caps[[start,end,"Hinglish *accent*"]].
4. python3 render.py spec.json vid.mp4  (Playwright + /usr/bin/google-chrome, 1080x1920 30fps; mg.html path inside render.py)
5. python3 sfx.py spec.json voice.mp3 mix.wav ; ffmpeg mux -c:v copy aac 192k.
Hook text must be visible in frame 1. Captions bottom (y 1430). Keep bottom 18% free.
