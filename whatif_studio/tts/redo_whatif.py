import sys,subprocess,torch,torchaudio as ta,numpy as np
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
torch.set_num_threads(2)
m=ChatterboxTTS.from_pretrained(device="cpu"); wm=WhisperModel('small.en',device='cpu',compute_type='int8')
txt="What if sneaking home late gave you a wanted level? Watch who saves him."
for k,(e,c,t) in enumerate([(0.8,0.5,0.7),(0.7,0.55,0.6),(0.9,0.45,0.75),(0.75,0.5,0.65)]):
  w=m.generate(txt,audio_prompt_path='refs/v10_5.wav',exaggeration=e,cfg_weight=c,temperature=t); raw=f'redo/raw{k}.wav'; ta.save(raw,w,m.sr)
  o=f'redo/c{k}.wav'; subprocess.run(["ffmpeg","-y","-loglevel","error","-i",raw,"-af","aresample=48000,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-13:TP=-1","-ar","48000","-ac","1",o])
  a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',o,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768; h=' '.join(x.text for x in wm.transcribe(a)[0]); print(k,h,flush=True)
  if h.strip().lower().startswith('what if'): subprocess.run(['cp',o,'wanted_level/l00.wav']); print('OK',k); break
