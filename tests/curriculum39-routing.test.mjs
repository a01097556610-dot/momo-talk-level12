import assert from 'node:assert/strict';
import fs from 'node:fs';
import {stageInfo,stageForLegacy,lesson39URL,redirectLegacyLesson,pendingLesson39,SELECTOR39} from '../starter-quiz/curriculum39.mjs';
const ready=[],pending=[];
for(let stage=1;stage<=39;stage++){
 const info=stageInfo(stage);
 assert.equal(info.stage,stage);
 const href=lesson39URL(stage,new URLSearchParams('day=7'));
 const url=new URL(href,'https://momo-stt-gpt-lab.onrender.com');
 assert.equal(url.pathname,'/lesson/');
 assert.equal(url.searchParams.get('stage'),String(stage));
 assert.equal(url.searchParams.get('day'),'7');
 assert.equal(url.searchParams.get('source'),'momo-39course');
 if(info.legacy===null){
  pending.push(stage);
  assert.ok(!url.searchParams.has('level'));
  assert.match(pendingLesson39(info,'7'),/아직 연결되지 않았습니다/);
  assert.match(pendingLesson39(info,'7'),/7회차/);
 }else{
  ready.push(info.legacy);
  assert.equal(stageForLegacy(info.legacy),stage);
  assert.equal(url.searchParams.get('level'),String(info.legacy));
  assert.equal(redirectLegacyLesson(new URLSearchParams('level='+info.legacy+'&day=7')),href);
 }
}
assert.deepEqual(ready,Array.from({length:27},(_,i)=>i+1));
assert.deepEqual(pending,[18,19,20,21,27,28,29,30,36,37,38,39]);
assert.equal(stageInfo(22).legacy,18);
assert.equal(stageInfo(31).legacy,23);
assert.equal(stageInfo(11).label,'초급 8단계');
assert.equal(stageInfo(39).label,'최고급 9단계');
assert.equal(redirectLegacyLesson(new URLSearchParams('level=39')),SELECTOR39);
assert.equal(stageInfo('0'),null);assert.equal(stageInfo('3.5'),null);assert.equal(stageInfo('bad'),null);
assert.ok(lesson39URL(16,new URLSearchParams('day=21')).includes('day=21'));
assert.ok(!lesson39URL(11,new URLSearchParams('day=21')).includes('day=21'));
const server=fs.readFileSync(new URL('../starter-quiz/lesson.mjs',import.meta.url),'utf8');
assert.match(server,/return move39\(redirectLegacyLesson/);
assert.match(server,/if\(info.legacy===null\)/);
assert.match(server,/pendingLesson39\(info,params.get\('day'\)\)/);
console.log('PASS: all 39 canonical stage routes, 27 legacy mappings, 12 unavailable lesson destinations, original day/pilot behavior, no wrong-level fallback.');
