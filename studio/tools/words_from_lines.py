import sys,json,re,subprocess,numpy as np
name=sys.argv[1]; j=json.load(open(name+'.json'))
sr=16000; a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',name+'_c.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
w=sr//100; m=len(a)//w; ee=np.array([np.sqrt(np.mean(a[i*w:(i+1)*w]**2)) for i in range(m)]); thr=max(0.004,np.percentile(ee,25)*1.3); q=ee<thr
gaps=[];i=0
while i<m:
  if q[i]:
    k=i
    while k<m and q[k]: k+=1
    if k-i>=8: gaps.append((i/100,k/100))
    i=k
  else: i+=1
def speech(t0,t1):  # speech intervals between t0,t1 excluding gaps
  iv=[];cur=t0
  for g0,g1 in gaps:
    if g1<=t0 or g0>=t1: continue
    if g0>cur: iv.append((cur,g0))
    cur=max(cur,g1)
  if cur<t1: iv.append((cur,t1))
  return iv
W=[];B=[];sents=[]
for a0,a1,line in j['lines']:
  words=line.split(); iv=speech(a0,a1); tot=sum(e-s for s,e in iv) or 1
  L=[len(x)+2 for x in words]; S=sum(L); acc=0
  def at(frac):
    x=frac*tot
    for s,e in iv:
      if x<=e-s: return s+x
      x-=e-s
    return iv[-1][1] if iv else a0
  newsent=True
  for wd,l in zip(words,L):
    t=at(acc/S); acc+=l
    if newsent: B.append(round(t,2)); sents.append((round(t,2),wd)); cnt=0
    elif cnt>=3: B.append(round(t,2)); cnt=0
    W.append(f'{t:.2f} {wd}'); cnt+=1
    newsent=bool(re.search(r'[.!?,]$',wd)) or wd.endswith('...')
json.dump({'words':'|'.join(W),'breaks':sorted(set(B))[1:],'dur':j['dur']},open(name+'_w.json','w'),ensure_ascii=False)
for t,wd in sents: print(t,wd,end=' | ')
print()
