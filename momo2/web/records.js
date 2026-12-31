export const KEY='momo2-progress-v1';
export const isMomoKey=k=>/^momo[-_0-9]/i.test(k);
export function empty(){return {schema:1,practice:{},videos:{},tests:[],archives:[]}}
export function importSnapshot(state,raw,origins){
 if(raw?.schema!==1||raw?.type!=='momo-legacy-export'||!origins.includes(raw.origin)||!raw.items||Array.isArray(raw.items)||typeof raw.items!=='object')throw Error('모모톡 기존 기록 백업 파일이 아닙니다.');
 const items=Object.entries(raw.items);if(items.some(([k,v])=>!isMomoKey(k)||typeof v!=='string'))throw Error('허용되지 않은 기록입니다.');
 if(JSON.stringify(raw).length>5000000)throw Error('백업 파일이 너무 큽니다.');
 const signature=JSON.stringify(items.sort(([a],[b])=>a.localeCompare(b)));
 if(state.archives.some(a=>a.origin===raw.origin&&JSON.stringify(Object.entries(a.items).sort(([a],[b])=>a.localeCompare(b)))===signature))return state;
 return {...state,archives:[...state.archives,{origin:raw.origin,exportedAt:String(raw.exportedAt||''),items:Object.fromEntries(items)}]};
}
export function restoreBackup(state,raw,origins){
 if(raw?.schema!==1||raw?.type!=='momo2-backup'||!Array.isArray(raw.archives)||!Array.isArray(raw.tests)||!raw.practice||!raw.videos)throw Error('2.0 백업 형식이 아닙니다.');
 let next={...state,practice:{...state.practice},videos:{...state.videos},tests:[...state.tests],archives:[...state.archives]};
 // Existing local records win conflicts; the original imported snapshot remains in the downloaded file.
 for(const [id,v] of Object.entries(raw.practice))if(/^L[0-9]{2}-[0-9]{2}$/.test(id)&&v&&typeof v.at==='string'&&!Object.hasOwn(next.practice,id))next.practice[id]=v;
 for(const [url,v] of Object.entries(raw.videos))if(url.startsWith(origins[0]+'/')&&v&&Number.isFinite(v.seconds)&&v.seconds>=0&&!Object.hasOwn(next.videos,url))next.videos[url]=v;
 for(const t of raw.tests)if(t&&typeof t.at==='string'&&Array.isArray(t.answers)&&!next.tests.some(x=>JSON.stringify(x)===JSON.stringify(t)))next.tests.push(t);
 for(const a of raw.archives)next=importSnapshot(next,{...a,schema:1,type:'momo-legacy-export'},origins);
 return next;
}
export function download(name,data){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export const exportScript=`(()=>{if(!['https://momo-stt-gpt-lab.onrender.com','https://momo-talk-level-test-345.melodicpopcorn128.chatgpt.site','https://momo-level21-layout-preview.onrender.com'].includes(location.origin)){alert('기존 모모톡 화면에서 실행하세요.');return}const items={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^momo[-_0-9]/i.test(k))items[k]=localStorage.getItem(k)}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({schema:1,type:'momo-legacy-export',origin:location.origin,exportedAt:new Date().toISOString(),items},null,2)],{type:'application/json'}));a.download='MomoTalk-legacy-records.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})()`;
