import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { lessonTurn } from '../starter-quiz/intermediate/voice-data.mjs';
import { videoPracticeTurn, VIDEO_PRACTICE } from '../starter-quiz/intermediate/video-practice.mjs';
import { lessonsFor } from '../advanced/course.mjs';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const plain=x=>JSON.parse(JSON.stringify(x));
const starter1=JSON.parse(read('../starter-quiz/starter-one.json'));
const starter23=JSON.parse(read('../starter-quiz/starter-stages.json'));
const elementary=Object.fromEntries(Object.entries(JSON.parse(read('../starter-quiz/elementary.json'))).map(([level,{bank,days}])=>[level,days.map(([title,theme,turns],i)=>({day:i+1,title,theme,week:Math.floor(i/5)+1,missions:turns.map(([card,game])=>{const [visual,scene,question,answers]=bank[card];return {visual,scene,question,answers,game}})}))]));
const elems=new Map();
function context(level=1){
 const make=()=>({dataset:{elementary:String(level)},style:{},hidden:false,value:'',textContent:'',classList:{toggle(){},remove(){},add(){}},addEventListener(n,fn){this[n]=fn},removeAttribute(){},setAttribute(){},pause(){},querySelectorAll(){return []},replaceChildren(){}});
 const document={getElementById:id=>{if(!elems.has(id))elems.set(id,make());return elems.get(id)},querySelector:()=>make(),querySelectorAll:()=>[],referrer:'',body:make()};
 return vm.createContext({document,console,window:{addEventListener(){},scrollTo(){}},URLSearchParams,URL,location:{search:'',href:'https://test.example/move/'},history:{state:null,replaceState(){}},localStorage:{getItem(){return null}},setTimeout,clearTimeout,setInterval,clearInterval,Image:class{},fetch:()=>Promise.resolve({ok:true,json:()=>Promise.resolve({audio:''})})});
}
const starter=context(1);
const source1=read('../starter-quiz/starter-one.js').replace(/boot\(\);\s*$/,'globalThis.testOpening=(data,n)=>{days=data;return prepareCards(n)};');
vm.runInContext(source1,starter);
let count=0;
for(const [lev,data] of Object.entries({1:starter1,...elementary})){
 for(let d=1;d<=20;d++){
  const cards=plain(starter.testOpening(data,d));assert.equal(cards.length,d===1?1:3);assert.equal(cards[0].opening,'greeting');
  if(d>1)for(let i=0;i<2;i++)assert.equal(cards[i+1].question,data[d-2].missions[i].question);
  count++;
 }
}
const starterOther=context(1);
const source23=read('../starter-quiz/app.js').replace(/boot\(\);\s*$/,'globalThis.testOpening=(data,lev,n)=>{lessons=data;chosenCourse=lev;chosenDay=n;buildMissionQueue();return {openingCount,missionQueue}};');
vm.runInContext(source23,starterOther);
for(const level of [2,3])for(let d=1;d<=20;d++){
 const {openingCount,missionQueue}=plain(starterOther.testOpening(starter23,level,d));
 assert.equal(openingCount,d===1?1:3);assert.equal(missionQueue[0].opening,'greeting');
 if(d>1)for(let i=0;i<2;i++)assert.equal(missionQueue[i+1].question,starter23[level][d-2].missions[i].question);
 assert.equal(missionQueue[openingCount].question,starter23[level][d-1].missions[0].question);
 count++;
}
const backend=context();
const server=read('../starter-quiz/lesson.mjs');
const body=server.slice(server.indexOf('export function middleOpeningTurn('),server.indexOf('// Korean meanings for every displayed'));
Object.assign(backend,{lessonTurn,videoPracticeTurn});
vm.runInContext(body.replace('export function','function')+'\nglobalThis.opening=middleOpeningTurn;',backend);
const synth=context();
const script=read('../starter-quiz/intermediate/course.js').replace(/openCourse\(\);\s*\}\)\(\);\s*$/,'globalThis.testOpening=(level,day)=>{state.level=level;state.day=day;state.phase=0;return {opening:openingTasks(),phases:phases(),video:videoCourse(),api:apiSelection()}};globalThis.testMain=(level,day)=>{state.level=level;state.day=day;state.phase=1;state.task=0;return {tasks:tasks(),api:apiSelection()}};})();');
vm.runInContext(script,synth);
for(let level=13;level<=17;level++)for(let d=1;d<=20;d++){
 const f=plain(synth.testOpening(level,d));
 assert.equal(f.opening.length,d===1?1:3);assert.equal(f.api.opening,true);
 for(let i=0;i<f.opening.length;i++){
  const b=plain(backend.opening(level,d,0,i));assert.equal(f.opening[i].pattern,b.pattern);assert.equal(f.opening[i].korean,b.korean);
  if(b.mode==='substitute')assert.equal(f.opening[i].english,b.english);
 }
 assert.equal(backend.opening(level,d,0,f.opening.length),null);
 const main=plain(synth.testMain(level,d));assert.equal(main.api.opening,false);
 if(f.video){assert.equal(main.tasks.length,10);assert.equal(main.api.phase,0);assert.deepEqual(main.tasks,VIDEO_PRACTICE[d])}else assert.equal(main.tasks.length,5);
 count++;
}
for(const level of [16,17]){const f=plain(synth.testOpening(level,21));assert.equal(f.opening.length,3);assert.equal(f.video,true);assert.equal(plain(synth.testMain(level,21)).tasks.length,10);for(let i=0;i<3;i++)assert.equal(f.opening[i].pattern,backend.opening(level,21,0,i).pattern)}
const adv=context();
vm.runInContext(read('../advanced/turns.js')+'\nglobalThis.opening=buildOpeningTurns;globalThis.main=buildTurns;',adv);
for(let level=18;level<=27;level++){
 const data=lessonsFor(level).lessons;assert.equal(data.length,20);
 for(let d=1;d<=20;d++){
  const a=plain(adv.opening(level,data[d-1],data[d-2]));assert.equal(a.length,d===1?1:3);assert.equal(a[0].opening,'greeting');
  if(d>1)for(const t of a.slice(1))assert.equal(t.context.day,d-1);
  if(level===27&&d>1)assert.deepEqual(a.slice(1).map(x=>x.language),['ko','en']);
  assert.ok(adv.main(level,data[d-1]).length>0);count++;
 }
}
assert.equal(count,540);
console.log('PASS: 27 levels × 20 days = 540 separate opening sequences, including 27 review-free first days, plus 2 archived video lessons. Real previous lesson source verified. Video 10-question sets unchanged.');
