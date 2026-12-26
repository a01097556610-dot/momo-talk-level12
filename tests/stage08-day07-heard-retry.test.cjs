const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const js=fs.readFileSync(__dirname+'/../starter-quiz/starter-one.js','utf8');
const elem=fs.readFileSync(__dirname+'/../starter-quiz/elementary.js','utf8');
const server=fs.readFileSync(__dirname+'/../starter-quiz/lesson.mjs','utf8');
const part=(s,a,b)=>{const start=s.indexOf(a),end=s.indexOf(b,start+a.length);assert.ok(start>=0&&end>start);return s.slice(start,end)};
const ctx=vm.createContext({window:{},console});
vm.runInContext(elem.slice(0,elem.indexOf('// Each answer unlocks a clue')),ctx);
const m={opening:'review',videoSource:'U02',scene:'생선이 들어가지 않은 거요.',question:'영상에서 배운 표현을 영어로 말해 보세요: 생선이 들어가지 않은 거요.',answers:['without fish?']};
ctx.G=ctx.window.MomoGrade;ctx.m=m;ctx.day07Speech=()=>true;
vm.runInContext(part(js,'function day07FishReviewGrade(','function elementaryAnswer('),ctx);
for(const spoken of ['without fish','Without a fish.','without any fish','with out fish','with no fish','no fish, please','fish-free','Do you have a salad without fish?','Can I have a salad with no fish, please?']){
 ctx.spoken=spoken;
 assert.equal(vm.runInContext('day07FishReviewGrade(spoken,m,G.grade(spoken,m)).ok',ctx),true,spoken);
}
for(const spoken of ['fish','with fish','with some fish','without meat','I love fish','yes','no','without the chips']){
 ctx.spoken=spoken;
 assert.equal(vm.runInContext('day07FishReviewGrade(spoken,m,G.grade(spoken,m)).ok',ctx),false,spoken);
}
ctx.day07Speech=()=>false;ctx.spoken='with no fish';
assert.equal(vm.runInContext('day07FishReviewGrade(spoken,m,G.grade(spoken,m)).ok',ctx),ctx.G.grade(ctx.spoken,m).ok);
console.log('PASS exact phrase and equivalent answers accepted only in the affected day-7 review; opposites not accepted');
for(const special of [true,false]){
 let feedbackText='',requests=[],listens=0;
 const c=vm.createContext({current:()=>m,G:ctx.G,day07Speech:()=>special,session:{},wrong:2,misses:0,clearTimeout(){},videoReviewDay:()=>false,hint(){return '힌트';},
 feedback:text=>{feedbackText=text},requestVoice:(...args)=>requests.push(args),listen:()=>listens++,practiceTarget:()=>m.answers[0],elementaryUnclear(){throw Error('unexpected silence')}});
 vm.runInContext(part(js,'function day07FishReviewGrade(','function practiceTarget('),c);
 vm.runInContext("elementaryAnswer('with fish')",c);
 assert.equal(requests.length,special?1:0);assert.equal(listens,special?0:1);
 if(special){assert.equal(requests[0][0],'hint-example');assert.match(feedbackText,/말씀은 들었어요/);assert.equal(m.skipOffer,true);}
}
console.log('PASS heard-but-wrong answer receives an audible retry only on day 7, instead of silence');
(async()=>{
 let calls=0,played=0;
 const c=vm.createContext({session:{},pending:null,day07Speech:()=>true,valid:s=>s===c.session,audio:{},AbortController,Blob,URL:{createObjectURL:()=> 'blob:test'},clearTimeout(){},setTimeout:()=>1,
 elementaryVoiceData:()=>({kind:'hint-example'}),fetch:async()=>{calls++;return {ok:true,blob:async()=>new Blob(['audio'],{type:'audio/wav'})}},playKorean:()=>played++,voiceFailed:()=>{throw Error('failed')},speechFinished(){}});
 vm.runInContext(part(js,'async function fetchKorean(','function requestVoice('),c);
 for(let i=0;i<2;i++){c.pending={kind:'hint-example'};await vm.runInContext('fetchKorean(session,pending)',c);}
 assert.equal(calls,1);assert.equal(played,2);console.log('PASS retry acknowledgement audio is reused without another voice request');
 let generated=0,prompts=[];
 const sc=vm.createContext({configured:true,sameOrigin:()=>true,middleAllowed:()=>true,readJSON:async req=>req.data,json(){throw Error('reject')},VOICE:'mock',Buffer,Date,Map,console:{info(){},warn(){}},
 renderMiddleUtterance:async(a,b,c,p)=>{generated++;prompts.push(p);return {transcript:'말씀은 들었어요. 예시처럼 다시 말하세요.',pcm:Buffer.alloc(100)}},wavPCM:x=>x});
 vm.runInContext(part(server,'const elementaryKoCache=','async function verifyMiddleKoreanSample('),sc);
 for(const special of [true,true,false]){
  sc.req={data:{kind:'hint-example',...(special?{speechMode:'stage08-day07-ko-en'}:{})}};sc.res={writeHead(){},end(){}};
  await vm.runInContext('elementaryKoVoice(req,res)',sc);
 }
 assert.equal(generated,2);assert.match(prompts[0],/말씀은 들었어요/);assert.doesNotMatch(prompts[1],/말씀은 들었어요/);
 console.log('PASS separate fixed retry acknowledgement, existing other-room prompt unchanged');
})().catch(e=>{console.error(e);process.exitCode=1});
