import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';
import {handleRequest} from '../starter-quiz/lesson.mjs';
import {lessonsFor} from '../advanced/course.mjs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const elementary=runInNewContext(read('../starter-quiz/elementary.js')+'\nwindow.momoElementary',{window:{}});
const buildTurns=runInNewContext(read('../advanced/turns.js')+'\nbuildTurns');
test('all elementary lessons, model answers, natural answers, reject bare Yes/No',()=>{
 const data=JSON.parse(read('../starter-quiz/elementary.json'));
 for(let n=4;n<=12;n++){
  const days=elementary.unpack(data[n]);assert.equal(days.length,20);
  for(const d of days){assert.equal(d.missions.length,17);for(const m of d.missions){for(const a of m.answers)assert.equal(elementary.judge(a,m),true,n+': '+m.question+' / '+a);assert.equal(elementary.judge('yes',m),false);assert.equal(elementary.judge('no',m),false)}}
 }
 for(const [n,q,a,b] of [
 [5,'Do you like apples?','I like apples.','I like oranges.'],
 [6,'Do you have a brother?','I have a brother.','I do not have a sister.'],
 [8,'Can you run?','I can run.','Yes, I cannot run.'],
 [9,'Are you running now?',"I'm running.",'I am swimming.'],
 [10,'Did you eat breakfast last weekend?','I ate breakfast last weekend.','I did not eat lunch last weekend.'],
 [11,'Will you wake up early next weekend?','I will wake up early next weekend.','I will sleep late.']]){
   const v=data[n].bank.find(m=>m[2]===q);if(!v)continue;const m={question:q,answers:v[3]};
   assert.equal(elementary.judge(a,m),true,a);assert.notEqual(elementary.judge(b,m),true,b);
 }
});
test('all 27 stage routes, starter and expert full daily syllabus',async t=>{
 const server=createServer(handleRequest);server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>server.close());
 const get=path=>fetch('http://127.0.0.1:'+server.address().port+path,{redirect:'manual'});
 const home=await get('/'), html=await home.text();assert.match(html,/level<=27\?'/);
 for(const [,code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.ok(home.headers.get('content-security-policy').includes('sha256-'+createHash('sha256').update(code).digest('base64')));
 for(let n=1;n<=27;n++){
  const res=await get('/move/?level='+n);
  assert.equal(res.status,200,'stage '+n);
  const body=await res.text();
  assert.match(body,n===1?/starter-one\.js/:n<=3?/src="\/app\.js"/:n<=12?/elementary\.js/:n<=17?/intermediate\/course\.js/:/advanced\/app\.js/);
 }
 const starter=await(await get('/api/curriculum')).json();
 assert.equal(starter['3'].length,20);
 for(const d of starter['3'])assert.equal(d.missions.filter(m=>m.answerType==='name').length,3);
 for(let n=18;n<=27;n++){
 const response=await get('/advanced/course?level='+n);assert.equal(response.status,200);
 const course=await response.json();assert.deepEqual(course,lessonsFor(n));assert.equal(course.lessons.length,20);
 for(const lesson of course.lessons){const activities=buildTurns(n,lesson);assert.ok(activities.length>=5);assert.ok(activities.every(x=>x.task&&x.script&&!x.script.includes('undefined')));if(n===27){assert.equal(activities.filter(a=>a.task.includes('Korean statement into English')).length,2);assert.ok(lesson.enModel&&lesson.koModel)}}
 }
});
test('intermediate matcher tests full ordered slot filling, not prefix matching',()=>{
 const src=read('../starter-quiz/intermediate/course.js');
 const code=src.slice(src.indexOf('function normalized(s)'),src.indexOf('function acceptAnswer('));
 const match=runInNewContext(code+'\nmatchTemplate');
 for(const [answer,pattern,ok] of [['I prefer tea to coffee','I prefer ... to ...',true],['I prefer','I prefer ... to ...',false],['I prefer tea','I prefer ... to ...',false],['No I prefer','I prefer ...',false],['I enjoy reading books','I enjoy ...-ing',true],['I enjoy books','I enjoy ...-ing',false],['If I lost my phone I would call my friend','If I lost ..., I would ...',true],['If I lost','If I lost ..., I would ...',false]])assert.equal(match(answer,pattern),ok,answer);
});
