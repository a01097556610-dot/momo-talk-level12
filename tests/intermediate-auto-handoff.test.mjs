import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const dir=new URL('../starter-quiz/intermediate/',import.meta.url);
const html=readFileSync(new URL('index.html',dir),'utf8');
const source=readFileSync(new URL('course.js',dir),'utf8');
const script=new vm.Script(source,{filename:'course.js'});
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert(!ids.includes('videoNext'));
assert(!source.includes('videoNext'));

function open(level,day){
 const elements=Object.fromEntries(ids.map(id=>[id,{
  hidden:false,textContent:'',innerHTML:'',value:'',disabled:false,style:{},
  previousElementSibling:{},events:{},ended:false,paused:true,
  getAttribute(name){return this[name]??null},
  removeAttribute(name){delete this[name]},
  addEventListener(name,fn){this.events[name]=fn},
  pause(){this.paused=true},play(){this.paused=false;return Promise.resolve()},
  load(){this.ended=false}, currentTime:0,
 }]));
 const video=elements.lessonVideo;
 // Setting currentTime to zero replays completed media in a browser.
 let time=0;
 Object.defineProperty(video,'currentTime',{get:()=>time,set:v=>{time=v;if(v===0)video.ended=false}});
 const requests=[];
 const location={href:'https://test.example/move/?level='+level+'&day='+day,search:'?level='+level+'&day='+day};
 const context={document:{getElementById(id){assert.ok(elements[id],'Unexpected DOM id '+id);return elements[id]},querySelectorAll(){return []},referrer:''},
  URL,URLSearchParams,location,history:{state:null,replaceState(){}},
  localStorage:{getItem(){return null}},window:{scrollTo(){},addEventListener(){}},console,
  setInterval(){return 1},clearInterval(){},setTimeout(){return 1},clearTimeout(){},AbortController,
  fetch(url,options){requests.push({url,body:JSON.parse(options.body)});return new Promise(()=>{})}};
 vm.createContext(context);script.runInContext(context);
 return {elements,video,requests,start:()=>elements.lessonStart.onclick(),end:()=>{video.ended=true;video.events.ended()},back:()=>elements.videoBack.onclick()};
}
const cases=[[13,1],[13,2],[13,3],[13,4],[16,21],[17,21]];
for(const [level,day] of cases){
 test('automatic video-to-practice '+level+'/'+day,()=>{
  const {elements:e,video,requests,start,end,back}=open(level,day);
  assert.equal(e.course.hidden,false);assert.equal(e.lesson.hidden,true);
  end();assert.equal(requests.length,0,'hidden video cannot trigger a lesson');
  start();assert.equal(e.videoPage.hidden,false);assert.equal(e.lesson.hidden,true);assert.equal(requests.length,0);
  // Ignore a premature or stale ended callback.
  video.ended=false;video.events.ended();assert.equal(requests.length,0);
  back();end();assert.equal(requests.length,0,'returning to course cancels handoff');
  start();assert.equal(video.ended,false,'re-entering a finished video restarts it');
  end();assert.equal(e.videoPage.hidden,true);assert.equal(e.lesson.hidden,false);assert.equal(e.progressCounter.textContent,'1 / 10');
  assert.equal(requests.length,1);assert.equal(requests[0].url,'/api/intermediate/guide');
  assert.deepEqual(requests[0].body,{level,day,phase:0,task:0,speed:1.08,pilot:false,videoPractice:true});
  end();assert.equal(requests.length,1,'duplicate media event cannot start the guide twice');
 });
}
test('all 96 ordinary non-video intermediate lessons still open directly',()=>{
 for(let level=13;level<=17;level++)for(let day=1;day<=20;day++){
  if(level===13&&day<=4)continue;
  const {elements:e,requests,start}=open(level,day);
  start();assert.equal(e.videoPage.hidden,true);assert.equal(e.lesson.hidden,false);assert.equal(requests.length,1);
  assert.equal(requests[0].body.videoPractice,false);
  assert.equal(requests[0].body.level,level);assert.equal(requests[0].body.day,day);
 }
});
