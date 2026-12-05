const p=require('/home/claude/batch3/engine/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path');
const DIR=__dirname;
const srv=http.createServer((q,r)=>{const fp=path.join(DIR,q.url.split('?')[0]);fs.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':fp.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(+process.env.PORT||8601,async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto('http://localhost:'+(+process.env.PORT||8601)+'/page.html');await pg.waitForFunction('window.__ready',{timeout:60000});await pg.evaluate(()=>document.fonts.ready);
 for(const t of process.argv.slice(2).map(Number)){const d=await pg.evaluate(t=>{window.__offline=true;window.__seek(t);return document.getElementById('c').toDataURL('image/jpeg',.85)},t);fs.writeFileSync(DIR+'/s_'+t+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
 await b.close();srv.close()});
