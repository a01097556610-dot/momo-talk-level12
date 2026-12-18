import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {lessonsFor, tutorInstructions} from '../advanced/course.mjs';
import {handleRequest} from '../starter-quiz/lesson.mjs';

test('Advanced guided course, all 100 sessions and stage boundaries',async t=>{
  const server=createServer(handleRequest);
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const get=path=>fetch('http://127.0.0.1:'+server.address().port+path,{redirect:'manual'});
  const js=readFileSync(new URL('../advanced/turns.js',import.meta.url),'utf8');
  const turns=runInNewContext(js+'\nbuildTurns');
  const seen=new Set();
  for(let level=18;level<=27;level++){
    const page=await (await get('/move/?level='+level+'&course=advanced')).text();
    assert.match(page,/src="\/advanced\/app.js"/);
    assert.doesNotMatch(page,/프리토킹|free-talk|starter-one|elementary|intermediate|레벨테스트/);
    const course=await (await get('/advanced/course?level='+level)).json();
    assert.deepEqual(course,lessonsFor(level));
    assert.equal(course.lessons.length,20);
    for(const [i,lesson] of course.lessons.entries()){
      assert.equal(lesson.day,i+1);
      assert.ok(tutorInstructions(level,i+1).includes(lesson.question));
      const activities=turns(level,lesson);
      assert.ok(activities.some(a=>a.task===lesson.question));
      assert.ok(activities.every(a=>a.task&&a.script&&!a.script.includes('undefined')));
      if(level===22){
        const count=lesson.passage.split(' ').length;
        assert.ok(lesson.headline&&count>=45&&count<=70);
      }
      seen.add(lesson.passage);
    }
  }
  assert.equal(seen.size,200);
  for(const route of ['/advanced/app.js','/advanced/turns.js','/advanced/style.css'])assert.equal((await get(route)).status,200);
  for(const n of [17,18.5,28,29]){
    assert.equal((await get('/advanced/course?level='+n)).status,400);
    assert.doesNotMatch(await (await get('/move/?level='+n)).text(),/advanced\/app.js/);
  }
  assert.match(await (await get('/free-talk/')).text(),/대화 시작/);
});
