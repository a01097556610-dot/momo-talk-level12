const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(__dirname+'/../starter-quiz/elementary.js','utf8');
const el={};
const document={getElementById(id){return el[id]||=( {dataset:{},attributes:{},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},textContent:'',value:''} );}};
const ctx=vm.createContext({window:{},document});
vm.runInContext(source,ctx);
const cases=[
 [11,{opening:'review',videoSource:'U01',visual:'🍽️',scene:'샐러드 있나요?',question:'영상에서 배운 표현을 영어로 말해 보세요: 샐러드 있나요?'},'text','샐러드 있나요?','scene'],
 [11,{visual:'📅',scene:'내일 피아노 수업 취소 요청하기',question:'Ask to cancel your piano lesson tomorrow.'},'text','내일 피아노 수업 취소 요청하기','scene'],
 [4,{visual:'🕘',scene:'9시 정각',question:'What time is it?'},'picture','🕘','question'],
 [5,{visual:'🍎',scene:'사과',question:'Do you like apples?'},'text','Do you like apples?','question'],
 [5,{visual:'📅',scene:'월요일',question:'What day is it?'},'text','What day is it?','question'],
 [5,{visual:'📅',scene:'토요일 기준',question:'What day comes after Saturday?'},'text','What day comes after Saturday?','question'],
 [5,{visual:'📅📚',scene:'월요일 · 책 읽기',question:'What day is it?'},'picture','📅📚','question'],
 [6,{visual:'👩',scene:'Alex의 엄마',question:"Who is this in Alex’s family?"},'picture','👩','question'],
 [7,{visual:'🟥책',scene:'빨강 책',question:'What color is the book?'},'picture','🟥책','question'],
 [8,{visual:'🏃',scene:'뛰기',question:'Can you run?'},'text','Can you run?','question'],
 [9,{visual:'🧹',scene:'청소 중 · 집에서',question:'What is Anna doing at home?'},'picture','🧹','question'],
 [10,{visual:'🍽️',scene:'식당: cereal, lemonade',question:'Order cereal and lemonade politely.'},'text','Order cereal and lemonade politely.','question'],
 [12,{visual:'🍽️',scene:'cereal 또는 rice',question:'Which do you prefer, cereal or rice, and why?'},'text','Which do you prefer, cereal or rice, and why?','question'],
 [11,{opening:'greeting',visual:'👋',scene:'시다 선생님과 안부 나누기',question:'How are you today?'},'default','👋','']
];
for(const [level,m,mode,prompt,src] of cases){
 const card={...m,answers:['unchanged'],baseIndex:0,game:'말하기'},before=JSON.stringify(card);
 ctx.window.momoElementary.render({day:7,theme:'회화',title:'연습',week:2,missions:[card]},card,0,0,level,0);
 assert.equal(el.missionBoard.dataset.questionLayout,mode);
 assert.equal(el.missionBoard.dataset.questionSource,src);
 assert.equal(el.missionIcon.textContent,prompt);
 assert.equal(el.missionQuestion.textContent,m.question);assert.equal(el.missionScene.textContent,m.scene);
 assert.equal(JSON.stringify(card),before);
 assert.equal(el.missionVisual.attributes.role,mode==='text'?undefined:'img');
 assert.equal(el.missionIcon.attributes['aria-hidden'],mode==='text'?undefined:'true');
}
const css=fs.readFileSync(__dirname+'/../starter-quiz/elementary.css','utf8');
assert.match(css,/data-question-layout="text"\][\s\S]*?font-size:clamp\(28px,8vw,42px\)/);
assert.match(css,/data-question-source="scene"\] #missionScene\{display:none\}/);
assert.match(css,/data-question-layout="picture"\] #missionQuestion\{[\s\S]*?display:block/);
assert.match(fs.readFileSync(__dirname+'/../starter-quiz/starter-one.css','utf8'),/\.is-playing \.starter-v2 #missionQuestion:not\(:empty\)\{display:block/);
assert.match(fs.readFileSync(__dirname+'/../starter-quiz/intermediate/style.css','utf8'),/\.teacher-prompt\{[^}]*font-size:clamp\(26px/);
assert.match(fs.readFileSync(__dirname+'/../advanced/style.css','utf8'),/#task\{[^}]*font-size:clamp\(26px/);
console.log('PASS every elementary stage: screenshot prompt replaces decorative plate, visual-dependent question keeps original image, original card content untouched; starter/middle/advanced/expert large prompt styles present.');

