import { grade,save,tally } from '../site/grade.js';
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
let {stages}=JSON.parse(readFileSync(new URL('../site/bank.json',import.meta.url)));
let cases=JSON.parse(readFileSync(new URL('fixtures.json',import.meta.url)));
let totals={ok:0,review:0,repeated:0,echo:0,wrong:0,alternate:0,extra:0};
const bad='I think my purple umbrella is on the kitchen table because I left it there yesterday.';
const ko='저는 오늘 환경과 물이라는 낱말을 공책에 열 번씩 적고 집에 갑니다.';
for(const stage of stages){
 let entries=[],n=stage.id;
 for(const {index:i,example:e,challenge:c} of cases.filter(x=>x.stage===n)){
  const q=stage.questions[i];
  const r=grade(stage,i,e,entries);
  if(!r.ok){console.log(n,i+1,r.code,e);totals.review++}else totals.ok++;
  save(entries,i,e,r);
  if(grade(stage,i,q.korean?ko:bad).ok){console.log('UNRELATED',n,i+1);totals.repeated++}
  if(grade(stage,i,q.q).ok)totals.echo++;
  if(grade(stage,i,'zebra '.repeat(15)).ok)totals.wrong++;
  if(c){
   const good=[8,10,11,27].includes(n)||n===9&&[2,5,6,8,9].includes(i);
   const a=grade(stage,i,c).ok;
   if(good){totals.extra++;if(a)totals.alternate++}
   if(a!==good)console.log('DIFF',n,i+1,a,c)
  }
 }
 let test=[];
 for(let i=0;i<stage.questions.length;i++){
  for(let k=0;k<3;k++)save(test,i,'ok',{ok:true});
  assert.equal(tally(stage,test).count,i+1);assert.equal(tally(stage,test).pass,i+1>=stage.limit);
 }
 save(test,0,'',{ok:false});assert.equal(tally(stage,test).count,stage.questions.length-1);
}
console.log(totals);
assert.equal(totals.repeated+totals.echo+totals.wrong,0);
assert.equal(totals.ok,343);
assert.equal(totals.extra,totals.alternate);
for(const [stage,i,s] of [[1,0,'yes and no'],[2,0,'yes sir'],[3,0,'it is not a dog'],[4,0,'one hundred'],[4,5,'one thirty'],[4,5,'1:30'],[5,0,'It is not Monday'],[6,0,'It is not mother'],[7,0,'It is not red'],[27,1,'I think international cooperation and environmental education are important for our shared economic future.']]){
 assert(!grade(stages[stage-1],i,s).ok,s)
}
for(const [stage,i,s] of [[4,5,"It's one o'clock."],[4,5,"1:00"],[8,0,"I'm doing well, thanks."],[11,2,"Thank you!"],[27,3,"Sustainable development requires a balance between economic growth and environmental protection."]]){
 assert(grade(stages[stage-1],i,s).ok,s)
}
