const p=require('/home/claude/w/eng/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const V=process.argv[2],D='/home/claude/w/v'+V,FPS=30,DUR=parseFloat(fs.readFileSync(D+'/dur.txt','utf8')),N=Math.round(DUR*FPS),PORT=8500+ +V*10+ +process.argv[5];
const srv=http.createServer((q,r)=>{const fp=path.join(D,q.url.split('?')[0]);fs.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':fp.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(PORT,async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const pg=await b.newPage();pg.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
 await pg.setViewport({width:700,height:1200});await pg.goto('http://localhost:'+PORT+'/test.html');await pg.waitForFunction('window.__ready',{timeout:120000});
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',D+'/part_'+process.argv[3]+'.mp4'],{stdio:['pipe','ignore','ignore']});
 const t0=Date.now();const A=+process.argv[3],Bn=Math.min(N,+process.argv[4]);
 for(let i=A;i<Bn;i++){const d=await pg.evaluate(t=>{window.__seek(t);return document.getElementById('composite-canvas').toDataURL('image/jpeg',.95)},i/FPS);
  const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if((i-A)%50==0)console.log(V,i,((Date.now()-t0)/1000).toFixed(0)+'s')}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();console.log('done',V,A,((Date.now()-t0)/1000).toFixed(0)+'s')});
