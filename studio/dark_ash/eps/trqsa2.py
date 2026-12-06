import sys, subprocess, numpy as np, json
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2)
for src,o in [('eps/vosa2_c.wav','eps/wsa2.json')]:
  raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
  a=np.frombuffer(raw,np.float32); print('==',src,len(a)/16000)
  segs,_=m.transcribe(a,language='hi',task='transcribe',word_timestamps=True,vad_filter=False,beam_size=5,condition_on_previous_text=False)
  out=[]
  for s in segs:
    print(' '.join(f'{w.start:.1f}{w.word}' for w in s.words))
    out.append({'s':s.start,'e':s.end,'w':[[w.start,w.end,w.word] for w in s.words]})
  json.dump(out,open(o,'w'),ensure_ascii=False)
