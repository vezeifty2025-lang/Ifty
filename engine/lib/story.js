// Story loader / normaliser. Shot-relative key times -> absolute; captions; auto SFX list.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const KEYED=['cam','pos','pose','expr','prop','jump','emote','shake','flash','sfx'];
function tfix(arr,off){return (arr||[]).map(k=>({...k,t:+(k.t+off).toFixed(4)})).sort((a,b)=>a.t-b.t)}
function setMeta(id){const f=path.join(ROOT,'cache/sets',id+'.json');return fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):null}
function keyWord(w,list){const c=w.replace(/[^\w$%?!.]/g,'').toLowerCase();return /\d|[?!$%]/.test(w)||list.includes(c.replace(/[.?!]/g,''))}
function makeCaps(words,keywords=[]){
  const ws=words.map(x=>{let w=x.w,key=!!x.key;const m=/^\*(.+)\*([.,?!]*)$/.exec(w);if(m){w=m[1]+m[2];key=true}return {w,s:x.s,e:x.e,key:key||keyWord(w,keywords)}});
  const caps=[];for(let i=0;i<ws.length;){const a=ws[i],b=ws[i+1];let take=1;
    if(b&&!/[.?!]$/.test(a.w)&&(a.w.length+b.w.length)<=13&&b.s-a.e<.35&&a.w.length<9&&b.w.length<9)take=2;
    const parts=ws.slice(i,i+take);caps.push({s:parts[0].s,e:parts[take-1].e,text:parts.map(p=>p.w).join(' '),parts:parts.map(p=>({w:p.w,key:p.key}))});i+=take}
  for(let i=0;i<caps.length;i++){const n=caps[i+1];caps[i].e=n?Math.min(Math.max(caps[i].e+.12,caps[i].e),n.s>caps[i].e+.3?caps[i].e+.2:n.s):caps[i].e+.25}
  return caps}
function load(file){
  const raw=typeof file==='string'?JSON.parse(fs.readFileSync(file,'utf8')):file;const S=JSON.parse(JSON.stringify(raw));
  S.meta=Object.assign({fps:30,captionY:.69,width:1080,height:1920},S.meta||{});const errs=[];
  if(!S.shots||!S.shots.length)throw new Error('story needs shots[]');
  S.shots.sort((a,b)=>a.start-b.start);
  S.shots.forEach((sh,i)=>{if(!(sh.end>sh.start))errs.push(`shot ${i}: end<=start`);if(i&&Math.abs(sh.start-S.shots[i-1].end)>.05)errs.push(`shot ${i}: gap/overlap with previous (${S.shots[i-1].end} vs ${sh.start})`);
    const m=setMeta(sh.set)||{floorY:.7658};sh._floorY=m.floorY;
    if(!fs.existsSync(path.join(ROOT,'sets',sh.set+'.js')))errs.push(`shot ${i}: unknown set '${sh.set}'`);
    const off=sh.start;for(const k of ['cam','shake','flash','sfx'])sh[k]=tfix(sh[k],off);
    sh.chars=(sh.chars||[]).map(c0=>{const def=(S.chars||{})[c0.id]||{};if(!S.chars||!S.chars[c0.id])errs.push(`shot ${i}: char '${c0.id}' not in chars{}`);const c={...def,...c0};
      for(const k of ['pos','pose','expr','prop','jump','emote'])c[k]=tfix(c[k],off);if(c.skinKeys)c.skinKeys=c.skinKeys.map(k=>({...k,t:+(k.t+off).toFixed(4)}));
      if(!c.pos.length)c.pos=[{t:off,x:.5}];c.pos=c.pos.map(p=>({...p,y:(p.y===undefined||p.y==='floor')?m.floorY+(p.dy||0):p.y}));
      if(Array.isArray(c.talk))c.talk=c.talk.map(([a,b])=>[a+off,b+off]);if(c.clipY==='floor')c.clipY=m.floorY;return c});
    sh.items=(sh.items||[]).map(it=>({...it,pos:tfix(it.pos||[{t:0,x:.5,y:.5}],off)}));
    sh.trans=sh.trans||{type:'cut',dur:0};if(i===0)sh.trans={type:'cut',dur:0};
    if(!(sh.cam&&sh.cam.length))sh.cam=[{t:off,x:.5,y:.5,z:1}];
  });
  S.meta.duration=S.meta.duration||S.shots[S.shots.length-1].end;
  S.caps=makeCaps(S.words||[],(S.keywords||[]).map(s=>s.toLowerCase()));
  S.sfx=collectSfx(S);
  if(errs.length)throw new Error('Story errors:\n  '+errs.join('\n  '));
  return S}
function collectSfx(S){const o=[];const add=(t,type,g)=>o.push({t:+Math.max(0,t).toFixed(3),type,gain:g||1});
  S.shots.forEach((sh,i)=>{if(i&&sh.trans.type==='whip')add(sh.start-.03,'whoosh',1);if(i&&sh.trans.type==='flash')add(sh.start-.05,'boom',.8);if(i&&sh.trans.type==='dissolve')add(sh.start,'swish',.5);
   for(let k=1;k<sh.cam.length;k++){const a=sh.cam[k-1],b=sh.cam[k],dz=Math.abs((b.z||1)-(a.z||1)),dx=Math.abs((b.x||.5)-(a.x||.5)),dy=Math.abs((b.y||.5)-(a.y||.5));if((dz>.12||dx>.15||dy>.15)&&(b.t-a.t)<1.6)add(a.t+.02,'whoosh',.55+Math.min(.4,dz*2+dx))}
   for(const s of sh.shake)add(s.t,'thump',1);for(const f of sh.flash)add(f.t,'boom',.7);for(const s of sh.sfx)add(s.t,s.type,s.gain||1);
   for(const c of sh.chars){for(const j of c.jump||[])add(j.t+j.dur,'thump',.45);for(const e of c.emote||[])add(e.t,e.type==='?'?'pop':'ding',.6);
     (c.prop||[]).forEach((p,k)=>{if(k>0)add(p.t,'rustle',.7)});(c.pose||[]).forEach(p=>{if(p.pose==='slam')add(p.t+.08,'thump',.7)})}});
  return o.sort((a,b)=>a.t-b.t)}
module.exports={load,makeCaps,collectSfx};
if(require.main===module){const S=load(process.argv[2]);console.log(`ok: ${S.shots.length} shots, ${S.caps.length} caption groups, ${S.sfx.length} sfx, ${S.meta.duration}s`)}
