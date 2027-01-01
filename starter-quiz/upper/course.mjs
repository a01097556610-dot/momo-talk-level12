import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const curriculum=JSON.parse(readFileSync(new URL('./curriculum.json',import.meta.url),'utf8'));
export const stages=curriculum.stages;
export const version=curriculum.version;
export const isUpperStage=n=>Object.hasOwn(stages,String(n));
export function stagePublic(n, mode='lesson'){
 const s=stages[n];if(!s)return null;
 const {stage,course,local,title,target,passTarget}=s;
 return mode==='test'?{version,stage,course,local,title,target,passTarget,questions:s.questions}: {version,stage,course,local,title,target,lessons:s.lessons};
}
export function getPrivateBank(n,env=process.env){
 const s=stages[n];if(!s)return null;
 const raw=env['MOMO_UPPER_BANK_'+n];
 if(typeof raw!=='string'||createHash('sha256').update(raw).digest('hex')!==s.privateKeySha256)return null;
 try{const x=JSON.parse(raw);return s.questions.every(q=>typeof x[q.id]?.model==='string'&&typeof x[q.id]?.rubric==='string')?x:null}catch{return null}
}
export function getExercise(n, mode, id, part,env=process.env){
 const s=stages[n];if(!s)return null;
 if(mode==='test'){
   const q=s.questions.find(x=>x.id===id);if(!q)return null;
   const p=getPrivateBank(n,env)?.[id];return p?{question:q.question,model:p.model,rubric:p.rubric}:null;
 }
 if(mode!=='lesson')return null;
 const l=s.lessons.find(x=>x.id===id);if(!l||!['main','challenge'].includes(part))return null;
 return {question:l.task+(part==='challenge'?' '+l.challenge:''),model:l.model,rubric:part==='challenge'?'응답에 새 조건 또는 반론을 명확히 제시하고, 본문과 다른 실현 가능한 대응 및 근거를 구성한다.':'주제에 맞는 영어로 핵심 주장·근거·구체적 대응을 일관되게 구성한다. 자료 수치가 있는 경우 정확하게 이해하고 제시한다.'};
}
export function getVoice(n,mode,id,kind){
 const s=stages[n];if(!s)return null;
 if(mode==='test'){const q=s.questions.find(x=>x.id===id);return q&&kind==='question'?{text:q.question,language:'en'}:null;}
 if(mode!=='lesson')return null;
 const l=s.lessons.find(x=>x.id===id);return !l?null:kind==='model'?{text:l.model,language:'en'}:kind==='task'?{text:l.task,language:'ko'}:kind==='challenge'?{text:l.challenge,language:'ko'}:null;
}
