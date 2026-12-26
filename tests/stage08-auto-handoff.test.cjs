const vm = require('node:vm');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source=fs.readFileSync(__dirname+'/../starter-quiz/starter-one.js','utf8').replace(/\nboot\(\);/,'\n// Boot is supplied by this harness.');
function setup({day=7,blocked=false,busy=false}={}){
 const els=new Map();
 function elt(id){
   if(els.has(id))return els.get(id);
   const events=new Map();
   const e={id,hidden:false,disabled:false,textContent:'',classList:{add(){},remove(){},toggle(){}},paused:true,currentTime:0,duration:0,ended:false,seeking:false,currentSrc:'',src:'',open:false,addEventListener(n,f){if(!events.has(n))events.set(n,[]);events.get(n).push(f)},emit(n){for(const f of events.get(n)||[])f({type:n});},setAttribute(){},removeAttribute(){},pause(){this.paused=true},load(){this.currentSrc=this.src;this.currentTime=0;this.duration=this.src.includes('welcome')?16:1149.26;this.ended=false;this.paused=true;},play(){this.paused=false;return Promise.resolve()},getTracks(){return []}};
   els.set(id,e);return e;
 }
 let micCalls=0,liveStarts=0,exits=0;
 const track={enabled:false,stop(){},readyState:'live'};
 const stream={getAudioTracks(){return [track]},getTracks(){return [track]}};
 const doc={getElementById:elt,querySelector:()=>({dataset:{elementary:'11'}}),body:elt('body'),addEventListener(){},hidden:false,fullscreenElement:null,exitFullscreen(){exits++;this.fullscreenElement=null;return Promise.resolve()}};
 const ctx=vm.createContext({document:doc,window:{momoElementary:{},MomoGrade:{},MomoQuest:{},MediaRecorder:function(){},scrollTo(){},addEventListener(){}},console,performance,AbortController,isSecureContext:true,navigator:{mediaDevices:{async getUserMedia(){micCalls++;if(blocked)throw Object.assign(new Error('denied'),{name:'NotAllowedError'});return stream;}}},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},localStorage:{getItem:()=>null},location:{search:'?day='+day},URL,btoa,atob,Uint8Array,DataView});
 ctx.__live=()=>liveStarts++;
 vm.runInContext(source,ctx);
 vm.runInContext('loaded=true;day='+day+';elapsed=0;queue=[{}];index=0;micTestBusy='+busy+';selectDay=(n)=>{day=n;};maybeStartKorean=s=>{__live();};',ctx);
 const call=JS=>vm.runInContext(JS,ctx),v=elt('lessonTutorVideo');
 call('configureLessonMedia(day)');
 return {v,doc,elt,call,stats:()=>({micCalls,liveStarts,exits})};
}
const settle=()=>new Promise(r=>setImmediate(r));
async function main(){
 for(const day of [1,6,7]){
   const {v,doc,elt,call,stats}=setup({day});
   assert.equal(elt('start').hidden,true);
   assert.ok(v.src.includes('welcome'));
   v.currentTime=v.duration;v.ended=true;v.paused=true;v.emit('ended');
   assert.ok(v.src.includes('day0'+day));
   assert.equal(stats().micCalls,0);
   v.currentTime=v.duration-10;v.paused=true;v.emit('pause');assert.equal(stats().micCalls,0);
   v.currentTime=v.duration-.01;v.paused=false;v.emit('timeupdate');assert.equal(stats().micCalls,0);
   doc.fullscreenElement=v;
   v.currentTime=v.duration;v.ended=false;v.paused=true;v.emit('ended');
   v.emit('pause');v.emit('timeupdate');call("checkLessonMediaEnd($('lessonTutorVideo'),'watchdog')");
   await settle();
   assert.deepEqual(stats(),{micCalls:1,liveStarts:1,exits:1});
   assert.equal(v.hidden,day!==7);assert.equal(elt('start').hidden,true);
   if(day===7){assert.ok(v.src.includes('welcome'));assert.equal(call('videoReviewDay()'),false);assert.equal(call('videoLessonDay()'),true);}else assert.equal(call('videoReviewDay()'),day===6);
   console.log('PASS day '+day+': welcome -> lesson -> live, no early/duplicate starts, fullscreen exit');
 }
 {
   const {v,elt,call,stats}=setup({day:1,blocked:true});
   v.currentTime=v.duration;v.paused=true;v.emit('pause');
   assert.ok(v.src.includes('day01'));
   v.currentTime=v.duration-.05;v.paused=true;call("checkLessonMediaEnd($('lessonTutorVideo'),'watchdog')");
   await settle();
   assert.equal(stats().micCalls,1);assert.equal(stats().liveStarts,0);
   assert.equal(elt('start').hidden,false);
   assert.match(elt('start').textContent,/시다 본 수업 연결/);
   assert.match(elt('status').textContent,/마이크 권한/);
   console.log('PASS missing ended event + denied mic -> recovery only');
 }
 {
   const {v,call,stats}=setup({busy:true});
   v.currentTime=v.duration;v.ended=true;v.paused=true;v.emit('ended');
   v.currentTime=v.duration;v.ended=true;v.paused=true;v.emit('ended');
   assert.equal(stats().micCalls,0);call('micTestBusy=false;beginLiveHandoff();');await settle();
   assert.equal(stats().liveStarts,1);console.log('PASS wait for mic test then start once');
 }
 {
   const {v,elt,call,stats}=setup();
   v.currentTime=v.duration;v.ended=true;v.paused=true;v.emit('ended');
   call('day=8;configureLessonMedia(day)');
   v.emit('ended');await settle();
   assert.equal(stats().micCalls,0);assert.equal(v.hidden,false);assert.equal(elt('start').hidden,false);
   console.log('PASS day switch cancels previous handoff; days with no lesson video retain manual class access');
 }
 {
   const {call}=setup({day:7});
   call("days=Array.from({length:20},()=>({missions:[{question:'Previous 1',type:'review'},{question:'Previous 2',type:'review'}]}));");
   assert.equal(call('prepareCards(1).length'),1);
   assert.equal(call('videoReviewDay(1)'),false);
   assert.equal(call('videoLessonDay(1)'),true);
   assert.equal(call('prepareCards(7).length'),3);
   assert.equal(call("prepareCards(7)[1].opening"),'review');
   assert.equal(call('prepareCards(6).length'),1);
   call("queue=[{question:'Could you introduce Lisa?',scene:'소개',baseIndex:0}];index=0;var requested;requestVoice=(kind,script)=>{requested={kind,script};};ask();");
   assert.equal(call('requested.kind'),'question');
   assert.match(call('requested.script'),/Could you introduce Lisa/);
   assert.equal(call('studyActive()'),false);
   console.log('PASS restored day 7 original previous-day review, ordinary live question and no prerecorded study loop');
 }

}
main().catch(e=>{console.error(e);process.exitCode=1});
