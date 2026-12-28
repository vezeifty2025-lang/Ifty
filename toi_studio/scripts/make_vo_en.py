"""make_vo_en.py <project> [voice] : English narration. script.json phrases {id,en,speed,gap} -> vo.wav, timings.json, env.json (free Kokoro voice)."""
import sys,json,os,numpy as np,soundfile as sf,sherpa_onnx
from scipy import signal
P=sys.argv[1].rstrip('/')+'/'; S=json.load(open(P+'script.json')); SR=48000
V=dict(am_adam=11,am_echo=12,am_eric=13,am_fenrir=14,am_liam=15,am_michael=16,am_onyx=17,am_puck=18,bm_daniel=24,bm_fable=25,bm_george=26,bm_lewis=27)
K=os.environ.get('POV_MODELS',os.path.expanduser('~/pov-models'))+'/kokoro-multi-lang-v1_0/'
tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=K+'model.onnx',voices=K+'voices.bin',tokens=K+'tokens.txt',data_dir=K+'espeak-ng-data',dict_dir=K+'dict',lexicon=K+'lexicon-us-en.txt,'+K+'lexicon-zh.txt'),num_threads=2)))
name=sys.argv[2] if len(sys.argv)>2 else S.get('voice','am_michael')
def say(p):
    a=tts.generate(p['en'],sid=V[p.get('voice',name)],speed=p.get('speed',1)); y=np.array(a.samples,dtype=np.float64); sr=a.sample_rate
    w=int(.01*sr); e=np.convolve(np.abs(y),np.ones(w)/w,'same'); i=np.where(e>.012)[0]; y=y[max(0,i[0]-int(.02*sr)):i[-1]+int(.09*sr)]
    f=int(.012*sr); y[:f]*=np.linspace(0,1,f); y[-3*f:]*=np.linspace(1,0,3*f); y=signal.resample_poly(y,SR,sr)
    if p.get('fx')=='phone': # voice on the line: narrow band, light grit
        y=signal.sosfilt(signal.butter(4,[380,3300],'bandpass',fs=SR,output='sos'),y); y=y/np.abs(y).max(); y=np.tanh(y*2.2)
    return y/np.sqrt((y**2)[np.abs(y)>.02*np.abs(y).max()/.3].mean())*.12*p.get('g',1)
t=S['lead']; T=[]; seg=[]
for p in S['phrases']:
    y=say(p); d=len(y)/SR; T.append(dict(id=p['id'],text=p['en'],start=round(t,3),end=round(t+d,3))); seg.append((t,y)); t+=d+p['gap']
N=int(np.ceil((t+S['tail'])*30))/30; o=np.zeros(int(round(N*SR)))
for s,y in seg: i=int(s*SR); o[i:i+len(y)]+=y[:len(o)-i]
o=signal.sosfilt(signal.butter(2,75,'hp',fs=SR,output='sos'),o); o=np.tanh(o/np.abs(o).max()*1.4)/np.tanh(1.4)*.8
sf.write(P+'vo.wav',o,SR); json.dump(dict(duration=N,phrases=T),open(P+'timings.json','w'),indent=1)
n=SR//30; e=np.array([np.sqrt((o[i*n:(i+1)*n]**2).mean()) if i*n<len(o) else 0 for i in range(round(N*30)+2)]); json.dump([round(float(min(1,(q/np.percentile(e,85))**.8)),3) for q in e],open(P+'env.json','w'))
print('duration',N,'frames',round(N*30)); [print(x['id'],x['start'],x['end'],x['text']) for x in T]
