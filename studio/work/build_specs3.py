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
gen('ai','royal','#B44CFF','AI LABEL','AI video|c bina label?','🤖','LABEL KAISE LAGAYEIN 👇','Aakhir tak|y ruko','🏷️','EK SAHI NIYAM BHI',[
 ('bubble','HELP CENTER','Asli jaisa|c video, AI se bana?','Label lagana hota hai 🏷️','o'),
 ('list','STEP','Option|y on karo',[('Reel banao','🎬'),('Label as made with AI','🏷️')]),
 ('bubble','NAHI LAGAYA?','Instagram khud|y laga sakta hai','Label zaroori ho aur na lage = penalty ⚠️','r'),
 ('check','Zaroori jagah|g par','PENALTY SE BACHO'),
 ('bubble','AI IMAGE','Image par label|c optional','Instagram phir bhi laga sakta hai','b'),
 ('strike','Asli jaisa|y, par asli nahi','"Label ki zaroorat nahi"','LABEL LAGAO'),
 ('app','App mein|c option dhoondo','APP MEIN CHECK KARO')],'AI','AI video wale|c dost ko bhejo')
gen('aipro','ocean','#00B7FF','AI PROFILE','AI avatar|c wala page?','🧑‍💻','NAYA LABEL ✓','Reach pe|y asar?','👤','AAKHIR MEIN KYA KARNA HAI',[
 ('bubble','NAYA NAAM','AI creator →|c AI-generated profile','Naya label, naya naam 🏷️','b'),
 ('check','AI se bana|g INSAAN dikhe','SIRF TABHI LAGEGA'),
 ('strike','Sirf AI tools|c use karte ho?','"Label lagana padega"','NAHI LAGANA'),
 ('list','BINA LABEL','Asar|r ho sakta hai',[('Reach seemit','📉'),('Recommendations band','🚫'),('Account Status mein notice','🔔')]),
 ('bubble','APPEAL','Appeal safal|g to wapas','Recommendations wapas aa jaate hain ✅','g'),
 ('list','KAISE','Profile|y edit mein',[('Profile edit','✏️'),('AI-generated profile','🏷️'),('Sirf AI insaan ho tab','⚠️')]),
 ('check','Label khud lagao|c','REACH NAHI BADALTI')],'PROFILE','AI page wale|c dost ko bhejo')
gen('bio','rose','#FF4D9D','BIO CHECK','Reel nahi,|c bio bhi!','👤','REACH ROK SAKTI HAI','Kaise?|y Suno','🔍','AAKHIR TAK RUKO',[
 ('bubble','CREATOR PAGE','Recommend ka|c standard ooncha','Followers se zyada strict 📏','p'),
 ('list','BAAR BAAR','Ye|r ho to',[('Guidelines todta content','🚫'),('Aisi DP ya bio','👤'),('Account kuch samay recommend se bahar','⏳')]),
 ('list','UDAHARAN','Kya|y bachna hai',[('Hinsa','⚠️'),('Tambaku / vaping','🚭'),('Sexual content','🔞')]),
 ('list','VISIBLY RECYCLED','Reels mein|c ye na ho',[('Doosre app ka watermark','💧'),('Dhundhli / low quality','🌫️')]),
 ('strike','BAN nahi|y, eligibility','"Account ban ho gaya"','ELIGIBILITY SEEMIT HO SAKTI'),
 ('check','Bio aur DP|g jaanch lo','EK BAAR DEKH LO'),
 ('app','Account Status|c kholo','PROFILE → ACCOUNT STATUS')],'BIO','Reach ruki wale|c dost ko bhejo')
gen('credit','sunrise','#FF7A45','ORIGINAL KYA?','Sirf credit|c kaafi nahi','©️','INSTAGRAM KA NIYAM 👇','Sahi tareeka|y aakhir mein','🤝','EK TEST BHI',[
 ('list','ORIGINAL NAHI','Ye|r kaafi nahi',[('Border / Watermark','🖼️'),('Subtitle','💬'),('Caption mein credit','✍️')]),
 ('list','ORIGINAL MATLAB','Apna|g kaam jodo',[('Khud banao','🎬'),('Apna text / graphics','🎨'),('Remix with commentary','🔁')]),
 ('bubble','TEST','Apna kaam|c hata do','Post wahi? To aur mehnat jodo 🧪','o'),
 ('list','SHARE KARNA HO','Ye|y use karo',[('Collab','🤝'),('Remix','🔁'),('Story share / Repost','📲')]),
 ('strike','Ban|r nahi, eligibility','"Credit = original"','NON-FOLLOWERS KO RECOMMEND'),
 ('check','Copyright|c alag cheez','ALAG NIYAM'),
 ('bubble','AAJ KARO','Apni commentary|c jodo','Sirf credit mat lagao ✍️','g')],'CREDIT','Credit wale|c dost ko bhejo')
gen('thirty','gold','#FFB020','30 DIN RULE','Reach ruki?|c 30 din rule','⏱️','RECOMMENDATION WAPAS 👇','Ye niyam|y jaano','🔓','AAKHIR TAK RUKO',[
 ('bubble','CREATOR PAGE','Unoriginal|r content','Non-followers ko recommend nahi ho sakta 🚫','r'),
 ('list','WAPAS KAISE','Original|g posts',[('Zyadatar haal ki posts','📅'),('30 din ke dauran','⏱️'),('Eligibility wapas aa sakti hai','🔓')]),
 ('check','30 din|c ROLLING hain','HAR DIN AAGE KHISAKTE'),
 ('bubble','FOLLOWERS','Followers ko|y dikhna','Is rule se prabhavit nahi 👥','g'),
 ('strike','Zyadatar|y = kitna %?','"70% original chahiye"','NUMBER NAHI BATAYA'),
 ('strike','Reach turant|r wapas?','"30 din = guaranteed reach"','KOI GUARANTEE NAHI'),
 ('list','AGLE 30 DIN','Apna|c kaam rakho',[('Original reels','🎬'),('Hisaab rakho','📊')])],'RULE','Reach gire dost|c ko bhejo')
gen('remix','emerald','#00C98D','REMIX + TEMPLATES','Doosre ki reel|c se nayi reel','🔁','BINA SHURU SE EDIT 🎬','2 tareeke,|y 1 saavdhani','⚠️','AAKHIR MEIN SAAVDHANI',[
 ('list','TEMPLATES','Pehla|c tareeka',[('Reels tab → camera','📷'),('Templates chuno','🎞️'),('Apni clips daalo','✅')]),
 ('bubble','FORMAT','3+ segments|y wali reel','Format copy, audio saath aata hai 🎵','b'),
 ('list','REMIX','Doosra|c tareeka',[('Green screen · Split','🟩'),('Reaction · PiP','📺'),('Add your clip','➕')]),
 ('bubble','SAAVDHANI','Sirf Remix|r button kaafi nahi','Apna kaafi kaam jodna zaroori ✍️','r'),
 ('strike','Views ki|r guarantee','"Remix = viral"','KOI GUARANTEE NAHI'),
 ('app','Options|c alag ho sakte','APP MEIN CHECK KARO'),
 ('list','AAJ KARO','Ek|g Template kholo',[('Template kholo','🎞️'),('Apni clips daalo','🎬'),('Post karke dekho','🚀')])],'REMIX','Trend wale|c dost ko bhejo')
