'use strict';
// Dedicated Starter 1–3 voice loop, 2026-12-22.
const $ = id => document.getElementById(id);
const level = [1,2,3].includes(Number(new URLSearchParams(location.search).get('level'))) ? Number(new URLSearchParams(location.search).get('level')) : 1;
const STORE = 'momo_beginner_4week_progress_v1';
const offset = (level-1)*20;
const target = ['','Yes 또는 No','Yes, it is. 또는 No, it isn’t.','이름 또는 존재 표현'][level];
const LIMIT = 600000;
const audio = $('remoteAudio');
// First-day live-action fairy tale. Other days retain their original curriculum.
const STORY_TITLE='사라진 아기 토끼를 찾아라';
const storyCard=(clip,visual,scene,question,correct,narration,hint,type='숲속 미션')=>({
 storyClip:clip,visual,scene,question,correct,narration,hint,type,expected:correct?'Yes.':'No.',answerType:'polarity'
});
const DOG=['dog','🐶','숲속의 강아지'], FOREST=['forest','🌲','숲길'], RABBIT=['rabbit','🐰','풀숲의 토끼'], HAPPY=['happy','🐶','강아지'];
const STORY_BASE=[
 storyCard(...DOG,'Is it a dog?',true,'토끼를 찾아 나선 첫 번째 친구예요.','강아지의 얼굴을 자세히 보세요.'),
 storyCard(...DOG,'Is that a rabbit?',false,'강아지가 주위를 살펴봐요. 토끼일까요?','길게 솟은 토끼 귀는 보이지 않아요.'),
 storyCard(...FOREST,'Is this a forest?',true,'나무가 가득한 숲길로 들어가요.','나무가 많이 모여 있는 곳이에요.'),
 storyCard(...RABBIT,'Is it a rabbit?',true,'풀숲에서 하얀 친구가 나타났어요!','하얀 몸과 긴 귀를 보세요.'),
 storyCard(...HAPPY,'Is it a cat?',false,'강아지가 토끼를 찾고 기뻐하는 장면이에요.','고양이가 아니라 강아지예요.')
];
const STORY_BONUS=[
 storyCard(...RABBIT,'Is the rabbit white?',true,'토끼의 색깔을 알아볼까요?','토끼의 털은 하얗게 보여요.'),
 storyCard(...DOG,'Is it a horse?',false,'다른 동물 이름과 구별해 볼까요?','화면에는 몸집 작은 개가 보여요.'),
 storyCard(...FOREST,'Is this a room?',false,'우리가 있는 장소를 다시 살펴봐요.','나무가 많은 야외예요.'),
 storyCard(...RABBIT,'Is the rabbit black?',false,'색깔 탐정이 되어 볼까요?','토끼의 털은 하얗게 보여요.'),
 storyCard(...HAPPY,'Is the dog outside?',true,'강아지가 어디에 있는지 보세요.','강아지는 야외에 있어요.'),
 storyCard(...FOREST,'Are there trees?',true,'숲의 단서를 하나 더 찾아요.','숲에는 나무가 많이 보여요.'),
 storyCard(...RABBIT,'Is it a bird?',false,'숨은 친구가 새인지 확인해요.','커다란 귀와 하얀 털을 보세요.'),
 storyCard(...HAPPY,'Is it a bear?',false,'친구와 다른 동물을 구별해요.','화면에는 강아지가 있어요.'),
 storyCard(...FOREST,'Is this a beach?',false,'숲인지 바닷가인지 알아봐요.','바다 대신 나무가 보여요.'),
 storyCard(...RABBIT,'Is the rabbit outside?',true,'토끼는 어디에 있을까요?','토끼는 풀숲에 있어요.'),
 storyCard(...DOG,'Is it a fish?',false,'물고기인지 확인해 보는 미션이에요.','털이 있는 강아지를 보세요.'),
 storyCard(...RABBIT,'Is that a dog?',false,'두 친구를 구별하는 마지막 단서예요.','이 친구는 긴 귀가 있어요.'),
 storyCard(...FOREST,'Is this a kitchen?',false,'우리의 탐험 장소를 기억해요.','집 안이 아니라 숲속이에요.'),
 storyCard(...HAPPY,'Is the dog in the forest?',true,'강아지의 장소를 알아맞혀요.','강아지 뒤에는 나무가 보여요.'),
 storyCard(...RABBIT,'Is the rabbit in the forest?',true,'아기 토끼가 발견된 장소예요.','토끼 주변에 풀과 숲이 보여요.'),
 storyCard(...DOG,'Is it a lion?',false,'동물 이름을 한 번 더 구별해 봐요.','작은 강아지예요.'),
 storyCard(...FOREST,'Can you see trees?',true,'주변의 나무를 찾아 볼까요?','하늘 아래 숲길이에요.'),
 storyCard(...RABBIT,'Is the rabbit a cat?',false,'토끼와 고양이를 구별해요.','하얀 토끼를 보고 있어요.'),
 storyCard(...HAPPY,'Is it a cow?',false,'강아지의 이름을 마지막으로 확인해요.','소가 아니라 강아지예요.'),
 storyCard(...RABBIT,'Does the rabbit have long ears?',true,'구조한 친구의 긴 귀를 볼까요?','토끼의 긴 귀가 보여요.')
];
const storyDay=()=>level===1&&day===1;
const lessonAt=n=>level===1&&n===1?{...days[0],title:STORY_TITLE,missions:STORY_BASE}:days[n-1];
// Starter adventure: four basic answers unlock the treasure, five earn mastery.
// Normal lesson progress is the only source of treasure credit; bonus practice is separate.
const StarterQuest=(()=>{
 const worlds={
   1:{name:'비밀의 동물섬',icon:'🏝️',reward:'동물섬의 보물',rewardIcon:'💎',stops:[['🐾','발자국'],['🗺️','보물 지도'],['🗝️','황금 열쇠'],['💎','보물 상자']],voice:['발자국을 찾았어요!','보물 지도 발견!','황금 열쇠를 찾았어요!','축하해요! 보물을 발견했어요!']},
   2:{name:'숨은 그림 탐험대',icon:'🔍',reward:'숨은 그림의 보물',rewardIcon:'🏆',stops:[['🔍','돋보기'],['🧩','그림 조각'],['🗺️','비밀 지도'],['🏆','숨은 보물']],voice:['돋보기를 얻었어요!','그림 조각 발견!','비밀 지도 완성!','축하해요! 숨은 보물을 찾았어요!']},
   3:{name:'사라진 동물 친구들',icon:'🦁',reward:'친구 구조 성공',rewardIcon:'🐾',stops:[['🐾','흔적 찾기'],['🔎','이름 단서'],['🗝️','구조 열쇠'],['🐾','친구 발견']],voice:['친구의 흔적을 찾았어요!','이름 단서 발견!','구조 열쇠를 얻었어요!','축하해요! 친구를 찾았어요!']}
 };
 const get=(level,lesson)=>({...worlds[level],...(level===1&&lesson.day===1?{
   name:'숲속 구조대',icon:'🌳',reward:'토끼 구조의 보물',rewardIcon:'🐰',stops:[['🐕','강아지 친구'],['🐾','탐색 단서'],['🌲','숲길'],['🐰','구조 성공']],voice:['첫 번째 단서를 찾았어요!','탐색 단서를 모았어요!','숲길 단서를 얻었어요!','축하해요! 구조 보물을 얻었어요!']
 }:{}),destination:lesson.title,weekly:lesson.assessment,final:lesson.day===20});
 function create(level,lesson){return {world:get(level,lesson),level,day:lesson.day,found:[],ids:new Set(),bonus:0,last:null}}
 function award(q,m){
   if(m.opening)return null;
   if(m.bonus){
     if(q.ids.size<4)return null;
     q.bonus++;
     return {note:q.bonus===5?'별 5개! 보너스 탐험 성공!':'보너스 별 '+q.bonus+'개',voice:q.bonus===5?'보너스 별도 다섯 개를 모았어요!':null};
   }
   if(!Number.isInteger(m.baseIndex)||q.ids.has(m.baseIndex))return null;
   q.ids.add(m.baseIndex);q.found.push({visual:m.visual,scene:m.scene});q.last=m.scene;
   const n=q.ids.size,w=q.world;
   if(n===5)return {note:'완벽한 탐험! 단서 5개 모두 발견!',voice:'모든 단서를 찾았어요! 완벽해요!'};
   if(n===4)return {note:w.reward+'!',voice:q.day===20?'축하해요! 마지막 탐험 성공!':w.voice[n-1]};
   return {note:w.stops[n-1][1]+' 획득!',voice:w.voice[n-1]};
 }
 const node=id=>document.getElementById(id);
 function render(q,reward=null){
   const w=q.world,n=q.ids.size;
   node('starterQuest').setAttribute('data-world',String(q.level));
   node('starterQuest').setAttribute('data-win',n>=4?'true':'false');
   node('questWorld').textContent=w.icon+' '+w.name;
   node('questDestination').textContent=w.destination;
   node('questCount').textContent=n===5?'완벽 5/5':n>=4?'보물 획득!':'단서 '+n+'/4';
   node('questTrack').setAttribute('aria-valuenow',String(Math.min(n,4)));
   node('questTrack').style.width=Math.min(100,n/4*100)+'%';
   for(let i=0;i<4;i++){
     const open=n>i,active=n===i;
     node('questStop'+i).setAttribute('data-state',open?'open':active?'active':'locked');
     node('questIcon'+i).textContent=open||i<3?w.stops[i][0]:'🔒';
     node('questLabel'+i).textContent=w.stops[i][1];
     node('questPip'+i).textContent=open?'●':'○';
   }
   for(let i=0;i<5;i++){
     const token=node('questToken'+i),item=q.found[i];
     token.textContent=item?item.visual:'·';
     token.setAttribute('data-found',item?'true':'false');
     token.setAttribute('aria-label',item?'발견한 단서 '+item.scene:'아직 닫힌 단서');
   }
   node('questGoal').textContent=n===5?'🌟 완벽한 탐험!':n>=4?w.rewardIcon+' '+w.reward+'!':w.stops[n][0]+' '+w.stops[n][1]+'까지 1개';
   node('questLast').textContent=reward?reward.note:q.last?'최근 발견: '+q.last:'영어로 답하면 단서가 열려요.';
   node('questBonus').textContent=n>=4?'별 '+q.bonus+'개':'';
   node('questBonus').hidden=n<4;
 }
 return {get,create,award,render};
})();

let quest=null;
const lines = [
  '맞았어요! 잘했어요!', '정답이에요! 좋아요!', '바로 그거예요!', '네, 딱 맞았어요!',
  '잘했어요! 정답이에요!', '맞아요! 멋져요!', '좋아요! 바로 그거예요!', '정확해요! 잘했어요!',
  '와, 맞혔어요!', '정답이에요! 멋져요!', '그렇죠! 잘했어요!', '맞아요! 아주 좋아요!', '와, 근사해요!', '좋은 대답이에요!', '정말 잘했어요!', '멋진 영어예요!', '바로 정답이에요!', '한 걸음 더 성장했어요!', '좋아요, 자신 있게!', '훌륭해요!'
];
let days, day, queue, index, solved, wrong, reviews, misses, handled, earned, elapsed, openingCount=0;
let solvedBase=new Set(),skipped=false,score=0,lastGame="",completionTimer;
let session = null, paused = false, loaded = false, phase = 'idle', pending = null;
let clockStart = null, clockTimer, nextTimer, turnSeq = 0, praiseIndex = 0, audioContext;
let voiceRoute=null;
// Clean only the live teacher's incoming stream. The original greeting video,
// microphone track, voice identity and speech recognition remain unchanged.
function releaseVoiceRoute(){
  const r=voiceRoute;voiceRoute=null;
  if(!r)return;
  if(r.onState)r.context.removeEventListener('statechange',r.onState);
  for(const node of r.nodes)try{node.disconnect();}catch{}
  r.destination?.stream?.getTracks().forEach(t=>t.stop());
}
function connectTeacherVoice(s,stream){
  releaseVoiceRoute();
  audio.volume=1;audio.muted=false;
  s.remoteStream=stream;
  // Play the original stream if Web Audio is unavailable or suspended.
  if(!audioContext||audioContext.state!=='running'){
    audio.srcObject=stream;return false;
  }
  const c=audioContext,nodes=[];
  let destination;
  try{
    const source=c.createMediaStreamSource(stream);nodes.push(source);
    const high=c.createBiquadFilter();nodes.push(high);
    high.type='highpass';high.frequency.value=90;high.Q.value=.707;
    const low=c.createBiquadFilter();nodes.push(low);
    low.type='lowpass';low.frequency.value=9500;low.Q.value=.707;
    const presence=c.createBiquadFilter();nodes.push(presence);
    presence.type='peaking';presence.frequency.value=2400;presence.Q.value=.9;presence.gain.value=1.5;
    // Soft compression lifts quieter syllables without a hard noise gate.
    // Keep attacks/releases gentle so the first and final consonants survive.
    const comp=c.createDynamicsCompressor();nodes.push(comp);
    comp.threshold.value=-24;comp.knee.value=18;comp.ratio.value=2.2;
    comp.attack.value=.008;comp.release.value=.20;
    const gain=c.createGain();nodes.push(gain);gain.gain.value=1.65;
    const limiter=c.createDynamicsCompressor();nodes.push(limiter);
    limiter.threshold.value=-3;limiter.knee.value=0;limiter.ratio.value=20;
    limiter.attack.value=.003;limiter.release.value=.12;
    destination=c.createMediaStreamDestination();nodes.push(destination);
    for(let i=0;i<nodes.length-1;i++)nodes[i].connect(nodes[i+1]);
    const route={s,context:c,nodes,destination,onState:null};
    route.onState=()=>{
      if(voiceRoute!==route||!valid(s)||c.state==='running')return;
      // A phone may suspend Web Audio when focus changes. Keep speech audible.
      releaseVoiceRoute();audio.srcObject=stream;
      audio.play().catch(()=>{if(valid(s))waitForSound(s,pending);});
    };
    c.addEventListener('statechange',route.onState);
    voiceRoute=route;audio.srcObject=destination.stream;
    return true;
  }catch{
    releaseVoiceRoute();
    for(const node of nodes)try{node.disconnect();}catch{}
    destination?.stream?.getTracks().forEach(t=>t.stop());
    audio.srcObject=stream;return false;
  }
}
const current = () => queue[index];
const greetingCard=()=>({opening:'greeting',visual:'👋',scene:'시다 선생님',game:'인사',type:'인사',question:'Hello!',expected:'Hello!',answers:['Hello!','Hi!']});
function prepareCards(n){return [greetingCard(),...(n>1?shuffled(days[n-2].missions).slice(0,2).map(m=>({...m,opening:'review',game:'전날 복습',type:'전날 복습'})):[])];}
const track = () => session?.stream?.getAudioTracks()[0];
const valid = s => !!s && s === session;
function saved() {
  try {
    const list = JSON.parse(localStorage.getItem(STORE) || '{}').done;
    return Array.isArray(list) ? [...new Set(list.filter(n => Number.isInteger(n) && n>=1 && n<=60))] : [];
  } catch { return []; }
}
function status(text, mode='') {
  $('status').textContent = text;
  $('faceStatus').textContent = session ? '모모 AI 튜터 · 수업 중' : '모모 AI 튜터 · 연결 전';
  $('status').classList.toggle('err', mode === 'error');
  $('ring').className = 'pulse ' + mode;
}
function feedback(text='', style='') {
  $('missionResult').className = 'missionResult ' + style;
  $('missionResult').textContent = text;
}
function displayTime() {
  const seconds = Math.floor(total()/1000);
  const format = n => String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  $('clock').textContent = '남은 시간 '+format(600-seconds);
}
function total() {
  return Math.min(LIMIT, elapsed + (clockStart===null ? 0 : performance.now()-clockStart));
}
function pauseTime() {
  elapsed=total(); clockStart=null;
}
function resumeTime() {
  if (session && !session.muted && clockStart===null) clockStart=performance.now();
}
function clearPending() {
  if(pending){clearTimeout(pending.timer);clearTimeout(pending.drainTimer);}
  pending=null;
}
function controls() {
  const ready = phase==='listen';
  const enabled = ready && session && !session.muted;
  if (track()) track().enabled=!!enabled;
  $('mute').disabled=!ready;
  $('repeat').disabled=!ready || session.muted;
  $('mute').textContent=session?.muted?'🎤 마이크 켜기':'🔇 마이크 끄기';
  $('nextMission').hidden=phase!=='manual';
  $('nextMission').disabled=phase!=='manual';
  $('start').disabled=!!session || !loaded;
  $('chatSection').hidden=!session;
  $('course').disabled=$('day').disabled=!!session;
  $('lessonPicker').hidden=!!session;
  document.body.classList.toggle('is-playing',!!session);
}
function shuffled(cards) {
  const a=cards.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function replenish() {
  if(storyDay()){
    // Finish the varied story-specific recap before any spaced repeat.
    const used=new Set(queue.map(m=>m.question));
    const recent=new Set(queue.slice(-8).map(m=>m.question));
    const fresh=STORY_BONUS.filter(m=>!used.has(m.question));
    const cards=fresh.length?fresh:shuffled([...STORY_BASE,...STORY_BONUS].filter(m=>!recent.has(m.question)));
    queue.push(...cards.map(m=>({...m,bonus:true,type:'보너스 복습'})));
    return;
  }
  // Only material from today's lesson or earlier; repeat missed base cards before bonus.
  const pool=days.slice(0,day).flatMap(d=>d.missions);
  const fresh=shuffled(pool.filter(m=>!queue.slice(-5).some(q=>q.scene===m.scene)));
  const batch=(fresh.length?fresh:shuffled(pool)).slice(0,8);
  queue.push(...batch.map(m=>({...m,bonus:true,type:'보너스 복습'})));
}
function photoURL(m) {
  return (m.photo==='momo-tiger-card.webp'?'/':'/starter-original-photos/')+m.photo;
}
function renderStoryMedia(m){
  const video=$('storyVideo'),img=$('missionPhoto'),fallback=$('missionFallback');
  const clip=m.storyClip||(m.opening==='greeting'?'dog':null);
  video.pause();video.hidden=true;video.onloadeddata=null;video.onerror=null;
  if(!storyDay()||!clip){video.removeAttribute('src');video.load();return false;}
  const active=()=>current()===m&&storyDay();
  const base='/story-media/'+clip;
  video.muted=true;video.defaultMuted=true;video.playsInline=true;
  let posterFailed=false,videoFailed=false;
  const failIfBoth=()=>{if(active()&&posterFailed&&videoFailed){
    fallback.hidden=false;fallback.textContent='영상을 불러오지 못했어요.';
    if(session)interrupt(session,'동화 영상을 불러오지 못했어요.');
  }};
  fallback.hidden=true;img.hidden=false;img.alt='동화 장면';
  img.onerror=()=>{if(active()){posterFailed=true;failIfBoth();}};
  img.src=base+'.jpg';
  $('missionVisual').setAttribute('aria-label','숲속 동화 실사 장면');
  video.onerror=()=>{if(active()){videoFailed=true;video.hidden=true;img.hidden=false;failIfBoth();}};
  video.onloadeddata=()=>{
    if(!active())return;
    video.hidden=false;img.hidden=true;fallback.hidden=true;
    video.play().catch(()=>{if(active()){videoFailed=true;video.hidden=true;img.hidden=false;failIfBoth();}});
  };
  video.src=base+'.mp4';video.load();
  $('missionScene').textContent='동화 장면을 보고 영어로 대답하세요.';
  return true;
}
function render() {
  const m=current(), count=saved().filter(n=>n>offset&&n<=offset+20).length;
  $('levelBadge').textContent='LEVEL '+level;
  $('lessonLabel').textContent='왕초보 '+level+'단계 · '+day+'회 · '+lessonAt(day).title;
  $('progressLabel').textContent=count+' / 20회 완료';
  $('lessonTitle').textContent=lessonAt(day).title;
  $('lessonTarget').textContent=target+' · '+(saved().includes(offset+day)?'복습':'10분 수업');
  $('day').value=String(day);
  $('missionKind').textContent=m.opening?m.type:days[day-1].assessment&&!m.bonus?'주차 보물찾기':m.retry?'다시 도전':m.type;
  $('missionCounter').textContent=m.opening==='greeting'?'인사':m.opening==='review'?'전날 복습 '+index+' / '+(openingCount-1):m.bonus?'보너스':m.retry?'재도전':'기본 '+(m.baseIndex+1)+' / 5';
  $('missionQuestion').textContent=m.question;
  $('missionScene').textContent=m.opening==='greeting'?'시다 선생님':m.answerType==='name'?'사진을 보고 영어로 말하세요.':'사진을 보고 영어로 대답하세요.';
  $('missionScore').textContent=score+'점 · '+solvedBase.size+'/5';
  StarterQuest.render(quest);
  if(renderStoryMedia(m))return;
  const img=$('missionPhoto');
  if(m.opening==='greeting'){img.hidden=true;img.removeAttribute('src');$('missionFallback').hidden=false;$('missionFallback').textContent='👋';$('missionVisual').setAttribute('aria-label','시다와 인사');return;}
  img.alt='퀴즈 사진';
  $('missionVisual').setAttribute('aria-label','오늘의 퀴즈 사진');
  $('missionFallback').hidden=true;img.hidden=false;
  img.onerror=()=>{if(current()===m){img.hidden=true;$('missionFallback').hidden=false;$('missionFallback').textContent=m.visual;}};
  img.src=photoURL(m);
  if(queue[index+1]?.photo) new Image().src=photoURL(queue[index+1]);
}
function selectDay(n) {
  if(session)return;
  clearTimeout(completionTimer);
  day=n;const opening=prepareCards(n);openingCount=opening.length;
  const lesson=lessonAt(n);
  queue=[...opening,...(storyDay()?lesson.missions:shuffled(lesson.missions)).map((m,i)=>({...m,baseIndex:i}))];
  solvedBase=new Set();score=0;lastGame='';skipped=false;quest=StarterQuest.create(level,lesson);
  index=0;solved=0;wrong=reviews=misses=0;
  elapsed=0;earned=false;paused=false;phase='idle';handled=new Set();
  $('start').textContent='🎤 10분 탐험 시작';$('lessonPicker').open=false;
  feedback();render();displayTime();controls();
  status(storyDay()?'시다와 함께 잃어버린 토끼를 찾아요!':'영어로 답해 단서 4개를 모아 보물을 찾아요!');
}
function nextLesson(done,completed) {
  const local=done.filter(n=>n>offset&&n<=offset+20).map(n=>n-offset);
  const following=days.find(d=>d.day>completed&&!local.includes(d.day)) || days.find(d=>!local.includes(d.day));
  return following?{level,day:following.day}:{level:level+1,day:1};
}
function finish() {
  const required=4, completed=day, finalScore=score, finalSolved=solvedBase.size;
  if(!session)return;
  const passed=finalSolved>=required;
  if(!passed){disconnect(false);selectDay(completed);status('오늘 '+finalScore+'점. 단서 4개를 모으면 보물을 발견해요. 다시 도전해요.','error');return;}
  const done=saved(),key=offset+completed;
  if(!done.includes(key))done.push(key);
  try {
    localStorage.setItem(STORE,JSON.stringify({done:done.sort((a,b)=>a-b)}));
    if(!saved().includes(key))throw Error();
  } catch {disconnect(false);status('진도를 저장하지 못했어요. 저장 설정을 확인해 주세요.','error');return;}
  const next=nextLesson(done,completed);
  // Close the voice connection only after the final praise has drained.
  phase='closing';controls();pauseTime();
  status(quest.world.reward+'! '+finalScore+'점 · '+finalSolved+'/5 정답','active');
  function move(){
    disconnect(false);
    status('수업 완료! '+finalScore+'점. 다음 수업으로 이동합니다.','active');
    completionTimer=setTimeout(()=>{
      if(next.level!==level)location.assign('/move/?level='+next.level+'&day=1');
      else {selectDay(next.day);history.replaceState(null,'','/move/?level='+level+'&day='+day);status(completed+'회 탐험 완료! 다음은 '+days[day-1].title+'입니다.','active');}
    },1800);
  }
  session.finishMove=move;
  requestVoice('closing',storyDay()?'아기 토끼가 친구를 찾았어요! 영어로 도와줘서 고마워요. 정말 멋진 구조대예요!':'와, 오늘의 탐험 성공! 정말 멋져요. 다음 탐험에서 만나요!');
}
function tick() {
  displayTime();
  if(session && total()>=LIMIT && ['listen','countdown','manual'].includes(phase)&&!pending)finish();
}
function disconnect(canResume) {
  const s=session;session=null;
  pauseTime();clearInterval(clockTimer);clearInterval(nextTimer);clearPending();
  clearTimeout(s?.connectTimeout);clearTimeout(s?.answerTimeout);clearTimeout(s?.retryTimer);clearTimeout(s?.silenceTimer);
  s?.abort.abort();
  if(s?.dc) {s.dc.onclose=s.dc.onmessage=s.dc.onopen=s.dc.onerror=null;s.dc.close();}
  if(s?.pc){s.pc.onconnectionstatechange=s.pc.ontrack=null;s.pc.close();}
  s?.stream?.getTracks().forEach(t=>{t.onended=null;t.stop();});
  audio.pause();audio.srcObject=null;releaseVoiceRoute();$('storyVideo').pause();
  $('sound').hidden=true;
  paused=canResume;phase='idle';
  $('start').textContent=paused?'🔁 남은 탐험 이어하기':'🎤 10분 탐험 다시 시작';
  document.body.classList.remove('celebrating');
  feedback();controls();displayTime();
}
function interrupt(s,reason) {
  if(!valid(s))return;
  if(s.finishMove){s.finishMove();return;}
  disconnect(true);status(reason+' 이어하기를 눌러 주세요.','error');
}
function clean(x){return String(x||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z가-힣' ]/g,' ').replace(/\s+/g,' ').trim();}
function judge(text,m) {
  const answer=clean(text);
  if(!answer)return null;
  if(m.opening==='greeting')return /^(?:hello|hi|hey|good morning|good afternoon|good evening)(?: sida| there)?$/.test(answer);
  if(m.answerType==='name'){
    const aliases={dog:['dog','puppy'],cat:['cat','kitten'],rabbit:['rabbit','bunny'],chicken:['chicken','hen','rooster'],chimpanzee:['chimpanzee','chimp'],shirt:['shirt','t shirt','tshirt'],phone:['phone','cell phone','mobile phone'],donut:['donut','doughnut'],sofa:['sofa','couch'],bicycle:['bicycle','bike'],gift:['gift','present']};
    const noun=answer.replace(/^(?:it is|it's|this is|that's|that is) /,'').replace(/^(?:a|an|the) /,'');
    return (aliases[m.expected]||[m.expected]).includes(noun);
  }
  const yes=['yes','yeah','yep','yup','예스','예쓰'],no=['no','nope','노','노우'];
  const parts=answer.split(' ');let lead=null,phrase=answer;
  if(yes.includes(parts[0])||no.includes(parts[0])){
    lead=yes.includes(parts[0]);phrase=parts.slice(1).join(' ');
    if(!phrase||parts.every(w=>(lead?yes:no).includes(w)))return level===1?lead===m.correct:false;
  }
  const there=/there/.test(m.expected);
  const noun=clean(m.question).replace(/^is (?:it|this|there) /,'').replace(/^is /,'').replace(/ in the picture$/,'');
  const pos=there?['there is',"there's"]:['it is',"it's"];
  const neg=there?["there isn't",'there isnt','there is not']:["it isn't",'it isnt','it is not',"it's not",'its not'];
  const positive=pos.some(x=>phrase===x||phrase===x+' '+noun);
  const negative=neg.some(x=>phrase===x||phrase===x+' '+noun);
  if(!positive&&!negative)return null;
  if(lead!==null&&lead!==positive)return false;
  return positive===m.correct;
}
function celebrate() {
  const panel=$('missionBoard');
  const colors=['#2f63ec','#e76348','#0eaa88','#f6be32','#8454df'];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && panel.animate){
    for(let i=0;i<34;i++){
      const flake=document.createElement('i');
      flake.className='spark';flake.setAttribute('aria-hidden','true');panel.append(flake);
      const dx=(i%2?1:-1)*(15+Math.random()*145),dy=25+Math.random()*110;
      const animation=flake.animate([
        {transform:'translate(0,0)',background:colors[i%5],opacity:1},
        {transform:'translate('+dx+'px,-'+dy+'px) rotate(170deg)',opacity:1,offset:0.5},
        {transform:'translate('+dx*1.4+'px,85px) rotate(420deg)',background:colors[i%5],opacity:0}
      ],{duration:720+Math.random()*320,easing:'ease-out'});
      animation.onfinish=()=>flake.remove();
    }
  }
  // Visual celebration only; no synthesized chime overlaps Sida’s speech.
}
function armSilence(){
  if(!session)return;
  const s=session;clearTimeout(s.silenceTimer);
  if(!s.muted)s.silenceTimer=setTimeout(()=>{if(valid(s)&&phase==='listen'&&!s.muted)repeatUnclear();},9000);
}
function listen() {
  phase='listen';controls();armSilence();
  if(!session.muted)resumeTime();
  status(session.muted?'마이크를 켜면 수업이 이어집니다.':reviews?'정답을 따라 말해 보세요.':'이제 영어로 대답하세요.',session.muted?'':'active');
}
function requestVoice(kind,script,retry=0) {
  const s=session;
  if(!valid(s)||s.dc?.readyState!=='open')return interrupt(s,'음성 연결이 끊겼어요.');
  if(pending)return;
  clearTimeout(s.silenceTimer);clearTimeout(s.answerTimeout);
  if(s.blocked){waitForSound(s,{kind,script,retry});return;}
  phase=kind;controls();
  const key='starter-'+(++turnSeq);
  const speech=pending={key,id:null,kind,script,done:false,played:false,retry};
  status(kind==='question'?'질문을 들어 보세요.':kind==='praise'?'정답이에요!':kind==='closing'?'수업 완료!':'시다 선생님이 말하고 있어요.','speaking');
  const instructions='다음 따옴표 안의 내용만 그대로 한 번 읽으세요. 밝고 맑은 목소리로 활기차고 또렷하게, 일정한 크기와 자연스러운 호흡으로 말하세요. 속삭이거나 끝을 흐리지 말고, 불필요한 감탄사, 허밍, 숨소리 또는 효과음을 덧붙이지 마세요. 말이나 인사를 더하지 마세요. 영어 질문은 관사와 끝소리까지 자연스럽게 읽고 멈추세요. “'+script+'”';
  speech.timer=setTimeout(()=>{if(valid(s)&&pending===speech)voiceFailed(speech);},18000);
  try{
    s.dc.send(JSON.stringify({type:'response.create',response:{
      conversation:'none',input:[],metadata:{turn:key},output_modalities:['audio'],instructions
    }}));
  } catch { interrupt(s,'음성 요청이 끊겼어요.'); }
}
function voiceFailed(turn) {
  if(!session||pending!==turn)return;
  clearPending();pauseTime();
  if(turn.id)session.finished.add(turn.id);
  if(session.dc.readyState==='open'){
    if(!turn.done&&turn.id)session.dc.send(JSON.stringify({type:'response.cancel',response_id:turn.id}));
    if(!turn.played)session.dc.send(JSON.stringify({type:'output_audio_buffer.clear'}));
  }
  if(turn.retry<1) {
    const s=session;
    status('재생이 끊겼어요. 한 번 더 들려드릴게요.','error');
    clearTimeout(s.retryTimer);
    s.retryTimer=setTimeout(()=>{if(valid(s))requestVoice(turn.kind,turn.script,turn.retry+1);},600);
  } else if(turn.kind==='closing'&&session.finishMove){
    session.finishMove();
  } else if(['praise','skip'].includes(turn.kind)){
    countdown();
  } else {
    interrupt(session,'음성 재생이 멈춰 시간을 일시 정지했어요.');
  }
}
function speechFinished(turn) {
  if(!turn.done||!turn.played||pending!==turn||turn.draining)return;
  turn.draining=true;
  const complete=()=>{
    if(!session||pending!==turn)return;
    session.finished.add(turn.id);clearPending();
    if(turn.kind==='closing'){session.finishMove?.();return;}
    if(['praise','skip'].includes(turn.kind)){countdown();return;}
    listen();
  };
  // The audio filter chain has a small processing delay. Keep the microphone
  // muted until the final syllable has drained, without cutting the voice off.
  if(voiceRoute?.s===session)turn.drainTimer=setTimeout(complete,150);
  else complete();
}
function ask() {
  feedback();const m=current();
  let script=m.question;
  if(storyDay()&&m.opening==='greeting')script='안녕하세요! 모모톡의 영어 선생님 시다입니다. 숲에서 아기 토끼가 길을 잃었어요. 우리 함께 찾아봐요! 영어로 인사해 볼까요? Hello!';
  else if(m.opening==='greeting')script='안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘은 '+quest.world.destination+' 탐험이에요! Hello!';
  else if(storyDay()&&m.storyClip){
    script=(m.retry?'놓친 단서를 다시 찾아요. ':m.narration+' ')+(m.baseIndex===0?'Yes 또는 No로 대답해요. ':'')+m.question;
  }
  else if(m.opening==='review')script='어제 배운 표현을 다시 말해 볼까요? '+m.question;
  else if(m.retry)script='다시 단서를 찾아볼까요? '+m.question;
  else if(m.baseIndex===0){lastGame=m.type;script='영어로 답하고 단서를 찾아요! '+m.question;}
  else if(lastGame!==m.type){
    lastGame=m.type;
    script=({ '사진 탐정':'사진을 자세히 볼까요? ', '시다 말 확인':'시다의 말이 맞는지 확인해 볼까요? ', '보물 미션':'보물 미션에 도전해요! ', '이름 찾기':'사진 속 이름을 영어로 말해 볼까요? ', '보너스 복습':'보너스 별을 찾아봐요! ' }[m.type]||'')+m.question;
  }
  requestVoice('question',script);
}
function review() {
  feedback('따라 말하기 '+(4-reviews)+' / 3');
  requestVoice('review','따라 말해 보세요. '+current().expected);
}
function explain(repeat=false) {
  const m=current();
  if(m.opening==='greeting'){requestVoice('hint','저와 영어로 인사해 볼까요? Hello!');return;}
  const hint=repeat?(storyDay()?'동화 장면을 다시 볼까요? ':'사진을 다시 볼까요? '):'괜찮아요. 한 번 더 해 볼까요? ';
  requestVoice('hint',hint+m.hint+' '+(level===2?'Yes, it is. 또는 No, it isn’t.로 대답해 보세요. ':level===3&&m.answerType!=='name'?(/there/.test(m.expected)?'Yes, there is. 또는 No, there isn’t.로 대답해 보세요. ':'Yes, it is. 또는 No, it isn’t.로 대답해 보세요. '):'')+m.question);
}
function deferCard(){
  const m=current();
  if(Number.isInteger(m.baseIndex)&&!m.retry&&!solvedBase.has(m.baseIndex))queue.push({...m,retry:true});
  earned=true;skipped=true;phase='skip';controls();
  feedback('괜찮아요. 다음에 다시 도전해요.');
  requestVoice('skip','괜찮아요, 다음 문제에서 다시 도전해요!');
}
function repeatUnclear(text='') {
  if(!session||phase!=='listen'||session.muted||earned)return;
  clearTimeout(session.silenceTimer);clearTimeout(session.answerTimeout);
  // Recognition failure/silence is not an incorrect answer and does not deduct points.
  if(++misses>=3){deferCard();return;}
  if(reviews)review();
  else if(misses===2||/no idea|don[’']?t know|모르겠/i.test(text))explain(true);
  else requestVoice('unclear','잘 못 들었어요. 천천히 다시 말해 주세요. '+current().question);
}
function answer(text) {
  if(!session||phase!=='listen'||session.muted||earned)return;
  clearTimeout(session.answerTimeout);clearTimeout(session.silenceTimer);
  const ok=judge(text,current());
  if(ok===null){repeatUnclear(text);return;}
  misses=0;
  if(reviews){
    if(ok && --reviews===0){wrong=0;ask();return;}
    if(!ok && ++wrong>=3){deferCard();return;}
    review();return;
  }
  if(!ok){
    if(++wrong>=3){reviews=3;wrong=0;review();}
    else explain();
    return;
  }
  const m=current();
  if(Number.isInteger(m.baseIndex)&&!solvedBase.has(m.baseIndex)){solvedBase.add(m.baseIndex);solved=solvedBase.size;score=solved*20;$('missionScore').textContent=score+'점 · '+solved+'/5';}
  const reward=StarterQuest.award(quest,m);StarterQuest.render(quest,reward);
  earned=true;skipped=false;phase='praise';controls();
  celebrate();feedback('정답이에요!','correct');
  requestVoice('praise',lines[praiseIndex++%lines.length]+(reward?.voice?' '+reward.voice:''));
}
function countdown() {
  phase='countdown';controls();resumeTime();
  const deadline=performance.now()+(current().opening?1000:3000);
  status('잠시 후 다음 문제가 시작됩니다.');
  const update=()=>{
    if(!session||phase!=='countdown')return;
    const left=Math.ceil((deadline-performance.now())/1000);
    if(left<=0){advance();return;}
    feedback('다음 문제까지 '+left+'초',skipped?'':'correct');
  };
  clearInterval(nextTimer);update();nextTimer=setInterval(update,100);
}
function advance() {
  if(!session || !earned || !['manual','countdown'].includes(phase))return;
  clearInterval(nextTimer);
  earned=false;skipped=false;wrong=reviews=misses=0;
  index++;
  if(index>=queue.length)replenish();
  render();ask();
}
function receive(s,e) {
  if(!valid(s))return;
  const turn=pending;
  if(e.type==='input_audio_buffer.speech_started' && e.item_id) {
    if(phase!=='listen'||s.muted||earned)handled.add(e.item_id);
    else s.items.set(e.item_id,turnSeq);
  }
  if(e.type==='input_audio_buffer.speech_started'&&phase==='listen'&&!s.muted) {
    clearTimeout(s.silenceTimer);
    clearTimeout(s.answerTimeout);s.answerTimeout=setTimeout(()=>{if(valid(s)&&phase==='listen'&&!s.muted){if(e.item_id)handled.add(e.item_id);repeatUnclear();}},18000);
    status('듣고 있어요.','active');return;
  }
  if(e.type==='input_audio_buffer.speech_stopped'&&phase==='listen'&&!s.muted){
    if(e.item_id&&handled.has(e.item_id))return;
    if(e.item_id&&s.items.get(e.item_id)!==turnSeq)return;
    status('답변을 확인하고 있어요.');
    clearTimeout(s.answerTimeout);
    s.answerTimeout=setTimeout(()=>{
      if(e.item_id)handled.add(e.item_id);
      if(valid(s)&&phase==='listen'&&!s.muted)repeatUnclear();
    },8000);
    return;
  }
  if(e.type==='conversation.item.input_audio_transcription.completed'||e.type==='conversation.item.input_audio_transcription.failed'){
    const id=e.item_id||e.event_id;
    if(id && handled.has(id))return;
    if(id)handled.add(id);
    if(s.items.has(id)&&s.items.get(id)!==turnSeq)return;
    if(!id||!s.items.has(id))return;
    answer(e.type.endsWith('.completed')?e.transcript:'');return;
  }
  if(e.type==='error'){
    if(/cancel|buffer_clear/.test(e.error?.code||''))return;
    if(turn)voiceFailed(turn);else if(phase==='listen')interrupt(s,'음성 연결 오류가 발생했어요.');
    return;
  }
  if(!turn)return;
  const id=e.response?.id||e.response_id;
  if(!id||s.finished.has(id))return;
  if(e.type==='response.created'){
    if(e.response.metadata?.turn && e.response.metadata.turn!==turn.key){s.finished.add(id);return;}
    if(!turn.id)turn.id=id;
    return;
  }
  if(id!==turn.id)return;
  if(e.type==='response.done'){
    if(e.response.status!=='completed'){turn.done=true;voiceFailed(turn);return;}
    turn.done=true;
  }else if(e.type==='output_audio_buffer.stopped'){
    turn.played=true;
  }else return;
  speechFinished(turn);
}
function explainError(e) {
  if(e.name==='NotAllowedError'||e.name==='SecurityError')return '마이크 권한을 허용한 뒤 다시 시작하세요.';
  if(e.name==='NotFoundError'||e.name==='DevicesNotFoundError')return '마이크를 찾을 수 없어요. 연결 상태를 확인해 주세요.';
  if(e.name==='NotReadableError')return '다른 앱에서 마이크를 사용 중인지 확인해 주세요.';
  if(e.name==='AbortError'||e.name==='TimeoutError')return '연결 시간이 초과됐어요. 다시 시작해 주세요.';
  return e.notice||'음성 연결에 실패했어요. 네트워크를 확인하고 다시 시작해 주세요.';
}
function failure(notice){return Object.assign(new Error(notice),{notice});}
function waitForSound(s,turn) {
  s.blocked=true;
  if(turn){
    s.deferred=turn;
    if(turn.id)s.finished.add(turn.id);
    try{if(s.dc?.readyState==='open'){if(turn.id&&!turn.done)s.dc.send(JSON.stringify({type:'response.cancel',response_id:turn.id}));s.dc.send(JSON.stringify({type:'output_audio_buffer.clear'}));}}catch{}
    clearPending();
    phase='sound';
  }
  pauseTime();controls();
  $('sound').hidden=false;
  status('선생님 목소리를 들으려면 소리 켜기를 눌러 주세요.');
}
async function start() {
  if(session||!loaded)return;
  clearTimeout(completionTimer);
  if(!paused)selectDay(day);else if(storyDay())render();
  const s=session={abort:new AbortController(),muted:false,finished:new Set(),items:new Map()};
  phase='connecting';controls();
  $('lessonTutorVideo')?.pause();$('lessonPicker').open=false;
  window.scrollTo(0,0);
  status('마이크와 시다 선생님을 연결하고 있어요.');
  try{
    if(!isSecureContext||!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)throw failure('최신 Chrome 또는 Safari에서 다시 열어 주세요.');
    try{
      audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
      audioContext.resume().catch(()=>{});
    }catch{}
    // Request the microphone before creating a billable voice connection.
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(!valid(s)){stream.getTracks().forEach(t=>t.stop());return;}
    s.stream=stream;
    const mic=track();mic.enabled=false;
    mic.onended=()=>interrupt(s,'마이크 연결이 끊겼어요.');
    s.connectTimeout=setTimeout(()=>interrupt(s,'연결 시간이 초과됐어요.'),30000);
    const signal=s.abort.signal;
    const r=await fetch('/api/realtime-token',{method:'POST',signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({course:level,day})});
    if(!valid(s))return;
    if(!r.ok)throw failure('선생님과 연결하지 못했어요. 잠시 뒤 다시 시작해 주세요.');
    const data=await r.json();if(!valid(s))return;
    if(!data.value)throw failure('수업 연결 정보를 다시 확인해 주세요.');
    const pc=s.pc=new RTCPeerConnection();
    pc.addTrack(mic,stream);
    pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState))interrupt(s,'연결이 끊겨 시간을 멈췄어요.');};
    pc.ontrack=e=>{
      if(!valid(s))return;
      const stream=e.streams[0]||new MediaStream([e.track]);
      connectTeacherVoice(s,stream);
      audio.play().catch(()=>{if(valid(s))waitForSound(s,pending);});
    };
    const dc=s.dc=pc.createDataChannel('oai-events');
    dc.onmessage=e=>{let msg;try{msg=JSON.parse(e.data);}catch{return;}receive(s,msg);};
    dc.onclose=()=>interrupt(s,'연결이 끊겨 시간을 멈췄어요.');
    dc.onerror=()=>interrupt(s,'음성 데이터 연결을 확인해 주세요.');
    dc.onopen=()=>{
      if(!valid(s)||phase!=='connecting')return;
      clearTimeout(s.connectTimeout);
      clockTimer=setInterval(tick,250);displayTime();
      if(earned)countdown();else if(reviews)review();else ask();
    };
    const offer=await pc.createOffer();if(!valid(s))return;
    await pc.setLocalDescription(offer);if(!valid(s))return;
    const response=await fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',signal,headers:{Authorization:'Bearer '+data.value,'Content-Type':'application/sdp'},body:pc.localDescription.sdp});
    if(!response.ok)throw failure('음성 수업에 연결하지 못했어요. 잠시 뒤 다시 시작해 주세요.');
    const sdp=await response.text();
    if(valid(s))await pc.setRemoteDescription({type:'answer',sdp});
  }catch(e){
    if(!valid(s))return;
    disconnect(paused||elapsed>0);status(explainError(e),'error');
  }
}
$('start').onclick=start;
$('end').onclick=()=>{
  disconnect(false);selectDay(day);status('수업을 종료했어요. 이번 수업은 완료로 기록하지 않았습니다.');
};
$('repeat').onclick=()=>{
  if(phase!=='listen'||session.muted)return;
  clearTimeout(session.answerTimeout);
  if(reviews)review();else explain(true);
};
$('mute').onclick=()=>{
  if(phase!=='listen')return;
  session.muted=!session.muted;
  clearTimeout(session.answerTimeout);
  if(session.muted)pauseTime();
  listen();
};
$('sound').onclick=async()=>{
  const s=session;
  if(!s?.blocked)return;
  try {
    if(audioContext?.state==='suspended')await audioContext.resume().catch(()=>{});
    if(!valid(s))return;
    if(s.remoteStream&&!voiceRoute&&audioContext?.state==='running')connectTeacherVoice(s,s.remoteStream);
    await audio.play();
    if(!valid(s))return;
    $('sound').hidden=true;
    s.blocked=false;
    const turn=s.deferred;s.deferred=null;
    if(turn)requestVoice(turn.kind,turn.script,turn.retry);
    else if(phase==='listen'){if(reviews)review();else ask();}
  } catch {if(valid(s))status('브라우저의 소리 권한을 확인해 주세요.','error');}
};
$('nextMission').onclick=()=>{if(phase==='manual')advance();};
$('course').onchange=()=>{if(!session)location.assign('/move/?level='+$('course').value+'&day=1');};
$('day').onchange=()=>{
  if(!session){selectDay(Number($('day').value));history.replaceState(null,'','/move/?level='+level+'&day='+day);}
};
window.addEventListener('pagehide',()=>{if(session)disconnect(true);});
async function boot(){
  try{
    const curriculumPath='/api/curriculum';
    const [r,info]=await Promise.all([curriculumPath,'/api/status'].map(url=>fetch(url,{cache:'no-store',signal:AbortSignal.timeout(16000)})));
    if(!r.ok||!info.ok)throw Error();
    const raw=await r.json();
    days=raw[String(level)]; if(!Array.isArray(days)||days.length!==20)throw Error('missing lesson data');
    $('course').value=String(level);
    const done=saved(),n=Number(new URLSearchParams(location.search).get('day'));
    $('day').replaceChildren(...days.map(d=>new Option(d.week+'주 '+d.weekday+'요일 · '+lessonAt(d.day).title,d.day)));
    loaded=(await info.json()).ready;
    selectDay(Number.isInteger(n)&&n>0&&n<=20?n:days.find(d=>!done.includes(offset+d.day))?.day||1);
    if(!loaded)status('수업 서버를 준비 중입니다. 잠시 후 다시 열어 주세요.','error');
    else { const v=$('lessonTutorVideo'); if(!session&&v&&v.paused&&v.currentTime===0){v.play().catch(()=>{});} }
  }catch{status('수업을 불러오지 못했어요. 새로고침해 주세요.','error');}
}
boot();



