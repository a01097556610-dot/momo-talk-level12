import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {handleRequest} from '../starter-quiz/lesson.mjs';

test('Intermediate opens the archived course without replacing the other rooms', async t => {
  const server = createServer(handleRequest);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const get = path => fetch('http://127.0.0.1:' + server.address().port + path, {redirect:'manual'});
  const home = await get('/');
  const menu = await home.text();
  const policy = home.headers.get('content-security-policy');
  for (const [,code] of menu.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    assert.ok(policy.includes('sha256-' + createHash('sha256').update(code).digest('base64')));
  }
  assert.match(menu, /level>=1&&level<=22\?'\/move\/'/);
  for (let level = 13; level <= 17; level++) {
    const html = await (await get('/move/?source=momo-26course&level='+level+'&course=intermediate')).text();
    assert.match(html, /패턴영어 500/);
    assert.match(html, /src="\/intermediate\/course.js"/);
    assert.doesNotMatch(html, /free-talk|프리토킹|starter-one/);
  }
  assert.equal((await get('/intermediate/style.css')).status,200);
  const script = await (await get('/intermediate/course.js')).text();
  const lessons = JSON.parse(script.match(/const LESSONS = (\[[\s\S]*?\n\]);/)[1]);
  assert.equal(lessons.length,100);
  assert.equal(new Set(lessons.flatMap(day => day.patterns)).size,500);
  for (const [i,x] of lessons.entries()) {
    assert.deepEqual([x.n,x.stage,x.day,x.patterns.length],[i+1,13+Math.floor(i/20),i%20+1,5]);
  }
  // Topics and pattern order in the November 18 lesson screen.
  assert.equal(createHash('sha256').update(JSON.stringify(lessons)).digest('hex'),
    '931ae0d9d40bcaaa32710df0ecd530de7521ed16a7d555f472b2589b1af95d40');
  for (let level = 1; level <= 12; level++) {
    const response = await get('/move/?level=' + level);
    if (level === 4) assert.equal(response.headers.get('location'),'https://momo-6-8-test-20261122.onrender.com/');
    else assert.ok((await response.text()).includes(level === 1 ? 'starter-one.js' : level <= 3 ? '/app.js' : 'elementary.js'));
  }
  assert.match(await (await get('/free-talk/')).text(),/대화 시작/);
});

test('Preview extends the course route only once and keeps the separate room', () => {
  const transform = fileURLToPath(new URL('../starter-quiz/restore-menu.mjs',import.meta.url));
  const before = 'const e=new URL(level>=1&&level<=12?"https://momo-stt-gpt-lab.onrender.com/move/":"https://momo-private-voice-test-261112.onrender.com/move/");\n<a href="/free-talk/">프리토킹방</a>';
  const after = before.replace('level<=12?', 'level<=22?');
  for (const input of [before,after]) assert.equal(execFileSync(process.execPath,[transform],{input,encoding:'utf8'}),after);
});
