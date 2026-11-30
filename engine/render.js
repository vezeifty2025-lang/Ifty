#!/usr/bin/env node
/* render.js story.json voice.mp3 out.mp4 [--workers 2] [--frames a:b] [--keep] [--still t1,t2,...  (write PNG stills to out dir)]
   Pipeline: bake sets (cached) -> voice envelope -> N Chrome workers (canvas frames -> ffmpeg pipe) -> concat -> audio.py mix -> mux. */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const puppeteer=require('puppeteer-core');const {load}=require('./lib/story');const {bake}=require('./bake');
const ROOT=__dirname;
const argv=process.argv.slice(2);const flag=(n,d)=>{const i=argv.indexOf('--'+n);return i<0?d:(argv[i+1]&&!argv[i+1].startsWith('--')?argv[i+1]:true)};
const pos=argv.filter((a,i)=>!a.startsWith('--')&&!(argv[i-1]||'').startsWith('--')||/\.(json|mp3|mp4)$/.test(a));
async function worker(storyFile,envFile,metaFile,a,b,outFile,stillT){
  const S=JSON.parse(fs.readFileSync(storyFile)),env=JSON.parse(fs.readFileSync(envFile)),metas=JSON.parse(fs.readFileSync(metaFile));
  const br=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--allow-file-access-from-files','--disable-lcd-text','--disable-dev-shm-usage'],protocolTimeout:900000});
  const pg=await br.newPage();await pg.setViewport({width:1080,height:1920});pg.on('pageerror',e=>console.error('PAGEERR',e.message));
  await pg.goto('file://'+ROOT+'/lib/stage.html');await pg.evaluate((S,e,m)=>window.setup(S,e,m,true),S,env,metas);
  const q=+(process.env.JPEGQ||.94);let ff=null;
  if(!stillT){ff=cp.spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(S.meta.fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset',process.env.X264PRESET||'veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1','-g','60','-bf','2','-movflags','+faststart',outFile],{stdio:['pipe','inherit','inherit']})}
  let tEval=0,tEnc=0,n=0;const frames=stillT?stillT:[...Array(b-a).keys()].map(i=>a+i);
  for(const fi of frames){const t0=Date.now();const d=await pg.evaluate((i,q,png)=>{window.frame(i);return document.getElementById('c').toDataURL(png?'image/png':'image/jpeg',q)},fi,q,!!stillT);const t1=Date.now();
    const buf=Buffer.from(d.split(',')[1],'base64');if(stillT){fs.writeFileSync(path.join(outFile,'f'+String(fi).padStart(5,'0')+'.png'),buf)}else if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
    tEval+=t1-t0;tEnc+=Date.now()-t1;n++}
  if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r))}await br.close();
  console.log('WORKER_STATS '+JSON.stringify({frames:n,evalMsPerFrame:+(tEval/n).toFixed(1),writeMsPerFrame:+(tEnc/n).toFixed(1)}))}
async function main(){
  if(flag('worker')){const [sf,ef,mf,a,b,of]=argv.filter(x=>!x.startsWith('--'));return worker(sf,ef,mf,+a,+b,of,process.env.STILLT?JSON.parse(process.env.STILLT):null)}
  const [storyFile,voice,outMp4]=pos;if(!storyFile||!voice||!outMp4){console.log('usage: render.js story.json voice.mp3 out.mp4 [--workers 2] [--frames a:b] [--stills 12,40,90]');process.exit(1)}
  const T0=Date.now();const W=+flag('workers',2);const tmp=path.join(ROOT,'out','tmp_'+path.basename(outMp4,'.mp4'));fs.mkdirSync(tmp,{recursive:true});
  let S=load(storyFile);const sets=[...new Set(S.shots.map(s=>s.set))];
  const tb=Date.now();await bake(sets);const bakeS=(Date.now()-tb)/1000;S=load(storyFile); // reload with floorY from fresh meta
  const metas={};for(const id of sets){const m=JSON.parse(fs.readFileSync(path.join(ROOT,'cache/sets',id+'.json')));m.bgPath=path.join(ROOT,'cache/sets',id+'.jpg');m.fgPath=path.join(ROOT,'cache/sets',id+'.fg.png');metas[id]=m}
  const fps=S.meta.fps,total=Math.ceil(S.meta.duration*fps);
  // voice envelope (RMS per frame, p95-normalised, 3-frame smoothing)
  const pcm=cp.spawnSync('ffmpeg',['-v','error','-i',voice,'-f','s16le','-ac','1','-ar','16000','-'],{maxBuffer:1<<28}).stdout;const x=new Int16Array(pcm.buffer,pcm.byteOffset,pcm.length>>1),spf=16000/fps;let env=[];
  for(let i=0;i<total+3;i++){let s=0,c=0;for(let j=Math.floor(i*spf);j<Math.min(x.length,Math.floor((i+1)*spf));j++){s+=x[j]*x[j];c++}env.push(c?Math.sqrt(s/c)/32768:0)}
  const srt=[...env].sort((a,b)=>a-b),p95=srt[Math.floor(srt.length*.95)]||1e-3;env=env.map(v=>Math.min(1,v/p95));env=env.map((v,i)=>(env[i-1]??v)/4+v/2+(env[i+1]??v)/4);
  const sf=path.join(tmp,'story.json'),ef=path.join(tmp,'env.json'),mf=path.join(tmp,'metas.json');fs.writeFileSync(sf,JSON.stringify(S));fs.writeFileSync(ef,JSON.stringify(env));fs.writeFileSync(mf,JSON.stringify(metas));
  const fr=flag('frames');let A=0,B=total;if(fr&&fr!==true){[A,B]=fr.split(':').map(Number)}
  const st=flag('stills');if(st&&st!==true){const ts=st.split(',').map(Number);const dir=path.join(ROOT,'out','stills');fs.mkdirSync(dir,{recursive:true});
    await new Promise(r=>{const p=cp.spawn('node',[__filename,'--worker',sf,ef,mf,'0','0',dir],{stdio:'inherit',env:{...process.env,STILLT:JSON.stringify(ts)}});p.on('close',r)});console.log('stills ->',dir);return}
  const per=Math.ceil((B-A)/W);const segs=[],ps=[];const tr0=Date.now();
  for(let w=0;w<W;w++){const a=A+w*per,b=Math.min(B,a+per);if(a>=b)continue;const seg=path.join(tmp,'seg'+w+'.mp4');segs.push(seg);ps.push(new Promise(r=>{const p=cp.spawn('node',[__filename,'--worker',sf,ef,mf,String(a),String(b),seg],{stdio:['ignore','pipe','inherit']});p.stdout.on('data',d=>process.stdout.write('[w'+w+'] '+d));p.on('close',r)}))}
  await Promise.all(ps);const renderS=(Date.now()-tr0)/1000;
  fs.writeFileSync(path.join(tmp,'list.txt'),segs.map(s=>"file '"+s+"'").join('\n'));
  cp.execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',path.join(tmp,'list.txt'),'-c','copy',path.join(tmp,'video.mp4')]);
  const wav=path.join(tmp,'mix.wav');cp.execFileSync('python3',[path.join(ROOT,'audio.py'),sf,voice,wav],{stdio:'inherit'});
  cp.execFileSync('ffmpeg',['-y','-loglevel','error','-i',path.join(tmp,'video.mp4'),'-i',wav,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',outMp4]);
  const nf=B-A,tot=(Date.now()-T0)/1000;
  const rep={frames:nf,workers:W,bakeSeconds:+bakeS.toFixed(1),frameRenderWallSeconds:+renderS.toFixed(1),secondsPerFrameWall:+(renderS/nf).toFixed(3),secondsPerFramePerProcess:+(renderS*W/nf).toFixed(3),totalSeconds:+tot.toFixed(1),projected58sVideoMinutes:+((58*fps*renderS/nf)/60).toFixed(1)};
  console.log('REPORT '+JSON.stringify(rep));fs.writeFileSync(outMp4.replace(/\.mp4$/,'.report.json'),JSON.stringify(rep,null,1));if(!flag('keep'))for(const s of segs)fs.rmSync(s,{force:true})}
main().catch(e=>{console.error(e);process.exit(1)});
