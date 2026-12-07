import subprocess,re,json,itertools,sys
exec(open('words.py').read().split('KW=')[0].split('T={')[0])  # imports only
src=open('words.py').read(); ns={}
exec('T={'+src.split('T={')[1].split('KW=')[0],ns); T=ns['T']
KW=re.compile(r'\d|^(million|billion|dollars?|forty|sixty|fifty|twenty|twenty-five|thousand|half|tenth|hundred|eight|skyscraper|microsievert|radioactive|dimples?|potassium|ISO)\b',re.I)
def sil(f,nb,d):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',f'silencedetect=noise={nb}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    return st,en
def spans(st,en,dur):
    segs=[];cur=0.0
    for i,s in enumerate(st):
        if s-cur>0.05: segs.append((cur,s))
        cur=en[i] if i<len(en) else dur
    if cur<dur-0.05: segs.append((cur,dur))
    return segs
for n,t in T.items():
    f=f'/home/claude/w/v{n}/voice.mp3'
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    macro=spans(*sil(f,-30,0.4),dur); fine=spans(*sil(f,-35,0.15),dur)
    words=t.split(); W=[max(len(w.strip('.,?!')),3)*(2 if re.search(r'\d',w) else 1)+(2 if w[-1] in '.,?!' else 0) for w in words]
    punct=[i+1 for i,w in enumerate(words[:-1]) if w[-1] in '.,?!']  # split before index
    K=len(macro)-1; best=None
    for combo in itertools.combinations(punct,K):
        idx=[0,*combo,len(words)]; err=0
        sw=[sum(W[idx[j]:idx[j+1]]) for j in range(K+1)]; sd=[b-a for a,b in macro]
        r=[sd[j]/sw[j] for j in range(K+1)]; m=sum(r)/len(r); err=sum((x-m)**2 for x in r)
        if best is None or err<best[0]: best=(err,idx)
    idx=best[1]; out=[]
    for j,(a0,b0) in enumerate(macro):
        sub=[(max(a,a0),min(b,b0)) for a,b in fine if min(b,b0)-max(a,a0)>0.03] or [(a0,b0)]
        ws=words[idx[j]:idx[j+1]]; wt=W[idx[j]:idx[j+1]]; tot=sum(wt); L=sum(b-a for a,b in sub)
        def at(x):
            for a,b in sub:
                if x<=b-a: return a+x
                x-=b-a
            return sub[-1][1]
        c=0
        for w,q in zip(ws,wt):
            a=at(c/tot*L); c+=q; b=at(c/tot*L)
            out.append([w,round(a,2),round(max(a+.1,b-0.03),2),1 if KW.search(w.strip('.,?!')) else 0,None])
    json.dump({'dur':round(dur,2),'words':out},open(f'/home/claude/w/v{n}/words.json','w'))
    print(n,len(macro),'macro',[words[i] for i in idx[1:-1]])
