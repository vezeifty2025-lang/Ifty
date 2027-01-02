# cuts.json from the words of vo.wav: python3 projects/statue/mkcuts.py
import json,subprocess,re,sys
D='projects/statue/';T={p['id']:p for p in json.load(open(D+'timings.json'))['phrases']}
out=subprocess.run([sys.executable,'scripts/words.py',D+'vo.wav'],capture_output=True,text=True).stdout.split();W=[(re.sub(r'[^a-z0-9]','',a.rsplit('@',1)[0].lower()),float(a.rsplit('@',1)[1])) for a in out]
A={"00:0.62":"with","01:0.52":"until","02:0.34":"old","02:0.68":"you#2","03:0.3":"the#1","03:0.47":"the#2","03:0.62":"the#3","05:0.36":"so","06:0.6":"in","10:0.45":"and#2","11:0.62":"and","16:0.55":"but","17:0.47":"you#2","20:0.66":"she","21:0.46":"you#2","21:0.62":"and","22:0.42":"the#2","24:0.3":"a","24:0.58":"i#2","26:0.4":"two","29:0.42":"the","30:0.27":"she#2","30:0.5":"and","31:0.36":"your","33:0.22":"the#2","33:0.42":"and","34:0.56":"still#2","37:0.27":"that","37:0.66":"and","40:0.48":"you#2"}
C={}
for k,w in A.items():
    i=k.split(':')[0];n=1
    if '#' in w: w,n=w.split('#');n=int(n)
    p=T[i];m=[t for a,t in W if a==w and p['start']-.25<=t<=p['end']+.1]
    if len(m)>=n: C[k]=round(m[n-1]-.06,2)
    else: print('MISSING',k,w,n,[(a,t) for a,t in W if p['start']-.25<=t<=p['end']])
json.dump(C,open(D+'cuts.json','w'));print(C)
