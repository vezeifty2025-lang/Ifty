import json
segs=json.load(open('segs.json'))
S=[
"Das minute... Sirf das minute mein, *Aarav ki poori !salary !khatam ho gayi. Aur end tak dekhna... main bataunga asli !galti kya thi.",
"*Aarav. *23 saal. Chhota shehar, bade *sapne. Mahine ki salary... *₹25,000.",
"Raat ke *11:45, ek *Telegram group mein message aaya... \"Gold kal *pakka upar jaayega! *Full *lot lagao!\"",
"Aarav ne socha... bas *ek *trade. Nayi *bike... Maa ke liye naya *phone... zindagi *badal jaayegi.",
"Usne poore *₹25,000 laga diye. Na !stop !loss... na koi !plan.",
"Pehle paanch minute... *plus *₹3,000! Dil zor zor se *dhadakne laga.",
"Phir... ek !news aayi. Aur chart... neeche !girne laga.",
"Minus !₹5,000... Minus !₹12,000... Wapas aayega... wapas aayega na?",
"Minus !₹25,000. Account... !zero.",
"Galti market ki nahi thi. Galti thi... ek hi trade mein *poora *paisa, bina !stop !loss ke.",
"Rule number *1: ek trade mein account ka sirf *1-2% risk lo. Usse zyada, *kabhi *nahi.",
"Par asli !musibat ab shuru hui... Ghar ka !kiraya. Maa ki !dawai. Sab isi salary se aana tha.",
"Aarav ab kya *karega? *Part *2 mein."]
out=[]
for i,txt in enumerate(S):
    ss=[s for s in segs if s[2]==i]
    toks=txt.split()
    words=[];
    for tk in toks:
        k=0
        if tk.startswith('*'):k=1;tk=tk[1:]
        elif tk.startswith('!'):k='r';tk=tk[1:]
        words.append((tk,k))
    L=[len(w)+1.5 for w,_ in words];tot=sum(L)
    sp=sum(e-s for s,e,_ in ss)
    def at(f):  # f in speech-seconds -> real time
        for s,e,_ in ss:
            if f<=e-s: return s+f
            f-=e-s
        return ss[-1][1]
    acc=0
    for (w,k),l in zip(words,L):
        a=at(acc/tot*sp);acc+=l;b=at(acc/tot*sp)
        out.append({'w':w.upper(),'s':round(a,3),'e':round(b-0.02,3),'k':k,'sec':i})
json.dump(out,open('words.json','w'),ensure_ascii=False)
secs=[[round(min(s for s,_,x in segs if x==i),2),round(max(e for _,e,x in segs if x==i),2)] for i in range(13)]
json.dump(secs,open('secs.json','w'));print(secs,len(out))
