import sys, os, re, torch, torchaudio as ta, subprocess, numpy as np
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
from difflib import SequenceMatcher
import json
V={k:v['lines'] for k,v in json.load(open('/home/claude/tts/episodes.json')).items()}
torch.set_num_threads(2)
m=ChatterboxTTS.from_pretrained(device="cpu"); wm=WhisperModel('base.en',device='cpu',compute_type='int8')
R=os.path.dirname(os.path.abspath(__file__))+'/refs/'
REF={"NARR":"v10_5","HERO":"v09_3","FRIEND":"v09_2","DAD":"v10_1","QUIET":"v10_4","TEACH":"v10_1","BOSS":"v10_4"}
NUM={'100':'one hundred','10':'ten','20':'twenty','30':'thirty','40':'forty','50':'fifty','8':'eight','1':'one','3':'three','percent':'percent'}
norm=lambda s:re.sub(r'\d+',lambda m:NUM.get(m[0],m[0]),re.sub(r'[^a-z0-9 ]','',s.lower().replace('%',' percent').replace('-',' ')))
_old=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' '))
def score(path,txt):
  a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',path,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
  hyp=' '.join(s.text for s in wm.transcribe(a)[0]); return SequenceMatcher(None,norm(hyp),norm(txt)).ratio(),hyp
for vid in sys.argv[1:]:
  os.makedirs(vid,exist_ok=True)
  for i,(sp,ex,txt) in enumerate(V[vid]):
    out=f"{vid}/l{i:02d}.wav"
    if os.path.exists(out): continue
    best=(-1,None)
    for k,(e,c,tmp) in enumerate([(ex+0.15,0.4,0.8),(ex,0.5,0.7),(max(0.35,ex-0.15),0.55,0.6)]):
      w=m.generate(txt,audio_prompt_path=R+REF[sp]+'.wav',exaggeration=e,cfg_weight=c,temperature=tmp)
      raw=f"{vid}/raw{i:02d}_{k}.wav"; ta.save(raw,w,m.sr)
      tmpo=f"{vid}/c{i:02d}_{k}.wav"
      subprocess.run(["ffmpeg","-y","-loglevel","error","-i",raw,"-af","aresample=48000,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-13:TP=-1","-ar","48000","-ac","1",tmpo])
      s,h=score(tmpo,txt)
      if s>best[0]: best=(s,tmpo,h)
      if s>=0.9: break
    os.replace(best[1],out); print(vid,i,sp,round(best[0],2),best[2],flush=True)
