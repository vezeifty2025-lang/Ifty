#!/usr/bin/env python3
"""mix.py <project> [--fade-in 5] [--fade-out 5] : builds music + sound effects from cues.json and mixes them under vo.wav.
House levels, all measured against the voice: effects peak at 30% (sfx_level), music sits at 20% while someone speaks (music_level).
Music fades in over the first 5 s and out over the last 5 s of the film; merge.py passes 0 for the inner joins of a multi-part film."""
import sys,json,os,argparse,numpy as np,soundfile as sf
from scipy import signal
A=argparse.ArgumentParser(); A.add_argument('project'); A.add_argument('--fade-in',type=float); A.add_argument('--fade-out',type=float); A=A.parse_args()
P=A.project.rstrip('/')+'/'; Q=json.load(open(P+'cues.json')); SR=48000; vo,_=sf.read(P+Q.get('voice','vo.wav')); D=Q['duration']; N=int(D*SR); vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
SFX_LEVEL=Q.get('sfx_level',.30); MUSIC_LEVEL=Q.get('music_level',.20); FI=A.fade_in if A.fade_in is not None else Q.get('music_fade_in',5); FO=A.fade_out if A.fade_out is not None else Q.get('music_fade_out',5)
if FI+FO>D*.7: FI=FO=D*.25  # very short clip
if 'sfx_ratio' in Q or 'music_ratio' in Q: print('note: sfx_ratio / music_ratio are old keys and are ignored; use sfx_level / music_level')
R=np.random.default_rng(7); T=lambda d:np.arange(int(d*SR))/SR
def filt(x,k,f,o=2): return signal.sosfilt(signal.butter(o,np.array(f)/(SR/2),k,output='sos'),x)
nz=lambda d:R.standard_normal(int(d*SR))
def env(d,a,r,c=5): t=T(d); return np.minimum(1,t/max(a,1e-4))*np.exp(-c*np.maximum(0,t-a)/r)
def sweep(d,f0,f1): t=T(d); return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d))/SR)
def swept_noise(d,f0,f1,bw=.7):
    x=nz(d);o=np.zeros_like(x);n=960;w=np.hanning(2*n)
    for i in range(0,len(x)-2*n,n):
        f=f0*(f1/f0)**(i/len(x)); o[i:i+2*n]+=filt(x[i:i+2*n],'band',[max(40,f*(1-bw/2)),min(20000,f*(1+bw/2))])*w
    return o
# ---------- effects ----------
def step(g=1,heavy=0):
    x=filt(nz(.16),'low',900 if heavy else 1500)*env(.16,.002,.05)*.8+sweep(.16,130 if heavy else 190,55)*env(.16,.002,.07)*(1.5 if heavy else .5); x[int(.012*SR):]+=(filt(nz(.16),'band',[2200,5200])*env(.16,.001,.02))[:-int(.012*SR)]*.18; return x*g
def whoosh(d=.4,f0=300,f1=2600,pk=.55): t=T(d)/d; e=np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.6); return swept_noise(d,f0,f1)*e*1.6
def pop(p=1): return sweep(.11,320*p,980*p)*env(.11,.004,.05)+filt(nz(.11),'high',2500)*env(.11,.001,.008)*.25
def bell(f,d=1.4,b=1): t=T(d); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k/d*2.2) for m,a,k in[(1,1,2),(2.01,.45*b,3),(3.0,.22*b,4),(4.23,.13*b,6)])*np.minimum(1,t/.003)
def shimmer(): 
    o=np.zeros(int(1.6*SR))
    for i,m in enumerate([0,3,7,10,14,19]): b=bell(740*2**(m/12),1.0,.6)*.35; s=int(i*.055*SR); o[s:s+len(b)]+=b[:len(o)-s]
    return o
def slam():
    t=T(1.3); o=sweep(1.3,120,38)*env(1.3,.001,.22)*2.2+filt(nz(1.3),'low',2600)*env(1.3,.001,.06)*2.0
    for f in[183,264,411,597,833,1190,1720,2380,3310]: o+=np.sin(2*np.pi*f*t+R.random()*6)*np.exp(-t*(5+f/420))*.34
    for k in range(9): s=int((.05+.052*k+.01*R.random())*SR); x=filt(nz(.05),'band',[1800,6000])*env(.05,.001,.012)*.5*.8**k; o[s:s+len(x)]+=x
    return o
def beat(): 
    a=sweep(.22,82,40)*env(.22,.006,.09); o=np.zeros(int(.5*SR)); o[:len(a)]+=a*1.4; s=int(.2*SR); o[s:s+len(a)]+=a*.9; return o
def riser(d): t=T(d)/d; return (swept_noise(d,200,5200,.5)*.9+sweep(d,110,440)*.25)*t**2.6
def roll(d): t=T(d); return filt(nz(d),'low',260)*(.55+.45*np.sin(2*np.pi*4.6*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.3)*2.2
def cloth(d=.3): t=T(d)/d; return filt(nz(d),'band',[900,4200])*np.sin(np.pi*t)**2*(.7+.3*np.sin(t*40))*.6
def tink(f=2100): return bell(f,.7,1.4)*.8+bell(f*1.51,.7)*.3
def lid(): x=np.zeros(int(1.0*SR)); a=filt(nz(.22),'band',[2500,7500])*np.sin(np.pi*T(.22)/.22)*.5; x[:len(a)]+=a; b=bell(1480,.8,1.8)*.8; s=int(.14*SR); x[s:s+len(b)]+=b[:len(x)-s]; return x
def whispers(d):
    t=T(d); o=np.zeros(len(t))
    for k in range(4):
        am=np.interp(t,np.linspace(0,d,int(d/.12)+2),R.random(int(d/.12)+2)**2); o+=filt(nz(d),'band',[1300+500*k,3000+700*k])*am
    return o*np.sin(np.pi*t/d)**.6*.7
def gasp(d=.42): t=T(d)/d; return (filt(nz(d),'band',[700,1500])+filt(nz(d),'band',[2200,3600])*.7)*t**1.5*np.minimum(1,(1-t)/.08)*1.2
def squeak(): return sweep(.13,1500,2500)*env(.13,.02,.06)*.35+filt(nz(.13),'band',[1500,4000])*env(.13,.01,.05)*.3
def tick(): return filt(nz(.05),'band',[1400,4200])*env(.05,.001,.012)
def alarm(d=.8): t=T(d); g=(np.sin(2*np.pi*17*t)>-.2).astype(float); g=np.convolve(g,np.ones(200)/200,'same'); return (np.sin(2*np.pi*2350*t)+.7*np.sin(2*np.pi*3130*t)+.35*np.sin(2*np.pi*4720*t))*g*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.02)
def buzz(d=1.0,f=165):
    t=T(d); v=f*(1+.05*np.sin(2*np.pi*5.3*t)+.04*np.interp(t,np.linspace(0,d,int(d/.1)+2),R.standard_normal(int(d/.1)+2))); ph=2*np.pi*np.cumsum(v)/SR; o=sum(np.sin(ph*k)/k for k in range(1,14))+.6*sum(np.sin(ph*1.07*k)/k for k in range(1,10)); return filt(o,'band',[250,2600])*(.6+.4*np.sin(2*np.pi*3.1*t))*np.sin(np.pi*np.clip(t/d,0,1))**.5
def hiss(d=.5): t=T(d); return filt(nz(d),'high',3200)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/(d*.6))
def sizzle(d=2.): t=T(d); c=(R.random(len(t))>.9985)*R.random(len(t))*9; return (filt(nz(d),'band',[3500,9000])*.35+filt(c,'band',[2000,8000]))*np.sin(np.pi*t/d)**.3
def drip(): return sweep(.16,700,1900)*env(.16,.004,.05)+sweep(.16,420,900)*env(.16,.03,.05)*.5
def puffs(): return filt(nz(.4),'band',[180,1100])*env(.4,.02,.13)
def stamp(): return sweep(.2,220,70)*env(.2,.001,.06)*1.4+filt(nz(.2),'low',2400)*env(.2,.001,.03)
def crunch():
    o=np.zeros(int(.32*SR))
    for k in range(14): s=int(R.random()**1.4*.24*SR); x=filt(nz(.03),'band',[900,5200])*env(.03,.001,.009)*(.4+R.random()); o[s:s+len(x)]+=x
    return o
def boom(): t=T(2.2); return sweep(2.2,74,32)*env(2.2,.012,.9)*1.6+filt(nz(2.2),'low',240)*env(2.2,.01,.5)*.9+np.sin(2*np.pi*147*t)*np.exp(-t*2.6)*.18
def rewind(d=1.6): t=T(d)/d; e=np.sin(np.pi*t)**.7; r=np.cumsum(7+26*np.sin(np.pi*t))/SR; return (swept_noise(d,2600,700,.5)*.7+np.sin(2*np.pi*np.cumsum(900+700*np.sin(np.pi*t))/SR)*.10)*e*(.45+.55*(np.sin(2*np.pi*r)>0))
def paper(d=.35): t=T(d); m=np.interp(t,np.linspace(0,d,int(d/.02)+3),R.random(int(d/.02)+3)**2); return filt(nz(d),'band',[1500,8000])*m*np.sin(np.pi*t/d)**.6
def pat(): return filt(nz(.09),'low',1100)*env(.09,.002,.022)+sweep(.09,300,140)*env(.09,.002,.03)*.7
def tune(k=0,slow=1.0,crk=1.0): # original two-line motif through an old horn
    L=[[(69,0),(72,.22),(76,.44),(74,.66),(72,.88),(69,1.1)],[(67,0),(69,.2),(72,.4),(71,.6),(69,.8)]][int(k)%2]; d=(L[-1][1]+.55)*slow; t=T(d); o=np.zeros(len(t))
    for m,a in L:
        i=int(a*slow*SR); q=T(.5*slow); f=440*2**((m-69)/12); ph=2*np.pi*f*q+.6*np.sin(2*np.pi*5.5*q); x=(np.sin(ph)+.5*np.sin(2*ph)+.35*np.sin(3*ph)+.18*np.sin(4*ph))*np.minimum(1,q/.02)*np.exp(-q*4.2/slow); o[i:i+len(x)]+=x[:len(o)-i]
    o=filt(np.tanh(o*1.3),'band',[420,2700]); c=(R.random(len(t))>.9994)*R.standard_normal(len(t))*5; return o+(filt(c,'band',[1200,6000])*.9+filt(nz(d+.01)[:len(t)],'band',[900,5000])*.015)*crk
def scratch(): 
    a=swept_noise(.13,500,3800,.5)*np.sin(np.pi*T(.13)/.13)**.5; b=swept_noise(.12,3400,420,.5)*np.sin(np.pi*T(.12)/.12)**.5; return np.concatenate([a,b])
def engine(d=2.): t=T(d); v=46+7*np.sin(2*np.pi*.7*t); ph=2*np.pi*np.cumsum(v)/SR; o=sum(np.sin(ph*k+k)/k**.8 for k in range(1,9))+filt(nz(d+.01)[:len(t)],'low',300)*1.5; return filt(o,'low',700)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.5)
def horn(): 
    t=T(.52); o=sum(np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t) for f in(349,440)); g=((t<.17)|((t>.24)&(t<.5))).astype(float); g=np.convolve(g,np.ones(500)/500,'same'); return filt(o*g,'low',2600)
def claps(d=1.1): 
    o=np.zeros(int(d*SR))
    for k in range(int(d*42)): s=int(R.random()*(d-.06)*SR); x=filt(nz(.05),'band',[900+900*R.random(),3600])*env(.05,.001,.012)*(.4+.6*R.random()); o[s:s+len(x)]+=x
    t=T(d); return o*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.5)
def clang(): t=T(1.1); return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in[(1320,1,6),(1985,.8,7),(2890,.7,8),(4130,.5,11),(5620,.35,15),(760,.5,9)])*np.minimum(1,t/.0015)+filt(nz(1.1),'band',[2500,8000])*env(1.1,.001,.012)*.8
def scribble(d=.6): t=T(d); return filt(nz(d),'band',[2200,6500])*np.abs(np.sin(2*np.pi*5.4*t))**.7*np.sin(np.pi*t/d)**.3
def cricket(d=1.4): t=T(d); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*32*t)>0)*((t%.52)<.2)*np.sin(np.pi*np.clip(t/d,0,1))**.3
def snore(d=.62): t=T(d); e=np.sin(np.pi*t/d)**.8; return filt(nz(d),'band',[140,900])*(.45+.55*(np.sin(2*np.pi*27*t)>-.1))*e*1.5+filt(nz(d),'band',[1200,2600])*e*.18
def gulp(): 
    a=sweep(.16,210,95)*env(.16,.02,.06); b=sweep(.14,120,330)*env(.14,.02,.05); o=np.zeros(int(.36*SR)); o[:len(a)]+=a; i=int(.15*SR); o[i:i+len(b)]+=b*.8; return o
def roar(d=1.8): t=T(d); f=58+14*np.sin(2*np.pi*.8*t)+9*np.sin(2*np.pi*23*t); ph=2*np.pi*np.cumsum(f)/SR; return filt(np.tanh(2.2*sum(np.sin(ph*k)/k for k in range(1,8)))+nz(d+.01)[:len(t)]*.35,'band',[60,1500])*np.sin(np.pi*np.clip(t/d,0,1))**.5
def tock(): return sweep(.09,620,330)*env(.09,.001,.022)*1.2+filt(nz(.09),'band',[900,3200])*env(.09,.001,.008)*.6
def chomp(): x=slam(); y=sweep(.5,160,34)*env(.5,.002,.16)*2; x[:len(y)]+=y; return filt(x,'low',1500)
def fire(d=1.4): t=T(d); return (filt(nz(d),'low',420)*1.2+filt((R.random(len(t))>.9975)*R.standard_normal(len(t))*8,'band',[900,5000]))*np.sin(np.pi*t/d)**.5
def wind(d=2.): t=T(d); m=.5+.5*np.interp(t,np.linspace(0,d,int(d/.35)+3),R.random(int(d/.35)+3)); return (filt(nz(d+.01)[:len(t)],'band',[260,900])+.5*filt(nz(d+.01)[:len(t)],'band',[900,1700]))*m*np.sin(np.pi*np.clip(t/d,0,1))**.5
def thunder(): t=T(2.0); x=filt(nz(2.01)[:len(t)],'low',420)*np.exp(-t*2.0)*(.6+.4*np.sin(2*np.pi*5*t))*1.6; c=filt(nz(.12),'band',[600,5000])*env(.12,.001,.03)*1.5; x[:len(c)]+=c; return x
def zap(d=.7): t=T(d); g=(np.interp(t,np.linspace(0,d,int(d/.012)+3),R.random(int(d/.012)+3))>.45).astype(float); b=filt(np.sign(np.sin(2*np.pi*100*t))+.6*nz(d+.01)[:len(t)],'band',[900,7500]); return b*g*np.exp(-t*3.2/d)+filt(nz(d+.01)[:len(t)],'band',[2500,9000])*np.exp(-t*30)*1.4
def ice(d=.9):
    o=np.zeros(int(1.5*SR))
    for k in range(15): i=int((k/15)**1.2*d*SR*.7); x=bell(1900+2600*R.random(),.4,1.5)*(.3+.5*R.random()); o[i:i+len(x)]+=x[:len(o)-i]
    c=crunch(); o[:len(c)]+=c*.7; return o
def crowd(d=1.5):
    t=T(d); o=np.zeros(len(t))
    for k in range(9): f=(170+190*R.random())*(1+.10*np.interp(t,np.linspace(0,d,int(d/.18)+3),R.standard_normal(int(d/.18)+3))); ph=2*np.pi*np.cumsum(f)/SR; o+=filt(sum(np.sin(ph*q)/q for q in range(1,9)),'band',[500+120*k,1500+150*k])*np.interp(t,np.linspace(0,d,int(d/.14)+3),R.random(int(d/.14)+3)**1.5)
    return o*np.sin(np.pi*np.clip(t/d,0,1))**.5
def switch(): x=slam()[:int(.5*SR)]*np.exp(-T(.5)*9); y=sweep(.5,95,40)*env(.5,.002,.14)*1.8; return filt(x+y[:len(x)],'low',2600)
def vacuum(d=.8): return riser(d)[::-1]
FX=dict(wind=wind,thunder=thunder,zap=zap,ice=ice,crowd=crowd,switch=switch,vacuum=vacuum,snore=snore,gulp=gulp,roar=roar,tock=tock,chomp=chomp,fire=fire,tune=tune,scratch=scratch,engine=engine,horn=horn,claps=claps,clang=clang,scribble=scribble,cricket=cricket,alarm=alarm,buzz=buzz,hiss=hiss,sizzle=sizzle,drip=drip,puffs=puffs,stamp=stamp,crunch=crunch,boom=boom,rewind=rewind,paper=paper,pat=pat,step=step,whoosh=whoosh,pop=pop,shimmer=shimmer,slam=slam,beat=beat,riser=riser,roll=roll,cloth=cloth,tink=tink,lid=lid,whispers=whispers,gasp=gasp,squeak=squeak,tick=tick,bell=bell)
os.makedirs(P+'out',exist_ok=True)
AS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','sfx')+'/'
def load(f):
    x,r=sf.read(f); x=x.mean(1) if x.ndim>1 else x; return x if r==SR else signal.resample_poly(x,SR,r)
def smp(name,start=0,dur=None,fade=.06): # a real recording from assets/sfx (48 kHz mono wav)
    f=next((AS+name+e for e in('.ogg','.wav','.flac') if os.path.exists(AS+name+e)),None)
    if not f: sys.exit(f'no sound called {name} in assets/sfx (see assets/sfx/README.md)')
    x=load(f); x=x[int(start*SR):]; x=x[:int(dur*SR)] if dur else x; x=x.copy(); n=min(len(x)//2,int(fade*SR)); m=min(len(x)//2,int((.12 if start and (dur or 0)>1 else .002)*SR)); x[:m]*=np.linspace(0,1,m); x[-n:]*=np.linspace(1,0,n)**1.5; return x
_spk=None
def whisper(n,rate): # speech turned backwards and re-voiced with breath noise: clearly thoughts, never words
    global _spk
    if _spk is None: a=np.convolve(np.abs(vo),np.ones(2400)/2400,'same'); _spk=vo[a>.18*np.percentile(a,95)][::-1]
    L=int(n*rate)+4096; i=int(R.random()*max(1,len(_spk)-L)); x=np.resize(_spk[i:i+L],L); x=np.interp(np.arange(n+2048)*rate,np.arange(L),x)
    _,_,Z=signal.stft(x,SR,nperseg=1200,noverlap=900); M=signal.convolve(np.abs(Z),np.ones((7,1))/7,'same'); _,_,Y=signal.stft(R.standard_normal(len(x)),SR,nperseg=1200,noverlap=900); _,y=signal.istft(M**1.15*Y/np.maximum(np.abs(Y),1e-9),SR,nperseg=1200,noverlap=900); y=filt(filt(y,'high',650),'low',6500); return y[:n]/(np.sqrt((y**2).mean())+1e-9)
OWN=next((p+'hear'+e for p in(P,AS) for e in('.wav','.ogg','.mp3','.flac') if os.path.exists(p+'hear'+e)),None) # the creator's own listening sound, if they gave one
def hear(d=1.2,layers=1,rise=.2,tail=.35): # THE sound of listening to a mind (same everywhere); layers = how many minds
    n=int(d*SR); t=T(d)[:n]; o=np.zeros((n,2))
    if OWN: x=load(OWN); x=np.resize(x,n); return x*np.minimum(1,t/.03)*np.minimum(1,(d-t)/max(tail,.01))
    for k in range(layers): p=0 if layers==1 else (k/(layers-1)*2-1)*.8; a=(p+1)*np.pi/4; y=whisper(n,.86+.3*R.random()); o[:,0]+=y*np.cos(a); o[:,1]+=y*np.sin(a)
    o/=np.sqrt(layers); w=swept_noise(min(.5,d),500,2400,.6); m=min(len(w),n); w=w[:m]*np.linspace(0,1,m)**2*np.minimum(1,np.linspace(1,0,m)*8); o[:m]+=(w/np.abs(w).max()*1.1)[:,None]
    g=sum(np.sin(2*np.pi*f*t+q)*(1+.3*np.sin(2*np.pi*(.7+q*.2)*t)) for f,q in((392,0),(395,1),(587.5,2)))*.13; o+=g[:,None]
    e=np.minimum(1,t/rise)*np.minimum(1,(d-t)/max(tail,.01)); return np.tanh(o*.5)*e[:,None]
FX.update(smp=smp,hear=hear)
sfx=np.zeros((N+SR*3,2))
def put(bus,t,x,g=1,pan=0):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    e=min(len(bus),i+len(x)); a=(pan+1)*np.pi/4; x=x if x.ndim==2 else np.stack([x,x],1); bus[i:e,0]+=x[:e-i,0]*g*np.cos(a)*1.414*.7; bus[i:e,1]+=x[:e-i,1]*g*np.sin(a)*1.414*.7
_l=signal.lfilter([1-np.exp(-1/(.09*SR))],[1,-np.exp(-1/(.09*SR))],np.abs(vo)); _a=np.clip(_l/(np.percentile(_l,90)*.4),0,1); _a=np.pad(_a,(0,SR*3)); hduck=1-.5*signal.sosfiltfilt(signal.butter(1,4/(SR/2),output='sos'),_a); hbus=np.zeros_like(sfx) # listening sound steps back while the narrator speaks
for c in Q['sfx']: x=FX[c['fx']](*c.get('args',[])); x=x/np.abs(x).max(); put(hbus if c['fx']=='hear' else sfx,c['t'],x,c.get('g',.6),c.get('pan',0))
sfx+=hbus*hduck[:,None]
# ---------- music ----------
mus=np.zeros((N+SR*4,2)); hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.7): t=T(d);f=hz(m); return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.25*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*5.2/d*.7)*np.minimum(1,t/.004)
def piano(m,d=2.4): t=T(d);f=hz(m); return sum(a*np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.1+.7*k)) for k,a in[(1,1),(2,.5),(3,.26),(4,.13),(5,.07)])*np.minimum(1,t/.005)

def pad(ms,d):
    t=T(d); o=np.zeros(len(t))
    for m in ms:
        for dt in(-.06,.05): f=hz(m+dt); o+=sum(np.sin(2*np.pi*f*k*t+k)/k**1.8 for k in range(1,6))
    return filt(o,'low',1500)*np.sin(np.pi*np.clip(t/d,0,1))**.45*.22
def bass(m,d=.5): t=T(d);f=hz(m); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))*np.minimum(1,t/.008)*np.exp(-t*2.6/d)
def kick_(): return sweep(.3,130,42)*env(.3,.002,.12)*1.3
def snap(): return filt(nz(.14),'band',[1300,4200])*env(.14,.001,.04)
def hat(): return filt(nz(.05),'high',7500)*env(.05,.001,.014)
INS=dict(pluck=pluck,piano=piano,bass=bass)
for s in Q['music']:
    b=60/s['bpm']; t0=s['start']; t1=s['end']; k=0; ch=s['chords']; bar=b*s.get('beats_per_chord',4)
    while t0+k*bar<t1-.05:
        c=ch[k%len(ch)]; t=t0+k*bar; left=min(bar,t1-t)
        if s.get('pad'): put(mus,t-.05,pad(c,left+.5),s['pad'])
        for j,(o,i,g) in enumerate(s.get('arp',[])):
            if t+o*b<t1-.03: put(mus,t+o*b+R.normal(0,.004),INS[s.get('lead','pluck')](c[i%len(c)]+12*(i//len(c))+s.get('oct',12)),g,(-.35,.35)[j%2])
        for o,i,g in s.get('bass',[]):
            if t+o*b<t1-.03: put(mus,t+o*b,bass(c[i]-12),g)
        for o,n in s.get('drums',[]):
            if t+o*b<t1-.03: put(mus,t+o*b,{'k':kick_,'s':snap,'h':hat}[n](),{'k':.9,'s':.45,'h':.2}[n],.15 if n=='h' else 0)
        k+=1
    f=int(Q.get('stop_fade',.3)*SR); i=min(int(t1*SR),len(mus)-f)
    if s.get('hard_stop'): mus[i:i+f]*=np.linspace(1,0,f)[:,None]; mus[i+f:]=0
def verb(x,sec=1.6,lp=4500):
    n=int(sec*SR); o=np.zeros_like(x)
    for c in(0,1): h=filt(R.standard_normal(n),'low',lp)*np.exp(-6.2*np.arange(n)/n); h/=np.sqrt((h**2).sum()); o[:,c]=signal.fftconvolve(x[:,c],h)[:len(x)]
    return o
mus=(mus+verb(mus)*.35)[:N]; sfx=(sfx+verb(sfx,.9,6000)*.16)[:N]
amb=np.stack([filt(nz(D+.01)[:N],'band',[110,700]) for _ in(0,1)],1)*Q.get('room',.0016)*8
# ---------- balance: everything is measured against the voice ----------
def loud(x,q=.05):  # RMS of the active parts
    m=x if x.ndim==1 else x.mean(1); w=int(.05*SR); r=np.sqrt(np.maximum(0,np.convolve(m**2,np.ones(w)/w,'same'))); return np.sqrt((r[r>q*r.max()]**2).mean())
V=loud(vo); lv=signal.lfilter([1-np.exp(-1/(.09*SR))],[1,-np.exp(-1/(.09*SR))],np.abs(vo)); act=np.clip(lv/(V*.35),0,1); act=signal.lfilter([1-np.exp(-1/(.12*SR))],[1,-np.exp(-1/(.12*SR))],act)
vpk=np.percentile(np.abs(vo),99.5); sfx*=SFX_LEVEL*vpk/.7; ratio=0  # a cue with g=1 peaks at SFX_LEVEL x the voice peak
if np.abs(mus).max()>0 and MUSIC_LEVEL>0:
    mus*=(1-.38*act)[:,None]; w=int(.05*SR); r=lambda a:np.sqrt(np.convolve(a**2,np.ones(w)/w,'same')[::w]); rv,rm=r(vo),r(mus.mean(1)); on=(rv>.05*rv.max())&(rm>.05*rm.max()); on=on if on.any() else rm>0
    mus*=MUSIC_LEVEL*np.sqrt((rv[on]**2).mean()/(rm[on]**2).mean()); ratio=MUSIC_LEVEL
    tt=np.arange(N)/SR; mus*=((np.sin(np.pi/2*np.clip(tt/FI,0,1)) if FI else np.ones(N))*(np.sin(np.pi/2*np.clip((D-tt)/FO,0,1)) if FO else 1))[:,None]
    if FO and max(q['end'] for q in Q['music'])<D-FO*.5: print('warning: the music stops before the final fade-out; run the last section to the end')
else: mus*=0
mx=vo[:,None]*np.ones(2)+sfx+mus+amb; f=int(.18*SR); mx[-f:]*=np.linspace(1,0,f)[:,None]
# ---------- report: the two complaints this mix has had are "too many effects" and "too busy at the start" ----------
C=sorted(Q['sfx'],key=lambda c:c['t']); ev=[]
for c in C:
    k=(c['fx'],str(c.get('args',[''])[:1])[:14])
    if not(ev and ev[-1][1]==k and c['t']-ev[-1][2]<.8): ev.append([c['t'],k,c['t']])
    ev[-1][2]=c['t']
pm=len(ev)/D*60; first=sum(e[0]<20 for e in ev); print('voice %.1f dB | effects %d cues = %d moments, %.0f a minute | music %.0f%% of voice, fades %.1f/%.1f s'%(20*np.log10(V),len(C),len(ev),pm,100*ratio,FI,FO))
if D>=30 and pm>20: print('warning: too many effects. Aim for 10-15 moments a minute; cut the ones that only decorate')
if D>=30 and FI and first>5: print('warning: busy opening, %d moments in the first 20 s. Aim for 2-4'%first)
mx*=10**(Q.get('gain_db',0)/20); pk=np.abs(mx).max(); mx=np.tanh(mx/.96)*.96 if pk>.9 else mx
for n,x in(('mix',mx),('stem_sfx',sfx),('stem_music',mus)): sf.write(P+'out/'+n+'.wav',x,SR,subtype='PCM_16')
