import json,sys
def load(n):
    a=json.load(open(n+'.json')); w=json.load(open(n+'_w.json')); return a,w
def mk(name, theme, accent, day, plan):
    a,w=load(name); st=[l[0] for l in a['lines']]; en=[l[1] for l in a['lines']]
    L=lambda i,o=0: round(st[i]+o,2)
    def toks(s):
        out=[]
        for t in s.split():
            if '|' in t: x,c=t.split('|'); out.append([x.replace('_',' '),c])
            else: out.append([t.replace('_',' ')])
        return out
    scenes=[]
    for sc in plan:
        i=sc[0]; els=[]
        for e in sc[1:]:
            k=e[0]; p=dict(e[2]) if len(e)>2 else {}
            o=p.pop('o',0.1); at=L(i,o)
            if isinstance(e[1],int) and k!='list': pass
            if k=='line': els.append(dict(k='line',at=at,w=toks(e[1]),**p))
            elif k=='pill': els.append(dict(k='pill',at=at,text=e[1],**p))
            elif k=='bubble': els.append(dict(k='bubble',at=at,text=e[1],**p))
            elif k=='emoji': els.append(dict(k='emoji',at=at,e=e[1],**p))
            elif k=='notif': t,b=e[1]; els.append(dict(k='notif',at=at,title=t,body=b,**p))
            elif k=='check': els.append(dict(k='check',at=at,**p))
            elif k=='spot': els.append(dict(k='spot',at=at,icon=e[1],**p))
            elif k=='step': els.append(dict(k='step',at=at,text=e[1],**p))
            elif k=='counter': els.append(dict(k='counter',at=at,**p))
            elif k=='strike': els.append(dict(k='strike',at=at,text=e[1],strikeAt=at+p.pop('s',1.2),**p))
            elif k=='comment': els.append(dict(k='comment',at=at,kw=e[1],**p))
            elif k=='follow': els.append(dict(k='follow',at=at,**p))
            elif k=='share': els.append(dict(k='share',at=at,send=at+p.pop('send',1.4),**p))
            elif k=='list':
                y=p.pop('y',470); items=[dict(at=L(ii,oo),text=t,icon=ic) for ii,oo,t,ic in e[1]]
                els.append(dict(k='list',at=at,y=y,items=items))
        scenes.append(dict(t=L(i,0) if i>0 else 0,els=els))
    spec=dict(theme=theme,dur=round(a['dur']+0.4,2),day=day,series='INSTAGRAM GROWTH',accent=accent,words=w['words'],breaks=w['breaks'],scenes=scenes)
    json.dump(spec,open(f'../specs/igr_{name}.json','w'),ensure_ascii=False)
    print(name,spec['dur'],len(scenes))

def offs(name,i,k):
    a=json.load(open(name+'.json'))['lines']; d=a[i][1]-a[i][0]
    if k==1: return [0.8]
    hi=max(1.2,d-1.6); return [round(0.7+j*(hi-0.7)/(k-1),2) for j in range(k)]
def gen(name,theme,accent,day,hook,emoji,hpill,promise,spot,ppill,mid,kw,sharel):
    plan=[(0,('line',hook,{'y':300,'size':70}),('emoji',emoji,{'x':420,'y':660,'size':250,'o':0.5}),('pill',hpill,{'y':1080,'c':'g','size':50,'o':1.8})),
          (1,('line',promise,{'y':320,'size':72}),('spot',spot,{'y':760,'o':0.4}),('pill',ppill,{'y':1400,'c':'r','size':46,'o':1.2}))]
    for j,m in enumerate(mid):
        i=j+2; k=m[0]
        if k=='list':
            _,step,title,items=m; o=offs(name,i,len(items))
            els=[('step',step,{'c':'c','y':230}),('line',title,{'y':300,'size':66}),('list',[(i,o[q],t,ic) for q,(t,ic) in enumerate(items)],{'y':560})]
        elif k=='bubble':
            _,step,title,text,col=m
            els=[('step',step,{'c':col if col in ('c','g','y','o','r','b','p') else 'c','y':230}),('line',title,{'y':300,'size':66}),('bubble',text,{'x':110,'y':680,'w':860,'o':1.2})]
        elif k=='strike':
            _,title,st,pill=m
            els=[('line',title,{'y':300,'size':66}),('strike',st,{'y':620,'s':1.8,'o':0.5,'size':44}),('pill',pill,{'y':900,'c':'r','size':50,'o':2.6})]
        elif k=='check':
            _,title,pill=m
            els=[('line',title,{'y':300,'size':66}),('check',0,{'x':880,'y':700,'o':1.0}),('pill',pill,{'y':900,'c':'g','size':50,'o':1.6})]
        elif k=='app':
            _,title,pill=m
            els=[('line',title,{'y':300,'size':66}),('pill',pill,{'y':700,'c':'b','size':48,'o':1.0}),('emoji','📱',{'x':420,'y':960,'size':220,'o':2.0})]
        plan.append((i,*els))
    plan.append((9,('line','Checklist? '+kw+'|y',{'y':300,'size':70}),('comment',kw,{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})))
    plan.append((10,('line',sharel,{'y':300,'size':68}),('share',0,{'y':520,'h':1000,'send':1.2})))
    mk(name,theme,accent,day,plan)
mk('demo','ocean','#00B7FF','DEMO',[
 (0,('line','Reel chalani|c hai?',{'y':300,'size':80}),('emoji','🚀',{'x':420,'y':660,'size':250,'o':0.5}),('pill','3 BAATEIN 👇',{'y':1080,'c':'g','size':54,'o':1.6})),
 (1,('step','BAAT 1',{'c':'c','y':230}),('line','Pehle 3 second|y mein HOOK',{'y':300,'size':70}),('counter',0,{'y':620,'from':0,'to':3,'len':25,'suf':' sec','label':'yahin scroll rukta hai','c':'y','o':0.6,'size':220})),
 (2,('step','BAAT 2',{'c':'c','y':230}),('line','Log|g poori dekhein',{'y':300,'size':74}),('bubble','Watch time ⏱️',{'x':150,'y':680,'w':780,'o':0.8})),
 (3,('step','BAAT 3',{'c':'c','y':230}),('line','Dost ko|y bhejne layak',{'y':300,'size':72}),('share',0,{'y':520,'h':900,'send':1.4})),
 (4,('line','Koi|r guarantee nahi',{'y':300,'size':74}),('strike','"Ye 3 = viral"',{'y':620,'s':1.6,'o':0.5}),('pill','WEIGHT PUBLISH NAHI',{'y':900,'c':'r','size':50,'o':2.2})),
 (5,('line','Checklist? DEMO|y',{'y':300,'size':72}),('comment','DEMO',{'y':640,'o':0.8}),('follow',0,{'y':1190,'o':2.0})),
])
