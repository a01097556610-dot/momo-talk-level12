const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const js=fs.readFileSync(__dirname+'/../starter-quiz/starter-one.js','utf8');
const server=fs.readFileSync(__dirname+'/../starter-quiz/lesson.mjs','utf8');
const helper=fs.readFileSync(__dirname+'/../starter-quiz/help-practice.js','utf8');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const target="I'd like to cancel my piano lesson tomorrow, please.";
for(const special of [true,false]){
 let shown=[],requests=[];
 const card={answers:[target],baseIndex:1,scene:'피아노 수업 취소',question:'Ask to cancel your piano lesson tomorrow.'};
 const c=vm.createContext({elementary:true,day07Speech:()=>special,session:{},current:()=>card,practiceTarget:()=>target,helpPractice:{round:1,target,misses:0},wrong:0,reviews:0,misses:0,earned:false,skipped:false,practicedBase:new Set(),feedback:(...args)=>shown.push(args),requestVoice:(...args)=>requests.push(args),listen(){}});
 vm.runInContext(helper,c);
 vm.runInContext(part(js,'function showHelpRound(','function elementaryGreeting(')+'\n'+part(js,'function elementaryVoiceData(','// Day 7 only:'),c);
 c.student=target;
 assert.equal(vm.runInContext("hearStudent('I would like to cancel my dance lesson tomorrow, please.')",c),true);
 assert.equal(c.helpPractice.round,1);
 assert.equal(vm.runInContext("elementaryVoiceData('help-practice','').practiceResult",c),special?'retry':undefined);
 for(let i=1;i<=5;i++){
  assert.equal(vm.runInContext('hearStudent(student)',c),true);
  if(i<5){
   assert.equal(c.helpPractice.round,i+1);assert.equal(c.earned,false);
   if(special){assert.match(shown.at(-1)[0],new RegExp(i+' / 5 완료'));assert.equal(vm.runInContext("elementaryVoiceData('help-practice','').practiceResult",c),'matched');}
   else assert.match(shown.at(-1)[0],/따라 말하기/);
  }else{
   assert.equal(c.earned,true);assert.equal(c.skipped,true);assert.equal(c.practicedBase.has(1),true);
   assert.equal(requests.at(-1)[0],'skip');
   if(special)assert.match(shown.at(-1)[0],/5 \/ 5 완료/);
  }
 }
}
console.log('PASS: five correct full-sentence matches explicitly confirmed on day 7; incorrect sentence does not increment; practice and scores unchanged elsewhere.');
const c=vm.createContext({Buffer,Math,Map});
vm.runInContext(part(server,'function wavPCM(','// Independent monolingual utterances')+'\n'+part(server,'const elementaryKoCache=','async function elementaryKoVoice('),c);
for(const freq of [60,1000]){
 const pcm=Buffer.alloc(24000*2);
 for(let i=0;i<24000;i++)pcm.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*freq/24000)*30000),i*2);
 c.pcm=pcm;
 const wav=vm.runInContext('wavPCM(pcm)',c),before=Buffer.from(wav);c.wav=wav;
 const processed=vm.runInContext('conditionDay07Wav(wav)',c);
 assert.deepEqual(wav,before);
 assert.equal(processed.length,wav.length);assert.deepEqual(processed.subarray(0,44),wav.subarray(0,44));
 const rms=b=>Math.sqrt(Array.from({length:23000},(_,i)=>b.readInt16LE(44+(i+1000)*2)**2).reduce((x,y)=>x+y,0)/23000);
 const ratio=rms(processed)/rms(wav);
 if(freq===60)assert.ok(ratio<.4,ratio);else assert.ok(ratio>.60&&ratio<.64,ratio);
}
for(const [special,result,expected] of [[true,'matched','정확히 들었어요'],[true,'retry','다르게 인식됐어요'],[false,'matched','이번에는 천천히']]){
 c.b={kind:'help-practice',round:'2',practiceResult:result,...(special?{speechMode:'stage08-day07-ko-en'}:{})};
 const prompt=vm.runInContext('elementaryKoPrompt(b)',c);assert.ok(prompt.includes(expected));
 if(!special)assert.ok(!prompt.includes('정확히 들었어요'));
}
console.log('PASS: high-frequency speech reduced by about 4 dB, low rumble reduced further, cached WAV and header unchanged; explicit matched/retry voice prompts scoped to day 7.');
