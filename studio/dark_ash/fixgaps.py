import sys,json,subprocess,numpy as np
from faster_whisper import WhisperModel
wav,js,out=sys.argv[1:4]
d=json.load(open(js)); ws=[w for s in d for w in s['w']]
raw=subprocess.run(['ffmpeg','-v','error','-i',wav,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32); dur=len(a)/16000
gaps=[(ws[i][0]+0.25,ws[i+1][0]) for i in range(len(ws)-1) if ws[i+1][0]-ws[i][0]>2.5]
if ws[-1][1]<dur-2.5: gaps.append((ws[-1][1],dur))
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2)
new=list(ws)
for g0,g1 in gaps:
    s0=max(0,g0-0.1); seg=a[int(s0*16000):int((g1+0.1)*16000)]
    r,_=m.transcribe(seg,language='hi',word_timestamps=True,vad_filter=False,beam_size=5,condition_on_previous_text=False)
    add=[[w.start+s0,w.end+s0,w.word] for s in r for w in s.words if g0-0.05<=w.start+s0<g1]
    print('gap',round(g0,1),round(g1,1),'added',len(add)); new+=add
new.sort(key=lambda w:w[0])
json.dump([{'s':new[0][0],'e':new[-1][1],'w':new}],open(out,'w'),ensure_ascii=False)
