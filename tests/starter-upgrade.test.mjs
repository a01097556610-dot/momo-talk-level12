// No network, microphone, paid audio, or production storage. Tests run the real
// deployed browser script in an isolated VM with a minimal DOM/audio-event double.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {stageInfo,lesson39URL} from '../starter-quiz/curriculum39.mjs';
const read=p=>fs.readFileSync(new URL('../starter-quiz/'+p,import.meta.url),'utf8');
const bank={1:JSON.parse(read('starter-one.json')),...JSON.parse(read('starter-stages.json'))};
const assets=JSON.parse(read('media.json'));
const src=read('starter-v2.js').replace(/\nboot\(\);\s*$/,'\n');
assert(!/\nboot\(\);/.test(src));
const html=read('starter-v2.html');
assert(html.includes('20261231-starter-upgrade')&&html.includes('id="finishToday"')&&html.includes('id="achievementStatus"'));
const animals=new Set(['dog','cat','rabbit','bear','lion','tiger','chimpanzee','elephant','cow','horse','chicken','pig','fish','octopus','dolphin','crab']);
function stub(){return {textContent:'',value:'',hidden:false,disabled:false,style:{},classList:{toggle(){},add(){},remove(){}},setAttribute(){},removeAttribute(){},pause(){},load(){},play(){return Promise.resolve()},complete:true,naturalWidth:100}}
let dayCount=0, questionCount=0,shortCount=0,nameCount=0,weeklyCount=0,memoryCount=0,welcomeCount=0,photoCount=0,previewCount=0;
for(let l=1;l<=3;l++){
 const nodes=new Map(),storage=new Map();
 const s={URLSearchParams,location:{search:'?level='+l},performance:{now:()=>0},Image:class{},document:{getElementById(id){if(!nodes.has(id))nodes.set(id,stub());return nodes.get(id)},body:stub()},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},window:{addEventListener(){}},clearTimeout(){},clearInterval(){},setTimeout(){return 1},setInterval(){return 1},console,assert,animals,assets};
 vm.createContext(s);vm.runInContext(read('help-practice.js'),s);vm.runInContext(src,s);
 s.curr=bank[l];
 const counts=vm.runInContext(`
 days=curr;loaded=true;
 const c={days:0,questions:0,short:0,names:0,weekly:0,memory:0,welcome:0,photo:0,preview:0};
 const strict=(x,y,why)=>assert.equal(x,y,why);
 const prior=new Set(),seenAnimals=new Set();
 let weekWords=new Set();
 const oldVoice=requestVoice,oldCountdown=countdown,oldCelebrate=celebrate;
 let lastSpeech=null;
 for(let n=1;n<=20;n++){
   session=null;selectDay(n);
   const lesson=lessonAt(n),base=queue.filter(m=>Number.isInteger(m.baseIndex));
   strict(lesson.day,n,'day id');strict(base.length,5,'five base cards');
   strict($('start').disabled,false,'start enabled');strict($('lessonTitle').textContent,lesson.title,'title');
   strict(queue[0].teachOnly,true,'welcome automatically speaks after start');
   const opener=queue[0];session={muted:false,finished:new Set()};phase='connecting';
   let speechKind=null,advanced=0;
   requestVoice=(kind,script)=>{speechKind=kind;lastSpeech=script;};
   countdown=()=>{advanced++};ask();strict(speechKind,'teach','welcome is instruction, not a forced answer');
   const turn={kind:'teach',id:'welcome',done:true,played:true};pending=turn;speechFinished(turn);
   strict(advanced,1,'welcome continues');strict(earned,true,'welcome finished');c.welcome++;
   requestVoice=oldVoice;countdown=oldCountdown;session=null;selectDay(n);
   const currentWords=lessonWords(n);
   const preview=queue.filter(m=>m.type==='단어 미리 배우기').map(m=>m.noun);
   for(const w of currentWords.filter(w=>!prior.has(w))){
      assert(lesson.assessment===false,'evaluation new word '+level+'-'+n+' '+w);
      assert(storyDay()?['dog','rabbit'].includes(w):preview.includes(w),'missing preview '+level+'-'+n+' '+w);
      c.preview++;
   }
   if(lesson.assessment){
     assert(currentWords.every(w=>(n===20?prior:weekWords).has(w)),'assessment outside taught scope '+level+'-'+n);
     strict(preview.length,0,'do not disclose assessment answers');
   }
   for(const w of currentWords){prior.add(w);weekWords.add(w);}
   if(lesson.assessment)weekWords=new Set();
   const pq=StarterQuest.create(level,lesson),qq=StarterQuest.create(level,lesson);
   const dup=new Set();
   for(const m of base){
     c.questions++;
     assert(Object.hasOwn(assets,'.'+photoURL(m)),'asset missing '+m.photo);c.photo++;
     strict(judge(m.expected,m),true,'canonical');
     const key=m.noun+'|'+m.question+'|'+m.expected;
     if(!storyDay())assert(!dup.has(key),'unexpected exact repeat same day: '+level+'-'+n+' '+key);
     dup.add(key);
     if(level<=2){
       const asked=m.questionNoun||askedNoun(m.question);
       strict(asked===m.noun,m.correct,'question image polarity');
       strict(judge(m.correct?'Yes':'No',m),true,'approved short');
       strict(judge(m.correct?'No':'Yes',m),false,'opposite short');
       strict(judge(m.correct?'예스':'노',m),true,'transcription variants');
       assert(judge('yes no',m)!==true,'contradictory answer');
       strict(practiceTarget(m),m.correct?'Yes.':'No.','help expected short');c.short++;
     }else{
       strict(m.answerType,'name','animal name only');assert(animals.has(m.noun),'animal name');
       seenAnimals.add(m.noun);strict(m.expected,m.noun,'picture matches name');
       assert(judge('yes',m)!==true,'Yes must not pass name');
       assert(judge(m.noun==='dog'?'cat':'dog',m)!==true,'wrong name rejected');
       c.names++;
     }
     if(m.memory)c.memory++;
     StarterQuest.award(qq,m);
   }
   strict(qq.ids.size,5,'5 distinct clues');StarterQuest.award(qq,base[0]);strict(qq.ids.size,5,'no duplicate reward');
   for(const m of base.slice(0,4))StarterQuest.award(pq,m,true);
   strict(pq.practiceIds.size,4,'guided clues separate');
   if(level===2)strict(base.filter(m=>m.memory).length,2,'exactly two basic memory missions');
   if(level===3)assert(base.some(m=>m.memory),'animal recall mission');
   if(lesson.assessment){
     quest=qq;replenish();const bonus=queue.filter(m=>m.bonus);
     strict(bonus.filter(m=>m.memory).length,3,'weekly memory bonus');
     const first=n===20?1:n-4;
     const pool=new Set(Array.from({length:n-first+1},(_,i)=>lessonAt(first+i).missions).flat().map(m=>m.noun));
     assert(bonus.every(m=>pool.has(m.noun)),'bonus from intended week');c.weekly++;
   }
   if(base.some(m=>m.memory)){
     index=queue.findIndex(m=>m.memory&&Number.isInteger(m.baseIndex));render();
     hideMemoryPhoto();strict(current().memoryHidden,true,'photo hidden after audio');
     revealMemoryPhoto();strict(current().memoryHidden,false,'photo restored after answer');
   }
   c.days++;
 }
 strict(prior.size,level===3?16:49,'intended stage vocabulary preserved');
 if(level===3)strict(seenAnimals.size,16,'animal vocabulary');
 // Real answer state machine with the audio transport replaced by a no-cost double.
 session=null;selectDay(2);
 const calls=[];requestVoice=(kind,script)=>calls.push([kind,script]);celebrate=()=>{};
 session={muted:false,finished:new Set()};phase='listen';index=queue.findIndex(m=>Number.isInteger(m.baseIndex));
 let card=current(),id=card.baseIndex;
 answer(card.expected);strict(solvedBase.size,1,'direct answer recorded');strict(score,20,'direct score 20');
 strict(practicedBase.size,0,'direct not guided');
 // Explicit help + 5 repetitions produce a guided completion, not direct points.
 earned=false;phase='listen';index=queue.findIndex(m=>Number.isInteger(m.baseIndex)&&m.baseIndex!==id);
 card=current();id=card.baseIndex;
 answer('모르겠어요');strict(helpPractice.round,1,'help starts');
 for(let i=0;i<5;i++)answer(practiceTarget(card));
 strict(solvedBase.size,1,'guided not direct');strict(practicedBase.has(id),true,'guided stored');strict(score,20,'guided no points');
 // Automatic answer-model review has the same guided classification.
 if(level>=2){
   earned=false;phase='listen';index=queue.findIndex(m=>Number.isInteger(m.baseIndex)&&!solvedBase.has(m.baseIndex)&&!practicedBase.has(m.baseIndex));
   wrong=reviews=misses=0;card=current();id=card.baseIndex;
   const bad=level===2?(card.correct?'No':'Yes'):(card.noun==='cat'?'dog':'cat');
   for(let i=0;i<3;i++)answer(bad);
   strict(reviews,3,'review starts after three wrong answers');
   for(let i=0;i<3;i++)answer(card.expected);
   strict(reviews,0,'review ends');
   answer(card.expected);strict(solvedBase.size,1,'modeled retry not independent');strict(practicedBase.has(id),true,'modeled retry recorded as guided');
 }
 // A direct best score is never invented or downgraded, independent of legacy done IDs.
 localStorage.setItem(STORE,JSON.stringify({done:[1,7,25,60],legacy:'keep'}));
 strict(saveCompletion(offset+2,1,4),true,'save');
 assert(saved().includes(1)&&saved().includes(7)&&saved().includes(25)&&saved().includes(60),'old progress preserved');
 strict(JSON.parse(localStorage.getItem(STORE)).legacy,'keep','other fields retained');
 strict(achievements()[offset+2].bestDirect,1,'independent evidence');
 saveCompletion(offset+2,4,1);saveCompletion(offset+2,0,5);
 strict(achievements()[offset+2].bestDirect,4,'best never downgraded');
 strict(achievements()[offset+2].lastGuided,5,'guided outcome separately');
 if(offset+2!==7)strict(achievements()[7],undefined,'no retroactive result');
 // Finish button is optional, only offered after five clues. Actual finish persists result.
 session=null;selectDay(3);session={muted:false,finished:new Set()};phase='listen';
 const b=queue.filter(m=>Number.isInteger(m.baseIndex));index=queue.indexOf(b[0]);controls();
 strict($('finishToday').disabled,true,'cannot early finish before five clues');
 for(const m of b){solvedBase.add(m.baseIndex);StarterQuest.award(quest,m);}
 score=100;controls();strict($('finishToday').disabled,false,'can early finish after all five');
 $('finishToday').onclick();strict(saved().includes(offset+3),true,'finish wrote completion');strict(achievements()[offset+3].bestDirect,5,'finish wrote direct record');
 // Four guided clues can finish at the ordinary time limit but never create a direct pass.
 session=null;selectDay(4);session={muted:false,finished:new Set()};phase='listen';
 const g=queue.filter(m=>Number.isInteger(m.baseIndex));index=queue.indexOf(g[0]);
 for(const m of g.slice(0,4)){practicedBase.add(m.baseIndex);StarterQuest.award(quest,m,true);}
 finish();strict(saved().includes(offset+4),true,'guided completion preserved');strict(achievements()[offset+4].bestDirect,0,'guided-only no direct pass');
 strict(achievements()[offset+4].lastGuided,4,'guided-only count');
 requestVoice=oldVoice;celebrate=oldCelebrate;
 c
 `,s);
 for(let i=1;i<=20;i++){assert.equal(stageInfo(l).legacy,l); assert.equal(new URL(lesson39URL(l,new URLSearchParams('day='+i)),'https://example.com').searchParams.get('day'),String(i));}
 dayCount+=counts.days;questionCount+=counts.questions;shortCount+=counts.short;nameCount+=counts.names;weeklyCount+=counts.weekly;memoryCount+=counts.memory;welcomeCount+=counts.welcome;photoCount+=counts.photo;previewCount+=counts.preview;
 console.log('stage',l,counts);
}
assert.equal(dayCount,60);assert.equal(questionCount,300);assert.equal(shortCount,200);assert.equal(nameCount,100);
assert.equal(weeklyCount,12);assert.equal(welcomeCount,60);assert.equal(photoCount,300);
console.log('PASS: 60 lesson selections, 300 base cards, 200 Yes/No, 100 animal names, 12 weekly assessments, 60 welcome transitions,',memoryCount,'basic memory cards,',previewCount,'new-word introductions; storage, help, early completion, route, and photo checks.');
