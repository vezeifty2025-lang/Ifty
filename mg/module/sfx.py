# usage: python3 sfx.py spec.json voice.mp3 out.wav  -> voice + whooshes at scene starts + soft bed
import json,sys,numpy as np,subprocess,wave
sr=44100;spec=json.load(open(sys.argv[1]));D=spec['duration'];N=int(D*sr)
v=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout
v=np.frombuffer(v,np.int16).astype(np.float32)/32768;mix=np.zeros(N,np.float32);mix[:min(N,len(v))]+=v[:N]
rng=np.random.default_rng(1)
def whoosh(t,L=0.45,g=0.12):
  n=int(L*sr);x=rng.standard_normal(n).astype(np.float32);k=np.linspace(0,1,n)
  env=np.sin(np.pi*k)**2;y=np.convolve(x,np.ones(30)/30,'same')*env*g;i=int(t*sr)-n//2
  if i<0:y=y[-i:];i=0
  mix[i:i+len(y)]+=y[:N-i]
def pop(t,f=880,g=0.08):
  n=int(.12*sr);k=np.arange(n)/sr;y=np.sin(2*np.pi*f*k*(1-k*2))*np.exp(-k*30)*g;i=int(t*sr);mix[i:i+n]+=y[:N-i]
for s in spec['scenes']:
  whoosh(s['start']);pop(s['start']+0.15)
t=np.arange(N)/sr;bed=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t)+.3*np.sin(2*np.pi*110*t*(1+.002*np.sin(t))))*0.018
env=np.convolve(np.abs(mix),np.ones(4410)/4410,'same');bed*=1-np.clip(env*6,0,.6)
mix+=bed;mix/=max(1,np.abs(mix).max()/0.95)
w=wave.open(sys.argv[3],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
