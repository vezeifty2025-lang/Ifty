const fs=require('fs');const cvs=require('@napi-rs/canvas');cvs.GlobalFonts.registerFromPath(__dirname+'/../fonts/bangers-latin-400-normal.woff2','Bang');const {Path2D}=cvs;
const Q=require('../library/world5.js'),{Camera,kitchen,layer,hash,clamp,lerp,createCanvas}=Q,W=1920,H=1080,K='#0c0814';
const cv=createCanvas(W,H),c=cv.getContext('2d');
const P=s=>new Path2D(s),lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g},rg=(c,x,y,r0,X,Y,r,...s)=>{const g=c.createRadialGradient(x,y,r0,X,Y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
// shape: fill, shade inside clip, ink
const shp=(c,p,fill,ink,inner)=>{if(typeof p==='string')p=P(p);c.fillStyle=fill;c.fill(p);if(inner){c.save();c.clip(p);inner(c);c.restore();}if(ink){c.lineJoin=c.lineCap='round';c.strokeStyle=K;c.lineWidth=ink;c.stroke(p);}};
const ln=(c,s,w,col=K)=>{c.lineJoin=c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.stroke(P(s));};
// tapered brush stroke through a quadratic
const br=(c,x0,y0,cx,cy,x1,y1,w,col=K,pk=.5)=>{c.fillStyle=col;for(let i=0;i<=90;i++){const t=i/90,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,r=w/2*Math.pow(Math.sin(Math.PI*Math.pow(t,Math.log(.5)/Math.log(pk))),.6);c.beginPath();c.arc(x,y,Math.max(.8,r),0,7);c.fill();}};
const cap=(c,pts,w,fill,ink=11)=>{const d='M'+pts[0]+(pts.length>2?`Q${pts[1]} ${pts[2]}`:`L${pts[1]}`);ln(c,d,w+ink*2);ln(c,d,w,fill);};
const drop=(c,x,y,k,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);shp(c,'M0-62C10-30 36-8 36 18A36 36 0 0 1-36 18C-36-8-10-30 0-62Z',lg(c,-30,-40,30,50,[0,'#d8f7ff'],[.5,'#62cdff'],[1,'#1f8df0']),8,q=>{q.fillStyle='rgba(255,255,255,.95)';q.beginPath();q.ellipse(-13,14,8,14,.3,0,7);q.fill();});c.restore();};
const blush=(c,x,y,s=1)=>{c.fillStyle=rg(c,x,y,0,x,y,78*s,[0,'rgba(255,92,130,.55)'],[1,'rgba(255,92,130,0)']);c.fillRect(x-90*s,y-90*s,180*s,180*s);for(let i=-1;i<2;i++)ln(c,`M${x+i*24*s+9*s} ${y-15*s}L${x+i*24*s-9*s} ${y+15*s}`,6*s,'#f0416f');};


const T=(c,s,x,y,sz,fill,o={})=>{c.save();c.translate(x,y);c.rotate(o.r||0);c.transform(1,0,o.k||0,1,0,0);c.font=`${sz}px Bang`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(o.w){c.strokeStyle=K;c.lineWidth=o.w;c.strokeText(s,0,0);}c.fillStyle=fill;c.fillText(s,0,0);c.restore();};
const star=(x,y,r)=>{c.fillStyle='#fff';c.strokeStyle='#ffb300';c.lineWidth=5;c.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.27:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}c.closePath();c.stroke();c.fill();};


const RR=(c,x,y,w,h,r,f,k,inner)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);shp(c,p,f,k,inner);};
// ===== hall wall, violet
c.fillStyle=lg(c,0,0,0,H,[0,'#a05cff'],[1,'#ff7ad0']);c.fillRect(0,0,W,H);
for(let i=0;i<9;i++){c.fillStyle='rgba(255,255,255,.14)';c.fillRect(i*160+10,0,78,H);}
c.fillStyle=rg(c,980,420,60,980,420,760,[0,'rgba(255,240,150,.75)'],[1,'rgba(255,240,150,0)']);c.fillRect(0,0,W,H);
// ===== window on the right: outside at sunset
RR(c,1330,60,640,800,30,'#fff3dc',18);
RR(c,1374,104,600,712,10,lg(c,0,100,0,820,[0,'#ff7a3d'],[.6,'#ffb84a'],[1,'#ffe98a']),14,q=>{q.fillStyle='#fff6c0';q.beginPath();q.arc(1820,250,88,0,7);q.fill();for(const[x,y]of[[1470,210],[1900,420]])for(const[a,b,r]of[[-46,8,30],[0,-10,44],[48,8,32]]){q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.arc(x+a,y+b,r,0,7);q.fill();}q.fillStyle='#4fae4a';q.beginPath();q.arc(1420,840,150,0,7);q.arc(1940,850,170,0,7);q.fill();
// ----- dad
const h=q;h.save();h.translate(1665,500);h.scale(.98,.98);const SK='#ffc48f';
shp(h,'M-120 190C-260 220-330 330-340 560L360 560C350 330 270 220 120 190Z',lg(h,0,200,0,520,[0,'#ffffff'],[1,'#c6d0f2']),14);
shp(h,'M-64 160L-70 220L0 290L70 220L64 160Z','#e39a62',12);shp(h,'M-110 196L-72 172L0 288L-60 340Z','#fff',12);shp(h,'M110 196L72 172L0 288L60 340Z','#fff',12);shp(h,'M-22 290L22 290L46 480L0 560L-46 480Z','#ff2f4a',12);
for(const z of[-1,1])shp(h,z<0?'M-196-16C-250-44-262 52-194 64Z':'M196-16C250-44 262 52 194 64Z',SK,12);
shp(h,'M-200-110C-214 60-176 216 0 222C176 216 214 60 200-110C150-190-150-190-200-110Z',rg(h,-40,-20,40,0,30,260,[0,'#ffe0bc'],[.7,SK],[1,'#ee9f68']),14);
shp(h,'M-206-40C-250-190-150-262-10-258C140-270 250-190 206-40C198-100 184-128 150-142C60-124-60-130-130-166C-160-140-192-96-206-40Z',lg(h,0,-260,0,-60,[0,'#a85a2a'],[1,'#6a3216']),14);
for(const x of[-82,82]){h.save();h.translate(x,8);h.beginPath();h.ellipse(0,0,66,72,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle='#6a3516';h.beginPath();h.arc(-28,10,30,0,7);h.fill();h.fillStyle=K;h.beginPath();h.arc(-30,10,18,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-37,0,9,0,7);h.fill();h.fillStyle='#8fdcff';h.beginPath();h.ellipse(0,74,60,20,0,0,7);h.fill();h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,66,72,0,0,7);h.stroke();h.restore();}
br(h,-166,-76,-100,-130,-30,-116,22);br(h,30,-116,100,-130,166,-76,22);
ln(h,'M-8 84C-24 108 14 114 20 96',9,'#b8622e');
h.beginPath();h.ellipse(0,154,36,26,0,0,7);h.fillStyle='#5a0a1e';h.fill();h.lineWidth=11;h.strokeStyle=K;h.stroke();
drop(h,-234,-120,.85,-.5);drop(h,240,-130,1.0,.5);h.restore();});
// window bars
ln(c,'M1374 104L1374 816L1920 816',14);RR(c,1300,838,660,56,16,'#ffffff',16);
// dad's shushing hand
{const tube=(d,w,f)=>{ln(c,d,w+28);ln(c,d,w,f);};c.save();c.beginPath();c.rect(1381,104,600,706);c.clip();tube('M1990 900Q1890 800 1740 780',118,'#eef2ff');cap(c,[[1690,760],[1662,640]],46,'#ffc48f',12);c.beginPath();c.ellipse(1706,772,70,62,0,0,7);c.fillStyle='#ffc48f';c.fill();c.lineWidth=13;c.strokeStyle=K;c.stroke();for(const i of[0,1,2])cap(c,[[1700,770+i*30],[1660,772+i*28]],32,'#ffc48f',10);c.restore();}
// ===== the door
RR(c,690,-60,620,1300,[40,40,0,0],'#fff3dc',18);
RR(c,738,-20,524,1200,[30,30,0,0],lg(c,738,0,1262,0,[0,'#22d8e8'],[1,'#0a8ab8']),18,q=>{q.fillStyle='rgba(255,255,255,.28)';q.fillRect(752,0,26,1100);});
RR(c,790,30,420,520,26,lg(c,0,30,0,550,[0,'#3ff0f4'],[1,'#1cb4d4']),14);
RR(c,790,900,420,300,20,'#22c4dc',14);
// face: eyes look right, at dad
for(const x of[895,1105]){c.save();c.translate(x,235);c.beginPath();c.ellipse(0,0,92,100,0,0,7);c.fillStyle='#fff';c.fill();c.save();c.clip();c.fillStyle=K;c.beginPath();c.ellipse(-38,24,36,44,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-50,8,13,0,7);c.fill();c.fillStyle='#17a2c0';c.beginPath();c.moveTo(-110,-120);c.lineTo(110,-120);c.lineTo(110,-34);c.lineTo(-110,-34);c.fill();c.restore();c.lineWidth=14;c.strokeStyle=K;c.beginPath();c.ellipse(0,0,92,100,0,0,7);c.stroke();c.lineWidth=14;c.beginPath();c.moveTo(-86,-34);c.lineTo(86,-34);c.stroke();c.restore();}
shp(c,'M792 96C840 50 920 50 984 104L976 146C920 104 850 104 800 142Z','#0c5a80',13);shp(c,'M1208 74C1160 34 1080 44 1016 104L1024 146C1080 96 1150 86 1204 122Z','#0c5a80',13);
// knocker
c.beginPath();c.arc(1000,432,58,0,7);c.lineWidth=52;c.strokeStyle=K;c.stroke();c.lineWidth=26;c.strokeStyle='#ffd21f';c.stroke();c.beginPath();c.arc(1000,374,30,0,7);c.fillStyle='#ffe46a';c.fill();c.lineWidth=12;c.strokeStyle=K;c.stroke();
c.beginPath();c.arc(1215,740,34,0,7);c.fillStyle='#ffd21f';c.fill();c.lineWidth=13;c.strokeStyle=K;c.stroke();
// mail slot mouth
RR(c,800,590,400,96,24,'#2a0620',16);RR(c,784,564,432,52,20,'#ffd21f',15);
// the note
c.save();c.translate(1030,802);c.rotate(-.04);c.fillStyle='rgba(20,0,60,.35)';c.fillRect(-250,-150,540,350);
shp(c,'M-270-160L270-160L270 170L232 148L194 172L156 148L118 172L80 148L42 172L4 148L-34 172L-72 148L-110 172L-148 148L-186 172L-224 148L-270 170Z',lg(c,0,-160,0,170,[0,'#fffef2'],[1,'#ffeaa0']),16);
T(c,'DAD IS',0,-78,150,K);T(c,'LYING!',6,62,200,'#f0142e',{w:0});c.restore();
RR(c,784,564,432,52,20,'#ffd21f',15);
// ===== hero: calm, half closed lids, pink cheeks
{const h=c;h.save();h.translate(340,455);h.scale(1.18,1.18);const R=246;
shp(h,'M-250 130C-330 170-330 300-280 350L280 350C340 300 330 170 250 130Z',lg(h,0,110,0,350,[0,'#1238e8'],[1,'#071a8a']),13);
shp(h,'M-204 262C-320 300-400 420-420 700L420 700C400 420 320 300 204 262C130 330-130 330-204 262Z',lg(h,-320,240,300,460,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),14);
for(const a of['M-70 296C-78 330-66 350-74 400','M70 296C78 330 66 350 74 400']){ln(h,a,34);ln(h,a,17,'#5df0ff');}
const hd=new Path2D();hd.ellipse(0,0,R,R*.99,0,0,7);
shp(h,hd,rg(h,-50,-100,60,0,0,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),14,q=>{q.fillStyle='rgba(150,120,225,.42)';q.beginPath();q.arc(0,0,R+20,0,7);q.arc(-30,-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M-186-100C-160-160-118-200-64-216',15,'#fff');});
for(const x of[-88,88]){h.save();h.translate(x,-6);const rx=78,ry=84;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle=K;h.beginPath();h.ellipse(30,28,25,30,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(22,20,9,0,7);h.fill();h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,110);h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.lineWidth=13;h.beginPath();h.moveTo(-rx+2,0);h.lineTo(rx-2,0);h.stroke();h.restore();}
br(h,-172,-118,-100,-172,-22,-122,24);br(h,24,-140,100,-196,172,-146,24);ln(h,'M-60 134Q0 178 70 122',13);
for(const[x,y]of[[-176,106],[-138,116],[134,108],[170,98]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,12,25,0,0,7);h.fill();h.restore();}
h.restore();}

// ===== hand cupped at the ear
{const tube=(d,w,f)=>{ln(c,d,w+28);c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(P(d));};
tube('M520 1120Q700 1010 650 800',120,lg(c,560,800,760,1100,[0,'#2a5cff'],[1,'#0a2ad0']));ln(c,'M592 788L704 768',66);ln(c,'M592 788L704 768',40,'#3f72ff');
for(const[a,b]of[[600,560],[646,540],[690,552]])cap(c,[[650,690],[a,b]],44,'#f8f3ff',12);cap(c,[[632,714],[572,650]],42,'#f8f3ff',12);
c.beginPath();c.ellipse(648,706,62,60,0,0,7);c.fillStyle='#f8f3ff';c.fill();}
star(70,120,40);star(640,110,46);star(618,262,24);
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',94));
