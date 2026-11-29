import json,re,sys
def wrap(s,n=24):
    if len(s)<=n: return s
    mid=len(s)//2; sp=[i for i,c in enumerate(s) if c==' ']
    if not sp: return s
    i=min(sp,key=lambda k:abs(k-mid)); return s[:i]+'\n'+s[i+1:]
def chunks(line):
    if len(line)<=40: return [line]
    cuts=[m.end() for m in re.finditer(r'[।!?,]\s',line)]
    if not cuts: return [line]
    mid=len(line)/2; c=min(cuts,key=lambda k:abs(k-mid))
    return [line[:c].strip(),line[c:].strip()]
def caps(lines,hl):
    out=[]
    for a,b,txt in lines:
        ch=chunks(txt); tot=sum(len(x) for x in ch); t=a
        for x in ch:
            d=(b-a)*len(x)/tot; s=wrap(x)
            for h in hl:
                if h in s and '*'+h not in s: s=s.replace(h,'*'+h+'*',1)
            out.append([round(t,2),round(t+d,2),s]); t+=d
    return out
def build(name,title,cast,scenes,hl,extra=0.6):
    j=json.load(open(f'/home/claude/work/{name}.json'))
    L=j['lines']; dur=round(L[-1][1]+extra,2)
    T=[l[0] for l in L]
    sc=[]
    for s in scenes:
        s=dict(s); idx=s.pop('L'); off=s.pop('off',0); s['t']=round(T[idx]+off,2) if idx>0 or off else 0
        for k in ('chars','props'):
            for o in s.get(k,[]):
                for key in ('at',):
                    if key in o and isinstance(o[key],str): o[key]=round(T[int(o[key].split('+')[0])]+float(o[key].split('+')[1] if '+' in o[key] else 0),2)
                if 'talk' in o: o['talk']=[[T[x[0]]+x[1],T[x[0]]+x[2]] if len(x)==3 else x for x in o['talk']]
                if 'walk' in o and len(o['walk'])==3: o['walk']=[o['walk'][0],o['walk'][1],s['t'],s['t']+o['walk'][2]]
        if 'card' in s and isinstance(s['card'].get('at'),str): s['card']['at']=round(T[int(s['card']['at'])]+0.15,2)
        sc.append(s)
    spec={'dur':dur,'title':title,'amp':j['amp'],'cast':cast,'scenes':sc,'caps':caps(L,hl)}
    json.dump(spec,open(f'/home/claude/Ifty/studio/specs/cartoons/{name}.json','w'),ensure_ascii=False)
    print(name,dur,len(sc),'scenes')
