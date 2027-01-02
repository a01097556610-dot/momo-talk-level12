(()=>{
 if(!/^\/lesson\/?$/.test(location.pathname))return;
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const panel=el('section',null,'momo-unified-study');panel.setAttribute('aria-label','통합 교재');
 const old=document.querySelector('main')||document.querySelector('.app')||document.body.firstElementChild;
 if(!old)return;
 const anchor=el('span');anchor.id='momo-existing-training';old.before(anchor,panel);
 let current='',controller;
 const details=(title,answer)=>{const e=el('details',null,'mu-answer');e.append(el('summary',title),el('p',answer));return e};
 const run=async()=>{
  const p=new URLSearchParams(location.search),s=Number(p.get('stage')),d=Number(p.get('day')||1);
  if(!Number.isInteger(s)||s<1||s>39||d<1||d>20)return;
  const key=s+':'+d;if(key===current)return;current=key;controller?.abort();controller=new AbortController();
  panel.replaceChildren(el('p','통합 교재 불러오는 중…'));
  try{
   const res=await fetch('/api/momo-unified/lesson?stage='+s+'&day='+d,{signal:controller.signal});if(!res.ok)throw Error('lesson');
   const {lesson:l}=await res.json();if(current!==key)return;
   const top=el('div',null,'mu-top');top.append(el('span',l.course+' '+l.local_stage+'단계 · '+d+'회차'));
   const label=el('label','회차 '),select=el('select');select.setAttribute('aria-label','교재 회차');
   for(let n=1;n<=20;n++){const opt=el('option',n+'회차');opt.value=n;opt.selected=n===d;select.append(opt)}
   select.addEventListener('change',()=>{const u=new URL(location.href);u.searchParams.set('day',select.value);location.assign(u.href)});label.append(select);top.append(label);
   const fold=el('details',null,'mu-fold');fold.open=!l.approved_media_reference;fold.append(el('summary',l.title+' · 통합 교재'));
   const content=el('div',null,'mu-content');content.append(el('p',l.learning_goal,'mu-goal'));
   if(l.cards?.length){for(const [i,c] of l.cards.entries()){const card=el('article',null,'mu-card');card.append(el('h3','연습 '+(i+1)));if(c.image){const img=el('img');img.src=c.image;img.alt='학습 사진';img.loading='lazy';card.append(img);if(/숨김|가리/.test(c.display||'')){const b=el('button','사진 확인 (2초)');img.hidden=true;b.type='button';b.onclick=()=>{img.hidden=false;setTimeout(()=>img.hidden=true,2000)};card.append(b)}}card.append(el('p',c.question_en,'mu-en'),el('p',c.question_ko),details('정답 확인',c.answer_en+' · '+c.answer_ko));content.append(card)}}
   else if(l.practice_cards?.length){for(const c of l.practice_cards){const card=el('article',null,'mu-card');card.append(el('h3',c.display),el('p',l.korean_question),details('정답 확인',c.answer_en));content.append(card)}}
   else{if(l.english_question)content.append(el('p',l.english_question,'mu-en'));if(l.korean_question)content.append(el('p',l.korean_question));if(l.english_text)content.append(details('본문 및 모범 표현 보기',l.english_text));if(l.korean_text)content.append(details('한국어 해석 보기',l.korean_text));if(l.structure)content.append(el('p',l.structure));}
   if(l.task)content.append(el('h3','실전 말하기'),el('p',l.task));if(l.practice_rule)content.append(el('p',l.practice_rule));
   content.append(el('h3','성취 목표'),el('p',l.achievement));if(l.source_note)content.append(el('p',l.source_note,'mu-note'));
   if(l.approved_media_reference){content.append(el('p','승인된 기존 영상은 아래의 영상·훈련 영역에서 그대로 학습합니다.','mu-note'))}
   const link=el('a','기존 영상·말하기 훈련으로 이동');link.href='#momo-existing-training';content.append(link);
   fold.append(content);panel.replaceChildren(top,fold);
   // Video rooms keep the original first view; canonical lesson is still available in the room.
   if(l.approved_media_reference&&old.parentNode===panel.parentNode)old.after(panel);else if(panel.previousElementSibling!==anchor)anchor.after(panel);
  }catch(e){if(e.name!=='AbortError'&&current===key){panel.replaceChildren(el('p','통합 교재 연결 실패. 기존 영상과 훈련은 그대로 이용할 수 있습니다.'));const b=el('button','다시 연결');b.onclick=()=>{current='';run()};panel.append(b)}}
 };
 run();window.addEventListener('popstate',run);setInterval(run,800);
})();
