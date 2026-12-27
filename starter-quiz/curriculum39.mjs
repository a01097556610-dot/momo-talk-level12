// Public curriculum identifiers are distinct from the deployed lesson engine IDs.
// Never renumber the old data/score keys: the existing 27 courses remain intact.
export const SELECTOR39='https://momo-level21-layout-preview.onrender.com/';
export const COURSE39=[
 {name:'왕초보',slug:'starter',start:1,end:3,legacyStart:1,ready:3,minutes:10},
 {name:'초급',slug:'elementary',start:4,end:12,legacyStart:4,ready:9,minutes:10},
 {name:'중급',slug:'intermediate',start:13,end:21,legacyStart:13,ready:5,minutes:20},
 {name:'고급',slug:'advanced',start:22,end:30,legacyStart:18,ready:5,minutes:20},
 {name:'최고급',slug:'native-fluency',start:31,end:39,legacyStart:23,ready:5,minutes:20}
];
const exactInt=v=>typeof v==='number'&&Number.isInteger(v)?v:typeof v==='string'&&/^[1-9][0-9]*$/.test(v)?Number(v):null;
export function stageInfo(value){
 const stage=exactInt(value),course=COURSE39.find(c=>stage!==null&&stage>=c.start&&stage<=c.end);
 if(!course)return null;
 const local=stage-course.start+1;
 return {...course,stage,local,legacy:local<=course.ready?course.legacyStart+local-1:null,label:course.name+' '+local+'단계'};
}
export function stageForLegacy(value){
 const legacy=exactInt(value);
 const course=COURSE39.find(c=>legacy!==null&&legacy>=c.legacyStart&&legacy<c.legacyStart+c.ready);
 return course?course.start+legacy-course.legacyStart:null;
}
export function lesson39URL(stage,params=new URLSearchParams()){
 const info=stageInfo(stage);if(!info)return SELECTOR39;
 const query=new URLSearchParams();
 query.set('stage',String(info.stage));
 if(info.legacy!==null)query.set('level',String(info.legacy));
 const day=exactInt(params.get('day'));
 // Preserve the two authorized intermediate supplementary days.
 if(day!==null&&(day<=20||day===21&&[16,17].includes(info.legacy)))query.set('day',String(day));
 if(params.get('pilot')==='1'&&info.legacy>=13&&info.legacy<=17)query.set('pilot','1');
 query.set('source','momo-39course');
 query.set('course',info.slug);
 return '/lesson/?'+query.toString();
}
export function redirectLegacyLesson(params){
 // Old level IDs retain their historical meaning. A new public stage is explicit.
 const stage=stageForLegacy(params.get('level'));
 return stage===null?SELECTOR39:lesson39URL(stage,params);
}
export function pendingLesson39(info,day){
 const round=exactInt(day);
 return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MOMO TALK · '+info.label+'</title><style>body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#f8f4ff;color:#182d53}main{max-width:440px;margin:48px auto;padding:24px 20px}section{background:#fff;border:1px solid #dfd9f1;border-radius:18px;padding:24px}h1{font-size:28px;margin:0 0 12px}p{line-height:1.65}a{display:block;background:#5c32bd;color:white;padding:15px;text-align:center;text-decoration:none;font-weight:750;border-radius:12px;margin-top:24px}small{font-weight:800;color:#5c32bd}</style></head><body><main><section><small>MOMO TALK · 39단계</small><h1>'+info.label+'</h1><p>'+(round!==null&&round<=20?round+'회차 · ':'')+info.minutes+'분 과정</p><p>이 단계의 정식 레슨 교재와 영상은 아직 연결되지 않았습니다. 다른 단계의 교재를 대신 표시하지 않습니다.</p><a href="'+SELECTOR39+'">단계 선택으로 돌아가기</a></section></main></body></html>';
}
