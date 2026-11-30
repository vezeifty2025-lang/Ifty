#!/usr/bin/env python3
"""audio.py story_norm.json voice.mp3 out.wav : voice + synthesised music bed (ducked) + procedural foley."""
import sys, json, subprocess, numpy as np
from scipy.signal import lfilter, butter
SR=44100
story=json.load(open(sys.argv[1])); voice_f=sys.argv[2]; out=sys.argv[3]
dur=story['meta']['duration']+0.6; N=int(dur*SR); rng=np.random.default_rng(5)
raw=subprocess.run(['ffmpeg','-v','error','-i',voice_f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
v=np.frombuffer(raw,dtype=np.float32).copy(); voice=np.zeros(N,np.float32); voice[:min(N,len(v))]=v[:N]
# normalise voice to about -17 dBFS RMS over speech
act=np.abs(voice)>0.02; rms=np.sqrt(np.mean(voice[act]**2)) if act.any() else 1; voice*=0.14/max(rms,1e-4)
# ducking envelope
win=int(SR*0.05); e=np.sqrt(np.convolve(voice**2,np.ones(win)/win,'same')); e=np.clip(e/0.12,0,1)
a=np.exp(-1/(SR*0.12)); r=np.exp(-1/(SR*0.45)); d=np.zeros(N,np.float32); s=0.0
for i in range(0,N,64):
    x=e[i:i+64].max(); s=x+(s-x)*(a if x>s else r); d[i:i+64]=s
duck=1-0.72*d
# music bed: Am F C G pad + soft pluck arp, 84 bpm
bpm=84; beat=60/bpm; bar=4*beat
chords=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]
def hz(m): return 440*2**((m-69)/12)
t=np.arange(N)/SR; mus=np.zeros(N,np.float32)
for b in range(int(dur/bar)+2):
    ch=chords[b%4]; i0=int(b*bar*SR); L=int(bar*SR*1.02)
    if i0>=N: break
    seg=np.arange(min(L,N-i0))/SR; env=np.minimum(seg/0.5,1)*np.exp(-seg*0.35)*np.minimum((bar*1.02-seg)/0.3,1)
    for m in ch:
        for dt in (-0.4,0.4):
            f=hz(m-12)*2**(dt/1200*12/12); mus[i0:i0+len(seg)]+=(0.5*np.sin(2*np.pi*f*seg)+0.18*np.sin(2*np.pi*2*f*seg))*env*0.11
    for k in range(8):
        n=ch[k%3]+12*(1 if k%4 else 0)+12; ts=i0+int(k*beat/2*SR)
        if ts>=N: break
        sl=np.arange(min(int(0.6*SR),N-ts))/SR; mus[ts:ts+len(sl)]+=np.sin(2*np.pi*hz(n)*sl)*np.exp(-sl*7)*0.06*(0.7 if k%2 else 1)
# simple echo
dl=int(beat*0.75*SR); echo=np.zeros_like(mus); echo[dl:]=mus[:-dl]*0.35; mus+=echo
fade=np.minimum(t/1.5,1)*np.minimum((dur-t)/2.0,1); mus*=fade*duck*0.9
# foley
def bp(x,lo,hi): b,a_=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a_,x)
def whoosh(g):
    n=int(0.55*SR); x=rng.standard_normal(n); k=np.arange(n)/n; out=np.zeros(n); 
    for j,(lo,hi) in enumerate([(300,900),(700,2400),(1400,4200),(700,2400),(300,900)]):
        out+=bp(x,lo,hi)*np.exp(-((k-(0.1+j*0.2))**2)/0.012)
    return out*np.sin(np.pi*k)**1.5*0.35*g
def swish(g): return whoosh(g*.5)[:int(.3*SR)]
def thump(g):
    n=int(0.4*SR); k=np.arange(n)/SR; f=45+80*np.exp(-k*18); ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)*np.exp(-k*9)+0.3*bp(rng.standard_normal(n),60,400)*np.exp(-k*25); return x*0.8*g
def boom(g): return thump(g)*1.0+np.pad(ding(g*.35),(0,0))[:int(.4*SR)]
def ding(g):
    n=int(1.0*SR); k=np.arange(n)/SR; x=sum(a*np.sin(2*np.pi*f*k)*np.exp(-k*d) for f,a,d in [(1568,1,5),(2349,.5,7),(3136,.25,9)]); return x*0.22*g
def pop(g):
    n=int(0.12*SR); k=np.arange(n)/SR; return np.sin(2*np.pi*(500+3000*k)*k)*np.exp(-k*35)*0.45*g
def rustle(g):
    n=int(0.3*SR); x=bp(rng.standard_normal(n),2000,7000); k=np.arange(n)/n; m=np.zeros(n)
    for c in (0.1,0.35,0.55,0.8): m+=np.exp(-((k-c)**2)/0.004)*rng.uniform(.5,1)
    return x*m*0.25*g
FX=dict(whoosh=whoosh,swish=swish,thump=thump,boom=boom,ding=ding,pop=pop,rustle=rustle)
fol=np.zeros(N,np.float32)
for ev in story['sfx']:
    f=FX.get(ev['type']); 
    if not f: continue
    x=f(ev.get('gain',1)).astype(np.float32); i=int(ev['t']*SR); 
    if ev['type']=='whoosh': i=max(0,i-int(0.15*SR))
    j=min(N,i+len(x)); fol[i:j]+=x[:j-i]
mix=voice+mus+fol
mix=np.tanh(mix*0.9)/np.tanh(0.9)*0.95
st=np.stack([mix,mix],1); pcm=(np.clip(st,-1,1)*32767).astype('<i2')
import wave
w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
print('audio ok',out,round(dur,2),'s')
