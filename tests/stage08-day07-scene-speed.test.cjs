const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const js=fs.readFileSync(__dirname+'/../starter-quiz/starter-one.js','utf8');
const server=fs.readFileSync(__dirname+'/../starter-quiz/lesson.mjs','utf8');
const part=(code,from,to)=>{const start=code.indexOf(from),end=code.indexOf(to,start+from.length);assert.ok(start>=0&&end>start);return code.slice(start,end)};
const flush=()=>new Promise(r=>setImmediate(r));
function make(day=7){
  const calls=[],played=[],c=vm.createContext({
    elementary:{},level:11,day,session:{},queue:[{question:'current',scene:'one'},{question:'next',scene:'two'}],index:0,earned:true,pending:null,phase:'listen',turnSeq:0,LIMIT:600000,
    valid:s=>s===c.session,current:()=>c.queue[c.index],total:()=>1000,day07Speech:()=>day===7,videoReviewDay:()=>false,
    clearTimeout(){},setTimeout:()=>1,cancelElementaryCapture(){},controls(){},status(){},interrupt(){throw Error('interrupt')},waitForSound(){},helpPractice:null,
    AbortController,URL:{createObjectURL:()=> 'blob:mock'},Blob,audio:{},playKorean:(s,t)=>played.push(t.kind),speechFinished(){},voiceFailed:t=>{throw Error('failed '+t.kind)},console,
    fetch(url,opts){const data=JSON.parse(opts.body);return new Promise((resolve,reject)=>{calls.push({data,signal:opts.signal,done:(ok=true)=>resolve({ok,status:ok?200:502,blob:async()=>new Blob(['sound'],{type:'audio/wav'})})});});}
  });
  vm.runInContext(part(js,'function elementaryVoiceData(','function playKorean(')+'\n'+part(js,'async function fetchKorean(','function voiceFailed('),c);
  return {c,calls,played,run:s=>vm.runInContext(s,c)};
}
(async()=>{
 let x=make(7);
 x.run("requestVoice('praise','잘했어요')");
 assert.equal(x.calls.length,2);
 assert.deepEqual(x.calls.map(v=>v.data.kind),['praise','question']);
 assert.equal(x.calls[1].data.question,'next');
 x.calls[1].done();await flush();assert.deepEqual(x.played,[]);
 x.calls[0].done();await flush();assert.deepEqual(x.played,['praise']);
 x.run("pending=null;index=1;earned=false;requestVoice('question','next')");
 await flush();assert.deepEqual(x.played,['praise','question']);assert.equal(x.calls.length,2);
 console.log('PASS next question generated in parallel; no early audio or duplicate request');
 x=make(7);x.run("requestVoice('greeted','안녕하세요')");assert.equal(x.calls.length,2);
 x.run("prepareDay07NextQuestion(session)");assert.equal(x.calls.length,2);
 x.run("cancelPreparedQuestion(session)");assert.equal(x.calls[1].signal.aborted,true);
 console.log('PASS duplicate prefetch and abandoned session guarded');
 x=make(7);x.run("requestVoice('skip','다음으로')");assert.equal(x.calls.length,2);
 x.calls[1].done(false);x.calls[0].done();await flush();
 x.run("pending=null;index=1;earned=false;requestVoice('question','next')");await flush();assert.equal(x.calls.length,3);x.calls[2].done();await flush();
 assert.deepEqual(x.played,['skip','question']);
 console.log('PASS failed preparation falls back to a normal question request');
 x=make(7);x.run("earned=false;requestVoice('hint','힌트')");assert.equal(x.calls.length,1);
 x=make(6);x.run("requestVoice('praise','잘했어요')");assert.equal(x.calls.length,1);
 console.log('PASS no speculative new scene for hints or other days');
 let generated=0;
 const ctx=vm.createContext({configured:true,sameOrigin:()=>true,middleAllowed:()=>true,readJSON:async req=>req.data,
 json(){throw Error('voice endpoint unexpectedly rejected')},VOICE:'mock',Buffer,Date,Map,console:{info(){},warn(){}},
 renderMiddleUtterance:async()=>{generated++;return {transcript:'안녕하세요',pcm:Buffer.alloc(100)}},
 wavPCM:x=>x});
 vm.runInContext(part(server,'const elementaryKoCache=','async function verifyMiddleKoreanSample('),ctx);
 const ask=async(mode)=>{ctx.req={data:{kind:'question',scene:'장면',question:'question',...(mode?{speechMode:'stage08-day07-ko-en'}:{})}};ctx.res={writeHead(){},end(){}};await vm.runInContext('elementaryKoVoice(req,res)',ctx);};
 await ask(true);await ask(true);assert.equal(generated,1);
 await ask(false);await ask(false);assert.equal(generated,2);
 assert.equal(vm.runInContext('elementaryKoCache.size',ctx),1);
 assert.equal(vm.runInContext('day07QuestionCache.size',ctx),1);
 console.log('PASS dedicated day 7 question cache; other rooms keep original cache');
})().catch(e=>{console.error(e);process.exitCode=1});
