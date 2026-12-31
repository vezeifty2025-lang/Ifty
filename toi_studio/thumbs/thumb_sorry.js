const fs=require('fs');const cvs=require('@napi-rs/canvas');cvs.GlobalFonts.registerFromPath(__dirname+'/../fonts/titan-one-latin-400-normal.woff2','Bang');const {Path2D}=cvs;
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

// ===== police station wall: height chart, sunny yellow
c.fillStyle=lg(c,0,0,0,H,[0,'#ffe93d'],[1,'#ff9e1f']);c.fillRect(0,0,W,H);
for(let i=0;i<13;i++){c.fillStyle='rgba(255,255,255,.16)';c.fillRect(i*160+10,0,78,H);}
for(let i=0;i<7;i++){const y=70+i*165;ln(c,`M0 ${y}L${W} ${y}`,8,'rgba(150,70,0,.45)');T(c,String(190-i*10),70,y-34,54,'rgba(140,60,0,.75)');T(c,String(190-i*10),1000,y-34,54,'rgba(140,60,0,.55)');}
// red and blue police light from the two corners
c.fillStyle=rg(c,0,0,0,0,0,760,[0,'rgba(255,30,70,.75)'],[1,'rgba(255,30,70,0)']);c.fillRect(0,0,W,H);
c.fillStyle=rg(c,W,0,0,W,0,820,[0,'rgba(30,90,255,.75)'],[1,'rgba(30,90,255,0)']);c.fillRect(0,0,W,H);
// ===== hero: calm, half closed lids, pink cheeks
{const h=c;h.save();h.translate(600,350);h.scale(1.17,1.17);const R=246;
shp(h,'M-250 130C-330 170-330 300-280 350L280 350C340 300 330 170 250 130Z',lg(h,0,110,0,350,[0,'#1238e8'],[1,'#071a8a']),13);
shp(h,'M-204 262C-320 300-400 420-420 700L420 700C400 420 320 300 204 262C130 330-130 330-204 262Z',lg(h,-320,240,300,460,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),14);
for(const a of['M-70 296C-78 330-66 350-74 400','M70 296C78 330 66 350 74 400']){ln(h,a,34);ln(h,a,17,'#5df0ff');}
const hd=new Path2D();hd.ellipse(0,0,R,R*.99,0,0,7);
shp(h,hd,rg(h,-50,-100,60,0,0,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),14,q=>{q.fillStyle='rgba(150,120,225,.42)';q.beginPath();q.arc(0,0,R+20,0,7);q.arc(-30,-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M-186-100C-160-160-118-200-64-216',15,'#fff');});
for(const x of[-88,88]){h.save();h.translate(x,-6);const rx=78,ry=84;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle=K;h.beginPath();h.ellipse(30,28,25,30,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(22,20,9,0,7);h.fill();h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,110);h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.lineWidth=13;h.beginPath();h.moveTo(-rx+2,0);h.lineTo(rx-2,0);h.stroke();h.restore();}
br(h,-172,-118,-100,-172,-22,-122,24);br(h,24,-140,100,-196,172,-146,24);ln(h,'M-60 134Q0 178 70 122',13);
for(const[x,y]of[[-176,106],[-138,116],[134,108],[170,98]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,12,25,0,0,7);h.fill();h.restore();}
h.restore();}
// ===== the officer: big, angry, sweating
{const h=c;h.save();h.translate(1500,400);h.scale(1.1,1.1);const SK='#ffc48f',SD='#e08e58';
shp(h,'M-150 250C-330 280-430 420-440 760L520 760C500 420 380 280 160 250Z',lg(h,0,240,0,700,[0,'#2f49c9'],[1,'#13206e']),15);
shp(h,'M-92 200L-100 300L0 372L104 300L96 200Z',SD,13);
shp(h,'M-150 246L-106 224L0 356L-76 440Z','#5f7df5',13);shp(h,'M156 246L110 224L0 356L80 440Z','#5f7df5',13);
shp(h,'M-20 366L20 366L44 560L0 620L-44 560Z','#141034',12);
// badge
{h.save();h.translate(250,470);h.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?40:80;h.lineTo(Math.cos(a)*r,Math.sin(a)*r);}h.closePath();h.fillStyle='#ffd21f';h.fill();h.lineWidth=13;h.lineJoin='round';h.strokeStyle=K;h.stroke();h.restore();}
// ears + head
for(const z of[-1,1]){shp(h,z<0?'M-206-10C-262-44-276 60-204 74Z':'M206-10C262-44 276 60 204 74Z',SK,13);}
shp(h,'M-212-120C-226 60-190 262 0 270C190 262 226 60 212-120Z',rg(h,-50,-20,40,0,40,290,[0,'#ffdcb4'],[.7,SK],[1,'#ee9f68']),14,q=>{q.fillStyle=lg(q,0,-60,0,200,[0,'rgba(220,60,40,0)'],[1,'rgba(220,60,40,.38)']);q.fillRect(-240,-60,480,360);});
// eyes looking at the hero
for(const x of[-84,84]){h.save();h.translate(x,10);h.beginPath();h.ellipse(0,0,66,62,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle='#6a3516';h.beginPath();h.arc(-26,10,30,0,7);h.fill();h.fillStyle=K;h.beginPath();h.arc(-28,10,17,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-34,2,8,0,7);h.fill();h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,66,62,0,0,7);h.stroke();h.restore();}
shp(h,'M-176-74L-26-14L-24 18L-184-34Z',K,8);shp(h,'M176-74L26-14L24 18L184-34Z',K,8);
shp(h,'M-34 66C-46 116 40 116 34 66',SK,11);
shp(h,'M0 118C-50 84-130 104-172 158C-110 168-46 172 0 148C46 172 110 168 172 158C130 104 50 84 0 118Z','#3a1c12',11);
// shouting mouth
h.beginPath();h.ellipse(0,206,58,36,0,0,7);h.fillStyle='#5a0a1e';h.fill();h.save();h.clip();h.fillStyle='#fff';h.fillRect(-60,168,120,20);h.fillStyle='#ff5a7a';h.beginPath();h.ellipse(0,238,40,18,0,0,7);h.fill();h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,206,58,36,0,0,7);h.stroke();
// cap
shp(h,'M-250-150C-330-330-170-392 0-388C170-392 330-330 250-150C150-190-150-190-250-150Z',lg(h,0,-390,0,-150,[0,'#3a58e0'],[1,'#1a2c94']),15);
shp(h,'M-240-152C-150-196 150-196 240-152L226-92C140-134-140-134-226-92Z','#10184e',13);
shp(h,'M-226-96C-140-138 140-138 226-96C150-34-150-34-226-96Z','#0a0f36',13);
h.beginPath();h.arc(0,-256,46,0,7);h.fillStyle='#ffd21f';h.fill();h.lineWidth=12;h.stroke();
drop(h,262,-60,.8,.5);
h.restore();}
// ===== officer's arm holding the open handcuffs
{const tube=(d,w,f)=>{ln(c,d,w+28);c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(P(d));};
tube('M1880 1010Q1700 1130 1500 1000',130,lg(c,1500,900,1880,1120,[0,'#3f5cf0'],[1,'#1a2c94']));
const ringc=(x,y,rx,ry,r)=>{c.save();c.translate(x,y);c.rotate(r);for(const[w,k]of[[56,K],[32,'#b9c2e4'],[10,'#ffffff']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.stroke();}c.restore();};
ringc(1235,920,72,88,.25);ln(c,'M1318 948L1400 972',44);ln(c,'M1318 948L1400 972',20,'#b9c2e4');
c.beginPath();c.ellipse(1440,980,76,74,0,0,7);c.fillStyle='#ffc48f';c.fill();c.lineWidth=13;c.strokeStyle=K;c.stroke();for(const i of[0,1,2])cap(c,[[1400,944+i*36],[1364,948+i*34]],38,'#ffc48f',11);c.beginPath();c.ellipse(1450,980,52,56,0,0,7);c.fillStyle='#ffc48f';c.fill();}
// ===== giant mugshot board
c.save();c.translate(590,850);c.rotate(-.035);c.fillStyle='rgba(60,20,0,.35)';c.fillRect(-470,-190,980,420);
{const g=new Path2D();g.roundRect(-490,-210,980,410,34);shp(c,g,lg(c,0,-210,0,200,[0,'#2b2340'],[1,'#120c22']),18);const q=new Path2D();q.roundRect(-462,-182,924,354,20);c.strokeStyle='#ffffff';c.lineWidth=9;c.stroke(q);}
T(c,'I SAID',0,-100,118,'#ffffff');T(c,'SORRY',0,74,218,'#ffe100',{w:0});c.restore();
// hero's fingers over the edges
for(const z of[-1,1]){const x=590+z*478,y=850-z*17;for(const i of[0,1,2,3])cap(c,[[x+z*34,y-66+i*44],[x-z*44,y-66+i*44]],40,'#f8f3ff',12);}
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',94));
