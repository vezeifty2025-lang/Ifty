import json,re,numpy as np
from scipy.io import wavfile
SR=44100
W=json.load(open('words.json'));S=json.load(open('secs.json'))
def wt(sec,w,n=0):
    m=[x for x in W if x['sec']==sec and re.sub(r'[^A-Z0-9₹,%:-]','',x['w']).startswith(w)]
    return (m[n] if len(m)>n else m[0])['s'] if m else S[sec][0]
SS=lambda i:0 if i==0 else S[i][0]-.12
DUR=S[12][1]+1.0
N=int(DUR*SR);out=np.zeros(N)
t=lambda d:np.arange(int(d*SR))/SR
rng=np.random.default_rng(1)
def put(sig,at,g=1.0):
    i=int(at*SR);j=min(N,i+len(sig));
    if i<N: out[i:j]+=sig[:j-i]*g
def env(x,a=.005,r=.2):
    n=len(x);e=np.ones(n);ai=int(a*SR);e[:ai]=np.linspace(0,1,ai);tt=np.arange(n)/SR;return x*e*np.exp(-tt/r)
Z={}
for k in ['whoosh','boom','ding','heart','cash','rain','alarm','stamp','pop','click']:
    sr,x=wavfile.read('../zeo_sfx/%s.wav'%k);x=x.astype(np.float32)/32768;x/=max(1e-6,np.abs(x).max());Z[k]=x
whoosh=lambda:Z['whoosh']; boom=lambda *a:Z['boom']; ding=lambda *a:Z['ding']; click=lambda:Z['click']; coin=lambda:Z['cash']; thud=lambda:Z['stamp']; beep=lambda:Z['alarm']; pop=lambda:Z['pop']
def rain(d):
    r=Z['rain'];n=int(d*SR);y=np.tile(r,n//len(r)+1)[:n];f=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(0.5*SR));return y*f*.35
shots=[0,wt(0,'SIRF'),wt(0,'AUR'),SS(1),wt(1,'MAHINE'),SS(2),wt(2,'GOLD'),SS(3),wt(3,'ZINDAGI'),SS(4),wt(4,'NA'),SS(5),wt(5,'DIL'),SS(6),wt(6,'AUR'),SS(7),wt(7,'WAPAS'),SS(8),SS(9),SS(10),SS(11),wt(11,'SAB'),SS(12)]
for s in shots[1:]: put(whoosh(),s-.25,.35)
put(boom(1.6,45),0,.9); put(thud(),wt(0,'SIRF'),.8)
put(ding(),SS(2)+2.0,.7)
for a in [wt(2,'GOLD'),wt(2,'FULL'),wt(2,'LAGAO')+.3,wt(2,'LAGAO')+.9]: put(ding(1568),a,.6)
put(coin(),wt(3,'ZINDAGI'),.6)
put(click(),SS(4)+1.75,1); put(coin(),SS(4)+1.8,.7)
put(thud(),wt(4,'NA'),1); put(thud(),wt(4,'PLAN'),1)
put(coin(),wt(5,'PLUS'),.8)
b=wt(5,'DIL');k=0
put(Z['heart'][:int((SS(6)-b)*SR)],b,.9)
put(beep(),SS(6),.7)
put(boom(1.4,50),SS(6),.7); put(boom(1.4,40),wt(6,'GIRNE'),.6)
put(thud(),wt(7,'MINUS'),.7); put(thud(),wt(7,'₹12'),.9)
put(rain(SS(9)-SS(8)),SS(8),1); put(boom(2,38),wt(8,'ACCOUNT'),.7)
for w in ['POORA','STOP','KE']: put(pop(),wt(9,w)+(.2 if w=='KE' else 0),.8)
put(pop(),SS(9)+.5,.6)
put(ding(988),wt(10,'1-2'),.5); put(pop(),wt(10,'RISK'),.7); put(pop(),wt(10,'KABHI'),.7)
put(pop(),wt(11,'KIRAYA'),.7); put(pop(),wt(11,'DAWAI'),.7)
put(rain(DUR-SS(12)),SS(12),1); put(boom(2.2,42),wt(12,'PART'),.9)
out=np.clip(out,-1,1)
wavfile.write('sfx.wav',SR,(out*32767*.8).astype(np.int16)); print('ok',DUR)
