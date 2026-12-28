const fs=require('fs');const cvs=require('@napi-rs/canvas');cvs.GlobalFonts.registerFromPath(__dirname+'/../fonts/titan-one-latin-400-normal.woff2','Titan');const {Path2D}=cvs;
const Q=require('./library/world5.js'),{Camera,kitchen,layer,hash,clamp,lerp,createCanvas}=Q,W=1920,H=1080,K='#120826';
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


const ol=(p,w)=>{c.lineJoin=c.lineCap='round';c.strokeStyle=K;c.lineWidth=w;c.stroke(P(p));};
// ---- street, crisp
c.fillStyle=lg(c,0,0,W,0,[0,'#0d8bff'],[.55,'#39b0ff'],[.68,'#3a4aa8'],[1,'#1b1c5e']);c.fillRect(0,0,W,H);
c.fillStyle=lg(c,0,0,0,640,[0,'rgba(0,40,190,.35)'],[1,'rgba(255,255,255,.45)']);c.fillRect(0,0,W,700);
// sun rays from the top left
c.save();c.translate(640,330);for(let i=0;i<30;i++){const a=i/30*6.283;c.fillStyle=lg(c,0,0,Math.cos(a)*1100,Math.sin(a)*1100,[0,'rgba(255,244,140,.95)'],[.6,'rgba(255,232,90,.38)'],[1,'rgba(255,232,90,0)']);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-.055)*1200,Math.sin(a-.055)*1200);c.lineTo(Math.cos(a+.055)*1200,Math.sin(a+.055)*1200);c.fill();}c.restore();
const cl=(x,y,s,a='#ffffff',b='#cfeaff')=>{c.save();c.translate(x,y);c.scale(s,s);const d='M-150 40C-200 40-210-20-160-34C-160-90-80-110-46-70C-20-120 70-110 78-56C130-70 176-20 140 24C130 44 110 44 90 42Z';shp(c,d,lg(c,0,-100,0,50,[0,a],[1,b]),9);ln(c,'M-140-14C-136-50-100-66-74-52',9,'rgba(255,255,255,.95)');c.restore();};
cl(150,330,.9);cl(1010,110,.7);
// houses in perspective, both sides of the road
const house=(q,col,roof,win)=>{const [x0,x1,yt0,yt1,yb0,yb1]=q;const f=(u,v)=>{const x=lerp(x0,x1,u),t=lerp(yt0,yt1,u),b=lerp(yb0,yb1,u);return[x,lerp(t,b,v)]};const poly=(pts,fill,w=9,ink=1)=>{c.beginPath();pts.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();if(ink){c.lineJoin='round';c.strokeStyle=K;c.lineWidth=w;c.stroke();}};
poly([f(0,0),f(1,0),f(1,1),f(0,1)],lg(c,x0,0,x1,0,[0,col[0]],[1,col[1]]));poly([f(-.07,.02),f(.5,-.42),f(1.07,.02)],lg(c,x0,0,x1,0,[0,roof[0]],[1,roof[1]]));for(let r=0;r<3;r++){c.strokeStyle='rgba(20,0,40,.35)';c.lineWidth=5;c.beginPath();const a=f(.1+r*.13,-.06-r*.1),b=f(.9-r*.13,-.06-r*.1);c.moveTo(...a);c.lineTo(...b);c.stroke();}
for(const[u,v]of[[.12,.14],[.58,.14]]){poly([f(u,v),f(u+.3,v),f(u+.3,v+.3),f(u,v+.3)],win,7);poly([f(u+.04,v+.03),f(u+.12,v+.03),f(u+.06,v+.27),f(u+.03,v+.27)],'rgba(255,255,255,.7)',0,0);const a=f(u+.15,v),b=f(u+.15,v+.3);c.strokeStyle=K;c.lineWidth=5;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}
poly([f(.36,.58),f(.64,.58),f(.64,1),f(.36,1)],roof[1],8);const d=f(.58,.8);c.fillStyle='#ffd23a';c.beginPath();c.arc(d[0],d[1],7,0,7);c.fill();};
house([330,520,470,510,690,684],['#ffd84a','#ff9f1a'],['#ff6a3d','#c22f1c'],'#bff0ff');house([-60,320,330,440,760,706],['#ff8fb0','#f2437a'],['#8a4bff','#4c1fb8'],'#c9f4ff');
house([960,1120,520,500,682,688],['#46d8b0','#17a07e'],['#ffb52e','#d86a0c'],'#c9f4ff');house([1130,1500,470,330,694,740],['#6c78d8','#4a50b0'],['#3b2c86','#241a5c'],'#ffe07a');house([1560,2000,330,200,742,800],['#5a5fb8','#38387e'],['#2c225e','#181040'],'#ffe07a');
const tree=(x,y,s,a='#8df04a',b='#1f9a3c')=>{c.save();c.translate(x,y);c.scale(s,s);shp(c,'M-16 0L-12-90L12-90L16 0Z','#8a4a22',8);shp(c,'M-90-90C-130-120-110-190-60-190C-50-250 50-250 60-190C110-190 130-120 90-90C60-60-60-60-90-90Z',lg(c,-60,-240,60,-60,[0,a],[1,b]),9);ln(c,'M-70-150C-60-190-20-210 10-206',12,'rgba(255,255,200,.75)');c.restore();};
tree(400,700,.7);tree(1070,694,.62);tree(560,690,.4);
// ground
shp(c,'M-20 760L520 684L1000 684L1960 800L1960 1100L-20 1100Z',lg(c,0,690,0,1080,[0,'#7de052'],[1,'#2fa63a']),9);
shp(c,'M-20 960L600 684L830 684L1700 1100L-20 1100Z',lg(c,0,690,W,1080,[0,'#c3bfe0'],[.5,'#9d97c8'],[1,'#5a549a']),10);
c.fillStyle='#fff';for(let i=0;i<4;i++){const a=i/4,b=a+.13,X=v=>lerp(715,560,v*v),Y=v=>lerp(690,1100,v*v),w=v=>lerp(5,60,v*v);c.beginPath();c.moveTo(X(a)-w(a)/2,Y(a));c.lineTo(X(a)+w(a)/2,Y(a));c.lineTo(X(b)+w(b)/2,Y(b));c.lineTo(X(b)-w(b)/2,Y(b));c.fill();}
c.fillStyle=lg(c,1080,0,1500,0,[0,'rgba(22,20,90,0)'],[1,'rgba(18,14,80,.55)']);c.fillRect(1000,0,1000,H);
// ---- money
const bill=(x,y,s,r,b=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);const d=`M-120 ${-54+b}Q-60 ${-74-b} 0 ${-56}T120 ${-54-b}L120 ${54-b}Q60 ${40+b} 0 56T-120 ${54+b}Z`;shp(c,d,lg(c,-120,-54,120,54,[0,'#b6ff8a'],[.5,'#4fdc5e'],[1,'#17994a']),10,q=>{q.strokeStyle='#0c7a38';q.lineWidth=6;q.strokeRect(-100,-38,200,76);q.beginPath();q.ellipse(0,0,34,34,0,0,7);q.fillStyle='#e6ffd6';q.fill();q.stroke();q.fillStyle='#0c7a38';q.font='58px Titan';q.textAlign='center';q.textBaseline='middle';q.fillText('$',0,3);ln(q,'M-108-44L-60-50',9,'rgba(255,255,255,.85)');});c.restore();};
for(const a of[[90,120,.62,-.5,14],[250,70,.42,.5,-10],[80,520,.5,.7,10],[960,300,.5,-.6,12],[330,250,.36,1.1,8],[1080,250,.34,.4,-8],[40,820,.8,-.35,16],[930,60,.36,-.9,8]])bill(...a);
// ---- GRANDMA
const M=createCanvas(W,H),m=M.getContext('2d');{
// bun + back hair
shp(m,'M1400 150C1340 130 1330 50 1400 24C1470 0 1530 40 1524 100C1520 150 1460 168 1400 150Z',lg(m,1340,20,1520,150,[0,'#ffffff'],[1,'#a9a6cf']),13,q=>{ln(q,'M1370 110C1400 60 1450 50 1500 80',8,'#8f8cb8');ln(q,'M1380 60C1410 36 1450 34 1480 46',14,'#ffffff');});
shp(m,'M1196 400C1180 250 1290 130 1440 130C1600 130 1700 250 1684 410C1690 500 1660 560 1620 590L1260 590C1216 560 1190 490 1196 400Z',lg(m,1200,150,1680,560,[0,'#f4f3ff'],[1,'#9f9bc8']),13);
shp(m,'M1372 600L1368 740L1512 740L1508 600Z','#e7a583',12);
// cardigan
shp(m,'M1350 700C1240 716 1170 780 1150 880L1120 1100L1780 1100L1750 880C1730 770 1650 716 1530 700C1500 760 1390 760 1350 700Z',lg(m,1150,700,1760,1080,[0,'#d3a2ff'],[.5,'#9a55e6'],[1,'#5a249c']),14,q=>{ln(q,'M1210 850C1230 930 1220 1000 1204 1090',9,'rgba(50,10,110,.5)');ln(q,'M1184 830C1210 786 1250 762 1296 750',14,'rgba(245,228,255,.9)');for(let i=0;i<4;i++){q.beginPath();q.arc(1440,820+i*76,14,0,7);q.fillStyle='#ffd23a';q.fill();q.lineWidth=6;q.strokeStyle=K;q.stroke();}});
for(const z of[-1,1])shp(m,`M1440 742C${1440+z*30} 790 ${1440+z*90} 796 ${1440+z*120} 730L${1440+z*84} 690C${1440+z*60} 730 ${1440+z*20} 742 1440 742Z`,'#fffaf0',11);
// face
shp(m,'M1246 400C1240 530 1300 656 1440 660C1580 656 1640 530 1634 400C1630 270 1550 210 1440 210C1330 210 1250 270 1246 400Z',rg(m,1410,410,30,1440,440,260,[0,'#fff1e2'],[.6,'#ffdcc0'],[1,'#e9a78a']),13,q=>{q.fillStyle='rgba(200,110,90,.28)';q.fill(P('M1590 380C1590 540 1540 620 1430 655L1560 680L1680 560L1680 340Z'));});
blush(m,1318,556,.8);blush(m,1566,556,.8);
ln(m,'M1296 604C1310 612 1322 612 1332 604',6,'#c98a72');ln(m,'M1588 604C1574 612 1562 612 1552 604',6,'#c98a72');ln(m,'M1400 296Q1440 284 1484 296',6,'#d9a184');ln(m,'M1408 272Q1440 262 1476 272',6,'#d9a184');
for(const [x,y,s] of [[1354,456,-1],[1530,456,1]]){const e=new Path2D();e.ellipse(x,y,50,60,0,0,7);shp(m,e,'#fff',7,q=>{q.fillStyle='#4a2c86';q.beginPath();q.ellipse(x-14,y+10,27,36,0,0,7);q.fill();q.fillStyle=K;q.beginPath();q.ellipse(x-15,y+9,15,21,0,0,7);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(x-24,y-8,10,0,7);q.fill();q.fillStyle='rgba(110,205,255,.9)';q.beginPath();q.ellipse(x,y+60,50,24,0,0,7);q.fill();});br(m,x-60,y-22,x,y-84,x+60,y-22,17);
 m.lineWidth=20;m.strokeStyle=K;m.beginPath();m.roundRect(x-78,y-72,156,142,46);m.stroke();m.lineWidth=9;m.strokeStyle='#ffcf45';m.stroke();ln(m,`M${x-52} ${y+40}L${x-20} ${y+58}`,8,'rgba(255,255,255,.95)');}
ln(m,'M1432 446Q1442 436 1452 446',18);ln(m,'M1432 446Q1442 436 1452 446',8,'#ffcf45');
// worried brows
br(m,1290,372,1340,318,1402,336,20,'#8f8cb8');br(m,1482,336,1546,318,1596,372,20,'#8f8cb8');
ln(m,'M1436 512C1424 530 1428 542 1446 542',7,'#c0705a');br(m,1392,602,1440,566,1490,602,14);
drop(m,1318,574,.62,.1);drop(m,1566,574,.62,-.1);
// front hair sweep
shp(m,'M1440 214C1360 250 1290 290 1252 396C1230 330 1240 240 1310 186C1390 130 1500 130 1574 186C1640 240 1650 330 1630 396C1590 290 1520 250 1440 214Z',lg(m,1240,140,1640,400,[0,'#ffffff'],[1,'#a9a6cf']),12,q=>{ln(q,'M1290 250C1330 200 1390 170 1440 170',18,'#ffffff');ln(q,'M1440 200C1520 222 1580 270 1610 330',8,'#8f8cb8');ln(q,'M1420 206C1350 240 1296 280 1270 340',8,'#8f8cb8');});
// sling
shp(m,'M1330 740L1376 724L1640 930C1590 1030 1360 1040 1250 960Z',lg(m,1250,740,1640,1030,[0,'#ffffff'],[1,'#c9c6ea']),14,q=>{ln(q,'M1290 960C1390 1010 1530 1000 1606 930',8,'#a9a6cf');ln(q,'M1350 760L1600 940',8,'#d9d6f2');});
for(const [x,y] of [[1246,884],[1230,914],[1232,946]])cap(m,[[1290,y+8],[x,y]],30,'#ffdcc0',9);
}

// soaked, under her own storm
{const o=createCanvas(W,H),d=o.getContext('2d');d.translate(1490,1100);d.scale(.86,.86);d.translate(-1440,-1100);d.drawImage(M,0,0);d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-atop';d.fillStyle=lg(d,1200,0,1800,0,[0,'rgba(60,110,255,.05)'],[1,'rgba(20,20,130,.42)']);d.fillRect(0,0,W,H);d.globalCompositeOperation='source-over';
const w=createCanvas(W,H),v=w.getContext('2d');for(let a=0;a<30;a++)v.drawImage(o,Math.cos(a/30*6.283)*9,Math.sin(a/30*6.283)*9);v.globalCompositeOperation='source-in';v.fillStyle='#d8ecff';v.fillRect(0,0,W,H);c.save();c.shadowColor='rgba(0,0,60,.7)';c.shadowBlur=30;c.drawImage(w,0,0);c.restore();c.drawImage(o,0,0);
for(const[x,y,k]of[[1262,520,.42],[1716,560,.46],[1300,300,.4],[1690,330,.42],[1240,860,.5],[1770,900,.5]])drop(c,x,y,k);}
for(let i=0;i<70;i++){const x=1190+640*hash(i),y=250+860*hash(i+50),L=44+40*hash(i+9);if(x>1310&&x<1670&&y>330&&y<700)continue;ln(c,`M${x} ${y}L${x-14} ${y+L}`,9,'rgba(10,20,90,.55)');ln(c,`M${x} ${y}L${x-14} ${y+L}`,5,'#9fe0ff');}
shp(c,'M1800 236L1716 372L1776 372L1728 500L1888 336L1822 336L1876 236Z','#ffe92e',11);
{const d='M1210 220C1130 210 1130 110 1212 104C1220 20 1340-10 1396 44C1440-30 1600-30 1634 44C1710 0 1810 40 1806 116C1880 130 1880 226 1800 232C1760 280 1660 276 1630 244C1580 290 1470 290 1430 246C1380 284 1250 280 1210 220Z';shp(c,d,lg(c,0,0,0,270,[0,'#8f95d8'],[.5,'#5358a8'],[1,'#25245f']),14,q=>{ln(q,'M1244 130C1250 70 1310 50 1352 70',20,'rgba(215,222,255,.8)');ln(q,'M1470 60C1510 24 1570 26 1600 50',18,'rgba(215,222,255,.7)');ln(q,'M1300 220C1340 244 1390 240 1420 214',10,'rgba(15,12,60,.5)');ln(q,'M1500 226C1550 250 1600 244 1630 210',10,'rgba(15,12,60,.5)');});}
// ---- her luck, a golden ribbon into him
{const at=v=>{const u=1-v;return[u*u*u*1330+3*u*u*v*1190+3*u*v*v*1130+v*v*v*800,u*u*u*800+3*u*u*v*560+3*u*v*v*820+v*v*v*560]};for(const[w,k]of[[120,'rgba(255,200,30,.28)'],[74,'rgba(255,214,50,.55)'],[36,'rgba(255,244,150,.95)']]){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let i=0;i<=40;i++)c.lineTo(...at(i/40));c.stroke();}
for(let i=0;i<60;i++){const p=at(hash(i)),x=p[0]+(hash(i+3)-.5)*130,y=p[1]+(hash(i+6)-.5)*130,r=8+20*hash(i+9)**2;c.fillStyle='#fffbd0';c.strokeStyle='#ff9d00';c.lineWidth=3;c.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.34:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}c.closePath();c.fill();c.stroke();}}
// ---- HIM, running at the camera
const Z=createCanvas(W,H),h=Z.getContext('2d');{
const tube=(d,w,cols,hi,sh)=>{ln(h,d,w+30);h.lineCap=h.lineJoin='round';h.strokeStyle=cols;h.lineWidth=w;h.stroke(P(d));if(sh)ln(h,sh[0],sh[1],'rgba(4,6,70,.42)');if(hi)ln(h,hi[0],hi[1],'rgba(170,215,255,.9)');};
const wh='#ffffff';
// back leg
tube('M560 850Q400 900 330 800',116,lg(h,300,780,600,900,[0,'#2a3fb8'],[1,'#13206e']),['M520 822Q420 850 366 786',12],null);
h.save();h.translate(300,742);h.rotate(-1.0);shp(h,'M-70 40C-80-10-50-50 0-52C60-50 120-20 130 30C134 52 120 60 100 60L-50 60C-64 60-68 54-70 40Z',lg(h,0,-50,0,60,[0,'#ffffff'],[1,'#bcd0ff']),13);shp(h,'M-72 40L132 36C140 64 120 74 100 74L-50 74C-70 74-76 60-72 40Z','#ff3d5a',11);ln(h,'M10-40L40-14M-14-34L16-6',10,'#0a49e6');h.restore();
// hood
shp(h,'M420 520C370 600 400 700 480 730L820 730C900 700 920 600 870 520Z',lg(h,0,520,0,730,[0,'#0a3fd0'],[1,'#031a78']),15);
// left arm with cash
tube('M500 690Q300 800 236 600',124,lg(h,230,600,500,720,[0,'#3f8dff'],[1,'#0a3fd6']),['M462 668Q330 730 268 590',18],['M480 740Q300 830 226 690',20]);
// torso
shp(h,'M486 630C430 690 440 800 452 890C560 930 760 930 856 890C872 800 870 690 810 630Z',lg(h,450,640,860,900,[0,'#3f8dff'],[.45,'#0a49e6'],[1,'#04208f']),15,q=>{ln(q,'M484 690C474 740 476 790 484 830',20,'rgba(170,215,255,.9)');ln(q,'M800 700C826 760 820 820 806 880',14,'rgba(2,14,90,.55)');ln(q,'M560 860C600 846 640 850 660 868',9,'rgba(2,14,90,.55)');q.strokeStyle='#38e0ff';q.lineWidth=8;q.setLineDash([18,12]);q.stroke(P('M560 800L540 880M730 800L760 880M560 800L730 800'));q.setLineDash([]);});
shp(h,'M530 640C580 740 730 740 780 640C760 700 700 720 654 720C600 720 550 700 530 640Z','#0532b4',11);
for(const a of['M590 712C560 760 600 780 566 830','M720 712C760 750 730 780 770 820']){ln(h,a,36);ln(h,a,17,'#38e0ff');ln(h,a,5,'#d5fbff');}
// right arm, fist up
tube('M812 690Q990 800 1010 610',124,lg(h,800,700,1020,600,[0,'#0a49e6'],[1,'#3f8dff']),['M850 672Q950 720 976 600',18],['M830 744Q1000 830 1040 680',20]);
ln(h,'M944 590L1072 606',60);ln(h,'M944 590L1072 606',37,'#2a6bff');
for(const f of[[[960,520],[950,460],[978,440]],[[992,512],[986,446],[1012,430]],[[1024,514],[1024,450],[1048,440]],[[1054,524],[1062,470],[1080,462]]])cap(h,f,40,wh,11);h.beginPath();h.ellipse(1010,536,62,52,0,0,7);h.fillStyle=wh;h.fill();ln(h,'M950 530C948 566 966 580 984 582',11);ln(h,'M1072 530C1074 566 1056 584 1036 588',11);cap(h,[[966,556],[1000,520],[1046,520]],36,wh,11);
// cash fan + left hand
{const cc=c;const fan=(x,y,r)=>{h.save();h.translate(214,560);h.rotate(r);shp(h,'M-52-210L52-210L46-10L-46-10Z',lg(h,0,-210,0,0,[0,'#b6ff8a'],[.6,'#4fdc5e'],[1,'#17994a']),10,q=>{q.strokeStyle='#0c7a38';q.lineWidth=5;q.strokeRect(-38,-194,76,170);q.beginPath();q.arc(0,-120,26,0,7);q.fillStyle='#e6ffd6';q.fill();q.stroke();q.fillStyle='#0c7a38';q.font='44px Titan';q.textAlign='center';q.textBaseline='middle';q.fillText('$',0,-118);});h.restore();};for(let i=0;i<6;i++)fan(0,0,-1.05+i*.4);}
ln(h,'M176 612L296 590',60);ln(h,'M176 612L296 590',37,'#2a6bff');for(const f of[[[186,556],[170,520],[196,500]],[[214,550],[204,508],[228,494]],[[242,550],[238,510],[260,500]],[[266,558],[272,526],[288,516]]])cap(h,f,36,wh,11);h.beginPath();h.ellipse(228,564,56,44,-.1,0,7);h.fillStyle=wh;h.fill();ln(h,'M172 562C172 590 190 602 206 602',11);
// front leg and the big shoe
tube('M740 880Q860 830 900 900',134,lg(h,720,860,940,920,[0,'#2a3fb8'],[1,'#13206e']),['M752 836Q850 800 900 850',14],null);
h.save();h.translate(975,930);h.rotate(-.42);const S1='M-160 10C-170-70-90-122 0-122C110-122 176-60 172 14C168 92 90 124 0 124C-90 124-152 90-160 10Z';shp(h,'M-150-20C-160-130-70-176 10-170C110-166 186-110 184-20L160 30L-150 30Z',lg(h,0,-170,0,20,[0,'#ffffff'],[1,'#b9ccff']),15,q=>{ln(q,'M-100-110C-60-150-10-154 30-150',14,'#fff');ln(q,'M-120-60L150-70',22,'#0a49e6');});shp(h,S1,lg(h,0,-120,0,120,[0,'#ff6a7e'],[1,'#c4142f']),16,q=>{q.strokeStyle='rgba(90,0,30,.65)';q.lineWidth=13;for(let i=-3;i<4;i++){q.beginPath();q.moveTo(-170,i*42-10);q.lineTo(-90,i*42+20);q.lineTo(-20,i*42-10);q.lineTo(50,i*42+20);q.lineTo(120,i*42-10);q.lineTo(190,i*42+20);q.stroke();}ln(q,'M-130-30C-116-80-70-100-20-102',13,'rgba(255,225,230,.9)');});h.restore();
// head
const hx=644,hy=372,R=262,hd=new Path2D();hd.ellipse(hx,hy,R,R*.985,-.05,0,7);
shp(h,hd,rg(h,596,280,40,hx,hy,R,[0,'#ffffff'],[.6,'#fbfaff'],[.86,'#d6d5fa'],[1,'#a5a2ec']),17,q=>{q.fillStyle='rgba(110,110,230,.42)';q.beginPath();q.arc(hx,hy,R+16,0,7);q.arc(hx+36,hy-34,R-8,0,7,true);q.fill('evenodd');ln(q,'M428 300C446 226 494 168 560 144',22,'#fff');ln(q,'M414 348L416 332',20,'#fff');q.strokeStyle='rgba(255,214,60,.95)';q.lineWidth=26;q.beginPath();q.arc(hx,hy,R-15,-.9,.7);q.stroke();});
blush(h,478,470,.95);blush(h,838,452,.85);
// smug half-lidded eyes
for(const[x,y,rx,ry,lid]of[[590,338,86,104,.44],[762,328,76,98,.40]]){const e=new Path2D();e.ellipse(x,y,rx,ry,.03,0,7);shp(h,e,'#fff',13,q=>{q.fillStyle=K;q.beginPath();q.ellipse(x+24,y+18,33,42,0,0,7);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(x+12,y+10,12,0,7);q.fill();q.beginPath();q.arc(x+36,y+36,6,0,7);q.fill();const L=y-ry+ry*2*lid;q.fillStyle='#e6e4ff';q.beginPath();q.moveTo(x-130,y-140);q.lineTo(x+130,y-140);q.lineTo(x+rx,L+2);q.quadraticCurveTo(x,L-20,x-rx,L+6);q.lineTo(x-130,L+6);q.fill();});const Y=y-ry+ry*2*lid;ln(h,`M${x-rx+1} ${Y+6}Q${x} ${Y-20} ${x+rx-1} ${Y+2}`,14);}
br(h,470,236,560,186,682,250,36);br(h,712,196,786,96,872,190,34);
// grin
shp(h,'M556 486C640 520 760 508 836 444C846 540 780 598 700 602C620 604 566 566 556 486Z',lg(h,0,470,0,604,[0,'#4a0420'],[1,'#a3123c']),13,q=>{q.fillStyle='#fff';q.fill(P('M548 478C640 520 760 508 842 436L838 492C760 548 640 556 562 526Z'));q.strokeStyle='rgba(120,120,190,.6)';q.lineWidth=5;for(const x of[620,680,740,794]){q.beginPath();q.moveTo(x,480);q.lineTo(x+2,556);q.stroke();}q.fillStyle='#ff5d7c';q.beginPath();q.ellipse(706,612,66,36,-.1,0,7);q.fill();});ln(h,'M540 476Q548 496 568 500',9);ln(h,'M828 446Q846 444 850 428',9);
const st=(x,y,r)=>{h.fillStyle='#fff';h.strokeStyle='#ffb300';h.lineWidth=5;h.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.26:r;h.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}h.closePath();h.stroke();h.fill();};st(806,500,44);
}
{const o=createCanvas(W,H),d=o.getContext('2d');for(let a=0;a<32;a++)d.drawImage(Z,Math.cos(a/32*6.283)*11,Math.sin(a/32*6.283)*11);d.globalCompositeOperation='source-in';d.fillStyle='#fff';d.fillRect(0,0,W,H);c.save();c.shadowColor='rgba(0,10,80,.6)';c.shadowBlur=36;c.shadowOffsetY=10;c.drawImage(o,0,0);c.restore();c.drawImage(Z,0,0);}
for(const a of[[110,960,.95,.3,18],[1200,1010,.6,-.5,12],[540,1010,.75,-.12,16]])bill(...a);
for(const[x,y,r]of[[380,130,26],[150,330,20],[900,180,22],[1120,430,18],[350,980,22]]){c.fillStyle='#fff';c.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.24:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}c.fill();}
// ---- labels
const lab=(s,x,y,sz,f0,f1,rot)=>{c.save();c.translate(x,y);c.rotate(rot);c.font=`${sz}px Titan`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=K;c.lineWidth=sz*.26;c.strokeText(s,0,sz*.05);c.strokeStyle='#fff';c.lineWidth=sz*.09;c.strokeText(s,0,0);c.fillStyle=lg(c,0,-sz*.4,0,sz*.4,[0,f0],[.5,f1],[1,f1]);c.fillText(s,0,0);c.restore();};
lab('+LUCK',215,300-120,128,'#f6ff7a','#38d62e',-.12);lab('-LUCK',1500,136,140,'#ff9a9a','#f0122f',.04);
fs.writeFileSync('/mnt/user-data/outputs/Stolen Luck Thumbnail.jpg',cv.toBuffer('image/jpeg',94));
