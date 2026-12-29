import sys,subprocess as sp,numpy as np
from faster_whisper import WhisperModel
a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
m=WhisperModel('small.en',device='cpu',compute_type='int8')
s,_=m.transcribe(a,word_timestamps=True)
print(' '.join(f"{w.word.strip()}@{w.start:.2f}" for x in s for w in x.words))
