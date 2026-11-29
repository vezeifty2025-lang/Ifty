import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[-5,5,4],keyColor:'#ffcf8a',key:4.4,sky:'#ffe2b0',ground:'#b98d5a',hemi:.75,fill:.5,fillColor:'#ffd9a8',shadowExt:12});
 // ground: dry grass / dirt
 const gt=k.tex(512,512,(g,w,h)=>{g.fillStyle='#b8925a';g.fillRect(0,0,w,h);k.noise(g,w,h,.25,14000,'90,60,25');k.noise(g,w,h,.2,9000,'230,200,130');for(let i=0;i<260;i++){g.strokeStyle=`rgba(${120+k.rnd()*60|0},${100+k.rnd()*50|0},40,.5)`;g.lineWidth=1.5;const x=k.rnd()*w,y=k.rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+k.rnd()*6-3,y-8-k.rnd()*8);g.stroke()}},[6,14]);
 B(40,.1,60,0,-.05,-18,new THREE.MeshStandardMaterial({map:gt,roughness:1}),{r:0});
 // path
 B(2.6,.012,60,0,.005,-18,new THREE.MeshStandardMaterial({color:'#c9a46c',roughness:1}),{r:0,cast:false});
 // distant hills
 for(let i=0;i<7;i++){const s=S(9+k.rnd()*5,-26+i*9,-3,-46,M(['#9a8a5e','#8c7c52','#a89a6c'][i%3],1),{sy:.45,seg:24})}
 // eucalyptus trees
 const gum=(x,z,h,lean=0)=>{const tr=M('#d9d0bb',.9);const t=C(.11,.2,h,x,h/2,z,tr,{seg:12});t.rotation.z=lean;
  const lm=[M('#6b8a4a',.9),M('#7c9a55',.9),M('#58763d',.9)];for(let i=0;i<7;i++)S(.7+k.rnd()*.5,x+(k.rnd()-.5)*1.7,h*.85+k.rnd()*1.2,z+(k.rnd()-.5)*.8,lm[i%3],{sy:.55,seg:14});
  for(let i=0;i<5;i++)B(.04,h*.5,.01,x+(k.rnd()-.5)*.3,h*.35,z+.2,M('#8b7d62',.9),{r:0,cast:false})};
 gum(-2.4,-5,5.5,.04);gum(2.8,-6,6.2,-.05);gum(-4.6,-9,6.5);gum(4.8,-10,5.8,.03);gum(-1.2,-14,6);gum(1.6,-16,6.5);gum(-6,-14,6.2);gum(6.5,-15,6);gum(0,-24,6.5);gum(-3.5,-22,6);gum(4,-22,6.4);
 // wattle bushes + grass tufts
 const bush=(x,z,s)=>{for(let i=0;i<5;i++)S(.35*s,x+(i-2)*.22*s,.3*s+(i%2)*.1,z+(i%3)*.1,M(['#7e9a4b','#8fa857','#6f8c3f'][i%3],.9),{seg:12,sy:.8});for(let i=0;i<4;i++)S(.07*s,x+(i-1.5)*.3*s,.5*s,z+.2,M('#f4cf3a',.6),{seg:8})};
 bush(-1.9,-2.2,1.3);bush(2.2,-3,1.5);bush(-3.2,-4,1.2);bush(3.6,-5,1.3);bush(-0.2,-7,1.6);bush(1.2,-9,1.4);
 // rock stack (right) + flat-topped rock, top at .5 m, x=.7..1.2
 const rm=k.tex(256,256,(g,w,h)=>{g.fillStyle='#8f8a82';g.fillRect(0,0,w,h);k.noise(g,w,h,.3,6000,'40,35,30');k.noise(g,w,h,.25,4000,'220,215,200')},[2,2]);const rmat=new THREE.MeshStandardMaterial({map:rm,roughness:.95});
 B(.9,.5,.7,.95,.25,0,rmat,{r:.14});B(.5,.3,.5,1.35,.15,.1,rmat,{r:.1});S(.35,.45,.17,-.1,rmat,{sy:.55,seg:16});
 // log (left, behind feet line)
 const lg=C(.17,.17,1.6,-1.0,.17,-.7,M('#6e4a2c',.95),{rz:Math.PI/2});for(let i=0;i<3;i++)C(.17,.17,.02,-1.0+.81,.17,-.7,M('#b98a5a'),{rz:Math.PI/2,cast:false});
 // foreground: grass + ferns
 const blade=(x,z,h,c)=>{const b=C(.003,.02,h,x,h/2,z,M(c,.9),{fg:true,seg:5,cast:false});b.rotation.z=(k.rnd()-.5)*.5};
 for(let i=0;i<90;i++){const x=-3+k.rnd()*1.5;blade(x,2.6+k.rnd(),.3+k.rnd()*.4,['#c9a85a','#a8883f','#8a9a4a'][i%3])}
 for(let i=0;i<90;i++){const x=1.6+k.rnd()*1.5;blade(x,2.6+k.rnd(),.3+k.rnd()*.4,['#c9a85a','#a8883f','#8a9a4a'][i%3])}
 return {sky:'#ffd9a0',fog:['#ffe3b8',14,46],cam:{x:0,y:1.35,dist:4.8,hor:.46}}}
