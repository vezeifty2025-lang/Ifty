import json,sys,os
EP=json.load(open('/home/claude/tts/episodes.json'))
for v in sys.argv[1:]:
  L=[dict(s=.15+i*2.4,d=2.1,text=l[2],sp=l[0]) for i,l in enumerate(EP[v]['lines'])]
  os.makedirs('t_'+v,exist_ok=True); end=.15+len(L)*2.4
  json.dump(dict(lines=L,end=end,env=[.5]*int((end+3)*24)),open(f't_{v}/timeline.json','w'))
  open(f'vid_t_{v}.js','w').write(f"export * from './vid_{v}.js';\n")
