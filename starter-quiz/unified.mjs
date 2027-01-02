import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const read=name=>readFileSync(new URL(name,import.meta.url));
const bytes=gunzipSync(read('./unified-release.json.gz'));
export const unified=JSON.parse(bytes);
const hash=b=>createHash('sha256').update(b).digest('hex');
const lessons=new Map(unified.lessons.map(l=>[l.id,l]));
const stages=new Map(unified.stages.map(s=>[s.public_stage,s]));
const refs=new Map(unified.assessmentIndex.map(q=>[q.id,q]));
if(lessons.size!==780||stages.size!==39||refs.size!==535)throw Error('Invalid unified release counts');
for(const l of lessons.values())if(!l.assessment_refs.length||l.assessment_refs.some(q=>!refs.get(q)?.lesson_ids.includes(l.id)))throw Error('Invalid lesson crosswalk '+l.id);
export const manifest={release:unified.release,label:unified.label,counts:unified.counts,bankDigest:unified.bankDigest,publicDigest:hash(bytes)};
const assets=new Map([['/unified/study.js',['./unified-study.js','text/javascript; charset=utf-8']],['/unified/study.css',['./unified-study.css','text/css; charset=utf-8']],['/unified/monkey.jpg',['./unified-monkey.jpg','image/jpeg']]]);
const id=(s,d)=>'S'+String(s).padStart(2,'0')+'-D'+String(d).padStart(2,'0');
export function unifiedHTML(html){return String(html).replace(/<head(?:\s[^>]*)?>/i,m=>m+'<link rel="stylesheet" href="/unified/study.css"><script src="/unified/study.js" defer></script>')}
export function handleUnified(req,res,path){
 if(!path.startsWith('/api/momo-unified/')&&!assets.has(path))return false;
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
 if(path==='/api/momo-unified/manifest'&&req.headers.origin==='https://momo-talk-level-test-345.melodicpopcorn128.chatgpt.site'){headers['Access-Control-Allow-Origin']=req.headers.origin;headers.Vary='Origin'}
 const send=(status,data,type='application/json; charset=utf-8')=>{const b=Buffer.isBuffer(data)?data:Buffer.from(JSON.stringify(data));res.writeHead(status,{...headers,'Content-Type':type,'Content-Length':b.length});res.end(req.method==='HEAD'?undefined:b);return true};
 if(!['GET','HEAD'].includes(req.method))return send(405,{error:'Method not allowed'});
 if(assets.has(path)){const [f,t]=assets.get(path);return send(200,read(f),t)}
 if(path==='/api/momo-unified/manifest')return send(200,manifest);
 const p=new URL(req.url,'http://local').searchParams;
 const s=Number(p.get('stage')),d=Number(p.get('day'));
 if(path==='/api/momo-unified/lesson'){const l=lessons.get(id(s,d));return l?send(200,{release:manifest.release,lesson:l}):send(404,{error:'Lesson not found'})}
 if(path==='/api/momo-unified/stage'){const st=stages.get(s);return st?send(200,{release:manifest.release,stage:st,lessons:[...lessons.values()].filter(l=>l.public_stage===s).map(({id,day,title,approved_media_reference})=>({id,day,title,approved_media_reference}))}):send(404,{error:'Stage not found'})}
 return send(404,{error:'Not found'});
}
