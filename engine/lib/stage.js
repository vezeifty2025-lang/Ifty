/* Browser-side stage: draws one frame of a story. window.setup(story, env, sets) then window.frame(i) -> true. */
(function(){
const W=1080,H=1920,WW=1512,WH=2688,OX=(WW-W)/2,OY=(WH-H)/2,INK='#2b1d14';
const cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
const buf=document.createElement('canvas');buf.width=W;buf.height=H;const bctx=buf.getContext('2d',{alpha:false});
let S=null,ENV=[],IMG={},META={};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
const EASE={lin:u=>u,in:u=>u*u,out:u=>1-(1-u)*(1-u),inout:u=>u*u*(3-2*u),back:u=>{const c=1.9;u-=1;return 1+(c+1)*u*u*u+c*u*u},hold:u=>0};
// ---- keyframes
function seg(arr,t){if(!arr||!arr.length)return null;let i=0;while(i+1<arr.length&&arr[i+1].t<=t)i++;const a=arr[i],b=arr[i+1];if(t<=a.t||!b)return {a,b:a,u:0,i};const u=clamp((t-a.t)/(b.t-a.t));return {a,b,u:(EASE[a.ease||'inout']||EASE.inout)(u),i,raw:u}}
function num(arr,t,k,d){const s=seg(arr,t);if(!s)return d;const x=s.a[k]===undefined?d:s.a[k],y=s.b[k]===undefined?x:s.b[k];return lerp(x,y,s.u)}
// ---- poses: [Lupper,Lfore,Rupper,Rfore,lean,dy] angles in degrees measured from "down", positive = outward / up
function skinAt(ch,t){const k=ch.skinKeys;if(!k||!k.length)return ch.skin||'#f6ede0';const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));if(t<=k[0].t)return k[0].c;for(let i=1;i<k.length;i++)if(t<=k[i].t){const u=(t-k[i-1].t)/Math.max(1e-6,k[i].t-k[i-1].t),a=h(k[i-1].c),b=h(k[i].c);return '#'+a.map((v,j)=>Math.round(v+(b[j]-v)*u).toString(16).padStart(2,'0')).join('')}return k[k.length-1].c}
const POSE={idle:[7,6,7,6,0,0],point:[7,6,88,2,2,0],pointup:[7,6,150,5,0,0],shock:[150,30,150,30,-7,0],shrug:[42,75,42,75,0,0],hold:[34,78,34,78,0,0],think:[8,6,30,168,0,0],wave:[7,6,140,30,0,0],cross:[24,112,24,112,0,0],hips:[38,-55,38,-55,0,0],slam:[62,8,62,8,4,0],cheer:[168,12,168,12,-3,0],cower:[22,128,22,128,6,3],reach:[7,6,100,10,6,0],present:[70,20,70,20,0,0],clap:[34,118,34,118,0,0],phone:[8,8,40,112,0,0],type:[34,96,34,96,3,0],run:[40,95,40,95,10,0]};
const EXPR={ // browL[dy,ang] browR eye mouth curve sweat blush
 neutral:{bl:[0,0],br:[0,0],eye:'open',es:1,mo:'smile',mc:.35},
 smirk:{bl:[1,6],br:[-4,-14],eye:'open',es:1,mo:'smirk',mc:1},
 shock:{bl:[-6,-12],br:[-6,-12],eye:'open',es:1.35,mo:'O',mc:1},
 angry:{bl:[1,26],br:[1,26],eye:'open',es:.85,mo:'grit',mc:1},
 happy:{bl:[-3,-4],br:[-3,-4],eye:'arc',es:1,mo:'smile',mc:1.8,blush:1},
 tired:{bl:[1,4],br:[1,4],eye:'half',es:1,mo:'flat',mc:0},
 curious:{bl:[0,6],br:[-7,-10],eye:'open',es:1.05,mo:'flat',mc:.2},
 sad:{bl:[-1,-26],br:[-1,-26],eye:'open',es:1,mo:'frown',mc:1,sweat:1},
 nervous:{bl:[-3,-20],br:[-3,-20],eye:'open',es:1,mo:'wavy',mc:1,sweat:1},
 smile:{bl:[-2,0],br:[-2,0],eye:'open',es:1,mo:'smile',mc:1.1}
};
// ---- helpers
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function hash(n){let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function blinkOn(id,t){let k=0,acc=0;const sd=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);while(acc<t+3){const per=2+hash(sd+k)*2;if(t>=acc+per-.13&&t<acc+per)return 1-Math.abs((t-(acc+per-.065))/.065);acc+=per;k++;if(k>60)break}return 0}
// ---- props (drawn at hand, local units; hand direction rot)
function drawProp(c,kind,rot){c.save();c.rotate(rot||0);c.lineWidth=.7;c.strokeStyle=INK;c.lineJoin='round';
 switch(kind){
 case'phone':rr(c,-3,-9,6,11,1.2);c.fillStyle='#2e3440';c.fill();c.stroke();rr(c,-2.2,-8,4.4,8.8,.8);c.fillStyle='#7fd0ff';c.fill();break;
 case'coin':c.beginPath();c.arc(0,-4,5.2,0,7);c.fillStyle='#f6c431';c.fill();c.stroke();c.beginPath();c.arc(0,-4,3.4,0,7);c.strokeStyle='#c98f12';c.stroke();c.fillStyle='#fff6c4';c.fillRect(-1.5,-7.5,1.2,3);break;
 case'paper':rr(c,-5,-13,10,14,.6);c.fillStyle='#fffdf4';c.fill();c.stroke();c.strokeStyle='#9aa4b0';for(let i=0;i<5;i++){c.beginPath();c.moveTo(-3.5,-11+i*2.4);c.lineTo(3.5,-11+i*2.4);c.stroke()}break;
 case'mug':rr(c,-4,-9,8,9,1.5);c.fillStyle='#fff';c.fill();c.stroke();c.beginPath();c.arc(4.6,-4.5,2.6,-1.4,1.4);c.stroke();c.fillStyle='#7a4a2a';c.fillRect(-3.2,-8.4,6.4,1.6);break;
 case'case':rr(c,-8,-12,16,12,1.5);c.fillStyle='#8a5330';c.fill();c.stroke();c.beginPath();c.arc(0,-12,3.2,3.14,0);c.stroke();c.fillStyle='#f6c431';c.fillRect(-1.4,-8,2.8,2.4);break;
 case'bill':rr(c,-7,-9,14,7,.8);c.fillStyle='#6cc17b';c.fill();c.stroke();c.beginPath();c.arc(0,-5.5,2.2,0,7);c.strokeStyle='#2f7d45';c.stroke();break;
 case'magnifier':c.beginPath();c.moveTo(0,0);c.lineTo(2,-8);c.lineWidth=1.6;c.stroke();c.lineWidth=.9;c.beginPath();c.arc(3,-12,5,0,7);c.fillStyle='rgba(170,225,255,.7)';c.fill();c.strokeStyle='#555';c.lineWidth=1.3;c.stroke();break;
 case'bag':c.beginPath();c.moveTo(-3,-14);c.quadraticCurveTo(-9,-7,-6.5,-1);c.lineTo(6.5,-1);c.quadraticCurveTo(9,-7,3,-14);c.closePath();c.fillStyle='#d9b878';c.fill();c.stroke();c.fillStyle='#2f7d45';c.font='800 7px Montserrat';c.textAlign='center';c.fillText('$',0,-5);break;
 case'gavel':c.beginPath();c.moveTo(0,0);c.lineTo(0,-9);c.lineWidth=1.4;c.stroke();rr(c,-4.5,-14,9,5,1);c.fillStyle='#8a5330';c.fill();c.lineWidth=.7;c.stroke();break;
 case'key':c.beginPath();c.arc(0,-8,3,0,7);c.fillStyle='#f6c431';c.fill();c.stroke();c.fillRect(-.7,-5,1.4,7);c.strokeRect(-.7,-5,1.4,7);break;
 case'box':rr(c,-7,-12,14,12,.8);c.fillStyle='#d9a066';c.fill();c.stroke();c.fillStyle='#b97f45';c.fillRect(-1.6,-12,3.2,12);break;
 case'balloon':c.beginPath();c.moveTo(0,0);c.lineTo(0,-10);c.stroke();c.beginPath();c.ellipse(0,-18,6,8,0,0,7);c.fillStyle='#ff5a6e';c.fill();c.stroke();break;
 case'chicken':for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*3,-5);c.lineTo(sx*8,-13);c.lineWidth=2.6;c.strokeStyle='#b8661a';c.stroke();c.beginPath();c.arc(sx*8.4,-13.6,1.6,0,7);c.fillStyle='#fff6e0';c.fill();c.lineWidth=.7;c.strokeStyle=INK;c.stroke()}c.beginPath();c.ellipse(0,-5,9,6,0,0,7);c.fillStyle='#d98a2b';c.fill();c.stroke();c.beginPath();c.ellipse(-1.5,-7,5.5,2.8,-.1,0,7);c.fillStyle='#f2b351';c.fill();c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(0,-1,5,-4);c.strokeStyle='#a85d14';c.stroke();break;
 case'tag':c.beginPath();c.moveTo(-8,-10);c.lineTo(6,-10);c.lineTo(9,-5);c.lineTo(6,0);c.lineTo(-8,0);c.closePath();c.fillStyle='#fff8d8';c.fill();c.stroke();c.fillStyle='#d62d2d';c.font='800 5px Montserrat';c.textAlign='center';c.fillText('$4.99',-0.5,-3.2);break;
 case'cart':c.fillStyle='#c9d3dc';c.beginPath();c.moveTo(-7,-12);c.lineTo(11,-12);c.lineTo(9,-4);c.lineTo(-6,-4);c.closePath();c.fill();c.stroke();c.fillStyle='#e0533f';c.fillRect(-5,-17,5,5);c.fillStyle='#3f8fe0';c.fillRect(0,-19,5,7);c.fillStyle='#f6c431';c.fillRect(5,-16,4,4);c.fillStyle='#555';c.beginPath();c.arc(-4,-1,1.6,0,7);c.arc(7,-1,1.6,0,7);c.fill();break;
 case'arrowup':c.beginPath();c.moveTo(0,-18);c.lineTo(8,-8);c.lineTo(3,-8);c.lineTo(3,0);c.lineTo(-3,0);c.lineTo(-3,-8);c.lineTo(-8,-8);c.closePath();c.fillStyle='#e63946';c.fill();c.stroke();break;
 case'egg':for(const [x,y] of [[-5,-4],[4,-4],[0,-10]]){c.beginPath();c.ellipse(x,y,3.6,4.6,0,0,7);c.fillStyle='#fbf3e0';c.fill();c.stroke()}break;
 case'gas':rr(c,-5,-16,10,16,1.5);c.fillStyle='#e0533f';c.fill();c.stroke();c.fillStyle='#bfeaff';c.fillRect(-3.5,-14,7,5);c.beginPath();c.moveTo(5,-10);c.quadraticCurveTo(10,-8,9,-3);c.stroke();break;
 case'star':c.beginPath();for(let j=0;j<10;j++){const a=j/10*6.283-1.57,r=j%2?3:7;c.lineTo(Math.cos(a)*r,-6+Math.sin(a)*r)}c.closePath();c.fillStyle='#ffd23f';c.fill();c.stroke();break;
 }c.restore()}
// ---- character
function exprAt(ch,t){const ks=ch.expr||[{t:0,expr:'neutral'}];const s=seg(ks.map(k=>({...k,ease:'lin'})),t);const A=EXPR[s.a.expr]||EXPR.neutral,B=EXPR[s.b.expr]||EXPR.neutral;
 const bl=Math.min(1,s.a===s.b?1:clamp((t-s.b.t)/.12));const u=s.a===s.b?0:clamp((t-s.b.t)/.12);const P=u>.5?B:A;
 return {bl:[lerp(A.bl[0],B.bl[0],u),lerp(A.bl[1],B.bl[1],u)],br:[lerp(A.br[0],B.br[0],u),lerp(A.br[1],B.br[1],u)],eye:P.eye,es:lerp(A.es,B.es,u),mo:P.mo,mc:lerp(A.mc,B.mc,u),sweat:(u>.5?B:A).sweat,blush:P.blush}}
function poseAt(ch,t){const ks=ch.pose||[{t:0,pose:'idle'}];let i=0;while(i+1<ks.length&&ks[i+1].t<=t)i++;const k=ks[i],pv=i>0?ks[i-1]:k;
 const cur=k.a||POSE[k.pose]||POSE.idle,prev=pv.a||POSE[pv.pose]||POSE.idle;const dur=k.dur||.2;const u=i>0?clamp((t-k.t)/dur):1;const e=EASE.back(u);
 const r=cur.map((v,j)=>lerp(prev[j],v,e));r.name=k.pose;return r}
function talking(ch,t){const a=ch.talk;if(!a)return false;if(a===true)return true;for(const [s,e] of a)if(t>=s&&t<=e)return true;return false}
function drawChar(c,ch,t,fi,shotT,ctxInfo){
 const px=num(ch.pos,t,'x',.5),py=num(ch.pos,t,'y',META.floorY||.77);const ps=num(ch.pos,t,'s',1),pr=num(ch.pos,t,'rot',0);
 const sg=seg(ch.pos,t);const flip=(sg&&sg.a.flip)||1;
 const dt=.05;const vx=(num(ch.pos,t+dt,'x',px)-num(ch.pos,t-dt,'x',px))/(2*dt)*W;const walking=Math.abs(vx)>35;
 let X=OX+px*W,Y=OY+py*H;const sc=ps*(ch.size||ctxInfo.size);
 // jump
 let sx=1,sy=1,jy=0;for(const j of (ch.jump||[])){const a=j.t-.12,b=j.t,e=j.t+j.dur;if(t>=a&&t<b){const u=(t-a)/.12;sy=1-.14*u;sx=1+.12*u}else if(t>=b&&t<=e){const u=(t-b)/j.dur;jy=-(j.h||120)*4*u*(1-u);sy=1+.1*Math.sin(u*Math.PI);sx=1-.06*Math.sin(u*Math.PI)}else if(t>e&&t<e+.14){const u=(t-e)/.14;sy=1-.14*Math.sin(u*Math.PI);sx=1+.12*Math.sin(u*Math.PI)}}
 const breath=Math.sin(t*2*Math.PI/2.7+ch.id.length);sy*=1+.012*breath;
 const phase=walking?X/(sc*9):0;const bob=walking?Math.abs(Math.sin(phase))*1.6:0;
 // shadow
 const air=clamp(-jy/200);c.save();if(ch.clipY!==undefined){c.beginPath();c.rect(0,0,WW,OY+ch.clipY*H);c.clip()}c.globalAlpha=.34*(1-air*.6);c.translate(X,Y+2);c.scale(1,.2);const g=c.createRadialGradient(0,0,0,0,0,22*sc*(1-air*.3));g.addColorStop(0,'rgba(40,30,30,.9)');g.addColorStop(1,'rgba(40,30,30,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,22*sc,0,7);c.fill();c.restore();
 c.save();
 if(ch.clipY!==undefined){c.beginPath();c.rect(0,0,WW,OY+ch.clipY*H);c.clip()}
 c.translate(X,Y+jy);c.rotate(pr*Math.PI/180);c.scale(sx*flip*sc,sy*sc);
 const P=poseAt(ch,t);let [Lu,Lf,Ru,Rf,lean,dy]=P;
 if(walking&&(P.name==='idle'||P.name==='walk'||!P.name)){const sw=Math.sin(phase*Math.PI)*28;Lu+=sw;Ru-=sw;}
 if(P.name==='wave')Ru+=Math.sin(t*14)*10,Rf+=Math.sin(t*14)*14;
 if(P.name==='clap')Lf+=Math.abs(Math.sin(t*12))*-26,Rf+=Math.abs(Math.sin(t*12))*-26;
 if(P.name==='type'){const q=Math.sin(t*20);Lf+=q*6;Rf-=q*6}
 if(P.name==='run'){const sw=Math.sin(t*16)*40;Lu+=sw;Ru-=sw}
 const ex=exprAt(ch,t),o=ch.look||0;const talk=talking(ch,t);const mv=talk?(ENV[fi]||0):0;
 const bodyC=ch.outfit||'#e4572e',acc=ch.accent||'#ffffff',skin=skinAt(ch,t);
 c.lineJoin='round';c.lineCap='round';
 // legs
 const hipY=-25;const legSw=walking?Math.sin(phase*Math.PI)*24:(P.name==='run'?Math.sin(t*16)*34:0);
 const stand=ch.pose&&0;
 c.strokeStyle=INK;c.lineWidth=1.5;
 for(const s of [-1,1]){const sw=s*legSw*Math.PI/180;const lx=s*6,ax=lx+Math.sin(sw)*20,ay=hipY+Math.cos(sw)*(21+(P.name==='cower'?-3:0))-bob*.0;
  c.beginPath();c.moveTo(lx,hipY);c.lineTo(ax,ay);c.stroke();
  c.save();c.translate(ax+s*1.4,ay+1.2);const lift=walking?Math.max(0,Math.sin(phase*Math.PI*s))*2:0;c.translate(0,-lift);c.beginPath();c.ellipse(0,0,5.2,2.9,0,0,7);c.fillStyle=ch.shoe||'#3a3f4b';c.fill();c.lineWidth=.75;c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-1,-.8,2.6,.9,0,0,7);c.fill();c.restore()}
 c.save();c.translate(0,-bob+dy);c.rotate(lean*Math.PI/180*1);
 // body capsule
 const by=-68,bh=45,bw=30;
 rr(c,-bw/2,by,bw,bh,15);c.fillStyle=bodyC;c.fill();
 c.save();rr(c,-bw/2,by,bw,bh,15);c.clip();const bg=c.createLinearGradient(0,by,0,by+bh);bg.addColorStop(0,'rgba(255,255,255,.14)');bg.addColorStop(.55,'rgba(255,255,255,0)');bg.addColorStop(1,'rgba(20,20,60,.28)');c.fillStyle=bg;c.fillRect(-bw/2,by,bw,bh);
 if(ch.pattern==='stripes'){c.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<5;i++)c.fillRect(-bw/2,by+8+i*8,bw,3)}
 if(ch.suit){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.moveTo(-4,by+1);c.lineTo(4,by+1);c.lineTo(0,by+11);c.closePath();c.fill();c.fillStyle=ch.tie||'#c4262e';c.beginPath();c.moveTo(-1.6,by+3);c.lineTo(1.6,by+3);c.lineTo(2.4,by+22);c.lineTo(0,by+25);c.lineTo(-2.4,by+22);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.5;c.beginPath();c.moveTo(0,by+11);c.lineTo(0,by+bh);c.stroke()}
 if(ch.belt){c.fillStyle=ch.belt;c.fillRect(-bw/2,by+bh-9,bw,3)}
 c.restore();
 c.lineWidth=.8;c.strokeStyle=INK;rr(c,-bw/2,by,bw,bh,15);c.stroke();
 c.fillStyle='rgba(255,255,255,.42)';rr(c,-10,by+5,3.2,24,1.6);c.fill();
 // arms
 const SH=by+8,UL=14,FL=13;const hands={};
 for(const s of [-1,1]){const u=(s<0?Lu:Ru)*Math.PI/180,f=((s<0?Lu:Ru)+(s<0?Lf:Rf))*Math.PI/180;
  const sx0=s*13,ex0=sx0+s*Math.sin(u)*UL,ey0=SH+Math.cos(u)*UL,hx=ex0+s*Math.sin(f)*FL,hy=ey0+Math.cos(f)*FL;
  c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(sx0,SH);c.lineTo(ex0,ey0);c.lineTo(hx,hy);c.stroke();
  c.beginPath();c.arc(hx,hy,3.6,0,7);c.fillStyle=skin;c.fill();c.lineWidth=.75;c.stroke();hands[s<0?'L':'R']={x:hx,y:hy,a:Math.atan2(hy-ey0,hx-ex0)}}
 // props in hand
 for(const pk of (seg(ch.prop,t)?[seg(ch.prop,t).a]:[])){if(!pk.prop||pk.prop==='none')continue;const h=hands[pk.hand||'R'];if(h){c.save();c.translate(h.x,h.y);const s=pk.hand==='L'?-1:1;drawProp(c,pk.prop,(pk.rot||0)*Math.PI/180);c.restore()}}
 // head
 const hy=-86,hrx=25,hry=21;c.save();c.translate(0,Math.sin(t*2*Math.PI/2.7+1)*.35);
 c.beginPath();c.ellipse(0,hy,hrx,hry,0,0,7);c.fillStyle=skin;c.fill();
 c.save();c.beginPath();c.ellipse(0,hy,hrx,hry,0,0,7);c.clip();const hg=c.createLinearGradient(0,hy-hry,0,hy+hry);hg.addColorStop(0,'rgba(255,255,255,0)');hg.addColorStop(.62,'rgba(160,180,225,0)');hg.addColorStop(1,'rgba(120,145,205,.55)');c.fillStyle=hg;c.fillRect(-hrx,hy-hry,hrx*2,hry*2);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-11,hy-12,6,2.6,-.5,0,7);c.fill();c.restore();
 c.lineWidth=.85;c.strokeStyle=INK;c.beginPath();c.ellipse(0,hy,hrx,hry,0,0,7);c.stroke();
 // hair/hats behind face details
 drawHair(c,ch,hy,hrx,hry);
 // face
 const ey=hy+1.5,exs=9.6,look=o*1.6;const bl=blinkOn(ch.id,t);
 if(ex.blush){c.fillStyle='rgba(255,130,130,.35)';for(const s of [-1,1]){c.beginPath();c.ellipse(s*15,hy+6,3.6,2.2,0,0,7);c.fill()}}
 for(const s of [-1,1]){const cx=s*exs+look;let mode=ex.eye;if(bl>0&&mode==='open')mode='blink';
  if(mode==='open'||mode==='half'||mode==='blink'){const ry=3.1*ex.es*(mode==='blink'?clamp(1-bl*1.1,.08):1),rx=2.3*(ex.es>1.2?1.15:1);c.fillStyle='#17110d';c.beginPath();c.ellipse(cx,ey,rx,ry,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cx+.8,ey-ry*.35,.85,0,7);c.fill();
   if(mode==='half'){c.fillStyle=skin;c.fillRect(cx-4,ey-5,8,5.2);c.strokeStyle=INK;c.lineWidth=.9;c.beginPath();c.moveTo(cx-3.8,ey+.1);c.lineTo(cx+3.8,ey+.1);c.stroke()}}
  else if(mode==='arc'){c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.arc(cx,ey+1.6,3,3.5,5.9);c.stroke()}
  // brows
  const bb=s<0?ex.bl:ex.br;const bx=s*exs+look*.5,byy=ey-7.6+bb[0];c.strokeStyle=INK;c.lineWidth=1.9;
  const ia=bb[1]*Math.PI/180;const ix=bx-s*4.4,ox=bx+s*4.4;c.beginPath();c.moveTo(ix,byy+Math.sin(ia)*4.4);c.lineTo(ox,byy-Math.sin(ia)*4.4);c.stroke()}
 // mouth
 const my=hy+11,mx=look*.6;c.strokeStyle=INK;c.lineWidth=1.2;
 if(talk&&mv>.07&&ex.mo!=='grit'){const mh=1+mv*5.4,mw=3.2+mv*2.6;c.fillStyle='#4a1f1f';c.beginPath();c.ellipse(mx,my+mh*.3,mw,mh,0,0,7);c.fill();c.stroke();c.save();c.beginPath();c.ellipse(mx,my+mh*.3,mw,mh,0,0,7);c.clip();c.fillStyle='#e8737f';c.beginPath();c.ellipse(mx,my+mh*1.1,mw*.8,mh*.55,0,0,7);c.fill();c.restore()}
 else if(ex.mo==='O'){c.fillStyle='#4a1f1f';c.beginPath();c.ellipse(mx,my+1,3,4.3,0,0,7);c.fill();c.stroke()}
 else if(ex.mo==='grit'){c.fillStyle='#fff';rr(c,mx-6,my-1.5,12,5,1.5);c.fill();c.stroke();c.lineWidth=.6;for(let i=-4;i<=4;i+=2){c.beginPath();c.moveTo(mx+i,my-1.5);c.lineTo(mx+i,my+3.5);c.stroke()}c.beginPath();c.moveTo(mx-6,my+1);c.lineTo(mx+6,my+1);c.stroke()}
 else if(ex.mo==='flat'){c.beginPath();c.moveTo(mx-3.5,my+1);c.lineTo(mx+3.5,my+1);c.stroke()}
 else if(ex.mo==='frown'){c.beginPath();c.moveTo(mx-4,my+3);c.quadraticCurveTo(mx,my-.8,mx+4,my+3);c.stroke()}
 else if(ex.mo==='wavy'){c.beginPath();c.moveTo(mx-5,my+1.5);c.bezierCurveTo(mx-3,my-.5,mx-1,my+3,mx+1,my+1);c.bezierCurveTo(mx+2,my,mx+4,my+2.5,mx+5,my+.8);c.stroke()}
 else if(ex.mo==='smirk'){c.beginPath();c.moveTo(mx-3,my+1.8);c.quadraticCurveTo(mx+2,my+3.5,mx+5.5,my-.6);c.stroke()}
 else{const k=ex.mc;c.beginPath();c.moveTo(mx-3.6*Math.min(k,1.4),my);c.quadraticCurveTo(mx,my+2.4*k+.2,mx+3.6*Math.min(k,1.4),my);c.stroke();if(k>1.5){c.fillStyle='#4a1f1f';c.fill()}}
 // sweat drop
 if(ex.sweat){const u=(t*.9)%1;const sy2=hy-18+u*16,al=u<.8?1:1-(u-.8)/.2;c.globalAlpha=al;c.fillStyle='#6ec6ff';c.strokeStyle='#2f86c8';c.lineWidth=.7;c.beginPath();c.moveTo(21,sy2-5);c.quadraticCurveTo(26,sy2+1,21,sy2+3.4);c.quadraticCurveTo(16,sy2+1,21,sy2-5);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(19.8,sy2+.8,.9,0,7);c.fill();c.globalAlpha=1}
 c.restore();c.restore();c.restore();
 // emotes (screen-upright)
 for(const em of (ch.emote||[])){if(t<em.t||t>em.t+em.dur)continue;const u=(t-em.t)/em.dur,pop=u<.18?EASE.back(u/.18):1,fo=u>.8?1-(u-.8)/.2:1;c.save();c.translate(X+30*sc/7*(flip),Y+jy-112*sc);c.scale(pop*sc/7*1.0,pop*sc/7);c.globalAlpha=fo;c.font='900 74px Montserrat';c.textAlign='center';c.textBaseline='middle';c.lineWidth=10;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(em.type,0,Math.sin(t*10)*3);c.fillStyle=em.type==='?'?'#7fd0ff':'#ffd23f';c.fillText(em.type,0,Math.sin(t*10)*3);c.restore()}
}
function drawHair(c,ch,hy,rx,ry){const hc=ch.hair||null,st=ch.style||'none';if(st==='none')return;c.save();c.fillStyle=hc||'#3a2a20';c.strokeStyle=INK;c.lineWidth=.85;
 if(st==='tuft'){c.beginPath();c.moveTo(-9,hy-ry+1);c.quadraticCurveTo(-8,hy-ry-9,-1,hy-ry-6);c.quadraticCurveTo(2,hy-ry-12,6,hy-ry-5);c.quadraticCurveTo(12,hy-ry-6,10,hy-ry+1);c.closePath();c.fill();c.stroke()}
 else if(st==='cap'){c.fillStyle=ch.cap||'#2a6fd0';c.beginPath();c.ellipse(0,hy-ry+5,rx+1,10,0,3.14,6.28);c.fill();c.stroke();rr(c,2,hy-ry+4,24,3.8,1.6);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-8,hy-ry-1,5,1.6,-.4,0,7);c.fill()}
 else if(st==='bob'){c.beginPath();c.ellipse(0,hy-3,rx+1.5,ry+1,0,3.14,6.28);c.lineTo(rx+1.5,hy+8);c.quadraticCurveTo(rx-1,hy+10,rx-4,hy+6);c.lineTo(rx-5,hy-8);c.quadraticCurveTo(0,hy-16,-rx+5,hy-8);c.lineTo(-rx+4,hy+6);c.quadraticCurveTo(-rx+1,hy+10,-rx-1.5,hy+8);c.closePath();c.fill();c.stroke()}
 else if(st==='bald'){}
 else if(st==='hat'){c.fillStyle=ch.cap||'#333';c.beginPath();c.ellipse(0,hy-ry+3,rx+7,3,0,0,7);c.fill();c.stroke();rr(c,-13,hy-ry-10,26,13,3);c.fill();c.stroke()}
 else if(st==='helmet'){c.fillStyle='rgba(180,230,255,.28)';c.strokeStyle='#cfe8f5';c.lineWidth=1.6;c.beginPath();c.ellipse(0,hy,rx+4,ry+4,0,0,7);c.fill();c.stroke()}
 if(ch.glasses){c.strokeStyle=INK;c.lineWidth=1;c.fillStyle='rgba(200,230,255,.25)';for(const s of [-1,1]){c.beginPath();c.ellipse(s*9.6,hy+1.5,5.2,4.8,0,0,7);c.fill();c.stroke()}c.beginPath();c.moveTo(-4.4,hy+1);c.lineTo(4.4,hy+1);c.stroke()}
 c.restore()}
// ---- items (free props)
function drawItem(c,it,t){const x=OX+num(it.pos,t,'x',.5)*W,y=OY+num(it.pos,t,'y',.5)*H,s=num(it.pos,t,'s',1),r=num(it.pos,t,'rot',0),al=num(it.pos,t,'a',1);if(al<=0)return;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(r*Math.PI/180);
 if(it.kind==='hole'){const rx=(it.rx||.2)*W,ry=(it.ry||.04)*H;if(it.front){c.strokeStyle='#5a4636';c.lineWidth=16;c.beginPath();c.ellipse(0,0,rx,ry,0,0,3.14);c.stroke()}else{const g=c.createRadialGradient(0,0,2,0,0,rx);g.addColorStop(0,'#0a0706');g.addColorStop(1,'#3b2a20');c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.fill();c.strokeStyle='#7b6552';c.lineWidth=14;c.beginPath();c.ellipse(0,0,rx,ry,0,3.14,6.28);c.stroke()}}
 else if(it.kind==='text'){c.font='900 '+(it.size||120)*s+'px Montserrat';c.textAlign='center';c.textBaseline='middle';c.lineWidth=16;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(it.text,0,0);c.fillStyle=it.color||'#ffd23f';c.fillText(it.text,0,0)}
 else if(it.kind==='btn'){const w=(it.w||400)*s,h=(it.h||110)*s,rad=(it.r||h/2);c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=18;c.shadowOffsetY=6;c.fillStyle=it.bg||'#f00';c.beginPath();c.moveTo(-w/2+rad,-h/2);c.arcTo(w/2,-h/2,w/2,h/2,rad);c.arcTo(w/2,h/2,-w/2,h/2,rad);c.arcTo(-w/2,h/2,-w/2,-h/2,rad);c.arcTo(-w/2,-h/2,w/2,-h/2,rad);c.closePath();c.fill();c.shadowColor='transparent';if(it.stroke){c.lineWidth=5;c.strokeStyle=it.stroke;c.stroke()}
  if(it.shape==='thumb'){c.save();c.fillStyle=it.fg||'#fff';c.scale(s,s);c.translate(-(it.ix||100),0);c.beginPath();c.moveTo(-34,-6);c.lineTo(-34,34);c.lineTo(-22,34);c.lineTo(-22,-6);c.closePath();c.fill();c.beginPath();c.moveTo(-14,-6);c.lineTo(2,-44);c.quadraticCurveTo(14,-46,14,-30);c.lineTo(10,-8);c.lineTo(36,-8);c.quadraticCurveTo(46,-6,42,4);c.lineTo(38,30);c.quadraticCurveTo(36,36,28,36);c.lineTo(-14,36);c.closePath();c.fill();c.restore()}
  else if(it.shape==='bell'){c.save();c.scale(s,s);c.fillStyle=it.fg||'#fff';c.beginPath();c.moveTo(-26,16);c.quadraticCurveTo(-18,10,-18,-6);c.quadraticCurveTo(-18,-26,0,-28);c.quadraticCurveTo(18,-26,18,-6);c.quadraticCurveTo(18,10,26,16);c.closePath();c.fill();c.beginPath();c.arc(0,22,6,0,3.15);c.fill();c.restore()}
  if(it.text){c.fillStyle=it.fg||'#fff';c.font='700 '+(it.size||48)*s+'px Poppins, Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(it.text,it.tx?it.tx*s:0,2*s)}}
 else if(it.kind==='ytbtn'){c.scale(s,s);ytBtn(c,it)}
 else if(it.kind==='glow'){const g=c.createRadialGradient(0,0,0,0,0,300*s);g.addColorStop(0,it.color||'rgba(255,240,180,.8)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,300*s,0,7);c.fill()}
 else if(it.kind==='ytlike'||it.kind==='ytsub'||it.kind==='ytbell'){c.scale(s,s);c.lineJoin='round';
  if(it.kind==='ytlike'){const on=it.on;rr(c,-190,-80,380,160,80);c.fillStyle=on?'#065fd4':'#f2f2f2';c.fill();c.lineWidth=5;c.strokeStyle='rgba(0,0,0,.18)';c.stroke();
   c.save();c.translate(-95,0);c.scale(2.3,2.3);c.fillStyle=on?'#fff':'#0f0f0f';rr(c,-15,-3,9,22,2);c.fill();c.beginPath();c.moveTo(-3,19);c.lineTo(-3,-1);c.lineTo(6,-17);c.quadraticCurveTo(10,-19,11,-13);c.lineTo(8,-4);c.lineTo(19,-4);c.quadraticCurveTo(24,-3,22,3);c.lineTo(19,15);c.quadraticCurveTo(18,19,13,19);c.closePath();c.fill();c.restore();
   c.font='700 66px Roboto, Montserrat, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillStyle=on?'#fff':'#0f0f0f';c.fillText(on?'12K':'11K',-30,4)}
  else if(it.kind==='ytsub'){const on=it.on;rr(c,-250,-85,500,170,85);c.fillStyle=on?'#f2f2f2':'#cc0000';c.fill();c.fillStyle=on?'#0f0f0f':'#fff';c.font='700 70px Roboto, Montserrat, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(on?'Subscribed':'Subscribe',on?-30:0,4);
   if(on){c.save();c.translate(190,0);c.scale(3,3);c.fillStyle='#0f0f0f';c.beginPath();c.moveTo(0,-11);c.quadraticCurveTo(8,-11,8,-2);c.lineTo(8,3);c.lineTo(11,7);c.lineTo(-11,7);c.lineTo(-8,3);c.lineTo(-8,-2);c.quadraticCurveTo(-8,-11,0,-11);c.fill();c.beginPath();c.arc(0,10,3,0,7);c.fill();c.restore()}}
  else{c.fillStyle='#f2f2f2';c.beginPath();c.arc(0,0,80,0,7);c.fill();c.save();c.scale(3,3);c.fillStyle='#0f0f0f';c.beginPath();c.moveTo(0,-11);c.quadraticCurveTo(8,-11,8,-2);c.lineTo(8,3);c.lineTo(11,7);c.lineTo(-11,7);c.lineTo(-8,3);c.lineTo(-8,-2);c.quadraticCurveTo(-8,-11,0,-11);c.fill();c.beginPath();c.arc(0,10,3,0,7);c.fill();c.restore()}}
 else if(it.kind==='ring'){c.strokeStyle=it.color||'rgba(255,255,255,.9)';c.lineWidth=14;c.beginPath();c.arc(0,0,100*s,0,7);c.stroke()}
 else if(it.kind==='sandwich'){c.scale(s*5,s*5);c.lineWidth=.8;c.strokeStyle=INK;c.lineJoin='round';
  rr(c,-12,2,24,6,3);c.fillStyle='#d9a45b';c.fill();c.stroke();c.fillStyle='#c8566a';rr(c,-13,-2,26,4.5,1.5);c.fill();c.stroke();c.fillStyle='#6cc17b';c.beginPath();c.moveTo(-13,-2);for(let i=0;i<7;i++)c.lineTo(-13+i*4.3+2.1,-4.3),c.lineTo(-13+(i+1)*4.3,-2);c.fill();c.stroke();
  c.fillStyle='#e0b06a';c.beginPath();c.moveTo(-12,-5);c.quadraticCurveTo(0,-17,12,-5);c.lineTo(12,-4);c.lineTo(-12,-4);c.closePath();c.fill();c.stroke()}
 else if(it.kind==='tortilla'){c.scale(s,s);c.fillStyle='#e9c98a';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.ellipse(0,0,100,34,0,0,7);c.fill();c.stroke();c.fillStyle='#c79a52';for(const [x,y] of [[-50,-6],[10,8],[55,-8],[-10,-12],[30,-2]]){c.beginPath();c.arc(x,y,6,0,7);c.fill()}}
 else if(it.kind==='crumb'){c.fillStyle='#d9a45b';c.strokeStyle=INK;c.lineWidth=3;const n=it.n||1;for(let i=0;i<n;i++){const a=i*2.4+t*.6,r=(i%5)*26*s+8;c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a*1.3)*r*.8,(6+(i%3)*3)*s,0,7);c.fill();c.stroke()}}
 else if(it.kind==='panel'){c.scale(s,s);rr(c,-230,-120,460,240,24);c.fillStyle='#3a4150';c.fill();c.lineWidth=8;c.strokeStyle=INK;c.stroke();
  for(let i=0;i<4;i++){const x=-150+i*100;rr(c,x-18,-60,36,90,10);c.fillStyle='#161a22';c.fill();rr(c,x-12,(i===2&&it.warn?-16:-54)+(i===2&&it.warn?0:0),24,40,8);c.fillStyle=i===2&&it.warn?'#e2574c':'#c9ced8';c.fill()}
  const fl=it.warn?(Math.sin(t*22)>0?1:.25):.15;c.fillStyle='rgba(230,50,50,'+fl+')';c.beginPath();c.arc(165,70,26,0,7);c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke()}
 else if(it.kind==='ui'){const u=it.ui||'like',T=(d,x,y,sc,fill)=>{c.save();c.translate(x,y);c.scale(sc,sc);c.fillStyle=fill;c.fill(new Path2D(d));c.restore()};
  const UP='M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',BELL='M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z';
  c.scale(s,s);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=30;c.shadowOffsetY=10;c.font='700 52px Montserrat, Roboto, sans-serif';c.textBaseline='middle';
  if(u==='like'){const on=it.on;rr(c,-230,-60,460,120,60);c.fillStyle=on?'#3ea6ff':'#272727';c.fill();c.shadowColor='transparent';T(UP,-190,-34,2.8,on?'#0f0f0f':'#fff');c.fillStyle=on?'#0f0f0f':'#fff';c.textAlign='left';c.fillText(it.text||'12K',-108,2);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(46,-34,4,68);c.save();c.translate(142,0);c.rotate(Math.PI);T(UP,-34,-34,2.8,'#fff');c.restore()}
  else if(u==='sub'){rr(c,-250,-60,500,120,60);c.fillStyle='#cc0000';c.fill();c.shadowColor='transparent';c.fillStyle='#fff';c.textAlign='center';c.font='800 54px Montserrat, Roboto, sans-serif';c.fillText('SUBSCRIBE',0,2)}
  else{rr(c,-300,-60,600,120,60);c.fillStyle='#272727';c.fill();c.shadowColor='transparent';T(BELL,-262,-34,2.8,'#fff');c.fillStyle='#fff';c.textAlign='left';c.font='700 50px Montserrat, Roboto, sans-serif';c.fillText('Subscribed',-176,2)}}
 else if(it.kind==='yt_like'||it.kind==='yt_sub'){c.scale(s,s);const on=!!it.on;const rrect=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=26;c.shadowOffsetY=10;
  if(it.kind==='yt_like'){const w=470,h=156;rrect(-w/2,-h/2,w,h,h/2);c.fillStyle='#f1f1f1';c.fill();c.shadowColor='transparent';c.lineWidth=5;c.strokeStyle='#cfcfcf';c.stroke();c.save();c.translate(-w/2+62,-60);c.scale(5,5);c.fillStyle=on?'#065fd4':'#0f0f0f';c.fill(new Path2D('M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z'));c.restore();
   c.font='700 74px Roboto, Arial, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillStyle=on?'#065fd4':'#0f0f0f';c.fillText(it.text||(on?'12K':'11K'),-w/2+200,4);c.fillStyle='#cfcfcf';c.fillRect(w/2-150,-44,5,88);c.save();c.translate(w/2-100,-58);c.scale(5,5);c.fillStyle='#0f0f0f';c.translate(24,24);c.rotate(Math.PI);c.translate(-24,-24);c.translate(0,0);c.restore()}
  else{const w=on?640:560,h=156;rrect(-w/2,-h/2,w,h,h/2);c.fillStyle=on?'#e5e5e5':'#ff0000';c.fill();c.shadowColor='transparent';
   if(on){c.save();c.translate(-w/2+50,-60);c.scale(5,5);c.fillStyle='#0f0f0f';c.fill(new Path2D('M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z'));c.restore();c.font='700 68px Roboto, Arial, sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillStyle='#0f0f0f';c.fillText('Subscribed',-w/2+190,4)}
   else{c.font='700 74px Roboto, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText('Subscribe',0,4)}}}
 else if(window.EXTRA_ITEMS&&EXTRA_ITEMS[it.kind])EXTRA_ITEMS[it.kind](c,it,s,t);
 else{c.scale(s*7,s*7);c.translate(0,6);drawProp(c,it.kind,0)}
 c.restore()}
// YouTube-style Like / Subscribe / Bell recreation (fictional counts), drawn in frame px
function ytBtn(c,it){const v=it.variant||'sub';c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=24;c.shadowOffsetY=10;c.font='700 52px Roboto, Arial, Helvetica, sans-serif';c.textBaseline='middle';c.textAlign='center';
 if(v==='like'){const w=360,h=132;rr(c,-w/2,-h/2,w,h,h/2);c.fillStyle='#272727';c.fill();c.shadowColor='transparent';c.fillStyle='#fff';
  c.save();c.translate(-w/2+86,0);c.scale(2.3,2.3);c.beginPath();c.moveTo(-9,-1);c.lineTo(-9,12);c.lineTo(-3,12);c.lineTo(-3,-1);c.closePath();c.fill();c.beginPath();c.moveTo(-1.5,-1);c.lineTo(3,-11);c.quadraticCurveTo(7,-10,6,-4);c.lineTo(5,-1);c.lineTo(12,-1);c.quadraticCurveTo(14,-1,13.5,2);c.lineTo(11.5,11);c.quadraticCurveTo(11,12.5,9,12.5);c.lineTo(-1.5,12.5);c.closePath();c.fill();c.restore();
  c.fillStyle='#3a3a3a';c.fillRect(-w/2+150,-36,3,72);c.fillStyle='#fff';c.textAlign='left';c.fillText(it.text||'12K',-w/2+185,3)}
 else if(v==='sub'){const w=470,h=132;rr(c,-w/2,-h/2,w,h,h/2);c.fillStyle='#ff0000';c.fill();c.shadowColor='transparent';c.fillStyle='#fff';c.font='700 56px Roboto, Arial, sans-serif';c.fillText('Subscribe',0,3)}
 else if(v==='subbed'){const w=560,h=132;rr(c,-w/2,-h/2,w,h,h/2);c.fillStyle='#3f3f3f';c.fill();c.shadowColor='transparent';c.fillStyle='#fff';c.font='700 52px Roboto, Arial, sans-serif';c.textAlign='left';c.fillText('Subscribed',-w/2+150,3);bellIcon(c,-w/2+82,0,2.5)}
 else if(v==='bell'){const w=132;c.beginPath();c.arc(0,0,w/2,0,7);c.fillStyle='#272727';c.fill();c.shadowColor='transparent';bellIcon(c,0,0,2.7)}
 else if(v==='cursor'){c.shadowColor='transparent';c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(0,70);c.lineTo(17,54);c.lineTo(30,86);c.lineTo(44,80);c.lineTo(31,49);c.lineTo(54,47);c.closePath();c.fill();c.stroke()}}
function bellIcon(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#fff';c.beginPath();c.moveTo(-9,8);c.quadraticCurveTo(-7,5,-7,-3);c.quadraticCurveTo(-7,-10,0,-11);c.quadraticCurveTo(7,-10,7,-3);c.quadraticCurveTo(7,5,9,8);c.closePath();c.fill();c.beginPath();c.arc(0,-12,1.8,0,7);c.fill();c.beginPath();c.arc(0,11,3,0,3.14);c.fill();c.restore()}
// ---- captions
function capAt(t){const cs=S.caps;let lo=0,hi=cs.length-1,r=null;while(lo<=hi){const m=(lo+hi)>>1;if(cs[m].s<=t){r=cs[m];lo=m+1}else hi=m-1}return r&&t<r.e?r:null}
function drawCap(c,t){const cp=capAt(t);if(!cp)return;const u=clamp((t-cp.s)/.2),pop=u<1?EASE.back(clamp(u*1.0))*.5+.5:1;const sz=cp.parts.length>1||cp.text.length>8?96:116;
 c.save();c.translate(W/2,H*(S.meta.captionY||.69));const sc=lerp(.62,1,pop)*(u<1?1:1);c.scale(sc,sc);c.globalAlpha=clamp(u*3);c.font='900 '+sz+'px Montserrat, Poppins, sans-serif';c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
 const words=cp.parts.map(p=>S.caseUp?p.w.toUpperCase():p.w);const gap=sz*.28;const ws=words.map(w=>c.measureText(w).width);let tot=ws.reduce((a,b)=>a+b,0)+gap*(words.length-1);
 // fit width
 const maxw=W*.9;if(tot>maxw){const k=maxw/tot;c.scale(k,k);}
 let x=-tot/2;
 for(let i=0;i<words.length;i++){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;c.shadowOffsetY=8;c.lineWidth=sz*.2;c.strokeStyle='#1b1410';c.strokeText(words[i],x,0);c.shadowColor='transparent';c.fillStyle=cp.parts[i].key?'#ffd21f':'#ffffff';c.fillText(words[i],x,0);x+=ws[i]+gap}
 c.restore()}
// ---- shot render
function camAt(sh,t){const k=sh.cam||[{t:0,x:.5,y:.5,z:1}];let x=num(k,t,'x',.5),y=num(k,t,'y',.5),z=num(k,t,'z',1),r=num(k,t,'rot',0);let sx=0,sy=0;
 for(const s of (sh.shake||[])){if(t>=s.t&&t<s.t+s.dur){const u=(t-s.t)/s.dur,a=(s.amp||14)*(1-u)*(1-u);sx+=Math.sin(t*93)*a;sy+=Math.cos(t*77)*a*.8;r+=Math.sin(t*61)*a*.03}}
 return {x,y,z,r,sx,sy}}
function drawShot(c,sh,tAbs,fi,opt){opt=opt||{};const t=Math.min(tAbs,sh.end+.5);const img=IMG[sh.set];if(!img)return;const tt=Math.max(0,t);const cm=camAt(sh,tt);
 c.save();c.translate(opt.dx||0,0);
 const wcx=WW/2+(cm.x-.5)*W,wcy=WH/2+(cm.y-.5)*H;
 const base=()=>{c.translate(W/2+cm.sx,H/2+cm.sy);c.rotate(cm.r*Math.PI/180);};
 c.save();base();c.scale(cm.z,cm.z);c.translate(-wcx,-wcy);c.drawImage(img.bg,0,0);
 // contents (characters/items) sorted by feet
 const info={size:img.meta?img.meta.ppm*1.7/107:7.1};
 const items=(sh.items||[]);for(const it of items)if(!it.front&&it.kind==='hole')drawItem(c,it,tt);
 const chars=(sh.chars||[]).slice().sort((a,b)=>num(a.pos,tt,'y',.77)-num(b.pos,tt,'y',.77));
 for(const ch of chars)drawChar(c,ch,tt,fi,tt,info);
 for(const it of items)if(it.front&&it.kind==='hole')drawItem(c,it,tt);
 for(const it of items)if(it.kind!=='hole'&&it.kind!=='glow'&&it.kind!=='text'&&it.kind!=='btn'&&it.kind!=='ytbtn')drawItem(c,it,tt);
 for(const it of items)if(it.kind==='glow')drawItem(c,it,tt);
 c.restore();
 if(img.fg){c.save();base();const fz=cm.z*(1+(cm.z-1)*.25),fx=WW/2+(wcx-WW/2)*1.22,fy=WH/2+(wcy-WH/2)*1.22;c.scale(fz,fz);c.translate(-fx,-fy);c.drawImage(img.fg,0,0);c.restore()}
 // top-layer items (text etc.)
 c.save();base();c.scale(cm.z,cm.z);c.translate(-wcx,-wcy);for(const it of items)if(it.kind==='text'||it.kind==='btn'||it.kind==='ytbtn')drawItem(c,it,tt);c.restore();
 for(const f of (sh.flash||[])){const d=tt-f.t;if(d>=0&&d<(f.dur||.18)){c.fillStyle='rgba(255,255,255,'+(1-d/(f.dur||.18))*.95+')';c.fillRect(-W,0,W*3,H)}}
 c.restore()}
let vign=null;
function vignette(){vign=document.createElement('canvas');vign.width=270;vign.height=480;const g=vign.getContext('2d');const r=g.createRadialGradient(135,230,90,135,240,330);r.addColorStop(0,'rgba(20,10,0,0)');r.addColorStop(1,'rgba(20,10,0,.34)');g.fillStyle=r;g.fillRect(0,0,270,480)}
function shotAt(t){for(let i=S.shots.length-1;i>=0;i--)if(t>=S.shots[i].start-1e-6)return i;return 0}
window.setup=async function(story,env,metas,caseUp){S=story;S.caseUp=caseUp!==false;ENV=env;META=metas;
 await document.fonts.load('900 80px Montserrat');await document.fonts.load('800 80px Poppins');
 for(const id of Object.keys(metas)){IMG[id]={meta:metas[id]};IMG[id].bg=await load('file://'+metas[id].bgPath);if(metas[id].fg)IMG[id].fg=await load('file://'+metas[id].fgPath)}
 for(const sh of S.shots){const mm=IMG[sh.set].meta;for(const ch of sh.chars||[]){}}
 vignette();return true};
function load(u){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img '+u));i.src=u})}
window.frame=function(fi){const t=fi/S.meta.fps;const si=shotAt(t),sh=S.shots[si];META=META;
 // current floorY for default char y
 const tr=sh.trans||{type:'cut',dur:0};const into=t-sh.start;
 ctx.imageSmoothingQuality='medium';
 if(si>0&&tr.dur>0&&into<tr.dur&&(tr.type==='dissolve'||tr.type==='whip')){const prev=S.shots[si-1],p=into/tr.dur;
  if(tr.type==='dissolve'){drawShot(ctx,prev,t,fi);bctx.globalAlpha=1;drawShot(bctx,sh,t,fi);ctx.globalAlpha=EASE.inout(p);ctx.drawImage(buf,0,0);ctx.globalAlpha=1}
  else{const e=EASE.inout(p);const off=e*W*1.2;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);for(const [k,a] of [[-.5,.3],[0,.4],[.5,.3]]){drawShot(bctx,prev,t,fi,{dx:-off+k*60*(p*(1-p)*4)});ctx.globalAlpha=a;ctx.drawImage(buf,0,0);}ctx.globalAlpha=1;
   const o2=(1-e)*W*1.2;let first=true;for(const [k,a] of [[-.5,.3],[0,.45],[.5,.3]]){drawShot(bctx,sh,t,fi,{dx:o2+k*60*(p*(1-p)*4)});ctx.globalAlpha=first?1:a;if(first){ctx.globalAlpha=.55}ctx.drawImage(buf,0,0);first=false}ctx.globalAlpha=1}}
 else{drawShot(ctx,sh,t,fi)}
 if(tr.type==='flash'&&tr.dur>0){const d=Math.abs(into);if(d<tr.dur/2){ctx.fillStyle='rgba(255,255,255,'+(1-d/(tr.dur/2))+')';ctx.fillRect(0,0,W,H)}}
 // flash before cut for next shot
 const nx=S.shots[si+1];if(nx&&nx.trans&&nx.trans.type==='flash'){const d=nx.start-t;if(d>0&&d<nx.trans.dur/2){ctx.fillStyle='rgba(255,255,255,'+(1-d/(nx.trans.dur/2))+')';ctx.fillRect(0,0,W,H)}}
 ctx.drawImage(vign,0,0,W,H);
 drawCap(ctx,t);return true};
})();
