import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Readable} from 'node:stream';
import {stageInfo, pendingLesson39, lesson39URL} from '../starter-quiz/curriculum39.mjs';
import {freeTalkProfile, freeTalkURL, freeTalkReturnURL, addStageFreeTalkLink, stageInterviewInstructions} from '../starter-quiz/free-talk-curriculum.mjs';
import {renderFreeTalkRoom, freeTalkSessionConfig, handleFreeTalk, addFreeTalkLink} from '../starter-quiz/free-talk.mjs';

const files = [
 '../starter-quiz/starter-v2.html','../starter-quiz/elementary.html',
 '../starter-quiz/intermediate/index.html','../advanced/index.html',
 '../starter-quiz/intermediate/middle-stage06-day01.html'
].map(name => fs.readFileSync(new URL(name, import.meta.url),'utf8'));
const unique = new Set();
for (let stage=1;stage<=39;stage++) {
 const info = stageInfo(stage), profile=freeTalkProfile(stage);
 assert.equal(profile.stage, stage);
 assert.equal(profile.local, info.local);
 assert.equal(profile.label, info.label);
 assert.ok(profile.topic && profile.scope && profile.target && profile.support);
 unique.add(profile.topic);
 const params = new URLSearchParams('day=7&pilot=1');
 const href=freeTalkURL(stage,params);
 const url=new URL(href,'https://local.invalid');
 assert.equal(url.pathname,'/free-talk/');
 assert.equal(url.searchParams.get('stage'),String(stage));
 assert.equal(url.searchParams.get('day'),'7');
 assert.equal(freeTalkReturnURL(stage,params),lesson39URL(stage,params));
 const prompt = stageInterviewInstructions(profile);
 assert.ok(prompt.includes(profile.topic) && prompt.includes(profile.label));
 assert.match(prompt,/후속 질문/);
 assert.match(prompt,/불이익 없이/);
 assert.match(prompt,/오답으로 처리하지 않습니다/);
 if(stage<=3) assert.match(prompt,/영어 단어·문장·인사·발음 금지/);
 if(stage===1||stage===2) assert.match(prompt,/Yes.*No/);
 if(stage===3) assert.match(prompt,/동물 이름/);
 if(stage===39) assert.match(prompt,/60분/);
 const template=info.legacy===null?(stage===18?files[4]:pendingLesson39(info,'7')):info.slug==='starter'?files[0]:info.slug==='elementary'?files[1]:info.slug==='intermediate'?files[2]:files[3];
 const lesson=addStageFreeTalkLink(template,stage,params);
 assert.ok(lesson.includes(href.replaceAll('&','&amp;')));
 assert.ok(lesson.includes(profile.label + ' 자기표현 프리토킹'));
 assert.ok(lesson.includes('프리토킹'));
 if(info.legacy===null&&stage!==18) assert.match(lesson,/아직 연결되지 않았습니다/);
 const room=renderFreeTalkRoom(profile,params);
 assert.ok(room.includes('data-stage="'+stage+'"'));
 assert.ok(room.includes(profile.label+' 프리토킹'));
 assert.ok(room.includes(profile.topic));
 assert.ok(room.includes('data-language="'+(stage<=3?'ko':'mixed')+'"'));
 assert.ok(room.includes('data-instructions="당신은'));
 assert.ok(room.includes(lesson39URL(stage,params).replaceAll('&','&amp;')));
 assert.match(room,/말하기 어려운 내용은 건너뛰어도/);
 const cfg=freeTalkSessionConfig(profile,'test-model');
 assert.equal(cfg.model,'test-model');
 assert.equal(cfg.audio.input.turn_detection.create_response,false);
 assert.equal(cfg.audio.input.turn_detection.interrupt_response,false);
 assert.equal(cfg.audio.output.voice,'cedar');
 assert.ok(cfg.instructions.includes(prompt));
}
assert.equal(unique.size,39);
for (const bad of [0,40,'abc','03','3.5',null]) assert.equal(freeTalkProfile(bad),null);
assert.match(renderFreeTalkRoom(null,new URLSearchParams()), /<section id="interview" hidden>/);
assert.match(freeTalkSessionConfig(null,'test').instructions,/예외 없이 한국어만/);
assert.match(addFreeTalkLink('<p class="smallnote">'),/action="\/free-talk\/"/);
assert.equal(freeTalkSessionConfig(null,'test').audio.input.turn_detection.silence_duration_ms,800);
assert.equal(freeTalkSessionConfig(freeTalkProfile(39),'test').audio.input.turn_detection.silence_duration_ms,1800);

const response = () => ({writeHead(code,headers){this.code=code;this.headers=headers},end(body){this.body=body}});
const opts={sameOrigin:()=>true,apiKey:'test-only',model:'test-model'};
let captured=[];
const originalFetch=globalThis.fetch;
try {
 globalThis.fetch=async(url,init)=>{
  assert.equal(url,'https://api.openai.com/v1/realtime/calls');
  captured.push(JSON.parse(init.body.get('session')));
  return {ok:true,text:async()=>'fake-sdp-answer'};
 };
 for (const stage of [null,1,3,4,13,22,31,39]) {
  const req=Readable.from([Buffer.from('v=0\r\n')]);
  Object.assign(req,{url:'/api/free-talk-call'+(stage?'?stage='+stage:''),method:'POST',headers:{'content-type':'application/sdp'},socket:{remoteAddress:'test-'+stage}});
  const res=response();
  assert.equal(await handleFreeTalk(req,res,'/api/free-talk-call',opts),true);
  assert.equal(res.code,200);
  assert.equal(res.body,'fake-sdp-answer');
  assert.ok(captured.at(-1).instructions.includes(stage?freeTalkProfile(stage).label:'예외 없이 한국어만'));
 }
 for(const bad of ['0','40','4.5','1&stage=2','abc']){
  const req={method:'POST',url:'/api/free-talk-call?stage='+bad};
  const res=response(),count=captured.length;
  assert.equal(await handleFreeTalk(req,res,'/api/free-talk-call',opts),true);
  assert.equal(res.code,400);
  assert.equal(captured.length,count);
 }
 const blocked=response();
 assert.equal(await handleFreeTalk({method:'POST',url:'/api/free-talk-call?stage=4'},blocked,'/api/free-talk-call',{...opts,sameOrigin:()=>false}),true);
 assert.equal(blocked.code,403);
 for(const stage of [1,18,39]){
  const res=response();
  assert.equal(await handleFreeTalk({method:'GET',url:'/free-talk/?stage='+stage+'&day=1'},res,'/free-talk/',opts),true);
  assert.equal(res.code,200);
  assert.match(res.body,new RegExp('data-stage="'+stage+'"'));
  assert.ok(res.headers['Content-Security-Policy']);
 }
 const js=response();
 await handleFreeTalk({method:'GET',url:'/free-talk/room.js'},js,'/free-talk/room.js',opts);
 assert.doesNotThrow(()=>new Function(js.body));
 assert.match(js.body,/data|dataset/);
 assert.match(js.body,/const validTranscript/);
 assert.match(js.body,/interviewInstructions \+ '\\n'/);
} finally {globalThis.fetch=originalFetch;}
const server=fs.readFileSync(new URL('../starter-quiz/lesson.mjs',import.meta.url),'utf8');
assert.match(server,/addStageFreeTalkLink\(page,info.stage,params\)/);
assert.equal((server.match(/'text\/html; charset=utf-8',\{info,params\}/g)||[]).length,4);
console.log('PASS: 39 stage profiles and lesson links, round-trip routing, Korean-only original and starter rooms, staged session instructions, invalid stage and mocked Realtime call, JS syntax.');
