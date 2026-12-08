import subprocess,re,json
T={
1:"Cats usually land on their feet, even when dropped upside down. But how? You see, a cat's flexible spine lets it twist the front and back halves in opposite directions, guided by its inner ear. It needs about a foot or two to pull it off. And falls can still hurt.",
2:"Stop signs are octagons, and it's not for style. So why? You see, in 1923 road engineers matched sign shapes to danger levels. More sides meant more danger. A circle meant railroad crossing, and the octagon meant stop. The very first stop sign, in 1915, was a small white square.",
3:"Manhole covers are round, and it's not for looks. So why? You see, a round lid can't slip through its hole, however you turn it. A square one can fall in diagonally. It's also easy to roll, and needs no alignment. That's one of several reasons.",
4:"The Moon looks huge near the horizon, but it isn't actually bigger. So why? You see, photos show the same size, and your pinky tip covers it either way. Your brain is fooling you. Scientists still debate exactly how, but it's a trick of perception, not the Moon.",
5:"Jumping at the last second won't save you in a falling elevator. But why? You see, even perfect timing cuts your speed by only two or three miles an hour. Real elevators have steel cables and safety brakes, so a free fall is extremely rare. One woman survived in 1945, but by luck, not by jumping.",
6:"You can't outrun a bear, even if you're Usain Bolt. But how? You see, bears reach about thirty-five miles an hour, and Bolt's top speed was about twenty-eight. Worse, running can trigger a chase. Park rangers say: don't run. Hold your ground."}
KW=re.compile(r'\d|^(cats?|octagons?|round|moon|elevator|bear|bears|square|bigger|spine|twist|danger|stop|diagonally|thirty-five|twenty-eight|bolt|run|luck|brain|perception|brakes|cables|horizon|inner|ear)\b',re.I)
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
    words=t.split(); W=[max(len(w.strip('.,?!:')),3)*(2 if re.search(r'\d',w) else 1)+(2 if w[-1] in '.,?!:' else 0) for w in words]
    tot=sum(W); L=sum(b-a for a,b in segs)
    def at(x):
        for a,b in segs:
            if x<=b-a: return a+x
            x-=b-a
        return segs[-1][1]
    out=[];c=0
    for w,wt in zip(words,W):
        a=at(c/tot*L); c+=wt; b=at(c/tot*L)
        out.append([w,round(a,2),round(b-0.03,2),1 if KW.search(w.strip('.,?!:')) else 0,None])
    json.dump({'dur':round(dur,2),'words':out},open(f'v{n}/words.json','w'))
    print(n,dur,len(words),'words',len(segs),'segs')
    print([ (w[0],w[1]) for w in out if w[0] in('But','So','You')])
