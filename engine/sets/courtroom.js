import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,6,5],keyColor:'#fff0d2',key:4,sky:'#fff3dc',ground:'#b98c5a',hemi:.6,points:[{p:[0,3.4,-1],c:'#ffe2b0',i:25,d:10}]});
 const pan=k.tex(256,256,(g,w,h)=>{g.fillStyle='#b9743c';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.strokeStyle=`rgba(60,25,5,${.05+k.rnd()*.1})`;g.lineWidth=1+k.rnd()*2;g.beginPath();const x=k.rnd()*w;g.moveTo(x,0);g.bezierCurveTo(x+6,h*.3,x-6,h*.6,x+3,h);g.stroke()}g.strokeStyle='#7c4720';g.lineWidth=6;g.strokeRect(14,14,w-28,h-28);g.strokeRect(34,34,w-68,h-68)},[2,1]);
 const wm=new THREE.MeshStandardMaterial({map:pan,roughness:.45});
 k.room({w:6,zb:-3.8,zf:7,h:3.8,wall:wm,floor:new THREE.MeshStandardMaterial({map:k.checker('#efe6d6','#b8a58a',6,[4,6]),roughness:.25,metalness:.1}),ceil:M('#f3e8d4',.9,0,{emissive:'#fff3dc',emissiveIntensity:.3}),base:'#7c4720'});
 // judge bench
 B(3.0,1.5,.9,0,.75,-3.0,M('#9a5a2c',.35),{r:.04});B(3.2,.1,1.1,0,1.55,-3.0,M('#6e3a18',.3),{r:.03});B(2.6,1.0,.06,0,.8,-2.53,M('#b06a35',.4));
 for(let i=0;i<4;i++)B(.5,.7,.04,-1.0+i*.65,.8,-2.5,M('#c58049',.4),{r:.01});
 k.chair(0,1.5,-3.3,'#7b1f2b',0,1.25);B(.3,.08,.2,.9,1.62,-2.8,M('#5b3216'));C(.06,.06,.24,-.6,1.72,-2.8,M('#5b3216'),{rz:Math.PI/2});
 // seal + flag + scales
 const seal=k.tex(256,256,(g,w,h)=>{g.fillStyle='#f4c430';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#8a6a10';g.lineWidth=8;g.beginPath();g.arc(128,128,100,0,7);g.stroke();g.fillStyle='#8a6a10';g.fillRect(122,50,12,130);g.fillRect(70,60,116,8);g.beginPath();g.arc(76,110,22,0,3.14);g.arc(180,110,22,0,3.14);g.fill()});
 P(1,1,0,3.0,-3.7,new THREE.MeshBasicMaterial({map:seal,transparent:true}));
 const flag=k.tex(256,160,(g,w,h)=>{for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#c4262e';g.fillRect(0,i*h/13,w,h/13+1)}g.fillStyle='#2a3b8f';g.fillRect(0,0,w*.42,h*.54);g.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<4;j++)g.fillRect(8+i*20,8+j*20,4,4)});
 for(const s of [-1,1]){C(.03,.03,3.2,s*1.9,1.6,-3.5,M('#d4a017',.3,.8));P(1.0,.62,s*1.9+.55*(s),2.8,-3.5,new THREE.MeshBasicMaterial({map:flag}))}
 // columns
 for(const s of [-1,1]){C(.22,.25,3.6,s*2.4,1.8,-3.3,M('#f1e7d3',.4));C(.3,.3,.15,s*2.4,.07,-3.3,M('#d8c9aa'));C(.3,.3,.15,s*2.4,3.6,-3.3,M('#d8c9aa'))}
 // counsel tables
 for(const s of [-1,1]){B(1.3,.08,.7,s*1.25,.8,-.6,M('#8a4f24',.35));B(1.2,.8,.06,s*1.25,.4,-.3,M('#7a431c'));B(.2,.04,.28,s*1.25,.86,-.6,M('#fff'));k.chair(s*1.25,0,-1.5,'#2e3a59',0)}
 // witness stand (left)
 k.chair(1.0,0,1.5,'#2e3a59',-.4,1.3).traverse(o=>{});
 for(const z of [-1.6,0,1.5])B(.1,.1,.1,0,3.7,z,M('#333'),{cast:false});
 for(const x of [-1.5,0,1.5])S(.18,x,3.55,-1,glow('#ffe2b0',3),{cast:false,seg:12});
 return {sky:'#f3e8d4',cam:{}}}
