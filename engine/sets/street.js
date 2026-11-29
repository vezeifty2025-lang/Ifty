import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[4,8,5],keyColor:'#fff4dc',key:4.6,sky:'#bfe0ff',ground:'#e6dccb',hemi:.7,shadowExt:12,points:[]});
 // ground
 B(14,.1,40,0,-.05,-10,new THREE.MeshStandardMaterial({map:k.asphalt([3,12]),roughness:.9}),{r:0});
 // lane marks
 for(let z=-30;z<8;z+=2)B(.12,.01,1,0,.01,z,M('#ffe27a',.6),{r:0,cast:false});
 // sidewalks + kerbs
 for(const s of [-1,1]){B(3,.16,40,s*3.3,.08,-10,new THREE.MeshStandardMaterial({map:k.tiles('#e8e2d6','#b9b2a3',4,[2,10]),roughness:.8}),{r:0});B(.12,.18,40,s*1.8,.09,-10,M('#c9c3b6'),{r:0})}
 // buildings
 const mats=['#e8c9a0','#cfe0ee','#f0b4a0','#d9e6c8','#f3dca1','#bfd4e8'];
 const bld=(x,z,w,h,d,ci,fl)=>{const t=k.windows(w,h,Math.round(w*1.6),fl||Math.round(h/1.4),'#cfeaff',mats[ci%6]);t.repeat.set(1,1);const m=new THREE.MeshStandardMaterial({map:t,roughness:.7});
  B(w,h,d,x,h/2,z,m,{r:0});B(w+.2,.15,d+.2,x,h+.07,z,M('#ffffff',.5),{r:0});};
 let z=-24;for(let i=0;i<7;i++){const w=3.2+(i%3)*.6,h=6+(i*5%5)*2;bld(-4.8-w/2,z+w/2+(0),w,h,w,i);z+=w+.1}
 z=-24;for(let i=0;i<7;i++){const w=3.4+(i%2)*.8,h=7+(i*3%4)*2;bld(4.8+w/2,z+w/2,w,h,w,i+2);z+=w+.1}
 // storefront on left facade
 B(.1,2.4,4,-4.78,1.2,-5,M('#f6efe3',.7),{r:0});B(.06,1.6,3.2,-4.73,1.2,-5,new THREE.MeshStandardMaterial({color:'#a8d8f0',emissive:'#7fc3ee',emissiveIntensity:.5,roughness:.1}),{r:0});
 B(.7,.5,4.2,-4.55,2.6,-5,M('#e63946',.6),{r:.03});P(3.8,.4,-4.19,2.6,-5,new THREE.MeshBasicMaterial({map:k.label('CAFE',512,64,'#e63946','#fff')}),{ry:Math.PI/2});
 for(let i=0;i<5;i++)B(.5,.9,3.4/5,-4.45,.25,-6.4+i*.8,M(['#e63946','#ffd166','#2a9d8f'][i%3],.6),{r:.02});
 // background far buildings + sky
 for(let i=0;i<9;i++){const h=8+k.rnd()*14;B(3,h,3,-12+i*3,h/2,-36,M(['#aac4de','#c3d3e4','#d8c7b3'][i%3],.8),{r:0})}
 // cars
 const car=(x,z,c,ry=0)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;k.scene.add(g);const bm=M(c,.25,.5);B(1.8,.5,4.2,0,.5,0,bm,{parent:g,r:.15});B(1.6,.5,2.2,0,.98,-.1,M('#b8e0ff',.05,.6),{parent:g,r:.2});for(const [wx,wz] of [[-.9,1.3],[.9,1.3],[-.9,-1.3],[.9,-1.3]])C(.34,.34,.25,wx,.34,wz,M('#222',.8),{parent:g,rz:Math.PI/2});B(.3,.15,.05,-.55,.5,2.1,glow('#fff6c0',2),{parent:g});B(.3,.15,.05,.55,.5,2.1,glow('#fff6c0',2),{parent:g})};
 car(.9,-9,'#e63946',Math.PI);car(-.9,-15,'#2a7de1');car(.9,-22,'#f4c430',Math.PI);
 // trees + lamp posts + traffic light
 const tree=(x,z)=>{C(.1,.14,1.6,x,.8,z,M('#6b4a2b'));for(let i=0;i<4;i++)S(.7-i*.06,x+(i%2?.3:-.3)*.5,2.1+i*.35,z,M(['#4aa85a','#58b868','#3d9650','#6ac47a'][i],.8),{seg:16})};
 for(let i=0;i<6;i++){tree(-1.9,-2-i*5);tree(1.9,-4-i*5)}
 const lamp=(x,z)=>{C(.05,.07,3.6,x,1.8,z,M('#37424d',.5,.7));B(.7,.08,.08,x+(x<0?.3:-.3),3.6,z,M('#37424d'));S(.15,x+(x<0?.6:-.6),3.55,z,glow('#fff2b8',2))};
 for(let i=0;i<5;i++){lamp(-1.9,-1-i*5);lamp(1.9,-3.5-i*5)}
 C(.06,.06,4,2.0,2,-5,M('#444'));B(.28,.8,.2,2.0,4,-5,M('#222'));S(.08,2.0,4.25,-4.88,glow('#ff4040',2));S(.08,2.0,4.0,-4.88,M('#333'));
 // bench + hydrant fg
 B(.4,.08,1.3,-4.2,.5,1.6,M('#8b5a2b',.6),{fg:true});B(.06,.5,1.3,-4.4,.8,1.6,M('#8b5a2b',.6),{fg:true});B(.4,.5,.06,-4.2,.25,1.0,M('#333'),{fg:true});B(.4,.5,.06,-4.2,.25,2.2,M('#333'),{fg:true});
 C(.14,.17,.6,-2.2,.3,1.5,M('#d93025',.4),{fg:true});S(.15,-2.2,.62,1.5,M('#d93025',.4),{fg:true});
 return {sky:'#a8d8ff',fog:['#d9ecff',20,50],cam:{x:-3.3,y:1.45,dist:4.8,hor:.46}}}
