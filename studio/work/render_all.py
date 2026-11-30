import json,subprocess,sys,os
os.chdir('/home/claude/ifty/studio')
names=sys.argv[1:]
for n in names:
    sp=json.load(open(f'specs/igr_{n}.json')); N=round(sp['dur']*30)+15
    fx=' '.join(f"whoosh:{s['t']+0.05:.2f}" if i%2 else f"pop:{s['t']+0.1:.2f}" for i,s in enumerate(sp['scenes']) if i>0)
    fx='pop:0.3 '+fx
    parts=[];a=0;c=0
    while a<N:
        b=min(a+700,N)-1; out=f'/tmp/{n}_p{c}.mp4'
        subprocess.run(['npx','remotion','render','src/index.ts','Eng',out,f'--props=specs/igr_{n}.json',f'--frames={a}-{b}','--crf=14','--muted','--concurrency=2'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        parts.append(out); a=b+1; c+=1
    open(f'/tmp/{n}_list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'/tmp/{n}_list.txt','-c','copy',f'/tmp/{n}_raw.mp4'],check=True)
    ve=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'work/{n}_c.wav'],capture_output=True,text=True).stdout)
    subprocess.run(['bash','tools/finpro48.sh',f'/tmp/{n}_raw.mp4',f'work/{n}_c.wav',f'{ve:.2f}',f"{N/30:.2f}",fx,f'work/out/igr_{n}.mp4'],check=True)
    print('DONE',n,flush=True)
