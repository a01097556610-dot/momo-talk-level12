// The public 39-stage IDs, not the legacy scoring IDs, select interview difficulty.
import { stageInfo, lesson39URL, SELECTOR39 } from './curriculum39.mjs';

const topics = {
 starter: [
  ['좋아하는 것','좋아하는 음식·색깔·취미 등 친숙한 선택. 한 질문당 Yes 또는 No만으로도 충분하다.','간단한 예/아니요 답변','한국어로 하나의 쉬운 예/아니요 질문을 한다. 영어 문장이나 예문을 읽지 않는다.'],
  ['나의 하루','평소 하는 행동·기호에 관한 쉬운 선택. 예/아니요 질문만 하고 Yes 또는 No를 모두 인정한다.','간단한 예/아니요 답변','한국어로 한 번에 한 가지 사실만 묻는다. 영어 문장이나 예문을 읽지 않는다.'],
  ['좋아하는 동물','좋아하거나 알고 있는 동물 이름. 동물의 실제 소유 여부를 가정하지 않는다.','동물 이름 또는 Yes/No','한국어 질문만 하고 동물 이름 한 단어나 Yes/No 답변을 인정한다.']
 ],
 elementary: [
  ['나의 기본 소개','부르고 싶은 이름이나 별명, 넓은 지역, 관심사','한 문장','I am … / I like …'],
  ['내가 좋아하는 것','취미·음식·음악과 간단한 이유','한두 문장','I like … / because …'],
  ['나의 일상','아침부터 저녁까지 평소 행동과 빈도','두세 문장','I usually … / I … every day'],
  ['나와 주변 사람들','가족 대신 친구·반려동물·소중한 사람도 선택 가능','두세 문장','I have … / We often …'],
  ['나의 일과 역할','직장·가사·학업·은퇴 후 활동 등 현재 하는 일','세 문장','I work … / I spend time …'],
  ['나의 동네와 생활','동네의 특징·즐겨 가는 장소·이유','세 문장','There is … / I often go …'],
  ['기억에 남는 경험','여행·모임·즐거운 일 등 편안한 과거 경험','세 문장 이상','I went … / I enjoyed …'],
  ['지금 배우는 것','현재 관심사와 배우고 싶은 것, 필요와 요청','세 문장 이상','I am learning … / I would like to …'],
  ['나의 계획','앞으로 하고 싶은 일과 간단한 이유','세 문장 이상, 1분 도전','I plan to … / because …']
 ],
 intermediate: [
  ['나의 성장 과정','어릴 때 좋아하던 것과 지금 달라진 점','30초~1분','I used to … / but now …'],
  ['나의 성격','장점과 바꾸고 싶은 습관을 실제 사례로 설명','1분','I tend to … / For example …'],
  ['나의 일과 배움','배운 기술과 그것을 활용하는 구체적인 경험','1~2분','I learned to … / which helped me …'],
  ['나의 소중한 관계','선택한 사람 또는 공동체와 공유하는 추억','1~2분','Someone who … / What I appreciate is …'],
  ['내가 도전한 일','편안하게 말할 수 있는 목표와 시도, 결과','2분','I decided to … / As a result …'],
  ['기억에 남는 장소','여행·고향·생활 공간의 경험과 의미','2분','When I … / What makes it special is …'],
  ['나의 어려움과 배움','신상정보 없이 선택한 시행착오와 교훈','2~3분','Although … / I learned that …'],
  ['나의 관심 분야','취미·창작·사회적 관심과 경험을 연결','3분','What interests me is … / I believe …'],
  ['지난날과 미래','과거 경험·현재 모습·다음 목표를 연결','3~5분','Looking back … / In the future …']
 ],
 advanced: [
  ['나의 가치관','중요한 가치에 대한 이유와 경험','2~3분','주장-이유-사례'],
  ['선택과 전환점','진로·학습·생활의 선택과 대안','3분','조건과 가정, 선택의 근거'],
  ['나의 성공 기준','남의 기준과 자신의 기준 비교','3~4분','대조하고 정의하기'],
  ['나의 인간관계','존중·소통·신뢰에 대한 관점과 경험','3~4분','사례와 다른 관점 비교'],
  ['실패에서 배운 점','말하고 싶은 시행착오 또는 가상 사례의 교훈','4분','원인-결과-교훈'],
  ['나의 문화와 정체성','한국 문화, 지역, 세대 경험 중 선택','4~5분','관점의 차이와 구체적 예시'],
  ['내가 중요하게 여기는 사회 문제','자신의 생각, 근거, 실천 가능한 해결책','5분','주장-반론-대안'],
  ['행복과 삶의 균형','개인적인 행복의 의미와 선택','5분','복수 관점 및 추상적 개념 설명'],
  ['나의 인생 이야기','선택한 인생 주제들을 연결하고 즉흥질문에 대응','5~10분','서론-경험-성찰-앞으로의 계획']
 ],
 'native-fluency': [
  ['나의 정체성','정체성을 구성하는 경험과 변화','5분','정교한 설명과 사례'],
  ['나를 만든 선택','대안과 상충하는 가치, 변화의 이유','5~6분','가정·반론·재평가'],
  ['나의 삶과 사회','개인 경험을 사회·문화의 맥락에서 성찰','6~7분','개인과 사회의 연결'],
  ['나의 배움과 창조','새로운 시각, 창작, 지식의 의미','7분','구체적 사례와 원리'],
  ['인간관계와 공동체','관계 속 책임과 경계에 대한 다양한 관점','7~8분','미묘한 감정·관점 비교'],
  ['변화와 회복력','공개하고 싶은 변화 또는 가상의 사례 분석','8분','인과·한계·교훈'],
  ['나의 세계관','삶의 우선순위, 문화, 신념의 발전','8~9분','복합 논증과 반론'],
  ['앞으로의 삶','미래 계획과 불확실성, 의미 있는 목표','9~10분','시나리오와 조건부 판단'],
  ['나의 인생을 영어로 말하다','자유롭게 선택한 정체성·성장·관계·일·배움·관심·가치·미래 등을 연결','10분씩 여러 회차에 걸쳐 최종 60분 도전','독립적인 장문 구성과 예측하지 못한 후속 질문']
 ]
};

export function freeTalkProfile(stage) {
 const info = stageInfo(stage);
 if (!info) return null;
 const [topic, scope, target, pattern] = topics[info.slug][info.local - 1];
 const support = info.slug === 'starter' ? '선택형 질문'
  : info.slug === 'elementary' ? info.local <= 3 ? '예문 → 단어 바꾸기 → 나의 답변' : info.local <= 6 ? '핵심 패턴 → 나의 답변' : '질문 중심 · 요청할 때 예문'
  : info.slug === 'intermediate' ? info.local <= 3 ? '필요할 때 패턴 → 독립 발화' : '독립 답변 → 이유·사례·후속 질문'
  : '질문 중심 · 도움은 요청할 때만';
 return { ...info, topic, scope, target, pattern, support };
}

export function freeTalkURL(stage, params = new URLSearchParams()) {
 const profile = freeTalkProfile(stage);
 if (!profile) return '/free-talk/';
 const lesson = new URL(lesson39URL(profile.stage, params), 'https://local.invalid');
 const query = new URLSearchParams({ stage: String(profile.stage) });
 for (const key of ['day','pilot']) if (lesson.searchParams.has(key)) query.set(key, lesson.searchParams.get(key));
 return '/free-talk/?' + query.toString();
}

export function freeTalkReturnURL(stage, params = new URLSearchParams()) {
 return freeTalkProfile(stage) ? lesson39URL(stage, params) : SELECTOR39;
}

const esc = text => String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Inject next to the existing stage navigation, including each intermediate view.
// Pending textbook/video pages get the independent free talk link without pretending
// that their textbook or video is ready.
export function addStageFreeTalkLink(html, stage, params = new URLSearchParams()) {
 const profile = freeTalkProfile(stage);
 if (!profile) throw new Error('Unknown public stage');
 const href = esc(freeTalkURL(stage, params));
 const link = '<a class="stage-select-link" href="' + href + '" aria-label="' +
  esc(profile.label + ' 자기표현 프리토킹') + '">프리토킹</a>';
 const nav = /<a\b[^>]*\bclass="[^"]*\bstage-select-link\b[^"]*"[^>]*>[\s\S]*?<\/a>/g;
 if (html.includes('class="stage-select-link"')) return html.replace(nav, existing => existing + link);
 if (html.includes('<nav>')) return html.replace('</nav>', link + '</nav>');
 return html.replace('</section>', '<p>' + link + '</p></section>');
}

export function stageInterviewInstructions(profile) {
 if (!profile) throw new Error('Unknown stage');
 const base = `당신은 한국인 영어 선생님 시다입니다. 이는 정규 교재나 시험이 아닌, 학습자가 자신의 경험과 생각을 영어로 말하는 프리토킹입니다.
공개 단계: ${profile.label}. 주제: ${profile.topic}. 질문 범위: ${profile.scope}. 학생 발화 목표: ${profile.target}. 도움: ${profile.support}. 활용: ${profile.pattern}.
학습자에게 한 번에 질문 하나만 하고 실제 답변을 들을 때까지 기다리세요. 답변에 나온 내용과 연결해 구체적인 후속 질문을 만드세요. 질문을 순서대로 읽는 고정 문답이나 모범 정답 암기가 아닙니다. 같은 표현·질문을 반복하지 않습니다. 학생이 이미 말한 사실을 다시 묻지 말고 모르는 사실을 추측하지 않습니다.
진짜 개인정보나 사생활 공개를 요구하지 않습니다. 정확한 주소, 전화번호, 실명, 소득, 민감한 가족 갈등 등을 먼저 묻지 않습니다. 이름 대신 별명, 가족 대신 좋아하는 사람이나 장소, 과거의 실패 대신 편안한 경험이나 가상 사례를 선택할 수 있습니다. 답변을 원하지 않으면 불이익 없이 즉시 주제를 바꾸세요. 불명확한 음성은 오답으로 처리하지 않습니다.
문법적으로 다른 답이라도 뜻이 적절하면 인정하세요. 중요한 오류만 짧고 따뜻하게 교정하며 학생이 원하면 자신의 이야기로 다시 말하게 합니다. 모든 문장을 고치는 시험처럼 진행하지 않고 점수나 진도 완료를 주장하지 않습니다. 발화 시간 목표는 권장일 뿐입니다. 실제 학생 발화를 충분히 기다리고 중간에 끊지 마세요. 학생의 요청대로 힌트를 주거나 주제를 바꿉니다. 가능한 동작 요청 때만 show_gesture를 호출하세요.`;
 const method = profile.slug === 'starter'
  ? '시다 음성은 예외 없이 표준 한국어만 사용하세요. 영어 단어·문장·인사·발음 금지. 학생에게 위 수준의 영어 답변만 요청하고 짧은 발화를 격려하세요.'
  : ['elementary','intermediate'].includes(profile.slug)
  ? '시다의 설명·칭찬·교정 안내는 한국어로 하세요. 학습 질문 또는 예문을 영어로 제시할 때는 단계에 맞는 자연스러운 표현을 씁니다. 실력이 올라갈수록 예문과 힌트를 줄이세요. 현재 단계의 도움 방식은 위에 명시되어 있습니다.'
  : '질문과 대화는 영어 중심으로 하되 한국어 도움을 요청하면 한국어로 짧게 설명하세요. 먼저 모범답안을 보여주지 말고 한 번에 질문 하나로 독립 발화를 유도하세요. 학생이 말한 내용을 요약해 확인하고 이유·사례·비교 또는 새로운 관점으로 자연스럽게 이어가세요.';
 const scaffolding = profile.slug === 'elementary'
  ? profile.local <= 3
    ? '첫 질문은 자기 이야기를 영어로 답할 방법을 알려 주는 연습입니다. 실제 학생의 정보가 아닌 예시 문장 하나를 제시하고 단어를 바꿔 자신의 이야기로 답하게 하세요. 성공하면 그 예시를 감추고 질문만 반복하거나 연결하여 스스로 답하도록 하세요.'
    : profile.local <= 6
      ? '처음에는 핵심 문장 틀만 보여 주거나 말하고 자신의 답을 만들게 하세요. 이해하면 틀 없이 질문하고 기다리세요.'
      : '먼저 질문만 하고 답을 기다리세요. 막히거나 도움을 요청하면 핵심 표현 또는 예시 하나를 주고 다시 자신의 답을 말하게 하세요.'
  : profile.slug === 'starter'
    ? '요구하는 학생 답변을 위에서 허용한 짧은 형식으로 유지합니다. 설명을 길게 하거나 영어 문장을 요구하지 않습니다.'
    : '먼저 질문만 하고 답을 기다리세요. 힌트나 예문은 필요하거나 요청할 때만 제공하고, 답변의 근거·사례를 묻는 즉흥 후속 질문으로 발전시키세요.';
 return base + '\n' + method + '\n' + scaffolding;
}
