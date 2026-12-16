import {topics} from './topics.js';
export const normalize=s=>String(s??'').toLowerCase().normalize('NFKC').replace(/[\u2018\u2019]/g,"'").replace(/(\d+):(\d+)/g,'$1 $2').replace(/['’]/g,'').replace(/[^a-z0-9가-힣]+/g,' ').trim();
const pass={ok:true,code:'ok',text:'정답이에요!'};
const retry=(text,code='retry')=>({ok:false,text,code});
const review=retry('자동 채점으로 확인하기 어려워요. 핵심 내용을 더해 다시 말해 주세요.','review');
const alias={
 mother:'mother mom mum mommy mummy mama',father:'father dad daddy papa',grandmother:'grandmother grandma granny',grandfather:'grandfather grandpa granddad grandad',aunt:'aunt auntie aunty',sister:'sister sis',brother:'brother bro',
 sunny:'sunny',rainy:'raining rainy',snowy:'snowy snowing',cloudy:'cloudy overcast',windy:'windy',
 eyes:'eyes eye',ears:'ear ears',shoulders:'shoulders shoulder',arms:'arm arms',hands:'hand hands',legs:'leg legs',feet:'feet foot',
 chicken:'chicken rooster hen',dog:'dog puppy',cat:'cat kitten',rabbit:'rabbit bunny'};
const food='rice meat bread chicken pork beef vegetables salad pasta pizza noodles eggs fruits sandwiches sandwich soup fruit sushi ramen cakes cake tofu toast cereal bananas apples fish dumplings curry burgers chocolate kimchi cheese pancakes yogurt spaghetti tacos eggs hamburger steak seafood bibimbap';
const sport='run walk go swim read books paint exercise hike music cook draw watch dance shop play games football soccer basketball movies guitar piano cycling tennis friends family bike relax work sleep tv garden clean bake bread camp ride hiking shopping traveling sing study';
const trial={
8:[
/\b(fine|great|good|well|happy|sad|excellent|wonderful|tired|fantastic|okay|ok|sick|terrific|bad|busy|excited|bored|awful|better|amazing|hungry|pretty good|not bad|so so|not too bad|sleepy|depressed|stressed|doing alright)\b/,
/^(yes( i am| im hungry| please)?|no( im not| i am not| thanks| thank you)?|i am|im not)$|\b(starving|full|famished|hungry|just ate)\b/,
/^(yes( i do| i love it)?|no( i dont| i do not)?|i do|i dont)$|\b(like|enjoy|love|hate|listen to|prefer|dislike) (music|it|jazz|pop|rock|singing|songs?|classical|k pop)\b/,
/^(yes( i can)?|no( i cant| i cannot)?|i can|i cant|i cannot|of course)$|\b(swim|swimming|swimmer)\b/,
food,'tea coffee milk beer orange juice cola lemonade water soda smoothies wine chocolate smoothie coke latte',
/\b(going|headed|heading|go|walking|running|driving|on my way|off to|to the|home|school|work|library|park|store|market|nowhere)\b/,
/^(im|i am|we are|were|just|currently) (?:\w+ ){0,3}\w+ing\b|^(nothing|studying|working|reading|cooking|running|watching tv)$/,
sport,/\b(noon|midnight|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[0-9]{1,2}(?:pm|am)?|late|early)\b/],
10:[
/^(?:(?:hi|hello) )?(?:my name is|my names|im|i am|call me|this is) (?!from |fine\b|happy\b|good\b|sorry\b)[a-z]+(?: [a-z]+){0,3}$/,
/^(?:im |i am |i come |i came |originally )?(from |born in |live in )[a-z]|^(?:korea|seoul|south korea|china|japan|america|canada|busan)$/,
sport,/^(?:yes|no|sure|please|id love some|that would be great|im fine|i would|i wouldnt|water please|no thanks)\b/,
/\b(turn|go|keep|bear|on|take|your|the|first|second) (?:the )?(?:first |second |your )?(?:left|right)\b|\b(straight|blocks?|across|corner|next to|near|behind|beside|opposite|street|over there|left side|right side)\b/,food,
/^(yes|no|sure|sorry|of course|go ahead|it is|its|take it|you can|please sit)\b/,
/^(yes|sure|no|of course|certainly|sorry|im sorry|i can|i cant|let me|id be happy|ill help|i will|no problem)\b/,
/\b(ill|i will|im going to|i am going to|i plan to|i have|tomorrow|no plans|nothing)\b/,
/\b(see you|bye|goodbye|take care|you too|talk to you|nice talking|have a good|so long)\b/],
11:[
/\b(tea|chai)\b.*\b(without (any )?sugar|no sugar|sugar free|unsweetened|hold the sugar)\b|\b(sugar free|unsweetened|no sugar)\b.*tea/,
/\b(vegetarian|vegan|meatless|no meat|without meat|meat free|plant based)\b/,
/\b(thanks|thank you|kind of you|appreciate)\b/,
/\b(city hall|cityhall)\b.*\b(stop|train|next)\b|\b(stop|go|take|reach|get)\b.*\b(city hall|cityhall)\b/,
'read meditate sleep music shower book bath pray yoga walk relax stretch watch listen breathe',
/\b(lets|how about|why dont|what about|shall we|we could|would you like|want to|we should)\b/,
'return refund money exchange back replace',
/\b(lunch|eat|meal)\b.*\b(together|with me|with us)\b|\b(lets|want|join|would you|could we|shall we|how about|can we|free for)\b.*\b(lunch|eat|meal)\b/,
'coworker colleague teammate partner meet/meet this introduce works work is',
/\b(cancel|reschedule|postpone|cant make|cannot make|cant come|cannot come|cant attend|unable to|not able|wont be able)\b/],
12:[
sport,'bus car walked walk taxi subway bicycle train drove drive bike foot ride here rode came plane scooter motorcycle',
food+' nothing skipped',/\b(ill|i will|im going to|i am going to|i plan|i have|tomorrow|going to|well visit)\b/,
'tea coffee both neither','spring winter autumn summer fall weather warm hot cold cool flowers snow sun rain holiday beach',
/\b(turn|go|keep|bear|on|take|your|the|first|second) (?:the )?(?:first |second |your )?(?:left|right)\b|\b(straight|blocks?|across|corner|next to|near|behind|beside|opposite|street|over there|left side|right side)\b/,
'rest sleep water doctor medicine aspirin relax hospital painkiller lie drink',
/\b(visit|travel|go to|fly to|id love to|see the)\b/,
/\b(dinner|eat|meal)\b.*\b(together|with me|with us)\b|\b(lets|want|join|would you|could we|shall we|how about|can we|free for)\b.*\b(dinner|eat|meal)\b/]
};
const stem=w=>w.length<4?w:w.replace(/ies$/,'y').replace(/(?:s|ing|ed|ly)$/,'').replace(/e$/,'');
function concepts(words,spec){
 const groups=spec.split('/').map(g=>g.split(' '));
 const used=new Set();
 function cover(i){
  if(i===groups.length)return true;
  for(const w of words){
   if(used.has(w)||!groups[i].some(k=>w===k||(k.length>=4&&stem(w)===stem(k))))continue;
   used.add(w);if(cover(i+1))return true;used.delete(w);
  }
  return false;
 }
 return cover(0);
}
const translation=[
 [/환경|자연/,/미래|다음|후대|후손|자손/,/함께|협력|힘을? ?합|힘을? ?모|같이|공동/,/보호|지켜|지키|보전/],
 [/\b(our country|our nation|korea|we)\b/,/expand|strengthen|broaden|increas|extend|enhanc|deepen|grow/,/international|global|other countries|abroad|overseas/,/cooperat|collaborat|partnership|ties/,/scien/,/techn|tech\b/,/educat/],
 [/백신|접종/,/깨끗|청결|안전한 물|식수/,/의료|의학|건강 정보|보건 정보/,/질병|병을|질환|감염병/,/줄|감소|예방|낮추/],
 [/sustainab/,/develop|progress/,/econom/,/growth|grow|develop|expansion/,/environment|nature|ecolog/,/protect|preserv|conserv|safeguard/,/balanc|harmon|together|hand in hand|reconcil|go along/],
 [/기술/,/교육/,/환경/,/국가|나라|국제|세계|국경/,/협력|협동|힘을? ?합|함께/,/지식|정보/,/관점|시각|생각|견해|의견/,/평화/,/지속/]
];
function closed(n,q,t){
 const key=q.key;
 if(n===1)return key==='yes'?/^(yes|yeah|yep|yes it is)$/.test(t):/^(no|nope|no it is not|no it isnt|no its not)$/.test(t);
 if(n===2)return key.startsWith('yes')?/^yes it is$/.test(t):/^no (it isnt|it is not|its not|it isn t)$/.test(t);
 if(n===4){
  const num=parseInt(q.label);
  const base=t.replace(/^(?:it is|its|that is|this is) /,'').replace(/^(?:the )?number (?:is )?/,'');
  const prefix='(?:'+key+'|0?'+num+'|'+(num===1?'won':key)+')';
  return new RegExp('^'+prefix+(q.type==='time'?'(?: (?:o ?clock|00|sharp))?(?: (?:am|pm|a m|p m))?':'')+'$').test(base);
 }
 let bare=t.replace(/^(?:it is|its|this is|that is|that s|thats|today is|todays|the weather is|the color is|the colour is|the answer is|he is|she is|hes|shes|these are|they are|theyre|those are|i use|we use|you use|it s|i see) /,'').replace(/^(?:a|an|the|my|your|our|his|her) /,'');
 if(n===9)bare=bare.replace(/ to (?:see|hear|smell|speak|walk|hold)(?: things| sounds| flowers| a pencil)?$/,'');
 if(n===6)bare=bare.replace(/^(?:younger|older|little|big|elder|paternal|maternal) /,'');
 if(n===5)bare=bare.replace(/^(?:a )?/,'').replace(/ (?:day|today|outside)$/,'');
 return (alias[key]||key).split(' ').includes(bare);
}
const filler=new Set('the a an and of i me we is it my in on at to from was has would will for your this that with am do are or but just then have you as be they im can could if us an does by how like so what when where why who you our think believe important because agree should example some first very really today yesterday word something people about good bad would want'.split(' '));
export function grade(stage,index,raw,entries=[]){
 const n=stage.id,q=stage.questions[index],t=normalize(raw),prompt=normalize(q.q);
 if(!t)return retry('잘 못 들었어요. 다시 말해 주세요.');
 if(t===prompt || (prompt.length>22&&t.includes(prompt)))return retry('질문을 반복하지 말고 직접 답해 주세요.','echo');
 if(q.read)return t.replace('9 oclock','nine oclock')===normalize(q.read)?pass:retry('안내 문구를 빼고 제시된 문장만 그대로 읽어 주세요.');
 if(n<=7||n===9)return closed(n,q,t)?pass:retry(n===2?'사진을 보고 세 단어로 다시 대답해 보세요.':'사진이나 그림을 보고 다시 말해 보세요.');
 if(n>=10&&entries.some((entry,i)=>i!==index&&entry?.ok&&entry.text===t))return retry('다른 문항과 같은 답입니다. 이번 질문에 맞게 다시 답해 주세요.','duplicate');
 if(n===27){
  if(q.korean&&!/(다|요|죠|합니다|됩니다|해|지|음|자|니다|습니다|돼|야|어|라)$/.test(t))return review;
  if(!q.korean&&!/\b(we|is|are|must|should|has|have|needs?|requires?|calls?|expands?|promotes?|increases?|can|will|balances?|demands?|expanding|increasing|strengthening)\b/.test(t))return review;
  if(q.korean?!/[가-힣]/.test(t):/[가-힣]/.test(t))return retry(q.korean?'한국어로 통역해 주세요.':'영어로 통역해 주세요.');
  if(q.korean?/환경.{0,6}(파괴|훼손)|필요 없|하지 않|말아야|증가했/.test(t):/\b(not|never|reducing|shrinking|less|decreasing|without)\b/.test(t))return review;
  return translation[index].every(re=>re.test(t))?pass:review;
 }
 if(/[가-힣]/.test(t)||!/[a-z]/.test(t))return retry('영어로 답해 주세요.');
 const w=t.split(' '),u=[...new Set(w)];
 if(w.length>5 && u.length<=Math.min(4,w.length/2))return retry('단어를 반복하지 말고 문장으로 말해 주세요.');
 if(n<=12){
  if(w.length>22||/\b(yes and no|no and yes|yes or no)\b/.test(t))return review;
  const rule=trial[n][index];
  return (typeof rule==='string'?concepts(u,rule):rule.test(t))?pass:review;
 }
 const spec=topics[n].split('\n')[index];
 if(w.length<(n<=16?3:n===17?5:n<=19?6:n<=22?7:8))return retry('완성된 문장으로 조금 더 자세히 말해 주세요.');
 const promptSet=new Set(prompt.split(' ').map(stem));
 const content=u.filter(x=>!filler.has(x)&&x.length>1);
 const fresh=content.filter(x=>!promptSet.has(stem(x)));
 if((n!==14&&!fresh.length)||(n>=17&&(content.length<3||fresh.length<(n===18?1:2))))return review;
 if(n>=13&&n<=16&&w.length>11&&content.filter(a=>concepts([a],spec.replaceAll('/',' '))).length<2)return review;
 if((n===23||n===24)&&index===4&&w.length<55)return retry('1분 발표 과제입니다. 구체적인 설명을 더해 말해 주세요.','short');
 if(!concepts(u,spec))return review;
 if(n>=23&&n<=24&&index===4&&u.length<28)return review;
 if(n>=17&&!/\b(am|im|is|are|be|can|could|would|should|will|may|might|need|makes?|had|was|has|have|were|must|helps?|i|we|my|they|us|our|because|so|if|while|for|by|lets|but|when|with|and|until|to|than|from|of|in|which|that)\b/.test(t))return review;
 return pass;
}
export function save(entries,index,raw,result){
 entries[index]={ok:result.ok,code:result.code,text:normalize(raw)};
}
export function tally(stage,entries){
 const count=stage.questions.reduce((v,_,i)=>v+Number(entries[i]?.ok===true),0);
 return {count,pass:count>=stage.limit,review:entries.filter(x=>x?.code==='review').length};
}
