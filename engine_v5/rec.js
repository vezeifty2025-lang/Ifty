const p=require('/home/claude/batch3/engine/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const TH='/home/claude/bus',FPS=30,DUR=21.0,N=Math.round(DUR*FPS);
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];let fp=path.join('/home/claude/bus',f);
 fs.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':fp.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(+process.argv[4],async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.setViewport({width:700,height:1200});await pg.goto('http://localhost:'+process.argv[4]+'/test.html');await pg.waitForFunction('window.__ready',{timeout:120000});
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','/home/claude/bus/part_'+process.argv[2]+'.mp4'],{stdio:['pipe','ignore','ignore']});
 const t0=Date.now();
 const A=+process.argv[2],Bn=Math.min(N,+process.argv[3]);for(let i=A;i<Bn;i++){const d=await pg.evaluate(t=>{window.__seek(t);return document.getElementById('composite-canvas').toDataURL('image/jpeg',.95)},i/FPS);
  const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%100==0)console.log(i,((Date.now()-t0)/1000).toFixed(0)+'s')}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();console.log('done',((Date.now()-t0)/1000).toFixed(0)+'s')});
