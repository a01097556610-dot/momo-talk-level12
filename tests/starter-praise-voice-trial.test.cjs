const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('starter-quiz/starter-v2.js','utf8').replace(/\nboot\(\);\s*$/,'');
const el=()=>({style:{},classList:{toggle(){},remove(){}},setAttribute(){},pause(){},load(){},play(){return Promise.resolve()}});
const store=new Map();
function praiseContext(){
 const nodes=new Map();
 const c=vm.createContext({URLSearchParams,location:{search:'?level=1'},document:{getElementById:id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)},body:el()},window:{addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},console});
 vm.runInContext(source,c);return s=>vm.runInContext(s,c);
}
let go=praiseContext(),phrases=[];
assert.equal(go('lines.length'),20);
for(let i=0;i<5;i++)phrases.push(go('nextPraise()'));
go=praiseContext();
for(let i=5;i<20;i++)phrases.push(go('nextPraise()'));
assert.equal(new Set(phrases).size,20);assert.notEqual(go('nextPraise()'),phrases[19]);
assert.equal(fs.readFileSync('starter-quiz/starter-v2.html','utf8').includes('starter-volume-trial.js'),false);
assert.equal(fs.readFileSync('starter-quiz/starter-volume-trial.html','utf8').includes('starter-volume-trial.js'),true);
const code=fs.readFileSync('starter-quiz/starter-volume-trial.js','utf8');
const track={readyState:'live'},stream={getAudioTracks:()=>[track]};
const player={srcObject:stream,volume:1,muted:false},button={},note={},meter={};
let c,watchFn;const nodes=[],events=new Map();
const param=()=>({value:0});
const node=kind=>{const n={kind,gain:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param(),connect(next){this.next=next;return next},disconnect(){this.disconnected=true}};nodes.push(n);return n;};
class AC{
 constructor(){c=this;this.state='running';this.destination=node('speaker')}
 resume(){return Promise.resolve()}
 createMediaStreamSource(s){assert.equal(s,stream);return node('source')}
 createAnalyser(){const n=node('analyser');n.fftSize=2048;n.getFloatTimeDomainData=buf=>buf.fill(n===nodes.filter(v=>v.kind==='analyser').slice(-2)[0]?0.05:0.125);return n;}
 createGain(){return node('gain')}
 createDynamicsCompressor(){return node('limiter')}
 addEventListener(k,fn){events.set(k,fn)}
 removeEventListener(k){events.delete(k)}
}
const ctx=vm.createContext({window:{AudioContext:AC,addEventListener(){}},document:{getElementById:id=>({remoteAudio:player,voiceBoost:button,voiceBoostNote:note,voiceBoostMeter:meter})[id]},setInterval:fn=>{watchFn=fn;return 1},clearInterval(){},setTimeout,clearTimeout});
vm.runInContext(code,ctx);
(async()=>{
 assert.equal(player.muted,false);
 await button.onclick();
 assert.equal(player.srcObject,stream);assert.equal(player.muted,true);
 assert.equal(nodes.find(n=>n.kind==='gain').gain.value,2.5);
 assert.equal(nodes.find(n=>n.kind==='limiter').next.kind,'analyser');
 assert.equal(nodes.find(n=>n.kind==='limiter').next.next,c.destination);
 watchFn();assert.match(meter.textContent,/\+8\.0dB/);
 await button.onclick();assert.equal(player.muted,false);assert.equal(player.srcObject,stream);
 await button.onclick();c.state='suspended';events.get('statechange')();assert.equal(player.muted,false);
 c.state='running';await button.onclick();const out=nodes.filter(n=>n.kind==='analyser').at(-1);out.getFloatTimeDomainData=b=>b.fill(0);
 for(let i=0;i<5;i++)watchFn();assert.equal(player.muted,false);assert.match(note.textContent,/출력 신호가 없어/);
 await button.onclick();player.srcObject=null;watchFn();assert.equal(player.muted,false);
 console.log('PASS: all 20 original praise phrases are drawn once across reloads; trial is isolated, +8dB direct speaker path, local signal meter, one-click and automatic original-audio fallback.');
})().catch(e=>{console.error(e);process.exitCode=1});
