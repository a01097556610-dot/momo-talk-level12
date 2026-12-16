'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),vm=require('node:vm');
const {install,version,aliases,replaceText}=require('./install.cjs');
const plan=require('./routes.json');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'momo-render-'));
function test(){
 const pages=Array.from({length:27},(_,i)=>'momo-level'+(i+1)+'.html');
 for(const page of pages){
   let html='<!doctype html><html><head><title>테스트</title></head><body>'+(' '.repeat(750))+'영어 선생님 모모입니다. 모모 선생님 <a href="https://momo-male-recorded-audio-test.onrender.com/momo-level12.html">12</a><script>var a=new Audio("/voices/dog.mp3?v=123"); function score(s){return s>=7}</script></body></html>';
   fs.writeFileSync(path.join(root,page),html);
 }
 install(root);install(root);
 const rt=fs.readFileSync(path.join(root,version,'audio.js'),'utf8');
 const origin='https://momo-test-start-debug.onrender.com';
 for(const page of pages){
  const html=fs.readFileSync(path.join(root,page),'utf8');
  assert.equal(html.split('data-sida-build=').length,2);
  assert(html.includes('시다 선생님')&&html.includes('영어 선생님 시다입니다'));
  assert(html.includes('function score(s){return s>=7}')&&!html.includes('male-recorded-audio-test'));
 }
 class Media {get src(){return this.value}set src(v){this.value=v}setAttribute(k,v){this.value=v}}
 class Audio extends Media{constructor(src){super();this.value=src}}
 const window={Audio};let onReady;
 const href='https://momo-male-recorded-audio-test.onrender.com/momo-level15.html?v=prior';
 const a={getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v},href};
 const document={addEventListener(k,fn){onReady=fn},querySelectorAll(){return [a]}};
 vm.runInNewContext(rt,{document,window,URL,location:new URL('/momo-level1.html',origin),HTMLAudioElement:Audio,HTMLMediaElement:Media,MutationObserver:class {observe(){}}});
 onReady();assert.equal(a.href,'/momo-level15.html?v='+version);
 for(const src of [...plan.intros,...plan.questions,...plan.rewards]){
   const name=src.split('?')[0].split('/').pop();
   const target='/'+version+'/voices/'+aliases[name];
   assert(fs.statSync(path.join(root,target)).size>512);
   const x=new window.Audio(src);assert.equal(x.src,target);
   x.src=src;assert.equal(x.src,target);
   x.setAttribute('src',src);assert.equal(x.src,target);
   assert.equal(replaceText('"'+src+'"'),'"'+target+'"');
 }
 assert.equal(plan.questions.length,345);
 for(const s of ['blob:abc','/voices/completion_fanfare.mp3','/videos/video.mp4','/voices/level12_victory_fanfare.mp3','/unknown.mp3','https://test.invalid/voices/dog.mp3']){assert.equal(new window.Audio(s).src,s);assert.equal(replaceText(s),s)}
 assert.equal(new Media().src,undefined);
 console.log('Checked '+plan.questions.length+' question references, '+plan.intros.length+' instructions, '+plan.rewards.length+' praise references and preserved fanfares.');
 fs.unlinkSync(path.join(root,pages[9]));assert.throws(()=>install(root),/ENOENT/);
}
try {test()}finally{fs.rmSync(root,{recursive:true,force:true})}
