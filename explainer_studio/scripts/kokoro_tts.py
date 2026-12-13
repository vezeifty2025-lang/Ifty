import sys, re, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/ttsenv/kokoro-v1.0.onnx', '/home/claude/ttsenv/voices-v1.0.bin')
src, voice, out, speed = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
lines = [re.sub(r'\[[^\]]*\]\s*', '', l).strip() for l in open(src) if l.strip()]
parts = []
for l in lines:
    a, sr = k.create(l, voice=voice, speed=speed, lang='en-us')
    parts += [a, np.zeros(int(sr * 0.22), dtype=a.dtype)]
sf.write(out, np.concatenate(parts), sr); print(out, sum(len(p) for p in parts) / sr)
