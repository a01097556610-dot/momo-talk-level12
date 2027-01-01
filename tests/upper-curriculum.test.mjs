import assert from 'node:assert/strict';
import fs from 'node:fs';
import {stages,stagePublic,getPrivateBank,getExercise,getVoice,isUpperStage} from '../starter-quiz/upper/course.mjs';
import {lesson39URL,stageInfo} from '../starter-quiz/curriculum39.mjs';
const ids=[27,28,29,30,36,37,38,39],questions=[],lessons=[];
assert.deepEqual(Object.keys(stages).map(Number),ids);
const clean=x=>x.toLowerCase().replace(/[^a-z0-9가-힣]+/g,' ').trim();
for(const n of ids){
 const s=stages[n];assert.equal(s.lessons.length,20);assert.equal(s.questions.length,n<31?20:5);
 assert.equal(s.passTarget,n<31?14:4);assert.equal(stageInfo(n).legacy,null);
 assert.equal(isUpperStage(n),true);assert.match(lesson39URL(n,new URLSearchParams('day=20')),new RegExp('stage='+n+'&day=20'));
 assert(!getPrivateBank(n,{}));assert(!getPrivateBank(n,{['MOMO_UPPER_BANK_'+n]:'{}'}));
 for(const [i,l] of s.lessons.entries()){
  assert.equal(l.day,i+1);assert.equal(l.id,'L'+n+'-'+String(i+1).padStart(2,'0'));
  assert(s.questions.some(q=>q.id===l.bankId));assert(l.model.split(/\s+/).length>=30);
  assert(/[가-힣]/.test(l.title)&&/[가-힣]/.test(l.task));assert(l.structure);assert(l.challenge);
  assert(getExercise(n,'lesson',l.id,'main'));assert(getExercise(n,'lesson',l.id,'challenge'));
  assert.equal(getVoice(n,'lesson',l.id,'model').text,l.model);
  assert.equal(getVoice(n,'lesson',l.id,'task').language,'ko');
  lessons.push(l);
 }
 for(const q of s.questions){
  assert.equal(s.lessons.filter(l=>l.bankId===q.id).length,n<31?1:4);
  assert.equal(getVoice(n,'test',q.id,'question').text,q.question);assert(!getVoice(n,'test',q.id,'model'));
  assert(!getExercise(n,'test',q.id,'main',{}));
  questions.push(q)
 }
 assert(!('lessons' in stagePublic(n,'test')));assert(!('questions' in stagePublic(n,'lesson')));
 assert(!('privateKeySha256' in stagePublic(n,'test')));
}
assert.equal(new Set(lessons.map(l=>clean(l.model))).size,160);
assert.equal(new Set(lessons.map(l=>l.title)).size,160);
assert.equal(new Set(questions.map(q=>clean(q.question))).size,100);
assert.equal(new Set(questions.map(q=>q.id)).size,100);
assert.equal(questions.filter(q=>/[가-힣]/.test(q.question)).length,1);
assert.equal(isUpperStage(26),false);assert.equal(isUpperStage(35),false);assert(!getExercise(27,'test','E06-01','main',{}));
const server=fs.readFileSync(new URL('../starter-quiz/lesson.mjs',import.meta.url),'utf8');
assert.match(server,/if\(isUpperStage\(info.stage\)\)return serve/);
assert.match(server,/middle-stage06-day01-v9\.mp4/);assert.match(server,/stage08-day01-c53\.mp4/);
assert.match(server,/if\(mode==='test'&&!getPrivateBank\(n\)\)/);
assert.match(server,/feedback:exam\?'평가 완료'/);
console.log('PASS: 160 unique 30+ word lesson models, 100 unique original bank IDs, 8 stages × 20 lessons, exact course mapping, private answer isolation, independent challenge, existing video routes.');
