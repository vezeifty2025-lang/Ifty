// Three.js helper kit for baked set stills (runs in the browser page bg.html)
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE};

export function makeKit(scene){
  const fg=new THREE.Group(); fg.name='fg'; scene.add(fg);
  const kit={THREE,scene,fg};
  kit.M=(c,ro=.6,me=0,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:ro,metalness:me,...extra});
  kit.glow=(c,i=1.2)=>new THREE.MeshStandardMaterial({color:'#000',emissive:c,emissiveIntensity:i});
  kit.add=(m,o={})=>{m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;(o.fg?fg:(o.parent||scene)).add(m);return m};
  kit.B=(w,h,d,x,y,z,m,o={})=>{const r=o.r===undefined?Math.min(.02,w/3,h/3,d/3):o.r;
    const g=r>0?new RoundedBoxGeometry(w,h,d,2,r):new THREE.BoxGeometry(w,h,d);
    const b=new THREE.Mesh(g,m);b.position.set(x,y,z);if(o.ry)b.rotation.y=o.ry;if(o.rx)b.rotation.x=o.rx;if(o.rz)b.rotation.z=o.rz;return kit.add(b,o)};
  kit.C=(rt,rb,h,x,y,z,m,o={})=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,o.seg||28),m);b.position.set(x,y,z);if(o.rx)b.rotation.x=o.rx;if(o.rz)b.rotation.z=o.rz;return kit.add(b,o)};
  kit.S=(r,x,y,z,m,o={})=>{const b=new THREE.Mesh(new THREE.SphereGeometry(r,o.seg||32,o.seg?o.seg/2:20),m);b.position.set(x,y,z);if(o.sy)b.scale.y=o.sy;if(o.sx)b.scale.x=o.sx;if(o.sz)b.scale.z=o.sz;return kit.add(b,o)};
  kit.P=(w,h,x,y,z,m,o={})=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);b.position.set(x,y,z);if(o.ry)b.rotation.y=o.ry;if(o.rx)b.rotation.x=o.rx;return kit.add(b,{cast:false,...o})};
  // canvas texture helper
  kit.tex=(w,h,fn,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t};
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};kit.rnd=rnd;
  kit.noise=(g,w,h,a=.05,n=4000,col='0,0,0')=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${col},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}};
  kit.wood=(c1='#c68a4e',c2='#a9703a',rep=[2,2],plank=8)=>kit.tex(512,512,(g,w,h)=>{const pw=h/plank;for(let i=0;i<plank;i++){g.fillStyle=i%2?c1:c2;g.fillRect(0,i*pw,w,pw);for(let k=0;k<26;k++){g.strokeStyle=`rgba(60,30,10,${.04+rnd()*.07})`;g.lineWidth=1+rnd()*2;g.beginPath();const y=i*pw+rnd()*pw;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*5-2,w*.6,y+rnd()*5-2,w,y+rnd()*3);g.stroke()}g.fillStyle='rgba(40,20,5,.55)';g.fillRect(0,i*pw,w,2)}},rep);
  kit.tiles=(c='#eef2f4',gr='#b9c6cf',n=4,rep=[3,3],tint=0)=>kit.tex(512,512,(g,w,h)=>{const s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=tint?(rnd()*tint):0;g.fillStyle=c;g.fillRect(i*s,j*s,s,s);g.fillStyle=`rgba(80,100,120,${v})`;g.fillRect(i*s,j*s,s,s)}g.strokeStyle=gr;g.lineWidth=5;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,h);g.stroke();g.beginPath();g.moveTo(0,i*s);g.lineTo(w,i*s);g.stroke()}},rep);
  kit.checker=(a,b,n=8,rep=[3,3])=>kit.tex(512,512,(g,w,h)=>{const s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*s,j*s,s,s)}kit.noise(g,w,h,.04)},rep);
  kit.carpet=(c,rep=[4,4])=>kit.tex(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);kit.noise(g,w,h,.12,9000,'255,255,255');kit.noise(g,w,h,.12,9000,'0,0,0')},rep);
  kit.plaster=(c,rep=[2,2])=>kit.tex(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);kit.noise(g,w,h,.05,6000,'0,0,0');kit.noise(g,w,h,.06,4000,'255,255,255')},rep);
  kit.brick=(c='#c8694a',mortar='#e8dccb',rep=[3,3])=>kit.tex(512,512,(g,w,h)=>{g.fillStyle=mortar;g.fillRect(0,0,w,h);const bh=h/16,bw=w/6;for(let r=0;r<16;r++)for(let i=-1;i<7;i++){const v=(rnd()-.5)*30;g.fillStyle=`rgb(${200+v|0},${105+v|0},${74+v|0})`;g.fillRect(i*bw+(r%2?bw/2:0)+2,r*bh+2,bw-4,bh-4)}kit.noise(g,w,h,.08)},rep);
  kit.cobble=(rep=[4,6])=>kit.tex(512,512,(g,w,h)=>{g.fillStyle='#8a8176';g.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=0;i<8;i++){const v=(rnd()-.5)*50;g.fillStyle=`rgb(${176+v|0},${166+v|0},${150+v|0})`;g.beginPath();g.ellipse((i+.5+(r%2?.5:0))*w/8,(r+.5)*h/12,w/8*.46,h/12*.44,0,0,7);g.fill()}},rep);
  kit.asphalt=(rep=[3,6])=>kit.tex(256,256,(g,w,h)=>{g.fillStyle='#6a7078';g.fillRect(0,0,w,h);kit.noise(g,w,h,.2,9000,'255,255,255');kit.noise(g,w,h,.2,9000,'0,0,0')},rep);
  kit.label=(txt,w=512,h=128,bg='#fff',fg='#222',font='800 80px Poppins')=>kit.tex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4)});
  // window grid for buildings
  kit.windows=(w,h,cols,rows,lit='#bfe3ff',wall='#d8c4a8')=>kit.tex(512,512,(g,W,H)=>{g.fillStyle=wall;g.fillRect(0,0,W,H);kit.noise(g,W,H,.05);const cw=W/cols,rh=H/rows;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=i*cw+cw*.18,y=j*rh+rh*.16,ww=cw*.64,hh=rh*.68;g.fillStyle='#fff';g.fillRect(x-4,y-4,ww+8,hh+8);const gr=g.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,lit);gr.addColorStop(1,rnd()>.8?'#ffe9a8':'#7fb4e0');g.fillStyle=gr;g.fillRect(x,y,ww,hh);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x+ww/2-2,y,4,hh);g.fillRect(x,y+hh*.45,ww,4)}});
  // lights & env
  kit.lights=(o={})=>{
    const pm=new THREE.PMREMGenerator(kit.renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=o.env??.45;
    scene.add(new THREE.HemisphereLight(o.sky||'#ffffff',o.ground||'#e8d8c0',o.hemi??.5));
    const k=new THREE.DirectionalLight(o.keyColor||'#fff0d8',o.key??4.2);const kp=o.keyPos||[3,6,5];k.position.set(...kp);k.target.position.set(...(o.keyTarget||[0,0,-1]));
    k.castShadow=true;k.shadow.mapSize.set(4096,4096);const e=o.shadowExt||7;Object.assign(k.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.5,far:30});k.shadow.radius=o.shadowR??7;k.shadow.bias=-.0004;k.shadow.normalBias=.02;scene.add(k,k.target);
    const f=new THREE.DirectionalLight(o.fillColor||'#cfe2ff',o.fill??.7);f.position.set(...(o.fillPos||[-4,3,4]));scene.add(f);
    for(const p of (o.points||[])){const l=new THREE.PointLight(p.c||'#fff0d0',p.i??20,p.d??10,2);l.position.set(...p.p);if(p.shadow){l.castShadow=true;l.shadow.mapSize.set(1024,1024)}scene.add(l)}
  };
  // room shell: x in [-w/2,w/2], z in [zb,zf]
  kit.room=(o)=>{const {w=7,zb=-3.2,zf=7,h=3.1,wall,floor,ceil,side=true,base='#f2f2f0'}=o;const d=zf-zb,cz=(zb+zf)/2;
    kit.B(w,.1,d,0,-.05,cz,floor,{r:0});if(ceil)kit.B(w,.1,d,0,h+.05,cz,ceil,{r:0});
    kit.B(w,h,.1,0,h/2,zb-.05,wall,{r:0});
    if(side){kit.B(.1,h,d,-w/2-.05,h/2,cz,o.wallL||wall,{r:0});kit.B(.1,h,d,w/2+.05,h/2,cz,o.wallR||wall,{r:0})}
    if(base){const bm=kit.M(base,.5);kit.B(w,.14,.04,0,.07,zb+.02,bm,{r:.005});if(side){kit.B(.04,.14,d,-w/2+.02,.07,cz,bm,{r:.005});kit.B(.04,.14,d,w/2-.02,.07,cz,bm,{r:.005})}}};
  // generic props
  kit.plant=(x,y,z,s=1,o={})=>{const pot=kit.M(o.pot||'#d96a4a',.6);kit.C(.2*s,.15*s,.32*s,x,y+.16*s,z,pot,o);const lm=kit.M(o.leaf||'#3f9d4e',.7);
    for(let i=0;i<9;i++){const a=i/9*6.28,l=kit.S(.2*s,x+Math.cos(a)*.13*s,y+(.5+((i*37)%5)*.07)*s,z+Math.sin(a)*.13*s,lm,{sy:2.2,seg:12,...o});l.rotation.z=Math.cos(a)*.5;l.rotation.x=Math.sin(a)*.5}};
  kit.chair=(x,y,z,c='#3b4a5c',ry=0,s=1)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);scene.add(g);const m=kit.M(c,.7),mm=kit.M('#2c3038',.4,.8);
    kit.B(.5,.08,.5,0,.46,0,m,{parent:g,r:.03});kit.B(.5,.55,.08,0,.76,-.24,m,{parent:g,r:.04});kit.C(.03,.03,.4,0,.24,0,mm,{parent:g});for(let i=0;i<5;i++){const a=i/5*6.28;kit.B(.3,.03,.04,Math.cos(a)*.15,.04,Math.sin(a)*.15,mm,{parent:g,ry:-a,r:.01})}return g};
  kit.monitor=(x,y,z,ry=0,s=1,screen)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);scene.add(g);const bm=kit.M('#20242b',.4,.4);
    kit.B(.62,.38,.04,0,.34,0,bm,{parent:g,r:.01});kit.P(.57,.33,0,.34,.022,screen||kit.glow('#9fd0ff',.9),{parent:g,cast:false});kit.C(.03,.03,.16,0,.12,-.01,bm,{parent:g});kit.B(.22,.015,.14,0,.02,-.01,bm,{parent:g});return g};
  kit.chartTex=()=>kit.tex(256,160,(g,w,h)=>{g.fillStyle='#0f2a44';g.fillRect(0,0,w,h);g.strokeStyle='#2a5580';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,i*h/6);g.lineTo(w,i*h/6);g.stroke()}g.strokeStyle='#4be39a';g.lineWidth=4;g.beginPath();let y=h*.7;g.moveTo(0,y);for(let x=10;x<w;x+=18){y=Math.max(15,Math.min(h-15,y+(rnd()-.58)*38));g.lineTo(x,y)}g.stroke();for(let i=0;i<8;i++){g.fillStyle=i%3?'#4be39a':'#ff6b6b';g.fillRect(20+i*28,100+rnd()*30,14,30)}});
  kit.lamp=(x,y,z,c='#ffd27a',s=1)=>{kit.C(.04*s,.07*s,.04*s,x,y+.02*s,z,kit.M('#444'));kit.C(.02*s,.02*s,.28*s,x,y+.18*s,z,kit.M('#555',.3,.8));kit.C(.1*s,.17*s,.2*s,x,y+.4*s,z,kit.glow(c,1.1))};
  kit.book=(x,y,z,c,w=.05,h=.24,d=.17,o={})=>kit.B(w,h,d,x,y+h/2,z,kit.M(c,.8),{r:.004,...o});
  kit.shelf=(x,y,z,w,h,rows,o={})=>{const m=kit.M(o.c||'#b98355',.6),dp=o.d||.3;kit.B(.04,h,dp,x-w/2,y+h/2,z,m);kit.B(.04,h,dp,x+w/2,y+h/2,z,m);for(let i=0;i<=rows;i++)kit.B(w,.04,dp,x,y+i*(h-.04)/rows+.02,z,m);kit.B(w,h,.02,x,y+h/2,z-dp/2,m);
    const cols=['#c0392b','#2e86c1','#f1c40f','#27ae60','#8e44ad','#e67e22','#ecf0f1','#16a085'];
    if(!o.empty)for(let r=0;r<rows;r++){let bx=x-w/2+.07;while(bx<x+w/2-.1){const bw=.035+kit.rnd()*.04,bh=.18+kit.rnd()*.12;kit.book(bx+bw/2,y+r*(h-.04)/rows+.04,z,cols[(kit.rnd()*8)|0],bw,bh,dp*.7);bx+=bw+.005}}};
  kit.squeezeX=(f)=>{for(const o of scene.children){if(o===fg||o.isLight)continue;o.position.x*=f}};
  return kit;
}
