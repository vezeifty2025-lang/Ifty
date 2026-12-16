import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
for v in sys.argv[1:]:
  a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'/home/claude/otl/v3/{v}/final.mp4','-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
  print(v,' '.join(s.text for s in m.transcribe(a)[0]),flush=True)
