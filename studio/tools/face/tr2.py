# chunked Hindi-script transcription (Bangla speech) -> short windows, no context, word timestamps
import subprocess,numpy as np,json,sys
from faster_whisper import WhisperModel
from faster_whisper.vad import get_speech_timestamps, VadOptions
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2)
for n in sys.argv[1:]:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'src/v{n}.mp4','-af','highpass=f=80,afftdn=nf=-25,loudnorm=I=-16','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32).copy()
    ts=get_speech_timestamps(a,VadOptions(min_silence_duration_ms=250,max_speech_duration_s=6,speech_pad_ms=150))
    out=[]
    for c in ts:
        s,e=c['start'],c['end']
        segs,_=m.transcribe(a[s:e],language='hi',beam_size=5,condition_on_previous_text=False,word_timestamps=True,no_repeat_ngram_size=3,temperature=0)
        ws=[[w.word.strip(),round(s/16000+w.start,2),round(s/16000+w.end,2)] for sg in segs for w in sg.words]
        out.append({'s':round(s/16000,2),'e':round(e/16000,2),'text':' '.join(w[0] for w in ws),'words':ws})
    json.dump(out,open(f'tc_{n}.json','w'),ensure_ascii=False); print('done',n,flush=True)
