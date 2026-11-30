import * as THREE from 'three';
export default function(k){const {M,B,C,S,P,glow}=k;
 k.lights({keyPos:[3,6,5],points:[{p:[0,2.8,1],i:12,d:9}]});
 const wallM=M('#dfe9f2',.8),wain=M('#8fb4d6',.6);
 k.room({w:7,zb:-3.2,zf:7,h:3.2,wall:new THREE.MeshStandardMaterial({map:k.plaster('#e6eef6'),roughness:.85}),floor:new THREE.MeshStandardMaterial({map:k.carpet('#5f7fa6'),roughness:.95}),ceil:M('#f7f9fb',.9,0,{emissive:'#ffffff',emissiveIntensity:.4}),base:'#ffffff'});
 // wainscot
 B(7,1,.03,0,.5,-3.14,wain,{r:0});B(7,.05,.06,0,1.0,-3.12,M('#fff'),{r:0});
 // big window (back wall) with city view
 const sky=k.tex(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6db8ff');gr.addColorStop(1,'#d6efff');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<14;i++){const bw=14+k.rnd()*26,bh=40+k.rnd()*110;g.fillStyle=`hsl(210,${15+k.rnd()*15}%,${60+k.rnd()*18}%)`;g.fillRect(i*20-4,h-bh,bw,bh);g.fillStyle='rgba(255,255,255,.5)';for(let y=h-bh+6;y<h-6;y+=9)g.fillRect(i*20,y,bw-8,3)}g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(70,50,34,10,0,0,7);g.ellipse(180,80,40,11,0,0,7);g.fill()});
 P(3.4,1.9,0,1.95,-3.12,new THREE.MeshBasicMaterial({map:sky}));
 const fr=M('#f4f4f2',.4);B(3.6,.1,.12,0,2.95,-3.1,fr);B(3.6,.1,.12,0,.97,-3.1,fr);B(.1,2.1,.12,-1.75,1.96,-3.1,fr);B(.1,2.1,.12,1.75,1.96,-3.1,fr);B(.06,2,.1,0,1.96,-3.08,fr);B(3.5,.05,.1,0,1.95,-3.08,fr);
 // blinds partial
 for(let i=0;i<7;i++)B(.5,.04,.02,-1.4+i*.0,2.9-i*.06,-3.05,M('#f1e8d8'),{r:0,cast:false}),0;
 // wall art + whiteboard chart
 B(1.5,.95,.05,-2.3,1.9,-3.1,M('#fff',.3));P(1.4,.85,-2.3,1.9,-3.07,new THREE.MeshBasicMaterial({map:k.chartTex()}));
 B(.7,.5,.04,2.6,2.0,-3.12,M('#f6c453',.5));B(.58,.38,.02,2.6,2.0,-3.1,M('#fff',.5));
 // rear desk row with monitors
 for(const x of [-2.2,-.6,1.0,2.6]){B(1.5,.06,.8,x,.74,-2.5,M('#d9b383',.45),{r:.015});B(.06,.72,.7,x-.7,.37,-2.5,M('#9aa5b1',.4,.6));B(.06,.72,.7,x+.7,.37,-2.5,M('#9aa5b1',.4,.6));
   B(1.4,.3,.04,x,.55,-2.15,M('#c9a577',.5));k.monitor(x,.77,-2.6,0,1,new THREE.MeshBasicMaterial({map:k.chartTex()}));k.chair(x+.1,0,-1.75,['#2f6fb0','#e2733f','#2f6fb0','#3a8f62'][(x*3|0)&3],.2*Math.sin(x),1);
   B(.25,.02,.1,x+.1,.78,-2.3,M('#fff'));k.lamp(x+.55,.77,-2.75,'#fff0b0',.7)}
 // shelves + plants
 k.shelf(3.0,0,-3.0,1.4,2.3,5);k.plant(-3.0,0,-2.7,1.3);k.plant(3.0,0,-1.2,1.1,{leaf:'#4aa85a'});
 // water cooler
 C(.14,.14,.9,-3.1,.45,-1.3,M('#e9eef3',.3));C(.13,.13,.4,-3.1,1.12,-1.3,M('#9fd4ff',.1,0,{transparent:true,opacity:.7}));
 // ceiling light panels
 for(const z of [-1.5,1.5,4])for(const x of [-1.6,1.6])B(1.4,.04,.5,x,3.15,z,glow('#fffdf2',2.4),{cast:false,r:0});
 // rug
 P(3.6,2.4,0,.012,.2,new THREE.MeshStandardMaterial({map:k.tex(256,160,(g,w,h)=>{g.fillStyle='#e2733f';g.fillRect(0,0,w,h);g.fillStyle='#f4c27a';g.fillRect(10,10,w-20,h-20);g.fillStyle='#2f6fb0';g.fillRect(22,22,w-44,h-44);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(30,30,w-60,h-60)}),roughness:1}),{rx:-Math.PI/2});
 // foreground: plant + desk edge corner
 k.plant(-1.25,0,1.7,1.1,{fg:true});B(.9,.9,.9,1.45,.45,1.8,M('#7d96b3',.6),{fg:true});B(1.0,.06,1.0,1.45,.93,1.8,M('#e1bd8a',.4),{fg:true});
 return {sky:'#cfe6ff',cam:{}};}
