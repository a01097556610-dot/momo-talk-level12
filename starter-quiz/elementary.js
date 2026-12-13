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
    el('missionCounter').textContent=index<total?'미션 '+(index+1)+' / '+total:'복습 '+(index+1-total);
    el('missionQuestion').textContent=m.question;
    el('missionIcon').textContent=m.visual;
    el('missionScene').textContent=m.scene;
    el('missionVisual').setAttribute('aria-label',m.scene);
  }
  function normalize(s) {
    return String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘']/g,'')
      .replace(/[^a-z가-힣0-9]+/g,' ').trim()
      .replace(/^예(?:스|쓰)$|^(?:yeah|yep|yup)$/,'yes')
      .replace(/^노우?$|^nope$/,'no')
      .replace(/\bdo not\b/g,'dont').replace(/\bdid not\b/g,'didnt')
      .replace(/\bcan ?not\b/g,'cant').replace(/\bwill not\b/g,'wont')
      .replace(/\bi am not\b/g,'im not').replace(/\bthanks\b/g,'thank you');
  }
  function judge(text,m) {
    const phrase=normalize(text);
    if(!phrase||/\b(no idea|dont know|yes (or )?no|no (or )?yes)\b/.test(phrase))return null;
    if(phrase==='yes'||phrase==='no')return true;
    return m.answers.some(a=>{
      const full=normalize(a);
      return phrase===full||phrase===full.replace(/^(yes|no) /,'');
    });
  }
  return {unpack,render,judge};
})();
