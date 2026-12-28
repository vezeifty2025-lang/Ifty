#!/usr/bin/env python3
"""qc.py <video> <project>: format, loudness, frozen/black frames, motion spikes that are not planned cuts, contact strips."""
import sys,subprocess as sp,json,re,cv2,numpy as np
v,p=sys.argv[1],sys.argv[2].rstrip('/')
i=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',v],capture_output=True,text=True).stdout); s=i['streams'][0]
print(s['width'],'x',s['height'],s['r_frame_rate'],'fps',i['format']['duration'],'s',[x['codec_name'] for x in i['streams']])
e=sp.run(['ffmpeg','-hide_banner','-nostats','-i',v,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[-1]; print('loudness',re.findall(r'I:\s+(\S+ LUFS)',e),'peak',re.findall(r'Peak:\s+(\S+ dBFS)',e))
cuts=json.loads(sp.run(['node','-e',f"const s=require('{p}/story.js');console.log(JSON.stringify(s.SHOTS.map(x=>Math.round(x[0]*30))))"],capture_output=True,text=True,cwd='.').stdout)
c=cv2.VideoCapture(v);g=[];lum=[]
while 1:
    ok,f=c.read()
    if not ok: break
    q=cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(320,180),interpolation=cv2.INTER_AREA).astype(np.float32); g.append(q); lum.append(q.mean())
d=np.array([0]+[np.abs(g[k]-g[k-1]).mean() for k in range(1,len(g))]); n=len(g); near=lambda k:any(abs(k-x)<=1 for x in cuts)
print('frames',n,'black',[k for k in range(n) if lum[k]<6],'frozen',[k for k in range(1,n) if d[k]<.03])
sp_=[(k,round(k/30,2),round(float(d[k]),1)) for k in range(2,n-1) if not near(k) and d[k]>2.2*max(np.median(d[max(1,k-5):k+6]),1.2)]; print('unplanned spikes',sp_)
fl=[k for k in range(2,n-2) if not any(abs(k-x)<=2 for x in cuts) and (lum[k]-lum[k-1])*(lum[k+1]-lum[k])<-.35]; print('brightness flicker',fl)
