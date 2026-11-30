import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,7,5],keyColor:'#fff3d6',key:4,sky:'#fff7e6',ground:'#d9c9a6',hemi:.7,points:[{p:[0,3.8,-1],c:'#ffe7b8',i:30,d:12}]});
 const marble=k.tex(256,256,(g,w,h)=>{g.fillStyle='#f1ece2';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.strokeStyle=`rgba(120,110,100,${.08+k.rnd()*.12})`;g.lineWidth=1+k.rnd()*2;g.beginPath();g.moveTo(k.rnd()*w,0);g.bezierCurveTo(k.rnd()*w,h*.3,k.rnd()*w,h*.6,k.rnd()*w,h);g.stroke()}g.strokeStyle='#bfb29c';g.lineWidth=4;g.strokeRect(0,0,w,h)},[3,5]);
 k.room({w:6,zb:-4,zf:7,h:4.2,wall:new THREE.MeshStandardMaterial({map:k.plaster('#f0e4c8'),roughness:.8}),floor:new THREE.MeshStandardMaterial({map:marble,roughness:.15,metalness:.1}),ceil:M('#f7f0e0',.9,0,{emissive:'#fff0d0',emissiveIntensity:.3}),base:'#b9893c'});
 // vault door (back centre)
 B(3.0,3.0,.4,0,1.7,-3.8,M('#9aa5af',.3,.8),{r:.05});C(1.2,1.2,.3,0,1.7,-3.5,M('#c9d2da',.2,.95),{rx:Math.PI/2,seg:48});C(.9,.9,.34,0,1.7,-3.45,M('#aab4be',.25,.95),{rx:Math.PI/2,seg:48});
 for(let i=0;i<8;i++){const a=i/8*6.28;C(.04,.04,.7,Math.cos(a)*.0,1.7,-3.3,M('#d4a017',.25,1),{rz:a,rx:Math.PI/2,seg:10})}S(.18,0,1.7,-3.25,M('#d4a017',.2,1));
 for(let i=0;i<12;i++){const a=i/12*6.28;S(.05,Math.cos(a)*1.35,1.7+Math.sin(a)*1.35,-3.55,M('#6b7783',.3,.9),{seg:8})}
 B(2.4,.35,.05,0,3.55,-3.55,M('#d4a017',.3,.9));P(2.2,.28,0,3.55,-3.52,new THREE.MeshBasicMaterial({map:k.label('VAULT',512,64,'#d4a017','#2b1d14')}));
 // teller counters either side
 for(const s of [-1,1]){B(1.6,1.1,.8,s*2.0,.55,-2.6,M('#6b4226',.35),{r:.03});B(1.7,.08,.9,s*2.0,1.12,-2.6,M('#e9e2d3',.2,.1),{r:.02});P(1.5,.9,s*2.0,1.6,-2.45,new THREE.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.35,roughness:.05}));B(1.6,.05,.05,s*2.0,2.05,-2.45,M('#d4a017',.3,.9));}
 // pillars + chandelier
 for(const s of [-1,1])for(const z of [-1.2,2.0]){C(.28,.3,4.2,s*2.55,2.1,z,M('#efe6d2',.35));C(.38,.38,.14,s*2.55,.07,z,M('#d4c8a8'));C(.38,.38,.14,s*2.55,4.1,z,M('#d4c8a8'))}
 for(let i=0;i<6;i++){const a=i/6*6.28;C(.015,.015,.5,Math.cos(a)*.5,3.65,-.5+Math.sin(a)*.5,M('#d4a017',.2,1));S(.09,Math.cos(a)*.5,3.35,-.5+Math.sin(a)*.5,glow('#fff0c0',3),{cast:false,seg:10})}C(.04,.04,.7,0,3.95,-.5,M('#d4a017',.2,1));
 // gold bars stack + stanchions (fg)
 for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)B(.4,.15,.2,-1.2+j*.42+i*.2,.08+i*.16,1.8,M('#f4c430',.25,1),{fg:true,r:.02});
 for(const x of [.7,1.3]){C(.03,.03,.9,x,.45,1.7,M('#d4a017',.2,1),{fg:true});C(.12,.12,.04,x,.02,1.7,M('#d4a017',.2,1),{fg:true})}B(.6,.03,.03,1.0,.8,1.7,M('#c4262e'),{fg:true});
 // rug
 P(2.2,3.6,0,.012,0,M('#9b1c2e',.95),{rx:-Math.PI/2});
 return {sky:'#f0e4c8',cam:{}}}
