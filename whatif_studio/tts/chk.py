import json,sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
EP=json.load(open('episodes.json'))
for v in EP:
  for i,l in enumerate(EP[v]['lines']):
    s,_=m.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{v}/l{i:02d}.wav','-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768,beam_size=5); s=list(s)
    import wave; w=wave.open(f'{v}/l{i:02d}.wav'); print(v,i,round(w.getnframes()/w.getframerate(),2),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2),' '.join(x.text for x in s),'|',l[2],flush=True)
