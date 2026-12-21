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
  function render(lesson,m,index,count,level) {
    const total=lesson.missions.length;
    el('lessonLabel').textContent='초급 '+level+'단계 · '+lesson.day+'회 · '+lesson.theme;
    el('progressLabel').textContent=count+' / 20회 완료';
    el('lessonTitle').textContent=lesson.title;
    el('lessonTarget').textContent=lesson.week+'주차 · '+lesson.theme+' · 10분 수업';
    el('day').value=String(lesson.day);
    el('missionKind').textContent=m.game;
    el('missionCounter').textContent=m.opening==='greeting'?'인사':m.opening==='review'?'전날 복습':index<total?'미션 '+(index+1)+' / '+total:'복습 '+(index+1-total);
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

