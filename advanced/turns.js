// Each voice turn is tied to one of these tasks. The learner cannot enter a chat.
function buildTurns(level, lesson) {
  const {headline, passage, question, phrase, meaning, day}=lesson;
  const article=level===22;
  const sample=level<=19;
  const tasks=[];
  function add(name, guide, task, read='', rule='') {
    tasks.push({name, task, script:[guide,read,task].filter(Boolean).join(' '), rule});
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
