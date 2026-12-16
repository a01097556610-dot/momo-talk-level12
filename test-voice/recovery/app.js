import {grade,save,tally} from './grade.js';
const $=id=>document.getElementById(id);
const text=(id,v)=>$(id).textContent=v;
const btn=(id,v)=>$(id).querySelector('span').textContent=v;
const icon=(id,k)=>$(id).querySelector('use').setAttribute('href','#'+k);
const num=Number(location.pathname.match(/momo-level(\d+)(?:\.html)?$/)?.[1]||new URLSearchParams(location.search).get('level')||1);
const path=n=>'./momo-level'+n+'.html?v=sida-20261216-v2';
const assets=new URL('./',import.meta.url);
const voiceAliases={'intro11.mp3':'level11_originalvoice_no_welcome_20261118_v26.mp3','level12_try.mp3':'try.mp3'};
const media=f=>new URL((f.endsWith('.mp3')?'voices/':'images/')+(voiceAliases[f]||f),assets).href;
const API='https://momo-talk-ai-stt-api.onrender.com';
const opts={rate:1,auto:true,advanceAuto:true,cheer:true};
try{Object.assign(opts,JSON.parse(localStorage.getItem('momo-test-r1')||'{}'))}catch{}
function persist(){try{localStorage.setItem('momo-test-r1',JSON.stringify(opts))}catch{}}
const player=new Audio();
player.preload='auto';
let bank,stage,n,index=0,entries=[],serial=0,mode='idle',timer,deadline,delay,cleanup,finishRecording,preload,started=false;
const cur=()=>stage.questions[index];
const service=()=>n>=8&&n<=10;
const answerTime=()=>n<=11?15:n<=17?20:n<=22?30:n<=26?60:90;
function status(message,state='idle'){
 text('message',message);$('feedback').dataset.state=state;
}
function controls(state){
 mode=state;
 const recording=state==='record',waiting=state==='wait';
 $('speak').disabled=waiting;
 $('speak').classList.toggle('record',recording);
 icon('speak',recording?'close':'mic');
 btn('speak',recording?'답변 완료':waiting?'인식 중…':entries[index]?'다시 말하기':'말하기');
 $('listen').disabled=recording||waiting;
 btn('listen',state==='guide'?'질문 듣기':state==='sound'?'듣기 정지':started?'다시 듣기':'질문 듣기');
 $('prev').disabled=index===0;
 btn('next',entries[index]?.ok?(index+1===stage.questions.length?'결과 보기':'다음 문제'):entries[index]?(index+1===stage.questions.length?'결과 보기':'다음 문제'):'건너뛰기');
}
function stop(){
 serial++;
 clearInterval(timer);clearTimeout(deadline);clearTimeout(delay);
 $('pause').hidden=true;
 const close=cleanup;cleanup=null;finishRecording=null;close?.();
 player.pause();player.onplaying=player.onended=player.onerror=null;
 controls('idle');
}
function play(files,after,fail,rate=1){
 const id=serial;let pos=0,done=false;
 const end=fn=>{if(id!==serial||done)return;done=true;player.onplaying=player.onended=player.onerror=null;clearTimeout(deadline);fn()};
 function step(){
  if(id!==serial||done)return;
  if(pos===files.length){end(after);return}
  const seq=++pos;
  const say=files[seq-1];
  player.onplaying=()=>{
    if(id!==serial||seq!==pos)return;
    if(mode==='guide')status(say==='welcome_soft_v1.mp3'?'시다 선생님의 인사':'시다 선생님의 안내','sound');
    if(mode==='sound')status('시다 선생님의 질문','sound');
  };
  player.onended=()=>{if(pos===seq)step()};
  player.onerror=()=>{if(pos===seq)end(fail)};
  clearTimeout(deadline);
  deadline=setTimeout(()=>{if(id===serial&&pos===seq){player.pause();end(fail)}},55000);
  player.src=media(files[seq-1]);player.defaultPlaybackRate=rate;player.playbackRate=rate;
  player.play().catch(()=>{if(pos===seq)end(fail)});
 }
 step();
}
function ready(){
 controls('idle');
 if(entries[index]?.ok)status('정답이 기록됐어요. 다음 문제로 이동하세요.','ok');
 else status(cur().korean?'말하기를 누르고 한국어로 통역해 주세요.':'말하기를 누르고 영어로 답해 주세요.');
}
function ask(guide=false){
 stop();started=true;
 const q=cur();
 controls(guide?'guide':'sound');
 status(guide?'시다 선생님의 안내를 듣고 있어요.':'시다 선생님의 질문을 듣고 있어요.','sound');
 const fail=()=>{controls('idle');status('소리가 멈췄어요. 다시 듣기를 눌러 주세요.','retry')};
 if(guide)play(stage.intro,()=>ask(),()=>{controls('idle');status('안내를 재생하지 못했어요. 설정에서 응시 방법 듣기를 눌러 주세요.','retry')},opts.rate);
 else play([q.audio],ready,fail,opts.rate);
}
function clock(h){
 let s='<svg class="clock" viewBox="0 0 200 200" role="img" aria-label="아날로그시계"><circle cx="100" cy="100" r="94"/>';
 for(let k=1;k<=12;k++){
  const a=Math.PI*k/6;
  s+='<text text-anchor="middle" x="'+(100+Math.sin(a)*75)+'" y="'+(105-Math.cos(a)*75)+'">'+k+'</text>';
 }
 return s+'<path d="M100 100V42"/><path style="stroke:#3457da;stroke-width:7" d="M100 100V60" transform="rotate('+(h*30)+' 100 100)"/><circle cx="100" cy="100" r="4"/></svg>';
}
function visual(q){
 const box=$('visual');
 box.hidden=n>10;box.replaceChildren();box.className='';box.style.backgroundColor='';
 if(box.hidden)return;
 if(q.img){
  const im=new Image();im.src=media(q.img);im.alt=n===9?'신체 부위 사진':'동물 사진';
  im.onerror=()=>{if(im.isConnected)box.textContent='사진을 불러오지 못했습니다.'};
  if(n<=3)box.className='photo';
  box.append(im);
 }else if(n===4){
  if(q.type==='time')box.innerHTML=clock(parseInt(q.label));
  else box.innerHTML='<b class="digit">'+q.label+'</b>';
 }else if(n===5){
  if(index<5)box.innerHTML='<b class="date">'+q.key.toUpperCase()+'</b><strong>'+q.label+'</strong>';
  else box.textContent=['☀️','🌧️','☁️','🌨️','💨'][index-5];
 }else if(n===6){
  box.textContent=['👩','👨','👧','👦','👵','👴','👩','👩','👨','🧑'][index];
  const t=document.createElement('strong');t.textContent=q.label;box.append(t);
 }else if(n===7){
  box.style.backgroundColor=['#db303a','#1962dc','#179651','#ffda27','#111419','#fff','#ff8225','#8b44c6','#ff8bbc','#905131'][index];
  box.setAttribute('role','img');box.setAttribute('aria-label','색깔 카드');box.style.borderBottom='1px solid #e0e7f5';
 }else box.textContent=q.icon;
}
function progress(){
 const dots=stage.questions.map((q,i)=>{
  let dot=document.createElement('i');
  dot.className=entries[i]?.ok?'ok':i===index?'current':entries[i]?'miss':'';
  return dot;
 });
 $('bar').replaceChildren(...dots);
}
function render(at,autoplay=true){
 stop();index=at;started=autoplay;
 $('result').hidden=true;$('quiz').hidden=false;
 const q=cur();
 $('count').innerHTML='<strong>'+(index+1)+'</strong> / '+stage.questions.length;
 progress();visual(q);text('question',q.q);
 $('question').lang=/[가-힣]/.test(q.q)?'ko':'en';
 $('question').className=q.q.length>200?'xl':q.q.length>88?'long':q.q.length>38?'mid':'';
 const prompts=['','사진을 보고 Yes 또는 No로 답하세요.','Yes 또는 No로 시작해 세 단어로 답하세요.','동물 이름을 영어로 말해 보세요.',q.type==='time'?'시계가 가리키는 시각을 말해 보세요.':'숫자를 영어로 말해 보세요.',q.type==='weekday'?'요일을 영어로 말해 보세요.':'날씨를 영어로 말해 보세요.','가족 호칭을 영어로 말해 보세요.','색깔을 영어로 말해 보세요.'];
 const hint=prompts[n]||(n===9?'사진에 나온 신체 부위를 영어로 말해 보세요.':q.ko);
 $('help').hidden=!hint;text('help',hint||'');
 $('kind').hidden=n<=10;
 text('kind',n===27?(q.korean?'한국어로 통역':'영어로 통역'):q.read?'안내 뒤의 문장만 따라 읽기':n>=23&&n<=24&&index===4?'1분 발표 · 55단어 이상':n<=12?q.label:'영어로 답하기');
 controls('idle');window.scrollTo(0,0);
 if(autoplay)ask();
 else status(entries[index]?.ok?'정답이 기록됐어요.':'질문을 듣고 말하기를 눌러 주세요.');
 const upcoming=stage.questions[index+1];
 preload=new Audio(media(upcoming?.audio||q.audio));preload.preload='auto';
 if(upcoming?.img){const img=new Image();img.src=media(upcoming.img)}
}
function move(){
 if(!entries[index])save(entries,index,'',{ok:false,code:'skip'});
 if(index===stage.questions.length-1)finish();else render(index+1);
}
function mark(raw,typed=false){
 if(!raw.trim()){problem('잘 못 들었어요. 다시 말해 주세요.');return}
 stop();started=true;
 const r=grade(stage,index,raw,entries);
 save(entries,index,raw,r);entries[index].typed=typed;
 progress();controls('idle');status(r.text,r.ok?'ok':'retry');
 const id=serial;
 const after=()=>{
  if(id!==serial||!r.ok||!opts.auto)return;
  let secs=5;
  $('pause').hidden=false;
  const line=()=>status('정답이에요! '+secs+'초 뒤 '+(index+1===stage.questions.length?'결과 보기':'다음 문제'),'ok');
  line();
  timer=setInterval(()=>{if(id!==serial)return;if(--secs<=0)move();else line()},1000);
 };
 if(opts.cheer&&n!==11){
  play([r.ok?bank.praise[index%bank.praise.length]:bank.retry],after,after);
 }else after();
}
function problem(msg){
 stop();status(msg,'retry');
}
function timerFor(seconds,done){
 let remaining=seconds;
 const show=()=>status('듣고 있어요 · '+remaining+'초 남음','record');
 show();
 timer=setInterval(()=>{if(--remaining<=0){clearInterval(timer);done()}else show()},1000);
}
function speech(){
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Rec){problem('Chrome에서 열거나 직접 입력을 이용해 주세요.');return}
 const rec=new Rec(),id=serial;
 const long=n>=12;
 let said='',interim='',ending=false;
 rec.lang=cur().korean?'ko-KR':'en-US';rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=long;
 cleanup=()=>{rec.onend=rec.onstart=rec.onresult=rec.onerror=null;try{rec.abort()}catch{}};
 const accept=()=>{if(id===serial)mark([said,interim].join(' ').trim())};
 finishRecording=()=>{
  if(id!==serial||ending)return;
  ending=true;clearInterval(timer);clearTimeout(deadline);
  controls('wait');status('답변을 확인하고 있어요.');
  deadline=setTimeout(accept,2400);
  try{rec.stop()}catch{accept()}
 };
 rec.onstart=()=>{
  if(id!==serial||ending)return;
  clearTimeout(deadline);controls('record');timerFor(answerTime(),finishRecording);
 };
 rec.onresult=e=>{
  if(id!==serial)return;
  clearTimeout(delay);let parts=[],temp=[];
  for(const result of Array.from(e.results)){
   const s=result[0]?.transcript?.trim();if(s)(result.isFinal?parts:temp).push(s);
  }
  said=parts.join(' ');interim=temp.join(' ');
  if(!long&&said)accept();
  else if(long&&said&&!ending){
   clearTimeout(delay);
   if(n<23&&!interim)delay=setTimeout(()=>finishRecording?.(),2600);
  }
 };
 rec.onend=accept;
 rec.onerror=e=>{
  if(id!==serial)return;
  if(said&&e.error==='no-speech'){accept();return}
  problem(e.error==='not-allowed'||e.error==='service-not-allowed'?'마이크 권한을 허용하거나 직접 입력해 주세요.':e.error==='network'?'음성 연결이 끊겼어요. 다시 시도하거나 직접 입력해 주세요.':'잘 못 들었어요. 다시 말해 주세요.');
 };
 try{rec.start()}catch{problem('마이크를 켜지 못했어요. 직접 입력도 가능합니다.')}
}
async function record(){
 const id=serial;
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){speech();return}
 let stream,rec;const controller=new AbortController();
 const free=()=>stream?.getTracks().forEach(t=>t.stop());
 cleanup=()=>{
  controller.abort();
  if(rec){rec.onstop=rec.onerror=rec.ondataavailable=null;if(rec.state==='recording')rec.stop()}
  free();
 };
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(id!==serial){free();return}
  clearTimeout(deadline);
  const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
  rec=new MediaRecorder(stream,mime?{mimeType:mime}:{});
  const type=(rec.mimeType||mime||'audio/webm').split(';')[0],chunks=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onerror=()=>{if(id===serial)problem('녹음에 실패했어요. 다시 시도해 주세요.')};
  rec.onstop=async()=>{
   free();clearInterval(timer);
   if(id!==serial)return;
   controls('wait');status('녹음한 답변을 확인하고 있어요.');
   const body=new Blob(chunks,{type});
   if(body.size<700){problem('잘 못 들었어요. 다시 말해 주세요.');return}
   deadline=setTimeout(()=>{if(id===serial)problem('음성 연결이 지연됩니다. 직접 입력도 가능합니다.')},35000);
   try{
    let res=await fetch(API+'/transcribe',{method:'POST',headers:{'Content-Type':type},body,signal:controller.signal});
    if(!res.ok)throw Error();
    const data=await res.json();if(id===serial)mark(String(data.text||''));
   }catch{if(id===serial)problem('음성 인식에 실패했어요. 다시 시도하거나 직접 입력해 주세요.')}
  };
  rec.start(250);
  controls('record');
  finishRecording=()=>{if(rec.state==='recording'){clearInterval(timer);rec.stop();controls('wait')}};
  timerFor(6,finishRecording);
 }catch{if(id===serial)problem('마이크 권한을 확인하거나 직접 입력해 주세요.')}
}
function start(){
 if(mode==='record'){finishRecording?.();return}
 stop();started=true;controls('wait');status('마이크를 켜고 있어요.');
 const id=serial;
 deadline=setTimeout(()=>{if(serial===id)problem('마이크를 확인하거나 직접 입력해 주세요.')},18000);
 if(service())record();else speech();
}
function finish(){
 stop();$('quiz').hidden=true;$('result').hidden=false;window.scrollTo(0,0);
 const {count,pass,review}=tally(stage,entries);
 const typed=entries.filter(x=>x?.typed).length;
 text('which',stage.course+' '+n+'단계 · '+stage.name);
 text('decision',pass?(n===27?'최종 단계 합격!':'합격했어요!'):'한 번 더 도전해 보세요');
 text('score',count+' / '+stage.questions.length);
 text('details','합격 기준 '+stage.limit+'문항 · '+(review?'확인 필요 '+review+'문항 · ':'')+(typed?'직접 입력 '+typed+'문항 포함':'말하기 시험')+'\n문항 번호를 누르면 다시 풀 수 있어요.');
 document.querySelector('.medal').textContent=pass?'✓':'↻';
 $('history').replaceChildren(...stage.questions.map((q,i)=>{
  const b=document.createElement('button');b.textContent=i+1;b.className=entries[i]?.ok?'ok':'miss';
  b.setAttribute('aria-label',(i+1)+'번 '+(entries[i]?.ok?'정답':entries[i]?.code==='review'?'확인 필요':'미통과'));
  b.onclick=()=>render(i);return b;
 }));
 const next=pass&&n<27;
 $('advance').hidden=!next;text('advance',(n+1)+'단계 시작');
 $('again').className=next?'':'primary';
 const go=()=>{if(next){stop();location.assign(path(n+1))}};
 $('advance').onclick=go;
 text('resume','');
 if(pass)play([bank.fanfare],()=>{},()=>{});
 if(next&&opts.advanceAuto){
  let seconds=12;const pause=document.createElement('button');$('resume').append(pause);
  pause.onclick=()=>{clearInterval(timer);text('resume','자동 이동을 멈췄어요.')};
  const line=()=>pause.textContent=seconds+'초 뒤 다음 단계 · 멈춤';
  line();timer=setInterval(()=>{if(--seconds<=0){clearInterval(timer);go()}else line()},1000);
 }
}
function modal(el){
 stop();if(!$('quiz').hidden)ready();else text('resume','');
 el.showModal();
}
function setup(){
 text('course',stage.course+' '+n+'단계');text('title',stage.name);
 document.title=n+'단계 '+stage.name+' | 모모 TALK 레벨테스트';
 text('guideText',stage.questions.length+'문항 중 '+stage.limit+'문항 이상 맞히면 합격입니다. 답변을 바꾸면 마지막 판정만 반영됩니다. 확인이 필요한 답변은 점수에 포함되지 않습니다.');
 for(const name of new Set(bank.stages.map(s=>s.course))){
  const h=document.createElement('h3');h.textContent=name;
  const grid=document.createElement('div');grid.className='grid';
  for(const s of bank.stages.filter(s=>s.course===name)){
   const a=document.createElement('a');a.href=path(s.id);a.textContent=s.id;a.title=s.name;
   a.setAttribute('aria-label',s.id+'단계 '+s.name);
   if(s.id===n){a.setAttribute('aria-current','step');a.onclick=e=>{e.preventDefault();$('chooser').close()}}
   grid.append(a);
  }
  $('levels').append(h,grid);
 }
 for(const rate of [.85,1,1.08,1.2]){
  const b=document.createElement('button');b.textContent=rate+'×';b.setAttribute('aria-pressed',opts.rate===rate);
  b.onclick=()=>{opts.rate=rate;persist();for(const el of $('rates').children)el.setAttribute('aria-pressed',el===b)};
  $('rates').append(b);
 }
 for(const k of ['auto','advanceAuto','cheer']){
  $(k).checked=opts[k];$(k).onchange=()=>{opts[k]=$(k).checked;persist()};
 }
 document.querySelectorAll('.exit').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 $('prefs').onclick=()=>modal($('options'));
 $('pick').onclick=$('choose').onclick=()=>modal($('chooser'));
 $('guide').onclick=()=>{$('options').close();if(!$('quiz').hidden)ask(true);else play(stage.intro,()=>{},()=>{},opts.rate)};
 $('listen').onclick=()=>{if(mode==='sound'){stop();ready()}else ask()};
 $('speak').onclick=start;
 $('prev').onclick=()=>{if(index>0)render(index-1)};
 $('next').onclick=move;
 $('again').onclick=()=>{entries=[];render(0)};
 $('pause').onclick=()=>{stop();ready()};
 $('type').onclick=()=>{
  const q=cur();$('answer').value='';$('prompt').lang=$('question').lang;$('answer').placeholder=q.korean?'한국어로 통역해 주세요.':'영어로 답해 주세요.';
  text('prompt',q.q);modal($('entry'));$('answer').focus();
 };
 $('form').onsubmit=e=>{e.preventDefault();let s=$('answer').value.trim();if(s){$('answer').value='';$('entry').close();mark(s,true)}};
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stop();if(!$('quiz').hidden)ready();else text('resume','자동 이동을 멈췄어요.')}
 });
 window.addEventListener('pagehide',stop);
 if(service())fetch(API+'/health',{cache:'no-store'}).catch(()=>{});
 $('loading').hidden=true;
 render(0,false);
 const welcome=$('welcomeScreen');
 if(n>1){
   text('introStage',stage.course+' '+n+'단계 · '+stage.name);
   text('introHelp',(n<4||n===9?'📸 ':'🔊 ')+($('help').textContent||'영어 질문을 끝까지 들어 주세요.'));
   if(n===27){
     text('introHelp','🔊 질문을 끝까지 들어 주세요.');
     text('introLanguage','지시한 언어로 통역하세요.');
   }
 }
 text('introCount','이번 단계는 '+stage.questions.length+'문항이며, '+stage.limit+'문항 이상 맞히면 합격입니다.');
 $('welcomeBegin').onclick=()=>{welcome.close();ask(true)};
 $('introChange').onclick=()=>{welcome.close();$('chooser').showModal()};
 const openWelcome=()=>{welcome.showModal();welcome.focus({preventScroll:true})};
 $('chooser').addEventListener('close',()=>{if(!started&&!entries.length&&index===0&&!welcome.open)openWelcome()});
 openWelcome();
}
try{
 const res=await fetch(new URL('bank.json',assets));if(!res.ok)throw Error('문항 불러오기 실패');
 bank=await res.json();stage=bank.stages[num-1]||bank.stages[0];n=stage.id;setup();
}catch(e){
 console.error(e);$('loading').hidden=false;text('loading','문제를 불러오지 못했어요. 새로고침해 주세요.');
}
