import json,subprocess
T=json.loads(subprocess.run(['node','-e',"const s=require('./projects/luck/story.js');console.log(JSON.stringify({...s.T,DUR:s.DUR}))"],capture_output=True,text=True).stdout)
S=lambda t,n,g,st=0,ln=None,f=.06:{"t":round(t,3),"fx":"smp","g":g,"args":[n,st,ln,f]}
X=lambda t,fx,g,*a:{"t":round(t,3),"fx":fx,"g":g,"args":list(a)}
tap=lambda t:S(t,'glass_001',.9)
s=[tap(T['tap0']+.62),X(T['who']+.1,'shimmer',.45),tap(T['tap1']+.38),X(T['tap1']+.42,'shimmer',.4),
S(T['test']+.2,'167-pencil-write',.5),S(T['perf']+.05,'bell-3',.6),
S(T['trip']+.42,'impactSoft_heavy_000',.8),S(T['goalS']+.3,'crowd-1',.5,.21,1.9,.5),S(T['sneeze']+.62,'hiss-1',.6,0,.35,.15),
S(T['gg']+1.15,'031-glass-break',.75),X(T['top']+.7,'riser',.45,1.45),
S(T['bin']+.16,'clang-4',.9),S(T['rain'],'rain-1',.35,0,1.9,.4),
S(T['home']+.1,'151-door-close',.55),S(T['drop']+.2,'heartbeat-1',.9),
S(T['m1']+.02,'173-keys',.6),S(T['m2']+.02,'031-glass-break',.5),S(T['m3']+.35,'impactSoft_heavy_000',.9),
X(T['move']+.2,'shimmer',.4),S(T['nosleep'],'crickets-1',.3,1,2.6,.6),
S(T['open']+.75,'lid' if False else 'porcelain-1',.6),X(T['letgo']+.2,'shimmer',.6),
S(T['bus2']+.1,'car_start-1',.45,0,1.2,.4),S(T['cloud']+.05,'rain-1',.45,0,1.7,.3),S(T['bird']+.5,'bird-1',.6,0,.8,.3),
S(T['door']+.25,'doorOpen_2',.7,.1),S(T['ringS']+.08,'bell-3',.45),S(T['drawer']+.1,'creak2',.6),
S(T['emptyS']+.3,'heartbeat-1',.8),S(T['lucky']+.2,'heartbeat-2',.7),X(T['two']+.7,'shimmer',.45)]
b=T['ball']; vb=json.load(open('projects/luck/timings.json'))['phrases']; af=[p for p in vb if p['id']=='af'][0]['start']; s.append(S(af+1.05,'impactSoft_heavy_000',1))
D=T['DUR']
fun=dict(bpm=112,chords=[[53,57,60,65],[55,59,62,67],[57,60,64,69],[53,57,60,65]],beats_per_chord=4,pad=.45,arp=[[0,0,.6],[.5,2,.45],[1,3,.5],[1.5,4,.4],[2,2,.5],[2.5,3,.4],[3,5,.45],[3.5,4,.35]],bass=[[0,0,.7],[1.5,0,.4],[2.5,2,.5]],drums=[[0,"k"],[1,"s"],[1.5,"h"],[2,"k"],[3,"s"],[3.5,"h"]])
sad=dict(bpm=68,lead="piano",oct=12,chords=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],beats_per_chord=4,pad=.55,arp=[[0,3,.7],[.5,2,.4],[1,1,.55],[2,2,.45],[3,1,.35]])
m=[{"start":0,"end":T['cost'],**fun},
{"start":T['cost'],"end":T['wake'],"bpm":84,"chords":[[52,55,59,64],[50,53,57,62]],"beats_per_chord":4,"pad":.6,"arp":[[0,0,.5],[1,1,.4],[2,2,.45],[3,1,.35]],"bass":[[0,0,.7]]},
{"start":T['wake'],"end":T['gk'],**fun},{"start":T['gk'],"end":T['tap2'],**{**sad,"bpm":80}},
{"start":T['tap2'],"end":T['gg'],**{**fun,"bpm":118}},{"start":T['gg'],"end":T['busy'],**{**sad,"bpm":80}},
{"start":T['busy'],"end":T['home'],**{**fun,"bpm":124},"hard_stop":1},
{"start":T['arm'],"end":T['drop']+.2,**sad,"hard_stop":1},
{"start":T['move'],"end":T['bus2'],**sad},
{"start":T['bus2'],"end":T['worst'],**{**fun,"bpm":104}},{"start":T['worst'],"end":T['see'],**{**fun,"bpm":108}},
{"start":T['jar2'],"end":T['emptyS'],"bpm":60,"chords":[[52,55,59,64]],"beats_per_chord":4,"pad":.6,"arp":[[0,0,.4]],"hard_stop":1},
{"start":T['since'],"end":D,**{**sad,"bpm":72},"bass":[[0,0,.4]]}]
json.dump({"duration":D,"voice":"vo.wav","sfx_level":.3,"music_level":.2,"music_fade_in":5,"music_fade_out":5,"sfx":sorted(s,key=lambda q:q['t']),"music":m},open('projects/luck/cues.json','w'),indent=1)
