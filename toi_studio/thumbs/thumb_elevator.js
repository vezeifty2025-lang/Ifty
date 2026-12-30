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
const star=(x,y,r)=>{c.fillStyle='#fff';c.strokeStyle='#ffb300';c.lineWidth=5;c.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,R=n%2?r*.27:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);}c.closePath();c.stroke();c.fill();};

// ===== split sky-hall: bright young side, sunset old side
const wall=(clip,a,b,s1)=>{c.save();c.clip(P(clip));c.fillStyle=lg(c,0,0,0,1000,[0,a],[1,b]);c.fillRect(0,0,W,H);for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,.13)';c.fillRect(i*150+20,0,72,H);}c.restore();};
wall('M0 0L960 0L960 1080L0 1080Z','#38d3ff','#0a8fe0');wall('M960 0L1920 0L1920 1080L960 1080Z','#ff5aa8','#ffa03a');
const rays=(x,y,x0,x1,col)=>{c.save();c.beginPath();c.rect(x0,0,x1-x0,H);c.clip();for(let i=0;i<24;i+=2){const a=i*Math.PI/12;c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+1900*Math.cos(a),y+1900*Math.sin(a));c.lineTo(x+1900*Math.cos(a+.13),y+1900*Math.sin(a+.13));c.fill();}c.restore();};
rays(960,560,0,960,'rgba(255,255,255,.16)');rays(960,560,960,1920,'rgba(255,240,140,.22)');
// ===== characters: same boy at 10 and at 80 (origin = head centre)
function guy(h,old){const R=246,hx=0,hy=0;
shp(h,'M-250 130C-330 170-330 300-280 350L280 350C340 300 330 170 250 130Z',lg(h,0,110,0,350,[0,'#1238e8'],[1,'#071a8a']),13);
shp(h,'M-204 240C-300 290-340 380-350 640L350 640C340 380 300 290 204 240C130 320-130 320-204 240Z',lg(h,-320,240,300,460,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),14);
for(const a of['M-70 296C-78 330-66 350-74 400','M70 296C78 330 66 350 74 400']){ln(h,a,34);ln(h,a,17,'#5df0ff');}
const hd=new Path2D();hd.ellipse(hx,hy,R,R*.99,0,0,7);
shp(h,hd,rg(h,-50,-100,60,0,0,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),14,q=>{q.fillStyle='rgba(150,120,225,.42)';q.beginPath();q.arc(0,0,R+20,0,7);q.arc(-30,-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M-186-100C-160-160-118-200-64-216',15,'#fff');
 if(old)for(const y of[-176,-146])ln(q,`M-84 ${y}Q0 ${y-20} 84 ${y}`,7,'#a08cc8');});
const L=old?40:-6;
for(const x of[-88,88]){h.save();h.translate(x,-6);const rx=78,ry=84;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#e9e0fb';h.fill();h.save();h.clip();h.fillStyle='#fff';h.fillRect(-100,old?-100:0,200,240);h.fillStyle=K;const px=old?-26:26;h.beginPath();h.ellipse(px,old?8:30,old?27:25,old?34:30,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(px-8,old?-4:22,9,0,7);h.fill();if(!old){h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,110);}h.restore();h.lineWidth=10;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();if(!old){h.lineWidth=12;h.beginPath();h.moveTo(-rx+2,0);h.lineTo(rx-2,0);h.stroke();}h.restore();}
if(old){for(const z of[-1,1]){const d=z<0?'M-176-104Q-120-176-24-136L-30-104Q-112-134-168-82Z':'M176-104Q120-176 24-136L30-104Q112-134 168-82Z';shp(h,d,'#f1eefa',9);}
 for(const z of[-1,1])for(const k of[0,24])ln(h,`M${z*188} ${30+k}Q${z*206} ${36+k} ${z*216} ${28+k}`,7,'#a08cc8');
 // beard
 shp(h,'M-150 96C-170 220-110 330 0 392C110 330 170 220 150 96C110 140 60 150 0 128C-60 150-110 140-150 96Z',lg(h,0,90,0,390,[0,'#ffffff'],[1,'#d5cdee']),13,q=>{for(const z of[-70,-25,25,70])ln(q,`M${z} 200Q${z*.9} 270 ${z*.5} 330`,8,'#b8abe0');});
 h.beginPath();h.ellipse(0,140,34,44,0,0,7);h.fillStyle=K;h.fill();h.save();h.clip();h.fillStyle='#ff5a7a';h.beginPath();h.ellipse(0,176,30,20,0,0,7);h.fill();h.restore();
 shp(h,'M0 84C-40 56-100 66-134 116C-90 126-34 124 0 108C34 124 90 126 134 116C100 66 40 56 0 84Z','#ffffff',11);drop(h,232,-150,.75,.5);drop(h,-236,-120,.6,-.5);}
else{br(h,-172,-118,-100,-172,-22,-122,22);br(h,24,-134,100,-190,172,-140,22);ln(h,'M-56 140Q8 190 76 126',12);
 for(const[x,y]of[[-170,112],[-134,122],[128,112],[164,102]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,11,23,0,0,7);h.fill();h.restore();}}
}
c.save();c.translate(330,520);c.scale(1.12,1.12);guy(c,false);c.restore();
c.save();c.translate(1590,470);c.scale(1.12,1.12);guy(c,true);c.restore();
// ===== giant golden elevator panel
c.fillStyle='rgba(20,5,60,.35)';c.fill(P('M690 60L1270 60L1270 1080L690 1080Z'));
{const g=new Path2D();g.roundRect(664,-60,592,1220,60);shp(c,g,lg(c,664,0,1256,1080,[0,'#fff3a8'],[.35,'#ffc21f'],[.6,'#ffe679'],[1,'#e88a00']),18);const q=new Path2D();q.roundRect(696,-30,528,1160,44);c.strokeStyle='rgba(140,70,0,.45)';c.lineWidth=8;c.stroke(q);}
const btn=(x,y,r,s,on,fs)=>{if(on){c.fillStyle=rg(c,x,y,r*.6,x,y,r*1.55,[0,'rgba(255,60,40,.95)'],[1,'rgba(255,60,40,0)']);c.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2);}c.beginPath();c.arc(x,y+14,r,0,7);c.fillStyle='#8a4a00';c.fill();c.lineWidth=13;c.strokeStyle=K;c.stroke();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=on?rg(c,x-r*.3,y-r*.4,10,x,y,r,[0,'#ff9a6a'],[1,'#f0122f']):rg(c,x-r*.3,y-r*.4,10,x,y,r,[0,'#fff'],[1,'#ddd3f2']);c.fill();c.lineWidth=14;c.stroke();ln(c,`M${x-r*.62} ${y-r*.42}Q${x-r*.4} ${y-r*.72} ${x-r*.08} ${y-r*.78}`,11,'rgba(255,255,255,.9)');T(c,s,x,y+fs*.08,fs,on?'#fff':K,on?{w:26}:{});};
{const d=new Path2D();d.roundRect(738,40,444,170,34);shp(c,d,'#2a0f3e',14);T(c,'AGE',1010,136,150,'#ff5a3a',{});for(const[y]of[[0]]){shp(c,'M768 166L822 78L876 166Z','#ff5a3a',0);}}
btn(826,372,122,'10',0,150);btn(1094,372,122,'30',0,150);btn(960,786,226,'80',1,280);
// ===== boy's hand on 80
{const tube=(d,w,f)=>{ln(c,d,w+26);c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(P(d));};
tube('M250 1120Q420 1130 590 1000',120,lg(c,250,900,600,1120,[0,'#2a5cff'],[1,'#0a2cd0']));ln(c,'M560 950Q600 990 622 1050',12);
for(const i of[2,1,0])cap(c,[[690,985+i*30],[748,1000+i*28]],38,'#f8f3ff',11);
c.beginPath();c.ellipse(660,985,58,66,-.4,0,7);c.fillStyle='#f8f3ff';c.fill();c.lineWidth=12;c.strokeStyle=K;c.stroke();cap(c,[[690,950],[806,898]],44,'#f8f3ff',12);c.beginPath();c.ellipse(672,978,40,40,0,0,7);c.fillStyle='#f8f3ff';c.fill();cap(c,[[640,930],[668,880]],36,'#f8f3ff',11);c.beginPath();c.ellipse(655,950,30,30,0,0,7);c.fillStyle='#f8f3ff';c.fill();}
star(620,150,30);star(1310,130,30);star(120,170,24);
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',94));
