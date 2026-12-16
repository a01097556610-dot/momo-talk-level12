'use strict';
// Apply only after the original test site has been generated.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const version='sida-20261216-v1';
const index=require('./manifest.json');
const aliases = Object.create(null);
const levels=Array.from({length:27},(_,i)=>i+1);
for (const k of Object.keys(index)) aliases[k]=k;
for(const n of levels){
  for(const name of ['excellent','wonderful','great','try','effort']){
    for(const prefix of ['level'+n+'_','level'+n+'_praise_','level'+n+'_feedback_']){
      aliases[prefix+name+'.mp3']=name+'.mp3';
    }
  }
}
const source = Buffer.concat(Array.from({length:13},(_,i)=>fs.readFileSync(path.join(__dirname,'voice.part'+String(i).padStart(2,'0')))));
assert.equal(sha(source),'730c1673bb49726d36bac056166a5910206d2a8796411759058f1f309255c322');
assert.equal(Object.keys(index).length,322);
const clips=new Map();
for(const [name,[pos,size,hash]] of Object.entries(index)){
  assert(/^[a-z0-9_]+\.mp3$/i.test(name));
  const data=source.subarray(pos,pos+size);
  assert.equal(sha(data),hash,name);assert(data.length>512);
  clips.set(name,data);
}
// Retain speech on the same origin even if the former file URL is built from strings.
function activate(names,version) {
  'use strict';
  if(!/\/(?:index|momo-level(?:[1-9]|1\d|2[0-7]))\.html$/i.test(location.pathname)&&location.pathname!=='/')return;
  const allowed=new Set([location.origin,'https://momo-test-start-debug.onrender.com','https://momo-male-recorded-audio-test.onrender.com','https://momo-original-readonly-stage-audit.onrender.com']);
  function route(src){
    if(typeof src!=='string'||!src||!src.includes('.mp3'))return src;
    try{
      const u=new URL(src,location.href);
      if(!allowed.has(u.origin))return src;
      const file=u.pathname.split('/').pop();
      const replacement=names[file];
      if(typeof replacement==='string')return '/'+version+'/voices/'+replacement;
    }catch{}
    return src;
  }
  const Original=window.Audio;
  const descriptor=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src');
  if(descriptor&&descriptor.set&&descriptor.configurable){
    Object.defineProperty(HTMLMediaElement.prototype,'src',{...descriptor,set(value){
      return descriptor.set.call(this,this instanceof HTMLAudioElement?route(value):value);
    }});
  }
  window.Audio=new Proxy(Original,{construct(C,args,target){
    if(args.length>0)args[0]=route(args[0]);
    return Reflect.construct(C,args,target);
  }});
  const origAttr=HTMLAudioElement.prototype.setAttribute;
  HTMLAudioElement.prototype.setAttribute=function(k,v){
    return origAttr.call(this,k,String(k).toLowerCase()==='src'?route(v):v);
  };
  // Keep stage links on this site. Only point to pages verified during the build.
  const localize=a=>{
    const href=a.getAttribute('href');
    if(!href)return;
    try{
      const u=new URL(href,location.href);
      if(!allowed.has(u.origin)||!/^\/momo-level(?:[1-9]|1\d|2[0-7])\.html$/.test(u.pathname))return;
      if(u.origin===location.origin&&u.searchParams.get('v')===version)return;
      u.searchParams.set('v',version);a.setAttribute('href',u.pathname+u.search+u.hash);
    }catch{}
  };
  function fixLinks(){
    document.querySelectorAll('a[href*="momo-level"]').forEach(localize);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    fixLinks();
    new MutationObserver(records=>{
      for(const r of records){
        if(r.type==='attributes'){if(r.target.tagName==='A')localize(r.target);continue;}
        for(const item of r.addedNodes){
          if(item.nodeType!==1)continue;
          if(item.tagName==='A')localize(item);
          item.querySelectorAll('a[href*="momo-level"]').forEach(localize);
        }
      }
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  },{once:true});
}
function replaceText(html) {
  return html.replace(/모모 선생님/g,'시다 선생님')
    .replace(/영어 선생님 모모입니다/g,'영어 선생님 시다입니다')
    .replace(/영어 선생님 모모예요/g,'영어 선생님 시다예요')
    .replace(/https:\/\/momo-(?:male-recorded-audio-test|original-readonly-stage-audit)\.onrender\.com(?=\/momo-level(?:[1-9]|1\d|2[0-7])\.html)/gi,'https://momo-test-start-debug.onrender.com')
    .replace(/(?:https:\/\/momo-(?:male-recorded-audio-test|original-readonly-stage-audit|test-start-debug)\.onrender\.com|\.)?\/voices\/([\w-]+\.mp3)(?:\?[a-z0-9%_=.\-]+)?/gi,
      (m,name,offset,s)=>{
        if(!aliases[name]||s.slice(0,offset).endsWith('/'+version))return m;
        if(offset&&/[a-z0-9/]/i.test(s[offset-1]))return m;
        return '/'+version+'/voices/'+aliases[name];
      });
}
function install(root){
 const files=levels.map(n=>'momo-level'+n+'.html');
 if(fs.existsSync(path.join(root,'index.html'))) files.push('index.html');
 const htmls=files.map(name=>{
    const target=path.join(root,name);
    const before=fs.readFileSync(target,'utf8');
    if(name==='index.html'&&!/(welcomeScreen|momo-level1\.html|MOMO TALK LEVEL)/i.test(before))return null;
    assert(before.length>700&&/<head(?:\s+[^>]*)?>/i.test(before),'Unrecognized test page '+name);
    if(before.includes('data-sida-build="'+version+'"'))return [target,before];
    const html=replaceText(before).replace(/<head(?:\s+[^>]*)?>/i,m=>m+'\n<script data-sida-build="'+version+'" src="/'+version+'/audio.js"></script>\n');
    assert(html.includes('data-sida-build="'+version+'"'));
    assert(!html.includes('영어 선생님 모모입니다'));
    return [target,html];
 }).filter(Boolean);
 const out=path.join(root,version),dir=path.join(out,'voices');
 fs.mkdirSync(dir,{recursive:true});
 for(const [name,data] of clips)fs.writeFileSync(path.join(dir,name),data);
 const runtime='('+activate.toString()+')('+JSON.stringify(aliases)+','+JSON.stringify(version)+');';
 new Function(runtime);
 fs.writeFileSync(path.join(out,'audio.js'),runtime);
 fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({version,files:clips.size,levels:27,questions:345}));
 for(const [file,data] of htmls)fs.writeFileSync(file,data);
 console.log('Verified '+clips.size+' teacher recordings, 27 levels, '+htmls.length+' pages. Build '+version);
}
// Restore only the currently published static test files if the legacy generator is absent.
async function prepare(root) {
 const origin='https://momo-test-start-debug.onrender.com';
 const pages=levels.map(n=>'momo-level'+n+'.html');
 const files=new Map(), seen=new Set();
 const existing=f=>fs.existsSync(path.join(root,f));
 const generated=pages.filter(existing).length;
 console.log('Test build: '+generated+' of 27 local level pages');
 if(generated===27)return;
 assert.equal(generated,0,'Refusing to mix versions of the level test');
 async function batch(items,job) {
   const pending=[...items];
   await Promise.all(Array.from({length:Math.min(items.length,5)},async()=>{
     while(pending.length)await job(pending.shift());
   }));
 }
 async function read(file,query='',optional=false) {
   assert(/^[a-zA-Z0-9_./-]*$/.test(file)&&!file.includes('..')&&!file.startsWith('/'));
   const url=new URL('/'+file+query,origin);
   assert.equal(url.origin,origin);
   for(let tries=0;;tries++) {
     try{
       const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
       if(optional&&r.status===404)return null;
       if(!r.ok)throw Error('HTTP '+r.status);
       const b=Buffer.from(await r.arrayBuffer());
       assert(b.length>0&&b.length<24000000,'unexpected asset size');
       if(file&&!file.endsWith('.html'))assert(!/^\s*(?:<!doctype|<html)/i.test(b.subarray(0,320).toString()),'unexpected HTML response');
       return b;
     }catch(err) {
       if(tries>=2)throw Error('Original test asset '+(file||'index')+' unavailable: '+err.message+' '+(err.cause?.code||''));
       await new Promise(r=>setTimeout(r,700*(tries+1)));
     }
   }
 }
 function keep(file,b) {
   const dest=path.resolve(root,file);
   assert(dest.startsWith(root+path.sep));
   fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.writeFileSync(dest,b);
 }
 function collect(s,file) {
   const re=/(?:^|[\s"'(=\x60:,])((?:https?:\/\/[a-zA-Z0-9.-]+\/|\/|\.\/|\.\.\/)?(?:[\w.-]+\/)*[\w.-]+\.(?:mp3|ogg|wav|m4a|mp4|webm|jpg|jpeg|png|webp|svg|gif|ico|woff2?|ttf|js|mjs|json|css))(?=[?#\s"'\x60),;]|$)/gi;
   for(const m of s.matchAll(re)) {
     const u=new URL(m[1],origin+'/'+file);
     if(u.origin!==origin)continue;
     const f=u.pathname.slice(1);
     if(!/^[\w./-]+$/.test(f)||f.includes('..')||seen.has(f)||f.startsWith(version+'/'))continue;
     if(f.startsWith('voices/')&&aliases[path.basename(f)])continue;
     if(!existing(f))files.set(f,1);
   }
 }
 const hashes=new Set();
 const intros=require('./routes.json').intros.map(x=>path.basename(new URL(x).pathname));
 let matched=0;
 async function page(file) {
   const b=await read(file,'?v=standard27-repaired-20261118');
   const s=b.toString();
   assert(s.length>700&&/<head(?:\s+[^>]*)?>/i.test(s)&&/momo|모모/i.test(s)&&/<script/i.test(s),'Unrecognized live page '+file);
   hashes.add(sha(b));
   if(intros.some(f=>s.includes(f)))matched++;
   keep(file,b);collect(s,file);
 }
 // Confirm whether the site index still has the original template.
 const homeCheck=await read('','',true);
 console.log('Original index: '+(!homeCheck?'missing':(/welcomeScreen|momo-level1\.html/i.test(homeCheck.toString())?'test':'other')));
 console.log('Legacy generator: '+(process.env.MOMO_DEBUG_BUILD?.trim()?'configured':'empty')+', test HTML: '+(!process.env.MOMO_UNIFIED_HTML?.trim()?'empty':/<(?:html|head)\b/i.test(process.env.MOMO_UNIFIED_HTML)?'available':'encoded'));
 const template=process.env.MOMO_UNIFIED_HTML||'';
 const markers=['welcomeScreen','momo-level','MOMO TALK LEVEL','Is this a dog?', 'momo-guide-once','음성시험','11단계','23단계','/voices/','27단계','MISSION ','Is this one?','MOMO TALK ELEMENTARY','momo-prev','말하기','getUserMedia','SpeechRecognition','모모 TALK','3단계','모모 선생님','grade(','next()','level27_q','level13_q','momo_stage2','listen_yes_no','level8_howto','level18_intro','level21_q','level27','level1'];
 console.log('Level template coverage: '+markers.filter(x=>template.includes(x)).join(' | '));
 console.log('Source layout: '+(existing('index.html')?'index present':'no index')+' total '+fs.readdirSync(root).length+' local entries, '+(existing('voices')?'voice folder present':'no voices'));
 const probes=await Promise.all([pages[0],pages[1],pages[10],pages[26],'voices/welcome_soft_v1.mp3'].map(async file=>{
   const b=await read(file,'',true);return b&&b.length>700?'available':'missing';
 }));
 console.log('Current base files: '+probes.join(', '));
 if(probes[0]==='missing')throw Error('Missing published entry, holding changes until the backup is ready.');
 await page(pages[0]);
 await batch(pages.slice(1),page);
 console.log('Recovered '+hashes.size+' distinct public exam pages, '+matched+' with explicit audio instructions.');
 assert(hashes.size===27,'Incomplete or duplicate public test pages');
 assert(matched>0,'Expected teacher recordings not found');
 const home=homeCheck;
 if(home&&/<(?:html|head)\b/i.test(home.toString())&&/momo|모모/i.test(home.toString())){
   keep('index.html',home);collect(home.toString(),'index.html');
 }else fs.copyFileSync(path.join(root,pages[0]),path.join(root,'index.html'));
 for(const name of ['voices/level12_victory_fanfare.mp3','momo10_congratulations_voice_fixed.mp3'])if(!existing(name))files.set(name,1);
 // Keep the old local audio paths functional for cached pages and computed source names.
 const legacy=new Set([...clips.keys()]);
 for(const url of Object.values(require('./routes.json')).flat()) {
   const p=new URL(url);if(p.origin===origin&&p.pathname.startsWith('/voices/'))legacy.add(path.basename(p.pathname));
 }
 for(const name of legacy) {
    assert(aliases[name],'Unmapped teacher audio '+name);
    keep('voices/'+name,clips.get(aliases[name]));
 }
 while(files.size) {
   const batchFiles=Array.from(files.keys());files.clear();
   for(const f of batchFiles)seen.add(f);
   assert(seen.size<1500,'Unexpected number of dependencies');
   console.log('Checking '+batchFiles.length+' original local dependencies');
   await batch(batchFiles,async f=>{
     const b=await read(f);
     keep(f,b);
     if(/\.(?:css|m?js|json)$/i.test(f))collect(b.toString(),f);
   });
 }
 console.log('Preserved '+seen.size+' local dependencies and '+legacy.size+' old teacher audio paths.');
}
async function main() {
 const root=path.resolve('public');
 fs.mkdirSync(root,{recursive:true});
 await prepare(root);
 install(root);
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={install,replaceText,activate,version,aliases};
