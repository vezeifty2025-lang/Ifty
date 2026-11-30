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

mk('dub','ocean','#00C2A8','META AI DUB',[
 (0,('line','Ek reel,|c do bhasha|y',{'y':300,'size':78}),('emoji','🌐',{'x':400,'y':640,'size':250,'o':0.5}),('pill','HINDI BOLO 🎙️',{'y':1060,'c':'c','o':2.0})),
 (1,('line','Aakhir tak|y ruko',{'y':320,'size':76}),('spot','🎧',{'y':760,'o':0.4}),('pill','EK ZAROORI BAAT 👇',{'y':1400,'c':'r','size':48,'o':1.4})),
 (2,('step','META AI',{'c':'c','y':230}),('line','Reels Translation|c',{'y':300,'size':74}),('bubble','Doosri bhasha mein DUB 🎙️',{'x':150,'y':680,'w':780,'o':1.4})),
 (3,('line','Awaaz ka|y tone same',{'y':300,'size':72}),('list',[(3,0.8,'Tumhari reel','🎬'),(3,2.4,'Meta AI dub','🤖'),(3,4.0,'Naya audience','🌍')],{'y':560})),
 (4,('step','LANGUAGES',{'c':'g','y':230}),('line','Kaun si|c bhasha?',{'y':300,'size':74}),('list',[(4,0.8,'Hindi · English','🗣️'),(4,3.2,'Spanish · Portuguese','🌎'),(4,5.2,'Bengali · Tamil · Telugu','🇮🇳')],{'y':540})),
 (5,('pill','TRANSLATED WITH META AI',{'y':330,'c':'b','size':44,'o':0.4}),('bubble','Viewer band bhi kar sakta hai ❌',{'x':110,'y':640,'w':860,'o':1.6}),('check',0,{'x':880,'y':920,'o':3.0})),
 (6,('line','Har jagah|r same nahi',{'y':300,'size':72}),('pill','APP MEIN CHECK KARO',{'y':700,'c':'b','size':50,'o':1.2}),('emoji','📱',{'x':420,'y':960,'size':220,'o':2.4})),
 (7,('line','Views ki|r guarantee nahi',{'y':300,'size':70}),('strike','"Dub = viral"',{'y':620,'s':1.6,'o':0.4}),('pill','SIRF EK MAUKA',{'y':900,'c':'g','o':2.8,'size':56})),
 (8,('step','AAJ KARO',{'c':'c','y':230}),('line','Option|y dhoondo',{'y':300,'size':74}),('list',[(8,1.0,'Reel upload karo','⬆️'),(8,2.6,'Translation option dekho','🔍'),(8,4.2,'App mein hai ya nahi','✅')],{'y':560})),
 (9,('line','Checklist? DUB|y',{'y':300,'size':74}),('comment','DUB',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Creator dost|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
mk('edits','sunrise','#FF7A45','EDITS APP',[
 (0,('line','Edit karo|c bina watermark|y',{'y':300,'size':72}),('emoji','🎬',{'x':420,'y':640,'size':250,'o':0.5}),('pill','AUR BINA PAISE 💸',{'y':1060,'c':'g','o':2.2})),
 (1,('line','Instagram ka|o apna app',{'y':320,'size':72}),('spot','📲',{'y':760,'o':0.4}),('pill','AAKHIR MEIN EK DHYAN',{'y':1400,'c':'r','size':48,'o':1.4})),
 (2,('step','NAAM',{'c':'o','y':230}),('line','EDITS|y',{'y':300,'size':110}),('pill','APRIL 2025 · LAUNCH',{'y':700,'c':'b','size':50,'o':1.6})),
 (3,('line','FREE|g iPhone + Android',{'y':300,'size':68}),('list',[(3,0.8,'App Store','🍎'),(3,2.2,'Google Play','🤖'),(3,3.4,'Instagram se sign in','🔑')],{'y':560})),
 (4,('step','FEATURES',{'c':'c','y':230}),('line','Export bina|c watermark',{'y':300,'size':72}),('list',[(4,1.2,'Watermark-free export','✅'),(4,2.8,'Frame ki timeline','🎞️'),(4,4.2,'Cutouts','✂️')],{'y':560})),
 (5,('line','Trending audio|y + Insights',{'y':300,'size':66}),('list',[(5,0.6,'Trending audio feed','🎵'),(5,2.0,'Reel insights','📊')],{'y':560})),
 (6,('line','Dhyan rakho|r',{'y':300,'size':76}),('bubble','Kuch features baad mein aane the ⏳',{'x':110,'y':660,'w':860,'o':0.8}),('pill','JO APP MEIN NA DIKHE, MAT GINO',{'y':960,'c':'r','size':40,'o':3.6})),
 (7,('line','Views ki|r guarantee nahi',{'y':300,'size':70}),('strike','"Edits = viral"',{'y':620,'s':1.6,'o':0.4}),('pill','BAS EK FREE TOOL',{'y':900,'c':'g','o':2.8,'size':56})),
 (8,('step','AAJ KARO',{'c':'g','y':230}),('line','Agli reel Edits|c mein',{'y':300,'size':70}),('list',[(8,1.0,'App download','⬇️'),(8,2.4,'Edit karo','✂️'),(8,3.6,'Export karo','🚀')],{'y':560})),
 (9,('line','Guide? EDITS|y',{'y':300,'size':74}),('comment','EDITS',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Editor dost|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
mk('font','royal','#FF2BD6','HINDI FONTS',[
 (0,('line','Hindi text|c sundar nahi?',{'y':300,'size':72}),('emoji','🔤',{'x':420,'y':640,'size':250,'o':0.5}),('pill','AB HAL HAI ✓',{'y':1060,'c':'g','o':2.0})),
 (1,('line','Teen step|y mein',{'y':320,'size':76}),('spot','3️⃣',{'y':760,'o':0.4}),('pill','AAKHIR TAK RUKO',{'y':1400,'c':'r','size':48,'o':1.0})),
 (2,('step','NOV 2025',{'c':'c','y':230}),('line','Edits mein|c Devanagari fonts',{'y':300,'size':66}),('pill','ANDROID PAR ROLLOUT',{'y':760,'c':'o','size':50,'o':2.4})),
 (3,('pill','DIKHNE MEIN WAQT LAG SAKTA',{'y':420,'c':'o','size':44,'o':0.5}),('bubble','App update karte raho 🔄',{'x':150,'y':700,'w':780,'o':1.6})),
 (4,('step','STEP 1',{'c':'c','y':230}),('line','Text|y par tap karo',{'y':300,'size':72}),('emoji','✍️',{'x':400,'y':700,'size':260,'o':0.6})),
 (5,('step','STEP 2',{'c':'c','y':230}),('line','Aa|y icon kholo',{'y':300,'size':76}),('emoji','🔠',{'x':400,'y':700,'size':260,'o':0.4})),
 (6,('step','STEP 3',{'c':'c','y':230}),('line','Fonts|y kaise dikhenge',{'y':300,'size':68}),('list',[(6,1.0,'Phone Devanagari? Auto','✅'),(6,4.6,'Warna All fonts kheencho','👇'),(6,7.4,'Language se filter','🔎')],{'y':560})),
 (7,('line','Screen mat|r dhako',{'y':300,'size':72}),('pill','VIDEO DIKHNA CHAHIYE',{'y':700,'c':'r','size':56,'o':1.0}),('check',0,{'x':880,'y':1000,'bad':True,'o':2.2})),
 (8,('step','AAJ KARO',{'c':'g','y':230}),('line','Hook text|c Hindi font mein',{'y':300,'size':66}),('bubble','3 galtiyan jo reach rokti hain 😳',{'x':110,'y':700,'w':860,'me':True,'o':1.4})),
 (9,('line','Font list? FONT|y',{'y':300,'size':72}),('comment','FONT',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Hindi creator|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
mk('repost','rose','#4DA3FF','OFFICIAL REPOST',[
 (0,('line','Download|r karke repost?',{'y':300,'size':72}),('emoji','⬇️',{'x':420,'y':640,'size':250,'o':0.5}),('pill','SAHI TAREEKA 👇',{'y':1060,'c':'g','o':2.0})),
 (1,('line','Credit|y ke saath',{'y':320,'size':78}),('spot','🤝',{'y':760,'o':0.4}),('pill','AAKHIR MEIN SAAVDHANI',{'y':1400,'c':'r','size':46,'o':1.4})),
 (2,('step','AUG 2025',{'c':'c','y':230}),('line','Instagram|c REPOST button',{'y':300,'size':70}),('emoji','🔁',{'x':400,'y':700,'size':260,'o':1.6})),
 (3,('line','PUBLIC|y reels + posts',{'y':300,'size':72}),('check',0,{'x':880,'y':620,'o':1.0}),('pill','REPOST KAR SAKTE HO',{'y':860,'c':'g','o':1.4,'size':52})),
 (4,('line','Dikhta|c kahan?',{'y':300,'size':76}),('list',[(4,0.8,'Followers ki feed','📰'),(4,2.6,'Doston ki feed','👥'),(4,4.2,'Profile ka alag tab','👤')],{'y':560})),
 (5,('line','Credit|y original ko',{'y':300,'size':72}),('bubble','Thought bubble se note 💭',{'x':150,'y':660,'w':780,'o':1.4}),('pill','CREDIT ✓',{'y':960,'c':'g','o':3.2})),
 (6,('line','Naye log tak|c pahunch SAKTI',{'y':300,'size':64}),('pill','GUARANTEE NAHI',{'y':760,'c':'r','size':56,'o':2.4})),
 (7,('step','SAAVDHANI',{'c':'r','y':230}),('line','ORIGINAL|y mat chhodo',{'y':300,'size':72}),('strike','"Sirf repost se grow"',{'y':620,'s':2.0,'o':0.6})),
 (8,('step','AAJ KARO',{'c':'g','y':230}),('line','Ek achhi reel|c repost karo',{'y':300,'size':66}),('bubble','Mujhe ye kyun pasand aayi...',{'x':110,'y':700,'w':860,'me':True,'o':1.4})),
 (9,('line','Checklist? REPOST|y',{'y':300,'size':68}),('comment','REPOST',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Us dost|c ko bhejo',{'y':300,'size':74}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
mk('friends','emerald','#B983FF','FRIENDS TAB',[
 (0,('line','Dost kya|c dekh rahe?',{'y':300,'size':76}),('emoji','👀',{'x':420,'y':640,'size':250,'o':0.5}),('pill','REELS KA NAYA TAB',{'y':1060,'c':'p','o':2.0})),
 (1,('line','Creator ke liye|y matlab?',{'y':320,'size':72}),('spot','🎯',{'y':760,'o':0.4}),('pill','AAKHIR MEIN BATAUNGA',{'y':1400,'c':'r','size':46,'o':1.2})),
 (2,('step','META KE HISAAB SE',{'c':'c','y':230}),('line','Reels mein|c FRIENDS tab',{'y':300,'size':72}),('emoji','👥',{'x':400,'y':700,'size':260,'o':1.4})),
 (3,('line','Dosto ne|y interact kiya',{'y':300,'size':70}),('bubble','Public content jo dost dekhe 💬',{'x':110,'y':660,'w':860,'o':1.4})),
 (4,('line','Blend|c ke sujhav',{'y':300,'size':76}),('list',[(4,1.0,'Blend shuru kiya','🤝'),(4,3.0,'Unke recommendations','✨')],{'y':560})),
 (5,('step','PRIVACY',{'c':'g','y':230}),('line','Apni activity|g chhipao',{'y':300,'size':70}),('list',[(5,1.2,'Likes hide','🙈'),(5,3.2,'Comments hide','💬'),(5,5.0,'Activity mute','🔇')],{'y':560})),
 (6,('line','Har desh mein|r same nahi',{'y':300,'size':68}),('pill','APP MEIN CHECK KARO',{'y':700,'c':'b','size':50,'o':1.0}),('emoji','📱',{'x':420,'y':960,'size':220,'o':2.0})),
 (7,('line','Creator ke liye:|c',{'y':300,'size':72}),('pill','DIKH SAKTI HAI',{'y':640,'c':'g','size':58,'o':1.2}),('strike','"Pakka dikhegi"',{'y':900,'s':3.0,'o':2.2})),
 (8,('line','Bhejne layak|y reel banao',{'y':300,'size':68}),('bubble','Dost ko bhejne layak 📩',{'x':150,'y':680,'w':780,'me':True,'o':1.2})),
 (9,('line','Guide? FRIENDS|y',{'y':300,'size':72}),('comment','FRIENDS',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Reels wale dost|c ko bhejo',{'y':300,'size':68}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
mk('sched','gold','#6D5BFF','SCHEDULE',[
 (0,('line','Schedule karne se|r reach kam?',{'y':300,'size':66}),('emoji','🗓️',{'x':420,'y':660,'size':250,'o':0.5}),('pill','JAWAB SUNO 👇',{'y':1080,'c':'c','o':2.4})),
 (1,('line','Pura jawab|y aakhir mein',{'y':320,'size':72}),('spot','⏳',{'y':760,'o':0.4}),('pill','EK SAAVDHANI BHI',{'y':1400,'c':'r','size':48,'o':1.2})),
 (2,('step','MOSSERI (REPORTS KE HISAAB SE)',{'c':'c','y':230}),('line','Scheduled vs normal|c',{'y':300,'size':66}),('pill','REACH MEIN FARAK NAHI',{'y':760,'c':'g','size':50,'o':3.6})),
 (3,('line','Schedule se reach|y ghatti nahi',{'y':300,'size':66}),('check',0,{'x':880,'y':700,'o':1.0})),
 (4,('line','Ek saath|c kai reels',{'y':300,'size':74}),('list',[(4,0.8,'Ek din banao','🎬'),(4,2.0,'Pehle se schedule','🗓️')],{'y':560})),
 (5,('line','BATCH|y tareeka',{'y':300,'size':80}),('list',[(5,1.0,'1 din banao','🎬'),(5,2.8,'Poora hafta nishchint','😌')],{'y':560})),
 (6,('line','Views nahi|r badhte',{'y':300,'size':74}),('strike','"Schedule = zyada views"',{'y':620,'s':2.2,'o':0.6}),('pill','BAS TIME BACHTA HAI',{'y':900,'c':'g','size':54,'o':3.2})),
 (7,('line','Option app|c version par',{'y':300,'size':70}),('pill','APP MEIN CHECK KARO',{'y':700,'c':'b','size':50,'o':1.0}),('emoji','📱',{'x':420,'y':960,'size':220,'o':2.0})),
 (8,('step','AAJ KARO',{'c':'g','y':230}),('line','Teen reels, ek din|c',{'y':300,'size':70}),('list',[(8,1.0,'Reel 1','1️⃣'),(8,2.0,'Reel 2','2️⃣'),(8,3.0,'Reel 3','3️⃣')],{'y':560})),
 (9,('line','Planner? SCHEDULE|y',{'y':300,'size':66}),('comment','SCHEDULE',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Busy creator|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
