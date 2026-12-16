'use strict';
// Apply only after the original test site has been generated.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const version='sida-20261216-v2';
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
assert.equal(sha(source),'2ce1fac104dce0b14dd213995878aaa30dd5ff9fa7d9d73cb4fd114dc1859b3b');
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
function install(root,preserveIndex=false){
 const files=levels.map(n=>'momo-level'+n+'.html');
 if(!preserveIndex&&fs.existsSync(path.join(root,'index.html'))) files.push('index.html');
 const htmls=files.map(name=>{
    const target=path.join(root,name);
    const before=fs.readFileSync(target,'utf8');
    if(name==='index.html'&&!/(welcomeScreen|momo-level1\.html|MOMO TALK LEVEL)/i.test(before))return null;
    assert(before.length>700&&/<head(?:\s+[^>]*)?>/i.test(before),'Unrecognized test page '+name);
    if(before.includes('/'+version+'/app.js'))return [target,before];
    if(before.includes('data-sida-build="'+version+'"'))return [target,before];
    const html=replaceText(before).replace(/<head(?:\s+[^>]*)?>/i,m=>m+'\n<script data-sida-build="'+version+'" src="/'+version+'/audio.js"></script>\n');
    assert(html.includes('data-sida-build="'+version+'"'));
    assert(!html.includes('영어 선생님 모모입니다'));
    return [target,html];
 }).filter(Boolean);
 const out=path.join(root,version),dir=path.join(out,'voices');
 fs.mkdirSync(dir,{recursive:true});
 for(const [name,data] of clips)fs.writeFileSync(path.join(dir,name),data);
 // Keep existing open v1 tabs on the new audio on their next uncached request.
 const previous=path.join(root,'sida-20261216-v1','voices');
 fs.mkdirSync(previous,{recursive:true});
 for(const [name,data] of clips)fs.writeFileSync(path.join(previous,name),data);
 const runtime='('+activate.toString()+')('+JSON.stringify(aliases)+','+JSON.stringify(version)+');';
 new Function(runtime);
 fs.writeFileSync(path.join(out,'audio.js'),runtime);
 fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({version,files:clips.size,levels:27,questions:345,voice:"Sida",greeting:sha(clips.get("welcome_soft_v1.mp3")),question:sha(clips.get("dog.mp3"))}));
 for(const [file,data] of htmls)fs.writeFileSync(file,data);
 console.log('Verified '+clips.size+' teacher recordings, 27 levels, '+htmls.length+' pages. Build '+version);
}
// Recovery for the current Render source: it builds only the separate course home.
// Use the existing 27-level assessment from the test branch without touching that home.
async function restoreExam(root,offline=false){
 const base=path.join(__dirname,'recovery');
 const out=path.join(root,version);
 const table=fs.readFileSync(path.join(base,'bank.json'));
 assert.equal(sha(table),'eaa6314d4d09e80ac1543a14652a6476b0305e1aabbf5a14fb459e05535d3b9d');
 const bank=JSON.parse(table);
 const routes=require('./routes.json');
 const audioName=url=>path.basename(new URL(url).pathname);
 assert.deepEqual(bank.stages.map(s=>s.id),levels);
 const questions=bank.stages.flatMap(s=>s.questions);
 assert.equal(questions.length,345);
 assert.deepEqual(questions.map(q=>q.audio),routes.questions.map(audioName));
 const replacements={'intro11.mp3':'level11_originalvoice_no_welcome_20261118_v26.mp3'};
 for(const stage of bank.stages){
   assert.equal(stage.questions.length,stage.id<13?10:stage.id<23?20:5);
   assert.equal(stage.limit,stage.id<13?7:stage.id<23?14:4);
   stage.intro=stage.intro.map(f=>replacements[f]||f);
 }
 assert.deepEqual(bank.stages.flatMap(s=>s.intro),routes.intros.map(audioName));
 bank.retry=aliases[bank.retry];
 for(const fn of [...bank.stages.flatMap(s=>s.intro),...questions.map(q=>q.audio),...bank.praise,bank.retry])assert(clips.has(fn),'Missing '+fn);
 fs.mkdirSync(path.join(out,'voices'),{recursive:true});
 fs.mkdirSync(path.join(out,'images'),{recursive:true});
 const media=require('./recovery/images.json');
 const assets=new Set(questions.map(q=>q.img).filter(Boolean));assets.add(bank.fanfare);
 assert.equal(assets.size,21);
 let fetched=0,backups=0;
 await Promise.all([...assets].map(async name=>{
   assert(/^[a-z0-9_]+\.(jpg|mp3)$/i.test(name));
   const src=media[name];
   let buf=fs.readFileSync(path.join(base,'images',name));assert.equal(sha(buf),src.sha);
   if(src.original&&!offline){
     try{
       const url=new URL(src.original.url);
       assert.equal(url.origin,'https://momo-male-recorded-audio-test.onrender.com');
       assert.equal(url.pathname,'/images/'+name);
       const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(8500)});
       assert(res.ok);
       const file=Buffer.from(await res.arrayBuffer());
       assert.equal(sha(file),src.original.sha);
       buf=file;fetched++;
     }catch{backups++}
   }
   fs.writeFileSync(path.join(out,name.endsWith('.jpg')?'images':'voices',name),buf);
 }));
 console.log('20 photos and original fanfare verified. Remote images restored: '+fetched+'; matching-question backup photos: '+backups);
 for(const file of ['app.js','grade.js','topics.js','style.css'])fs.copyFileSync(path.join(base,file),path.join(out,file));
 fs.writeFileSync(path.join(out,'bank.json'),table);
 const html=fs.readFileSync(path.join(base,'index.html'),'utf8');
 assert(html.includes('welcomeBegin')&&html.includes('/'+version+'/app.js'));
 for(const stage of bank.stages)fs.writeFileSync(path.join(root,'momo-level'+stage.id+'.html'),html);
 console.log('Exam backup validated: 27 stages, 345 questions in order, passing thresholds, 28 guidance clips.');
}
async function build(root,offline=false){
 const pages=levels.filter(n=>fs.existsSync(path.join(root,'momo-level'+n+'.html')));
 assert(pages.length===27||pages.length===0,'Partial original exam; not overwriting');
 const home=path.join(root,'index.html');
 const recovery=pages.length===0||levels.every(n=>fs.readFileSync(path.join(root,'momo-level'+n+'.html'),'utf8').includes('/'+version+'/app.js'));
 const preserve=recovery?sha(fs.readFileSync(home)):null;
 if(preserve)await restoreExam(root,offline);
 install(root,!!preserve);
 if(preserve)assert.equal(sha(fs.readFileSync(home)),preserve);
 console.log('Course home retained. Verified all 27 exam routes.');
}
if(require.main===module)build(path.resolve('public')).catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={install,replaceText,activate,version,aliases,build};
