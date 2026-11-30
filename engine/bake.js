// Bake set stills: node bake.js [setId ...] (default all). Cached in cache/sets/
const p=require('puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=__dirname,OUT=path.join(ROOT,'cache/sets');fs.mkdirSync(OUT,{recursive:true});
const MIME={'.js':'text/javascript','.html':'text/html','.mjs':'text/javascript'};
function serve(port){return new Promise(r=>{const s=http.createServer((q,res)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u.startsWith('/node_modules')?path.join(ROOT,u):path.join(ROOT,'sets',u);
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':MIME[path.extname(f)]||'text/plain'});res.end(d)})}).listen(port,()=>r(s))})}
async function bake(ids,force){
 const srv=await serve(8217);const fresh=ids.filter(id=>force||!fs.existsSync(path.join(OUT,id+'.jpg')));
 if(!fresh.length){srv.close();return}
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'],protocolTimeout:600000});
 for(const id of fresh){const t0=Date.now();const pg=await b.newPage();pg.on('console',m=>console.log('['+id+']',m.text()));pg.on('pageerror',e=>console.log('['+id+'] ERR',e.message));
  await pg.setViewport({width:1512,height:2688});await pg.goto('http://localhost:8217/bg.html?set='+id);await pg.waitForFunction('window.done',{timeout:300000});
  await pg.evaluate(()=>window.renderMode('bg'));await pg.screenshot({path:path.join(OUT,id+'.jpg'),type:'jpeg',quality:94});
  const hasFg=await pg.evaluate(()=>window.hasFg);
  if(hasFg){await pg.evaluate(()=>window.renderMode('fg'));await pg.screenshot({path:path.join(OUT,id+'.fg.png'),type:'png',omitBackground:true})}
  const meta=await pg.evaluate(()=>window.meta);meta.fg=hasFg;fs.writeFileSync(path.join(OUT,id+'.json'),JSON.stringify(meta));
  console.log('baked',id,((Date.now()-t0)/1000).toFixed(1)+'s',JSON.stringify(meta));await pg.close()}
 await b.close();srv.close()}
module.exports={bake};
if(require.main===module){const {execSync}=require('child_process');let a=process.argv.slice(2);const force=a.includes('--force');a=a.filter(x=>x[0]!=='-');
 const all=fs.readdirSync(path.join(ROOT,'sets')).filter(f=>f.endsWith('.js')&&f!=='kit.js').map(f=>f.slice(0,-3));
 bake(a.length?a:all,force).then(()=>process.exit(0))}
