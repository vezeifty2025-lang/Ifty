import subprocess,re,json,sys
T={
1:"Australia sent soldiers with machine guns to fight birds, and the birds got away. But how? You see, in 1932, about twenty thousand emus were wrecking farmers' wheat. Soldiers brought two machine guns, but the emus scattered in all directions. After weeks, the army pulled out. The emus were still there.",
2:"NASA dropped a space station on Australia, and got a littering fine. But how? You see, in July 1979, Skylab fell apart, and chunks landed around the town of Esperance. The shire fined NASA four hundred dollars. NASA never paid. Thirty years later, a radio host's listeners did.",
3:"There is a town where you can't be buried, because the dead barely rot. So why? You see, Longyearbyen, in the Arctic, sits on permafrost. Bodies decay very slowly, and in 1998 researchers found traces of the 1918 flu in old graves. So the cemetery closed to new burials, and the very sick are usually sent to the mainland.",
4:"He couldn't afford a flight home, so he shipped himself as cargo. But how? You see, in 1965, nineteen-year-old Brian Robson had friends nail him into a crate in Australia. The flight was full, so the crate was rerouted, and he spent nearly four days inside. He was found in Los Angeles. Authorities then sent him on to London.",
5:"Mostly men in their sixties and seventies drilled into a London vault, and got caught bragging. But how? You see, at Easter 2015, they broke into Hatton Garden through a lift shaft, and took loot worth up to fourteen million pounds. But police bugged a pub, and recorded them boasting.",
6:"She survived the Olympic, the Titanic and the Britannic, then went back to sea. So why? You see, Violet Jessop was a stewardess supporting her family. In 1911, her ship hit a warship. In 1912, the Titanic sank. In 1916, the Britannic hit a mine. She lived through all three, and worked at sea until 1950."}
KW=re.compile(r'\d|^(million|billion|dollars?|forty|sixty|fifty|twenty|thousand|fourteen|four|three|one|nineteen|seventies|sixties|pounds)\b',re.I)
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
