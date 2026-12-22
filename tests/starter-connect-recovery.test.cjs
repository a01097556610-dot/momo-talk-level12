const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('starter-quiz/starter-v2.js','utf8').replace(/\nboot\(\);\s*$/,'');
const base=JSON.parse(fs.readFileSync('starter-quiz/starter-one.json','utf8'));
function harness(){
 const element=()=>({hidden:false,style:{},classList:{toggle(){},remove(){}},setAttribute(){},removeAttribute(n){delete this[n]},pause(){},load(){},play(){return Promise.resolve()},append(){},animate:null});
 const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
 let id=0;const timers=new Map();
 let getMic,tokenFetch,callFetch,lastPeer;
 class Peer{
  constructor(){this.connectionState='new';lastPeer=this;}
  addTrack(){}
  createDataChannel(){return this.dc={readyState:'open',send(){},close(){}};}
  createOffer(){return Promise.resolve({sdp:'offer'});}
  setLocalDescription(o){this.localDescription=o;return Promise.resolve();}
  setRemoteDescription(){return Promise.resolve();}
  close(){this.connectionState='closed';}
 }
 const ctx=vm.createContext({console,URLSearchParams,location:{search:'?level=1&day=1'},document:{getElementById:node,body:element()},localStorage:{getItem(){return null}},window:{addEventListener(){},scrollTo(){},RTCPeerConnection:Peer},RTCPeerConnection:Peer,AbortController,isSecureContext:true,navigator:{mediaDevices:{getUserMedia:()=>getMic()}},fetch:(url,opts)=>url==='/api/realtime-token'?tokenFetch(opts):callFetch(opts),performance:{now:()=>0},matchMedia:()=>({matches:true}),clearInterval(){},clearTimeout(i){timers.delete(i)},setTimeout(fn,ms){timers.set(++id,{fn,ms});return id},setInterval:()=>1,Image:function(){}});
 vm.runInContext(source,ctx);ctx.orig=base;const go=s=>vm.runInContext(s,ctx);go('days=orig;loaded=true;selectDay(1)');
 const set=(mic,token,call)=>{getMic=mic;tokenFetch=token;callFetch=call};
 const fire=ms=>{const a=[...timers].find(([,t])=>t.ms===ms);assert.ok(a,'watchdog '+ms);timers.delete(a[0]);a[1].fn();};
 return {ctx,go,node,timers,fire,set,peer:()=>lastPeer};
}
const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{
 // Browser permission dialog never resolves. No upstream voice request is made.
 let h=harness(),resolveMic,requests=0,stops=0;
 h.set(()=>new Promise(r=>resolveMic=r),()=>{requests++;throw Error('unexpected')});
 const p=h.go('start()');
 assert.match(h.node('status').textContent,/마이크 권한/);
 h.fire(20000);assert.equal(h.go('session'),null);assert.equal(h.node('start').disabled,false);assert.match(h.node('status').textContent,/이어하기/);
 resolveMic({getTracks:()=>[{stop(){stops++}}]});await p;
 assert.equal(stops,1);assert.equal(requests,0);
 // Microphone works, but the token server doesn't answer.
 h=harness();let resolveToken,signal,track={enabled:true,onended:null,stop(){}};
 const stream={getTracks:()=>[track],getAudioTracks:()=>[track]};
 h.set(()=>Promise.resolve(stream),o=>{signal=o.signal;return new Promise(r=>resolveToken=r);});
 const q=h.go('start()');await tick();
 assert.match(h.node('status').textContent,/음성 서버에 연결/);
 h.fire(35000);assert.equal(signal.aborted,true);assert.equal(h.go('session'),null);assert.equal(h.node('start').disabled,false);
 resolveToken({ok:true,json:()=>Promise.resolve({value:'dummy'})});await q;assert.equal(h.peer(),undefined);
 // Successful handshake keeps the original direct remote stream/audio element.
 h=harness();
 h.set(()=>Promise.resolve(stream),()=>Promise.resolve({ok:true,json:()=>Promise.resolve({value:'dummy'})}),()=>Promise.resolve({ok:true,text:()=>Promise.resolve('answer')}));
 await h.go('start()');
 assert.match(h.node('status').textContent,/실시간 통화/);
 assert.equal([...h.timers.values()].filter(t=>t.ms===30000).length,1);
 const remote={getTracks:()=>[]};h.peer().ontrack({streams:[remote]});assert.equal(h.node('remoteAudio').srcObject,remote);
 h.peer().dc.onopen();assert.equal(h.go('phase'),'question');assert.equal([...h.timers.values()].filter(t=>t.ms===30000).length,0);
 console.log('PASS: microphone timeout and late permission cleanup; server timeout and aborted token request; successful direct WebRTC audio path and lesson start.');
})().catch(e=>{console.error(e);process.exitCode=1});
