import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,4,6],keyColor:'#ffe3c0',key:3.6,sky:'#ffe9cf',ground:'#8a96a8',hemi:1.1,env:.7,points:[{p:[0,2.2,1.5],c:'#ffe0b8',i:8,d:10}]});
 const sky=k.tex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f6fd0');gr.addColorStop(.45,'#8cc3f2');gr.addColorStop(.72,'#ffd29a');gr.addColorStop(1,'#ff9a5c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const x=k.rnd()*w,y=h*.5+k.rnd()*h*.5,r=30+k.rnd()*60;const cg=g.createRadialGradient(x,y,2,x,y,r);cg.addColorStop(0,'rgba(255,255,255,.85)');cg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=cg;g.fillRect(x-r,y-r,2*r,2*r)}
  const sg=g.createRadialGradient(w*.62,h*.82,4,w*.62,h*.82,90);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=sg;g.fillRect(0,h*.5,w,h*.5)});
 const wall=k.tex(256,256,(g,w,h)=>{g.fillStyle='#7d8696';g.fillRect(0,0,w,h);k.noise(g,w,h,.08,5000,'255,255,255');k.noise(g,w,h,.1,5000,'0,0,0');g.strokeStyle='#363c48';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4)},[2,2]);
 const wm=new THREE.MeshStandardMaterial({map:wall,roughness:.7,metalness:.2});
 k.room({w:4.4,zb:-2.8,zf:7,h:2.6,wall:wm,floor:new THREE.MeshStandardMaterial({map:k.carpet('#2d3340',[3,5]),roughness:.9}),ceil:wm,base:'#20242b'});
 // windshield: sky plane with frame
 P(4.0,2.0,0,1.5,-2.74,new THREE.MeshBasicMaterial({map:sky}));
 const fr=M('#20242b',.5,.4);B(3.9,.2,.2,0,2.45,-2.7,fr);B(3.9,.16,.2,0,.68,-2.7,fr);B(.2,1.9,.2,-1.95,1.55,-2.7,fr);B(.2,1.9,.2,1.95,1.55,-2.7,fr);B(.1,1.7,.1,-.6,1.55,-2.7,fr);B(.1,1.7,.1,.6,1.55,-2.7,fr);
 // dashboard shelf with screens
 B(4.2,.35,.9,0,.45,-2.35,M('#2a2f3a',.5,.3),{r:.04});B(4.2,.06,.9,0,.72,-2.35,M('#171a21',.4,.4),{r:.02});
 for(const x of [-1.2,-.4,.4,1.2])P(.6,.4,x,.88,-2.12,new THREE.MeshBasicMaterial({map:k.chartTex()}),{rx:-.5});
 for(let i=0;i<10;i++)B(.07,.03,.07,-1.6+i*.35,.76,-1.95,glow(['#4be39a','#ff6b6b','#ffd166','#6ec6ff'][i%4],1.8),{r:0});
 // overhead panel
 B(2.2,.12,1.1,0,2.5,-1.6,M('#2c313c',.5,.4));for(let i=0;i<16;i++)B(.08,.03,.08,-.9+(i%8)*.25,2.43,-1.3-(i>7?.3:0),glow(['#ffd166','#6ec6ff','#4be39a'][i%3],1.6),{r:0});
 // center pedestal (fg) + seats (fg)
 
 for(const s of [-1,1]){B(.62,.22,.7,s*1.0,.3,.9,M('#3b4a68',.8),{fg:true,r:.08});B(.62,1.0,.14,s*1.0,.9,1.3,M('#3b4a68',.8),{fg:true,r:.07});B(.5,.1,.12,s*1.0,1.5,1.3,M('#d8dde6',.8),{fg:true,r:.04})}
 k.squeezeX(0.8);
 return {sky:'#8cc3f2',cam:{}}}
