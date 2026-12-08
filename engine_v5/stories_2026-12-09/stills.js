const p=require('/home/claude/w/eng/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path');
const V=process.argv[2],D='/home/claude/w/v'+V,PORT=8400+ +V;
const srv=http.createServer((q,r)=>{const fp=path.join(D,q.url.split('?')[0]);fs.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':fp.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(PORT,async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const pg=await b.newPage();pg.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});pg.on('console',m=>{if(/rror|arn/.test(m.text()))console.log('C',m.text().slice(0,200))});
 await pg.setViewport({width:700,height:1200});await pg.goto('http://localhost:'+PORT+'/test.html');await pg.waitForFunction('window.__ready',{timeout:120000});
 for(const t of process.argv.slice(3).map(Number)){const d=await pg.evaluate(t=>{window.__seek(t);return document.getElementById('composite-canvas').toDataURL('image/jpeg',.8)},t);fs.writeFileSync(D+'/s_'+t+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
 await b.close();srv.close()});
