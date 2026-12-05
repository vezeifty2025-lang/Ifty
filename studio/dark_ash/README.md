# Dark Ash Pro engine (Rohan's Trading Story, Instagram only)
- Episode script: eps/epN.py (LINES: tag, devanagari, hinglish, scene, txt overrides, num overrides). Word counts per line must match.
- Voice: `python3 epbuild.py eps/epN.py voice` -> Zeo Bunty (7b9mYhmnp0y2qSH1FnBL, eleven_v3, hi).
- Build: `./epmake.sh N <voice_url>` (paths expect /home/claude/cbx and the studio at /home/claude/work/sr; adapt), then `./finalize.sh N "Topic" "Money line"` (cover EPISODE N appended 0.5 s, thumbnailOffset = dur-250 ms).
- Remotion composition "Ash" (studio/src/Ash.tsx), SFX in studio/public/sfx.
