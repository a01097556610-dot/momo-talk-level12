import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../starter-quiz/intermediate/extension-data.js';
import {lessonTurn} from '../starter-quiz/intermediate/voice-data.mjs';
import {stageInfo,lesson39URL} from '../starter-quiz/curriculum39.mjs';
const x=globalThis.MomoMiddleExtension;
assert.equal(x.lessons.length,80);
assert.equal(x.lessons.filter(l=>l.source==='new-lesson').length,79);
assert.equal(new Set(x.lessons.map(l=>l.bankId)).size,80);
assert.equal(new Set(x.lessons.map(l=>l.model)).size,80);
assert.equal(x.get(18,1).source,'approved-video');
for(let stage=18;stage<=21;stage++){
 const days=x.lessons.filter(l=>l.stage===stage);
 assert.deepEqual(days.map(l=>l.day),Array.from({length:20},(_,i)=>i+1));
 assert.equal(stageInfo(stage).legacy,null);
 assert.match(lesson39URL(stage,new URLSearchParams('day=2')),new RegExp('stage='+stage+'&day=2'));
 for(const row of days){
   assert.equal(row.n,(stage-13)*20+row.day);
   assert.equal(row.patterns.length,5);
   assert.ok(new Set(row.patterns).size===5);
   assert.ok(row.model && row.scenario && row.topic);
   for(const [phase,count] of [[1,5],[2,5],[3,6],[4,2]]){
     const turns=x.turns(stage,row.day,phase);
     assert.equal(turns.length,count);
     for(let i=0;i<count;i++){assert.deepEqual(lessonTurn(stage,row.day,phase,i),turns[i]);assert.ok(turns[i].korean&&turns[i].mission&&turns[i].pattern);}
     assert.equal(lessonTurn(stage,row.day,phase,count),null);
   }
 }
}
const source=fs.readFileSync(new URL('../starter-quiz/lesson.mjs',import.meta.url),'utf8');
const client=fs.readFileSync(new URL('../starter-quiz/intermediate/course.js',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('../starter-quiz/intermediate/index.html',import.meta.url),'utf8');
const old=fs.readFileSync(new URL('../starter-quiz/intermediate/middle-stage06-day01.html',import.meta.url),'utf8');
assert.match(source,/if\(info.stage>=18&&info.stage<=21&&!familyDay1\)return serve/);
assert.match(old,/src="\/intermediate\/middle-stage06-day01-v9\.mp4"/);
assert.match(old,/stage=18&day=2/);
assert.match(html,/src="\/intermediate-welcome\.mp4"/);
assert.match(client,/state.level>=18\?'momo-middle39-stage-'/);
assert.match(client,/navigator\.mediaDevices\.getUserMedia/);
assert.match(client,/\/api\/intermediate\/coach/);
assert.match(source,/const extensionRule=level>=18/);
assert.match(source,/\[t.korean,t.english\|\|'',''\]/);
console.log('PASS: 79 new lessons + preserved family V9, 80 mappings, 1440 consistent teaching tasks, distinct records, existing welcome/microphone/coach wiring; runtime voice tests separate.');