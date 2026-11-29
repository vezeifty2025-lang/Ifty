import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,5,6],keyColor:'#f3f8ff',key:3.6,sky:'#e8f4ff',ground:'#9fb6cc',hemi:.8,points:[{p:[0,2.6,0],c:'#bfe8ff',i:18,d:12}]});
 const panel=k.tex(256,256,(g,w,h)=>{g.fillStyle='#e9eef3';g.fillRect(0,0,w,h);g.strokeStyle='#aab6c2';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();g.fillStyle='#8c99a6';for(const [x,y] of [[14,14],[w-14,14],[14,h-14],[w-14,h-14]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}k.noise(g,w,h,.05)},[3,2]);
 const wm=new THREE.MeshStandardMaterial({map:panel,roughness:.35,metalness:.25});
 const fm=new THREE.MeshStandardMaterial({map:k.tex(256,256,(g,w,h)=>{g.fillStyle='#8fa4b9';g.fillRect(0,0,w,h);g.strokeStyle='#5b6e82';g.lineWidth=4;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke()}g.fillStyle='#b4c6d8';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2==0)g.fillRect(i*w/8+3,j*h/8+3,w/8-6,h/8-6)},[3,5]),roughness:.4,metalness:.5});
 k.room({w:6,zb:-3.6,zf:7,h:3.4,wall:wm,floor:fm,ceil:new THREE.MeshStandardMaterial({map:panel,roughness:.5,emissive:'#ffffff',emissiveIntensity:.35}),base:'#d0e8f4'});
 // space view
 const sp=k.tex(512,512,(g,w,h)=>{g.fillStyle='#050816';g.fillRect(0,0,w,h);for(let i=0;i<220;i++){g.fillStyle=`rgba(255,255,255,${.4+k.rnd()*.6})`;g.fillRect(k.rnd()*w,k.rnd()*h,1+k.rnd()*2,1+k.rnd()*2)}const gr=g.createRadialGradient(150,330,10,170,350,160);gr.addColorStop(0,'#ffd7a3');gr.addColorStop(.3,'#e56b3c');gr.addColorStop(.7,'#7a2a4f');gr.addColorStop(1,'#1b1040');g.fillStyle=gr;g.beginPath();g.arc(170,350,150,0,7);g.fill();g.strokeStyle='rgba(255,230,200,.5)';g.lineWidth=6;g.beginPath();g.ellipse(170,350,230,38,-.3,0,7);g.stroke();const gr2=g.createRadialGradient(420,90,2,420,90,50);gr2.addColorStop(0,'#fff');gr2.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr2;g.fillRect(360,30,120,120)});
 P(4.2,2.6,0,1.9,-3.5,new THREE.MeshBasicMaterial({map:sp}));
 const fr=M('#c5d0da',.3,.7);B(4.4,.18,.2,0,3.28,-3.5,fr);B(4.4,.18,.2,0,.58,-3.5,fr);B(.18,2.8,.2,-2.15,1.9,-3.5,fr);B(.18,2.8,.2,2.15,1.9,-3.5,fr);B(.1,2.6,.1,0,1.9,-3.45,fr);
 // consoles
 for(const s of [-1,1]){B(1.3,.9,1.6,s*2.1,.45,-2.2,M('#dce4ec',.35,.4),{r:.05});B(1.2,.04,1.4,s*2.1,.92,-2.2,M('#27323f',.3,.6),{r:0});
  P(1.0,.55,s*2.1,1.35,-2.9,new THREE.MeshBasicMaterial({map:k.chartTex()}),{ry:0});for(let i=0;i<6;i++)B(.1,.03,.1,s*2.1-.4+i*.16,.96,-1.8,glow(['#4be39a','#ff6b6b','#ffd166','#6ec6ff'][i%4],1.6),{r:0});}
 // glow strips
 for(const x of [-2.9,2.9])B(.05,.08,12,x,2.5,2,glow('#7fe3ff',3),{cast:false,r:0});B(5,.06,.06,0,2.9,-3.5,glow('#7fe3ff',3),{cast:false,r:0});
 for(const z of [-2,1,4])B(2.4,.05,.6,0,3.37,z,glow('#ffffff',3),{cast:false,r:0});
 // ribs & pipes
 for(const z of [-1,2,5]){B(6.1,.15,.2,0,3.3,z,M('#aab8c6',.4,.6));B(.2,3.4,.2,-3,1.7,z,M('#aab8c6',.4,.6));B(.2,3.4,.2,3,1.7,z,M('#aab8c6',.4,.6))}
 for(let i=0;i<3;i++)C(.07,.07,12,-2.6+i*.18,3.0,2,M('#e9a23b',.4,.7),{rx:Math.PI/2});
 // pilot chair (fg)
 B(.6,.15,.6,-1.15,.45,1.8,M('#2f6fb0',.5),{fg:true,r:.07});B(.6,.9,.14,-1.15,.95,1.5,M('#2f6fb0',.5),{fg:true,r:.07});C(.07,.09,.4,-1.15,.2,1.8,M('#9aa5b1',.3,.8),{fg:true});
 k.squeezeX(0.8);
 return {sky:'#0a0f24',cam:{}}}
