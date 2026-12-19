// MOMO TALK, 2026-11-18 intermediate lesson screen. Keep the original
// topics, order, 20 practice turns and completion keys across both menus.
(() => {
'use strict';
const LESSONS = [{"n":1,"stage":13,"day":1,"topic":"자기소개와 관심사","patterns":["I'm interested in ...","I'm good at ...","I'm not good at ...","My favorite ... is ...","I enjoy ...-ing"]},{"n":2,"stage":13,"day":2,"topic":"일상 습관","patterns":["I usually ...","I often ...","I sometimes ...","I hardly ever ...","I never ..."]},{"n":3,"stage":13,"day":3,"topic":"꿈과 희망","patterns":["I want to ...","I hope to ...","I'd like to ...","I plan to ...","I dream of ...-ing"]},{"n":4,"stage":13,"day":4,"topic":"감정 표현","patterns":["I feel ... when ...","It makes me ...","I'm excited about ...","I'm nervous about ...","I'm proud of ..."]},{"n":5,"stage":13,"day":5,"topic":"취향과 선택","patterns":["I prefer ... to ...","I'd rather ...","I don't mind ...","I can't stand ...","I'm really into ..."]},{"n":6,"stage":13,"day":6,"topic":"공부와 숙제","patterns":["I have trouble with ...","I need help with ...","I'm working on ...","I forgot to ...","I finished ...-ing"]},{"n":7,"stage":13,"day":7,"topic":"수업 중 질문","patterns":["Could you explain ...?","What does ... mean?","How do you spell ...?","How do you pronounce ...?","Could you say that again?"]},{"n":8,"stage":13,"day":8,"topic":"교실 물건과 부탁","patterns":["I'm looking for ...","Do you have ...?","Can I borrow ...?","May I use ...?","I'll give it back ..."]},{"n":9,"stage":13,"day":9,"topic":"학교 규칙","patterns":["We have to ...","We don't have to ...","We're supposed to ...","We're allowed to ...","We aren't allowed to ..."]},{"n":10,"stage":13,"day":10,"topic":"생각과 동의","patterns":["I agree with ...","I disagree with ...","I think ...","In my opinion, ...","That's a good point"]},{"n":11,"stage":13,"day":11,"topic":"친구 알아가기","patterns":["What are you into?","What do you do for fun?","Do you feel like ...-ing?","Why don't we ...?","Let's ..."]},{"n":12,"stage":13,"day":12,"topic":"약속 잡기","patterns":["Are you free ...?","Can you make it ...?","How about ...?","Does ... work for you?","See you ..."]},{"n":13,"stage":13,"day":13,"topic":"첫인상 묘사","patterns":["That sounds ...","It looks ...","It seems ...","You look ...","I feel like ..."]},{"n":14,"stage":13,"day":14,"topic":"감정 설명","patterns":["That's why ...","The reason is ...","I'm glad that ...","I'm sorry that ...","I didn't know that ..."]},{"n":15,"stage":13,"day":15,"topic":"감사와 사과","patterns":["Thanks for ...","Sorry for ...","Don't worry about ...","It's okay to ...","I appreciate ..."]},{"n":16,"stage":13,"day":16,"topic":"가족과 집안일","patterns":["I have to take care of ...","I help ... with ...","It's my turn to ...","I'm in charge of ...","I share ... with ..."]},{"n":17,"stage":13,"day":17,"topic":"등하교와 시간","patterns":["I usually get up at ...","It takes me ... to ...","I'm on my way to ...","I'm running late for ...","I get home around ..."]},{"n":18,"stage":13,"day":18,"topic":"집과 동네","patterns":["There is ... in ...","There are ... near ...","It's next to ...","It's across from ...","It's between ... and ..."]},{"n":19,"stage":13,"day":19,"topic":"음식 주문","patterns":["I'm in the mood for ...","I'm thirsty for ...","I'd like some ...","Can I have ...?","No ... for me, thanks"]},{"n":20,"stage":13,"day":20,"topic":"돈과 가격","patterns":["I spent ... on ...","I saved ... for ...","It costs ...","That's too expensive for me","Do you have anything cheaper?"]},{"n":21,"stage":14,"day":1,"topic":"관심사 질문","patterns":["What kind of ... do you like?","Which ... do you prefer?","Who do you ... with?","Where do you usually ...?","When was the last time you ...?"]},{"n":22,"stage":14,"day":2,"topic":"빈도와 수량","patterns":["How often do you ...?","How long do you ...?","How far is ...?","How much does ... cost?","How many ... do you need?"]},{"n":23,"stage":14,"day":3,"topic":"이유와 차이","patterns":["Why do you think ...?","What makes you ...?","What's wrong with ...?","What's the difference between ... and ...?","What's the best way to ...?"]},{"n":24,"stage":14,"day":4,"topic":"간접 질문","patterns":["Can you tell me where ... is?","Do you know when ... starts?","Could you tell me how to ...?","Do you know who ... is?","Can you explain why ...?"]},{"n":25,"stage":14,"day":5,"topic":"공손한 질문","patterns":["Would you like to ...?","Would you mind ...-ing?","Could I ask you ...?","Is it okay if I ...?","Do you happen to know ...?"]},{"n":26,"stage":14,"day":6,"topic":"지금 하는 일","patterns":["I'm ...-ing right now","I'm not ...-ing anymore","Are you ...-ing now?","What are you ...-ing?","Who are you ...-ing with?"]},{"n":27,"stage":14,"day":7,"topic":"변화와 성장","patterns":["I'm getting ...","It's becoming ...","Things are changing ...","My ... is improving","It's starting to ..."]},{"n":28,"stage":14,"day":8,"topic":"과거와 현재의 습관","patterns":["I used to ...","I didn't use to ...","Did you use to ...?","I'm used to ...-ing","I'm getting used to ...-ing"]},{"n":29,"stage":14,"day":9,"topic":"반복 행동","patterns":["I keep ...-ing","I avoid ...-ing","I practice ...-ing","I spend time ...-ing","I stopped ...-ing"]},{"n":30,"stage":14,"day":10,"topic":"좋은 습관","patterns":["I always make sure ...","I try not to ...","I tend to ...","I make time for ...","I stick to ..."]},{"n":31,"stage":14,"day":11,"topic":"친구와 활동 계획","patterns":["Let's meet at ...","Shall we ...?","Would you rather ... or ...?","We could ...","What if we ...?"]},{"n":32,"stage":14,"day":12,"topic":"옷 쇼핑","patterns":["Can I try ... on?","Do you have this in ...?","I'm looking for a ...","Is this on sale?","Can I pay by ...?"]},{"n":33,"stage":14,"day":13,"topic":"구매와 교환","patterns":["I'll take ...","I'd like to return ...","Could I exchange ...?","Can I get a receipt?","It doesn't fit me"]},{"n":34,"stage":14,"day":14,"topic":"추천하기","patterns":["Can you recommend ...?","What do you suggest?","I'd go with ...","It's worth ...-ing","It's not worth ...-ing"]},{"n":35,"stage":14,"day":15,"topic":"대화 연결","patterns":["That reminds me of ...","Speaking of ...","By the way, ...","Actually, ...","To be honest, ..."]},{"n":36,"stage":14,"day":16,"topic":"길 묻기","patterns":["How do I get to ...?","Go straight until ...","Turn left at ...","Take ... to ...","Get off at ..."]},{"n":37,"stage":14,"day":17,"topic":"거리와 교통","patterns":["It's about ... minutes away","It takes ... by ...","Is ... within walking distance?","I think we're lost","Could you show me on the map?"]},{"n":38,"stage":14,"day":18,"topic":"시간표 묻기","patterns":["What time does ... open?","What time does ... close?","When does ... leave?","When does ... arrive?","Is ... on time?"]},{"n":39,"stage":14,"day":19,"topic":"일정 조율","patterns":["I'm available after ...","I'm busy until ...","I'm free between ... and ...","I have plans for ...","I can make time for ..."]},{"n":40,"stage":14,"day":20,"topic":"연락하기","patterns":["Just in case, ...","Please let me know if ...","I'll text you when ...","Call me as soon as ...","Keep me posted on ..."]},{"n":41,"stage":15,"day":1,"topic":"여행 경험","patterns":["I went to ...","I stayed at ...","I visited ...","I met ...","I tried ... for the first time"]},{"n":42,"stage":15,"day":2,"topic":"추억 이야기","patterns":["I was ... when ...","While I was ...-ing, ...","It happened ... ago","I remember ...-ing","I'll never forget ..."]},{"n":43,"stage":15,"day":3,"topic":"과거의 문제 해결","patterns":["I couldn't ... because ...","I had to ...","I managed to ...","I almost ...","I ended up ...-ing"]},{"n":44,"stage":15,"day":4,"topic":"지나간 감정","patterns":["I was surprised to ...","I was disappointed with ...","I felt proud when ...","It turned out that ...","I learned that ..."]},{"n":45,"stage":15,"day":5,"topic":"실수와 아쉬움","patterns":["I regret ...-ing","I missed ...","I lost ...","I finally found ...","I left ... behind"]},{"n":46,"stage":15,"day":6,"topic":"여행 경험과 현재완료","patterns":["Have you ever ...?","I have been to ...","I have never been to ...","I have already ...","I have not ... yet"]},{"n":47,"stage":15,"day":7,"topic":"최근 경험과 기간","patterns":["I have learned ...","I have lived in ... for ...","I have studied ... since ...","I have just ...","I have tried ... before"]},{"n":48,"stage":15,"day":8,"topic":"기대와 준비","patterns":["I'm looking forward to ...-ing","I can't wait to ...","I'm excited to ...","I'm preparing to ...","I'm saving up to ..."]},{"n":49,"stage":15,"day":9,"topic":"미래 조건","patterns":["If it rains, ...","If I have time, ...","Unless ... , ...","As soon as ... , ...","Before I ... , ..."]},{"n":50,"stage":15,"day":10,"topic":"가능성과 기대","patterns":["I expect ... to ...","I hope ... will ...","I'm sure ... will ...","I don't think ... will ...","It depends on ..."]},{"n":51,"stage":15,"day":11,"topic":"비교 기본","patterns":["... is bigger than ...","... is as ... as ...","... isn't as ... as ...","... is the most ...","... is one of the ..."]},{"n":52,"stage":15,"day":12,"topic":"선호 비교","patterns":["I like ... better than ...","I like ... the best","... is more ... than ...","... is less ... than ...","... is much ...-er than ..."]},{"n":53,"stage":15,"day":13,"topic":"정도 표현","patterns":["... is too ... to ...","... is ... enough to ...","... is not ... enough","... is so ... that ...","... is such a ... that ..."]},{"n":54,"stage":15,"day":14,"topic":"특징 비교","patterns":["... looks like ...","... reminds me of ...","... is different from ...","... is similar to ...","... has something in common with ..."]},{"n":55,"stage":15,"day":15,"topic":"변화 비교","patterns":["The more ..., the more ...","... is getting better and better","... is becoming more and more ...","Compared with ..., ...","Unlike ..., ..."]},{"n":56,"stage":15,"day":16,"topic":"몸 상태","patterns":["I have a headache","My ... hurts","I have a sore ...","I'm not feeling well","I think I caught ..."]},{"n":57,"stage":15,"day":17,"topic":"건강 조언","patterns":["I need to rest","I should drink ...","I ought to ...","It's better to ...","You'd better ..."]},{"n":58,"stage":15,"day":18,"topic":"스트레스와 감정","patterns":["I'm stressed out about ...","I'm fed up with ...","I'm afraid of ...","I'm relieved that ...","I feel better after ...-ing"]},{"n":59,"stage":15,"day":19,"topic":"친구 위로","patterns":["What's bothering you?","Do you want to talk about it?","I'm here for you","You can count on me","Things will get better"]},{"n":60,"stage":15,"day":20,"topic":"조언 이어가기","patterns":["If I were you, I'd ...","Why not try ...-ing?","You should avoid ...-ing","It might help to ...","Don't be too hard on yourself"]},{"n":61,"stage":16,"day":1,"topic":"사람에게 부탁하기","patterns":["I need you to ...","I'd like you to ...","I want ... to ...","My parents want me to ...","The teacher asked us to ..."]},{"n":62,"stage":16,"day":2,"topic":"허락과 도움","patterns":["Let me ...","Let him ...","Please allow me to ...","Help me ...","I can help you ..."]},{"n":63,"stage":16,"day":3,"topic":"to부정사 평가","patterns":["It's easy to ...","It's hard to ...","It's important to ...","It's fun to ...","It isn't necessary to ..."]},{"n":64,"stage":16,"day":4,"topic":"의문사와 to부정사","patterns":["I know how to ...","I don't know what to ...","Tell me when to ...","Show me where to ...","I can't decide which ... to ..."]},{"n":65,"stage":16,"day":5,"topic":"목적 말하기","patterns":["I went there to ...","I need ... to ...","I came here to ...","I study hard to ...","I brought ... to ..."]},{"n":66,"stage":16,"day":6,"topic":"좋아하는 활동","patterns":["I like ...-ing","I love ...-ing","I hate ...-ing","I enjoy spending time ...-ing","I feel like ...-ing"]},{"n":67,"stage":16,"day":7,"topic":"동명사 전치사","patterns":["I'm interested in ...-ing","I'm tired of ...-ing","I'm thinking about ...-ing","I'm good at ...-ing","I'm responsible for ...-ing"]},{"n":68,"stage":16,"day":8,"topic":"행동과 이유","patterns":["Thank you for ...-ing","Sorry about ...-ing","How about ...-ing?","Instead of ...-ing, ...","Without ...-ing, ..."]},{"n":69,"stage":16,"day":9,"topic":"to부정사 감정","patterns":["I'm afraid to ...","I'm happy to ...","I'm ready to ...","I'm lucky to ...","I'm willing to ..."]},{"n":70,"stage":16,"day":10,"topic":"결정과 선택","patterns":["I prefer ...-ing to ...-ing","I would rather ... than ...","I decided to ...","I refused to ...","I promised to ..."]},{"n":71,"stage":16,"day":11,"topic":"이유와 대조","patterns":["... because ...","... so ...","... but ...","... although ...","... even though ..."]},{"n":72,"stage":16,"day":12,"topic":"원인 설명","patterns":["Since ..., ...","As ..., ...","Because of ..., ...","Thanks to ..., ...","That's because ..."]},{"n":73,"stage":16,"day":13,"topic":"사건 순서","patterns":["First ..., then ...","After ..., ...","Before ..., ...","When ..., ...","While ..., ..."]},{"n":74,"stage":16,"day":14,"topic":"시점 연결","patterns":["... until ...","... as soon as ...","... whenever ...","Once ..., ...","By the time ..., ..."]},{"n":75,"stage":16,"day":15,"topic":"목적과 결과","patterns":["I was so ... that ...","... so that I can ...","In order to ..., ...","... was too ... for me","... was ... enough for me to ..."]},{"n":76,"stage":16,"day":16,"topic":"규칙과 충고","patterns":["You must ...","You mustn't ...","You should ...","You shouldn't ...","You don't need to ..."]},{"n":77,"stage":16,"day":17,"topic":"권한과 금지","patterns":["You can ...","You can't ...","You may ...","You may not ...","You're required to ..."]},{"n":78,"stage":16,"day":18,"topic":"정중한 부탁","patterns":["Could you please ...?","Would you please ...?","Do you mind if I ...?","Would it be possible to ...?","I was wondering if ..."]},{"n":79,"stage":16,"day":19,"topic":"가능한 상황에서 대처","patterns":["If I lose ..., I will ...","If it rains, I will ...","If I need help, I will ...","I will ... if ...","What will you do if ...?"]},{"n":80,"stage":16,"day":20,"topic":"가상의 상황과 해결","patterns":["If I lost ..., I would ...","If I were ..., I would ...","I would ... if ...","What would you do if ...?","I might ... if ..."]},{"n":81,"stage":17,"day":1,"topic":"상상과 가정","patterns":["If I had the chance, I would ...","If I could ..., I would ...","If I had ..., I would ...","I wish I could ...","I wish I were ..."]},{"n":82,"stage":17,"day":2,"topic":"조건에 따라 결정","patterns":["If ... happens, I'll ...","If ... doesn't work, I'll ...","Unless ..., I'll ...","Even if ..., I'll ...","As long as ..., I'll ..."]},{"n":83,"stage":17,"day":3,"topic":"의견 확신","patterns":["I believe that ...","I doubt that ...","I suppose ...","I guess ...","I'm convinced that ..."]},{"n":84,"stage":17,"day":4,"topic":"토론 표현","patterns":["I agree that ...","I disagree because ...","I see your point, but ...","From my point of view, ...","What matters most is ..."]},{"n":85,"stage":17,"day":5,"topic":"예시와 요약","patterns":["For example, ...","For instance, ...","... such as ...","In other words, ...","To sum up, ..."]},{"n":86,"stage":17,"day":6,"topic":"관계대명사 who","patterns":["The person who ...","The friend who ...","The teacher who ...","The girl who ...","Anyone who ..."]},{"n":87,"stage":17,"day":7,"topic":"관계대명사 that","patterns":["The book that ...","The movie that ...","The place that ...","Something that ...","Everything that ..."]},{"n":88,"stage":17,"day":8,"topic":"관계부사 표현","patterns":["This is where ...","This is when ...","That's the reason why ...","I remember the day when ...","I know a place where ..."]},{"n":89,"stage":17,"day":9,"topic":"수동태 현재","patterns":["... is made of ...","... is made from ...","... is used for ...","... is known for ...","... is called ..."]},{"n":90,"stage":17,"day":10,"topic":"수동태 과거","patterns":["... was invented by ...","... was built in ...","... was written by ...","... was discovered in ...","... was designed for ..."]},{"n":91,"stage":17,"day":11,"topic":"현재완료 경험","patterns":["What have you learned from ...?","I've never ...","I've already ...","I haven't ... yet","I've just ..."]},{"n":92,"stage":17,"day":12,"topic":"현재완료 지속","patterns":["I've been to ...","I've lived here for ...","I've known ... since ...","I've had ... for ...","How long have you ...?"]},{"n":93,"stage":17,"day":13,"topic":"정보 전달","patterns":["According to ..., ...","I heard that ...","I read that ...","It says that ...","The news reported that ..."]},{"n":94,"stage":17,"day":14,"topic":"발표하기","patterns":["The main point is ...","What I mean is ...","Let me explain ...","I'd like to add ...","Here's my idea ..."]},{"n":95,"stage":17,"day":15,"topic":"문제 분석","patterns":["We should consider ...","The problem is ...","One solution is ...","The advantage is ...","The disadvantage is ..."]},{"n":96,"stage":17,"day":16,"topic":"문제 해결 대화","patterns":["Could you help me solve ...?","I'm having trouble ...-ing","Let's figure out ...","We need to decide ...","How can we improve ...?"]},{"n":97,"stage":17,"day":17,"topic":"대안 제시","patterns":["If we ..., we can ...","We should ... instead of ...","It's better to ... than ...","We can either ... or ...","We have no choice but to ..."]},{"n":98,"stage":17,"day":18,"topic":"성장 돌아보기","patterns":["I used to think ..., but ...","Now I realize that ...","I've learned how to ...","I'm getting better at ...","I still need to work on ..."]},{"n":99,"stage":17,"day":19,"topic":"목표 발표","patterns":["My goal is to ...","What I want to achieve is ...","The first step is to ...","I'll keep trying until ...","I won't give up on ..."]},{"n":100,"stage":17,"day":20,"topic":"최종 발표","patterns":["Looking back, ...","I'm most proud of ...","The most useful ... was ...","Next time, I'll ...","I'm ready for ..."]}];
const $=id=>document.getElementById(id), PAGES=['course','lesson','finish'];
const LEVELS={13:{name:'중급 1',grade:'중학교 1학년',desc:'기초 회화 확장 · 관심사와 학교생활을 자신의 문장으로 말하기'},14:{name:'중급 2',grade:'중학교 1~2학년',desc:'과거와 미래 · 비교, 선택, 쇼핑과 여행 회화'},15:{name:'중급 3',grade:'중학교 2학년',desc:'경험과 의견 · 이유 설명, 생활 속 조언'},16:{name:'중급 4',grade:'중학교 2~3학년',desc:'조건문·관계절·수동태를 이용한 문장 확장'},17:{name:'중급 5',grade:'중학교 3학년',desc:'자신의 의견과 근거를 이야기하며 1분 발표하기'}};
const PHASES=[{title:'환영 · 복습',minutes:2},{title:'오늘의 새 패턴',minutes:5},{title:'다르게 말하기',minutes:5},{title:'상황별 대화',minutes:6},{title:'마무리 점검',minutes:2}];
const state={level:13,day:1,phase:0,task:0,answerReady:false,run:false,seconds:0,interval:null,speechToken:0,rate:1,speakBusy:false,sida:null,autoMic:true,conversationId:null,lastCoach:null};
const lesson=()=>LESSONS.find(x=>x.stage===state.level&&x.day===state.day);
const stepGlobal=()=> (state.level-13)*20+state.day;
function shown(page){PAGES.forEach(k=>$(k).hidden=k!==page);window.scrollTo({top:0,behavior:'instant'})}
function stopAudio(){state.speechToken++;state.speakBusy=false;closeSida();}
function clearClock(){if(state.interval)clearInterval(state.interval);state.interval=null}
function leave(){
  clearClock();
  stopAudio();
  state.run=false;state.conversationId=null;state.lastCoach=null;
  closeSida();
  $('mic').disabled=false;$('mic').textContent='🎙 영어로 대답하기';$('relisten').disabled=false;$('submitText').disabled=false;
}
function syncSelection(){
  const url = new URL(location.href);
  url.searchParams.set('level', String(state.level));
  url.searchParams.set('day', String(state.day));
  history.replaceState({fromPreview: returnToPreview}, '', url);
}
function openCourse(){leave();state.phase=0;state.task=0;state.answerReady=false;buildCourse();shown('course')}
const previewMenu = 'https://momo-level21-layout-preview.onrender.com/';
const returnToPreview = document.referrer.startsWith(previewMenu) || history.state?.fromPreview === true;
function goHome(){
  leave();
  location.assign(returnToPreview ? previewMenu : '/');
}
function buildCourse(){
 const info=LEVELS[state.level];$('stageTabs').innerHTML=Object.keys(LEVELS).map(v=>`<button type="button" class="stage-tab ${state.level===+v?'active':''}" data-stage="${v}" aria-pressed="${state.level===+v}"><span>${v}</span>LEVEL</button>`).join('');
 document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{state.level=Number(b.dataset.stage);state.day=1;buildCourse()});
 $('stageName').textContent=info.name+' · '+info.grade;
 $('stageDescription').textContent=info.desc;
 $('daySelect').innerHTML=LESSONS.filter(x=>x.stage===state.level).map(x=>`<option value="${x.day}">${x.day}일차 · ${safe(x.topic)}</option>`).join('');
 $('daySelect').value=String(state.day);
 renderDay();
}
function safe(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderDay(){
 syncSelection();
 const x=lesson();$('todayTitle').textContent=x.topic; $('todayIndex').textContent=`${state.level}단계 · ${x.day}일차 / 20일`; $('previewList').innerHTML=x.patterns.map((p,i)=>`<li><b>${i+1}</b><span>${safe(p)}</span></li>`).join('');$('dayBadge').textContent=`${x.n}/100차시`;
 let completed=false;try{completed=localStorage.getItem('momo500-completed-'+x.n)==='yes'}catch(e){}$('doneHint').textContent=completed?'✅ 완료한 수업 · 다시 연습할 수 있습니다.':'패턴 5개 · 다양한 문장 만들기 · 역할극 · 마무리 평가';
}
function goLesson(){leave();state.autoMic=true;state.phase=0;state.task=0;state.answerReady=false;state.run=true;state.seconds=0;$('speed').value=String(state.rate);updateClock();state.interval=setInterval(()=>{if(state.run){state.seconds++;updateClock()}},1000);renderLesson();shown('lesson');speakCurrent()}
function updateClock(){const x=state.seconds;$('timeSpent').textContent=`${String(Math.floor(x/60)).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`}
const FIRST_LESSON=[[["Hello!", "안녕하세요! 모모토크의 영어 선생님 시다예요. 오늘은 자기소개와 관심사를 표현하는 다섯 가지 문장을 배울 거예요. 먼저 저와 영어로 인사해 볼까요?", "Hello!", "영어로 인사해 보세요."], ["I am ready!", "반가워요! 준비되셨나요? 준비됐다는 영어 표현을 먼저 듣고 따라 말해 보세요.", "I'm ready!", "영어로 준비됐다고 말해 보세요."]], [["I'm interested in ...", "첫 번째 표현은 무엇에 관심이 있다고 말하는 방법이에요. 뒤에 관심 분야나 활동을 넣으면 돼요. 저는 음악에 관심이 있어요. 영어 예문을 듣고 소리 내어 따라 말해 보세요.", "I'm interested in music.", "예문 따라 말하기"], ["I'm good at ...", "두 번째 표현은 무엇을 잘한다고 말하는 방법이에요. 뒤에 잘하는 일이나 활동을 넣어요. 저는 요리를 잘해요. 영어 예문을 듣고 따라 말해 보세요.", "I'm good at cooking.", "예문 따라 말하기"], ["I'm not good at ...", "세 번째 표현은 무엇을 잘하지 못한다고 말하는 방법이에요. 앞에서 배운 표현을 부정하면 돼요. 저는 춤을 잘 추지 못해요. 영어 예문을 듣고 따라 말해 보세요.", "I'm not good at dancing.", "예문 따라 말하기"], ["My favorite ... is ...", "네 번째 표현은 가장 좋아하는 것이 무엇인지 말하는 방법이에요. 좋아하는 대상과 그 이름을 넣어 문장을 완성해요. 제가 가장 좋아하는 음식은 피자예요. 영어 예문을 듣고 따라 말해 보세요.", "My favorite food is pizza.", "예문 따라 말하기"], ["I enjoy ...-ing", "다섯 번째 표현은 어떤 활동을 즐긴다고 말하는 방법이에요. 즐기는 활동을 뒤에 붙여요. 저는 책 읽기를 즐겨요. 영어 예문을 듣고 따라 말해 보세요.", "I enjoy reading books.", "예문 따라 말하기"]], [["I'm interested in ...", "이제 단어를 바꾸어 말해 볼까요? 여행에 관심이 있다고 영어로 말해 보세요.", "I'm interested in traveling.", "여행에 관심이 있어요."], ["I'm good at ...", "이번에는 사진 찍기를 잘한다고 말해 보세요.", "I'm good at taking pictures.", "사진 찍기를 잘해요."], ["I'm not good at ...", "수영을 잘하지 못한다고 말해 보세요.", "I'm not good at swimming.", "수영을 잘하지 못해요."], ["My favorite ... is ...", "가장 좋아하는 계절은 봄이라고 말해 보세요.", "My favorite season is spring.", "가장 좋아하는 계절은 봄이에요."], ["I enjoy ...-ing", "산책을 즐긴다고 말해 보세요.", "I enjoy taking walks.", "산책을 즐겨요."]], [["I'm interested in ...", "이제 저와 대화해요. 질문의 뜻은 무엇에 관심이 있나요, 입니다. 실제 관심사를 영어 문장으로 말해 보세요.", "What are you interested in?", "관심사를 말해 보세요."], ["I'm good at ...", "이번 질문은 무엇을 잘하시나요, 입니다. 자신이 잘하는 활동을 영어 문장으로 말해 보세요.", "What are you good at?", "잘하는 일을 말해 보세요."], ["I'm not good at ...", "이번에는 무엇을 잘하지 못하시나요, 라고 묻겠습니다. 자신이 어려워하는 활동을 영어로 말해 보세요.", "What aren't you good at?", "잘하지 못하는 일을 말해 보세요."], ["My favorite ... is ...", "이번 질문은 가장 좋아하는 음식이 무엇인가요, 입니다. 좋아하는 음식을 영어 문장으로 말해 주세요. 김치찌개처럼 한국 음식 이름을 말해도 괜찮아요.", "What's your favorite food?", "가장 좋아하는 음식을 말해 보세요."], ["I enjoy ...-ing", "여가 시간에 무엇을 즐기시나요? 평소 즐기는 활동을 영어 문장으로 이야기해 주세요.", "What do you enjoy doing in your free time?", "즐기는 활동을 말해 보세요."], ["I'm interested in ...", "앞으로 무엇을 배우는 데 관심이 있나요? 관심 있는 분야를 영어 문장으로 답해 주세요.", "What are you interested in learning?", "배우고 싶은 분야를 말해 보세요."]], [["I'm not good at ...", "이제 복습할 시간이에요. 무엇을 잘하지 못하는지 영어로 말해 보세요.", "What aren't you good at?", "복습: 잘하지 못하는 활동"], ["I enjoy ...-ing", "마지막 질문이에요. 평소 무엇을 즐기시는지 영어로 소개해 주세요.", "What do you enjoy doing?", "복습: 즐기는 활동"]]];
function tasks(){if(state.level===13&&state.day===1)return FIRST_LESSON[state.phase].map(([pattern,korean,english,mission])=>({pattern,korean,english,mission}));let x=lesson(),p=x.patterns;const mk=(i,ko,mission)=>({pattern:p[i],korean:ko,mission});
 if(state.phase===0){if(x.n===1)return [{pattern:'Hello!',korean:'안녕하세요! 모모 AI 영어선생입니다. 오늘부터 중급 패턴영어 500을 하루 20분씩 연습합니다.',mission:'영어로 인사해 보세요.'},{pattern:'I am ready!',korean:'오늘은 '+x.topic+'을 배워요. 제 소개를 듣고, 영어로 준비됐다고 말해 주세요.',mission:'영어로 준비됐다고 말해 보세요.'}];
 const prev=LESSONS[x.n-2];return [{pattern:prev.patterns[1],korean:'안녕하세요! 오늘은 '+x.topic+'을 배워요. 먼저 어제 표현을 기억해 볼까요?',mission:'전날 배운 문장 만들기'},{pattern:prev.patterns[4],korean:'좋아요! 이번에는 어제 배운 다른 표현으로 말해 보세요.',mission:'다른 단어를 넣어 말하기'}]}
 if(state.phase===1)return p.map((_,i)=>mk(i,`${i+1}번째 핵심 패턴입니다. 설명을 듣고 자신의 이야기를 담아 말해 보세요.`,'새 패턴으로 내 문장 만들기'));
 if(state.phase===2)return p.map((_,i)=>mk(i,['이번에는 학교생활에 어울리는 문장을 말해 보세요.','친구에게 이야기하는 것처럼 표현해 보세요.','오늘 좋아하는 활동을 넣어서 말해 보세요.','단어를 바꿔서 새로운 내용을 말해 보세요.','자신의 실제 경험을 담아 말해 보세요.'][i],'문장 바꾸어 말하기'));
 if(state.phase===3)return [0,1,2,3,4,0].map((i,j)=>mk(i,['친구가 질문합니다. 자연스럽게 대답해 보세요.','선생님에게 설명하는 상황이에요.','새로 만난 친구에게 이야기해 보세요.','친구에게 묻고 싶은 말을 해 보세요.','여행 중 만난 사람과 대화해 보세요.','마지막으로 이전과 다른 문장을 말해 보세요.'][j],'상황별 역할극 '+(j+1)+' / 6'));
 return [2,4].map((i,j)=>mk(i,j===0?'오늘 배운 표현을 혼자 말해 볼까요?':'마지막 도전입니다. 더 자연스럽게 한 문장을 만들어 보세요.','오늘의 패턴 확인 '+(j+1)+' / 2'));
}
const EXAMPLES={
"I'm interested in ...":"I'm interested in science.","I'm good at ...":"I'm good at math.","I'm not good at ...":"I'm not good at cooking.","My favorite ... is ...":"My favorite subject is English.","I enjoy ...-ing":"I enjoy reading books.",
"I usually ...":"I usually get up at seven.","I often ...":"I often play soccer.","I sometimes ...":"I sometimes visit my grandma.","I hardly ever ...":"I hardly ever watch TV.","I never ...":"I never skip breakfast.",
"I want to ...":"I want to learn English.","I hope to ...":"I hope to travel abroad.","I'd like to ...":"I'd like to play basketball.","I plan to ...":"I plan to study tonight.","I dream of ...-ing":"I dream of becoming a teacher.",
"I feel ... when ...":"I feel happy when I sing.","It makes me ...":"It makes me happy.","I'm excited about ...":"I'm excited about the trip.","I'm nervous about ...":"I'm nervous about the test.","I'm proud of ...":"I'm proud of my sister.",
"I prefer ... to ...":"I prefer tea to coffee.","I'd rather ...":"I'd rather stay home.","I don't mind ...":"I don't mind the rain.","I can't stand ...":"I can't stand loud noise.","I'm really into ...":"I'm really into music.",
};
const PRACTICE_EXAMPLES={"Hello!": ["Hello!", "Hi!", "Good morning!"], "I am ready!": ["I am ready!", "I'm ready!"], "I'm interested in ...": ["I'm interested in music.", "I'm interested in traveling.", "I'm interested in learning English.", "I'm interested in photography.", "I'm interested in Korean history."], "I'm good at ...": ["I'm good at cooking.", "I'm good at taking pictures.", "I'm good at playing the guitar.", "I'm good at writing poems.", "I'm good at drawing."], "I'm not good at ...": ["I'm not good at dancing.", "I'm not good at swimming.", "I'm not good at speaking English.", "I'm not good at singing.", "I'm not good at using computers."], "My favorite ... is ...": ["My favorite food is kimchi stew.", "My favorite food is pizza.", "My favorite season is spring.", "My favorite hobby is reading.", "My favorite song is Arirang."], "I enjoy ...-ing": ["I enjoy reading books.", "I enjoy taking walks.", "I enjoy listening to music.", "I enjoy writing songs.", "I enjoy watching movies."], "I usually ...": ["I usually get up at seven.", "I usually cook dinner at home.", "I usually take a walk after work."], "I often ...": ["I often play soccer.", "I often listen to music.", "I often visit my friends."], "I sometimes ...": ["I sometimes visit my grandma.", "I sometimes write poems.", "I sometimes eat out."], "I hardly ever ...": ["I hardly ever watch TV.", "I hardly ever drink coffee.", "I hardly ever go to bed late."], "I never ...": ["I never skip breakfast.", "I never forget my keys.", "I never leave the door unlocked."], "I want to ...": ["I want to learn English.", "I want to visit Canada.", "I want to write a book."], "I hope to ...": ["I hope to travel abroad.", "I hope to meet new people.", "I hope to improve my English."], "I'd like to ...": ["I'd like to play basketball.", "I'd like to order some tea.", "I'd like to learn how to cook."], "I plan to ...": ["I plan to study tonight.", "I plan to visit my family.", "I plan to start a new project."], "I dream of ...-ing": ["I dream of becoming a teacher.", "I dream of traveling the world.", "I dream of writing a novel."], "I feel ... when ...": ["I feel happy when I sing.", "I feel relaxed when I walk.", "I feel nervous when I speak English."], "It makes me ...": ["It makes me happy.", "It makes me nervous.", "It makes me feel better."], "I'm excited about ...": ["I'm excited about the trip.", "I'm excited about the concert.", "I'm excited about learning English."], "I'm nervous about ...": ["I'm nervous about the test.", "I'm nervous about the interview.", "I'm nervous about meeting new people."], "I'm proud of ...": ["I'm proud of my sister.", "I'm proud of my work.", "I'm proud of my progress."], "I prefer ... to ...": ["I prefer tea to coffee.", "I prefer walking to driving.", "I prefer spring to winter."], "I'd rather ...": ["I'd rather stay home.", "I'd rather eat at home.", "I'd rather take the train."], "I don't mind ...": ["I don't mind the rain.", "I don't mind waiting.", "I don't mind helping you."], "I can't stand ...": ["I can't stand loud noise.", "I can't stand being late.", "I can't stand crowded buses."], "I'm really into ...": ["I'm really into music.", "I'm really into photography.", "I'm really into cooking."]};
function sample(p){
 if(EXAMPLES[p])return EXAMPLES[p];
 if(!p.includes('...'))return p;
 // Unknown slots deliberately remain as slots rather than teaching invented ungrammatical examples.
 return p;
}
function renderLesson(){
 const t=tasks()[state.task],x=lesson();
 $('lessonHeading').textContent=`중급 ${state.level-12} · ${state.level}단계`; $('lessonSub').textContent=`${state.day}일차 · ${x.topic}`;
 $('phaseTitle').textContent=PHASES[state.phase].title;
 $('progressCounter').textContent=`${state.task+1} / ${tasks().length}`;
 $('pattern').textContent=t.pattern;
 const ex=sample(t.pattern),list=PRACTICE_EXAMPLES[t.pattern]|| (ex!==t.pattern?[ex]:[]);
 // Keep models visible during substitution, role-play and review, not just the teaching phase.
 const options=state.phase===1&&t.english?[t.english,...list]:list;
 const unique=[...new Set(options)];
 $('example').textContent=unique.length?'예문 · 참고해서 말해 보세요\n'+unique.join('\n'):'빈칸에는 나만의 표현을 넣으세요.';
 $('koreanPrompt').textContent=t.korean;
 $('mission').textContent=t.mission;
 $('answerResult').textContent='';$('feedback').hidden=true;$('typed').value='';$('advance').disabled=!state.answerReady;
 $('advance').textContent=state.phase===4&&state.task===1?'오늘 수업 마치기':state.task===tasks().length-1?'다음 수업 구간':'다음 연습으로';
 const n=[2,5,5,6,2];const prev=n.slice(0,state.phase).reduce((a,b)=>a+b,0);const total=n.reduce((a,b)=>a+b,0);
 $('progressFill').style.width=((prev+state.task/Math.max(tasks().length,1)*n[state.phase])/total*100)+'%';
 $('phaseSteps').innerHTML=PHASES.map((p,i)=>`<span class="${i<state.phase?'passed':i===state.phase?'active':''}" title="${p.title}"></span>`).join('');
}

// Use server-rendered Cedar audio, never a browser/default voice.
function closeSida(){
 const p=state.sida;state.sida=null;if(!p)return;
 p.abort?.abort();clearTimeout(p.timer);clearInterval(p.silence);
 if(p.recorder?.state==='recording'){p.recorder.onstop=null;p.recorder.stop()}
 p.stream?.getTracks().forEach(t=>t.stop());p.ctx?.close().catch(()=>{});
 if(p.audio){p.audio.pause();p.audio.remove()}if(p.url)URL.revokeObjectURL(p.url);
 p.resolve?.(false);
 $('mic').disabled=false;$('mic').textContent='🎙 영어로 대답하기';
}
function finishListen(p){if(p.recorder?.state==='recording')p.recorder.stop()}
function showBilingualExamples(examples){
 return '예문 · 우리말 해석\n'+examples.map(x=>x.english+'\n'+x.korean).join('\n\n');
}
async function playSida(){
 if(!state.run||state.speakBusy)return false;
 closeSida();state.speakBusy=true;const token=++state.speechToken;
 const p=state.sida={pending:true,abort:new AbortController()};
 $('relisten').disabled=true;$('mic').disabled=true;$('submitText').disabled=true;
 try{
  const speed=state.rate===.82?.9:state.rate===1.18?1.25:1.08;
  const r=await fetch('/api/intermediate/guide',{method:'POST',signal:p.abort.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({level:state.level,day:state.day,phase:state.phase,task:state.task,speed})});
  if(!r.ok)throw Error('guide '+r.status);
  const g=await r.json();if(state.sida!==p||token!==state.speechToken)return false;
  $('example').textContent='핵심 표현 뜻: '+g.patternKo+'\n'+(g.spoken!==tasks()[state.task].pattern?'\n시다가 읽는 문장\n'+g.spoken+'\n'+g.spokenKo+'\n\n':'\n')+showBilingualExamples(g.examples);
  return await audioCoach(p,g.audio)&&token===state.speechToken;
 }catch(e){if(state.sida===p&&state.run)showFeedback('해석이나 시다 음성을 연결하지 못했어요. 안내 다시 듣기를 눌러 주세요.',true);console.warn('MOMO_GUIDE_HTTP',e.message);return false}
 finally{if(state.sida===p){p.pending=false;state.speakBusy=false;$('relisten').disabled=false;$('mic').disabled=false;$('submitText').disabled=false}}
}
async function speakCurrent(){const played=await playSida();if(played&&state.run&&state.autoMic&&!state.answerReady)void startListening(true)}
function normalized(s){return String(s||'').toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/\bim\b/g,'i am').replace(/\bid\b/g,'i would').replace(/\bill\b/g,'i will').replace(/\bive\b/g,'i have').replace(/\bdont\b/g,'do not').replace(/\bcant\b/g,'cannot').replace(/\bdidnt\b/g,'did not').replace(/\bthats\b/g,'that is').replace(/\bits\b/g,'it is')}
const FOOD_NAMES={"김치찌개":"kimchi jjigae","김치 찌개":"kimchi jjigae","된장찌개":"doenjang jjigae","된장 찌개":"doenjang jjigae","순두부찌개":"sundubu jjigae","순두부 찌개":"sundubu jjigae","부대찌개":"budae jjigae","비빔밥":"bibimbap","불고기":"bulgogi","떡볶이":"tteokbokki","삼겹살":"samgyeopsal","김밥":"gimbap","김치":"kimchi","잡채":"japchae","냉면":"naengmyeon","갈비":"galbi","삼계탕":"samgyetang","설렁탕":"seolleongtang","국밥":"gukbap","칼국수":"kalguksu","만두":"mandu","짬뽕":"jjamppong","짜장면":"jajangmyeon"};
function foodAnswer(s){return String(s||'').replace(/김치 ?찌개|된장 ?찌개|순두부 ?찌개|부대찌개|비빔밥|불고기|떡볶이|삼겹살|김밥|김치|잡채|냉면|갈비|삼계탕|설렁탕|국밥|칼국수|만두|짬뽕|짜장면/g,m=>FOOD_NAMES[m]||m)}
function matchTemplate(answer,pattern){
 const raw=pattern==="My favorite ... is ..."&&/^my favorite food is\b/i.test(String(answer).trim())?foodAnswer(answer):String(answer||"");
 if(/[가-힣]/.test(raw))return false;
 const a=normalized(raw);if(!a||/\b(?:no idea|do not know)\b/.test(a))return false;
 const parts=pattern.split('...');
 if(parts.length===1)return a===normalized(pattern)||(pattern==='Hello!'&&/^(hi|hello|hey|good morning|good afternoon|good evening)( there)?$/.test(a));
 const literal=s=>normalized(s).replace(/[.*+?^\x24{}()|[\]\\]/g,'\\$&');
 let rx='^';
 for(let i=0;i<parts.length;i++){
   let part=parts[i];
   if(i>0){
     const ing=part.startsWith('-ing');
     if(ing){rx+='(?:[a-z0-9]+ )*[a-z]+ing(?: [a-z0-9]+)*';part=part.slice(4);}
     else rx+='[a-z0-9]+(?: [a-z0-9]+)*';
   }
   const fixed=literal(part);
   if(fixed){if(i>0)rx+=' ';rx+=fixed;if(i<parts.length-1)rx+=' ';}
 }
 try{return new RegExp(rx+'$').test(a)}catch{return false}
}
async function audioCoach(p,b64){
 const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
 p.url=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
 const audio=p.audio=document.createElement('audio');audio.src=p.url;audio.playsInline=true;audio.hidden=true;document.body.append(audio);
 await new Promise((resolve,reject)=>{p.resolve=resolve;audio.onended=resolve;audio.onerror=reject;audio.play().catch(reject)});
 return state.sida===p&&state.run;
}
async function replayCoach(){
 if(!state.run||state.speakBusy||!state.lastCoach)return;
 closeSida();state.speakBusy=true;
 const p=state.sida={abort:new AbortController()}, result=state.lastCoach;
 $('mic').disabled=true;$('relisten').disabled=true;$('submitText').disabled=true;
 let played=false;
 try{played=await audioCoach(p,result.audio)}
 catch(e){if(state.sida===p)showFeedback('시다 음성을 재생하지 못했어요. 안내 다시 듣기를 눌러 주세요.',true)}
 finally{if(state.sida===p){state.speakBusy=false;$('mic').disabled=false;$('relisten').disabled=false;$('submitText').disabled=false}}
 if(played&&state.sida===p){if(result.accepted&&!result.followup){state.answerReady=true;$('advance').disabled=false;advance()}else if(state.autoMic)void startListening(true)}
}
async function acceptAnswer(answer){
 if(!state.run||state.speakBusy||state.answerReady)return;
 const value=String(answer||'').trim();
 if(!value){showFeedback('말을 인식하지 못했어요. 다시 말하거나 영어로 입력해 보세요.',true);return}
 if(value.length>400){showFeedback('한두 문장으로 짧게 말해 주세요.',true);return}
 closeSida();state.speakBusy=true;state.answerReady=false;state.lastCoach=null;
 const p=state.sida={abort:new AbortController()};
 $('advance').disabled=true;$('mic').disabled=true;$('relisten').disabled=true;$('submitText').disabled=true;
 $('answerResult').textContent='내가 말한 영어: '+value;
 showFeedback('시다가 답변을 듣고 확인하는 중이에요.',false);
 let result,played=false;
 try{
  const speed=state.rate===.82?.9:state.rate===1.18?1.25:1.08;
  const r=await fetch('/api/intermediate/coach',{method:'POST',signal:p.abort.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({level:state.level,day:state.day,phase:state.phase,task:state.task,speed,answer:value,conversationId:state.conversationId})});
  if(r.status===409){state.conversationId=null;renderLesson();throw Error('expired')}
  if(!r.ok)throw Error('coach '+r.status);
  result=await r.json();if(state.sida!==p||!state.run)return;
  state.lastCoach=result;
  state.conversationId=result.conversationId||null;
  showFeedback(result.korean+(result.correction?' · 올바른 표현: '+result.correction+(result.correctionKo?' — '+result.correctionKo:''):''),!result.accepted);
  if(result.followup){
   $('koreanPrompt').textContent=result.followupKo;
   $('pattern').textContent=result.followup;
   $('mission').textContent='시다의 질문에 자유롭게 영어로 대답해 보세요.';
   $('example').textContent=result.examples?.length?'예문 · 참고해서 말해 보세요\n'+result.examples.map(x=>x.english+'\n'+x.korean).join('\n\n'):'자신의 생각을 영어로 자유롭게 말해 보세요.';
  }
  $('typed').value='';
  played=await audioCoach(p,result.audio);
 }catch(e){
  if(state.sida===p&&state.run)showFeedback(state.lastCoach?'시다 음성을 재생하지 못했어요. 안내 다시 듣기를 눌러 주세요.':'AI 교정을 연결하지 못했어요. 답변을 다시 말하거나 입력해 주세요.',true);
  console.warn('MOMO_COACH_HTTP',e.message);
 }finally{if(state.sida===p){state.speakBusy=false;$('mic').disabled=false;$('relisten').disabled=false;$('submitText').disabled=false}}
 if(!played||state.sida!==p||!state.run)return;
 if(result.accepted&&!result.followup){state.answerReady=true;$('advance').disabled=false;advance()}
 else if(state.autoMic)void startListening(true);
}
function showFeedback(text,warn){$('feedback').textContent=text;$('feedback').className='feedback'+(warn?' warn':'');$('feedback').hidden=false}
function advance(){if(!state.answerReady||state.speakBusy)return;stopAudio();state.answerReady=false;state.conversationId=null;state.lastCoach=null;
 if(state.task<tasks().length-1){state.task++;renderLesson();speakCurrent();return}
 if(state.phase<4){state.phase++;state.task=0;renderLesson();speakCurrent();return}
 finishLesson();
}
function finishLesson(){leave();try{localStorage.setItem('momo500-completed-'+stepGlobal(),'yes')}catch(e){}
 $('finishTitle').textContent=`${state.level}단계 · ${state.day}일차 완료`;
 $('finishText').textContent=`신규 패턴 5개와 여러 상황별 연습을 마쳤어요. 실제 연습 시간은 ${Math.floor(state.seconds/60)}분 ${state.seconds%60}초입니다. 하루 20분을 목표로 반복해서 연습해 보세요.`;
 $('nextDayBtn').disabled=stepGlobal()===100;shown('finish');
}
async function startListening(automatic=false){
 if(state.speakBusy||!state.run||state.answerReady)return;
 if(automatic&&!state.autoMic)return;
 if(state.sida?.listening){if(!automatic){state.sida.manual=true;finishListen(state.sida)}return}
 if(!automatic)state.autoMic=true;
 closeSida();const p=state.sida={abort:new AbortController(),listening:true,heard:false,hasDetector:false};
 $('mic').disabled=true;
 try{
  p.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(state.sida!==p){p.stream.getTracks().forEach(t=>t.stop());return}
  const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t));
  if(!type)throw Error('format');
  const rec=p.recorder=new MediaRecorder(p.stream,{mimeType:type});const chunks=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=async()=>{
   clearInterval(p.silence);clearTimeout(p.timer);p.stream.getTracks().forEach(t=>t.stop());p.ctx?.close().catch(()=>{});
   if(state.sida!==p||!state.run)return;
   p.listening=false;if(p.hasDetector&&!p.heard&&!p.manual){$('mic').disabled=false;$('mic').textContent='🎙 영어로 대답하기';showFeedback('답변을 듣지 못했어요. 다시 말해 주세요.',true);return}$('mic').disabled=true;$('mic').textContent='답변 확인 중…';
   try{const r=await fetch('/api/intermediate/transcribe',{method:'POST',signal:p.abort.signal,headers:{'Content-Type':rec.mimeType.split(';')[0]},body:new Blob(chunks,{type:rec.mimeType})});
    if(!r.ok)throw Error('transcription '+r.status);const result=await r.json();
    if(state.sida===p&&state.run)acceptAnswer(result.text);
   }catch(e){if(state.sida===p&&state.run)showFeedback('음성 인식에 실패했어요. 다시 말해 주세요.',true)}
   finally{if(state.sida===p){$('mic').disabled=false;$('mic').textContent='🎙 영어로 대답하기'}}
  };
  rec.start();$('mic').disabled=false;$('mic').textContent='■ 답변 완료';
  p.timer=setTimeout(()=>finishListen(p),30000);
  try{const ctx=p.ctx=new AudioContext();await ctx.resume();const source=ctx.createMediaStreamSource(p.stream),analyser=ctx.createAnalyser();source.connect(analyser);const values=new Float32Array(analyser.fftSize);let voiced=false,last=Date.now(),start=last;
   if(state.sida!==p||rec.state!=='recording')return;p.hasDetector=true;
   p.silence=setInterval(()=>{analyser.getFloatTimeDomainData(values);const rms=Math.sqrt(values.reduce((sum,x)=>sum+x*x,0)/values.length);if(rms>.012){voiced=true;p.heard=true;last=Date.now()}if(voiced&&Date.now()-last>1500&&Date.now()-start>1800)finishListen(p)},100);
  }catch{}
 }catch(e){if(state.sida===p){state.autoMic=false;closeSida();showFeedback('마이크 권한 또는 연결을 확인하거나 영어로 입력하세요.',true)}}
}
function nextDay(){if(stepGlobal()===100)return;state.day++;if(state.day>20){state.day=1;state.level++}openCourse()}
$('courseBack').onclick=goHome;$('lessonBack').onclick=openCourse;$('finishBack').onclick=openCourse;
$('daySelect').onchange=e=>{state.day=Number(e.target.value);renderDay()};
$('lessonStart').onclick=goLesson;$('relisten').onclick=()=>{if(state.speakBusy)return;if(state.lastCoach)replayCoach();else speakCurrent()};
$('mic').onclick=()=>startListening(false);$('submitText').onclick=()=>acceptAnswer($('typed').value);
$('advance').onclick=()=>{if(state.sida?.listening)finishListen(state.sida);advance()};$('stopLesson').onclick=openCourse;
$('speed').onchange=e=>state.rate=Number(e.target.value);
$('tryAgain').onclick=goLesson;$('nextDayBtn').onclick=nextDay;
window.addEventListener('pagehide',()=>{leave()});
window.addEventListener('pageshow', e => { if (e.persisted) openCourse(); });
const params = new URLSearchParams(location.search);
const level = Number(params.get('level'));
const day = Number(params.get('day'));
if (Object.hasOwn(LEVELS, level)) state.level = level;
if (Number.isInteger(day) && day >= 1 && day <= 20) state.day = day;
openCourse();
})();


