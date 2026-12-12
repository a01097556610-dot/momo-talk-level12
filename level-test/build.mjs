import { readFile, writeFile, cp, mkdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const origin = JSON.parse(await readFile('assets.json','utf8'));
const bank = JSON.parse(await readFile('site/bank.json','utf8'));
assert.equal(bank.stages.flatMap(s=>s.questions).length,345);
assert.equal(bank.stages.length,27);
await mkdir('dist/media',{recursive:true});
await cp('site','dist',{recursive:true});
await cp('fixed','dist/media',{recursive:true});
const icons = [bank.fanfare,bank.retry,...bank.praise];
const seen = new Set([...icons,...bank.stages.flatMap(s=>[...s.intro,...s.questions.flatMap(q=>[q.audio,q.img].filter(Boolean))])]);
const queue=Object.entries(origin);
const failed=[];
async function worker(){
 while(queue.length){
  const [file,{url,sha}]=queue.shift();
  assert(seen.has(file));
  for(let n=1;n<=3;n++){
   try{
    let buf;
    if(process.env.MOMO_LOCAL_ASSETS) buf=await readFile(resolve(process.env.MOMO_LOCAL_ASSETS,file));
    else{
     const res=await fetch(url,{signal:AbortSignal.timeout(16000)});
     if(!res.ok)throw Error('HTTP '+res.status);
     buf=Buffer.from(await res.arrayBuffer());
    }
    assert.equal(createHash('sha256').update(buf).digest('hex'),sha);
    await writeFile('dist/media/'+file,buf);
    break;
   }catch(e){
    if(n===3){failed.push(file);console.error(file,e.message.slice(0,90))}
    else await new Promise(r=>setTimeout(r,n*500));
   }
  }
 }
}
await Promise.all(Array.from({length:7},worker));
assert.equal(failed.length,0,'Required files failed validation');
for (const f of seen)assert((await stat('dist/media/'+f)).size>512);
console.log(seen.size+' media files verified');
const html=await readFile('site/index.html','utf8');
for(const {id} of bank.stages)await writeFile('dist/momo-level'+id+'.html',html);
