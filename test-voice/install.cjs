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
if(require.main===module)install(path.resolve('public'));
module.exports={install,replaceText,activate,version,aliases};
