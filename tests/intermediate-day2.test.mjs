import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {VIDEO_PRACTICE,videoPracticeTurn,videoPracticePolarityOK,fixedVideoAnswer} from '../starter-quiz/intermediate/video-practice.mjs';
import {serveLessonVideo,lessonVideoRange} from '../starter-quiz/intermediate/video-stream.mjs';
const data=VIDEO_PRACTICE[2];
assert.equal(data.length,10);
assert.equal(VIDEO_PRACTICE[22][0].topic,'하루를 돌아보는 습관');
for(let i=0;i<10;i++){
 const t=videoPracticeTurn(13,2,0,i);
 assert.deepEqual(t,data[i]);assert.equal(t.topic,'입국 심사');assert.equal(t.mode,'substitute');assert.equal(t.examples.length,0);
 assert(t.mission.startsWith(i<5?'긍정문':'부정문'));
 assert(videoPracticePolarityOK(t,t.english));
 assert(fixedVideoAnswer(t,t.english).accepted);
 assert(fixedVideoAnswer(t,t.english.replace("I'm","I am")).accepted);
 const wrong=i<5?t.english.replace("I'm here","I'm not here"):t.english.replace("I'm not here","I'm here");
 assert(!videoPracticePolarityOK(t,wrong));
 assert(!videoPracticePolarityOK(t,"here"));
 assert(!videoPracticePolarityOK(t,i<5?"I'm here not for work":"I'm not here not for work"));
 assert(!t.korean.includes(t.english));
}
assert.equal(videoPracticeTurn(13,2,0,10),null);assert.equal(videoPracticeTurn(13,2,1,0),null);
assert.deepEqual(videoPracticeTurn(16,21,0,0),VIDEO_PRACTICE[22][0]);assert.deepEqual(videoPracticeTurn(17,21,0,0),VIDEO_PRACTICE[21][0]);assert.equal(videoPracticeTurn(15,21,0,0),null);
const course=readFileSync(new URL('../starter-quiz/intermediate/course.js',import.meta.url),'utf8');
const client=JSON.parse(course.match(/const VIDEO_PRACTICE=(\{.*?\});\n/)[1]);
assert.deepEqual(client,VIDEO_PRACTICE);
assert(course.includes("key===2?'?v=immigration-20261221'"));
assert(!course.includes('videoNext'));
assert(course.includes("$('lessonVideo').addEventListener('ended'"));
assert.match(course,/activeVideoSource=null;\s*goLesson\(\);/);
assert(course.includes("if(result.accepted&&!result.followup){state.answerReady=true;"));
assert(course.includes('momo500-completed-immigration-day2'));
const source=Buffer.concat(Array.from({length:6},(_,i)=>readFileSync(new URL('../starter-quiz/intermediate/media/immigration-day2-'+String(i).padStart(2,'0')+'.bin',import.meta.url))));
assert.equal(source.length,15151765);
assert.equal(createHash('sha256').update(source).digest('hex'),'d1b5a1fb04f280c69454fa81e8166e38d57e3b0610c0c41d9b1d119adeeee695');
const server=createServer((req,res)=>serveLessonVideo(req,res,2));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try{
 const url=`http://127.0.0.1:${server.address().port}/intermediate/video-day2.mp4`;
 let resp=await fetch(url,{method:'HEAD'});assert.equal(resp.status,200);assert.equal(+resp.headers.get('content-length'),source.length);assert.equal(resp.headers.get('content-type'),'video/mp4');
 for(const [start,end] of [[0,2047],[2949120-123,2949120+234],[source.length-8192,source.length-1]]){
  resp=await fetch(url,{headers:{Range:`bytes=${start}-${end}`}});assert.equal(resp.status,206);assert.deepEqual(Buffer.from(await resp.arrayBuffer()),source.subarray(start,end+1));
 }
 resp=await fetch(url,{headers:{Range:'bytes=-1024'}});assert.equal(resp.status,206);assert.deepEqual(Buffer.from(await resp.arrayBuffer()),source.subarray(-1024));
 resp=await fetch(url,{headers:{Range:`bytes=${source.length}-`}});assert.equal(resp.status,416);
 resp=await fetch(url);assert.equal(resp.status,200);const actual=Buffer.from(await resp.arrayBuffer());assert.equal(createHash('sha256').update(actual).digest('hex'),createHash('sha256').update(source).digest('hex'));
 console.log('PASS: ten questions, polarity, fixed responses, matching browser and server data, archive route, full MP4 SHA-256, cross-chunk range, suffix seek, 416 invalid range');
}finally{server.close()}
