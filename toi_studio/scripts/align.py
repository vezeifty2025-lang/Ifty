#!/usr/bin/env python3
"""align.py <project> <voiceover.(wav|mp3|m4a)> [lang=hi] : use the creator's own recording.
Copies it (untouched timing) to vo.wav, splits it at natural pauses, transcribes each phrase with Whisper small, writes timings.json."""
import sys,os,json,subprocess as sp,numpy as np,soundfile as sf
P=sys.argv[1].rstrip('/')+'/'; lang=sys.argv[3] if len(sys.argv)>3 else 'hi'; os.makedirs(P,exist_ok=True)
sp.run(['ffmpeg','-y','-v','error','-i',sys.argv[2],'-ac','1','-ar','48000',P+'vo.wav'],check=True); y,sr=sf.read(P+'vo.wav',dtype='float32')
w=int(.02*sr); r=np.array([np.sqrt((y[i:i+w]**2).mean()) for i in range(0,len(y)-w,w)]); th=max(.004,np.percentile(r,90)*.09); on=r>th; seg=[];s=None;gap=0
for i,v in enumerate(on):
    if v: s=i if s is None else s; gap=0
    elif s is not None:
        gap+=1
        if gap*.02>=.16: seg.append((s*.02,(i-gap+1)*.02)); s=None
if s is not None: seg.append((s*.02,len(on)*.02))
seg=[(a,b) for a,b in seg if b-a>.12]
import sherpa_onnx; from scipy import signal
d=os.environ.get('POV_MODELS',os.path.expanduser('~/pov-models'))+'/sherpa-onnx-whisper-small/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'small-encoder.int8.onnx',decoder=d+'small-decoder.int8.onnx',tokens=d+'small-tokens.txt',language=lang,num_threads=2,tail_paddings=500)
z=signal.resample_poly(y,1,3).astype(np.float32); out=[]
for k,(a,b) in enumerate(seg):
    st=R.create_stream(); 
    try: st.set_option('max_tokens_per_second','25')
    except Exception: pass
    st.accept_waveform(16000,z[int(max(0,a-.05)*16000):int((b+.12)*16000)]); R.decode_stream(st); out.append(dict(id=f'p{k+1}',start=round(a,3),end=round(b,3),heard=st.result.text.strip())); print(out[-1])
D=np.ceil((len(y)/sr)*30)/30; json.dump(dict(duration=float(D),phrases=out),open(P+'timings.json','w'),ensure_ascii=False,indent=1); print('duration',D,'phrases',len(out),'- correct the "heard" text against the script; never move the times')
# env.json: how loud the voice is on every video frame, 0-1 (use it for talking mouths)
n=sr/30; e=np.array([np.sqrt((y[int(i*n):int((i+1)*n)]**2).mean()) if int(i*n)<len(y) else 0 for i in range(int(round(D*30))+2)]); json.dump([round(float(min(1,(q/max(1e-6,np.percentile(e,85)))**.8)),3) for q in e],open(P+'env.json','w'))
