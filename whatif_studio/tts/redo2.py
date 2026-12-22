import sys,json,re,subprocess,torch,torchaudio as ta,numpy as np
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
from difflib import SequenceMatcher
torch.set_num_threads(2)
m=ChatterboxTTS.from_pretrained(device="cpu"); wm=WhisperModel('small.en',device='cpu',compute_type='int8')
E=json.load(open('episodes.json'))
REF={"NARR":"v10_5","HERO":"v09_3","FRIEND":"v09_2","DAD":"v10_1"}
NUM={'99':'ninety nine','12':'twelve','90':'ninety','6':'six','1':'one','2':'two','3':'three'}
norm=lambda s:re.sub(r'\d+',lambda x:NUM.get(x[0],x[0]),re.sub(r'[^a-z0-9 ]','',s.lower().replace('%',' percent').replace('-',' ')))
for job in sys.argv[1:]:
  v,i=job.split(':'); i=int(i); sp,ex,txt=E[v]['lines'][i]; best=(-1,None,'')
  for k,(e,c,t) in enumerate([(ex,0.5,0.7),(ex+0.1,0.45,0.75),(max(.35,ex-0.15),0.55,0.6),(ex,0.5,0.65),(ex+0.05,0.5,0.8),(ex-0.05,0.55,0.7)]):
    w=m.generate(txt,audio_prompt_path='refs/'+REF[sp]+'.wav',exaggeration=e,cfg_weight=c,temperature=t); raw=f'{v}/rr{i}_{k}.wav'; ta.save(raw,w,m.sr)
    o=f'{v}/cc{i}_{k}.wav'; subprocess.run(["ffmpeg","-y","-loglevel","error","-i",raw,"-af","aresample=48000,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-13:TP=-1","-ar","48000","-ac","1",o])
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',o,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    h=' '.join(x.text for x in wm.transcribe(a,beam_size=5)[0]); s=SequenceMatcher(None,norm(h),norm(txt)).ratio()
    if i==0 and not norm(h).strip().startswith('what if'): s-=0.5
    print(v,i,k,round(s,2),h,flush=True)
    if s>best[0]: best=(s,o,h)
    if s>=0.93: break
  subprocess.run(['cp',best[1],f'{v}/l{i:02d}.wav']); print('KEPT',v,i,round(best[0],2),best[2],flush=True)
