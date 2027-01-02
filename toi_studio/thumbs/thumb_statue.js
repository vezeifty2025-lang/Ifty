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


// ===== sunny square, pink sky, pastel houses
c.fillStyle=lg(c,0,0,0,760,[0,'#ff7ab8'],[.6,'#ffc0a0'],[1,'#fff0b8']);c.fillRect(0,0,W,H);
c.fillStyle=rg(c,960,420,0,960,420,900,[0,'rgba(255,255,220,.95)'],[1,'rgba(255,255,220,0)']);c.fillRect(0,0,W,H);
const HS=['#3fd0c0','#ffcf4a','#7aa8ff','#ff9a6a','#a88af8','#5ad88a'];
for(let i=0;i<7;i++){const x=i*290-40,h=330+70*hash(i+4),y=800-h,k=HS[i%6];shp(c,`M${x} ${y}L${x+280} ${y}L${x+280} 860L${x} 860Z`,lg(c,0,y,0,860,[0,k],[1,Q.mix(k,'#ffffff',.35)]),9);shp(c,`M${x-16} ${y}L${x+140} ${y-130}L${x+296} ${y}Z`,Q.mix(k,'#a01850',.55),9);for(const a of[44,166])for(const b of[50,190]){const g=new Path2D();g.roundRect(x+a,y+b,70,90,10);shp(c,g,'#e8fbff',7);}}
c.fillStyle='rgba(255,235,200,.34)';c.fillRect(0,0,W,860);
c.fillStyle=lg(c,0,850,0,H,[0,'#ffe0b0'],[1,'#f0a888']);c.fillRect(0,850,W,300);ln(c,`M0 850L${W} 850`,9);
// ===== the girl: half stone, half alive
const girl=h=>{h.save();h.translate(1480,455);h.scale(1.16,1.16);const SK='#ffcfa4';
// hair back
shp(h,'M-238-40C-250-300 250-300 238-40C262 80 250 190 200 236L-200 236C-250 190-262 80-238-40Z',lg(h,-200,-250,200,230,[0,'#ff8a3a'],[1,'#b83c10']),14);
// dress
shp(h,'M-120 250C-290 280-350 420-380 720L380 720C350 420 290 280 120 250Z',lg(h,0,250,0,640,[0,'#ff4458'],[1,'#b0122e']),15);
shp(h,'M-70 190L-70 282L0 330L70 282L70 190Z','#eda878',11);
shp(h,'M-150 250C-170 340-90 390-8 372L0 300L8 372C90 390 170 340 150 250L70 262L0 320L-70 262Z','#ffffff',13);
for(const y of[430,510]){h.beginPath();h.arc(0,y,17,0,7);h.fillStyle='#ffd21f';h.fill();h.lineWidth=9;h.strokeStyle=K;h.stroke();}
// face
shp(h,'M-196-60C-206 110-140 236 0 240C140 236 206 110 196-60C190-210-190-210-196-60Z',rg(h,-40,0,40,0,20,260,[0,'#ffe4c8'],[.7,SK],[1,'#f2a878']),14);
// fringe
shp(h,'M-214-30C-226-240-90-286 0-284C100-286 226-240 214-30C190-100 170-140 140-156C120-126 100-116 70-114C80-132 78-150 70-162C40-122-40-104-120-108C-100-126-96-138-98-152C-150-136-190-96-214-30Z',lg(h,-160,-270,160,-60,[0,'#ffa04a'],[1,'#d8501a']),14);
ln(h,'M-120-230Q-60-262 0-258',13,'rgba(255,230,170,.9)');
// eyes look at the hero
for(const x of[-86,86]){h.save();h.translate(x,16);const rx=62,ry=70;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle='#1f9a6a';h.beginPath();h.arc(-26,10,36,0,7);h.fill();h.fillStyle=K;h.beginPath();h.arc(-28,10,21,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(-38,-4,11,0,7);h.fill();h.restore();h.lineWidth=12;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.restore();}

br(h,-160,-66,-100,-100,-34,-66,17);br(h,34,-72,100,-106,156,-70,17);
for(const[x,y]of[[-140,108],[-112,122],[-88,104],[88,104],[112,122],[140,108]]){h.fillStyle='#e0783a';h.beginPath();h.arc(x,y,7,0,7);h.fill();}
// cheeky grin
shp(h,'M-64 136Q10 168 84 122Q66 212 6 210Q-44 206-64 136Z','#6a0a22',11,q=>{shp(q,'M-70 130Q10 166 90 116L84 150Q10 186-58 160Z','#fff',0);q.fillStyle='#ff6a86';q.beginPath();q.ellipse(14,206,40,20,0,0,7);q.fill();});
// ribbon
h.save();h.translate(118,-236);h.rotate(.25);for(const z of[-1,1])shp(h,`M0 0C${z*40}-90 ${z*130}-100 ${z*150}-62C${z*120}-20 ${z*120} 20 ${z*150} 62C${z*120} 96 ${z*40} 84 0 0Z`,lg(h,0,-90,0,90,[0,'#ffffff'],[1,'#d8d0f4']),13);h.beginPath();h.arc(0,0,30,0,7);h.fillStyle='#fff';h.fill();h.lineWidth=12;h.strokeStyle=K;h.stroke();h.restore();
h.restore();};
girl(c);
// stone half: her right side (the viewer's right), jagged edge
{const a=createCanvas(W,H),q=a.getContext('2d');girl(q);const b=createCanvas(W,H),p=b.getContext('2d');p.filter='grayscale(1) contrast(.8) brightness(1.12)';p.drawImage(a,0,0);p.filter='none';p.globalCompositeOperation='source-atop';p.fillStyle='rgba(120,130,175,.34)';p.fillRect(0,0,W,H);for(let i=0;i<260;i++){p.fillStyle=i%2?'rgba(40,40,80,.20)':'rgba(255,255,255,.25)';p.beginPath();p.arc(1000+hash(i)*920,hash(i+500)*H,3+6*hash(i+9),0,7);p.fill();}
const E=[[1560,-10],[1500,90],[1545,170],[1478,260],[1520,350],[1470,440],[1512,540],[1462,640],[1506,740],[1450,840],[1492,940],[1440,1090]];
c.save();c.beginPath();E.forEach((e,i)=>i?c.lineTo(...e):c.moveTo(...e));c.lineTo(W+20,1090);c.lineTo(W+20,-10);c.closePath();c.clip();c.drawImage(b,0,0);c.restore();
// glowing crack only on the girl
const d=createCanvas(W,H),r=d.getContext('2d');r.drawImage(a,0,0);r.globalCompositeOperation='source-in';const e='M'+E.map(v=>v.join(' ')).join('L');const e2=createCanvas(W,H),r2=e2.getContext('2d');for(const[w,k]of[[40,'rgba(255,225,80,.55)'],[22,K],[9,'#ffe94a']])ln(r2,e,w,k);r.drawImage(e2,0,0);c.drawImage(d,0,0);}
// ===== hero: calm, half closed lids, pink cheeks
{const h=c;h.save();h.translate(420,425);h.scale(1.14,1.14);const R=246;
shp(h,'M-250 130C-330 170-330 300-280 350L280 350C340 300 330 170 250 130Z',lg(h,0,110,0,350,[0,'#1238e8'],[1,'#071a8a']),13);
shp(h,'M-204 262C-320 300-400 420-420 700L420 700C400 420 320 300 204 262C130 330-130 330-204 262Z',lg(h,-320,240,300,460,[0,'#2a5cff'],[.45,'#0b36f0'],[1,'#0620a0']),14);
for(const a of['M-70 296C-78 330-66 350-74 400','M70 296C78 330 66 350 74 400']){ln(h,a,34);ln(h,a,17,'#5df0ff');}
const hd=new Path2D();hd.ellipse(0,0,R,R*.99,0,0,7);
shp(h,hd,rg(h,-50,-100,60,0,0,R*1.02,[0,'#ffffff'],[.65,'#f7f2ff'],[1,'#d9ccf6']),14,q=>{q.fillStyle='rgba(150,120,225,.42)';q.beginPath();q.arc(0,0,R+20,0,7);q.arc(-30,-26,R-4,0,7,true);q.fill('evenodd');ln(q,'M-186-100C-160-160-118-200-64-216',15,'#fff');});
for(const x of[-88,88]){h.save();h.translate(x,-6);const rx=78,ry=84;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.fillStyle='#fff';h.fill();h.save();h.clip();h.fillStyle=K;h.beginPath();h.ellipse(30,28,25,30,0,0,7);h.fill();h.fillStyle='#fff';h.beginPath();h.arc(22,20,9,0,7);h.fill();h.fillStyle='#e9e0fb';h.fillRect(-100,-110,200,110);h.restore();h.lineWidth=11;h.strokeStyle=K;h.beginPath();h.ellipse(0,0,rx,ry,0,0,7);h.stroke();h.lineWidth=13;h.beginPath();h.moveTo(-rx+2,0);h.lineTo(rx-2,0);h.stroke();h.restore();}
br(h,-172,-118,-100,-172,-22,-122,24);br(h,24,-140,100,-196,172,-146,24);ln(h,'M-60 134Q0 178 70 122',13);
for(const[x,y]of[[-176,106],[-138,116],[134,108],[170,98]]){h.save();h.translate(x,y);h.rotate(.5);h.fillStyle='#ff3d9a';h.beginPath();h.ellipse(0,0,12,25,0,0,7);h.fill();h.restore();}
h.restore();}

// ===== giant watch in the middle
c.save();c.translate(955,760);c.rotate(-.06);c.fillStyle='rgba(60,10,60,.30)';c.beginPath();c.ellipse(20,26,300,300,0,0,7);c.fill();
{const g=new Path2D();g.roundRect(-38,-368,76,90,14);shp(c,g,'#e89a14',14);const u=new Path2D();u.roundRect(-74,-412,148,78,26);shp(c,u,lg(c,0,-412,0,-334,[0,'#ff6a7a'],[1,'#d8142e']),16);}
const ci=(r,f,w)=>{c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=f;c.fill();c.lineWidth=w;c.strokeStyle=K;c.stroke();};
ci(296,lg(c,-220,-220,220,220,[0,'#fff6b0'],[.45,'#ffc61f'],[1,'#d07a08']),20);ci(236,'#ffffff',15);
for(let i=0;i<12;i++){if(i%6===3)continue;c.save();c.rotate(i*Math.PI/6);ln(c,i%3?'M0-214L0-196':'M0-214L0-176',i%3?11:17);c.restore();}
T(c,'TIME',0,-66,128,K);T(c,'STOP',2,64,162,'#f01f3c',{w:0});
c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=18;c.lineCap='round';c.beginPath();c.arc(0,0,267,3.5,4.35);c.stroke();c.restore();
// hero's hand: thumb on the red button, fingers round the rim
cap(c,[[712,668],[742,440],[900,356]],58,'#f8f3ff',14);
for(const i of[0,1,2,3])cap(c,[[600,700+i*58],[706-(i===0?-8:i*-2),700+i*58]],50,'#f8f3ff',13);

// ===== frozen pigeon between them
c.save();c.translate(985,222);c.scale(1.08,1.08);const pg=['#b8c8f0','#8a9cd8'];
shp(c,'M10-30C-10-130 40-170 90-150C80-100 70-60 60-20Z',pg[1],12);shp(c,'M-150 20C-90-30 40-50 96-30C130 10 80 56 0 54C-60 52-110 40-150 20Z',lg(c,0,-40,0,54,[0,'#dbe6ff'],[1,'#93a6e0']),13);shp(c,'M-40-20C-90-120-60-180-10-190C10-120 30-70 50-20Z','#eef3ff',12);
shp(c,'M70-10C66-70 110-96 146-76C176-56 160-10 120 10Z',lg(c,0,-90,0,10,[0,'#a8b8ec'],[1,'#5fc8b0']),12);shp(c,'M158-58L204-44L156-32Z','#ffb02e',9);c.beginPath();c.arc(130,-54,18,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=8;c.strokeStyle=K;c.stroke();c.fillStyle=K;c.beginPath();c.arc(134,-52,8,0,7);c.fill();c.restore();
fs.writeFileSync(process.argv[2]||'thumb.jpg',cv.toBuffer('image/jpeg',94));
