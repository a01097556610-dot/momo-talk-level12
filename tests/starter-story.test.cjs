const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('starter-quiz/starter-v2.js','utf8').replace(/\nboot\(\);\s*$/,'');
const base=JSON.parse(fs.readFileSync('starter-quiz/starter-one.json','utf8'));
function testContext(level){
 const element=()=>({hidden:false,style:{},classList:{toggle(){},remove(){}},setAttribute(){},removeAttribute(n){delete this[n]},pause(){},load(){},play(){return Promise.resolve()},append(){},animate:null});
 const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
 const ctx=vm.createContext({console,URLSearchParams,location:{search:'?level='+level+'&day=1'},document:{getElementById:node,body:element()},localStorage:{getItem(){return null}},window:{addEventListener(){}},performance:{now:()=>0},matchMedia:()=>({matches:true}),clearInterval(){},clearTimeout(){},setTimeout:()=>1,setInterval:()=>1,Image:function(){}});
 vm.runInContext(source,ctx);
 ctx.orig=base;vm.runInContext('days=orig;loaded=true',ctx);return {ctx,node,go:s=>vm.runInContext(s,ctx)};
}
const t=testContext(1),go=t.go;
go('selectDay(1)');
assert.equal(go('lessonAt(day).title'),'사라진 아기 토끼를 찾아라');
assert.equal(go('queue.length'),10);
assert.equal(t.node('storyVideo').src,'/story-media/dog.mp4');
assert.equal(go('queue.filter(m=>m.teachOnly).length'),5);
assert.equal(go('queue.filter(m=>m.baseIndex!==undefined).map(m=>m.storyClip).join(",")'),'dog,dog,rabbit,rabbit,happy');
assert.equal(go('queue.find(m=>m.storyClip==="forest").teachOnly'),true);
assert.equal(go('queue.slice(0,4).every(m=>m.teachOnly)'),true);
assert.equal(go('[...STORY_BASE,...STORY_BONUS].every(m=>/^(?:Is it a )?(?:dog|rabbit)\\?$/i.test(m.question))'),true);
assert.equal(go('[...STORY_BASE,...STORY_BONUS].every(m=>judge(m.expected,m)===true&&judge(m.correct?"No":"Yes",m)===false&&judge("noise",m)===null)'),true);
go('session={muted:false,items:new Map(),finished:new Set(),dc:{readyState:"open",send(){}},stream:{getAudioTracks:()=>[{enabled:false}]}};ask()');
assert.equal(go('phase'),'teach');
for(let i=0;i<10;i++){
 if(go('current().teachOnly')){
   go('pending.done=pending.played=true;speechFinished(pending)');
   assert.equal(go('phase'),'countdown');
 }else{
   go('clearPending();listen();receive(session,{type:"input_audio_buffer.speech_started",item_id:"test"+index});receive(session,{type:"input_audio_buffer.speech_stopped",item_id:"test"+index});receive(session,{type:"conversation.item.input_audio_transcription.completed",item_id:"test"+index,transcript:current().expected})');
   assert.equal(go('earned'),true);
   assert.equal(go('score'),go('solvedBase.size')*20);
   go('clearPending();phase="countdown"');
 }
 go('advance()');
}
assert.equal(go('quest.ids.size'),5);assert.equal(go('score'),100);assert.equal(go('current().teachOnly'),true);
assert.equal(go('queue.filter(m=>m.bonus).length'),8);
assert.equal(go('queue.filter(m=>m.bonus).every(m=>m.storyClip)'),true);
go('pending.done=pending.played=true;speechFinished(pending);advance();clearPending();listen()');
// A missing speech-start event must not lose a valid short answer.
go('receive(session,{type:"input_audio_buffer.speech_stopped",item_id:"recover"});receive(session,{type:"conversation.item.input_audio_transcription.completed",item_id:"recover",transcript:current().expected})');
assert.equal(go('earned'),true);assert.equal(go('quest.bonus'),1);
go('clearPending();session=null;selectDay(2)');
assert.equal(go('lessonAt(day).title'),base[1].title);
assert.equal(go('queue.some(m=>m.storyClip)'),false);
assert.equal(t.node('storyVideo').hidden,true);
assert.equal(go('queue.filter(m=>m.opening==="review").every(m=>["dog","rabbit"].includes(m.noun))'),true);
// Each of all 95 non-story base prompts has a Korean definition of both nouns.
for(let d=2;d<=20;d++){
 go('selectDay('+d+')');
 assert.equal(go('queue.filter(m=>Number.isInteger(m.baseIndex)).every(m=>!teachBefore(m).teachScript.includes("undefined")&&teachBefore(m).teachScript.includes(m.noun)&&teachBefore(m).teachScript.includes(askedNoun(m.question)))'),true);
}
go('selectDay(2);session={muted:false,items:new Map(),finished:new Set(),dc:{readyState:"open",send(){}},stream:{getAudioTracks:()=>[{enabled:false}]}};index=queue.findIndex(m=>Number.isInteger(m.baseIndex));ask()');
assert.equal(go('phase'),'teach-next');
go('pending.done=pending.played=true;speechFinished(pending)');
assert.equal(go('phase'),'question');assert.equal(go('current().taught'),true);
// Case/punctuation and alternate utterances.
assert.equal(go('judge("YES!",{correct:true,expected:"Yes."})'),true);
assert.equal(go('judge("예스",{correct:true,expected:"Yes."})'),true);
assert.equal(go('judge("노우",{correct:false,expected:"No."})'),true);
const t2=testContext(2);t2.go('selectDay(1)');assert.equal(t2.go('queue.some(m=>m.storyClip)'),false);
console.log('PASS: story teach-first + Korean forest narration, only dog/rabbit Yes/No, 5 recognized answers -> 100 points, short-answer event recovery, all 95 other Level 1 base prompts teach both nouns, Level 2 story unchanged.');
