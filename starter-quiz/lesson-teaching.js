'use strict';
// Short, grounded Korean teaching notes for live lessons only.
// No claims about observed exam frequency or official test items.
(()=>{
const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/\bi'm\b/g,'i am').replace(/\bi'd\b/g,'i would').replace(/\bi'll\b/g,'i will').replace(/\bwe're\b/g,'we are').replace(/\bthey're\b/g,'they are').replace(/\bit's\b/g,'it is').replace(/\bthat's\b/g,'that is').replace(/\bcan't\b/g,'cannot').replace(/\bdon't\b/g,'do not').replace(/\bdoesn't\b/g,'does not').replace(/\bdidn't\b/g,'did not').replace(/\bwouldn't\b/g,'would not').replace(/\bisn't\b/g,'is not').replace(/\baren't\b/g,'are not').replace(/\bhaven't\b/g,'have not').replace(/\bhasn't\b/g,'has not').replace(/\s+/g,' ').trim();
const rules=[
[/\b(?:feel|do not feel)\b.*\bwhen\b/,'문법','감정을 나타내는 표현에 시간이나 상황을 나타내는 절을 연결해요. 웬 뒤에 주어와 동사를 넣어 언제 그런 감정을 느끼는지 말해요.'],
[/\b(?:i am|i am not) here\b/,'문법·실용 표현','어디에 와 있는 목적은 투부정사로, 방문 이유나 대상은 전치사와 명사로 나타낼 수 있어요. 긍정문과 부정문에서 비동사의 위치를 확인해요.'],
[/\b(?:my favorite)\b/,'문장 구조','가장 좋아하는 대상을 말할 때 소유 표현과 명사를 주어로 놓고 비동사 뒤에 구체적인 이름을 말해요.'],
[/\b(?:makes me|makes you|make me|help me|helps me|let me)\b/,'문법','누군가에게 어떤 행동을 하게 하거나 어떤 상태가 되게 하는 표현이에요. 목적어와 뒤에 오는 행동 또는 상태를 연결해요.'],
[/\b(?:it takes me|it takes)\b/,'문법·실용 표현','어떤 일을 하는 데 걸리는 시간을 나타내는 문형이에요. 걸리는 시간과 무엇을 하는지 연결해 말해요.'],
[/\b(?:it is my turn to|it is okay to|try not to|tend to|had to|forgot to|did not use to|give us time to|gives us time to)\b/,'문법','이 표현은 행동을 나타내는 동사 원형을 이어 써요. 부정이나 과거를 나타내는 말의 위치를 확인하세요.'],
[/\b(?:have trouble|need help|help)\b.*\bwith\b/,'숙어','도움이 필요한 일이나 어려움을 말할 때 전치사 위드 뒤에 대상이나 행동을 붙여요.'],
[/\b(?:really into|in the mood for|thirsty for)\b/,'숙어','관심이나 기분, 무엇을 원하는 상태를 나타내는 표현이에요. 전치사까지 함께 익히고 뒤에 원하는 대상을 붙여요.'],
[/\b(?:agree with|disagree with|share .+ with)\b/,'숙어','누구와 동의하거나 무엇을 함께 나누는지를 전치사와 함께 나타내는 표현이에요. 대상에 맞춰 문장을 바꾸어 보세요.'],
[/\b(?:glad that|sorry that|know that|reason is that|reason is|did not know that)\b/,'문법','댓 뒤에 주어와 동사가 있는 절을 붙여 감정, 이유 또는 알고 있는 내용을 구체적으로 말할 수 있어요.'],
[/\b(?:thanks for|sorry for|worry about|appreciate)\b/,'실용 표현','감사, 사과 또는 걱정을 나타내는 표현이에요. 구체적인 이유나 대상을 명사 또는 동명사로 표현해요.'],
[/\b(?:looks|sounds|seems|look)(?!\s+(?:forward|for|at|after|into|up|back|out|over|around))\b/,'문법','겉으로 보이거나 들리는 인상을 말할 때 연결 동사 뒤에 형용사를 붙여 상태를 설명할 수 있어요.'],
[/\b(?:spend time|spent|saved)\b/,'문법·실용 표현','시간이나 돈을 어디에 쓰거나 모으는지 설명하는 표현이에요. 수량과 목적이나 대상을 함께 말해요.'],
[/\b(?:worth|finish|finished|remember|stop|stopped|spend time)\b.*(?:-ing|\w+ing)/,'문법','이 예문은 동작 자체를 명사처럼 나타내는 동명사를 사용해요. 특히 리멤버나 스톱은 투부정사를 쓸 때 뜻이 달라질 수 있어요.'],
[/\b(?:am|is|are)\s+(?:not\s+)?\.\.\.-ing\b/,'문법','현재 진행형은 지금 진행되는 일을 표현해요. 주어에 맞는 비동사와 현재분사를 연결해요.'],
[/\b(?:costs|fit me|work for you|make it|see you)\b/,'실용 표현','가격, 크기, 일정 또는 약속에 관해 실제 대화에서 자연스럽게 쓰이는 표현이에요. 상황에 맞는 대상이나 시간을 넣어 말해요.'],
[/\b(?:shall we|what if we)\b/,'실용 표현','상대와 함께 할 행동을 제안할 때 사용해요. 뒤에 할 행동을 넣고 상대방의 의견을 기다려요.'],
[/\b(?:turn left|go straight|get off|within walking distance|minutes away|get home around)\b/,'실용 표현','길, 거리, 이동 시간을 안내하는 표현이에요. 장소와 방향 또는 시간을 바꾸어 직접 안내해 보세요.'],
[/\b(?:available after|busy until|plans for|make time for|just in case|let me know|as soon as|keep me posted)\b/,'실용 표현','약속, 일정이나 정보를 공유하는 대화에서 활용하는 표현이에요. 정확한 시간이나 조건을 구체적으로 이어 말해요.'],
[/\b(?:went to|stayed at|visited|met|tried|happened)\b/,'문법','이미 지나간 경험이나 사건을 말할 때 과거형을 사용해요. 언제 어디서 일어난 일인지 함께 표현해요.'],

[/\b(?:interested in|good at|not good at|excited about|nervous about|proud of)\b/,'문법·숙어','이 표현은 상태를 나타내는 형용사와 전치사가 한 덩어리예요. 뒤에 명사나 동명사를 붙여 구체적인 대상을 말해요.'],
[/\b(?:look forward to|be used to|get used to|am used to|are used to|is used to|getting used to)\b/,'문법·숙어','여기서 투는 부정사를 만드는 말이 아니라 전치사예요. 뒤에는 명사나 동명사가 와요.'],
[/\bused to\b/,'문법','과거에는 그랬지만 지금은 달라졌다는 습관이나 상태를 말할 때 쓰고, 뒤에는 동사 원형이 와요.'],
[/\b(?:would not like to|would like to)\b/,'문법·실용 표현','정중하게 하고 싶은 일을 나타낼 때 쓰며, 투 뒤에는 동사 원형이 와요. 부정할 때는 조동사 뒤에 부정어를 넣어요.'],
[/\b(?:would like some|would like a|would like the|would like ...)\b/,'실용 표현','정중하게 원하는 물건이나 음식을 주문하는 표현이에요. 원하는 명사를 뒤에 붙여요.'],
[/\bwould rather not\b/,'문법','어떤 행동을 하지 않는 쪽을 더 선호한다는 뜻이에요. 래더 뒤에 부정어를 놓고 동사 원형을 이어 써요.'],
[/\b(?:would rather)\b/,'문법','더 선호하는 행동을 말해요. 이 표현 뒤에는 동사 원형을 쓰고, 비교하는 경우 두 행동의 형태를 맞춰요.'],
[/\b(?:instead of|tired of|afraid of|dream of|think of)\b/,'문법·숙어','전치사 뒤에는 명사나 동명사를 사용해요. 행동을 말하려면 동사의 이름 역할을 하는 형태로 바꿔요.'],
[/\b(?:mind|enjoy|avoid|finish|keep|practice|consider|recommend|suggest|admit|deny|imagine|miss)\b.{0,24}(?:-ing|\w+ing)\b/,'문법','이 예문에서는 동사 뒤에 동작을 명사처럼 나타내는 동명사를 사용해요. 다른 행동으로 바꾸어 문장을 만들어 보세요.'],
[/\b(?:feel like|cannot stand|do not mind)\b/,'문법·숙어','하고 싶은 일이나 견디기 어려운 일을 표현할 때 명사 또는 동명사를 이어 쓸 수 있어요.'],
[/\b(?:prefer)\b.*\bto\b/,'문법','두 대상을 비교하는 선호 표현이에요. 비교하는 두 부분은 명사면 명사, 동명사면 동명사로 형태를 맞춰요.'],
[/\b(?:prefer)\b/,'문법','선호하는 대상을 말하는 표현이에요. 명사, 동명사나 투부정사를 활용할 수 있고, 비교할 때 형태를 맞추면 좋아요.'],
[/\b(?:forget|remember|stop|try)\s+to\b/,'문법','이 문장에서는 동사 뒤의 투부정사가 앞으로 할 행동이나 해야 할 행동을 나타내요. 동명사를 쓸 때와 뜻이 달라질 수 있어요.'],
[/\b(?:want|hope|plan|decide|promise|agree|refuse|expect|need|learned how|manage|fail|aim|offer)\s+to\b/,'문법','동사 뒤의 투부정사는 하고자 하는 행동이나 목적을 나타내요. 투 뒤에는 동사 원형이 와요.'],
[/\b(?:here to|goal is to|way to|chance to|time to|option to)\b/,'문법','투부정사가 목적이나 앞으로 할 행동을 설명해요. 투 뒤에는 동사 원형을 쓰는 것이 중요해요.'],
[/\b(?:how to|where to|what to|when to|whether to)\b/,'문법','의문사나 선택을 나타내는 말 뒤에 투부정사를 붙이면 무엇을, 어디서, 어떻게 할지 나타낼 수 있어요.'],
[/\b(?:would you mind)\b/,'문법·실용 표현','상대방에게 정중하게 부탁하는 표현이에요. 행동을 이어 말할 때 동명사를 사용해요.'],
[/\b(?:could you|would you|could i|may i|can i|can you)\b/,'문법·실용 표현','요청하거나 허락을 구할 때 조동사를 문장 앞에 놓아요. 주어 뒤의 본동사는 원형을 쓰고 상대방에게 정중하게 말해요.'],
[/\b(?:have to|has to)\b/,'문법','해야 하는 일을 나타내는 표현이에요. 부정형은 할 필요가 없다는 뜻이며 금지한다는 뜻과 구별해요.'],
[/\b(?:supposed to|allowed to|is designed to|are designed to)\b/,'문법','이 문장은 정해진 의무, 허락 또는 목적을 수동적인 형태로 나타내요. 뒤에는 동사 원형이 와요.'],
[/\b(?:may|might|could|must|should)\s+have\s+\w+/,'문법','조동사와 완료 형태를 함께 써서 지나간 일에 대한 추측이나 판단을 나타내요.'],
[/\b(?:should|must|might|may|could|can|will|would)\s+(?:have|be)\b/,'문법','조동사 뒤에는 동사 원형이 와요. 뒤에 이어지는 표현에 따라 가능성, 의무, 가정이나 수동의 의미가 달라져요.'],
[/\b(?:have|has|had)\s+been\b/,'문법','완료 형태의 핵심은 어떤 사건이 기준 시점과 어떻게 이어지는지예요. 시점과 완료의 의미를 함께 확인하세요.'],
[/\b(?:have|has)\s+(?:already |just |never |ever |recently )?(?:done|seen|been|visited|finished|studied|lived|worked|known|made|taken|written|read|changed|introduced|opened|installed|replaced|caused|added|lost|found|received|decided|agreed)\b/,'문법','현재완료는 과거에 일어난 일이 현재의 결과나 경험, 계속되는 상태와 관련 있음을 나타내요.'],
[/\b(?:if i could|if i were|if i had|wish i had|wish i were)\b/,'문법','현실과 다른 희망이나 가정을 말하는 표현이에요. 실제 과거를 말하는 문장과 구별해서 익혀요.'],
[/\b(?:unless|provided that|as long as|in the event of)\b/,'문법·숙어','조건이나 예외를 연결하는 표현이에요. 어떤 조건에서 결과가 성립하는지 구분해서 읽어요.'],
[/\b(?:even if|even though|although|whereas|while)\b/,'문법','양보나 대조, 또는 동시에 일어나는 일을 연결하는 표현이에요. 앞뒤 절의 관계를 확인하며 말해요.'],
[/\b(?:if)\b.*\b(?:will|would|might|can|could)\b/,'문법','조건을 제시한 다음 그에 따른 결과를 말하는 구조예요. 두 절의 의미와 시제를 연결해 보세요.'],
[/\b(?:because)\b/,'문법','이유나 원인을 연결할 때 쓰는 표현이에요. 이유 부분을 완전한 절로 만들어 주절과 연결해요.'],
[/\b(?:so that|so i can|so we can|so they can)\b/,'문법','어떤 행동을 하는 목적이나 기대하는 결과를 나타내는 절이에요. 뒤에 주어와 동사를 넣어 목적을 구체적으로 말해요.'],
[/\b(?:before|after|when|until)\b.*\b(?:i|you|he|she|we|they|it)\b/,'문법','시간을 나타내는 절과 중심 문장을 연결해요. 두 사건이 어떤 순서로 일어나는지 생각하며 읽어요.'],
[/\b(?:too)\b.*\b(?:to|for)\b/,'문법','정도가 지나치다는 의미를 나타내요. 무엇을 하기에는 너무 그렇다거나 누구에게 너무 그렇다는 뜻을 구분해요.'],
[/\b(?:enough)\b.*\bto\b/,'문법','어떤 일을 할 수 있을 만큼 충분하다는 뜻이에요. 형용사 뒤에 충분함을 나타내는 말을 두고 투부정사로 이어 갈 수 있어요.'],
[/\b(?:can you tell me where|do you know when|could you tell me how|do you know who|can you explain why|do you happen to know)\b/,'문법','질문의 일부가 다른 문장 안에 들어가는 간접의문문이에요. 안쪽 절은 일반적으로 주어 다음에 동사를 쓰는 평서문 어순을 사용해요.'],
[/\b(?:how often|how long|how far|how much|how many|what time|what number|what color|what kind of)\b/,'문장 구조','맨 앞의 의문 표현이 답해야 할 정보의 종류를 알려줘요. 빈도, 기간, 거리, 가격, 수량이나 종류 중 무엇을 묻는지 확인해요.'],
[/\b(?:how about|why do not we|let's|lets)\b/,'실용 표현','상대와 함께 할 일을 제안할 때 쓰는 표현이에요. 행동을 제안하는 문장과 이에 대한 자연스러운 답을 함께 익혀요.'],
[/\b(?:there is|there are)\b/,'문법','무언가가 있다고 소개하는 문형이에요. 한 개일 때와 여러 개일 때 동사의 형태가 달라요.'],
[/\b(?:what is|who is|where is|is it|is this|are you)\b/,'문장 구조','사람이나 사물의 이름, 상태 또는 위치를 물을 때 주어 앞에 비동사를 놓는 질문을 익혀요.'],
[/\b(?:will you|are you going to|i will|i am going to)\b/,'문법','앞으로 할 일이나 계획을 표현해요. 미래를 나타내는 말과 동사 원형의 연결을 확인해요.'],
[/\b(?:did you|what did|where did|when did)\b/,'문법','지난 일을 물을 때 과거형 조동사를 앞에 놓고 본동사는 원형을 써요. 대답할 때는 사건에 맞는 과거형을 사용해요.'],
[/\b(?:do you|does he|does she|does it|what do|where do|what does|where does)\b/,'문법','일반동사로 질문할 때 조동사를 사용하고 본동사는 원형으로 써요. 주어에 따라 조동사 형태를 구별해요.'],
[/\b(?:can|cannot)\b/,'문법','가능하거나 할 수 있는 일을 표현해요. 조동사 다음에는 동사 원형을 사용해요.'],
[/\b(?:usually|often|sometimes|hardly ever|never|always)\b/,'문법','빈도를 나타내는 부사로 얼마나 자주 하는지 말할 수 있어요. 일반동사 앞이나 비동사 뒤에 놓는 것이 기본이에요.'],
[/\b(?:am|is|are)\s+(?:not\s+)?\w+ing\b/,'문법','현재 진행형은 지금 하고 있는 일을 표현해요. 주어에 맞는 비동사 뒤에 동사의 현재분사를 연결해요.'],
[/\b(?:as a result|as a consequence|therefore|consequently)\b/,'문장 구조','앞서 말한 사실의 결과를 이어 주는 연결 표현이에요. 원인을 먼저 밝히고 그 결과를 구체적으로 연결해 보세요.'],
[/\b(?:nevertheless|however|in contrast|on the other hand|on the one hand)\b/,'문장 구조','앞의 설명과 대조되는 의견이나 사실을 이어 주는 연결 표현이에요. 두 관점을 구분해서 사용하는 연습을 해요.'],
[/\b(?:according to|based on|the figures show|the results indicate|the evidence)\b/,'실용 표현','정보의 출처나 근거를 제시할 때 쓰는 표현이에요. 자신의 의견과 확인된 사실을 분리해서 말하는 데 유용해요.'],
[/\b(?:it is likely that|this suggests that|it remains to be seen|a possible explanation|one reason might be|i would argue that)\b/,'문장 구조','확실하지 않은 사실이나 자신의 판단을 신중하게 제시하는 문형이에요. 뒤에 주장이나 근거를 완전한 절로 이어 주세요.'],
[/\b(?:make sure|make up my mind|make up your mind|make up one's mind)\b/,'숙어·관용 표현','단어를 각각 해석하기보다 하나의 관용적 표현으로 기억하세요. 실제 예문 뜻과 쓰이는 상황을 연결해요.'],
[/\b(?:take care of|be in charge of|am in charge of|is in charge of|take responsibility for)\b/,'숙어','돌봄이나 책임의 대상을 나타내는 표현이에요. 전치사까지 한 덩어리로 익히고 뒤에 사람이나 일을 넣어 말해요.'],
[/\b(?:put things off|put off)\b/,'숙어','일을 뒤로 미루다는 뜻의 구동사예요. 미루는 일을 바꾸어 문장을 만들 수 있어요.'],
[/\b(?:give it another try|give .+ another try)\b/,'관용 표현','다시 한번 시도한다는 자연스러운 표현이에요. 격려하거나 자신이 다시 도전할 때 사용해요.'],
[/\b(?:by the way|speaking of|that reminds me of)\b/,'관용 표현','대화의 주제를 자연스럽게 바꾸거나 연관된 이야기를 꺼낼 때 쓰는 표현이에요.'],
[/\b(?:on time|in time)\b/,'숙어','정해진 시각을 지키는 것과 늦기 전에 도착하는 것을 구별해 익히면 좋아요.'],
[/\b(?:on my way to|on your way to|running late for)\b/,'숙어','어디로 가는 중인지 또는 무엇에 늦을 것 같은지를 자연스럽게 표현해요. 장소나 약속을 바꾸어 말해요.'],
[/\b(?:take turns)\b/,'숙어','서로 번갈아 한다는 뜻이에요. 어떤 일을 번갈아 하는지 이어서 말해 보세요.'],
[/\b(?:keep a promise|keep promises)\b/,'숙어','약속을 지킨다는 뜻이에요. 약속이라는 명사와 지키다는 동사를 함께 기억해요.'],
[/\b(?:set aside)\b/,'숙어','돈이나 시간을 따로 떼어 두거나, 어떤 것을 잠시 제쳐 둔다는 뜻이에요. 문맥에 맞는 대상을 뒤에 넣어 말해요.'],
[/\b(?:use up)\b/,'숙어','어떤 것을 남김없이 다 쓴다는 뜻이에요. 자원이나 물건을 바꿔서 표현해요.'],
[/\b(?:give back)\b/,'숙어','빌리거나 받은 물건을 돌려준다는 뜻이에요. 돌려줄 대상을 함께 표현해요.'],
[/\b(?:look for)\b/,'숙어','사람이나 물건을 찾는다는 뜻이에요. 단순히 바라본다는 뜻과 구별하세요.'],
[/\b(?:focus on)\b/,'숙어','특정 대상에 집중한다는 뜻이에요. 온이라는 전치사 뒤에 집중할 대상을 붙여요.'],
[/\b(?:depend on)\b/,'숙어','어떤 조건이나 대상에 달려 있거나 의존한다는 뜻이에요. 무엇에 달려 있는지 구체적으로 말해요.'],
[/\b(?:lead to|result in)\b/,'숙어','어떤 원인이 특정 결과로 이어진다는 의미예요. 뒤에 결과를 나타내는 명사 또는 동명사를 붙여요.'],
[/\b(?:give priority to)\b/,'숙어','무엇에 우선순위를 준다는 뜻이에요. 전치사 뒤에 우선해야 할 대상을 붙여요.'],
[/\b(?:reach an agreement on)\b/,'숙어','어떤 사안에 대해 합의에 도달한다는 뜻이에요. 합의한 주제를 온 뒤에 말해요.'],
[/\b(?:cover the cost)\b/,'숙어','필요한 비용을 부담하거나 충당한다는 뜻이에요. 누가 어떤 비용을 부담하는지 말해 보세요.'],
[/\b(?:in the long run)\b/,'관용 표현','장기적으로 보았을 때라는 뜻이에요. 당장의 결과와 오래된 뒤의 영향을 비교할 때 활용해요.'],
[/\b(?:on balance)\b/,'관용 표현','여러 장단점을 종합해 판단한다는 뜻이에요. 의견을 정리하고 결론을 말할 때 사용해요.'],
[/\b(?:on a trial basis)\b/,'관용 표현','시험적으로 또는 시범 운영으로 한다는 뜻이에요. 아직 정식으로 확정되지 않은 사업이나 제도를 설명해요.'],
[/\b(?:taken out of context)\b/,'관용 표현','앞뒤 맥락과 분리되어 뜻이 왜곡될 수 있다는 의미예요. 인용된 말의 상황을 함께 확인할 때 사용해요.'],
[/\b(?:access to)\b/,'숙어','어떤 서비스나 정보에 접근하거나 이용할 수 있는 기회를 뜻해요. 대상을 투라는 전치사 뒤에 말해요.'],
[/\b(?:take turns|keep a promise|keep promises|set aside|use up|work with|give back|look for|focus on|depend on|lead to|result in|give priority to|reach an agreement on|cover the cost|access to|in the long run|on balance|on a trial basis|taken out of context|in front of|next to|across from|between)\b/,'숙어·실용 표현','뜻과 함께 전치사나 함께 쓰이는 단어까지 한 덩어리로 기억하세요. 예문의 대상만 바꾸어 새로운 상황에 적용해요.'],
[/\b(?:in my opinion|i think|i believe|i would argue)\b/,'실용 표현','자신의 의견을 먼저 밝히고 이유를 덧붙이는 문형이에요. 말하기 시험과 실제 토론에서 모두 활용할 수 있어요.'],
[/\b(?:who|which|that)\s+(?:is|are|was|were|has|have|can|will|should)\b/,'문법','앞의 명사를 뒤에서 설명하는 관계절이 포함될 수 있어요. 어떤 대상을 수식하는지 문맥에서 확인해요.'],
[/\b(?:is|are|was|were|be|been)\s+(?:designed|made|built|written|spoken|provided|used|advised|allowed|required|expected|announced|given)\b/,'문법','수동의 의미를 나타낼 때 비동사와 과거분사를 함께 써요. 행위의 대상과 실제 행위자를 구별해요.'],
[/\b(?:am not|are not|is not)\b/,'문법','비동사 문장을 부정할 때는 비동사 뒤에 부정어를 놓아요. 주어와 동사의 연결을 확인해요.'],
[/\b(?:will|would|should|must|may|might|could)\b/,'문법','조동사는 행동의 가능성, 의무, 예측 또는 가정을 덧붙여요. 뒤의 본동사는 원형을 사용해요.']
];
function point(input={}){
 const level=Number(input.level)||13, pattern=normalize(input.pattern||input.phrase||input.question), example=normalize(input.example||input.passage), source=pattern+' '+example;
 if(level<=3){
  if(/^(?:yes|no)[.!]?$/.test(example)||/\b(?:is it|is this|are they|is there|are there)\b/.test(source))return {kind:'기초 문형',ko:'사진 속 대상이 맞는지 묻는 표현이에요. 맞으면 긍정, 아니면 부정으로 대답해요.'};
  return {kind:'기초 어휘',ko:'그림 속 대상과 영어 이름을 연결해서 기억하고, 소리 내어 말해 보세요.'};
 }
 // Exact taught pattern wins over incidental features in the example.
 for(const text of [pattern,example])for(const [r,kind,ko] of rules)if(text&&r.test(text))return {kind,ko};
 if(input.meaning&&level>=18)return {kind:'핵심 표현',ko:'이 표현은 문장의 앞뒤 의미와 함께 익히고, 비슷한 상황에서 대상을 바꾸어 활용해 보세요.'};
 return null;
}
globalThis.MomoLessonPoint={point,normalize};
})();

/* Actual device-local learning records, separate from the provisional speaking index. */
(()=>{
 if(typeof document==='undefined')return;
 const COURSES=[['왕초보',60,0,100],['초급',180,101,400],['중급',180,401,600],['고급',180,601,800],['최고급',180,801,1000]];
 const HISTORY='momo-learning-progress-history-v1';
 const TEST='https://momo-talk-level-test-345.melodicpopcorn128.chatgpt.site/';
 const counts=()=>{
  const done=(key,max)=>{try{const d=JSON.parse(localStorage.getItem(key)||'{}').done;return new Set(Array.isArray(d)?d.filter(v=>Number.isInteger(v)&&v>=1&&v<=max):[]).size}catch{return 0}};
  const yes=key=>localStorage.getItem(key)==='yes';
  let elementary=0,middle=0,advanced=0,expert=0;
  for(let i=4;i<=12;i++)elementary+=done('momo_elementary_progress_v1_'+i,20);
  if(yes('momo500-completed-airport-day1')||yes('momo-pilot-completed-1'))middle++;
  if(yes('momo500-completed-immigration-day2'))middle++;
  for(let i=3;i<=100;i++)if(yes('momo500-completed-'+i))middle++;
  for(let i=18;i<=22;i++)advanced+=done('momo_advanced_v1_'+i,20);
  for(let i=23;i<=27;i++)expert+=done('momo_advanced_v1_'+i,20);
  return [done('momo_beginner_4week_progress_v1',60),elementary,middle,advanced,expert];
 };
 const node=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e};
 function start(){
  if(document.getElementById('momoProgressPanel'))return;
  const panel=node('details');panel.id='momoProgressPanel';
  Object.assign(panel.style,{boxSizing:'border-box',maxWidth:'760px',margin:'18px auto',padding:'14px 16px',border:'1px solid #d1dbe5',borderRadius:'14px',background:'#fff',color:'#182c46',textAlign:'left',fontSize:'14px',lineHeight:'1.6'});
  const summary=node('summary','내 학습 기록 · 영어 말하기 평가 기준');summary.style.fontWeight='700';
  const body=node('section');panel.append(summary,body);
  function refresh(){
   body.replaceChildren();
   let v=[],records=[],disabled=false;
   try{
    v=counts();
    const total=v.reduce((a,b)=>a+b,0);
    try{const raw=JSON.parse(localStorage.getItem(HISTORY)||'[]');records=Array.isArray(raw)?raw.filter(r=>r&&Number.isInteger(r.total)&&r.total>=0&&r.total<=780&&typeof r.date==='string'):[]}catch{}
    if(!records.length||records[records.length-1].total!==total){records.push({date:new Date().toISOString(),total});records=records.slice(-60);try{localStorage.setItem(HISTORY,JSON.stringify(records))}catch{}}
   }catch{disabled=true}
   body.append(node('h3','학습 완료 기록'));
   if(disabled){body.append(node('p','이 기기에서 학습 기록을 읽을 수 없습니다.'))}
   else{
    const total=v.reduce((a,b)=>a+b,0);
    body.append(node('strong',total+' / 780회 · 확인된 수업 완료 기록'));
    COURSES.forEach(([name,max],i)=>{
     const row=node('div'),label=node('p',name+' '+v[i]+' / '+max+'회');label.style.margin='8px 0 0';
     const bar=node('progress');bar.max=max;bar.value=v[i];bar.setAttribute('aria-label',label.textContent);bar.style.width='100%';bar.style.accentColor='#476ec1';row.append(label,bar);body.append(row);
    });
    const note=node('p','이 기기에 저장된 기존 완료 기록만 집계합니다. 확인할 수 없는 예전 보관 수업과 새 단계는 포함하지 않습니다. 수업 완료율은 영어 말하기 점수가 아닙니다.');note.style.fontSize='12px';body.append(note);
    const hist=node('details');hist.append(node('summary','학습 완료 기록 변화'));
    for(const r of records.slice(-12)){const row=node('div'),label=node('p',new Date(r.date).toLocaleString('ko-KR')+' · '+r.total+'회');label.style.margin='8px 0 0';const bar=node('progress');bar.max=Math.max(1,...records.map(x=>x.total));bar.value=r.total;bar.style.width='100%';bar.setAttribute('aria-label',r.total+'회');row.append(label,bar);hist.append(row)}body.append(hist);
   }
   body.append(node('h3','모모톡 39단계 · 1,000점 평가'));
   for(const [name,max,lo,hi] of COURSES)body.append(node('div',name+' · '+lo+'–'+hi+'점'));
   const note=node('p','예비 배치 구간이며 독립 발음·유창성 검증은 아직 진행 전입니다. 레벨테스트 기록과 이 레슨방의 진도 기록은 자동 연동되지 않습니다.');note.style.fontSize='12px';body.append(note);
   const a=node('a','레벨테스트 · 성적표 확인');a.href=TEST;a.target='_blank';a.rel='noopener noreferrer';a.style.color='#244cb0';body.append(a);
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh()});
  window.addEventListener('focus',()=>{if(panel.open)refresh()});
  window.addEventListener('storage',()=>{if(panel.open)refresh()});
  document.body.append(panel);
  refresh();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
