import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,5,6],keyColor:'#5a86b8',key:.55,sky:'#18304a',ground:'#050a12',hemi:.28,points:[{p:[0,2.0,2.2],c:'#ffe7a8',i:16,d:7},{p:[0,2.4,-2.6],c:'#ff7a3a',i:3,d:6}]});
 const metal=k.tex(256,256,(g,w,h)=>{g.fillStyle='#6fb5b3';g.fillRect(0,0,w,h);g.strokeStyle='#3f8786';g.lineWidth=4;g.strokeRect(0,0,w,h);g.fillStyle='#4f9a98';for(const [x,y] of [[10,10],[w-10,10],[10,h-10],[w-10,h-10],[w/2,10],[w/2,h-10]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}for(let i=0;i<40;i++){g.fillStyle=`rgba(190,110,50,${k.rnd()*.15})`;g.fillRect(k.rnd()*w,k.rnd()*h,4+k.rnd()*18,2)}k.noise(g,w,h,.06)},[3,2]);
 const wm=new THREE.MeshStandardMaterial({map:metal,roughness:.45,metalness:.35});
 const grate=k.tex(128,128,(g,w,h)=>{g.fillStyle='#4f7f88';g.fillRect(0,0,w,h);g.fillStyle='#b8d8dc';for(let i=0;i<8;i++)for(let j=0;j<8;j++)g.fillRect(i*16+2,j*16+2,12,12)},[3,6]);
 k.room({w:5,zb:-4.2,zf:7,h:3.2,wall:wm,floor:new THREE.MeshStandardMaterial({map:grate,roughness:.5,metalness:.5}),ceil:new THREE.MeshStandardMaterial({map:metal,roughness:.5,emissive:'#7fe0d6',emissiveIntensity:.02}),base:'#e8a23b'});
 // ribs
 for(const z of [-3,-1,1,3]){const m=M('#e7b04a',.35,.5);B(.28,3.3,.3,-2.45,1.6,z,m);B(.28,3.3,.3,2.45,1.6,z,m);B(5,.28,.3,0,3.15,z,m)}
 // portholes with water
 const water=k.tex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h*.3,5,w/2,h/2,w*.8);gr.addColorStop(0,'#7fe6ff');gr.addColorStop(1,'#0a6d9a');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<22;i++){g.strokeStyle=`rgba(255,255,255,${.3+k.rnd()*.5})`;g.lineWidth=2;g.beginPath();g.arc(k.rnd()*w,k.rnd()*h,3+k.rnd()*9,0,7);g.stroke()}g.fillStyle='#ffb347';for(const [x,y] of [[70,150],[180,90]]){g.beginPath();g.ellipse(x,y,22,10,0,0,7);g.fill();g.beginPath();g.moveTo(x+18,y);g.lineTo(x+36,y-10);g.lineTo(x+36,y+10);g.fill()}});
 for(const s of [-1,1])for(const z of [-2,0.1,2.2]){C(.5,.5,.14,s*2.4,1.85,z,M('#e7b04a',.3,.8),{rz:Math.PI/2});const m=new THREE.Mesh(new THREE.CircleGeometry(.4,32),new THREE.MeshBasicMaterial({map:water}));m.position.set(s*2.32,1.85,z);m.rotation.y=-s*Math.PI/2;k.add(m,{cast:false})}
 // pipes
 for(let i=0;i<3;i++){C(.08,.08,12,-2.2,.7+i*.28,1,M(['#d9473c','#e7b04a','#cfe3ea'][i],.4,.7),{rx:Math.PI/2});C(.08,.08,12,2.2,2.6-i*.0+i*.12,1,M(['#cfe3ea','#d9473c','#e7b04a'][i],.4,.7),{rx:Math.PI/2})}
 // end hatch door
 B(1.7,2.4,.2,0,1.2,-4.1,M('#c9d6d6',.3,.7));B(1.4,2.1,.1,0,1.2,-3.95,M('#e8c25a',.35,.6));C(.28,.28,.12,0,1.3,-3.86,M('#9a7b22',.3,.9),{rx:Math.PI/2});for(let i=0;i<6;i++){const a=i/6*6.28;C(.035,.035,.55,Math.cos(a)*.0,1.3,-3.8,M('#9a7b22',.3,.9),{rz:a,seg:8,rx:Math.PI/2})}
 B(.4,.1,.02,0,2.5,-3.95,glow('#ff6a3d',2.5));
 // ceiling lights
 for(const z of [-3,-1,1,3])C(.16,.16,.06,0,3.15,z,glow('#fff7d0',3),{cast:false});
 // barrels + crate (fg)
 C(.28,.28,.7,-1.0,.35,1.8,M('#c0392b',.5,.4),{fg:true});B(.6,.5,.6,1.1,.25,1.7,M('#b98355',.7),{fg:true});B(.62,.04,.62,1.1,.52,1.7,M('#8a5d38'),{fg:true});
 k.squeezeX(0.7);
 return {sky:'#02070d',cam:{}}}
