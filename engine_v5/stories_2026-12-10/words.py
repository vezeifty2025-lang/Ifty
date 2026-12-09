import subprocess,re,json
T={
1:"The Earth spins at about a thousand miles an hour, yet you land in the same spot when you jump. So why? You see, you, the air and the ground all travel together. Jumping adds upward speed, but you keep your sideways speed. So you land right where you started, give or take a hair.",
2:"Lightning hits your car, and you're generally safe. But it's not the rubber tires. So why? You see, the metal shell carries the current around the outside, away from you. That works for a hard-topped car with the windows up. Don't touch the metal inside. Convertibles aren't safe.",
3:"Your fingers wrinkle in water, but your skin isn't soaking it up. So why? You see, your nervous system tightens the blood vessels under the skin, and that pulls it into wrinkles. With damaged nerves, no wrinkles. Some scientists think it may help grip wet things, but studies disagree.",
4:"Hold a seashell to your ear and you hear the ocean. But it isn't the ocean. So how? You see, the shell amplifies the background noise around you. Its hollow shape boosts some sounds more than others. A cup can do the same. In a soundproof room, you'd hear nothing.",
5:"Ketchup won't come out of the bottle, then suddenly floods your plate. But why? You see, ketchup gets runnier when you shake or hit it, and thick again when it rests. Scientists call that shear thinning. So shake the closed bottle first, then tap it. Hit it too hard, and you get a flood.",
6:"Flight attendants ask you to raise your window shade for takeoff and landing. Is it just a rule? So why? You see, those are the riskiest moments. With shades up, your eyes adjust to the outside light, and the crew can spot fire or smoke. It's an airline practice, not an FAA rule."}
KW=re.compile(r'\d|^(earth|spins|thousand|jump|land|lightning|car|tires|metal|shell|windows|convertibles|fingers|wrinkle|nervous|blood|nerves|grip|seashell|ocean|noise|cup|soundproof|ketchup|bottle|floods|shake|thinning|tap|shade|takeoff|landing|riskiest|fire|smoke|faa|airline|rule)\b',re.I)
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
