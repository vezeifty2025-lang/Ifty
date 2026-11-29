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

# ---------- 1 LENGTH ----------
mk('len','midnight','#FF4D4D','REEL LENGTH',[
 (0,('line','Reel 15s|c ya 90s|y ?',{'y':300,'size':84}),('emoji','🤔',{'x':420,'y':640,'size':240,'o':0.5}),('pill','15 SEC ⚡',{'y':1000,'c':'c','size':60,'o':1.0}),('pill','90 SEC 🎬',{'y':1160,'c':'y','size':60,'o':1.6})),
 (1,('line','Instagram|o ne khud bataya',{'y':320}),('spot','🎯',{'y':760,'o':0.3}),('pill','AAKHIR TAK RUKO 👇',{'y':1400,'c':'r','o':1.2})),
 (2,('step','FACT',{'c':'y','y':230}),('line','Ab 3_second se 3_MINUTE|c',{'y':300,'size':66}),('counter',0,{'y':620,'from':3,'to':180,'len':60,'suf':' sec','label':'Reel ki max length (guide ke hisaab se)','c':'c','o':1.2,'size':200}),('pill','APP MEIN CHECK KARO ✓',{'y':1230,'c':'b','size':46,'o':4.0})),
 (3,('step','INSTAGRAM GUIDE',{'c':'o','y':230}),('line','Length = kaam|y',{'y':300,'size':70}),('list',[(3,0.3,'3-15 sec · Quick/Trend','⚡'),(4,0.1,'15-60 sec · Tips','📚'),(5,0.1,'60s-3 min · Story','🎬')],{'y':520,'o':0.3})),
 (6,('line','Recommend hone ko:',{'y':300,'size':66}),('counter',0,{'y':560,'from':0,'to':3,'len':25,'pre':'≤ ','suf':' MIN','label':'ya usse kam','c':'g','o':0.8,'size':230}),('check',0,{'x':880,'y':620,'o':1.8})),
 (7,('line','Best length? Guarantee|r nahi',{'y':300,'size':70}),('strike','"Ye length = viral"',{'y':620,'s':1.8,'o':0.6}),('pill','KOI GUARANTEE NAHI',{'y':900,'c':'r','o':2.4,'size':56})),
 (8,('line','Rule: baat|c jitni lambi,_reel utni',{'y':300,'size':66}),('bubble','Faltu kheenchna nahi ❌',{'x':150,'y':700,'w':780,'o':1.6}),('bubble','Baat poori, reel poori ✅',{'x':150,'y':960,'w':780,'me':True,'o':3.0})),
 (9,('step','AAJ KARO',{'c':'c','y':230}),('line','Last 3 reels ki length|c',{'y':300,'size':62}),('list',[(9,1.0,'Length dekho','📏'),(9,2.2,'Insights kholo','📊'),(9,3.6,'Compare karo','✅')],{'y':560})),
 (10,('line','Checklist? LENGTH|y',{'y':300}),('comment','LENGTH',{'y':640,'o':1.5}),('follow',0,{'y':1190,'o':3.0})),
 (11,('line','Reel banane wale dost|c ko bhejo',{'y':300,'size':66}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
# ---------- 2 NICHE ----------
mk('niche','aurora','#00C2A8','YOUR ALGORITHM',[
 (0,('line','Ab VIEWER|c decide karta hai',{'y':300,'size':72}),('emoji','🎛️',{'x':380,'y':660,'size':260,'o':0.5}),('pill','KYA DIKHNA HAI? 👀',{'y':1100,'c':'p','o':1.4})),
 (1,('line','Tumhara NICHE|y kahan aata hai?',{'y':300,'size':68}),('spot','🧩',{'y':760,'o':0.4}),('pill','AAKHIR MEIN BATAUNGA',{'y':1400,'c':'r','size':48,'o':1.5})),
 (2,('step','NAYA CONTROL',{'c':'c','y':230}),('line','Your Algorithm|c',{'y':300,'size':84}),('list',[(2,0.8,'Reels mein control','🎛️'),(2,2.2,'Viewer ke topics','🏷️')],{'y':620})),
 (3,('line','Topics bante hain|y activity se',{'y':300,'size':64}),('bubble','Viewer ne dekhi: study tips 📚',{'x':150,'y':640,'w':780,'o':0.6}),('bubble','Topic list mein add ho gaya ✓',{'x':150,'y':900,'w':780,'me':True,'o':2.0})),
 (4,('line','Zyada|g ya kam|r ya naya add',{'y':300,'size':66}),('list',[(4,0.8,'Topic zyada','➕'),(4,2.2,'Topic kam','➖'),(4,3.6,'Apna topic type','⌨️')],{'y':560})),
 (5,('line','Pehle US|o mein aaya',{'y':300,'size':70}),('pill','INDIA: APP MEIN CHECK KARO',{'y':760,'c':'b','size':46,'o':1.6}),('emoji','📱',{'x':420,'y':1000,'size':220,'o':2.4})),
 (6,('line','Reach ka promise|r nahi',{'y':300,'size':72}),('strike','"Niche = guaranteed views"',{'y':620,'s':2.2,'o':0.6}),('pill','KOI GUARANTEE NAHI',{'y':900,'c':'r','o':3.0,'size':56})),
 (7,('step','PRACTICAL BAAT',{'c':'g','y':230}),('line','Ek CLEAR NICHE|c, baar baar',{'y':300,'size':68}),('counter',0,{'y':620,'from':0,'to':10,'len':45,'suf':' reels','label':'ek hi topic family mein','c':'c','o':1.0,'size':190})),
 (8,('line','Taaki reel FIT|y ho sake',{'y':300,'size':68}),('check',0,{'x':880,'y':700,'o':1.6}),('pill','INTEREST TOPIC ✓',{'y':900,'c':'g','o':1.0})),
 (9,('step','TEST',{'c':'y','y':230}),('line','Niche = 1 line|c',{'y':300,'size':74}),('bubble','"Main ____ ke liye ____ sikhata hoon"',{'x':110,'y':700,'w':860,'me':True,'o':1.2}),('pill','LINE NAHI BANI? NICHE CLEAR NAHI',{'y':1060,'c':'r','size':42,'o':3.0})),
 (10,('line','Niche checklist? NICHE|y',{'y':300,'size':66}),('comment','NICHE',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (11,('line','Creator dost|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.0})),
])
# ---------- 3 TEXT ----------
mk('text','cyber','#FF2BD6','TEXT vs CAPTION',[
 (0,('line','Subtitle kaafi|r nahi hai',{'y':300,'size':72}),('emoji','📝',{'x':420,'y':640,'size':240,'o':0.5}),('pill','EK FARAK JAANO',{'y':1060,'c':'y','o':1.8})),
 (1,('line','Hook scroll|c rokega',{'y':320,'size':74}),('spot','🛑',{'y':760,'o':0.4}),('pill','AAKHIR MEIN DIKHAUNGA',{'y':1400,'c':'r','size':48,'o':1.8})),
 (2,('step','INSTAGRAM KE HISAAB SE',{'c':'c','y':230}),('line','Dono alag kaam|y',{'y':300,'size':72}),('list',[(2,1.4,'Text overlay','🔤'),(2,3.0,'Captions','💬')],{'y':620})),
 (3,('step','TEXT OVERLAY',{'c':'y','y':230}),('line','Key moments|y highlight',{'y':300,'size':72}),('bubble','3 seconds mein hook 🔥',{'x':150,'y':680,'w':780,'o':1.0}),('pill','TU CHUNTA HAI KAHAN LAGANA',{'y':1000,'c':'o','size':44,'o':2.8})),
 (4,('step','CAPTIONS',{'c':'c','y':230}),('line','Poori baat|c likhi hui',{'y':300,'size':72}),('bubble','Sab samajh sakein ♿',{'x':150,'y':680,'w':780,'o':1.4}),('pill','ACCESSIBILITY ✓',{'y':1000,'c':'g','o':3.0})),
 (5,('line','Overlay = HOOK|y',{'y':300,'size':76}),('strike','"Aaj ka topic hai..."',{'y':620,'s':1.5,'o':0.4}),('bubble','3 galtiyan jo reach rokti hain 😳',{'x':110,'y':860,'w':860,'me':True,'o':2.0})),
 (6,('line','Screen mat dhako|r',{'y':300,'size':72}),('pill','VIDEO DIKHNA CHAHIYE',{'y':700,'c':'r','size':56,'o':1.0}),('check',0,{'x':880,'y':1000,'bad':True,'o':2.2})),
 (7,('line','Hook: pehle|c 3 second',{'y':300,'size':76}),('counter',0,{'y':620,'from':0,'to':3,'len':30,'suf':' sec','label':'yahin scroll rukta hai','c':'y','o':0.6,'size':230})),
 (8,('step','AAJ KARO',{'c':'g','y':230}),('line','Payoff ka vaada|c likho',{'y':300,'size':68}),('list',[(8,1.4,'3 sec ka overlay','✍️'),(8,3.0,'Payoff ka vaada','🎯'),(8,4.6,'Reel mein lagao','✅')],{'y':560})),
 (9,('line','Hook ideas? TEXT|y',{'y':300,'size':70}),('comment','TEXT',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Editor dost|c ko bhejo',{'y':300,'size':74}),('share',0,{'y':520,'h':1000,'send':1.0})),
])
# ---------- 4 SMALL ----------
mk('small','sunset','#FF7A45','CHHOTA ACCOUNT',[
 (0,('line','Followers kam|r hain?',{'y':300,'size':80}),('counter',0,{'y':640,'from':0,'to':120,'len':40,'suf':' followers','label':'to kya reach nahi milegi? 🤔','c':'o','o':0.5,'size':150})),
 (1,('line','Instagram ne kuch|y aur kaha',{'y':320,'size':72}),('spot','👀',{'y':760,'o':0.4}),('pill','AAKHIR MEIN PRACTICAL RULE',{'y':1400,'c':'g','size':46,'o':1.8})),
 (2,('step','CREATORS PAGE',{'c':'y','y':230}),('line','ORIGINAL content|c lagatar',{'y':300,'size':68}),('list',[(2,1.2,'Original content','✍️'),(2,3.4,'Consistently post','📅'),(2,6.0,'Grow ke tareeke','📈')],{'y':580})),
 (3,('line','Har size|y ko mauka mil sakta hai',{'y':300,'size':64}),('bubble','Naye audience tak pahunch 🌍',{'x':150,'y':680,'w':780,'o':1.0}),('pill','"MIL SAKTA HAI"',{'y':980,'c':'o','size':56,'o':3.0})),
 (4,('line','Guarantee|r phir bhi nahi',{'y':300,'size':74}),('strike','"1 reel = 1M views"',{'y':620,'s':2.0,'o':0.5}),('pill','KOI GUARANTEE NAHI DE SAKTA',{'y':900,'c':'r','size':44,'o':3.0})),
 (5,('line','Account PUBLIC|c rakho',{'y':300,'size':72}),('pill','RECOMMENDATION KE LIYE',{'y':640,'c':'b','size':50,'o':1.0}),('check',0,{'x':880,'y':880,'o':1.8})),
 (6,('step','MERA RULE',{'c':'g','y':230}),('line','Original + Schedule|c',{'y':300,'size':70}),('counter',0,{'y':620,'from':0,'to':30,'len':40,'suf':' din','label':'kam se kam ek mahina','c':'g','o':1.6,'size':220})),
 (7,('line','Hafte mein 3 reels|y',{'y':300,'size':72}),('list',[(7,1.0,'Mon · Reel 1','1️⃣'),(7,2.2,'Wed · Reel 2','2️⃣'),(7,3.4,'Sat · Reel 3','3️⃣')],{'y':560})),
 (8,('line','Schedule template? SMALL|y',{'y':300,'size':62}),('comment','SMALL',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (9,('line','Chhote account|c wale dost ko bhejo',{'y':300,'size':66}),('share',0,{'y':520,'h':1000,'send':1.2})),
])
# ---------- 5 PHOTO ----------
mk('photo','glass','#6D5BFF','PHOTO REELS',[
 (0,('line','Video nahi banana?|y',{'y':300,'size':72}),('emoji','📸',{'x':420,'y':640,'size':240,'o':0.5}),('pill','PHOTO SE BHI REELS TAB 👀',{'y':1060,'c':'c','size':46,'o':2.2})),
 (1,('line','Kaise? 10 second|c mein',{'y':320,'size':74}),('spot','⏱️',{'y':760,'o':0.4})),
 (2,('step','INSTAGRAM KE HISAAB SE',{'c':'c','y':230}),('line','Photo + AUDIO|y',{'y':300,'size':80}),('bubble','Carousel + audio = Reels tab mein dikh sakta hai 🎧',{'x':110,'y':660,'w':860,'o':1.4})),
 (3,('line','Reach ho SAKTI|y hai',{'y':300,'size':74}),('pill','PAKKA NAHI ⚠️',{'y':700,'c':'r','size':60,'o':1.6}),('emoji','🌍',{'x':420,'y':960,'size':220,'o':0.6})),
 (4,('step','STEP 1',{'c':'c','y':230}),('line','Photos|y / carousel chuno',{'y':300,'size':72}),('emoji','🖼️',{'x':400,'y':700,'size':260,'o':0.6})),
 (5,('step','STEP 2',{'c':'c','y':230}),('line','AUDIO|y add karo',{'y':300,'size':76}),('emoji','🎵',{'x':400,'y':700,'size':260,'o':0.4})),
 (6,('step','STEP 3',{'c':'c','y':230}),('line','Post karo, Insights|y dekho',{'y':300,'size':66}),('emoji','📊',{'x':400,'y':700,'size':260,'o':0.6})),
 (7,('step','ZAROORI',{'c':'r','y':230}),('line','Photos ORIGINAL|c hon',{'y':300,'size':72}),('strike','Doosron ki photo / screenshot',{'y':620,'s':3.0,'o':1.0,'size':44}),('check',0,{'x':880,'y':880,'bad':True,'o':5.0})),
 (8,('line','Aaj ek carousel|c pe audio',{'y':300,'size':68}),('list',[(8,1.0,'Audio lagao','🎧'),(8,2.4,'Post karo','🚀'),(8,3.4,'Compare karo','📊')],{'y':560})),
 (9,('line','Ideas? PHOTO|y',{'y':300,'size':74}),('comment','PHOTO',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Photographer dost|c ko bhejo',{'y':300,'size':68}),('share',0,{'y':520,'h':1000,'send':1.0})),
])
# ---------- 6 AUDIO ----------
mk('audio','midnight','#B983FF','AUDIO LAYERING',[
 (0,('line','1 reel mein 2 AUDIO|p',{'y':300,'size':74}),('emoji','🎧',{'x':410,'y':640,'size':260,'o':0.5}),('pill','CREDIT TUMHE MILEGA ✓',{'y':1100,'c':'g','o':2.0})),
 (1,('line','Ek galat soch|r',{'y':320,'size':76}),('spot','🤥',{'y':760,'o':0.4}),('pill','AAKHIR MEIN TODTA HOON',{'y':1400,'c':'r','size':48,'o':1.4})),
 (2,('step','FEATURE',{'c':'p','y':230}),('line','AUDIO LAYERING|p',{'y':300,'size':76}),('list',[(2,1.2,'Audio track 1 · voice','🎙️'),(2,3.4,'Audio track 2 · music','🎵'),(2,5.0,'Mix = tumhara','🎚️')],{'y':560})),
 (3,('line','Mix tumhare naam|y se',{'y':300,'size':72}),('bubble','@beyond.ifty ka original mix',{'x':150,'y':680,'w':780,'o':0.8}),('check',0,{'x':880,'y':880,'o':1.8})),
 (4,('line','Doosre save|c + REMIX|c',{'y':300,'size':70}),('list',[(4,0.8,'Save','🔖'),(4,1.8,'Remix','🔁')],{'y':580})),
 (5,('line','App version|o pe depend',{'y':300,'size':72}),('pill','REELS EDITOR MEIN CHECK KARO',{'y':700,'c':'b','size':44,'o':1.2}),('emoji','📱',{'x':420,'y':960,'size':220,'o':2.2})),
 (6,('line','Trending audio =|r viral?',{'y':300,'size':72}),('strike','"Trending audio = viral"',{'y':620,'s':2.6,'o':0.8}),('pill','KOI WEIGHT PUBLISH NAHI',{'y':900,'c':'r','size':50,'o':3.6})),
 (7,('line','Audio wo lagao|c jo baat support kare',{'y':300,'size':64}),('check',0,{'x':880,'y':720,'o':1.8}),('pill','BAAT PEHLE, AUDIO BAAD MEIN',{'y':900,'c':'g','size':46,'o':2.4})),
 (8,('line','AWAAZ clear|y, music dheema',{'y':300,'size':68}),('list',[(8,0.8,'Voice: clear','🎙️'),(8,1.8,'Music: dheema','🔉')],{'y':580})),
 (9,('line','Audio checklist? AUDIO|y',{'y':300,'size':64}),('comment','AUDIO',{'y':640,'o':1.0}),('follow',0,{'y':1190,'o':2.4})),
 (10,('line','Editor dost|c ko bhejo',{'y':300,'size':72}),('share',0,{'y':520,'h':1000,'send':1.0})),
])
