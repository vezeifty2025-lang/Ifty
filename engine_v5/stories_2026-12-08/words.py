import subprocess,re,json,sys
T={
1:"A smooth golf ball flies only about half as far as a dimpled one. But how? You see, players noticed that old, scuffed balls flew farther than brand-new ones. Dimples help the air flow around the ball, which shrinks the messy wake behind it. Less drag, much more distance.",
2:"Your banana is radioactive, and it's perfectly safe. But how? You see, bananas are rich in potassium, and a tiny part of all potassium is naturally radioactive. One banana gives off about a tenth of a microsievert. You'd need about a hundred bananas to match one day of natural background radiation.",
3:"Almost every pen cap has a tiny hole in the top, and it's not for the ink. So why? You see, kids can swallow caps. A safety standard says a cap must let air through, about eight liters a minute, or be too big to swallow. That tiny hole keeps a child breathing.",
4:"Planes dim the cabin lights for takeoff and landing, and it's not for the mood. So why? You see, if an emergency cuts the power, your eyes need time to adjust to the dark. Dim lights give them a head start, so the exit signs and floor lights are easier to see.",
5:"A penny dropped from a skyscraper can kill you. Or can it? You see, a penny is flat and light, so the air catches it, and it flutters down at only about twenty-five to fifty miles an hour. It would just sting. But a falling ballpoint pen? That one could really hurt.",
6:"If the Sun magically vanished, you wouldn't notice for eight minutes. But why? You see, sunlight takes about eight and a half minutes to reach Earth, and physicists say gravity travels just as fast. So Earth would keep circling an empty spot, under a bright sky."}
KW=re.compile(r'\d|^(million|billion|dollars?|forty|sixty|half|tenth|hundred|eight|twenty|skyscraper|fifty|twenty|thousand|fourteen|four|three|one|nineteen|seventies|sixties|pounds|microsievert|radioactive|eight)\b',re.I)
for n,t in T.items():
    f=f'/home/claude/w/v{n}/voice.mp3'
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-35dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    segs=[];cur=0.0
    for i,s in enumerate(st):
        if s-cur>0.05: segs.append((cur,s))
        cur=en[i] if i<len(en) else dur
    if cur<dur-0.05: segs.append((cur,dur))
    words=t.split(); W=[max(len(w.strip('.,?!')),3)*(2 if re.search(r'\d',w) else 1)+(2 if w[-1] in '.,?!' else 0) for w in words]
    tot=sum(W); L=sum(b-a for a,b in segs)
    def at(x): # speech-time -> real
        for a,b in segs:
            if x<=b-a: return a+x
            x-=b-a
        return segs[-1][1]
    out=[];c=0
    for w,wt in zip(words,W):
        a=at(c/tot*L); c+=wt; b=at(c/tot*L)
        out.append([w,round(a,2),round(b-0.03,2),1 if KW.search(w.strip('.,?!')) else 0,None])
    json.dump({'dur':round(dur,2),'words':out},open(f'/home/claude/w/v{n}/words.json','w'))
    print(n,dur,len(words),'words',len(segs),'segs')
