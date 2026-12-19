export const PRACTICE_EXAMPLES={"Hello!": ["Hello!", "Hi!", "Good morning!"], "I am ready!": ["I am ready!", "I'm ready!"], "I'm interested in ...": ["I'm interested in music.", "I'm interested in traveling.", "I'm interested in learning English.", "I'm interested in photography.", "I'm interested in Korean history."], "I'm good at ...": ["I'm good at cooking.", "I'm good at taking pictures.", "I'm good at playing the guitar.", "I'm good at writing poems.", "I'm good at drawing."], "I'm not good at ...": ["I'm not good at dancing.", "I'm not good at swimming.", "I'm not good at speaking English.", "I'm not good at singing.", "I'm not good at using computers."], "My favorite ... is ...": ["My favorite food is kimchi stew.", "My favorite food is pizza.", "My favorite season is spring.", "My favorite hobby is reading.", "My favorite song is Arirang."], "I enjoy ...-ing": ["I enjoy reading books.", "I enjoy taking walks.", "I enjoy listening to music.", "I enjoy writing songs.", "I enjoy watching movies."], "I usually ...": ["I usually get up at seven.", "I usually cook dinner at home.", "I usually take a walk after work."], "I often ...": ["I often play soccer.", "I often listen to music.", "I often visit my friends."], "I sometimes ...": ["I sometimes visit my grandma.", "I sometimes write poems.", "I sometimes eat out."], "I hardly ever ...": ["I hardly ever watch TV.", "I hardly ever drink coffee.", "I hardly ever go to bed late."], "I never ...": ["I never skip breakfast.", "I never forget my keys.", "I never leave the door unlocked."], "I want to ...": ["I want to learn English.", "I want to visit Canada.", "I want to write a book."], "I hope to ...": ["I hope to travel abroad.", "I hope to meet new people.", "I hope to improve my English."], "I'd like to ...": ["I'd like to play basketball.", "I'd like to order some tea.", "I'd like to learn how to cook."], "I plan to ...": ["I plan to study tonight.", "I plan to visit my family.", "I plan to start a new project."], "I dream of ...-ing": ["I dream of becoming a teacher.", "I dream of traveling the world.", "I dream of writing a novel."], "I feel ... when ...": ["I feel happy when I sing.", "I feel relaxed when I walk.", "I feel nervous when I speak English."], "It makes me ...": ["It makes me happy.", "It makes me nervous.", "It makes me feel better."], "I'm excited about ...": ["I'm excited about the trip.", "I'm excited about the concert.", "I'm excited about learning English."], "I'm nervous about ...": ["I'm nervous about the test.", "I'm nervous about the interview.", "I'm nervous about meeting new people."], "I'm proud of ...": ["I'm proud of my sister.", "I'm proud of my work.", "I'm proud of my progress."], "I prefer ... to ...": ["I prefer tea to coffee.", "I prefer walking to driving.", "I prefer spring to winter."], "I'd rather ...": ["I'd rather stay home.", "I'd rather eat at home.", "I'd rather take the train."], "I don't mind ...": ["I don't mind the rain.", "I don't mind waiting.", "I don't mind helping you."], "I can't stand ...": ["I can't stand loud noise.", "I can't stand being late.", "I can't stand crowded buses."], "I'm really into ...": ["I'm really into music.", "I'm really into photography.", "I'm really into cooking."]};
const first={
 "Hello!": ["안녕하세요!",["안녕하세요!","안녕하세요!","좋은 아침이에요!"]],
 "I am ready!": ["준비됐어요!",["준비됐어요!","준비됐어요!"]],
 "I'm interested in ...":["저는 ~에 관심이 있어요.",["저는 음악에 관심이 있어요.","저는 여행에 관심이 있어요.","저는 영어 배우기에 관심이 있어요.","저는 사진 촬영에 관심이 있어요.","저는 한국 역사에 관심이 있어요."]],
 "I'm good at ...":["저는 ~을 잘해요.",["저는 요리를 잘해요.","저는 사진 찍기를 잘해요.","저는 기타 연주를 잘해요.","저는 시 쓰기를 잘해요.","저는 그림 그리기를 잘해요."]],
 "I'm not good at ...":["저는 ~을 잘하지 못해요.",["저는 춤을 잘 추지 못해요.","저는 수영을 잘하지 못해요.","저는 영어 말하기를 잘하지 못해요.","저는 노래를 잘하지 못해요.","저는 컴퓨터 사용을 잘하지 못해요."]],
 "My favorite ... is ...":["제가 가장 좋아하는 ~은/는 …이에요.",["제가 가장 좋아하는 음식은 김치찌개예요.","제가 가장 좋아하는 음식은 피자예요.","제가 가장 좋아하는 계절은 봄이에요.","제가 가장 좋아하는 취미는 독서예요.","제가 가장 좋아하는 노래는 아리랑이에요."]],
 "I enjoy ...-ing":["저는 ~하는 것을 즐겨요.",["저는 책 읽기를 즐겨요.","저는 산책을 즐겨요.","저는 음악 듣기를 즐겨요.","저는 노래 만들기를 즐겨요.","저는 영화 보기를 즐겨요."]]
};
const questions={
 "What are you interested in?":"무엇에 관심이 있나요?",
 "What are you good at?":"무엇을 잘하시나요?",
 "What aren't you good at?":"무엇을 잘하지 못하시나요?",
 "What's your favorite food?":"가장 좋아하는 음식은 무엇인가요?",
 "What do you enjoy doing in your free time?":"여가 시간에 무엇을 하는 것을 즐기시나요?",
 "What are you interested in learning?":"무엇을 배우는 데 관심이 있나요?",
 "What do you enjoy doing?":"무엇을 하는 것을 즐기시나요?"
};
export function staticGuide(turn){
 const data=first[turn.pattern];if(!data)return null;
 const [patternKo,translations]=data;
 const examples=PRACTICE_EXAMPLES[turn.pattern].map((english,i)=>({english,korean:translations[i]}));
 const spoken=turn.english||examples[0].english;
 const spokenKo=questions[spoken]||examples.find(x=>x.english===spoken)?.korean;
 if(!spokenKo)return null;
 return {patternKo,spoken,spokenKo,examples};
}
