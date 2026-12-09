import sys,json
n=sys.argv[1]; d=f'/home/claude/w/v{n}'
eng=open('/home/claude/ifty/engine_v5/engine_v5.html').read().replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/three.min.js').split('\n')
a=next(i for i,l in enumerate(eng) if '8. STORY' in l)-1
b=next(i for i,l in enumerate(eng) if 'RUNTIME (do not edit)' in l)
w=json.load(open(d+'/words.json'))
dur=round(w['dur']+0.3,2)
head='\n'.join(eng[:a]); tail='\n'.join(eng[b:])
S='/home/claude/w/src/'
sec8=f"const DURATION = {dur};\nconst WORDS = {json.dumps(w['words'])};\n"+open(S+'kit.js').read()+'\n'+open(S+'kit2.js').read()+'\n'+open(S+'kit3.js').read()+'\n'+open(S+"kit4.js").read()+"\n"+open(S+"kit5.js").read()+'\n'+open(S+"kit6.js").read()+'\n'+open(S+"kit7.js").read()+'\n'+open(S+f'story{n}.js').read()
open(d+'/test.html','w').write(head+'\n/* ===== 8. STORY ===== */\n'+sec8+'\n'+tail)
open(d+'/dur.txt','w').write(str(dur))
import shutil; shutil.copy('/home/claude/w/eng/node_modules/three/build/three.min.js',d+'/three.min.js')
print('built',n,dur)
