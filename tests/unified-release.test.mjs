import assert from 'node:assert/strict';
import {unified,manifest,handleUnified,unifiedHTML} from '../starter-quiz/unified.mjs';
import {stagePublic} from '../starter-quiz/upper/course.mjs';
function get(path,method='GET',origin=''){
 let status,headers,body;const r={writeHead(n,h){status=n;headers=h},end(b){body=b}};
 assert(handleUnified({method,url:path,headers:{origin}},r,new URL(path,'http://local').pathname));
 return {status,headers,body:body&&JSON.parse(body)};
}
for(let s=1;s<=39;s++){
 const stage=get('/api/momo-unified/stage?stage='+s);assert.equal(stage.status,200);assert.equal(stage.body.lessons.length,20);
 for(let d=1;d<=20;d++){
  const r=get('/api/momo-unified/lesson?stage='+s+'&day='+d);
  assert.equal(r.status,200);assert.equal(r.body.lesson.public_stage,s);assert.equal(r.body.lesson.day,d);assert.equal(r.body.release,manifest.release);
 }
}
for(const s of Object.keys(unified.upper.stages)){assert.equal(stagePublic(s).lessons.length,20);assert.deepEqual(stagePublic(s,'test').questions,unified.upper.stages[s].questions);assert(!('privateKeySha256' in stagePublic(s,'test')))}
assert.equal(get('/api/momo-unified/lesson?stage=40&day=1').status,404);
assert.equal(get('/api/momo-unified/lesson?stage=1&day=21').status,404);
assert.equal(get('/api/momo-unified/manifest','HEAD').body,undefined);
assert.equal(get('/api/momo-unified/manifest','GET','https://momo-talk-level-test-345.melodicpopcorn128.chatgpt.site').headers['Access-Control-Allow-Origin'],'https://momo-talk-level-test-345.melodicpopcorn128.chatgpt.site');
assert.equal(get('/api/momo-unified/manifest','GET','https://other.example').headers['Access-Control-Allow-Origin'],undefined);
assert(unifiedHTML('<html><head></head></html>').includes('/unified/study.js'));
console.log('PASS: 780 lesson endpoints, 39 stage endpoints, upper test routing, crosswalk, CORS, invalid routes');
