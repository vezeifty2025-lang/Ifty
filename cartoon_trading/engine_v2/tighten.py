import numpy as np,subprocess,re,json
from scipy.io import wavfile
sr,x=wavfile.read("v.wav");x=x.astype(np.float32)/32768
out=subprocess.run(['ffmpeg','-i','v.wav','-af','silencedetect=n=-40dB:d=0.28','-f','null','-'],capture_output=True,text=True).stderr
st=[float(a) for a in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(a) for a in re.findall(r'silence_end: ([\d.]+)',out)]
sil=list(zip(st,en))
sec_breaks=[10.27,18.81,28.26,37.89,44.25,51.34,58.31,67.54,74.64,82.92,90.89,99.41]
pieces=[];pos=0;newt=0;mapping=[]  # mapping of (old,new)
segs=[] # speech segments in new time, with section index
sec=0
def is_break(s,e):
    return any(abs(s-b)<0.15 for b in sec_breaks)
cur=0.0
for s,e in sil:
    if s<0.05: cur=e-0.05;continue
    # speech from cur to s
    a=int(cur*sr);b=int(s*sr)
    segs.append((newt,newt+(b-a)/sr,sec));pieces.append(x[a:b]);newt+=(b-a)/sr
    d=e-s
    if is_break(s,e): g=0.30;sec+=1
    else: g=min(d,0.38)
    pieces.append(np.zeros(int(g*sr)));newt+=g
    cur=e
a=int(cur*sr);pieces.append(x[a:]);segs.append((newt,newt+(len(x)-a)/sr,sec));newt+=(len(x)-a)/sr
y=np.concatenate(pieces+[np.zeros(int(1.0*sr))])
wavfile.write("vt.wav",sr,(y*32767).astype(np.int16))
print('total',len(y)/sr,'sections',sec+1)
json.dump(segs,open('segs.json','w'))
for i in range(sec+1):
    ss=[g for g in segs if g[2]==i];print(i,round(ss[0][0],2),round(ss[-1][1],2),len(ss))
