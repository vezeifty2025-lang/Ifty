"""make_vo.py <project> : script.json -> vo.wav + timings.json (exact phrase start/end times)."""
import json,numpy as np,soundfile as sf,sys
from scipy import signal
from voice import Kokoro
P_=sys.argv[1].rstrip('/')+'/'; S=json.load(open(P_+'script.json')); k=Kokoro(); SR=48000
def trim(y,sr,th=.012):
    e=np.abs(y); w=int(.01*sr); e=np.convolve(e,np.ones(w)/w,'same'); i=np.where(e>th*max(.3,e.max()/.12))[0]
    a=max(0,i[0]-int(.02*sr)); b=min(len(y),i[-1]+int(.07*sr)); y=y[a:b].copy(); f=int(.012*sr); y[:f]*=np.linspace(0,1,f); y[-f*3:]*=np.linspace(1,0,f*3); return y
def cap(y,sr,mx=.26):   # shorten over-long inner pauses
    w=int(.02*sr); n=len(y)//w; e=np.array([np.abs(y[i*w:(i+1)*w]).max() for i in range(n)]); q=e<.02; out=[];run=0
    for i in range(n):
        run=run+1 if q[i] else 0
        if run*0.02<=mx: out.append(y[i*w:(i+1)*w])
    return np.concatenate(out)
def biq(y,kind,f,g=0,q=.8):
    A=10**(g/40); w=2*np.pi*f/SR; al=np.sin(w)/(2*q); c=np.cos(w)
    if kind=='pk': b=[1+al*A,-2*c,1-al*A]; a=[1+al/A,-2*c,1-al/A]
    if kind=='hp': b=[(1+c)/2,-(1+c),(1+c)/2]; a=[1+al,-2*c,1-al]
    return signal.lfilter(np.array(b)/a[0],np.array(a)/a[0],y)
def comp(y,th=-22,ra=2.6,at=.004,re=.09):
    d=signal.decimate(np.abs(y),8,ftype='fir') if 0 else np.abs(y)[::8]; env=np.zeros_like(d); a=np.exp(-8/(at*SR)); r=np.exp(-8/(re*SR)); s=0
    for i,v in enumerate(d): s=(a if v>s else r)*s+(1-(a if v>s else r))*v; env[i]=s
    db=20*np.log10(env+1e-6); g=-np.maximum(0,db-th)*(1-1/ra); return y*np.interp(np.arange(len(y)),np.arange(len(g))*8,10**(g/20))
t=S['lead']; segs=[]; T=[]
for p in S['phrases']:
    y=cap(trim(k.say(p['hi'],p['voice'],p['speed']),24000),24000); y=signal.resample_poly(y,2,1); y=y/np.sqrt((y**2)[np.abs(y)>.02].mean())*.1
    d=len(y)/SR; T.append(dict(id=p['id'],ro=p['ro'],hi=p['hi'],start=round(t,3),end=round(t+d,3))); segs.append((t,y,p.get('fx'))); t+=d+p['gap']
N=S.get('duration') or int((t+S['tail'])*30+.999)/30; dry=np.zeros(int(N*SR)); wet=np.zeros_like(dry)
rng=np.random.default_rng(3)
def ir(sec,lp):
    n=int(sec*SR); x=rng.standard_normal(n)*np.exp(-6.5*np.arange(n)/n); return signal.lfilter(*signal.butter(2,lp/(SR/2)),x)/np.sqrt(n/12)
for s,y,fx in segs:
    i=int(s*SR)
    y=biq(y,'hp',75); y=biq(y,'pk',220,1.5); y=biq(y,'pk',3300,2.5); y=comp(y)
    if fx=='thought':
        y=biq(y,'hp',220); y=biq(y,'pk',1400,2); r=signal.fftconvolve(np.pad(y,(0,SR)),ir(1.4,4200))*.72
        rev=signal.fftconvolve(np.pad(y,(0,0))[::-1],ir(.7,3000))[::-1]*.5   # reverse-reverb swell into the thought
        n=len(r); e=min(len(dry),i+n); wet[i:e]+=r[:e-i]; L=len(rev)-len(y); a=max(0,i-L); wet[a:i+len(y)]+=rev[L-(i-a):]
        y=y*1.0
    dry[i:i+len(y)]+=y
wet+=signal.fftconvolve(dry,ir(.28,5000))[:len(dry)]*.05
o=dry+wet*.38; o=np.tanh(o*1.0/np.abs(o).max()*1.15)/np.tanh(1.15)*.8
o=o[:int(N*SR)]; sf.write(P_+'vo.wav',o,SR); json.dump(dict(duration=N,phrases=T),open(P_+'timings.json','w'),indent=1,ensure_ascii=False)
print('duration',N,round(N*30)); [print(x['id'],x['start'],x['end'],x['ro']) for x in T]
