import subprocess, numpy as np, json, sys
src,out,maxend,tempo=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
sr=48000
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)[:int(maxend*sr)].copy()
w=int(0.02*sr); n=len(a)//w; e=np.array([np.sqrt(np.mean(a[i*w:(i+1)*w]**2)) for i in range(n)])
thr=max(0.006, np.percentile(e,20)*1.5); quiet=e<thr
keep=[]; i=0; segs=[]
while i<n:
  if quiet[i]:
    j=i
    while j<n and quiet[j]: j+=1
    L=(j-i)*0.02
    if L>0.5: segs.append((i*0.02+0.14, j*0.02-0.14))  # cut middle, leave 0.28s
    i=j
  else: i+=1
# build kept pieces
pieces=[];prev=0
for s,t in segs: pieces.append((prev,s)); prev=t
pieces.append((prev,len(a)/sr))
fade=int(0.006*sr); outa=[]
for s,t in pieces:
  x=a[int(s*sr):int(t*sr)].copy()
  if len(x)>2*fade: x[:fade]*=np.linspace(0,1,fade); x[-fade:]*=np.linspace(1,0,fade)
  outa.append(x)
o=np.concatenate(outa); o.tofile('/tmp/c.f32')
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','/tmp/c.f32','-af',f'atempo={tempo}','-ar','48000',out])
json.dump({'pieces':pieces,'tempo':tempo},open(out+'.map.json','w'))
print('cuts',len(segs),'removed',round(sum(t-s for s,t in segs),2),'newdur',round(len(o)/sr/tempo,2))
