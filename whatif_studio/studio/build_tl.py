import sys, json, wave, numpy as np, os
V={k:[tuple(x) for x in v['lines']] for k,v in json.load(open('/home/claude/tts/episodes.json')).items()}
vid=sys.argv[1]; import os; src=f'/home/claude/tts/{vid}'; os.makedirs(vid,exist_ok=True)
sr=48000; t=0.15; L=[]; chunks=[]
for i,(sp,ex,txt) in enumerate(V[vid]):
  w=wave.open(f'{src}/l{i:02d}.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
  d=len(a)/sr; L.append(dict(s=round(t,3),d=round(d,3),text=txt,sp=sp)); chunks.append((t,a))
  gap = 0.55 if i in (0,) else 0.32
  t+=d+gap
end=t+0.2; N=int((end+2.4)*sr); voice=np.zeros(N,np.float32)
for s,a in chunks: i=int(s*sr); voice[i:i+len(a)]+=a
hop=sr//24; env=[float(np.sqrt(np.mean(voice[i*hop:(i+1)*hop]**2))) for i in range(N//hop)]
mx=max(env); env=[round(min(1,e/mx*1.7),3) for e in env]
json.dump(dict(lines=L,end=round(end,3),env=env),open(f'{vid}/timeline.json','w'))
wo=wave.open(f'{vid}/voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(voice,-1,1)*32767).astype(np.int16).tobytes());wo.close()
print(vid,'end',round(end,2),'total',round(end+3,2))
