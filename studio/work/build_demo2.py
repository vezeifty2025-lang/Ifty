exec(open('build_demo.py').read().split("mk('demo'")[0].replace("name+'.json'","name+'.json'"))
O='#ff7a2f'
mk('demo2','warm',O,'DEMO',[
 (0,('line','Reel chalani|'+O+' hai?',{'y':260,'size':92}),('pill','• 3 BAATEIN',{'y':620,'c':O,'size':44,'o':0.9}),('emoji','🚀',{'x':420,'y':800,'size':260,'o':0.4})),
 (1,('step','BAAT 1',{'c':O,'y':230}),('line','Pehle 3 second|'+O+' mein HOOK',{'y':300,'size':80}),('counter',0,{'y':680,'from':0,'to':3,'len':25,'suf':' sec','label':'yahin scroll rukta hai','c':O,'o':0.6,'size':240})),
 (2,('step','BAAT 2',{'c':O,'y':230}),('line','Log|'+O+' poori dekhein',{'y':300,'size':84}),('bubble','Watch time ⏱️',{'x':150,'y':720,'w':780,'o':0.8}),('pill','• signal #1',{'y':1000,'c':O,'size':42,'o':1.4})),
 (3,('step','BAAT 3',{'c':O,'y':230}),('line','Dost ko|'+O+' bhejne layak',{'y':300,'size':80}),('share',0,{'y':540,'h':900,'send':1.4})),
 (4,('line','Koi|'+O+' guarantee nahi',{'y':300,'size':84}),('strike','"Ye 3 = viral"',{'y':680,'s':1.6,'o':0.5}),('pill','WEIGHT PUBLISH NAHI',{'y':960,'c':O,'size':48,'o':2.2})),
 (5,('line','Checklist? DEMO|'+O,{'y':300,'size':80}),('comment','DEMO',{'y':680,'o':0.8}),('follow',0,{'y':1230,'o':2.0})),
])
import json as _j
_f='../specs/igr_demo2.json'; _d=_j.load(open(_f)); _d['nocaps']=True; _j.dump(_d,open(_f,'w'),ensure_ascii=False)
