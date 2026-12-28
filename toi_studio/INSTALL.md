# Install and use
**In Claude:** open the `.skill` file card and save it as a skill if your organisation allows it, or upload the file where your app lets you add skills. Then say: "Use toi-style to make a new video from this voiceover" and attach your script or audio.

**On a computer:** you need Node 18+, Python 3.10+ and ffmpeg. The setup script is written for Linux with apt; on a Mac run `brew install ffmpeg espeak-ng` first.
```
bash scripts/setup.sh
python3 scripts/make_vo.py projects/_template
bash scripts/build.sh projects/_template test
```
**Your own voice (recommended):** `python3 scripts/align.py projects/my_video my_voice.mp3 hi`

**Edit the demo:** pictures in `projects/demo_mann_ki_awaaz/story.js`, lines in `script.json`, sounds in `cues.json`. Then `bash scripts/build.sh projects/demo_mann_ki_awaaz demo`.

**Several parts, one film:** `python3 scripts/merge.py full/film.mp4 projects/part1 projects/part2`. Add `--sound-only` when only the sound changed.

**Your own listening sound:** save it as `assets/sfx/hear.wav`.
