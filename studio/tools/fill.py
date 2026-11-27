import subprocess,numpy as np,sys,re
def fill(wav,a,b,text):
    sr=16000
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-ss',str(a),'-to',str(b),'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    w=int(0.02*sr); e=np.array([np.sqrt(np.mean(x[i*w:(i+1)*w]**2)) for i in range(len(x)//w)])
    thr=max(0.008,np.percentile(e,25)*1.4); voiced=e>thr
    # voiced time list
    vt=np.where(voiced)[0]*0.02
    words=text.split()
    wts=np.array([len(re.sub(r'[^\w]','',ww))+1.5 for ww in words]); cum=np.concatenate([[0],np.cumsum(wts)])/wts.sum()
    out=[]
    for i,ww in enumerate(words):
        idx=int(cum[i]*(len(vt)-1)); out.append(f'{a+vt[idx]:.2f} {ww}')
    return '|'.join(out)
print(fill(sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]))
