import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[-5,7,5],keyColor:'#ffe0b0',key:4.4,sky:'#ffe9c8',ground:'#d8b88e',hemi:.65,shadowExt:12});
 const cob=new THREE.MeshStandardMaterial({map:k.cobble([9,30]),roughness:.85});
 B(10,.1,44,0,-.05,-12,cob,{r:0});
 // timber-frame buildings both sides
 const timber=(x,z,w,h,d,wallc,side)=>{const t=k.tex(256,256,(g,W,H)=>{g.fillStyle=wallc;g.fillRect(0,0,W,H);k.noise(g,W,H,.07);g.fillStyle='#4a2e1b';const n=3;for(let i=0;i<=n;i++)g.fillRect(i*W/n-5,0,10,H);for(let j=0;j<=3;j++)g.fillRect(0,j*H/3-5,W,10);g.strokeStyle='#4a2e1b';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(W/n,H/3);g.moveTo(W,0);g.lineTo(W-W/n,H/3);g.stroke();
   g.fillStyle='#fdf3c8';for(let i=0;i<n;i++)for(let j=1;j<3;j++){g.fillRect(i*W/n+22,j*H/3+16,W/n-44,H/3-34);g.fillStyle='#4a2e1b';g.fillRect(i*W/n+W/n/2-3,j*H/3+16,6,H/3-34);g.fillStyle='#fdf3c8'}},[Math.ceil(d/2.2),Math.ceil(h/2.8)]);
  B(w,h,d,x,h/2,z,new THREE.MeshStandardMaterial({map:t,roughness:.8}),{r:0});B(w+.4,.3,d+.4,x,h+.1,z,M('#8e3b2c',.7),{r:0});
  // roof
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(0,Math.max(w,d)*.62,1.6,4,1),M('#8e3b2c',.75));roof.position.set(x,h+1.0,z);roof.rotation.y=Math.PI/4;roof.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));k.add(roof)};
 const cols=['#f0d9a8','#e9c7a0','#d9c19a','#f2e0b8'];
 let z=-30;for(let i=0;i<7;i++){const d=3.6+(i%3)*.5,h=5+(i%3)*1.2;timber(-4.6-1.6,z+d/2,3.2,h,d,cols[i%4]);z+=d+.1}
 z=-30;for(let i=0;i<7;i++){const d=3.8+(i%2)*.6,h=5.2+(i%3);timber(4.6+1.6,z+d/2,3.2,h,d,cols[(i+1)%4]);z+=d+.1}
 // end building across
 B(14,8,1,0,4,-34,M('#d9b98a',.8),{r:0});S(1.3,0,9,-34,M('#c9a56a',.6));C(.9,.9,3,0,6.5,-34,M('#d9b98a',.7));
 // lamps (gas)
 const lamp=(x,z)=>{C(.05,.07,3,x,1.5,z,M('#2a2a2e',.4,.8));B(.3,.35,.3,x,3.15,z,M('#2a2a2e',.5,.8));B(.2,.25,.2,x,3.15,z,glow('#ffd27a',2.4))};
 for(let i=0;i<5;i++){lamp(-2.1,-1-i*5);lamp(2.1,-3.5-i*5)}
 // market stall left, barrels/crates, cart
 const awn=k.tex(256,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#c4262e';g.fillRect(i*w/8,0,w/8,h)}});
 B(.1,2.2,.1,-1.9,1.1,-1.8,M('#6b4226'));B(.1,2.2,.1,-3.9,1.1,-1.8,M('#6b4226'));B(2.3,.06,1.2,-2.9,2.15,-2.0,new THREE.MeshStandardMaterial({map:awn}),{rx:.35});B(2,.1,.9,-2.9,.8,-2.1,M('#a06a38',.6));
 for(let i=0;i<6;i++)S(.11,-3.6+i*.28,.97,-2.1,M(['#e63946','#f4a261','#6a994e'][i%3],.5),{seg:10});
 for(const [x,zz] of [[-1.5,-3],[2.3,-3.4]])C(.35,.3,.7,x,.35,zz,M('#8a5d38',.6),{});for(const [x,zz] of [[3.1,-1.2],[3.6,-1.8]])B(.6,.5,.6,x,.25,zz,M('#b98355',.7));
 // cart wheel + cart (fg)
 const wm=M('#6b4226',.6);B(1.3,.1,.8,1.6,.5,1.7,wm,{fg:true});B(1.3,.4,.05,1.6,.7,1.3,wm,{fg:true});B(1.3,.4,.05,1.6,.7,2.1,wm,{fg:true});for(const zz of [1.28,2.12]){const w=C(.35,.35,.06,1.6,.35,zz,wm,{fg:true,rx:Math.PI/2});for(let i=0;i<4;i++)B(.6,.04,.04,1.6,.35,zz,wm,{fg:true,rz:i*Math.PI/4})}
 for(let i=0;i<5;i++)S(.14,1.3+i*.16,.78,1.7,M(['#e63946','#6a994e'][i%2],.5),{fg:true,seg:10});
 C(.3,.28,.6,-1.1,.3,1.8,M('#8a5d38',.6),{fg:true});
 return {sky:'#ffd9a0',fog:['#ffe8c8',22,55],cam:{x:0,y:1.45,hor:.46}}}
