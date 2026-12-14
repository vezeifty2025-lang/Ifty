import sys, json, wave, numpy as np
vid=sys.argv[1]; TL=json.load(open(f'{vid}/timeline.json'))
sr=48000; END=TL['end']; D=END+2.2; N=int(D*sr); mus=np.zeros(N); fx=np.zeros(N); rng=np.random.default_rng(7)
def put(buf,at,sig):
  s=int(at*sr)
  if s>=N or s<0: return
  e=min(N,s+len(sig)); buf[s:e]+=sig[:e-s]
def tone(f,d,dec,a=.3,f2=None):
  tt=np.arange(int(d*sr))/sr; ff=np.full(len(tt),f) if f2 is None else np.linspace(f,f2,len(tt)); return a*np.sin(2*np.pi*np.cumsum(ff)/sr)*np.exp(-tt*dec)
def whoosh(d=.45,a=.2):
  n=int(d*sr); x=np.convolve(rng.standard_normal(n),np.ones(24)/24,'same'); return a*x*np.sin(np.pi*np.arange(n)/n)**2
def chime(at,a=1): put(fx,at,tone(988,.5,5,.16*a)); put(fx,at+.08,tone(1319,.5,5,.13*a)); put(fx,at+.16,tone(1568,.6,4,.11*a))
def buzz(at,d=.4):
  tt=np.arange(int(d*sr))/sr; put(fx,at,.12*np.sign(np.sin(2*np.pi*120*tt))*np.exp(-tt*3))
MOOD={'mom_patience':(0.5,[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]]),'friend_xp':(0.45,[[293.7,370,440],[246.9,293.7,370],[196,246.9,293.7],[220,277.2,329.6]]),'dad_achievement':(0.6,[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]]),'healthbar':(0.65,[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]]),
 'lovemeter':(0.5,[[293.7,370,440],[246.9,293.7,370],[196,246.9,293.7],[220,277.2,329.6]]),
 'difficulty':(0.45,[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]),
 'achievements':(0.55,[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]])}
EP=json.load(open('/home/claude/tts/episodes.json')).get(vid,{})
beat,CH=MOOD.get(vid,(EP.get('beat',0.5),[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]])); last=TL['lines'][-1]['s']
for b in range(int(D/beat)+1):
  at=b*beat; c=CH[(b//4)%4]
  quiet = last-0.1<at<END
  g=0.35 if quiet else 1.0
  for k,f in enumerate(c if b%2==0 else c[1:]+[c[0]*2]): put(mus,at+k*0.015,tone(f,0.55,6,0.045*g)); put(mus,at+k*0.015,tone(f*2,0.3,12,0.012*g))
  if b%4==0:
    tt=np.arange(int(beat*4*sr))/sr; put(mus,at,g*sum(0.011*np.sin(2*np.pi*f/2*tt) for f in c)*np.minimum(tt/0.4,1)*np.exp(-tt*0.45))
  if not quiet: n=int(.07*sr); put(mus,at,0.04*np.exp(-np.arange(n)/sr*60)*rng.standard_normal(n)*(1 if b%2 else .5))
for i,L in enumerate(TL['lines']):
  if i>0: put(fx,L['s']-0.18,whoosh())
  put(fx,L['s']+0.55,tone(1500,.08,40,.08))
SFX={int(k):v for k,v in EP.get('sfx',{}).items()}
for i,k in SFX.items():
  at=TL['lines'][i]['s']+0.6
  if k=='chime': chime(at)
  elif k=='buzz': buzz(at)
  elif k=='alarm':
    for j in range(4): put(fx,at+j*0.3,tone(880,.15,10,.12))
  elif k=='glitch': n=int(.35*sr); put(fx,at,rng.standard_normal(n)*.1*(np.sin(np.arange(n)/sr*2*np.pi*30)>0))
put(fx,END,whoosh(.7,.28)); chime(END+0.4,0.8)
v=wave.open(f'{vid}/voice.wav'); vo=np.frombuffer(v.readframes(v.getnframes()),np.int16).astype(np.float32)/32768
voice=np.zeros(N); voice[:min(N,len(vo))]=vo[:N]
env=np.convolve(np.abs(voice),np.ones(4800)/4800,'same'); duck=1-np.clip(env*8,0,0.55)
mix=voice*1.0+mus*duck*0.55+fx*0.5; mix=mix/np.max(np.abs(mix))*0.97
w=wave.open(f'{vid}/mix_pre.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('mixed',vid,round(D,2))

import subprocess; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{vid}/mix_pre.wav','-af','loudnorm=I=-11:TP=-1:LRA=7','-ar','48000',f'{vid}/mix.wav'])
