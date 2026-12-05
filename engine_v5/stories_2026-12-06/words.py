import subprocess,re,json,sys
T={
1:"One man's blood is credited with helping protect up to 2.4 million babies. But how? You see, as a teenager, strangers' blood saved him in surgery. Later, doctors found his blood carried a rare antibody. So he donated 1,173 times, for over sixty years. One thank-you, millions of babies.",
2:"He hiccupped for 68 years straight. So why? You see, in 1922, farmer Charles Osborne fell while lifting a hog. Doctors guessed a tiny blood vessel in his brain had burst. Twenty to forty hiccups a minute, over 400 million in total. Then, one morning in 1990, they just stopped.",
3:"Guards saw three sleeping prisoners, but nobody was in those beds. But how? You see, in 1962 at Alcatraz, the men made fake heads from soap, paper and real hair. Then they slipped out through the vents, with a raft made of over fifty raincoats. Where did they end up? Nobody has ever proved it.",
4:"He tried to rob a bank for exactly $1, then sat down and waited for the police. So why? You see, in 2011, James Verone had no job and no health insurance. He hoped jail would mean a doctor. About a year later, he walked out. Please don't copy this. Doctors are there for everyone.",
5:"One olive, taken off each salad, supposedly saved an airline $40,000 a year. But how? You see, in the 1980s, American Airlines boss Robert Crandall reportedly noticed most passengers weren't eating it. Millions of salads, one olive each, it adds up. And reportedly, nobody even noticed.",
6:"In 1814, a wave of beer rolled through London. But how? You see, at a brewery, one iron hoop slipped off a vat of over 3,000 barrels. Hundreds of thousands of gallons flooded the streets. Sadly, people died, and a court called it an accident. Giant wooden vats faded away."}
KW=re.compile(r'\d|^(million|billion|dollar|forty|sixty|fifty|twenty|three|one)\b',re.I)
for n,t in T.items():
    f=f'v{n}/voice.mp3'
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
    json.dump({'dur':round(dur,2),'words':out},open(f'v{n}/words.json','w'))
    print(n,dur,len(words),'words',len(segs),'segs')
