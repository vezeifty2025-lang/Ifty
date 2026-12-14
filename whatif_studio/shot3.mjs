import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const [vid, tlist, out] = process.argv.slice(2);
const times = tlist.split(',').map(Number);
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p = await b.newPage({viewport:{width:1920,height:1080}});
p.on('console',m=>{if(m.type()==='error')console.log('C:',m.text())});p.on('pageerror',e=>console.log('E:',e.message));
await p.goto(`http://localhost:8765/v3/index.html?v=${vid}`);await p.waitForFunction('window.ready',null,{timeout:180000});
let i=0;const t0=Date.now();
for(const t of times){await p.evaluate(t=>renderAt(t),t);await p.screenshot({path:`${out}_${String(i++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
console.log('ms/frame',(Date.now()-t0)/times.length);
await b.close();
