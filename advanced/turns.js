function buildOpeningTurns(level,lesson,previous){
 const turns=[{opening:'greeting',name:'시다와 인사',task:'Hello!',script:'안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘도 반갑습니다. 영어로 인사해 볼까요? Hello!',rule:'Accept a natural English greeting.',language:'en'}];
 if(!previous)return turns;
 const add=(task,script,rule,language='en')=>turns.push({opening:'review',name:'전날 복습',task,script,rule,language,context:previous});
 if(level===27){
   add('어제 배운 영어 표현을 한국어로 통역하기','어제 배운 통역 문장입니다. 우리말로 통역해 보세요. '+previous.passage,'Compare to previous koModel. Preserve all meaning, tense, negation, modality and detail.','ko');
   add('어제 배운 한국어 표현을 영어로 통역하기','어제 배운 우리말 문장입니다. 영어로 통역해 보세요. '+previous.koSource,'Compare to previous enModel. Accept natural equivalent English.');
 }else if(level>=23){
   add(previous.question,'어제 다룬 주제를 기억해 볼까요? '+previous.question,'Grade the requested answer against the previous lesson context and task.');
   add('어제 학습한 핵심 내용 다시 말하기','어제 배운 내용을 영어 한두 문장으로 정리해 보세요.','Accept a concise, accurate summary or practical example of the previous lesson.');
 }else{
   add('Make a sentence using “'+previous.phrase+'”.','어제 배운 핵심 표현으로 영어 문장을 만들어 보세요. '+previous.phrase,'Require a grammatically appropriate use of the previous expression or equivalent inflection.');
   add(previous.question,'어제 배운 질문에 다시 답해 보세요. '+previous.question,'Accept a relevant, accurate response to the previous lesson question.');
 }
 return turns;
}

// Each voice turn is tied to one of these tasks. The learner cannot enter a chat.
function buildTurns(level, lesson) {
  const {headline, passage, question, phrase, meaning, day}=lesson;
  const article=level===22;
  const sample=level<=19;
  const tasks=[];
  const point=globalThis.MomoLessonPoint?.point({level,phrase,passage,meaning});
  let taughtPoint=false;
  function add(name, guide, task, read='', rule='') {
    // Headline prediction remains a genuine prediction; teach just before the next real exercise.
    const teach=point&&!taughtPoint&&name!=='헤드라인';
    if(teach)taughtPoint=true;
    const note=teach?(level<=22?'오늘 익힐 표현은 '+phrase+'. 우리말로 '+meaning+'라는 뜻이에요. '+point.ko:'먼저 예문의 핵심 표현을 익혀 볼게요. '+point.ko):'';
    tasks.push({name, task, script:[note,guide,read,task].filter(Boolean).join(' '), rule});
  }
  if(level>=23){
    if(level===27){
      add('영→한 1차 통역','영어 원문이 끝나면 한국어로 통역하세요.',question,passage,'Require Korean; preserve every meaning unit, modality, time and negation. Compare to koModel; allow equivalent translations.');
      add('영→한 재구성','같은 의미를 자연스러운 한국어 문장으로 다시 통역하세요.',question,passage,'Require Korean, complete and accurate. Do not reward a keyword list.');
      add('한→영 1차 통역','한국어 원문을 듣고 영어로 통역하세요.','Interpret the Korean statement into English.',lesson.koSource,'Require English; preserve entire meaning, modality, time and negation; compare to enModel.');
      add('한→영 재구성','원문의 뜻을 모두 살려 다시 통역해 보세요.','Interpret the Korean statement into English.',lesson.koSource,'Require English, all meaning units; allow natural alternatives.');
      add('종합 통역','원문을 듣고 지체 없이 한국어로 전달해 보세요.',question,passage,'Require accurate, natural Korean; content fidelity before fluency.');
      return tasks;
    }
    if(level===23){
      add('원고 청취','학습용 가상 기사입니다. 내용을 듣고 핵심 사실을 말하세요.','What happened?',passage,'Require the actual central event, not invented facts.');
      add('사실 검증','누가 영향을 받는지 설명하세요.','Who may be affected, and how?','','Ground inference in the passage and label uncertainty.');
      add('앵커 원고','중립적인 영어로 뉴스 원고를 구성하세요.',question,'','Require event, impact, and clear separation of fact and uncertainty.');
      add('현장 연결','추가 확인이 필요한 사항을 기자에게 질문하세요.','Ask two follow-up questions.');
      add('최종 보도','45초 이상 뉴스 브리핑을 연습하세요.','Give a complete news briefing with at least three connected sentences.','','Require coherent news report, no unsupported factual claims.');
    }else if(level===24){
      add('안내 표현','예시 안내를 들어 보세요. 이어 같은 뜻을 자신의 말로 말하세요.','Paraphrase the guide’s introduction.',passage);
      add('가이드 실전','여행객에게 자연스럽게 안내하세요.',question,'','Require the task’s requested details, appropriate politeness and clear guidance.');
      add('여행객 질문','여행객의 질문에 답하세요.','What should visitors know before this activity?');
      add('상황 변경','일정 변경을 안내하고 대안을 제시하세요.','Explain an unexpected delay and offer an alternative.');
      add('마무리 안내','여행객에게 핵심 내용을 정리하세요.','Give a short closing announcement in three complete sentences.');
    }else if(level===25){
      add('주제 청취','지문을 듣고 핵심 문제를 영어로 정리하세요.','Summarize the issue in one or two sentences.',passage);
      add('의견 구성','입장과 이유를 명확히 표현하세요.',question,'','Require a direct response and specific supporting evidence; not isolated keywords.');
      add('구체적 근거','이유와 사례를 연결하세요.','Give a specific example and explain how it supports your answer.');
      add('반대 관점','다른 관점도 고려하세요.','Describe one alternative viewpoint and respond to it.');
      add('독립 말하기','45~90초를 목표로 말하세요.','Answer the main question again in a structured response.','','Require position, connected reasons, example and conclusion; practice rubric, not official test scoring.');
    }else{
      add('정확히 전달','상황을 듣고 핵심 정보를 말하세요.','Repeat or summarize the important details.',passage);
      add('업무 상황','제시된 업무 또는 일상 상황에서 영어로 답하세요.',question,'','Require the requested actions and context, not just a topic word.');
      add('추가 질문','상대에게 확인할 사항을 물으세요.','Ask two relevant questions.');
      add('요청과 해결','상황에 적절한 제안이나 해결책을 말하세요.','Offer a practical next step and explain why.');
      add('종합 응답','정확한 정보와 자연스러운 표현으로 다시 답하세요.',question,'','Require complete relevant response in connected English; practice rubric, not official score.');
    }
    return tasks;
  }
  if(article) {
    add('헤드라인', '학습용 가상 기사입니다. 제목을 듣고 내용을 짐작해 보세요.',
        'What do you expect this story to be about?',headline,'Accept a plausible prediction based on the headline alone.');
    add('기사 듣기', '기사를 듣고 핵심 소식을 한 문장으로 말해 보세요.', 'What is the main news?',passage);
  } else if(sample) {
    add('예문 듣고 말하기','먼저 예문을 듣고 따라 말해 보세요.',passage,'','Accept an accurate repetition, including natural contractions and harmless recognition variants.');
    add('내용 파악','예문에 나온 상황을 자신의 말로 설명해 보세요.', 'What is the speaker talking about?');
  } else {
    add('지문 듣기','지문을 듣고 핵심 내용을 한 문장으로 말해 보세요.', 'What is this passage mainly about?',passage);
    add('근거 찾기','방금 말한 요점을 뒷받침하는 세부 내용을 찾아보세요.', 'Which detail best supports the main idea?');
  }
  add('핵심 표현',phrase+' 표현을 연습할게요. '+meaning+'. 이 표현을 사용해 문장을 만들어 보세요.',
      'Make a sentence using “'+phrase+'”.','','Expect the expression or a grammatically appropriate inflection. Accept any relevant example.');
  add(article?'기사 이해':sample?'나의 경험':'생각 펼치기','이번에는 질문에 영어로 답해 보세요.',question);
  add('구체적인 예','앞서 한 말에 구체적인 예를 하나 더해 보세요.',
    sample?'Can you give one specific example from your life?':'Give one example that helps explain your answer.');
  if(level>=20) {
    add('다른 관점','다른 사람의 입장에서 한 가지 관점을 더 말해 보세요.', 'How might someone else see this situation?');
    add('추가 정보','더 알고 싶은 점을 영어 질문으로 만들어 보세요.', 'What question would you ask to learn more?');
  }
  if(article) {
    add('기자 연습','기사에 담긴 사실과 자신의 의견을 구분해서 말해 보세요.', 'Report one fact, then give your opinion about it.');
    add('뉴스 브리핑','기자의 입장에서 소식을 짧게 전해 보세요.',
      day<6?'Report the news in two or three sentences.':day<16?'Give a short news report with one supporting detail.':'Give a one-minute report with two facts and your own conclusion.');
  } else {
    add('다시 말하기','배운 표현을 넣어 오늘의 답변을 정리해 보세요.',
      sample?'Use today’s expression to give a longer answer.':'Sum up your view and give a reason for it.');
  }
  add('마무리','오늘 익힌 표현을 다른 상황에 써 보세요.', 'Use “'+phrase+'” in a new sentence.','','Allow a different topic. Look for an appropriate use of the target phrase.');
  return tasks;
}

