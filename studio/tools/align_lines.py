import sys,subprocess,numpy as np,json,re
wav,txt,out=sys.argv[1:4]
sr=16000
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
dur=len(a)/sr
# amp per frame (30fps)
fl=sr//30; n=len(a)//fl
e=np.array([np.sqrt(np.mean(a[i*fl:(i+1)*fl]**2)) for i in range(n)])
amp=np.clip(e/np.percentile(e,90),0,1)
# gaps 10ms
w=sr//100; m=len(a)//w; ee=np.array([np.sqrt(np.mean(a[i*w:(i+1)*w]**2)) for i in range(m)])
thr=max(0.004,np.percentile(ee,25)*1.3); q=ee<thr
gaps=[];i=0
while i<m:
  if q[i]:
    j=i
    while j<m and q[j]: j+=1
    if (j-i)>=10: gaps.append(((i+j)/2/100,(j-i)/100))
    i=j
  else: i+=1
lines=[re.sub(r'\[[^\]]*\]\s*','',l).strip() for l in open(txt) if l.strip()]
L=[len(l) for l in lines]; tot=sum(L); cum=np.cumsum(L)/tot
# speech start/end
sp=np.where(~q)[0]; st=sp[0]/100; en=sp[-1]/100
bounds=[st]; used=set()
for k in range(len(lines)-1):
  exp=st+cum[k]*(en-st)
  cand=[(abs(g[0]-exp)-0.3*min(g[1],0.5),idx) for idx,g in enumerate(gaps) if idx not in used and g[0]>bounds[-1]+0.6]
  if not cand: bounds.append(exp); continue
  c=min(cand); 
  if abs(gaps[c[1]][0]-exp)<2.5: used.add(c[1]); bounds.append(gaps[c[1]][0])
  else: bounds.append(exp)
bounds.append(en+0.2)
res=[[round(bounds[k],2),round(bounds[k+1],2),lines[k]] for k in range(len(lines))]
for r in res: print(r[0],r[1],r[2][:40])
json.dump({'dur':round(dur,2),'amp':[round(float(x),2) for x in amp],'lines':res},open(out,'w'),ensure_ascii=False)
print('dur',dur,'gaps',len(gaps))
