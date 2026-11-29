import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.renderer.toneMappingExposure=1.25;
 k.lights({keyPos:[-3,5,4],keyColor:'#9fb8ff',key:2.8,sky:'#a9b9ff',ground:'#6d5a8a',hemi:.75,fillColor:'#ffcf9a',fill:.5,env:.4,points:[{p:[1.6,1.6,-2.2],c:'#ffc477',i:30,d:9,shadow:false},{p:[-1.8,1.4,-1.5],c:'#ffd9a3',i:14,d:7}]});
 const wp=k.tex(256,256,(g,w,h)=>{g.fillStyle='#5d68c2';g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.fillStyle=`rgba(255,240,170,${.4+k.rnd()*.5})`;const x=k.rnd()*w,y=k.rnd()*h,r=2+k.rnd()*4;g.beginPath();for(let j=0;j<10;j++){const a=j/10*6.28,rr=j%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()}},[3,2]);
 k.room({w:6,zb:-3.4,zf:7,h:3,wall:new THREE.MeshStandardMaterial({map:wp,roughness:.9}),floor:new THREE.MeshStandardMaterial({map:k.wood('#d29a62','#bf8650',[2,3],6),roughness:.5}),ceil:M('#8d94d6',.9),base:'#f3ecff'});
 // window + moon
 const night=k.tex(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1b2a6b');gr.addColorStop(1,'#5a6fc9');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<50;i++){g.fillStyle=`rgba(255,255,255,${.4+k.rnd()*.6})`;g.fillRect(k.rnd()*w,k.rnd()*h*.8,1.5,1.5)}g.fillStyle='#fff6d6';g.beginPath();g.arc(180,60,34,0,7);g.fill();g.fillStyle='#e6dcb0';g.beginPath();g.arc(170,52,7,0,7);g.arc(192,72,5,0,7);g.fill();g.fillStyle='#2a3470';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,h-30-((x*7)%5)*10);g.lineTo(w,h);g.fill()});
 P(1.7,1.6,-1.3,1.9,-3.32,new THREE.MeshBasicMaterial({map:night}));const fr=M('#f6f0e6',.5);B(1.9,.1,.12,-1.3,2.78,-3.3,fr);B(1.9,.1,.12,-1.3,1.02,-3.3,fr);B(.1,1.8,.12,-2.2,1.9,-3.3,fr);B(.1,1.8,.12,-.4,1.9,-3.3,fr);B(.06,1.7,.1,-1.3,1.9,-3.28,fr);B(1.7,.05,.1,-1.3,1.9,-3.28,fr);
 B(.45,2,.1,-2.35,1.7,-3.2,M('#ffb5c8',.9));B(.45,2,.1,-.25,1.7,-3.2,M('#ffb5c8',.9));
 // bed (right-back)
 B(2.0,.35,2.4,1.9,.28,-2.1,M('#c68a5a',.5));B(1.9,.28,2.3,1.9,.58,-2.1,M('#fff',.9),{r:.08});B(1.95,.14,1.4,1.9,.76,-1.6,M('#ff7a9a',.95),{r:.06});B(2.0,1.3,.12,1.9,.95,-3.25,M('#c68a5a',.5));B(.7,.15,.45,1.5,.82,-2.9,M('#fff',.9),{r:.07});B(.7,.15,.45,2.3,.82,-2.9,M('#a9d6ff',.9),{r:.07});S(.22,2.3,.96,-2.0,M('#ffd166',.9));S(.14,2.3,1.2,-2.0,M('#ffd166',.9));
 // nightstand + lamp (glowing)
 B(.5,.55,.45,.55,.28,-3.0,M('#8a5d38',.5));C(.05,.08,.05,.55,.6,-3.0,M('#444'));C(.03,.03,.3,.55,.78,-3.0,M('#666'));C(.12,.2,.25,.55,1.02,-3.0,glow('#ffc477',2.2));
 // desk + laptop glow
 B(1.5,.06,.7,-1.9,.75,-2.9,M('#e8d6b8',.5));B(.06,.73,.65,-2.6,.37,-2.9,M('#cdb893'));B(.06,.73,.65,-1.2,.37,-2.9,M('#cdb893'));
 B(.45,.02,.3,-1.8,.79,-2.8,M('#9aa5b1',.3,.8));const scr=new THREE.MeshBasicMaterial({map:k.chartTex()});B(.45,.3,.02,-1.8,.96,-2.95,M('#9aa5b1',.3,.8),{rx:-.1});P(.4,.25,-1.8,.96,-2.93,scr);
 k.chair(-1.8,0,-2.2,'#ff7a9a',Math.PI*.15);
 // rug + toys + fairy lights
 const rug=new THREE.Mesh(new THREE.CircleGeometry(1.3,48),new THREE.MeshStandardMaterial({color:'#7fd1c1',roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(0,.011,-.4);rug.scale.set(1,.7,1);k.add(rug,{cast:false});
 const rug2=rug.clone();rug2.scale.set(.6,.4,1);rug2.material=M('#fff2c4',1);rug2.position.y=.013;k.add(rug2,{cast:false});
 for(let i=0;i<14;i++)S(.04,-2.9+i*.42,2.75-Math.sin(i/13*3.14)*.3,-3.3,glow(['#ffd166','#ff7a9a','#7fe3ff','#fff'][i%4],3),{cast:false,seg:8});
 // poster + bookshelf
 B(.7,.95,.03,.6,2.0,-3.32,M('#fff',.4));P(.6,.85,.6,2.0,-3.3,new THREE.MeshBasicMaterial({map:k.tex(128,160,(g,w,h)=>{g.fillStyle='#2b3a8f';g.fillRect(0,0,w,h);g.fillStyle='#ffd166';g.beginPath();g.arc(64,60,26,0,7);g.fill();g.fillStyle='#ff7a9a';g.fillRect(20,110,88,18)})}));
 k.shelf(-2.55,0,-2.0,.9,1.3,3,{c:'#d8b88a'});
 // fg: beanbag + plant
 S(.5,-1.15,.32,1.6,M('#ff9f43',.95),{fg:true,sy:.7});k.plant(1.15,0,1.9,1.4,{fg:true,pot:'#7fd1c1'});
 k.squeezeX(0.76);
 return {sky:'#2a3470',cam:{}}}
