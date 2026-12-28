const fs=require('fs');const cvs=require('@napi-rs/canvas');cvs.GlobalFonts.registerFromPath(__dirname+'/../fonts/luckiest-guy-latin-400-normal.woff2','Bang');const {Path2D}=cvs;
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
// ================= ROOM
c.fillStyle=lg(c,0,0,W,900,[0,'#27c4e8'],[.55,'#1592d8'],[1,'#0d62b8']);c.fillRect(0,0,W,H);
for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,.055)';c.fillRect(i*150+20,0,72,H);}
// window
{shp(c,'M596 20L1016 20L1016 470L596 470Z','#ffb347',13);c.save();c.beginPath();c.rect(624,48,364,394);c.clip();c.fillStyle=lg(c,0,48,0,442,[0,'#1583ff'],[1,'#a8ecff']);c.fillRect(600,40,420,420);const cd=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#fff';for(const[a,b,r]of[[-60,8,36],[-10,-14,52],[50,4,40]]){c.beginPath();c.arc(a,b,r,0,7);c.fill();}c.fillRect(-80,14,150,30);c.restore();};cd(720,150,.9);cd(930,220,.75);
for(const[x,y,r,k]of[[640,420,90,'#1f9e2e'],[760,440,100,'#35c23a'],[900,425,110,'#1f9e2e'],[1000,440,80,'#35c23a']]){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=k;c.fill();c.fillStyle='rgba(210,255,90,.55)';for(let i=0;i<9;i++){c.beginPath();c.ellipse(x-r*.5+r*hash(i+x),y-r*.8+r*.7*hash(i+y),11,7,.5,0,7);c.fill();}}c.restore();c.strokeStyle=K;c.lineWidth=8;c.strokeRect(624,48,364,394);shp(c,'M794 48L818 48L818 442L794 442Z','#ffb347',7);shp(c,'M572 462L1040 462L1040 500L572 500Z','#ff9a2a',11);
c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.moveTo(640,300);c.lineTo(770,60);c.lineTo(790,60);c.lineTo(790,120);c.lineTo(660,360);c.fill();}
// shelf, right
shp(c,'M1640 150L1960 150L1960 184L1640 184Z','#ff9a2a',10);
for(const[x,k,d,h]of[[1680,'#ff4d6d','#b3173f',96],[1722,'#ffd23a','#d98a00',116],[1764,'#36d07a','#128a48',88]])shp(c,`M${x} ${150-h}L${x+38} ${150-h}L${x+38} 150L${x} 150Z`,lg(c,x,0,x+38,0,[0,k],[1,d]),8);
shp(c,'M1836 90L1916 90L1904 150L1848 150Z',lg(c,1836,0,1916,0,[0,'#ff8a4a'],[1,'#c23f14']),8);for(const[a,b,e]of[[1850,40,-.5],[1876,20,0],[1902,40,.5]]){c.save();c.translate(a,b+30);c.rotate(e);shp(c,'M0 34C-26 10-16-30 0-44C16-30 26 10 0 34Z',lg(c,0,-40,0,30,[0,'#9bff5a'],[1,'#1c9a3a']),7);c.restore();}
// sunlight
c.save();c.globalCompositeOperation='screen';c.fillStyle=lg(c,700,100,1300,900,[0,'rgba(255,246,190,.45)'],[1,'rgba(255,246,190,0)']);c.beginPath();c.moveTo(624,48);c.lineTo(988,48);c.lineTo(1500,900);c.lineTo(900,900);c.fill();c.restore();

c.fillStyle=rg(c,950,600,60,950,600,560,[0,'rgba(255,240,130,.95)'],[.5,'rgba(255,220,70,.5)'],[1,'rgba(255,210,50,0)']);c.fillRect(350,0,1200,1080);
// ================= GRANDMA
{const sk='#ffcf9e';
// back curls
const curl=(x,y,r,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(r/100,r/100);shp(c,'M-98 20C-116-50-60-104 4-100C70-98 112-44 98 22C86 84 30 104-14 98C-60 92-90 66-98 20Z',rg(c,-30,-44,10,0,0,112,[0,'#ffffff'],[.6,'#ece9ff'],[1,'#a39bd8']),9*100/r);br(c,-66,10,-50,-60,20,-66,11*100/r,'#8d84c6',.5);br(c,-34,40,-14,-20,46,-26,9*100/r,'#8d84c6',.5);c.restore();};
curl(1560,112,92,-.2);curl(1650,120,84,.5);
for(const a of[[1390,330,92,-1],[1384,440,84,-1.3],[1790,320,98,.9],[1800,440,88,1.2],[1420,540,66,-1.6],[1772,550,70,1.7],[1450,220,96,-.6],[1730,212,100,.5]])curl(...a);
// body
shp(c,'M1540 640L1536 740L1660 740L1656 640Z','#e79c6a',11);
shp(c,'M1490 700C1400 720 1350 780 1340 880L1330 1100L1900 1100L1880 880C1864 780 1800 716 1706 700C1670 760 1530 760 1490 700Z',lg(c,1340,700,1880,1080,[0,'#ff5fa2'],[.5,'#ec1e79'],[1,'#8e0f55']),13,q=>{q.fillStyle='rgba(90,0,60,.35)';q.fill(P('M1770 760C1830 860 1840 980 1820 1100L1920 1100L1900 780Z'));for(let i=0;i<34;i++){q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.arc(1360+520*hash(i),770+310*hash(i+30),7,0,7);q.fill();}});
shp(c,'M1476 712C1500 780 1560 800 1598 770C1640 800 1700 780 1722 712L1690 690C1660 744 1540 744 1508 690Z','#fff6e0',10);
// face
shp(c,'M1408 400C1404 540 1450 660 1596 668C1742 660 1788 540 1784 400C1780 280 1700 226 1596 226C1492 226 1412 280 1408 400Z',rg(c,1560,420,30,1596,450,240,[0,'#ffe3c0'],[.6,sk],[1,'#f09a62']),12,q=>{q.fillStyle='rgba(205,90,40,.30)';q.fill(P('M1740 360C1746 520 1700 620 1590 662L1720 690L1840 560L1820 330Z'));q.fillStyle='rgba(180,70,40,.26)';q.fill(P('M1380 200L1800 200L1790 352C1720 300 1640 292 1596 322C1540 290 1460 304 1400 356Z'));});
blush(c,1462,558,.85);blush(c,1716,558,.85);
// eyes behind round glasses, looking at the jar
for(const[x,s]of[[1506,-1],[1668,1]]){const y=452,e=new Path2D();e.ellipse(x,y,50,58,0,0,7);shp(c,e,'#fff',6,q=>{q.fillStyle=lg(q,0,y-40,0,y+50,[0,'#5a2a0c'],[1,'#d98a3a']);q.beginPath();q.ellipse(x-18,y+4,29,36,0,0,7);q.fill();q.fillStyle=K;q.beginPath();q.ellipse(x-20,y+3,16,21,0,0,7);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(x-29,y-14,11,0,7);q.fill();q.beginPath();q.arc(x-8,y+20,6,0,7);q.fill();q.fillStyle='rgba(120,215,255,.85)';q.beginPath();q.ellipse(x,y+62,50,22,0,0,7);q.fill();});br(c,x-58,y-24,x,y-92,x+58,y-24,15);
c.beginPath();c.arc(x,y+2,77,0,7);c.strokeStyle=K;c.lineWidth=19;c.stroke();c.strokeStyle='#3b3550';c.lineWidth=7;c.stroke();ln(c,`M${x-52} ${y-26}Q${x-44} ${y-46} ${x-26} ${y-56}`,8,'rgba(255,255,255,.95)');}
ln(c,'M1582 446Q1588 434 1594 446',14);
br(c,1436,350,1494,306,1556,342,22,'#d9d4f5');br(c,1622,342,1684,306,1742,350,22,'#d9d4f5');ln(c,'M1438 356Q1494 322 1552 350',4,'#7d74b8');ln(c,'M1626 350Q1684 322 1738 356',4,'#7d74b8');
ln(c,'M1586 506C1564 530 1570 552 1600 548',8,'#b8562a');
br(c,1524,588,1596,640,1668,584,13);ln(c,'M1514 580L1530 594',6);ln(c,'M1662 590L1678 576',6);ln(c,'M1574 632Q1596 640 1616 632',5,'#c9683a');
drop(c,1452,536,.5,.15);
// fringe curls
for(const a of[[1450,268,70,-.7],[1540,218,78,-.2],[1640,214,80,.3],[1734,264,72,.8]])curl(...a);
// earrings
for(const x of[1402,1792]){c.beginPath();c.arc(x,560,19,0,7);c.fillStyle='#ffd23a';c.fill();c.lineWidth=7;c.strokeStyle=K;c.stroke();}
}

// ================= HIM (behind the table)
{const h=c;
// chair hint
shp(h,'M60 560C60 500 110 480 170 480L560 480C610 480 640 510 640 560L640 960L60 960Z',lg(h,60,0,640,0,[0,'#ff8a3a'],[1,'#c94a12']),13,q=>{q.strokeStyle='rgba(90,20,0,.35)';q.lineWidth=9;q.strokeRect(108,530,484,500);});
// hood
shp(h,'M190 520C130 580 130 680 210 720L560 720C640 690 650 590 590 520Z',lg(h,0,520,0,720,[0,'#1238e8'],[1,'#071a8a']),12);
// torso
shp(h,'M236 640C140 680 90 780 84 960L700 960C700 800 660 690 560 640C500 720 300 720 236 640Z',lg(h,120,640,680,960,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),13,q=>{q.fillStyle='rgba(3,12,90,.42)';q.fill(P('M560 690C600 760 600 860 580 960L720 960L700 760Z'));q.fill(P('M250 760C300 830 300 900 280 960L330 960C350 880 320 800 250 760Z'));ln(q,'M170 740C140 790 130 850 128 900',14,'rgba(150,200,255,.85)');});
shp(h,'M236 640C300 760 500 760 560 640C540 700 470 730 400 730C330 730 260 700 236 640Z','#0a2ccc',10);
for(const[a,tx,ty]of[['M340 716C330 760 344 790 336 826',336,826],['M470 716C480 760 466 790 476 826',476,826]]){ln(h,a,30);ln(h,a,15,'#5df0ff');h.save();h.translate(tx,ty);shp(h,'M-15-8L15-8L15 34C15 46-15 46-15 34Z',lg(h,-15,0,15,0,[0,'#d9ffff'],[1,'#18a8c8']),7);h.restore();}
// head
const hx=398,hy=352,R=238,hd=new Path2D();hd.ellipse(hx,hy,R,R*.99,-.06,0,7);
shp(h,hd,rg(h,350,260,60,hx,hy,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),13,q=>{q.fillStyle='rgba(150,120,225,.45)';q.beginPath();q.arc(hx,hy,R+20,0,7);q.arc(hx-30,hy-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M208 262C230 202 276 158 330 142',15,'#fff');});
// half lids: thin clean lines, small pupils, looking away at the money
for(const[x,y,rx,ry,b]of[[312,344,74,80,0],[474,334,72,80,1]]){h.save();h.translate(x,y);h.rotate(b?-.04:.05);h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#e9e0fb';h.fill();h.save();h.clip();h.fillStyle='#fff';h.fillRect(-100,-14,200,140);h.fillStyle=K;h.beginPath();h.ellipse(-30,8,21,29,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-37,4,7,0,7);h.fill();h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,96);h.restore();h.lineWidth=9;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.lineWidth=11;h.beginPath();h.moveTo(-rx+2,-14);h.lineTo(rx-2,-14);h.stroke();h.restore();}
br(h,228,232,296,180,378,226,20);br(h,430,196,508,128,570,206,20);
for(const[x,y]of[[250,456],[284,462],[520,440],[552,430]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,10,21,0,0,7);h.fill();h.restore();}
// smirk
ln(h,'M334 492C378 528 450 520 496 470',11);ln(h,'M486 462Q500 462 506 480',10);
}
// ================= TABLE
shp(c,'M-20 872L1940 872L1940 1100L-20 1100Z',lg(c,0,872,0,1080,[0,'#ffae45'],[.18,'#f08a22'],[1,'#b9520c']),13,q=>{q.fillStyle='rgba(255,235,170,.8)';q.fillRect(-20,882,1980,13);for(let i=0;i<7;i++)ln(q,`M${-40+i*320} ${950+i%3*36}Q${100+i*320} ${930+i%2*30} ${230+i*320} ${956+i%3*30}`,7,'rgba(120,40,0,.35)');});
// his arms on the table
{const h=c,wh='#f8f3ff',tube=(d,w,f)=>{ln(h,d,w+24);h.strokeStyle=f;h.lineWidth=w;h.lineCap=h.lineJoin='round';h.stroke(P(d));};
// cheek arm
tube('M596 760Q700 900 640 870Q560 800 572 640',104,lg(h,540,640,700,880,[0,'#2a5cff'],[1,'#0a2cd0']));ln(h,'M546 700Q548 780 590 836',13,'rgba(150,200,255,.85)');ln(h,'M516 640L630 628',52);ln(h,'M516 640L630 628',31,'#1f4dff');
for(const f of[[[540,560],[520,520],[540,494]],[[566,552],[554,508],[574,488]],[[594,556],[592,514],[610,498]],[[618,570],[626,536],[638,526]]])cap(h,f,36,wh,9);h.beginPath();h.ellipse(578,584,54,46,0,0,7);h.fillStyle=wh;h.fill();ln(h,'M524 580C522 612 540 628 556 630',9);ln(h,'M632 578C634 606 620 624 606 628',9);
// money arm
tube('M170 760Q70 900 150 880Q230 860 226 800',100,lg(h,80,720,240,900,[0,'#2a5cff'],[1,'#0a2cd0']));ln(h,'M118 790Q84 860 120 872',13,'rgba(150,200,255,.85)');
for(let i=0;i<5;i++){h.save();h.translate(236,716);h.rotate(-.75+i*.36);shp(h,'M-46-196L46-196L42-8L-42-8Z',lg(h,0,-196,0,0,[0,'#a8ff7a'],[.6,'#3ed653'],[1,'#12903e']),9,q=>{q.strokeStyle='#0c7a38';q.lineWidth=5;q.strokeRect(-34,-182,68,164);q.beginPath();q.arc(0,-116,23,0,7);q.fillStyle='#e6ffd6';q.fill();q.stroke();q.fillStyle='#0c7a38';q.font='38px Bang';q.textAlign='center';q.textBaseline='middle';q.fillText('$',0,-113);});h.restore();}
ln(h,'M176 790L284 782',52);ln(h,'M176 790L284 782',31,'#1f4dff');for(const f of[[[194,724],[186,690],[206,672]],[[220,716],[214,680],[234,664]],[[246,716],[244,682],[264,670]],[[268,726],[274,698],[288,690]]])cap(h,f,33,wh,9);h.beginPath();h.ellipse(232,738,52,44,0,0,7);h.fillStyle=wh;h.fill();ln(h,'M180 736C180 762 196 776 212 778',9);ln(h,'M284 734C284 760 270 774 256 778',9);}
// ================= THE GIANT JAR
{const j=c,X=950;j.fillStyle='rgba(70,10,0,.45)';j.beginPath();j.ellipse(X,948,270,30,0,0,7);j.fill();
const D='M808 330L808 372C720 404 700 450 700 520L700 850C700 918 734 942 792 942L1108 942C1166 942 1200 918 1200 850L1200 520C1200 450 1180 404 1092 372L1092 330Z';
shp(j,D,'rgba(200,240,255,.78)',15,q=>{q.fillStyle=lg(q,0,390,0,940,[0,'#fffcd2'],[.22,'#ffe946'],[.65,'#ffb91a'],[1,'#ff7a08']);q.beginPath();q.moveTo(680,960);for(let i=0;i<=30;i++)q.lineTo(680+i*18,416+11*Math.sin(i*.75));q.lineTo(1220,960);q.fill();
for(let i=0;i<30;i++){const x=720+460*hash(i+3),y=440+480*hash(i+17),r=4+12*hash(i+5)**2;q.fillStyle='rgba(255,255,255,.9)';q.beginPath();q.arc(x,y,r,0,7);q.fill();}
q.fillStyle='rgba(190,70,0,.28)';q.fill(P('M1140 380C1180 420 1160 900 1100 960L1230 960L1230 380Z'));q.fillStyle='rgba(255,255,255,.88)';q.beginPath();q.roundRect(732,470,34,300,17);q.fill();q.beginPath();q.roundRect(732,800,34,40,17);q.fill();q.beginPath();q.roundRect(1160,480,14,220,7);q.fill();});
shp(j,'M780 292C780 276 792 268 808 268L1092 268C1108 268 1120 276 1120 292L1120 322C1120 338 1108 346 1092 346L808 346C792 346 780 338 780 322Z',lg(j,780,0,1120,0,[0,'#8fd8ee'],[.3,'#ffffff'],[.7,'#a8e2f2'],[1,'#5aa8c8']),13,q=>{ln(q,'M800 308L1100 308',7,'rgba(30,90,130,.5)');});
j.beginPath();j.ellipse(X,280,142,20,0,0,7);j.fillStyle='#1d6f96';j.fill();j.lineWidth=9;j.strokeStyle=K;j.stroke();
// label
j.save();j.translate(X,650);j.rotate(-.045);shp(j,'M-226-116L226-116L226 116L-226 116Z','#17131f',12);j.strokeStyle='#ffd23a';j.lineWidth=7;j.strokeRect(-206,-96,412,192);T(j,'100%',0,-24,122,'#ffe600');T(j,'LUCK',0,62,70,'#ffffff');j.restore();}
// ================= HER JAR, pouring it all into his
{const j=c,g=P('M1236 236C1150 200 1010 170 984 268L916 268C930 110 1130 110 1262 176Z');j.save();j.shadowColor='rgba(255,220,60,1)';j.shadowBlur=40;j.fillStyle=lg(j,920,0,1260,0,[0,'#ffb81f'],[.5,'#ffe946'],[1,'#fff6a0']);j.fill(g);j.restore();shp(j,g,lg(j,920,0,1260,0,[0,'#ffb81f'],[.5,'#ffe946'],[1,'#fff6a0']),11,q=>ln(q,'M1236 194C1130 146 990 142 952 256',13,'rgba(255,255,255,.9)'));
j.save();j.translate(1352,192);j.rotate(1.27);shp(j,'M-66 96L-66 64C-104 48-108 26-108 0L-108-120C-108-150-90-160-66-160L66-160C90-160 108-150 108-120L108 0C108 26 104 48 66 64L66 96Z','rgba(205,238,255,.82)',12,q=>{q.fillStyle='#ffd52e';q.fill(P('M92-170L130-170L130 110L-66 110L20 40Z'));q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.roundRect(-86,-126,18,110,9);q.fill();});j.restore();
j.save();j.translate(1398,176);j.rotate(-.30);shp(j,'M-58-40L58-40L58 40L-58 40Z','#fff6e0',9);T(j,'0%',0,3,64,'#f0122f');j.restore();
// her arms
const sk='#ffcf9e';ln(j,'M1480 800Q1270 800 1376 440',118);j.strokeStyle=lg(j,1300,440,1470,820,[0,'#ff5fa2'],[1,'#ee2f84']);j.lineWidth=94;j.lineCap='round';j.stroke(P('M1480 800Q1270 800 1376 440'));j.fillStyle='#ee2f84';j.beginPath();j.arc(1496,802,48,0,7);j.fill();ln(j,'M1338 520Q1316 640 1350 716',13,'rgba(255,215,235,.85)');ln(j,'M1322 424L1436 446',50);ln(j,'M1322 424L1436 446',29,'#fff6e0');
for(const f of[[[1360,372],[1318,350],[1296,322]],[[1376,356],[1346,326],[1336,296]],[[1400,350],[1386,318],[1388,290]],[[1424,360],[1428,328],[1438,306]]])cap(j,f,31,sk,9);j.beginPath();j.ellipse(1392,384,48,42,.1,0,7);j.fillStyle=sk;j.fill();ln(j,'M1346 380C1346 404 1352 414 1362 420',9);ln(j,'M1440 386C1438 408 1430 420 1420 426',9);}
{const j=c;ln(j,'M1850 800Q1930 930 1760 922',122);j.strokeStyle=lg(j,1700,0,1900,0,[0,'#e8287f'],[1,'#b8186c']);j.lineWidth=98;j.lineCap='round';j.stroke(P('M1850 800Q1930 930 1760 922'));
shp(j,'M1622 872L1748 866L1756 982L1626 976C1610 940 1610 906 1622 872Z',lg(j,1620,860,1750,980,[0,'#ffffff'],[1,'#d5d0f0']),11,q=>{for(let i=0;i<4;i++)ln(q,`M${1628+i*36} 990L${1660+i*36} 860`,6,'#aaa4d4');});
for(const f of[[[1610,896],[1572,888],[1546,896]],[[1606,922],[1562,920],[1534,930]],[[1610,948],[1570,950],[1546,960]]])cap(j,f,31,'#ffcf9e',9);j.beginPath();j.ellipse(1614,922,26,42,0,0,7);j.fillStyle='#ffcf9e';j.fill();}
for(const[x,y,r]of[[880,190,30],[1080,96,24],[1180,320,20],[760,250,18],[1230,420,22]]){c.fillStyle='#fff';c.strokeStyle='#ffb300';c.lineWidth=5;c.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.27:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}c.closePath();c.stroke();c.fill();}
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',95));
