"""make_vo_loud.py <project> : loud, clear, expressive English narration (Chatterbox, CPU, ~10x realtime).
script.json: {"title","lead","tail","phrases":[{"id","who":"NARR|OLD|KID|BULLY|MAN","ex":0.35-0.85,"en","gap","g"}]}
Each line is generated until Whisper hears >=93% of the words (best of 4), then treated: low-mud cut, presence lift, compression, limiter.
Raw lines are cached in <project>/vo_lines/: delete one wav to redo that line. Writes vo.wav, timings.json, env.json, vo_report.json."""
import sys,json,os,re,numpy as np,soundfile as sf
from scipy import signal
from difflib import SequenceMatcher
P=sys.argv[1].rstrip('/')+'/';S=json.load(open(P+'script.json'));SR=48000;D=P+'vo_lines/';os.makedirs(D,exist_ok=True)
R=os.environ.get('VOICE_REFS',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','refs'))+'/'
REF=dict(NARR='v10_5',OLD='v10_1',KID='v09_3',BULLY='v09_2',MAN='v10_4')
REF.update(S.get('refs',{}));PIT=S.get('pitch',{})  # script.json may set "refs":{"NARR":"v10_1"} and "pitch":{"KID":1.18} (varispeed: younger voice)
NUM={'10':'ten','40':'forty','3:15':'three fifteen','315':'three fifteen','314':'three fourteen','5':'five','8':'eight','10-year':'ten year'}
def norm(s): s=re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ').replace('mister','mr'));return ' '.join(NUM.get(w,w) for w in s.split())
m=wm=None
def hear(y,sr):
    a=signal.resample_poly(y,16000,sr).astype(np.float32);return ' '.join(s.text for s in wm.transcribe(a/np.abs(a).max()*.8,language='en')[0]).strip()
def trim(y,sr):
    w=int(.01*sr);e=np.convolve(np.abs(y),np.ones(w)/w,'same');i=np.where(e>.018*np.abs(y).max())[0];return y[max(0,i[0]-int(.03*sr)):i[-1]+int(.11*sr)]
rep=[]
for p in S['phrases']:
    f=D+p['id']+'.wav'
    if os.path.exists(f): continue
    if m is None:
        import torch;from chatterbox.tts import ChatterboxTTS;from faster_whisper import WhisperModel
        torch.set_num_threads(2);m=ChatterboxTTS.from_pretrained(device='cpu');wm=WhisperModel('small.en',device='cpu',compute_type='int8')
    best=(-1,None,'');ex=p.get('ex',.5)
    for e,c,tp in [(ex,.5,.7),(ex,.45,.75),(max(.35,ex-.15),.55,.6),(.4,.6,.5)]:
        y=trim(m.generate(p['en'],audio_prompt_path=R+REF[p.get('who','NARR')]+'.wav',exaggeration=e,cfg_weight=c,temperature=tp)[0].numpy().astype(np.float64),m.sr)
        k=PIT.get(p.get('who','NARR'),1)
        if k!=1: y=signal.resample_poly(y,100,int(round(100*k)))
        h=hear(y,m.sr);q=SequenceMatcher(None,norm(h).split(),norm(p['en']).split()).ratio();cps=len(p['en'])/(len(y)/m.sr)
        if cps<7 or cps>21: q-=.15   # dragged or rushed
        if q>best[0]: best=(q,y,h)
        if q>=.93: break
    sf.write(f,best[1],m.sr);rep.append(dict(id=p['id'],score=round(best[0],2),heard=best[2],want=p['en']));print(p['id'],round(best[0],2),best[2],flush=True)
if rep:
    old=json.load(open(P+'vo_report.json')) if os.path.exists(P+'vo_report.json') else [];ids={r['id'] for r in rep};json.dump([r for r in old if r['id'] not in ids]+rep,open(P+'vo_report.json','w'),indent=1)
def peak(y,f0,db,q): # RBJ bell
    A=10**(db/40);w=2*np.pi*f0/SR;a=np.sin(w)/(2*q);b=np.array([1+a*A,-2*np.cos(w),1-a*A]);d=np.array([1+a/A,-2*np.cos(w),1-a/A]);return signal.lfilter(b/d[0],d/d[0],y)
def treat(y):
    y=signal.sosfilt(signal.butter(2,85,'hp',fs=SR,output='sos'),y);y=peak(y,300,-3,.9);y=peak(y,3200,4,.8);y=peak(y,7000,-1.5,1.2)
    a=np.exp(-1/(.012*SR));e=np.sqrt(signal.lfilter([1-a],[1,-a],y**2))+1e-6;ref=np.percentile(e,90);g=np.minimum(1,(ref*.45/e)**.55);y=y*signal.sosfiltfilt(signal.butter(1,25,fs=SR,output='sos'),g)
    return y/np.sqrt((y**2)[np.abs(y)>.05*np.abs(y).max()].mean())*.17
t=S['lead'];T=[];seg=[]
for p in S['phrases']:
    y,sr=sf.read(D+p['id']+'.wav');y=treat(signal.resample_poly(y,SR,sr));n=int(.008*SR);y[:n]*=np.linspace(0,1,n);y[-4*n:]*=np.linspace(1,0,4*n);y=y*p.get('g',1)
    d=len(y)/SR;T.append(dict(id=p['id'],who=p.get('who','NARR'),text=p['en'],start=round(t,3),end=round(t+d,3)));seg.append((t,y));t+=d+p.get('gap',.3)
N=int(np.ceil((t+S['tail'])*30))/30;o=np.zeros(int(round(N*SR)))
for s,y in seg: i=int(s*SR);y=y[:len(o)-i];o[i:i+len(y)]+=y
o=np.where(np.abs(o)>.6,np.sign(o)*(.6+.3*np.tanh((np.abs(o)-.6)/.3)),o);sf.write(P+'vo.wav',o/np.abs(o).max()*.88,SR)
json.dump(dict(duration=N,phrases=T),open(P+'timings.json','w'),indent=1)
n=SR//30;e=np.array([np.sqrt((o[i*n:(i+1)*n]**2).mean()) if i*n<len(o) else 0 for i in range(round(N*30)+2)]);json.dump([round(float(min(1,(q/np.percentile(e,85))**.8)),3) for q in e],open(P+'env.json','w'))
print('duration',N,'frames',round(N*30));[print(x['id'],x['who'],x['start'],x['end'],x['text']) for x in T]
