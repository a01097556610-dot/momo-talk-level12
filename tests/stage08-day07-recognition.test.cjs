const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const js=fs.readFileSync(__dirname+'/../starter-quiz/starter-one.js','utf8');
const server=fs.readFileSync(__dirname+'/../starter-quiz/lesson.mjs','utf8');
const chunk=(src,from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)+from.length));
function setup(level,day){
 let ms=0,rms=0,stops=0,detector,deadline,requests=[];
 const rec={state:'inactive',start(){this.state='recording'},stop(){this.state='inactive';stops++}};
 const track={readyState:'live'};
 const s={stream:{getAudioTracks:()=>[track]}};
 const c=vm.createContext({elementary:{},level,day,session:s,phase:'listen',audioContext:{
  state:'running',destination:{},createMediaStreamSource:()=>({connect(){},disconnect(){}}),
  createAnalyser:()=>({fftSize:0,connect(){},disconnect(){},getFloatTimeDomainData(a){a.fill(rms)}}),
  createGain:()=>({gain:{},connect(){},disconnect(){}})
 },Date:{now:()=>ms},Float32Array,Blob,valid:x=>x===s,createElementaryRecorder:()=>rec,
 setInterval(fn){detector=fn;return 1},clearInterval(){},setTimeout(fn){deadline=fn;return 2},clearTimeout(){},
 controls(){},status(){},interrupt(){throw Error('unexpected interrupt')},cancelElementaryCapture(){},elementaryUnclear(){},
 fetch:async(url,opt)=>{requests.push(opt);return {ok:true,json:async()=>({text:'안녕하세요'})}},
 current:()=>({opening:'',scene:'장면',question:'질문'}),helpPractice:null
 });
 const code=js.split('\n').filter(l=>l.startsWith('const day07Speech=')||l.startsWith('const speechTiming=')||l.startsWith('const speechEndDelay=')).join('\n')+'\n'+
 chunk(js,'function submitElementaryCapture(','function createElementaryRecorder(')+'\n'+
 chunk(js,'async function postElementaryAudio(','function listen()')+'\n'+
 chunk(js,'function elementaryVoiceData(','function playKorean(');
 vm.runInContext(code,c);
 vm.runInContext('beginElementaryCapture(session)',c);
 return {c,step:(dt,v)=>{ms+=dt;rms=v;detector()},limit:()=>deadline(),stops:()=>stops,requests,run:x=>vm.runInContext(x,c)};
}
(async()=>{
 for(const [level,day] of [[11,6],[11,8],[10,7],[12,7],[11,7]]){
  const x=setup(level,day),special=level===11&&day===7,expected=special?1050:850;
  assert.equal(x.run('speechTiming().silence'),expected);
  x.step(60,.04);x.step(60,.04);x.step(1000,0);
  assert.equal(x.stops(),special?0:1);
  if(special){x.step(60,.04);x.step(1500,0);assert.equal(x.stops(),1);}
  await x.run("postElementaryAudio(new Blob(['test'],{type:'audio/webm'}))");
  assert.equal(x.requests[0].headers['X-Momo-Recognition'],special?'stage08-day07-ko-en':undefined);
  assert.equal(x.run("elementaryVoiceData('korean-dialogue','한국어 질문').speechMode"),special?'stage08-day07-ko-en':undefined);
  assert.equal(x.run("elementaryVoiceData('question','').speechMode"),special?'stage08-day07-ko-en':undefined);
 }
 console.log('PASS only stage 8/day 7 has longer pause and bilingual mode; other days/stages unchanged');
 const x=setup(11,7);x.step(24600,0);x.step(60,.04);x.limit();assert.equal(x.stops(),0);
 x.step(1500,0);assert.equal(x.stops(),1);console.log('PASS late-starting Korean sentence is not cut at time limit');
 const y=setup(11,7);y.step(60,.04);y.step(3000,.04);y.step(1100,0);assert.equal(y.stops(),0);y.step(130,0);assert.equal(y.stops(),1);console.log('PASS extended pause protection for longer utterances');
 for(const [level,day,opening] of [[11,7,'greeting'],[11,7,''],[11,8,'greeting'],[10,7,'greeting']]){
  let shown='',delay,advanced=0,action;
  const c=vm.createContext({elementary:{},level,day,phase:'listen',session:{},skipped:false,nextTimer:0,performance:{now:()=>0},current:()=>({opening}),controls(){},resumeTime(){},videoReviewDay:()=>false,day07Speech:()=>level===11&&day===7,clearInterval(){},setInterval:()=>1,setTimeout(fn,ms){action=fn;delay=ms;return 1;},advance(){advanced++;},status(){},feedback:x=>{shown=x;}});
  vm.runInContext(chunk(js,'function countdown()','function advance()')+'\ncountdown();',c);
  if(level===11&&day===7){assert.equal(delay,100);action();assert.equal(advanced,1);}else{assert.match(shown,/다음 문제까지 3초/);}
 }
 console.log('PASS day 7 scene advance waits only 100ms; other days retain countdown');
 const forms=[],received=[];
 const c=vm.createContext({configured:true,sameOrigin:()=>true,Date,Map,FormData,Blob,AbortSignal,OPENAI_API_KEY:'mock',
 console:{info(){},warn(){}},json:(res,code,payload)=>{received.push({code,payload});return payload},
 fetch:async(url,opts)=>{forms.push(opts.body);return {ok:true,json:async()=>({text:'한국어 질문과 English sentence'})};}});
 vm.runInContext(chunk(server,'const elementarySttQuota=','async function middleAudio('),c);
 for(const mode of [undefined,'stage08-day07-ko-en']){
  c.req={headers:{'content-type':'audio/webm',...(mode?{'x-momo-recognition':mode}:{})},socket:{remoteAddress:'mock'},async *[Symbol.asyncIterator](){yield Buffer.alloc(1000)}};
  await vm.runInContext('elementaryTranscribe(req,{})',c);
 }
 assert.equal(forms[0].get('prompt'),null);
 assert.match(forms[1].get('prompt'),/한국어는 말한 그대로 한글/);
 assert.equal(forms[1].get('language'),null);
 assert.equal(forms[1].get('model'),'gpt-4o-transcribe');
 assert.equal(received[1].payload.text,'한국어 질문과 English sentence');
 console.log('PASS same STT model, unchanged unscoped requests, bilingual input retained without translation');
})().catch(e=>{console.error(e);process.exitCode=1});
