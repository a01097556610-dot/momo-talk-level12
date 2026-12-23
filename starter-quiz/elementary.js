'use strict';
// Expand the original lesson bank without reordering the 17 speaking turns.
// Each personal question accepts either of the two supplied answers.
window.momoElementary = (() => {
  const el = id => document.getElementById(id);
  function unpack({bank,days}) {
    if(days.length!==20)throw Error('Missing lesson days');
    return days.map(([title,theme,turns],i)=>{
      if(turns.length!==17)throw Error('Missing speaking turn');
      return {
        day:i+1, week:Math.floor(i/5)+1, weekday:'월화수목금'[i%5],title,theme,
        missions:turns.map(([card,game])=>{
          const [visual,scene,question,answers]=bank[card];
          return {visual,scene,question,answers,game};
        })
      };
    });
  }
  function render(lesson,m,index,count,level,solved=0) {
    const total=lesson.missions.length;
    el('lessonLabel').textContent='초급 '+(level-3)+'단계 · '+lesson.day+'회 · '+lesson.theme;
    el('progressLabel').textContent=count+' / 20회 완료';
    el('lessonTitle').textContent=lesson.title;
    el('lessonTarget').textContent=lesson.week+'주차 · '+lesson.theme+' · 10분 수업';
    el('day').value=String(lesson.day);
    el('missionKind').textContent=m.game;
    el('missionCounter').textContent=m.opening==='greeting'?'인사':m.opening==='review'?'전날 복습':m.role?'대화 미션':m.retry?'다시 도전':m.bonus?'보너스 복습':'미션 '+(m.baseIndex+1)+' / '+total;
    el('missionScore').textContent=Math.round(solved/total*100)+'점';
    el('missionQuestion').textContent=m.question;
    el('missionIcon').textContent=m.visual;
    el('missionScene').textContent=m.scene;
    el('missionVisual').setAttribute('aria-label',m.scene);
  }
  function normalize(s) {
    return String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘']/g,'')
      .replace(/[^a-z가-힣0-9]+/g,' ').trim()
      .replace(/\b(?:i am|im)\b/g,'i am')
      .replace(/\b(?:it is|its)\b/g,'it is')
      .replace(/\b(?:dont|do not)\b/g,'do not')
      .replace(/\b(?:didnt|did not)\b/g,'did not')
      .replace(/\b(?:cant|can not|cannot)\b/g,'cannot')
      .replace(/\b(?:wont|will not)\b/g,'will not')
      .replace(/\b(?:isnt|is not)\b/g,'is not')
      .replace(/\b(?:id|i would)\b/g,'i would')
      .replace(/\b(?:ill|i will)\b/g,'i will')
      .replace(/\b(?:lets|let us)\b/g,'let us')
      .replace(/\b(?:thanks)\b/g,'thank you')
      .replace(/^(?:예스|예쓰|yeah|yep|yup)$/,'yes')
      .replace(/^(?:노|노우|nope)$/,'no');
  }
  const past={eat:'ate',drink:'drank',go:'went',get:'got',wake:'woke',have:'had',do:'did',make:'made',take:'took',see:'saw',buy:'bought',read:'read',write:'wrote',run:'ran',swim:'swam',come:'came',meet:'met',sleep:'slept',ride:'rode',say:'said',feel:'felt',find:'found',give:'gave',drive:'drove',leave:'left',sing:'sang',wear:'wore',sit:'sat',stand:'stood',think:'thought',teach:'taught',bring:'brought',speak:'spoke',learn:'learned',study:'studied',try:'tried'};
  function pastForm(w){return past[w]||(w.endsWith('e')?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed')}
  function judge(text,m) {
    const a=normalize(text);
    if(!a)return null;
    if(/\b(no idea|do not know|yes (or )?no|no (or )?yes)\b/.test(a)||a==='yes'||a==='no')return false;
    const q=normalize(m.question);
    const answers=m.answers.map(normalize);
    if(q==='what number is this'&&answers.includes('four')&&a==='for')return true;
    if(answers.includes(a)||answers.some(x=>a===x.replace(/^(yes|no) /,'')))return true;
    let lead=/^(yes|no) /.exec(a)?.[1], phrase=a.replace(/^(yes|no) /,'');
    if(lead==='yes'&&/\b(not|cannot|never)\b/.test(phrase)||lead==='no'&&!/\b(not|cannot|never|thank you)\b/.test(phrase)&&phrase!=='no')return false;
    const aux=/^(do|did|can|will|are) you (.+)$/.exec(q);
    if(aux){
      const [,v,body]=aux;
      const target=body.replace(/\b(your)\b/g,'my').replace(/\b(yours)\b/g,'mine').replace(/\b(you)\b/g,'me');
      let [verb,...rest]=target.split(' ');
      let yes=[],no=[];
      if(v==='do'){yes=['i '+target];no=['i do not '+target]}
      if(v==='did'){yes=['i '+[pastForm(verb),...rest].join(' '),'i did '+target];no=['i did not '+target]}
      if(v==='can'){yes=['i can '+target];no=['i cannot '+target]}
      if(v==='will'){yes=['i will '+target,'i am going to '+target];no=['i will not '+target,'i am not going to '+target]}
      if(v==='are'){yes=['i am '+target];no=['i am not '+target]}
      const compact=x=>x.replace(/\b(now|right now|today|yesterday|last weekend|last week|next weekend|next week|tomorrow|every day|often|well)\b/g,'').replace(/\s+/g,' ').trim();
      if(lead!=='no'&&yes.some(x=>phrase===x||compact(phrase)===compact(x)))return true;
      if(lead!=='yes'&&no.some(x=>phrase===x||compact(phrase)===compact(x)))return true;
    }
    if(q.startsWith('would you like ')){const item=q.slice(15);if(lead!=='no'&&['i would like '+item,'i would like some '+item].includes(phrase))return true;if(lead!=='yes'&&['i would not like '+item,'i do not want '+item].includes(phrase))return true;}
    // Open personal questions: require a relevant construction, not just an isolated keyword.
    const valid=/\b(?:i|my|we)\b/.test(a)&&a.split(' ').length>=3;
    if(valid&&q==='what food do you enjoy'&&/^i (?:like|love|enjoy|prefer) (?:some |the )?(?:rice|pizza|fruit|noodles|chicken|salad|fish|bread|pasta|soup|vegetables|eggs|beef|tofu|kimchi|sushi|sandwiches|apples|bananas|burgers|curry)(?: porridge| and (?:rice|fruit|vegetables))?$/.test(a))return true;
    if(valid&&q==='what do you usually drink'&&/^i (?:usually |often )?(?:drink|like|prefer) (?:water|tea|milk|coffee|juice|lemonade|soda|orange juice|green tea)$/.test(a))return true;
    if(valid&&q==='what are you doing right now'&&/^i am (?:currently )?(?:studying|reading|working|writing|walking|running|cooking|learning english|listening to music|watching tv|speaking english)$/.test(a))return true;
    return false;
  }
  return {unpack,render,judge};
})();


(function(g){
 'use strict';
 const old=g.momoElementary;
 const clean=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9가-힣]+/g,' ').trim().replace(/\b(im|i am)\b/g,'i am').replace(/\b(its|it is)\b/g,'it is').replace(/\b(youre|you are)\b/g,'you are').replace(/\b(shes|she is)\b/g,'she is').replace(/\b(hes|he is)\b/g,'he is').replace(/\b(theyre|they are)\b/g,'they are').replace(/\b(dont|do not)\b/g,'do not').replace(/\b(didnt|did not)\b/g,'did not').replace(/\b(cant|can not|cannot)\b/g,'cannot').replace(/\b(wont|will not)\b/g,'will not').replace(/\b(isnt|is not)\b/g,'is not').replace(/\b(id|i would)\b/g,'i would').replace(/\b(ill|i will)\b/g,'i will').replace(/\b(lets|let us)\b/g,'let us').replace(/\b(doesnt|does not)\b/g,'does not');
 const tRe=/\b(?:last (?:night|weekend|week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|month|year)|next (?:weekend|week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|month|year)|yesterday|tomorrow|today|right now|now|this (?:morning|evening|weekend|week)|tonight)\b/g;
 const times=s=>[...clean(s).matchAll(tRe)].map(m=>m[0]==='right now'?'now':m[0]);
 const past=t=>t==='yesterday'||t.startsWith('last ');
 const future=t=>t==='tomorrow'||t.startsWith('next ');
 function timeConflict(q,a){
   const qt=times(q),at=times(a);
   if(!at.length)return false;
   if(qt.length&&!at.every(t=>qt.includes(t)))return true;
   if(/^(did you|what did you)/.test(q)&&at.some(future))return true;
   if(/^(will you|what will you|what are you going to)/.test(q)&&at.some(past))return true;
   return false;
 }
 const bare=/^(yes|no|yeah|yep|nope|예스|노|i do not know|no idea)$/;
 const contradiction=s=>/^yes\b.*\b(?:not|cannot|never)\b/.test(s)||/^no\b.*\bi (?:can|will|am|do|did)\b(?! (?:not|never))/.test(s);
 const stripLead=s=>s.replace(/^(yes|no) /,'').trim();
 const reasonOk=r=>/^(?:it|that|this|they|i|we|my \w+|the \w+)\s+(?:is|are|am|was|were|can|cannot|want|need|like|love|enjoy|prefer|have|has|feel|make|makes|help|helps|save|saves|give|gives|learn|study|work|see|get|go|take|taste|tastes|sound|sounds|look|looks|relax|exercise|miss|am|do|did|will|live|find|found|think|believe|remember|play|meet|eat|drink|read|run|walk|watch|listen|spend|visit|travel|talk|sing|cook)\b\s*\S+/.test(r)&&r.split(' ').length>=3;
 const posAction=/\b(?:run|walk|swim|cook|clean|read|write|study|work|travel|visit|watch|listen|play|go|eat|drink|meet|call|buy|shop|sleep|rest|drive|sing|dance|learn|help|exercise|take|have|do|make|start|finish|see|water|bake|ride|speak|practice|practise|relax|stay|spend|get|relax)\b/;
 const pastAction=/\b(?:ran|walked|swam|cooked|cleaned|read|wrote|studied|worked|traveled|travelled|visited|watched|listened|played|went|ate|drank|met|called|bought|shopped|slept|rested|drove|sang|danced|learned|learnt|helped|exercised|took|had|did|made|started|finished|saw|watered|baked|rode|spoke|practiced|practised|relaxed|stayed|spent|got)\b/;
 function sameTopic(body,target){
   return body===target||['really ','very much ','usually ','often ','also '].some(x=>body===x+target)||[' fast',' well',' very well',' a little',' sometimes',' every day',' a lot',' very much',' too'].some(x=>body===target+x);
 }
 function matchAnswer(a,answers){return answers.some(s=>clean(s)===a);}
 function roleGrade(a,m){
   if(matchAnswer(a,m.answers))return true;
   switch(m.roleKind){
    case 'order': return /^(?:could i (?:have|get)|can i (?:have|get)|i would like|may i have)\s+(?:some |a |an |the )?(?:coffee|tea|water|juice|milk|lemonade|orange juice|green tea|iced tea)(?: please)?$/.test(a);
    case 'asktime':return /^(?:what time is it(?: now)?|what is the time(?: now)?|could you tell me the time)$/.test(a);
    case 'weather':return /^(?:what is the weather like(?: today)?|how is the weather(?: today)?|is it (?:sunny|rainy|cloudy|windy|snowy)(?: today)?)$/.test(a);
    case 'have':return /^do you have (?:a |an |any )?(?:pen|pencil|book|bag|brother|sister|phone|umbrella)$/.test(a);
    case 'color':return /^what color is (?:this|it|the (?:book|bag|car|pen))$/.test(a);
    case 'ability':return /^can you (?:swim|run|cook|dance|sing|drive|ride a bike|speak english|play soccer)$/.test(a);
    case 'doing':return /^(?:what are you doing(?: now| right now)?|are you (?:reading|studying|working|eating|cooking|walking)(?: now)?)$/.test(a);
    case 'invite':return /^(?:would you like to|do you want to|shall we|let us) (?:go for a walk|walk|take a walk|have coffee|watch a movie|meet)(?: tomorrow)?$/.test(a)||/^how about (?:walking|taking a walk|having coffee|watching a movie) tomorrow$/.test(a);
    case 'prefer':return /^(?:which do you prefer|what do you prefer|do you prefer) (?:tea or coffee|coffee or tea)$/.test(a);
    case 'possessReply':return /^i (?:also )?have (?:\w+)(?: \w+){0,5}$/.test(a);
    case 'abilityReply':return /^i can /.test(a)&&posAction.test(a);
    case 'presentReply':return /^i am (?:also )?\w+ing(?: \w+){0,6}$/.test(a);
    case 'pastReply':return /^i /.test(a)&&pastAction.test(a);
    case 'futureReply':return /^i (?:will|am going to) /.test(a)&&posAction.test(a);
    case 'wantReply':return /^i (?:would like|want|prefer) (?:\w+)(?: \w+){0,5}$/.test(a);
    case 'habitReply':return /^i (?:usually |often |also )?/.test(a)&&posAction.test(a);
    case 'personal':return /^i (?:really )?(?:like|love|enjoy|prefer) (?:\w+)(?: \w+){0,4}$/.test(a);
    default:return false;
   }
 }
 function grade(text,m){
   const a=clean(text),q=clean(m.question),answers=m.answers||[];
   if(!a)return {ok:false,kind:'silent'};
   if(m.opening==='greeting')return {ok:/^(?:hello|hi|hey|good morning|good afternoon|good evening)(?: sida| there)?$/.test(a),kind:'greeting'};
   if(bare.test(a)||/\b(?:yes or no|no or yes|do not know)\b/.test(a))return {ok:false,kind:'expand'};
   if(timeConflict(q,a))return {ok:false,kind:'time'};
   if(contradiction(a)&&!matchAnswer(a,answers))return {ok:false,kind:'polarity'};
   if(m.roleKind)return {ok:roleGrade(a,m),kind:'role'};
   if(matchAnswer(a,answers)||old.judge(text,m))return {ok:true,kind:'exact'};
   const p=stripLead(a);
   let mm;
   if((mm=q.match(/^do you like (.+)$/))){
      const t=mm[1].replace(/\b(your)\b/g,'my');
      let f=p.match(/^i (?:really |very much |usually |often )?(?:like|love|enjoy|prefer|do not like|do not really like|do not enjoy) (.+)$/);
      if(f&&sameTopic(f[1],t))return {ok:true,kind:'variant'};
   }
   if((mm=q.match(/^can you (.+)$/))){
     const t=mm[1].replace(/\b(your)\b/g,'my');
     const f=p.match(/^i (?:can|cannot) (.+)$/);
     if(f&&sameTopic(f[1],t))return {ok:true,kind:'variant'};
   }
   if((mm=q.match(/^who is this in (.+?) family$/))){
      const kin=answers.map(clean).map(x=>x.match(/\b(mother|mom|father|dad|sister|brother|grandmother|grandma|grandfather|grandpa|aunt|uncle|cousin|daughter|son)$/)?.[1]).filter(Boolean);
      if(kin.some(k=>new RegExp('^(?:this is |it is |he is |she is )?(?:his|her|their) '+k+'$').test(p)))return {ok:true,kind:'variant'};
   }
   if(q.startsWith('what color')){
      let cols=['red','blue','green','yellow','white','black','pink','purple','orange','brown','gray','grey'];
      if(cols.includes(a)&&answers.some(s=>clean(s).endsWith(' '+a)))return {ok:true,kind:'short'};
   }
   if(/^what is .+ doing\b/.test(q)&&/^(?:he|she|they) (?:is|are) /.test(p)){
      const action=p.replace(/^(?:he|she|they) (?:is|are) /,'');
      if(answers.some(s=>clean(s).replace(/^\w+ (?:is|are) /,'')===action))return {ok:true,kind:'variant'};
      if(action.split(' ').length>=1&&answers.some(s=>clean(s).replace(/^\w+ (?:is|are) /,'').startsWith(action+' ')))return {ok:true,kind:'short'};
   }
   if(/^what (?:did you do|will you do|are you going to do)\b/.test(q)&&!q.includes('why')){
      if(/^what did/.test(q)&&/^i /.test(p)&&pastAction.test(p))return {ok:true,kind:'variant'};
      if(!/^what did/.test(q)&&/^i (?:will|am going to|am planning to) /.test(p)&&posAction.test(p))return {ok:true,kind:'variant'};
   }
   if(/^why do you like to /.test(q)||q.includes(' and why')||q.endsWith(' why')){
      const b=a.indexOf('because ');
      if(b>=0){
         const r=a.slice(b+8),prefix=a.slice(0,b).trim();
         if(reasonOk(r)){
            if(/^why /.test(q)&&(prefix===''||answers.some(s=>clean(s).split(' because ')[0]===prefix)||(/^i (?:like|love|enjoy|prefer) /.test(prefix)&&answers.some(s=>clean(s).split(' because ')[0].split(' ').slice(-1)[0]===prefix.split(' ').at(-1)))))return {ok:true,kind:'reason'};
            if(/^which do you prefer/.test(q)&&answers.some(s=>clean(s).split(' because ')[0]===prefix))return {ok:true,kind:'reason'};
            if(/^what (?:will you do|are you going to do)/.test(q)&&/^i (?:will|am going to|am planning to) /.test(prefix)&&posAction.test(prefix))return {ok:true,kind:'reason'};
         }
      }
   }
   if(q.startsWith('order ')&&/^(?:could i (?:have|get)|can i (?:have|get)|i would like|may i have) /.test(a)){
      const target=q.replace(/^order /,'').replace(/ politely$/,'');
      if(a.endsWith(target+' please')||a.endsWith(target))return {ok:true,kind:'variant'};
   }
   return {ok:false,kind:'retry'};
 }
 function lessonBank(raw,level,day){
   const data=raw[String(level)],entry=data.days[day-1];
   const missions=entry[2].map(([i,kind],index)=>{
      let [visual,scene,question,answers]=data.bank[i];
      return {visual,scene,question,answers,game:kind,level,day,index};
   });
   return {title:entry[0],theme:entry[1],missions};
 }
 function opening(raw,level,day){return [{visual:'👋',scene:'시다 선생님과 인사하기',question:'Hello!',answers:['Hello!','Hi!'],opening:'greeting',level},...(day>1?lessonBank(raw,level,day-1).missions.slice(0,2).map(m=>({...m,opening:'review'})):[])];}
 const roles={
  4:{roleKind:'asktime',visual:'🕒',scene:'시다에게 지금 몇 시인지 물어보세요.',question:'Ask me what time it is.',answers:['What time is it?','What time is it now?'],response:'It is three o’clock.'},
  5:{roleKind:'weather',visual:'🌤️',scene:'시다에게 오늘 날씨를 물어보세요.',question:'Ask me about the weather today.',answers:['What is the weather like today?','How is the weather today?'],response:'It is sunny today.'},
  6:{roleKind:'have',visual:'🖊️',scene:'시다가 펜을 가지고 있는지 물어보세요.',question:'Ask me if I have a pen.',answers:['Do you have a pen?'],response:'Yes, I do.'},
  7:{roleKind:'color',visual:'🟦',scene:'시다에게 이 물건의 색깔을 물어보세요.',question:'Ask me what color this is.',answers:['What color is this?','What color is it?'],response:'It is blue.'},
  8:{roleKind:'ability',visual:'🏊',scene:'시다에게 수영할 수 있는지 물어보세요.',question:'Ask me if I can swim.',answers:['Can you swim?'],response:'Yes, I can.'},
  9:{roleKind:'doing',visual:'📖',scene:'시다에게 지금 무엇을 하고 있는지 물어보세요.',question:'Ask me what I am doing.',answers:['What are you doing?','What are you doing now?'],response:'I am reading a book.'},
  10:{roleKind:'order',visual:'☕',scene:'카페에서 마시고 싶은 음료를 정중하게 주문하세요.',question:'Order a drink, please.',answers:['Could I have coffee, please?','I would like tea, please.'],response:'Of course. Here you are.'},
  11:{roleKind:'invite',visual:'🚶',scene:'시다에게 내일 산책하자고 제안하세요.',question:'Invite me to take a walk tomorrow.',answers:['Would you like to take a walk tomorrow?','Let us go for a walk tomorrow.'],response:'That sounds great!'},
  12:{roleKind:'prefer',visual:'🍵',scene:'시다가 차와 커피 중 무엇을 좋아하는지 물어보세요.',question:'Ask me which I prefer, tea or coffee.',answers:['Which do you prefer, tea or coffee?','Do you prefer tea or coffee?'],response:'I prefer tea because it helps me relax.'}
 };
 function roleFor(level){return {...roles[level],level,role:true};}
 function routeNext(level,day,completed){
   if(completed.length===20)return level===12?{level:13,day:1,external:true}:{level:level+1,day:1};
   const remaining=Array.from({length:20},(_,i)=>i+1).filter(d=>!completed.includes(d));return {level,day:remaining.find(d=>d>day)||remaining[0]||1};
 }
 g.MomoGrade={clean,grade,lessonBank,opening,roleFor,routeNext,timeConflict};
})(window);

// Each answer unlocks a clue in an original, curriculum-aligned expedition.
// No additional taps, speech turns, API calls, or graded content are required.
window.MomoQuest=(()=>{
  const worlds={
    4:{name:'숫자의 보물섬',icon:'🧭',verb:'숫자와 시간 단서',reward:'시간의 보물',rewardIcon:'🏆',stops:[['🔢','숫자 암호'],['🕰️','시간 열쇠'],['🗝️','비밀 열쇠'],['💎','보물 상자']],dest:['숫자 동굴','시계탑','숫자 다리','달빛 정원','황금 금고','시간 항구','별빛 계단','모래시계 숲','비밀 전화국','숫자 기차역','아침 마을','정오 광장','저녁 등대','약속의 길','하루의 미로','시계 요새','시간 여행로','별자리 성문','황금 시계방','보물섬의 심장']},
    5:{name:'맛있는 탐험대',icon:'🧺',verb:'음식·날씨 단서',reward:'탐험대의 만찬',rewardIcon:'🍱',stops:[['🍎','과일 바구니'],['🌤️','날씨 지도'],['📅','요일 표지'],['🍱','비밀 만찬']],dest:['과일 시장','딸기 농장','빵 굽는 마을','햇살 피크닉','무지개 카페','비 오는 시장','월요일 아침','바람 부는 언덕','달콤한 정원','주말 축제','채소 골목','따뜻한 식탁','구름 전망대','초록 농장','일요일 소풍','일곱 요일의 길','날씨 전망소','숨은 레시피','마법의 주방','탐험대 축제']},
    6:{name:'잃어버린 물건 수색대',icon:'🔍',verb:'가족·소지품 단서',reward:'잃어버린 보물 가방',rewardIcon:'🎒',stops:[['🕵️','단서 찾기'],['📷','가족 앨범'],['🧩','물건 조각'],['🎒','보물 가방']],dest:['잃어버린 가방','가족 사진관','책상 서랍','공원의 물건','비밀 보관함','할머니의 집','학교 사물함','분실물 센터','가족 정원','책장 속 단서','여행 가방','도서관 책상','동네 우체통','사진 앨범','친구의 방','지도 조각 창고','수상한 소포','열쇠 찾는 길','가방의 비밀','모든 물건 찾기']},
    7:{name:'색깔 지도의 비밀',icon:'🎨',verb:'색깔·일상 단서',reward:'무지개 지도',rewardIcon:'🌈',stops:[['🟥','첫 색 조각'],['🟦','두 번째 색'],['🟨','세 번째 색'],['🌈','지도 완성']],dest:['빨간 책방','파란 호수','노란 골목','초록 숲길','무지개 광장','색깔 화방','아침 산책로','그림 창고','일상의 거리','색깔 기차','하얀 정원','보라색 다리','주황 놀이터','분홍 카페','색의 미로','그림 박물관','비밀 색상표','무지개 터널','지도 제작소','일곱 빛깔 축제']},
    8:{name:'능력 모험단',icon:'⚡',verb:'할 수 있는 일 단서',reward:'만능 모험가 훈장',rewardIcon:'🏅',stops:[['🏃','도전 배지'],['🏊','능력 배지'],['🎵','재능 배지'],['🏅','모험가 훈장']],dest:['달리기 트랙','댄스 마루','공놀이 광장','수영장 탐험','재능 축제','높은 다리','요리 교실','음악 무대','자전거 도로','스포츠 센터','노래하는 숲','그림 그리는 방','게임 체육관','용기의 언덕','팀워크 광장','영어 도전장','특기 모험로','능력의 관문','결승 미션','모험가 시상식']},
    9:{name:'행동 탐정 사무소',icon:'🕵️',verb:'현재 행동·신체 단서',reward:'명탐정 배지',rewardIcon:'🔎',stops:[['👀','현장 관찰'],['📸','행동 증거'],['📁','사건 파일'],['🔎','사건 해결']],dest:['달리는 사람','책 읽는 사람','의자에 앉은 사람','조용한 공원','탐정 사무소','체육관 현장','도서관 사건','음악실의 단서','카페 관찰','동네 광장','산책하는 사람','주방 현장','병원 안내소','친구의 행동','동작 사진관','현장 기록실','비밀 증거함','마지막 목격자','사건의 조각','오늘의 명탐정']},
    10:{name:'시간 탐정의 사건 파일',icon:'⏳',verb:'과거 경험·주문 단서',reward:'과거의 기록',rewardIcon:'📜',stops:[['📆','지난 일'],['🎞️','기억 조각'],['🧩','사건 순서'],['📜','기록 복원']],dest:['지난 주말의 아침','어제의 카페','잃어버린 일기','영화의 기억','추억의 식탁','어제의 공원','시장 기록','옛 친구의 편지','여행 사진','지난밤의 이야기','코러스 무대','주문서의 비밀','기차표의 흔적','어제의 도서관','시간 기록실','추억 박물관','지난 일의 퍼즐','오래된 앨범','시간의 문','과거 탐정의 결말']},
    11:{name:'생활 회화 탐험대',icon:'🗺️',verb:'생활 상황 회화 단서',reward:'생활 회화 마스터',rewardIcon:'🎫',stops:[['☕','주문'],['🚆','교통·감사'],['🤝','제안·초대'],['🎫','실생활 회화']],dest:['카페와 식당','버스와 기차','가족의 주말','상점과 친구','직장과 예약','카페 주문 연습','교통과 감사 연습','휴식과 제안 연습','반품과 초대 연습','동료와 약속 연습','카페와 식당 응용','교통 상황 응용','가족과 휴식 응용','쇼핑과 초대 응용','직장과 예약 응용','정중한 주문 종합','교통·감사 종합','휴식·가족 활동 종합','반품·친구 초대 종합','동료 소개·약속 취소 종합']},
    12:{name:'비밀의 방 탈출',icon:'🚪',verb:'의견·이유 회화 단서',reward:'최종 탈출 성공',rewardIcon:'🏆',stops:[['🗝️','선택의 열쇠'],['💡','이유의 암호'],['🧩','대화 퍼즐'],['🚪','탈출문 열기']],dest:['선택의 방','취향의 방','커피의 방','이유의 방','첫 번째 탈출문','초대의 방','의견의 방','여행의 방','음식의 방','취미의 방','비밀 카페','선물의 방','친구의 방','도서관의 방','대화의 관문','논리의 방','빛의 미로','마지막 암호','최종 관문','중급으로 가는 문']}
  };
  const get=(level,day)=>({...worlds[level],destination:worlds[level].dest[day-1]});
  const create=(level,day)=>({level,day,found:[],ids:new Set(),conversations:0,last:null});
  function award(state,m){
    if(m.role){state.conversations++;return {note:'시다와 대화 성공!',voice:null};}
    if(!Number.isInteger(m.baseIndex)||m.bonus||m.opening||state.ids.has(m.baseIndex))return null;
    state.ids.add(m.baseIndex);state.found.push({visual:m.visual,scene:m.scene});let n=state.found.length,w=get(state.level,state.day);
    state.last=m.scene;
    if(n===12)return {note:w.reward+' 획득!',voice:state.level===12?'축하해요! 탈출에 성공했어요!':'축하해요! 오늘의 보물 획득!'};
    if(n===17)return {note:'모든 단서 발견! 완벽한 탐험',voice:'모든 단서를 찾았어요! 완벽해요!'};
    if([3,6,9].includes(n)){let name=w.stops[n/3-1][1];return {note:name+' 획득!',voice:name+' 획득!'};}
    return {note:n>12?'보너스 단서 획득 · '+(n-12)+'/5':w.verb+' 획득 · '+n+'/12',voice:null};
  }
  const el=id=>document.getElementById(id);
  function render(state,latest=null){
    const w=get(state.level,state.day),n=state.found.length,secured=Math.min(12,n),bonus=Math.max(0,n-12);
    el('questBoard').setAttribute('data-world',String(state.level));
    el('questBoard').setAttribute('data-win',n>=12?'true':'false');
    el('questWorld').textContent=w.icon+' '+w.name;
    el('questDestination').textContent=w.destination;
    el('questCount').textContent=n>=12?'보너스 '+bonus+'/5':'단서 '+secured+'/12';
    el('questGoal').textContent=n===17?'🎉 모든 단서 발견!':n>=12?w.rewardIcon+' '+w.reward+' 획득!':w.stops[Math.floor(secured/3)][0]+' '+w.stops[Math.floor(secured/3)][1]+'까지 '+(3-secured%3)+'개';
    el('questLast').textContent=latest?latest.note:state.last?'최근 발견: '+state.last:'영어로 답하고 단서를 모아요.';
    if(state.conversations)el('questTalk').textContent='💬 대화 '+state.conversations;
    else el('questTalk').textContent='';
    for(let i=0;i<4;i++){
      const count=Math.min(3,Math.max(0,secured-i*3)),[icon,label]=w.stops[i];
      el('questStop'+i).setAttribute('data-state',count===3?'open':i===Math.floor(secured/3)?'active':'locked');
      el('questIcon'+i).textContent=count===3?icon:i===3?'🔒':icon;
      el('questLabel'+i).textContent=label;
      el('questPips'+i).textContent='●'.repeat(count)+'○'.repeat(3-count);
    }
    for(let i=0;i<12;i++){
      const tile=el('questToken'+i),f=state.found[i];
      tile.textContent=f?f.visual:'·';
      tile.setAttribute('data-found',f?'true':'false');
      tile.setAttribute('aria-label',f?'발견한 단서 '+f.scene:'아직 닫힌 단서');
    }
    el('questTrack').setAttribute('aria-valuenow',String(secured));
    el('questTrack').style.width=(secured/12*100)+'%';
  }
  return {get,create,award,render};
})();


// Read-only textbook preview: uses the very same unpacked lesson bank as the tutor.
(() => {
  const api=window.momoElementary;
  if(!api || typeof api.unpack!=='function') return;
  let lessons=[], refresh=()=>{};
  const unpack=api.unpack;
  api.unpack=function(raw){ const result=unpack.call(this,raw); lessons=result; return result; };
  const render=api.render;
  api.render=function(...args){const result=render.apply(this,args);try{refresh();}catch{}return result;};
  function mount(){
    const start=document.getElementById('start');
    const picker=document.getElementById('day');
    const course=document.getElementById('course');
    const chat=document.getElementById('chatSection');
    if(!start||!picker||!course||document.getElementById('textbookPreview'))return;
    const root=document.createElement('details');
    root.id='textbookPreview';
    root.className='lessonPicker';
    root.style.margin='12px 0';
    const summary=document.createElement('summary');
    summary.textContent='📖 교재 보기';
    const body=document.createElement('div');
    body.setAttribute('aria-live','polite');
    const title=document.createElement('h3');
    const items=document.createElement('ol');
    items.style.padding='0 0 0 24px';
    items.style.margin='12px 0';
    const close=document.createElement('button');
    close.type='button';
    close.className='control';
    close.textContent='교재 닫기';
    close.addEventListener('click',()=>{root.open=false;summary.focus();});
    body.append(title,items,close);
    root.append(summary,body);
    start.before(root);
    function draw(){
      if(!root.open)return;
      const lesson=lessons.find(x=>x.day===Number(picker.value));
      items.replaceChildren();
      if(!lesson){title.textContent='교재를 불러오는 중입니다. 잠시 후 다시 열어 주세요.';return;}
      title.textContent='초급 '+(Number(course.value)-3)+'단계 · '+lesson.day+'일차 · '+lesson.theme;
      for(const m of lesson.missions){
        const li=document.createElement('li');
        li.style.margin='12px 0';
        const scene=document.createElement('div');
        scene.textContent=m.scene;
        const question=document.createElement('strong');
        question.textContent=m.question;
        const answer=document.createElement('div');
        answer.textContent='예시 답: '+m.answers[0];
        li.append(scene,question,answer);
        items.append(li);
      }
    }
    refresh=draw;
    root.addEventListener('toggle',draw);
    picker.addEventListener('change',draw);
    start.addEventListener('click',()=>{root.open=false;});
    if(chat){
      const sync=()=>{root.hidden=!chat.hidden;if(root.hidden)root.open=false;};
      new MutationObserver(sync).observe(chat,{attributes:true,attributeFilter:['hidden']});sync();
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

// Approved Stage 08 / Day 06 lesson video; keep welcome video and all other lessons unchanged.
(() => {
  const mount = () => {
    const course=document.getElementById('course'), day=document.getElementById('day'), start=document.getElementById('start'), welcome=document.getElementById('lessonTutorVideo');
    if(!course||!day||!start||!welcome||document.getElementById('stage08Day06Video')) return;
    const box=document.createElement('section'); box.hidden=true; box.style.margin='12px 0'; box.id='stage08Day06Video';
    const heading=document.createElement('h3'); heading.textContent='6일차 · 식당에서 주문하기'; heading.style.margin='0 0 8px';
    const video=document.createElement('video'); video.controls=true; video.playsInline=true; video.preload='metadata'; video.setAttribute('aria-label','초급 8단계 6일차 식당에서 주문하기 수업 영상'); video.style.cssText='display:block;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;';
    box.append(heading,video); welcome.before(box);
    const chat=document.getElementById('chatSection');
    const sync=()=>{
      const active=course.value==='11'&&day.value==='6'&&(!chat||chat.hidden);
      box.hidden=!active;
      if(active&&!welcome.paused) welcome.pause();
      if(active && !video.hasAttribute('src')) video.src='/elementary/stage08-day06-v5.mp4';
      if(!active&&!video.paused) video.pause();
    };
    course.addEventListener('change',()=>queueMicrotask(sync)); day.addEventListener('change',()=>queueMicrotask(()=>{sync();if(!box.hidden) requestAnimationFrame(()=>box.scrollIntoView({block:'start',behavior:'smooth'}));}));
    const api=window.momoElementary; if(api&&typeof api.render==='function'){const render=api.render;api.render=function(...args){const result=render.apply(this,args);sync();return result;};}
    if(chat)new MutationObserver(sync).observe(chat,{attributes:true,attributeFilter:['hidden']});
    new MutationObserver(sync).observe(day,{childList:true,subtree:true});
    video.addEventListener('play',()=>{if(!welcome.paused)welcome.pause();});
    welcome.addEventListener('play',()=>{if(!video.paused)video.pause();});
    sync();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
