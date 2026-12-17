import sys, json, wave, numpy as np, os, subprocess
EPG=json.load(open('/home/claude/tts/episodes.json'))
V={k:[tuple(x) for x in v['lines']] for k,v in json.load(open('/home/claude/tts/episodes.json')).items()}
vid=sys.argv[1]; import os; src=f'/home/claude/tts/{vid}'; os.makedirs(vid,exist_ok=True)
sr=48000; TEMPO=float(sys.argv[2]) if len(sys.argv)>2 else 1.0; t=0.15; L=[]; chunks=[]
for i,(sp,ex,txt) in enumerate(V[vid]):
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{src}/l{i:02d}.wav','-af',f'silenceremove=stop_periods=-1:stop_duration=0.22:stop_silence=0.2:stop_threshold=-38dB,atempo={TEMPO}','-ar','48000','-ac','1','/tmp/_l.wav'],check=True); w=wave.open('/tmp/_l.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
  d=len(a)/sr; L.append(dict(s=round(t,3),d=round(d,3),text=txt,sp=sp)); chunks.append((t,a))
  gap = 0.35 if i in (0,) else (float(sys.argv[3]) if len(sys.argv)>3 else 0.24)
  gap=float(EPG[vid].get('gaps',{}).get(str(i),gap))
  t+=d+gap
end=t+0.2; N=int((end+2.4)*sr); voice=np.zeros(N,np.float32)
for s,a in chunks: i=int(s*sr); voice[i:i+len(a)]+=a
hop=sr//24; env=[float(np.sqrt(np.mean(voice[i*hop:(i+1)*hop]**2))) for i in range(N//hop)]
mx=max(env); env=[round(min(1,e/mx*1.7),3) for e in env]
json.dump(dict(lines=L,end=round(end,3),env=env),open(f'{vid}/timeline.json','w'))
wo=wave.open(f'{vid}/voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(voice,-1,1)*32767).astype(np.int16).tobytes());wo.close()
print(vid,'end',round(end,2),'total',round(end+3,2))
