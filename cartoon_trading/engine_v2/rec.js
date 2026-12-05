const p=require('/home/claude/batch3/engine/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const DIR=__dirname,FPS=30,DUR=+process.argv[2],PORT=8631;
const srv=http.createServer((q,r)=>{const fp=path.join(DIR,q.url.split('?')[0]);fs.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':fp.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(PORT,async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto('http://localhost:'+PORT+'/page.html');await pg.waitForFunction('window.__ready');await pg.evaluate(()=>document.fonts.ready);
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',DIR+'/silent.mp4'],{stdio:['pipe','ignore','ignore']});
 const N=Math.round(DUR*FPS),t0=Date.now();
 for(let i=0;i<N;i++){const d=await pg.evaluate(t=>{window.__offline=true;window.__seek(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},i/FPS);
  if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();console.log('done',N,((Date.now()-t0)/1000).toFixed(0)+'s')});
