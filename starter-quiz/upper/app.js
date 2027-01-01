'use strict';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const stage=Number(query.get('stage')),isTest=location.pathname.startsWith('/leveltest'),mode=isTest?'test':'lesson';
let data,items,index=0,part='main',recorder,stream,recordTimer,chunks=[],busy=false,scored=false,scores=[];
const key='momo-upper39-v1:'+stage+':'+mode;
const url=(path,params)=>path+'?'+new URLSearchParams(params);
const lessonURL=day=>url('/lesson/',{stage,day,source:'momo-39course',course:stage<31?'advanced':'native-fluency'});
const testURL=url('/leveltest/',{stage});
function safeGet(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
function save(record){try{localStorage.setItem(key,JSON.stringify({...safeGet(),...record}));return true}catch{return false}}
function setBusy(v){busy=v;['mic','submit','listenModel','listenQuestion','prev','next','day','challenge','advance'].forEach(k=>$(k).disabled=v);}
function current(){return items[index]}
function resetAudio(){const a=$('audio');a.pause();if(a.src.startsWith('blob:'))URL.revokeObjectURL(a.src);a.removeAttribute('src');a.hidden=true;}
function show(){
 resetAudio();scored=false;part='main';$('answer').value='';$('feedback').textContent='';$('challenge').hidden=true;$('advance').hidden=true;
 $('position').textContent=(index+1)+' / '+items.length;
 const x=current();$('topic').textContent=isTest?'영어 말하기 평가':x.title;
 $('study').hidden=isTest;$('nav').hidden=isTest;
 if(!isTest){$('day').value=index;$('model').textContent=x.model;$('structure').textContent='핵심 표현: '+x.structure;$('question').textContent=x.task;$('prev').disabled=index===0;$('next').disabled=index===items.length-1;}
 else{$('question').textContent=x.question;$('listenQuestion').textContent='시다 영어 질문 듣기';}
}
function enter(){ $('greeting').pause();$('welcome').hidden=true;$('work').hidden=false;show();}
async function init(){
 try{const r=await fetch(url('/api/upper/stage',{stage,mode}));if(!r.ok)throw Error();data=await r.json();items=isTest?data.questions:data.lessons;
 $('level').textContent=(data.course==='advanced'?'고급 ':'최고급 ')+data.local+'단계';$('title').textContent=data.title;$('meta').textContent=isTest?items.length+'문항 · 음성 또는 입력 응답 · 모모톡 자체 평가':items.length+'회차 · '+data.target+' 목표 · 사고력·응용력';
 $('test').href=testURL;$('test').hidden=isTest;$('lesson').href=lessonURL(1);$('lesson').hidden=!isTest;$('retake').href=testURL;
 if(isTest){enter();return}
 let day=Number(query.get('day')||safeGet().day||1);index=Math.max(0,Math.min(items.length-1,day-1));
 items.forEach((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=x.day+'회차 · '+x.title;$('day').appendChild(o)});
 $('greeting').src=stage<31?'/advanced-welcome.mp4':'/expert-welcome.mp4';$('welcome').hidden=false;$('greeting').play().catch(()=>{});$('start').onclick=enter;$('greeting').onended=enter;
 }catch{$('title').textContent='교재를 불러오지 못했습니다.';$('meta').textContent='연결 상태를 확인한 뒤 새로고침해 주세요.';}
}
function move(n){if(busy||isTest||n<0||n>=items.length)return;index=n;save({day:index+1});history.replaceState(null,'',lessonURL(index+1));show()}
$('prev').onclick=()=>move(index-1);$('next').onclick=()=>move(index+1);$('day').onchange=()=>move(+$('day').value);
async function speak(kind){
 if(busy)return;setBusy(true);$('feedback').textContent='시다 음성을 준비하는 중…';
 try{const r=await fetch('/api/upper/voice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage,mode,id:current().id,kind})});if(!r.ok)throw Error();resetAudio();$('audio').src=URL.createObjectURL(await r.blob());$('audio').hidden=false;await $('audio').play();$('feedback').textContent='';}catch{$('feedback').textContent='시다 음성 재생이 실패했습니다. 다시 시도하세요.'}finally{setBusy(false)}
}
$('listenModel').onclick=()=>speak('model');$('listenQuestion').onclick=()=>speak(isTest?'question':part==='challenge'?'challenge':'task');
function stopTracks(){clearTimeout(recordTimer);stream?.getTracks().forEach(t=>t.stop());stream=null}
$('mic').onclick=async()=>{
 if(recorder?.state==='recording'){recorder.stop();return}
 if(busy)return;resetAudio();try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=async()=>{stopTracks();$('mic').textContent='마이크 시작';setBusy(true);try{const b=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});const r=await fetch('/api/intermediate/transcribe',{method:'POST',headers:{'Content-Type':b.type},body:b});const j=await r.json();if(!r.ok||!j.text)throw Error();$('answer').value=j.text;$('feedback').textContent='인식된 답변을 확인하고 평가를 누르세요.'}catch{$('feedback').textContent='음성을 인식하지 못했습니다. 다시 녹음하거나 입력하세요.'}finally{setBusy(false)}};
 recorder.onerror=()=>{stopTracks();setBusy(false);$('feedback').textContent='녹음 실패. 다시 시도하세요.'};
 recorder.start();setBusy(true);$('mic').disabled=false;$('mic').textContent='녹음 마치기';$('feedback').textContent='녹음 중 · 최대 90초';recordTimer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},90000)
 }catch{stopTracks();setBusy(false);$('feedback').textContent='마이크 권한을 확인하세요. 입력 답변도 가능합니다.'}
};
$('submit').onclick=async()=>{
 if(busy||scored)return;resetAudio();const answer=$('answer').value.trim();if(!answer||answer.length>3500){$('feedback').textContent='영어 답변을 1~3500자 이내로 입력하세요.';return}
 setBusy(true);$('feedback').textContent='답변을 검토하고 있습니다…';
 try{const r=await fetch('/api/upper/grade',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage,mode,id:current().id,part,answer})});const j=await r.json();if(!r.ok||typeof j.accepted!=='boolean')throw Error(j.error||'평가 실패');
 if(isTest){scores.push(j.accepted?1:0);scored=true;$('feedback').textContent='답변이 평가되었습니다.';$('advance').hidden=false;$('advance').textContent=index===items.length-1?'결과 보기':'다음 문제';}
 else{$('feedback').textContent=(j.accepted?'과제 충족 · ':'다시 연습 · ')+j.feedback;if(j.accepted){scored=true;if(part==='main')$('challenge').hidden=false;else{const old=safeGet().completed||{};const saved=save({day:index+1,completed:{...old,[current().id]:true}});$('feedback').textContent+=saved?' · 본 회차 학습 완료 저장':' · 학습 완료, 기록 저장 실패';}}}
 }catch(e){$('feedback').textContent='평가를 완료하지 못했습니다. '+e.message+' · 점수나 기록은 변경하지 않았습니다.'}finally{setBusy(false)}
};
$('challenge').onclick=()=>{if(busy)return;part='challenge';scored=false;$('challenge').hidden=true;$('answer').value='';$('feedback').textContent='';$('question').textContent=current().task+' '+current().challenge};
$('advance').onclick=()=>{if(busy||!scored)return;if(index+1<items.length){index++;show();return}const total=scores.reduce((a,b)=>a+b,0),saved=save({last:{total,questions:items.length,time:Date.now()}});$('work').hidden=true;$('result').hidden=false;$('score').textContent=total+' / '+items.length+' · '+(total>=data.passTarget?'자체 통과 목표 충족':'추가 연습 권장')+(saved?'':' · 기록 저장 실패')};
window.addEventListener('pagehide',stopTracks);init();
