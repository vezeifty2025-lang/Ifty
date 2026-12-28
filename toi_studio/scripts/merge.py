#!/usr/bin/env python3
"""merge.py <out.mp4> <part1> <part2> ... [--sound-only] [--crf 21] : joins finished parts into one film and checks it.
Remixes every part first, so the 5 s music fades sit at the start and end of the whole film and nowhere in between.
--sound-only : the picture has not changed. Copies it bit for bit from the existing <out.mp4> and replaces only the audio."""
import sys,os,re,json,argparse,subprocess as sp,numpy as np,soundfile as sf
a=argparse.ArgumentParser(); a.add_argument('out'); a.add_argument('parts',nargs='+'); a.add_argument('--sound-only',action='store_true'); a.add_argument('--crf',default='21'); a.add_argument('--gain',type=float,help='dB; default: worked out so the film lands at -14 LUFS'); a.add_argument('--no-mix',action='store_true'); a=a.parse_args()
H=os.path.dirname(os.path.abspath(__file__)); P=[p.rstrip('/') for p in a.parts]; out=os.path.abspath(a.out); os.makedirs(os.path.dirname(out),exist_ok=True); tmp=out[:-4]+'.new.mp4'; L=len(P)
def run(*c): sp.run([str(x) for x in c],check=True)
def frames(f): return int(sp.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
def md5(f): return sp.run(['ffmpeg','-v','error','-i',f,'-map','0:v','-c','copy','-f','md5','-'],capture_output=True,text=True).stdout.strip()
if a.sound_only and not os.path.exists(out): sys.exit('--sound-only needs the existing film at '+out)
for k,p in enumerate(P):
    if not a.no_mix: print(p,end=': ',flush=True); run(sys.executable,H+'/mix.py',p,'--fade-in',5 if k==0 else 0,'--fade-out',5 if k==L-1 else 0)
F=[frames(p+'/out/picture.mp4') for p in P]; S=[sf.info(p+'/out/mix.wav').frames for p in P]
for p,f,s in zip(P,F,S):
    if abs(f/30-s/48000)>.017: sys.exit(f'{p}: picture is {f/30:.3f} s but sound is {s/48000:.3f} s. Make DUR and the cues duration equal, a whole number of frames, then rebuild')
def lst(n,f):
    q=os.path.join(os.path.dirname(out),n); open(q,'w').write(''.join("file '%s'\n"%os.path.abspath(p+'/out/'+f).replace("'","'\\''") for p in P)); return q
def lufs(*src):
    e=sp.run(['ffmpeg','-hide_banner','-nostats',*map(str,src),'-vn','-af','ebur128=peak=true:framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr; return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1])
if a.gain is None: a.gain=round(-14-lufs('-f','concat','-safe',0,'-i',lst('.a.txt','mix.wav'))[0],2)
au=['-af',f'volume={a.gain}dB,alimiter=limit=0.82:level=0:attack=3:release=60','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart']
if a.sound_only: run('ffmpeg','-y','-v','error','-i',out,'-f','concat','-safe',0,'-i',lst('.a.txt','mix.wav'),'-map','0:v','-map','1:a','-c:v','copy',*au,tmp)
else: run('ffmpeg','-y','-v','error','-f','concat','-safe',0,'-i',lst('.v.txt','picture.mp4'),'-f','concat','-safe',0,'-i',lst('.a.txt','mix.wav'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','faster','-crf',a.crf,'-maxrate','12M','-bufsize','20M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r','30',*au,tmp)
# ---------- checks ----------
bad=[]; n=frames(tmp); print('frames',n,'expected',sum(F)); bad+=['frame count'] if n!=sum(F) else []
if a.sound_only: ok=md5(tmp)==md5(out); print('picture identical to the last version:',ok); bad+=[] if ok else ['picture changed']
I,pk=lufs('-i',tmp); print('loudness',I,'LUFS, peak',pk,'dBFS'); bad+=['loudness (aim for -14, set --gain)'] if abs(I+14)>1 or pk>-1 else []
w=tmp+'.wav'; run('ffmpeg','-y','-v','error','-i',tmp,'-vn','-ac',1,'-ar',16000,w); f,_=sf.read(w,dtype='float32'); os.remove(w); from scipy import signal
for k,p in enumerate(P): # the voice must sit exactly where the creator recorded it
    v,_=sf.read(p+'/vo.wav',dtype='float32'); v=signal.resample_poly(v,1,3); o=sum(F[:k])/30; r=[]
    for s in sorted({0,max(0,len(v)//32000-2),max(0,len(v)//16000-5)}):
        x=v[s*16000:(s+4)*16000]
        if np.abs(x).max()<.02: continue
        i=int((s+o)*16000)-1600; y=f[max(0,i):i+len(x)+3200]; r.append(float((np.correlate(y,x,'valid').argmax()-(1600+min(0,i)))/16))
    print(p,'starts %d:%04.1f'%(o//60,o%60),'voice offset ms',r); bad+=[p+' voice timing'] if any(abs(q)>10 for q in r) else []
if bad: sys.exit('NOT replaced, fix first: '+', '.join(bad)+'  (new file kept at '+tmp+')')
os.replace(tmp,out); print('ready',out,'%d:%04.1f'%(n/30//60,n/30%60),'%.0f MB'%(os.path.getsize(out)/1e6))
