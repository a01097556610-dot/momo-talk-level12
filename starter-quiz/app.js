/* MOMO_V16_REAL_PHOTO_20261120 */
const SESSION_SECONDS=600;
const PHOTO_IDS={"강아지":"1543466835-00a7907e9de1","고양이":"1514888286974-6c03e2ca1dba","토끼":"1585110396000-c9ffd4e4b308","사자":"1546182990-dffeafbe841d","호랑이":"1561731216-c3a4d99437d5","곰":"1696097807875-a36e8d23f446","원숭이":"1549366021-9f761d450615","코끼리":"1564760055775-d63b17a55c44","말":"1553284965-83fd3e82fa5a","소":"1516467508483-a7212febe31a","돼지":"1570042225831-d98fa7577f1e","닭":"1548550023-2bdb3c5beed7","돌고래":"1570481662006-a3a1374699e8","물고기":"1544551763-46a013bb70d5","문어":"1545670723-196ed0954986","게":"1559827260-dc66d52bef19","사과":"1560806887-1e4cd0b6cbd6","바나나":"1571771894821-ce9b6c11b08e","포도":"1537640538966-79f369143f8f","딸기":"1464965911861-746a04b4bca6","당근":"1598170845058-32b9d6a5da37","옥수수":"1551754655-cd27e38d2076","브로콜리":"1459411621453-7b03977f4bfc","감자":"1518977676601-b53f82aba655","쿠키":"1499636136210-6f4ee915583e","피자":"1513104890138-7c749659a591","케이크":"1578985545062-69928b1d9587","도넛":"1551024506-0bccd828d307","자동차":"1503376780353-7e6692767b70","버스":"1570125909232-eb263c188f7e","기차":"1474487548417-781cb71495f3","자전거":"1485965120184-e220f721d03e","의자":"1503602642458-232111445657","소파":"1555041469-a586c61ea9bc","침대":"1505693416388-ac5ce068fe85","티셔츠":"1576566588028-4147f3842f27","신발":"1542291026-7eec264c27ff","모자":"1521369909029-2afed882baee","코트":"1544923246-77307dd654cb","책":"1497633762265-9d179a990aa6","집":"1511818966892-d7d671e672a2","나무":"1448375240586-882707db888b","꽃":"1490750967868-88aa4486c946","산":"1464822759023-fed622ff2c3b","달":"1446776811953-b23d57bd21aa","맑음":"1500534623283-312aade485b7","비":"1515694346937-94d85e41e6f0","흐림":"1534088568595-a066f410bcda","눈":"1457269449834-928af64c684d","학교":"1580582932707-520aed937b7b","병원":"1538108149393-fbbd81895907","은행":"1554224155-6726b3ff858f","열쇠":"1582139329536-e7284fece509","휴대전화":"1511707171634-5f897ff02aa9","연필":"1455390582262-044cdead277a","선물":"1513201099705-a9746e1e201f","빨간색":"1560806887-1e4cd0b6cbd6","노란색":"1590502593747-42a996133562","파란색":"1518837695005-2083093ee35b","초록색":"1441974231531-c6227db76b6e","삼각형":"1493409137604-0901c55e4456","원":"1574781330855-d0db8cc6a79c","정사각형":"1511818966892-d7d671e672a2","별":"1462331940025-496dfbfc7564","전구":"1507473885765-e6ed057f782c"};
const PHOTO_BASE='https://images.unsplash.com/photo-';
const PHOTO_PARAMS='?auto=format&fit=crop&w=740&h=470&q=74';
const STORAGE_KEY='momo_beginner_4week_progress_v1';
const weekdayNames=['월','화','수','목','금'];
const $=id=>document.getElementById(id);
let lessons=null;
let chosenCourse=1,chosenDay=1;
let completionDone=false;
let missionIndex=0;
let missionQueue=[],openingCount=0;
let seenMissionScenes=new Set();
let refillCursor=0;
let correctCount=0;
const photoPreloads=new Set();
function readProgress(){try{const x=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');return {done:Array.isArray(x.done)?x.done.filter(n=>Number.isInteger(n)&&n>=1&&n<=60):[]}}catch{return {done:[]}}}
function saveProgress(progress){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress))}catch{}}
function keyFor(course,day){return (course-1)*20+day}
function currentLesson(){return lessons?.[String(chosenCourse)]?.[chosenDay-1]}
function refillMissions(){
 const all=(lessons?.[String(chosenCourse)]||[]).flatMap(l=>l.missions||[]);
 const extras=[];
 for(let n=0;n<all.length && extras.length<8;n++){
  const m=all[(refillCursor+n*7+chosenDay*3)%all.length];
  if(!seenMissionScenes.has(m.scene)) { seenMissionScenes.add(m.scene);extras.push({...m,type:'깜짝 보너스 미션'}); }
 }
 refillCursor=(refillCursor+15)%Math.max(all.length,1);
 if(extras.length===0){for(let n=0;n<6;n++){const m=all[(refillCursor+n*11)%all.length];extras.push({...m,type:'복습 도전'});}}
 missionQueue.push(...extras);
}
function buildMissionQueue(){
 const greet={opening:'greeting',visual:'👋',scene:'시다 선생님',question:'Hello!',expected:'Hello!',type:'인사'};
 const review=chosenDay>1?(lessons[String(chosenCourse)][chosenDay-2].missions||[]).slice(0,2).map(m=>({...m,opening:'review',type:'전날 복습'})):[];
 openingCount=1+review.length;missionQueue=[greet,...review,...(currentLesson()?.missions||[]).map(m=>({...m}))];
 seenMissionScenes=new Set(missionQueue.map(m=>m.scene));
 refillCursor=0;refillMissions();
}
function missionNow(){return missionQueue[missionIndex]||null}
const originalPhotoFiles = new Map(Object.entries({"강아지": "001.webp", "고양이": "002.webp", "토끼": "003.webp", "곰": "004.webp", "사자": "005.webp", "호랑이": "006.webp", "원숭이": "007.webp", "코끼리": "008.webp", "소": "010.webp", "말": "011.webp", "닭": "012.webp", "돼지": "014.webp", "물고기": "015.webp", "문어": "016.webp", "돌고래": "018.webp", "게": "019.webp", "사과": "025.webp", "바나나": "026.webp", "포도": "027.webp", "딸기": "028.webp", "당근": "030.webp", "옥수수": "031.webp", "브로콜리": "032.webp", "감자": "034.webp", "쿠키": "035.webp", "케이크": "036.webp", "피자": "038.webp", "도넛": "039.webp", "자동차": "040.webp", "버스": "042.webp", "자전거": "043.webp", "기차": "044.webp", "빨간색": "050.webp", "초록색": "051.webp", "노란색": "052.webp", "파란색": "054.webp", "삼각형": "055.webp", "별": "056.webp", "정사각형": "058.webp", "원": "059.webp", "맑음": "060.webp", "비": "062.webp", "흐림": "063.webp", "눈": "064.webp", "티셔츠": "065.webp", "신발": "066.webp", "모자": "067.webp", "코트": "068.webp", "의자": "075.webp", "소파": "076.webp", "침대": "078.webp", "전구": "079.webp", "집": "080.webp", "학교": "082.webp", "병원": "083.webp", "은행": "084.webp", "나무": "085.webp", "꽃": "086.webp", "산": "087.webp", "달": "088.webp", "책": "090.webp", "열쇠": "091.webp", "휴대전화": "092.webp", "연필": "094.webp", "선물": "100.webp"}));
function photoUrl(scene){const file=originalPhotoFiles.get(scene);return file ? '/starter-original-photos/'+file : null;}
function preloadNext(){for(let n=1;n<=2;n++){const m=missionQueue[missionIndex+n],u=m&&photoUrl(m.scene);if(u&&!photoPreloads.has(u)){photoPreloads.add(u);const pre=new Image();pre.src=u}}}

function updateLessonView(){
 const current=currentLesson();if(!current)return;
 const p=readProgress();
 $('lessonLabel').textContent=`왕초보 ${chosenCourse}단계`;
 $('lessonTitle').textContent=current.title;
 $('lessonTarget').textContent=`오늘의 게임: ${current.gameType}${p.done.includes(keyFor(chosenCourse,chosenDay))?' · 복습 가능':''}`;
 $('progressLabel').textContent=`${p.done.length} / 60회 완료`;
 $('course').value=String(chosenCourse);$('day').value=String(chosenDay);
 renderMission();
}
function renderMission(){
 const mission=missionNow();if(!mission)return;
 $('missionKind').textContent=mission.type;
 $('missionCounter').textContent=`${mission.opening==='greeting'?'인사':mission.opening==='review'?'전날 복습 '+missionIndex:'미션 '+(missionIndex-openingCount+1)+' · 10분 도전'}`; 
 $('missionScene').textContent=mission.scene;
 $('missionQuestion').textContent=mission.question;
 const p=$('missionPhoto'), visual=$('missionVisual'),fallback=$('missionFallback'),credit=$('photoCredit');
 const showTutorCard=chosenCourse===1 && chosenDay===2 && missionIndex===0 &&
  mission.scene==='호랑이' && mission.question==='Is it a tiger?';
 const url=showTutorCard?'/momo-tiger-card.webp':mission.photo ? '/starter-original-photos/'+mission.photo : photoUrl(mission.scene);
 const currentScene=mission.scene;
 visual.setAttribute('aria-label',showTutorCard?'모모 선생님이 든 호랑이 카드':currentScene+' 실제 사진');
 if(url){
  if(p.dataset.url!==url){
   p.dataset.url=url;p.onload=null;p.onerror=null;p.hidden=false;fallback.hidden=true;credit.hidden=true;
   p.onload=()=>{if(missionNow()?.scene!==currentScene)return;p.hidden=false;fallback.hidden=true;credit.hidden=true;};
   p.onerror=()=>{if(missionNow()?.scene!==currentScene)return;
    p.hidden=true;fallback.hidden=false;fallback.textContent='실물 사진을 다시 불러와 주세요';credit.hidden=true;
   };
   p.src=url;
  }
 }else{p.onload=null;p.onerror=null;p.removeAttribute('src');p.dataset.url='';p.hidden=true;fallback.hidden=false;fallback.textContent=mission.visual||'도형';credit.hidden=true;}
 $('nextMission').textContent='다음 미션 ▶';
 const next = $('nextMission');
 next.hidden = !manualNextAvailable;
 next.style.display = manualNextAvailable ? '' : 'none';
 next.disabled = !manualNextAvailable || !state.running || !state.answeredMission || state.responding;
 preloadNext();
}
function messageResult(s,ok){const el=$('missionResult');el.textContent=s;el.className='missionResult'+(ok===true?' correct':ok===false?' wrong':'')}
function checkAnswer(s){
 const m=missionNow();if(!m)return null;
 if(m.opening==='greeting')return /^(?:hello|hi|hey|good morning|good afternoon|good evening)(?: sida| there)?$/i.test(String(s||'').trim().replace(/[.!?,]/g,''));
 const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/[^a-z가-힣 ]/g,' ').replace(/\s+/g,' ').trim().replace(/\bit is not\b/g,'it isnt').replace(/\bthere is not\b/g,'there isnt').replace(/\bthey are not\b/g,'they arent').replace(/\bits\b/g,'it is');
 const ans=norm(s), expected=norm(m.expected);if(!ans)return null;
 if(m.answerType==='name'){
  const aliases={dog:['dog','puppy'],cat:['cat','kitten'],rabbit:['rabbit','bunny'],chicken:['chicken','hen','rooster']};
  const noun=ans.replace(/^(?:it is|this is|there is) /,'').replace(/^(?:a|an|the) /,'');
  return (aliases[expected]||[expected]).includes(noun);
 }
 if(/^(yes|no)$/.test(expected))return ans===expected;
 const short=expected.replace(/^(yes|no) /,'');
 const prefix=expected.startsWith('yes')?'yes':'no';
 const noun=norm(m.question).replace(/^(?:is it|is this|is there|are they|are there) /,'');
 return ans===expected||ans===short+' '+noun||ans===prefix+' '+short+' '+noun;
}
function chime(){try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;const c=new AudioCtx();if(c.state==='suspended')c.resume();const osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(620,c.currentTime);osc.frequency.exponentialRampToValueAtTime(880,c.currentTime+.13);gain.gain.setValueAtTime(.045,c.currentTime);gain.gain.exponentialRampToValueAtTime(.001,c.currentTime+.18);osc.connect(gain);gain.connect(c.destination);osc.start();osc.stop(c.currentTime+.18);setTimeout(()=>c.close(),400)}catch{}}
function selectLesson(course,day){
 if(state.running)return;
 if(course===1){location.replace('/move/?level=1&day='+day);return;}
 if(state.paused){state.paused=false;state.elapsedMs=0;state.activeSince=0;}chosenCourse=course;chosenDay=day;missionIndex=0;buildMissionQueue();messageResult('',null);
 const items=lessons?.[String(course)]||[];
 $('day').replaceChildren(...items.map(t=>{const op=document.createElement('option');op.value=String(t.day);op.textContent=`${t.week}주 ${t.weekday}요일 · ${t.title}`;return op}));
 updateLessonView();
}
function completeLesson(){
 if(completionDone)return;
 completionDone=true;
 const p=readProgress(),completed=keyFor(chosenCourse,chosenDay);
 if(!p.done.includes(completed))p.done.push(completed);
 p.done.sort((a,b)=>a-b);saveProgress(p);updateLessonView();
}
function selectNextLesson(){
 const p=readProgress();const next=Array.from({length:60},(_,i)=>i+1).find(i=>!p.done.includes(i));
 const i=next||60;selectLesson(Math.floor((i-1)/20)+1,(i-1)%20+1);
}
$('course').addEventListener('change',e=>selectLesson(Number(e.target.value),1));
$('day').addEventListener('change',e=>selectLesson(chosenCourse,Number(e.target.value)));

const state={pc:null,dc:null,stream:null,running:false,paused:false,mic:true,timer:null,activeSince:0,elapsedMs:0,subs:new Map(),lastAssistant:'',turns:0,answeredMission:false,responding:false,disconnected:false,opening:'idle',firstQuestionResponseId:null,firstQuestionDone:false,firstQuestionPlaybackDone:false};
const audio=$('remoteAudio');
function status(message,error=false){$('status').textContent=message;$('status').classList.toggle('err',error)}
function face(message,mode=''){ $('faceStatus').textContent=message; $('ring').className='pulse'+(mode?' '+mode:''); }
function bubble(who,text,key){
  if(!text||!text.trim())return;
  let item=key?state.subs.get(key):null;
  if(!item){item=document.createElement('div');item.className='message'+(who==='me'?' mine':'');const s=document.createElement('small');s.textContent=who==='me'?'나':'Momo';const b=document.createElement('div');item.append(s,b);$('messages').append(item);if(key)state.subs.set(key,item)}
  item.lastElementChild.textContent=text;
  $('messages').scrollTop=$('messages').scrollHeight;
}
function send(payload){
 if(state.dc?.readyState!=='open')return;
 if(payload.type==='response.create'){
  const instructions=payload.response?.instructions||'';
  const languageRule='인사, 설명, 안내, 격려, 교정, 힌트 및 마무리는 반드시 한국어로만 말하고 한국어를 영어로 번역하지 마세요. 교재에서 지정한 영어 연습 질문·예문·정답만 영어로 그대로 읽으세요. 임의의 영어 대화나 영어 안내는 금지합니다. 밝고 또렷하게 말하세요.';
  payload.response={...payload.response,instructions:instructions?instructions+' '+languageRule:languageRule};
 }
 state.dc.send(JSON.stringify(payload));
}

function questionResponse(question){
 const m=missionNow();
 if(m?.opening)return {conversation:'none',input:[],output_modalities:['audio'],instructions:'다음 안내와 영어 표현만 자연스럽고 밝게 한 번 읽으세요. '+(m.opening==='greeting'?'안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘도 반갑습니다. 영어로 인사해 볼까요? Hello!':'어제 배운 표현을 복습해 볼까요? '+question)};
 const pronunciation=/\ba [a-z]/i.test(question)
  ? ' 관사 a는 강세 없이 짧은 /ə/로 발음하세요.'
  : '';
 return {
  conversation:'none',
  input:[],
  output_modalities:['audio'],
  instructions:`교재의 그림과 문장 뜻을 먼저 한국어로 짧게 가르치고, 예시 정답을 한 번 들려준 뒤 질문을 한 번 읽고 학생의 말을 기다리세요. 영어는 지정된 질문과 예시에만 사용하세요.${pronunciation} 그림: ${m?.scene||''} 예시: ${m?.expected||''} 질문: ${question}`,
 };
}

function enableStudentMic(){
  state.opening='ready';
  for(const t of state.stream?.getAudioTracks()||[])t.enabled=state.mic;
  $('mute').disabled=false;
  face('모모가 듣고 있어요','active');
  status('🎤 이제 영어로 대답해 보세요.');
}
function afterOpeningAudio(){
  if(!state.running||state.dc?.readyState!=='open')return;
  if(state.opening==='question' && state.firstQuestionDone && state.firstQuestionPlaybackDone){
    enableStudentMic();
  }
}
let praiseResponseFinished=false;
let praisePlaybackFinished=false;
let praisePending=false;
let praiseRequested=false;
let praiseResponseId=null;
let praiseAudioSeen=false;
let manualNextAvailable=false;
let praiseIndex=0;
let praiseRetries=0;
let praiseRetryTimer=null;
let praiseWatchdogTimer=null;
let praiseAudioGraceTimer=null;
function clearPraiseAudioGrace(){if(praiseAudioGraceTimer!==null)clearTimeout(praiseAudioGraceTimer);praiseAudioGraceTimer=null;}
function clearPraiseWatchdog(){if(praiseWatchdogTimer!==null)clearTimeout(praiseWatchdogTimer);praiseWatchdogTimer=null;}
function clearPraiseRetry(){if(praiseRetryTimer!==null)clearTimeout(praiseRetryTimer);praiseRetryTimer=null;}
function retrySpokenPraise(reason){
 clearPraiseWatchdog();clearPraiseAudioGrace();
 praiseRequested=false;praiseResponseId=null;praiseResponseFinished=false;praisePlaybackFinished=false;praiseAudioSeen=false;
 if(!state.running||!state.answeredMission)return;
 if(praiseRetries>=2){
  praisePending=false;
  for(const t of state.stream?.getAudioTracks()||[])t.enabled=state.mic;
  manualNextAvailable=true;
  renderMission();
  status('칭찬 음성 연결이 끊겼어요. 다음 미션을 눌러 계속할 수 있어요.',true);
  return;
 }
 praiseRetries++;praisePending=true;clearPraiseRetry();
 status('🔊 선생님 칭찬 음성을 다시 연결하고 있어요…');
 praiseRetryTimer=setTimeout(()=>{praiseRetryTimer=null;requestSpokenPraise();},800);
}
const PRAISE_LINES=['와, 정답이에요! 멋져요!','좋아요! 딱 맞았어요!','야호! 잘했어요!'];
function requestSpokenPraise(){
 if(!state.running||!state.answeredMission||!praisePending||praiseRequested||state.responding||state.opening!=='ready'||state.dc?.readyState!=='open')return;
 clearPraiseWatchdog();clearPraiseAudioGrace();
 praisePending=false;praiseRequested=true;praiseResponseId=null;praiseAudioSeen=false;praiseResponseFinished=false;praisePlaybackFinished=false;
 for(const t of state.stream?.getAudioTracks()||[])t.enabled=false;
 const line=missionNow()?.opening==='greeting'?'반가워요! 오늘도 함께 영어를 배워요.':PRAISE_LINES[praiseIndex++%PRAISE_LINES.length];
 send({type:'response.create',response:{output_modalities:['audio'],instructions:`지금은 새 문제를 묻지 마세요. 한국어로 다음 문구만 그대로 한 번 말하고 멈추세요. 말을 덧붙이지 말고, 밝고 따뜻한 한국어 억양으로 끝까지 또렷하게 말하세요: ${line}`}});
 status('🔊 모모 선생님이 말하고 있어요.');
 praiseWatchdogTimer=setTimeout(()=>{praiseWatchdogTimer=null;if(state.running&&state.answeredMission&&praiseRequested&&(!praiseResponseFinished||!praisePlaybackFinished))retrySpokenPraise('praise timeout');},14000);
}
function finishSpokenPraise(){
 if(!praiseRequested||!praiseResponseFinished||!praisePlaybackFinished||!praiseAudioSeen)return;
 clearPraiseWatchdog();clearPraiseAudioGrace();
 for(const t of state.stream?.getAudioTracks()||[])t.enabled=false;
 queueAutoNext(250);
}
let autoNextTimer=null;
let autoNextGeneration=0;
let autoNextAttempts=0;
function cancelAutoNext(){
 autoNextGeneration++;autoNextAttempts=0;manualNextAvailable=false;
 if(autoNextTimer!==null)clearTimeout(autoNextTimer);
 autoNextTimer=null;
}
function queueAutoNext(delay=1600){
 if(!state.running || !state.answeredMission || state.opening!=='ready')return;
 if(autoNextTimer!==null)clearTimeout(autoNextTimer);
 const generation=autoNextGeneration;
 autoNextTimer=setTimeout(()=>{
  autoNextTimer=null;
  if(generation!==autoNextGeneration)return;
  if(!state.running || !state.answeredMission || state.opening!=='ready' || state.dc?.readyState!=='open')return;
  if(state.responding || !praiseResponseFinished || !praisePlaybackFinished){
   if(++autoNextAttempts<=40)queueAutoNext(500);
   else status('⚠️ 자동 진행 대기 시간이 초과되었습니다. 음성 연결을 확인해 주세요.',true);
   return;
  }
  autoNextAttempts=0;
  advanceToNextMission();
 },delay);
}
const REVIEW_REPETITIONS=5;
let unsuccessfulAttempts=0;
let reviewRemaining=0;
let reviewSpeech=null;

function clearReviewSpeech(){
 if(reviewSpeech)clearTimeout(reviewSpeech.timer);
 reviewSpeech=null;
}

function finishReviewSpeech(interrupted=false){
 if(!reviewSpeech)return;
 clearReviewSpeech();
 if(interrupted)state.responding=false;
 for(const track of state.stream?.getAudioTracks()||[])track.enabled=state.mic;
 status(reviewRemaining?'🎤 정답 문장을 따라 말해 보세요.':'🎤 다시 영어로 대답해 보세요.');
}

const RETRY_LINE='잘 못 들었어요. 다시 한 번 말해 주세요.';
function speakReview(retry=false){
 const mission=missionNow();
 if(!mission||reviewSpeech||state.dc?.readyState!=='open')return;
 const round=REVIEW_REPETITIONS-reviewRemaining+1;
 const instructions=retry
  ? `다음 한국어 안내만 부드럽게 한 번 말하고 멈추세요: ${RETRY_LINE}`
  : reviewRemaining
  ? `한국어로 다음 안내를 한 번 그대로 읽으세요: ${globalThis.MomoHelp?.cue(round)||'따라 말해 보세요.'} 영어 정답 문장은 ${globalThis.MomoHelp?.style(round)||'천천히 또렷하게'} 방식으로 한 번 읽으세요. 칭찬하지 말고 학생이 따라 말할 때까지 멈추세요. 정답 문장: ${mission.expected}`
  : `복습이 끝났습니다. 칭찬이나 정답을 덧붙이지 말고 이 영어 질문만 한 번 읽으세요: ${mission.question}`;
 if(retry)messageResult('',null);
 else messageResult(reviewRemaining?`복습 ${round} / ${REVIEW_REPETITIONS} · 따라 말해 보세요: ${mission.expected}`:'복습을 마쳤어요. 같은 질문에 다시 답해 보세요.',null);
 for(const track of state.stream?.getAudioTracks()||[])track.enabled=false;
 const speech={id:null,done:false,played:false,timer:null,retry};
 reviewSpeech=speech;
 speech.timer=setTimeout(()=>{
  if(reviewSpeech!==speech)return;
  if(!speech.done)send({type:'response.cancel'});
  send({type:'output_audio_buffer.clear'});
  finishReviewSpeech(true);
 },12000);
 send({type:'response.create',response:retry||reviewRemaining?{output_modalities:['audio'],instructions}:questionResponse(mission.question)});
}

function handleUnsuccessfulAnswer(result){
 if(reviewRemaining){
  speakReview(true);
  return;
 }
 if(++unsuccessfulAttempts>=3){
  unsuccessfulAttempts=0;
  reviewRemaining=REVIEW_REPETITIONS;
  speakReview();
  return;
 }
 if(result===null){
  speakReview(true);
  return;
 }
 messageResult('',null);
 status('🎤 영어로 다시 대답해 보세요.');
}

let nextQuestionAudio=null;
function finishNextQuestion(){
 if(nextQuestionAudio)clearTimeout(nextQuestionAudio.timer);
 nextQuestionAudio=null;
 state.awaitingNextQuestion=false;
 enableStudentMic();
}
function onEvent(e){
 if(!state.running)return;
 switch(e.type){
  case 'session.created':case 'session.updated':break;
  case 'output_audio_buffer.stopped':{
    if(nextQuestionAudio?.id && e.response_id===nextQuestionAudio.id){
      nextQuestionAudio.played=true;
      if(nextQuestionAudio.done)finishNextQuestion();
      break;
    }
    if(reviewSpeech?.id && e.response_id===reviewSpeech.id){
      reviewSpeech.played=true;
      if(reviewSpeech.done)finishReviewSpeech();
      break;
    }
    if(state.opening==='ready' && praiseRequested && (e.response_id
      ? e.response_id===praiseResponseId
      : praiseAudioSeen)){
      praiseAudioSeen=true;
      praisePlaybackFinished=true;
      finishSpokenPraise();
    }
    if(state.opening==='question' && e.response_id===state.firstQuestionResponseId){state.firstQuestionPlaybackDone=true;afterOpeningAudio();}
    break;
  }

  case 'output_audio_buffer.started':{if(praiseRequested && state.answeredMission && (!e.response_id || e.response_id===praiseResponseId))praiseAudioSeen=true;break;}
  case 'input_audio_buffer.speech_started':face('듣고 있어요…','active');status('🎤 듣고 있어요! 짧게 답해주세요.');break;
  case 'input_audio_buffer.speech_stopped':face('정답 확인 중…','active');status('⏳ 답변을 확인하고 있어요.');break;
  case 'response.created':{
    state.responding=true;
    if(nextQuestionAudio && !nextQuestionAudio.id)nextQuestionAudio.id=e.response?.id||null;
    if(reviewSpeech && !reviewSpeech.id)reviewSpeech.id=e.response?.id||null;
    if(praiseRequested && !praiseResponseId)praiseResponseId=e.response?.id||null;
    if(state.opening==='question' && !state.firstQuestionResponseId)state.firstQuestionResponseId=e.response?.id||null;
    renderMission();break;
  }
  case 'conversation.item.input_audio_transcription.completed':{
   if(state.opening!=='ready'||state.answeredMission||state.awaitingNextQuestion||reviewSpeech)break;

   if(e.transcript?.trim())state.turns++;
   if(globalThis.MomoHelp?.requested(e.transcript,missionNow()?.expected)){reviewRemaining=REVIEW_REPETITIONS;speakReview();break;}
   const ok=missionNow()?.opening==='greeting'&&globalThis.MomoHelp?.intent(e.transcript)==='greet'?true:checkAnswer(e.transcript);
   if(reviewRemaining){
    const normalizeSentence=text=>String(text).toLowerCase().replace(/[^a-z ]/g,'').replace(/ +/g,' ').trim().replace(/\bisnt\b/g,'is not');
    const expected=normalizeSentence(missionNow().expected);
    const matches=/^(yes|no)$/.test(expected)
      ? ok===true
      : normalizeSentence(e.transcript)===expected;
    if(matches){
     reviewRemaining--;
     speakReview();
    }else{
     speakReview();
    }
    break;
   }
   if(ok!==true){
    handleUnsuccessfulAnswer(ok);
    break;
   }
   if(ok===true){if(!state.answeredMission){state.answeredMission=true;if(missionIndex>=openingCount&&missionIndex-openingCount<(lessons[String(chosenCourse)]?.[chosenDay-1]?.missions.length||5))correctCount++;if(missionNow()?.opening!=='greeting')chime();praisePending=true;praiseRequested=false;praisePlaybackFinished=false;praiseResponseFinished=false;praiseRetries=0;clearPraiseRetry();requestSpokenPraise()}messageResult('',null)}
   renderMission();break;
  }
  case 'conversation.item.input_audio_transcription.failed':{
    if(state.opening==='ready'&&!state.answeredMission&&!state.awaitingNextQuestion&&!reviewSpeech){
      handleUnsuccessfulAnswer(null);
    }
    break;
  }
  case 'response.output_audio_transcript.delta':{
   if(reviewSpeech?.retry)break;
   const key=e.item_id||e.response_id||'momo';const prior=state.subs.get(key)?.lastElementChild?.textContent||'';
   bubble('momo',prior+(e.delta||''),key);face('모모가 말하는 중…','speaking');status('🔊 모모 선생님이 말하고 있어요.');break;
  }
  case 'response.output_audio_transcript.done':{
   if(reviewSpeech?.retry)break;
   const line=e.transcript||'';if(line.trim()){state.lastAssistant=line;bubble('momo',line,e.item_id||e.response_id||'momo');}break;
  }
  case 'response.done':{
    state.responding=false;renderMission();
    if(state.opening==='question' && e.response?.id===state.firstQuestionResponseId){
      if(e.response?.status!=='completed'){const why=e.response?.status_details?.reason||e.response?.status||'알 수 없는 문제';status('⚠️ 첫 질문이 끝나지 않았습니다 ('+why+'). 학생 답변 단계로 넘어가지 않습니다. 수업을 종료하고 다시 시작해 주세요.',true);face('질문 음성 미완료','');break;}
      state.firstQuestionDone=true;afterOpeningAudio();break;
    }
    if(state.opening!=='ready')break;
    if(reviewSpeech?.id && e.response?.id===reviewSpeech.id){
      reviewSpeech.done=true;
      if(reviewSpeech.played||e.response?.status!=='completed')finishReviewSpeech();
      break;
    }
    if(praiseRequested && (!praiseResponseId || e.response?.id===praiseResponseId)){
      if(e.response?.status!=='completed'){retrySpokenPraise('response incomplete');break;}
      praiseResponseFinished=true;
      // Never infer that audio has finished from an arbitrary timeout.
      // Wait for output_audio_buffer.stopped; watchdog handles missing signals.
      if (!praisePlaybackFinished) {
        const responseId = praiseResponseId;
        clearPraiseAudioGrace();
        // Short praise normally drains well before this fallback deadline.
        praiseAudioGraceTimer = setTimeout(() => {
          praiseAudioGraceTimer = null;
          if (!state.running || !state.answeredMission || !praiseRequested ||
              !praiseResponseFinished || praiseResponseId !== responseId ||
              state.dc?.readyState !== 'open') return;
          send({type:'output_audio_buffer.clear'});
          praiseAudioSeen = true;
          praisePlaybackFinished = true;
          finishSpokenPraise();
        }, 7000);
      }
      finishSpokenPraise();break;
    }
    if(praisePending){requestSpokenPraise();break;}
    if(nextQuestionAudio?.id && e.response?.id===nextQuestionAudio.id){
      nextQuestionAudio.done=true;
      if(nextQuestionAudio.played||e.response?.status!=='completed')finishNextQuestion();
      break;
    }
    face('모모와 수업 중','active');status('🎤 영어로 대답해 보세요.');break;
  }
  case 'error':state.responding=false;renderMission();if(reviewSpeech){finishReviewSpeech(true);}else if(praiseRequested||praisePending){retrySpokenPraise('realtime error');}else status('AI 통신 오류: '+(e.error?.message||'알 수 없는 오류'),true);break;
 }
}
function elapsed(){return Math.min(SESSION_SECONDS*1000,state.elapsedMs+(state.activeSince?Math.max(0,performance.now()-state.activeSince):0))}
function pauseClock(){if(state.activeSince){state.elapsedMs=Math.min(SESSION_SECONDS*1000,state.elapsedMs+Math.max(0,performance.now()-state.activeSince));state.activeSince=0}if(state.timer){clearInterval(state.timer);state.timer=null}}
function tickClock(){
 const total=Math.floor(elapsed()/1000),remain=Math.max(0,SESSION_SECONDS-total);
 $('clock').textContent=`${String(Math.floor(total/60)).padStart(2,'0')}:${String(total%60).padStart(2,'0')} / 10:00 · 남은 ${Math.floor(remain/60)}분 ${String(remain%60).padStart(2,'0')}초`;
 if(total>=SESSION_SECONDS && state.running){const need=Math.ceil((lessons[String(chosenCourse)]?.[chosenDay-1]?.missions.length||5)*.7);if(correctCount>=need){completeLesson();cleanup('completed');status('🎉 수업 완료! 진도가 저장되었습니다.');selectNextLesson();}else{cleanup('incomplete');status('기본 미션 '+need+'개 이상 정답이어야 완료됩니다. 다시 도전해 주세요.',true);}}
}
function cleanup(reason='manual'){
 if(nextQuestionAudio)clearTimeout(nextQuestionAudio.timer);
 nextQuestionAudio=null;state.awaitingNextQuestion=false;
 clearReviewSpeech();unsuccessfulAttempts=0;reviewRemaining=0;
 cancelAutoNext();clearPraiseRetry();clearPraiseWatchdog();clearPraiseAudioGrace();
 praisePending=false;praiseRequested=false;praiseResponseId=null;praiseResponseFinished=false;praisePlaybackFinished=false;
 pauseClock();state.running=false;
 try{state.dc?.close()}catch{}
 try{state.pc?.close()}catch{}
 try{state.stream?.getTracks().forEach(t=>t.stop())}catch{}
 state.stream=null;state.pc=null;state.dc=null;
 audio.pause();audio.srcObject=null;state.mic=true;state.responding=false;state.opening='idle';$('mute').disabled=false;
 state.paused=reason==='interrupted' && state.elapsedMs<SESSION_SECONDS*1000;
 document.body.classList.remove('is-playing');
 $('chatSection').hidden=!state.paused;
 $('nextMission').disabled=true;$('start').disabled=false;
 $('course').disabled=false;$('day').disabled=false;
 $('start').textContent=state.paused?'🔁 남은 수업 이어하기':'🎤 10분 수업 다시 시작';
 $('mute').textContent='🔇 마이크 끄기';$('sound').hidden=true;
 face(state.paused?'연결 끊김 · 이어하기':'모모 AI 튜터 · 연결 전');
}
async function boot(){
  try{
    const curriculumResp=await fetch('/api/curriculum',{cache:'no-store'});if(!curriculumResp.ok)throw Error('수업표를 불러오지 못했습니다.');
    lessons=await curriculumResp.json();
  const params=new URLSearchParams(location.search);
  const level=params.get('level');
  if(/^[1-3]$/.test(level||'')){
   const course=Number(level), progress=readProgress();
   const day=lessons[level].findIndex((_,index)=>!progress.done.includes(keyFor(course,index+1)))+1;
   const selectedDay=params.get('day');
   selectLesson(course,/^(?:[1-9]|1[0-9]|20)$/.test(selectedDay||'')?Number(selectedDay):day||1);
  }else selectNextLesson();let r=await fetch('/api/status',{cache:'no-store'});const o=await r.json();if(o.ready){$('start').disabled=false;status('✅ 한국어 AI 선생님 준비 완료 · 10분 수업을 시작하세요.');}
  else{status('AI 서버가 아직 준비되지 않았습니다.',true);$('start').disabled=true;}}
  catch{status('서버에 연결할 수 없습니다. HTTPS 주소에서 실행해야 합니다.',true);$('start').disabled=true}
}
async function start(){
 if(state.running)return;
 $('lessonTutorVideo').pause();
 if(!currentLesson()){status('수업표가 아직 준비되지 않았습니다.',true);return}
 const resume=state.paused && state.elapsedMs>0;
 if(autoNextTimer!==null){clearTimeout(autoNextTimer);autoNextTimer=null;}
 if(!resume){completionDone=false;missionIndex=0;correctCount=0;buildMissionQueue();state.elapsedMs=0;state.turns=0;state.subs.clear();$('messages').replaceChildren();messageResult('',null)}
 state.paused=false;state.disconnected=false;state.running=true;state.answeredMission=false;state.responding=false;
 state.opening='question';
 state.firstQuestionResponseId=null;state.firstQuestionDone=false;state.firstQuestionPlaybackDone=false;
 $('mute').disabled=true;renderMission();
 $('course').disabled=true;$('day').disabled=true;
 document.body.classList.add('is-playing');$('start').disabled=true;$('start').textContent='AI와 연결 중…';status('모모 AI 음성을 연결하고 있습니다.');face('연결 중…');
 try{
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)throw Error('HTTPS로 열린 Chrome에서만 마이크 연결이 가능합니다.');
  const ctrl=new AbortController(),tm=setTimeout(()=>ctrl.abort(),18000);let res;
  try{res=await fetch('/api/realtime-token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({course:chosenCourse,day:chosenDay}),signal:ctrl.signal});}finally{clearTimeout(tm)}
  const data=await res.json();if(!res.ok||!data.value)throw Error(data.error||'AI 연결 인증에 실패했습니다.');
  state.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  // Hold microphone while greeting and instruction audio plays; avoid VAD interruptions.
  for(const track of state.stream.getAudioTracks())track.enabled=false;
  state.pc=new RTCPeerConnection();for(const track of state.stream.getAudioTracks())state.pc.addTrack(track,state.stream);
  state.pc.onconnectionstatechange=()=>{if(state.running&&['failed','disconnected'].includes(state.pc?.connectionState)){status('네트워크 불안정: 연결이 끊기면 남은 시간부터 이어할 수 있어요.',true)}};
  state.pc.ontrack=ev=>{audio.srcObject=ev.streams[0];audio.play().then(()=>{$('sound').hidden=true}).catch(()=>{$('sound').hidden=false;status('🔊 자동 재생이 차단됐어요. 소리 켜기를 눌러 주세요.');});};
  state.dc=state.pc.createDataChannel('oai-events');
  state.dc.onmessage=ev=>{try{onEvent(JSON.parse(ev.data))}catch{}};
  state.dc.onopen=()=>{
    if(!state.running)return;
    state.activeSince=performance.now();tickClock();state.timer=setInterval(tickClock,250);
    face('모모 선생님 질문 중','speaking');status('🔊 모모 선생님의 질문을 듣고 있어요.');$('chatSection').hidden=false;$('start').textContent='수업 진행 중';renderMission();
    $('missionBoard').scrollIntoView({block:'start',behavior:'smooth'});
    send({type:'response.create',response:questionResponse(missionNow().question)});
  };
  state.dc.onclose=()=>{if(state.running){cleanup('interrupted');status('⚠️ 음성 연결이 끊겼습니다. 수업 완료로 처리하지 않았어요. 이어하기를 눌러 남은 시간부터 수업하세요.',true)}};
  const offer=await state.pc.createOffer();await state.pc.setLocalDescription(offer);
  const sdpRes=await fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',headers:{Authorization:'Bearer '+data.value,'Content-Type':'application/sdp'},body:state.pc.localDescription.sdp,signal:AbortSignal.timeout(22000)});
  if(!sdpRes.ok)throw Error('AI 음성 연결 실패: '+sdpRes.status);
  await state.pc.setRemoteDescription({type:'answer',sdp:await sdpRes.text()});
 }catch(e){const hadTime=state.elapsedMs>0;cleanup(hadTime?'interrupted':'manual');status('연결 실패: '+(e.message||String(e))+(hadTime?' · 남은 시간은 유지됩니다.':''),true)}
}
function advanceToNextMission(manual=false){
 if(!state.running||state.opening!=='ready'||state.dc?.readyState!=='open'||!state.answeredMission||state.responding)return;
 if(manual ? !manualNextAvailable : !praiseResponseFinished||!praisePlaybackFinished)return;
 cancelAutoNext();
 unsuccessfulAttempts=0;reviewRemaining=0;
 missionIndex++;if(missionIndex>=missionQueue.length)refillMissions();
 state.answeredMission=false;clearPraiseRetry();clearPraiseWatchdog();clearPraiseAudioGrace();praiseRetries=0;praisePending=false;praiseRequested=false;praiseResponseId=null;praiseResponseFinished=false;praisePlaybackFinished=false;messageResult('',null);renderMission();
 const m=missionNow();if(!m)return;
 send({type:'response.create',response:questionResponse(m.question)});
 // Restore microphone after the teacher's praise; it was muted for playback.
 // Keep it muted until the new question finishes so it cannot hear the teacher.
 state.awaitingNextQuestion=true;
 nextQuestionAudio={id:null,done:false,played:false,timer:setTimeout(()=>{
  if(!state.running||!nextQuestionAudio)return;
  if(!nextQuestionAudio.done)send({type:'response.cancel'});
  send({type:'output_audio_buffer.clear'});
  state.responding=false;
  finishNextQuestion();
 },12000)};
 status(`🎯 ${m.opening==='review'?'전날 복습':'미션 '+(missionIndex-openingCount+1)}: 영어로 짧게 말해 보세요.`);
}
$('nextMission').addEventListener('click',()=>advanceToNextMission(true));$('start').addEventListener('click',start);
$('end').addEventListener('click',()=>{cleanup('manual');status('수업을 직접 종료했습니다. 10분 미만 수업은 완료로 기록되지 않습니다.')});
$('mute').addEventListener('click',()=>{const tracks=state.stream?.getAudioTracks()||[];if(!tracks.length)return;state.mic=!state.mic;tracks.forEach(t=>t.enabled=state.mic&&!reviewSpeech&&!state.awaitingNextQuestion);$('mute').textContent=state.mic?'🔇 마이크 끄기':'🎤 마이크 켜기';status(state.mic?'마이크가 켜졌습니다. 영어로 말하세요.':'마이크를 껐습니다.')});
$('sound').addEventListener('click',()=>audio.play().then(()=>{$('sound').hidden=true;status('🔊 소리가 켜졌습니다.')}).catch(()=>status('미디어 음량 또는 브라우저 권한을 확인하세요.',true)));
$('repeat').addEventListener('click',()=>{if(state.opening!=='ready'||state.dc?.readyState!=='open'||reviewSpeech||state.responding||state.awaitingNextQuestion)return;if(reviewRemaining){speakReview();return;}send({type:'conversation.item.create',item:{type:'message',role:'user',content:[{type:'input_text',text:'방금 가르친 내용을 한국어로 짧게 다시 설명하고, 영어 표현은 천천히 발음해 주세요.'}]}});send({type:'response.create'});status('모모에게 천천히 다시 말해 달라고 요청했습니다.')});
window.addEventListener('pagehide',cleanup);
boot();

