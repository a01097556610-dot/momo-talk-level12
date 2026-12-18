import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const first=JSON.parse(read('starter-quiz/starter-one.json'));
const {2:second,3:third}=JSON.parse(read('starter-quiz/starter-stages.json'));
const pair=m=>m.scene+'|'+m.question.replace('Is this ','Is it ');
test('starter courses distinct false distractors, balanced tests and strict stage 2 / 3 grading',()=>{
 const d1=new Set(first.flatMap(d=>d.missions.filter(m=>!m.correct).map(pair)));
 const d2=new Set(second.flatMap(d=>d.missions.filter(m=>!m.correct).map(pair)));
 assert.equal([...d1].filter(x=>d2.has(x)).length,0);
 for(const stage of [first,second,third]){
  assert.equal(stage.length,20);
  for(const d of stage) assert.equal(new Set(d.missions.map(pair)).size,d.missions.length);
 }
 for(const stage of [first,second])assert.equal(stage.flatMap(d=>d.missions).filter(m=>m.correct).length,50);
 const src=read('starter-quiz/app.js');const code=src.slice(src.indexOf('function checkAnswer(s)'),src.indexOf('function chime()'));
 for(const m of [...second,...third].flatMap(d=>d.missions)){
   const grade=runInNewContext(code+'\ncheckAnswer',{missionNow:()=>m});
   assert.equal(grade(m.expected),true,m.question+' '+m.expected);
   assert.notEqual(grade('Yes'),true);assert.notEqual(grade('No'),true);
 }
});
test('all elementary rounds 17 distinct activities, stage-appropriate review and practice',()=>{
 const data=JSON.parse(read('starter-quiz/elementary.json'));
 let count=0,distinct=0;
 for(let lv=4;lv<=12;lv++){
  let v=data[lv],seen=new Set();
  for(let d of v.days){
   assert.equal(d[2].length,17);
   assert.equal(new Set(d[2].map(x=>x[0])).size,17);
   for(const [i] of d[2])seen.add(i);
  }
  if(lv>=5){count+=340;distinct+=seen.size}
 }
 assert.equal(count,2720);assert.equal(distinct,1731);
});
