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
// ===== library wall
c.fillStyle=lg(c,0,0,0,900,[0,'#ffe27a'],[.6,'#ffc04a'],[1,'#ff9a3a']);c.fillRect(0,0,W,H);
for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,.12)';c.fillRect(i*150+20,0,72,H);}
{// round window, left
c.beginPath();c.arc(150,300,190,0,7);c.fillStyle='#fff3d8';c.fill();c.lineWidth=13;c.strokeStyle=K;c.stroke();c.save();c.beginPath();c.arc(150,300,156,0,7);c.clip();c.fillStyle=lg(c,0,140,0,460,[0,'#2f9bff'],[1,'#c4f2ff']);c.fillRect(-20,130,340,340);c.fillStyle='#fff';for(const[a,b,r]of[[70,280,30],[110,262,44],[156,282,32]]){c.beginPath();c.arc(a,b,r,0,7);c.fill();}for(const[x,y,r,k]of[[40,450,80,'#1f9e2e'],[170,460,90,'#35c23a'],[280,440,70,'#1f9e2e']]){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=k;c.fill();}c.restore();c.beginPath();c.arc(150,300,156,0,7);c.lineWidth=9;c.stroke();}
c.fillStyle=rg(c,900,620,60,900,620,700,[0,'rgba(255,255,220,.9)'],[1,'rgba(255,240,160,0)']);c.fillRect(0,0,W,H);
// ===== the janitor, holding it all up
{const h=c,g='#6fa39c',gd='#3f6f6c';h.save();h.translate(0,44);
shp(h,'M930 1100C930 930 990 850 1110 820L1370 820C1490 850 1550 930 1560 1100Z',lg(h,930,820,1560,1080,[0,'#8cc4ba'],[.5,g],[1,gd]),13,q=>{q.fillStyle='rgba(10,50,60,.35)';q.fill(P('M1440 840C1500 900 1500 1000 1490 1100L1600 1100L1580 860Z'));});
shp(h,'M1110 826L1236 900L1190 960L1090 880Z','#a8d8cc',10);shp(h,'M1370 826L1244 900L1290 960L1390 880Z','#a8d8cc',10);
shp(h,'M1262 926L1448 926L1448 1000L1262 1000Z','#fffdf4',9);T(h,'MR. GRAY',1355,965,33,K);
const hx=1240,hy=640,R=208,hd=new Path2D();hd.arc(hx,hy,R,0,7);
shp(h,hd,rg(h,1190,560,50,hx,hy,R*1.03,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d5c8f2']),13,q=>{q.fillStyle='rgba(150,120,225,.42)';q.beginPath();q.arc(hx,hy,R+20,0,7);q.arc(hx-26,hy-20,R-4,0,7,true);q.fill('evenodd');});
// eyes on the boy, wide
for(const[x,rx]of[[1158,62],[1300,60]]){h.save();h.translate(x,640);const e=new Path2D();e.ellipse(0,0,rx,72,0,0,7);shp(h,e,'#fff',9);h.fillStyle=K;h.beginPath();h.ellipse(-24,8,24,32,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-33,-4,9,0,7);h.fill();h.restore();}
br(h,1090,556,1150,500,1226,570,24,'#cfc8e4');br(h,1246,566,1318,494,1378,560,24,'#cfc8e4');ln(h,'M1092 562Q1150 512 1222 576',5);ln(h,'M1250 572Q1318 506 1376 566',5);
shp(h,'M1218 722C1180 690 1120 708 1092 764C1130 776 1190 776 1220 750C1250 776 1312 776 1350 762C1322 706 1258 690 1218 722Z','#e9e4f4',9);
blush(h,1096,716,.6);blush(h,1376,712,.6);ln(h,'M1392 600L1412 592',6,'#8d7ab8');ln(h,'M1396 626L1420 624',6,'#8d7ab8');
// cap
shp(h,'M1026 556C1010 400 1120 350 1246 352C1390 354 1470 430 1452 566C1330 500 1150 496 1026 556Z',lg(h,1030,350,1450,560,[0,'#9fb0bc'],[1,'#56636e']),13,q=>{ln(q,'M1240 350Q1150 420 1130 520',7,'rgba(20,20,50,.35)');ln(q,'M1250 350Q1370 420 1386 520',7,'rgba(20,20,50,.35)');});
shp(h,'M1004 570C1070 480 1330 470 1420 560C1300 540 1130 548 1004 570Z','#3f4b56',12);
drop(h,1470,520,.62,.5);drop(h,1010,470,.5,-.5);h.restore();}
// ===== boy
{const h=c;
shp(h,'M150 760C70 800 70 930 120 980L680 980C740 930 730 800 650 760Z',lg(h,0,740,0,980,[0,'#1238e8'],[1,'#071a8a']),12);
shp(h,'M196 880C120 920 70 1000 60 1100L740 1100C730 1000 690 920 604 880C530 960 270 960 196 880Z',lg(h,80,880,700,1080,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),13);
for(const[a,tx,ty]of[['M330 936C322 960 330 970 326 990',326,985],['M470 936C478 960 470 970 474 990',474,985]]){ln(h,a,32);ln(h,a,16,'#5df0ff');}
const hx=400,hy=640,R=246,hd=new Path2D();hd.ellipse(hx,hy,R,R*.99,-.06,0,7);
shp(h,hd,rg(h,350,540,60,hx,hy,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),13,q=>{q.fillStyle='rgba(150,120,225,.45)';q.beginPath();q.arc(hx,hy,R+20,0,7);q.arc(hx-30,hy-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M214 540C240 480 282 440 336 424',15,'#fff');});
for(const[x,y,rx,ry]of[[314,640,76,80],[482,632,74,80]]){h.save();h.translate(x,y);h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#e9e0fb';h.fill();h.save();h.clip();h.fillStyle='#fff';h.fillRect(-100,2,200,140);h.fillStyle=K;h.beginPath();h.ellipse(6,30,22,28,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-1,24,7,0,7);h.fill();h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,112);h.restore();h.lineWidth=9;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.lineWidth=11;h.beginPath();h.moveTo(-rx+2,2);h.lineTo(rx-2,2);h.stroke();h.restore();}
br(h,228,530,300,478,380,528,20);br(h,432,520,508,466,574,524,20);
for(const[x,y]of[[236,752],[270,760],[532,744],[566,734]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,10,21,0,0,7);h.fill();h.restore();}
ln(h,'M344 790Q404 832 470 780',11);
// headphones
ln(h,'M160 640C140 330 660 320 640 630',62);ln(h,'M160 640C140 330 660 320 640 630',38,'#ff4d6d');ln(h,'M192 520C222 440 290 398 370 396',9,'rgba(255,255,255,.7)');
for(const x of[148,652]){h.beginPath();h.ellipse(x,650,50,84,0,0,7);h.fillStyle=lg(h,0,570,0,740,[0,'#ff7a92'],[1,'#c81f4a']);h.fill();h.lineWidth=13;h.strokeStyle=K;h.stroke();h.beginPath();h.ellipse(x-10,630,10,34,0,0,7);h.fillStyle='rgba(255,255,255,.6)';h.fill();}
for(const[x,y,s]of[[60,540,1],[110,450,.7]]){h.save();h.translate(x,y);h.scale(s,s);for(const[w,k]of[[26,K],[11,'#fff']]){ln(h,'M-16 34L-16-40L36-52L36 22',w,k);}for(const[a,b]of[[-30,36],[22,24]]){h.beginPath();h.ellipse(a,b,20,15,-.3,0,7);h.fillStyle='#fff';h.fill();h.lineWidth=8;h.strokeStyle=K;h.stroke();}h.restore();}}
{const h=c,tube=(d,w,f)=>{ln(h,d,w+24);h.strokeStyle=f;h.lineWidth=w;h.lineCap=h.lineJoin='round';h.stroke(P(d));};
for(const z of[-1,1]){const X=v=>400+z*v;tube(`M${X(262)} 950Q${X(300)} 1090 ${X(150)} 1040`,96,lg(h,X(300),900,X(100),1080,[0,'#2a5cff'],[1,'#0a2cd0']));}
shp(h,'M400 1000Q330 950 250 966L236 1100L400 1130L564 1100L550 966Q470 950 400 1000Z','#fffdf2',11);ln(h,'M400 1000L400 1100',8);shp(h,'M236 1010L400 1050L564 1010L574 1110L226 1110Z',lg(h,230,0,570,0,[0,'#ff5a9a'],[1,'#c81f6a']),11);
for(const z of[-1,1]){const X=v=>400+z*v;for(let i=0;i<3;i++)cap(h,[[X(168),1000+i*30],[X(112),1002+i*30]],30,'#f8f3ff',9);h.beginPath();h.ellipse(X(178),1034,34,50,0,0,7);h.fillStyle='#f8f3ff';h.fill();ln(h,`M${X(206)} 1000Q${X(216)} 1036 ${X(200)} 1070`,9);}}
// ===== the giant bookcase, falling
{const j=c;j.save();j.translate(2010,508);j.rotate(-1.40);// along +(-y) = length
j.fillStyle='rgba(60,10,0,.25)';j.fillRect(-26,-1810,60,1900);
shp(j,'M0-1810L420-1810L420 80L0 80Z',lg(j,0,0,420,0,[0,'#c4622a'],[1,'#8a3a1a']),16);
const col=['#ff3d5a','#1f8fff','#25c26a','#ffd23a','#9a5cff','#ff8ac0','#fff3d8'];
for(let k=0;k<5;k++){const y=-1772+k*362;shp(j,`M36 ${y}L384 ${y}L384 ${y+320}L36 ${y+320}Z`,'#4a1a24',11);let x=46,i=0;while(x<330){const q=k*17+i,w=48+22*hash(q+3),hh=210+80*hash(q+8);shp(j,`M${x} ${y+318-hh}L${x+w} ${y+318-hh}L${x+w} ${y+318}L${x} ${y+318}Z`,col[Math.floor(hash(q+1)*7)],9,z=>{z.fillStyle='rgba(255,255,255,.45)';z.fillRect(x+9,y+318-hh,9,hh);z.fillStyle='rgba(20,10,40,.25)';z.fillRect(x,y+350-hh,w,14);});x+=w+5;i++;}}
j.restore();}
// ===== the mop that stops it
{const j=c;ln(j,'M842 1100L842 420',58);ln(j,'M842 1100L842 420',34,'#e8a052');ln(j,'M834 1090L834 440',8,'#ffd9a0');
for(const i of[-3,3,-2,2,-1,1,0]){const x=842+i*34;const d=`M${842+i*24} 372Q${x+i*6} 330 ${x+i*20} ${300+Math.abs(i)*12}`;ln(j,d,50);ln(j,d,30,i%2?'#ffffff':'#d9d0f2');}
shp(j,'M726 366L958 366L958 424L726 424Z',lg(j,0,366,0,424,[0,'#ff6a6a'],[1,'#d8242f']),12);
for(const[x,y,r]of[[720,300,0],[964,268,0]]){}
// gloved arm
const tube=(d,w,f)=>{ln(j,d,w+24);j.strokeStyle=f;j.lineWidth=w;j.lineCap=j.lineJoin='round';j.stroke(P(d));};
tube('M1030 1000Q930 1010 900 900',100,lg(j,880,880,1040,1020,[0,'#8cc4ba'],[1,'#5a8f88']));tube('M1000 900Q940 800 906 700',92,lg(j,880,700,1020,900,[0,'#8cc4ba'],[1,'#5a8f88']));
for(const y of[640,850]){const yl='#ffd21f';shp(j,`M868 ${y+30}L960 ${y+20}L968 ${y+80}L880 ${y+90}Z`,'#ffb300',11);for(let i=0;i<4;i++)cap(j,[[880,y-42+i*27],[800,y-40+i*27]],28,yl,9);j.beginPath();j.ellipse(896,y+2,40,62,0,0,7);j.fillStyle=yl;j.fill();j.lineWidth=0;ln(j,`M934 ${y-24}Q944 ${y+6} 926 ${y+44}`,9);ln(j,`M880 ${y-58}Q912 ${y-66} 930 ${y-36}`,9);}}
// impact marks
for(const a of[-2.7,-2.2,-.95,-.45]){const x=842+Math.cos(a)*190,y=350+Math.sin(a)*60;ln(c,`M${x} ${y+60}L${x+Math.cos(a)*60} ${y+60+Math.sin(a)*40}`,24);ln(c,`M${x} ${y+60}L${x+Math.cos(a)*60} ${y+60+Math.sin(a)*40}`,11,'#fff');}
// ===== yellow floor sign with the hook
{const j=c;shp(j,'M1700 560L1800 566L1890 1010L1720 1010Z','#c98a00',12);shp(j,'M1560 556L1762 556L1850 1016L1478 1016Z',lg(j,0,556,0,1016,[0,'#ffe83a'],[1,'#ffb800']),15);T(j,'FOR',1662,630,74,K);T(j,'10',1664,760,190,'#f0122f',{w:26});T(j,'YEARS',1664,916,88,K);}
star(1500,470,26);star(700,470,20);
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',95));
