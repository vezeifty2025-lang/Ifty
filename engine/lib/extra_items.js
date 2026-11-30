// extra item kinds (wombat, cube, ball, panel, gut, flag, ytlike, ytsub, ripple). Called from drawItem as EXTRA_ITEMS[kind](c,it,s,t)
window.EXTRA_ITEMS=(function(){
const IK='#2b1d14';
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function cube(c,a){ // centred iso-ish cube
 const h=a/2,d=a*.28;c.lineJoin='round';c.lineWidth=Math.max(3,a*.07);c.strokeStyle=IK;
 c.fillStyle='#c19c62';c.beginPath();c.moveTo(h,-h+d*0);c.lineTo(h+d,-h-d);c.lineTo(h+d,h-d);c.lineTo(h,h);c.closePath();c.fill();c.stroke();
 c.fillStyle='#f2dcae';c.beginPath();c.moveTo(-h,-h);c.lineTo(-h+d,-h-d);c.lineTo(h+d,-h-d);c.lineTo(h,-h);c.closePath();c.fill();c.stroke();
 c.fillStyle='#dfbf86';c.fillRect(-h,-h,a,a);c.strokeRect(-h,-h,a,a);
 c.fillStyle='rgba(120,85,40,.35)';c.fillRect(-h*.5,-h*.2,a*.12,a*.12);c.fillRect(h*.1,h*.3,a*.1,a*.1)}
function wombat(c,it,s,t){
 const mood=it.mood||'norm',walk=!!it.walk,fl=it.flip||1;c.scale(s*fl,s);
 const ph=walk?Math.sin(t*13):0,bob=walk?Math.abs(Math.sin(t*13))*-7:Math.sin(t*2.2)*-2;c.translate(0,bob);
 c.lineJoin='round';c.lineWidth=7;c.strokeStyle=IK;
 // shadow
 c.save();c.translate(0,-bob);c.fillStyle='rgba(60,40,20,.3)';c.beginPath();c.ellipse(10,2,170,18,0,0,7);c.fill();c.restore();
 const leg=(x,p)=>{c.fillStyle='#7a6450';rr(c,x-20+p*10,-46,40,50,16);c.fill();c.stroke()};
 leg(-95,ph);leg(70,ph);
 // body
 c.fillStyle='#8f7861';c.beginPath();c.ellipse(0,-88,156,86,0,0,7);c.fill();c.stroke();
 c.fillStyle='#a9917a';c.beginPath();c.ellipse(10,-62,110,44,0,0,7);c.fill();
 c.strokeStyle=IK;c.lineWidth=7;c.beginPath();c.ellipse(0,-88,156,86,0,0,7);c.stroke();
 leg(-45,-ph);leg(118,-ph);
 // head
 c.fillStyle='#9d856d';c.beginPath();c.ellipse(138,-100,64,56,0,0,7);c.fill();c.stroke();
 c.fillStyle='#8f7861';for(const ex of [112,158]){c.beginPath();c.arc(ex,-150,17,0,7);c.fill();c.stroke()}
 c.fillStyle='#5a463a';c.beginPath();c.ellipse(190,-90,27,20,0,0,7);c.fill();c.stroke();
 c.fillStyle='rgba(255,140,150,.5)';c.beginPath();c.ellipse(150,-76,14,9,0,0,7);c.fill();
 // eye
 const ex=162,ey=-112;
 if(mood==='squint'){c.lineWidth=6;c.beginPath();c.moveTo(ex-12,ey+2);c.lineTo(ex+10,ey-4);c.stroke();c.beginPath();c.moveTo(ex-12,ey+14);c.lineTo(ex+10,ey+8);c.stroke()}
 else{const r=mood==='shock'?17:11;c.fillStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(ex,ey,r,0,7);c.fill();c.stroke();c.fillStyle=IK;c.beginPath();c.arc(ex+3,ey,mood==='shock'?5:6,0,7);c.fill()}
 // mouth
 c.lineWidth=5;c.beginPath();if(mood==='proud'||mood==='happy'){c.arc(168,-70,14,.15,Math.PI*.8)}else if(mood==='shock'){c.ellipse(176,-62,8,11,0,0,7)}else{c.moveTo(160,-66);c.lineTo(176,-64)}c.stroke();
}
function panel(c,it,s){const w=it.w||1700,h=it.h||2800;if(it.c2){const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,it.c1||'#000');g.addColorStop(1,it.c2);c.fillStyle=g}else c.fillStyle=it.c1||'#000';c.fillRect(-w/2,-h/2,w,h)}
function lerpPt(a,b,u){return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}
function gutPts(){const P=[[-330,-330],[250,-330],[330,-250],[250,-170],[-250,-170],[-330,-90],[-250,-10],[250,-10],[330,70],[250,150],[-150,150],[-60,260],[140,330]];const out=[];
 for(let i=0;i<P.length-1;i++)for(let k=0;k<20;k++)out.push(lerpPt(P[i],P[i+1],k/20));out.push(P[P.length-1]);return out}
const GP=gutPts();
function gut(c,it,s,t){
 c.scale(s,s);const n=GP.length;
 // wombat body outline
 c.lineJoin='round';c.lineCap='round';c.fillStyle='rgba(120,200,255,.12)';c.strokeStyle='rgba(150,220,255,.9)';c.lineWidth=8;rr(c,-420,-440,840,860,330);c.fill();c.stroke();
 // tube: sections alternate stiff/stretchy
 const secs=[0,.22,.4,.6,.8,.92,1];
 for(let i=0;i<secs.length-1;i++){const a=Math.floor(secs[i]*(n-1)),b=Math.floor(secs[i+1]*(n-1));const stiff=i%2===0;
  c.strokeStyle='#14202e';c.lineWidth=stiff?64:84;c.beginPath();for(let j=a;j<=b;j++){const p=GP[j];j===a?c.moveTo(p[0],p[1]):c.lineTo(p[0],p[1])}c.stroke();
  c.strokeStyle=stiff?'#ffb23f':'#ff8fb0';c.lineWidth=stiff?50:70;c.beginPath();for(let j=a;j<=b;j++){const p=GP[j];j===a?c.moveTo(p[0],p[1]):c.lineTo(p[0],p[1])}c.stroke();
  if(stiff){c.strokeStyle='rgba(120,60,0,.45)';c.lineWidth=5;for(let j=a+3;j<b;j+=5){const p=GP[j];c.beginPath();c.moveTo(p[0],p[1]-20);c.lineTo(p[0],p[1]+20);c.stroke()}}}
 // moving waste
 const speed=it.speed||.22;for(let q=0;q<3;q++){const u=(((t*speed+q/3)%1)+1)%1;const idx=Math.min(n-1,Math.floor(u*(n-1)));const p=GP[idx];const sq=u>.9?Math.min(1,(u-.9)/.06):0;const r=26;
  c.fillStyle=sq>0?'#e0c08a':'#7a5230';c.strokeStyle=IK;c.lineWidth=5;if(sq>.5){c.save();c.translate(p[0],p[1]);cube(c,r*1.8);c.restore()}else{c.beginPath();c.arc(p[0],p[1],r*(1-sq*.2),0,7);c.fill();c.stroke()}}
}
function flag(c,it,s,t){c.scale(s,s);c.lineWidth=8;c.strokeStyle=IK;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-230);c.stroke();const w=Math.sin(t*6)*8;c.fillStyle='#e63946';c.beginPath();c.moveTo(0,-230);c.quadraticCurveTo(70,-250+w,150,-225);c.lineTo(150,-150);c.quadraticCurveTo(70,-175-w,0,-150);c.closePath();c.fill();c.lineWidth=6;c.stroke();
 c.fillStyle='#fff';c.font='900 30px Montserrat';c.textAlign='center';c.textBaseline='middle';c.fillText(it.text||'MY TURF',74,-190)}
function thumb(c,x,y,sz,col,down){c.save();c.translate(x,y);c.scale(sz/24,(down?-1:1)*sz/24);c.translate(-12,-12);c.fillStyle=col;c.fill(new Path2D('M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z'));c.restore()}
function bell(c,x,y,sz,col){c.save();c.translate(x,y);c.scale(sz/24,sz/24);c.translate(-12,-12);c.fillStyle=col;c.fill(new Path2D('M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z'));c.restore()}
function ytlike(c,it,s){c.scale(s,s);const on=!!it.on,W=270,H=84;c.fillStyle=on?'#f1f1f1':'#272727';rr(c,-W/2,-H/2,W,H,42);c.fill();
 thumb(c,-W/2+48,0,40,on?'#0f0f0f':'#fff',false);c.fillStyle=on?'#0f0f0f':'#fff';c.font='600 34px Roboto, Arial, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(on?'12K':'11K',-W/2+82,2);
 c.fillStyle=on?'rgba(0,0,0,.25)':'rgba(255,255,255,.25)';c.fillRect(W/2-84,-H*.3,3,H*.6);thumb(c,W/2-42,0,40,on?'#0f0f0f':'#fff',true)}
function ytsub(c,it,s){c.scale(s,s);const on=!!it.on;if(!on){const W=270,H=84;c.fillStyle='#cc0000';rr(c,-W/2,-H/2,W,H,42);c.fill();c.fillStyle='#fff';c.font='700 36px Roboto, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Subscribe',0,3)}
 else{const W=370,H=84;c.fillStyle='#272727';rr(c,-W/2,-H/2,W,H,42);c.fill();bell(c,-W/2+52,0,40,'#fff');c.fillStyle='#fff';c.font='600 34px Roboto, Arial, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText('Subscribed',-W/2+88,3);c.beginPath();c.moveTo(W/2-52,-6);c.lineTo(W/2-42,4);c.lineTo(W/2-32,-6);c.lineWidth=4;c.strokeStyle='#fff';c.stroke()}}
function ripple(c,it,s){c.scale(s,s);c.strokeStyle=it.color||'rgba(255,255,255,.9)';c.lineWidth=10;c.beginPath();c.arc(0,0,60,0,7);c.stroke()}
function ball(c,it,s){c.scale(s,s);const r=30;c.lineWidth=6;c.strokeStyle=IK;c.fillStyle='#6b4528';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(-9,-10,8,0,7);c.fill();c.fillStyle='#3d2614';c.fillRect(6,6,7,7)}
function bubble(c,it,s){c.scale(s,s);c.font='800 54px Montserrat';const w=c.measureText(it.text||'').width+60;c.fillStyle='#fff';c.strokeStyle=IK;c.lineWidth=7;rr(c,-w/2,-50,w,100,40);c.fill();c.stroke();c.beginPath();c.moveTo(-20,48);c.lineTo(-40,86);c.lineTo(10,48);c.fill();c.fillStyle=IK;c.textAlign='center';c.textBaseline='middle';c.fillText(it.text||'',0,3)}
return {v5wombat:wombat,v5cube:(c,it,s)=>{c.scale(s,s);cube(c,it.size||60)},v5ball:ball,v5panel:panel,v5gut:gut,v5flag:flag,v5like:ytlike,v5sub:ytsub,v5ripple:ripple,v5bubble:bubble};
})();
