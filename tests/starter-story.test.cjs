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
assert.equal(go('queue.length'),6);
assert.equal(t.node('storyVideo').src,'/story-media/dog.mp4');
assert.equal(go('queue.slice(1).map(m=>m.storyClip).join(",")'),'dog,dog,forest,rabbit,happy');
assert.equal(go('new Set([...STORY_BASE,...STORY_BONUS].map(m=>m.question)).size'),25);
assert.equal(go('[...STORY_BASE,...STORY_BONUS].every(m=>judge(m.expected,m)===true&&judge(m.correct?"No":"Yes",m)===false&&judge("noise",m)===null)'),true);
// Inject recognized utterances through the real event handler and allow the existing praise/advance stages.
go('session={muted:false,items:new Map(),finished:new Set(),dc:{readyState:"open",send(){}},stream:{getAudioTracks:()=>[{enabled:false}]}};phase="listen";index=1;render()');
for(let n=0;n<5;n++){
 go('phase="listen";session.items.set("test"+index,turnSeq);receive(session,{type:"conversation.item.input_audio_transcription.completed",item_id:"test"+index,transcript:current().expected})');
 assert.equal(go('earned'),true);
 assert.equal(go('solvedBase.size'),n+1);
 assert.equal(go('score'),20*(n+1));
 go('clearPending();phase="countdown";advance();clearPending()');
}
assert.equal(go('quest.ids.size'),5);assert.equal(go('current().bonus'),true);
assert.equal(go('queue.filter(m=>m.bonus).length'),20);
assert.equal(go('queue.filter(m=>m.bonus).every(m=>m.storyClip)'),true);
go('session=null;selectDay(2)');
assert.equal(go('lessonAt(day).title'),base[1].title);
assert.equal(go('queue.some(m=>m.storyClip)'),false);
assert.equal(t.node('storyVideo').hidden,true);
// Case/punctuation and alternate utterances.
assert.equal(go('judge("YES!",{correct:true,expected:"Yes."})'),true);
assert.equal(go('judge("예스",{correct:true,expected:"Yes."})'),true);
assert.equal(go('judge("노우",{correct:false,expected:"No."})'),true);
const t2=testContext(2);t2.go('selectDay(1)');assert.equal(t2.go('queue.some(m=>m.storyClip)'),false);
console.log('PASS: 25 distinct story questions, all Yes/No correct/wrong/unrecognized checks, 5 mocked transcription events -> 100 points, ordered scene progression, 20 bonus cards, other days and levels untouched.');
