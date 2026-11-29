import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[2,6,5],points:[{p:[0,2.9,1],i:14,d:10}],fillColor:'#fff'});
 k.room({w:6,zb:-3.4,zf:7,h:3.2,wall:new THREE.MeshStandardMaterial({map:k.plaster('#fff6e0'),roughness:.9}),floor:new THREE.MeshStandardMaterial({map:k.checker('#f3f6f8','#a9cfe6',8,[4,6]),roughness:.25,metalness:.05}),ceil:M('#fafafa',.9,0,{emissive:'#ffffff',emissiveIntensity:.4}),base:'#2e7d5b'});
 const cols=['#e63946','#f4a261','#2a9d8f','#457b9d','#ffd166','#8ecae6','#e76f51','#6a994e','#fff','#9b5de5'];
 const shelfRow=(x,sgn)=>{ // shelf unit running along z at x
  const m=M('#e9eef2',.5,.3);B(.5,2.1,6.4,x,1.05,-.2,m,{r:.01});
  for(let r=0;r<5;r++){const y=.25+r*.42;B(.52,.03,6.4,x,y,-.2,M('#cfd8de',.4,.5),{r:0});
   for(let z=-3.3;z<3;z+=.15){const c=cols[(k.rnd()*cols.length)|0],h=.14+k.rnd()*.2,w=.1+k.rnd()*.07;
    if(k.rnd()>.55)C(.045,.045,h,x-sgn*.2,y+.015+h/2,z,M(c,.4),{seg:10});else B(.11,h,w,x-sgn*.2,y+.015+h/2,z,M(c,.55),{r:.008})}}
  B(.04,.5,6.4,x-sgn*.26,2.3,-.2,M('#2e7d5b',.5),{r:0});};
 shelfRow(-2.15,-1);shelfRow(2.15,1);
 // far wall: fridge doors + signs
 for(let i=-1;i<=1;i++){B(1.1,2.1,.5,i*1.2,1.05,-3.1,M('#dfe9ee',.3,.5));P(.95,1.9,i*1.2,1.05,-2.84,new THREE.MeshStandardMaterial({color:'#bfe6ff',emissive:'#9fd8ff',emissiveIntensity:.9,transparent:true,opacity:.8}));
  for(let r=0;r<4;r++)for(let c=0;c<5;c++)B(.12,.2,.1,i*1.2-.4+c*.2,.3+r*.45,-2.82,M(cols[(r*5+c+i+9)%10],.5),{r:.01,cast:false})}
 const sign=(t,x,y,z,c)=>{B(1.4,.45,.06,x,y,z,M('#fff',.5));P(1.3,.35,x,y,z+.04,new THREE.MeshBasicMaterial({map:k.label(t,512,128,c,'#fff')}));C(.01,.01,.6,x-.5,y+.5,z,M('#666'));C(.01,.01,.6,x+.5,y+.5,z,M('#666'))};
 sign('AISLE 5',0,2.7,-1.8,'#e63946');sign('FRESH',0,2.5,-3,'#2e7d5b');
 // lights
 for(const z of [-2,0.5,3])B(1.6,.05,.4,0,3.17,z,glow('#fffbe8',2.5),{cast:false,r:0});
 // cart (fg) + basket
 const wire=M('#c8d0d8',.3,.9);B(.9,.04,.6,1.0,.5,1.7,wire,{fg:true,r:0});for(let i=0;i<7;i++){B(.02,.4,.6,0.58+i*.14,.7,1.7,wire,{fg:true,r:0})}B(.9,.02,.02,1.0,.9,1.4,wire,{fg:true,r:0});B(.9,.02,.02,1.0,.9,2.0,wire,{fg:true,r:0});C(.06,.06,.04,0.7,.06,1.5,M('#222'),{fg:true,rz:Math.PI/2});C(.06,.06,.04,1.3,.06,1.5,M('#222'),{fg:true,rz:Math.PI/2});
 B(.3,.25,.2,0.9,.7,1.7,M('#e63946'),{fg:true});B(.25,.2,.2,1.2,.65,1.7,M('#ffd166'),{fg:true});
 // floor stack display
 for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)B(.35,.25,.35,-1.4+j*.37+i*.18,.13+i*.25,-1.6,M(cols[(i+j)%10],.6));
 return {sky:'#fff3d8'}}
