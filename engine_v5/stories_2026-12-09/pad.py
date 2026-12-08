import subprocess,re,sys
TARGET=15.4
for n in range(1,7):
    f=f'v{n}/voice.mp3'; o=f'v{n}/voice_raw.mp3'
    import shutil
    if not __import__('os').path.exists(o): shutil.copy(f,o)
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o]))
    s=subprocess.run(['ffmpeg','-hide_banner','-i',o,'-af','silencedetect=noise=-35dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',s)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',s)]
    gaps=[(a,b) for a,b in zip(st,en) if a>0.2 and b<dur-0.1]
    need=max(0,TARGET-0.3-dur); per=min(0.9,need/max(1,len(gaps))) if gaps else 0
    # build filter: speech segments + extra silence
    segs=[];cur=0
    for a,b in gaps:
        mid=(a+b)/2; segs.append((cur,mid)); cur=mid
    segs.append((cur,dur))
    parts=[];lab=[]
    for i,(a,b) in enumerate(segs):
        parts.append(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS[s{i}]'); lab.append(f'[s{i}]')
        if i<len(segs)-1: parts.append(f'aevalsrc=0:d={per}:s=44100[g{i}]'); lab.append(f'[g{i}]')
    fc=';'.join(parts)+';'+''.join(lab)+f'concat=n={len(lab)}:v=0:a=1[a]'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',o,'-filter_complex',fc,'-map','[a]','-ar','44100','-b:a','192k',f])
    d2=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    print(n,round(dur,2),'->',round(d2,2),'gaps',len(gaps),'per',round(per,2))
