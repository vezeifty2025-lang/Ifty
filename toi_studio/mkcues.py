import json,subprocess
T=json.loads(subprocess.run(['node','-e',"const s=require('./projects/lies30/story.js');console.log(JSON.stringify({...s.T,DUR:s.DUR}))"],capture_output=True,text=True).stdout)
smp=lambda t,n,g,*a:{"t":round(t,3),"fx":"smp","g":g,"args":[n,*(a or (0,None,.06))]}
sh=lambda t,g=.75:{"t":round(t,3),"fx":"shimmer","g":g}
s=[sh(T['gone']+.12,.6),sh(T['phone']+.34),sh(T['bag']+.22),sh(T['fade']+.05,.8),sh(T['empty']+.05,.5)]
s+=[smp(T['run']+.02+i*.139,f'footstep_concrete_00{i%5}',.8) for i in range(7)]
s+=[smp(T['still']-.12,'doorOpen_2',.6,0,.8,.3)]
s+=[smp(T['fine']+.05,'heartbeat-1',.7),smp(T['mom']+.3,'boom-hit-medium',.7),{**sh(T['mom']+.36,.7)},smp(T['dark']+.25,'heartbeat-1',.8)]
D=T['DUR'];sil=T['fine']+.1
m=[{"start":0,"end":T['quiet'],"bpm":108,"chords":[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64]],"beats_per_chord":4,"pad":.5,"arp":[[0,0,.55],[.5,2,.4],[1,3,.45],[1.5,4,.35],[2,2,.5],[2.5,3,.35],[3,5,.4],[3.5,4,.3]],"bass":[[0,0,.6],[2,0,.4]],"drums":[[0,"k"],[1,"h"],[2,"s"],[3,"h"]]},
{"start":T['quiet'],"end":T['fade'],"bpm":76,"lead":"piano","chords":[[57,60,64,69],[53,57,60,65]],"beats_per_chord":4,"pad":.5,"arp":[[0,0,.6],[1,2,.45],[2,3,.5],[3,1,.4]]},
{"start":T['empty'],"end":T['okay'],"bpm":120,"chords":[[57,60,64,69],[53,57,60,65],[50,53,57,62]],"beats_per_chord":4,"pad":.6,"arp":[[0,0,.5],[.5,1,.4],[1,2,.45],[1.5,3,.35],[2,2,.45],[2.5,1,.35],[3,2,.4],[3.5,3,.3]],"bass":[[0,0,.7],[2,0,.5]]},
{"start":T['okay'],"end":sil,"bpm":70,"lead":"piano","oct":12,"chords":[[53,57,60,65],[52,55,60,64]],"beats_per_chord":2,"pad":.5,"arp":[[0,3,.7],[.5,2,.45],[1,1,.5],[1.5,2,.4]],"hard_stop":1},
{"start":T['dark']+.55,"end":D,"bpm":66,"lead":"piano","oct":12,"chords":[[57,60,64,69],[53,57,60,65]],"beats_per_chord":2,"pad":.55,"arp":[[0,3,.7],[.5,2,.45],[1,1,.55],[1.5,2,.4]]}]
json.dump({"duration":D,"voice":"vo.wav","sfx_level":.3,"music_level":.2,"music_fade_in":1.5,"music_fade_out":2,"sfx":sorted(s,key=lambda q:q['t']),"music":m},open('projects/lies30/cues.json','w'),indent=1)
