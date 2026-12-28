"""voice.py - free Hindi/Hinglish narration (Kokoro). Male: hm_psi, hm_omega. Female: hf_alpha, hf_beta."""
import numpy as np, onnxruntime as ort, os
M=os.environ.get('POV_MODELS',os.path.expanduser('~/pov-models'))
K=M+'/kokoro-multi-lang-v1_0/'
VOICES={'hf_alpha':31,'hf_beta':32,'hm_omega':33,'hm_psi':34}
def _tok(p):
    d={}
    for l in open(p,encoding='utf8'):
        l=l.rstrip('\n'); i=l.rfind(' '); d[l[:i]]=int(l[i+1:])
    return d
_s=ort.SessionOptions(); _s.intra_op_num_threads=2
class Kokoro:
    sr=24000
    def __init__(s):
        s.m=ort.InferenceSession(K+'model.onnx',_s,providers=['CPUExecutionProvider']); s.t=_tok(K+'tokens.txt')
        s.v=np.fromfile(K+'voices.bin',dtype=np.float32).reshape(-1,510,1,256)
        from misaki import espeak; s.g=espeak.EspeakG2P(language='hi')
    def ph(s,x):
        r=s.g(x.replace("।",".")); return r[0] if isinstance(r,tuple) else r
    def say(s,text,voice='hm_omega',speed=1.0,phon=None):
        p=phon or s.ph(text); ids=[s.t[c] for c in p if c in s.t]; miss={c for c in p if c not in s.t}
        if miss: print('missing',miss)
        if isinstance(voice,dict): st=sum(w*s.v[VOICES[n]][len(ids)] for n,w in voice.items())
        else: st=s.v[VOICES[voice]][len(ids)]
        n=[i.name for i in s.m.get_inputs()]
        return s.m.run(None,{n[0]:np.array([[0]+ids+[0]],dtype=np.int64),n[1]:st.astype(np.float32),n[2]:np.array([speed],dtype=np.float32)})[0].squeeze()
